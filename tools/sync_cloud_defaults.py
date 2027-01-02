"""Pull latest cloud data from FX (firefly-wiki-library + firefly-wiki-content)
and bake it into the static site defaults so offline / GitHub Pages always show
the latest content.

Usage:
  python3 -B tools/sync_cloud_defaults.py                # fetch cloud & update local files
  python3 -B tools/sync_cloud_defaults.py --snapshot FILE # use a downloaded cloud-snapshot.json
  python3 -B tools/sync_cloud_defaults.py --publish      # update local files, then publish FX
"""
from __future__ import annotations

import argparse
import datetime
import hashlib
import html
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
FAQ_URL = 'https://fx.nioint.com/agent-pages/user/travis.xie/firefly-wiki-library/latest/faq.json'
FX_API = Path.home() / '.local/share/fx-pages-tools/node_modules/.bin/fx-api'
ANCHORS = {'#about', '#examples', '#install', '#faq'}


def fetch_json(url: str) -> dict:
    raw = subprocess.check_output(['curl', '-q', '-fsS', '--retry', '2', '--max-time', '30', url])
    return json.loads(raw.decode('utf-8'))


def fetch_kv(key: str) -> dict:
    raw = subprocess.check_output([str(FX_API), 'fn', 'kv', 'get', 'firefly-wiki-content', key, '--json'])
    data = json.loads(raw.decode('utf-8'))
    return data['value']


def load_cloud(snapshot_path: Path | None) -> dict:
    if snapshot_path:
        snap = json.loads(snapshot_path.read_text('utf-8'))
        return {
            'faq': snap['faq'],
            'examples': snap['examples'],
            'install': snap['install'],
        }
    return {
        'faq': fetch_json(FAQ_URL),
        'examples': fetch_kv('examples'),
        'install': fetch_kv('install'),
    }


def add_source_link_class(fragment: str) -> str:
    """Mirror library.js applySettings: add class="source-link" to <a> tags in about rich HTML."""
    def repl(m: re.Match) -> str:
        tag = m.group(0)
        if re.search(r'\bclass="[^"]*"', tag):
            return re.sub(r'\bclass="[^"]*"', 'class="source-link"', tag, count=1)
        return tag.replace('<a ', '<a class="source-link" ', 1)
    return re.sub(r'<a\b[^>]*>', repl, fragment)


def replace_one(text: str, pattern: str, replacement: str, label: str, flags: int = 0) -> str:
    new_text, count = re.subn(pattern, lambda _: replacement, text, count=0, flags=flags)
    if count != 1:
        raise SystemExit(f'Expected 1 match for {label}, got {count}')
    return new_text


def update_cases_js(examples: dict) -> None:
    groups: list[tuple[str, list[dict]]] = []
    by_dept: dict[str, list[dict]] = {}
    for item in examples['items']:
        dept = item['department']
        if dept not in by_dept:
            by_dept[dept] = []
            groups.append((dept, by_dept[dept]))
        clean = {k: v for k, v in item.items() if k not in ('department', 'prompts')}
        if clean.get('media') == []:
            clean.pop('media', None)
        by_dept[dept].append(clean)
    content = 'const cases=' + json.dumps(groups, ensure_ascii=False, indent=2) + ';\n'
    (ROOT / 'cases.js').write_text(content, 'utf-8')


def update_faq_json(faq: dict) -> None:
    legacy = []
    for item in faq['items']:
        paras = [p.strip() for p in item.get('body', '').split('\n') if p.strip()]
        legacy.append({'question': item['title'], 'answer': paras})
    (ROOT / 'faq.json').write_text(json.dumps(legacy, ensure_ascii=False, indent=2), 'utf-8')


def update_app_js(faq: dict, examples: dict) -> None:
    js = (ROOT / 'app.js').read_text('utf-8')
    prompts = examples['items'][0].get('prompts')
    if isinstance(prompts, list) and len(prompts) == 10:
        lines = ',\n'.join('  ' + json.dumps(p, ensure_ascii=False) for p in prompts)
        js = replace_one(
            js,
            r'const examplePrompts=\[\n[\s\S]*?\n \];',
            f'const examplePrompts=[\n{lines}\n ];',
            'app.js examplePrompts',
        )

    home = (faq.get('settings') or {}).get('home') or {}
    token_map = {
        '{{安装包}}': '${skillBase}ks-firefly-wiki-setup.json',
        '{{安装校验值}}': '${setupHash}',
        '{{Reader校验值}}': '${readerHash}',
        '{{Reader包}}': '${skillBase}ks-firefly-wiki-reader.json',
    }
    for key in ('setup', 'update'):
        val = home.get(key)
        if isinstance(val, str) and val.strip():
            for tok, tpl in token_map.items():
                val = val.replace(tok, tpl)
            # Escape backticks just in case
            val_esc = val.replace('`', '\\`')
            js = replace_one(
                js,
                rf' {key}:`[\s\S]*?`,',
                f' {key}:`{val_esc}`,',
                f'app.js messages.{key}',
            )
    (ROOT / 'app.js').write_text(js, 'utf-8')


def update_notices_js(faq: dict) -> None:
    js = (ROOT / 'notices.js').read_text('utf-8')
    notices_json = json.dumps(faq.get('notices') or [], ensure_ascii=False)
    marker_re = r'/\*CLOUD_NOTICES_START\*/[\s\S]*?/\*CLOUD_NOTICES_END\*/'
    payload = f'/*CLOUD_NOTICES_START*/const fallbackNotices={notices_json};/*CLOUD_NOTICES_END*/'
    if re.search(marker_re, js):
        js = replace_one(js, marker_re, payload, 'notices.js fallbackNotices')
    else:
        js = replace_one(
            js,
            r'let notices=\[\],open=false,timer,loaded=false;',
            payload + '\n let notices=[...fallbackNotices],open=false,timer,loaded=fallbackNotices.length>0;',
            'notices.js init',
        )
    (ROOT / 'notices.js').write_text(js, 'utf-8')


def update_library_js(faq: dict, examples: dict, install: dict) -> None:
    js = (ROOT / 'library.js').read_text('utf-8')
    faq_items_json = json.dumps(faq['items'], ensure_ascii=False, indent=1)
    js = replace_one(
        js,
        r'const fallbackFAQ=\[\n[\s\S]*?\n\];',
        f'const fallbackFAQ={faq_items_json};',
        'library.js fallbackFAQ',
    )

    meta = {
        'faqVersion': faq.get('version'),
        'faqRevision': faq.get('revision', ''),
        'examplesVersion': examples.get('version'),
        'installVersion': install.get('version'),
        'categories': faq.get('categories') or [],
        'syncedAt': datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=8))).strftime('%Y-%m-%d %H:%M:%S'),
    }
    meta_block = f'/*CLOUD_META_START*/const cloudSnapshotMeta={json.dumps(meta, ensure_ascii=False)};/*CLOUD_META_END*/'
    meta_re = r'/\*CLOUD_META_START\*/[\s\S]*?/\*CLOUD_META_END\*/'
    if re.search(meta_re, js):
        js = replace_one(js, meta_re, meta_block, 'library.js cloudSnapshotMeta')
    else:
        js = replace_one(
            js,
            r'const params=new URLSearchParams\(location\.search\)',
            meta_block + '\nconst params=new URLSearchParams(location.search)',
            'library.js insert cloudSnapshotMeta',
        )

    js = js.replace(
        'let categories=faqCloud.categoriesFor({items:defaults.faq});',
        'let categories=faqCloud.categoriesFor({categories:cloudSnapshotMeta.categories,items:defaults.faq});',
    )
    js = js.replace(
        "let faqRevision='',items=defaults.faq,",
        "let faqRevision=(cloudSnapshotMeta.faqRevision||'').slice(0,14),items=defaults.faq,",
    )
    (ROOT / 'library.js').write_text(js, 'utf-8')


def update_index_html(faq: dict, install: dict) -> None:
    doc = (ROOT / 'index.html').read_text('utf-8')
    settings = faq.get('settings') or {}

    # 1. Header settings (if configured in cloud)
    header = settings.get('header') or {}
    if header.get('brand'):
        doc = replace_one(
            doc,
            r'(<span class="brand-name">)[^<]*(</span>)',
            f'<span class="brand-name">{html.escape(header["brand"])}</span>',
            'header.brand',
        )
    if header.get('communityURL'):
        doc = replace_one(
            doc,
            r'(<a class="pill community" href=")[^"]*(")',
            f'<a class="pill community" href="{html.escape(header["communityURL"], quote=True)}"',
            'header.communityURL',
        )
    if header.get('guideURL'):
        doc = replace_one(
            doc,
            r'(<a class="pill navy guide" href=")[^"]*(")',
            f'<a class="pill navy guide" href="{html.escape(header["guideURL"], quote=True)}"',
            'header.guideURL',
        )

    # 2. Home settings
    home = settings.get('home') or {}
    if home.get('title'):
        doc = replace_one(doc, r'(<div class="intro">\n<h1>)[^<]*(</h1>)', f'<div class="intro">\n<h1>{html.escape(home["title"])}</h1>', 'home.title')
    if home.get('line'):
        doc = replace_one(doc, r'(</h1>\n<p>)[^<]*(</p>)', f'</h1>\n<p>{html.escape(home["line"])}</p>', 'home.line')
    if home.get('setupLabel'):
        doc = replace_one(
            doc,
            r'(<button class="pill lime" data-copy="setup"><svg><use href="#copy"/><use class="solid" href="#copyFill"/></svg>)[^<]*(</button>)',
            f'<button class="pill lime" data-copy="setup"><svg><use href="#copy"/><use class="solid" href="#copyFill"/></svg>{html.escape(home["setupLabel"])}</button>',
            'home.setupLabel',
        )
    if home.get('download'):
        doc = replace_one(
            doc,
            r'(<button class="pill grey" data-dialog="packs"><svg><use href="#down"/><use class="solid" href="#downFill"/></svg>)[^<]*(</button>)',
            f'<button class="pill grey" data-dialog="packs"><svg><use href="#down"/><use class="solid" href="#downFill"/></svg>{html.escape(home["download"])}</button>',
            'home.download',
        )
    if home.get('webURL'):
        doc = replace_one(
            doc,
            r'(<a class="pill web-entry" aria-describedby="webTip" href=")[^"]*(")',
            f'<a class="pill web-entry" aria-describedby="webTip" href="{html.escape(home["webURL"], quote=True)}"',
            'home.webURL',
        )
    if home.get('web'):
        doc = replace_one(
            doc,
            r'(</g></svg>\n)[^\n<]*(\n<span role="tooltip" id="webTip">)',
            f'</g></svg>\n{html.escape(home["web"])}\n<span role="tooltip" id="webTip">',
            'home.web',
        )
    if 'webTip' in home:
        doc = replace_one(
            doc,
            r'(<span role="tooltip" id="webTip">)[^<]*(</span>)',
            f'<span role="tooltip" id="webTip">{html.escape((home["webTip"] or "").strip())}</span>',
            'home.webTip',
        )
    if home.get('updateLabel'):
        doc = replace_one(
            doc,
            r'(<button type="button" class="manual" data-copy="update"[^>]*><svg aria-hidden="true"><use href="#copy"/><use class="solid" href="#copyFill"/></svg>)[^<]*(</button>)',
            f'<button type="button" class="manual" data-copy="update" title="仅更新 Reader，保留已有配置"><svg aria-hidden="true"><use href="#copy"/><use class="solid" href="#copyFill"/></svg>{html.escape(home["updateLabel"])}</button>',
            'home.updateLabel',
        )

    # 3. About settings
    about = settings.get('about') or {}
    if about.get('label'):
        doc = replace_one(doc, r'(<section id="about" class="reveal"><div class="wrap">\n<span class="tag">)[^<]*(</span>)', f'<section id="about" class="reveal"><div class="wrap">\n<span class="tag">{html.escape(about["label"])}</span>', 'about.label')
    if about.get('title'):
        doc = replace_one(doc, r'(<section id="about" class="reveal"><div class="wrap">\n<span class="tag">[^<]*</span>\n<h2>)[^<]*(</h2>)', lambda_fix := '', 'skip') if False else doc
        doc = replace_one(
            doc,
            r'(<section id="about" class="reveal"><div class="wrap">\n<span class="tag">[^<]*</span>\n<h2>)[^<]*(</h2>)',
            f'<section id="about" class="reveal"><div class="wrap">\n<span class="tag">{html.escape(about.get("label", "认识 Wiki"))}</span>\n<h2>{html.escape(about["title"])}</h2>',
            'about.title',
        )
    if about.get('origin'):
        origin_html = add_source_link_class(about['origin'].strip())
        doc = replace_one(
            doc,
            r'<div class="story origin">[\s\S]*?</div>(?=\n<div class="map-tour">)',
            f'<div class="story origin">\n {origin_html}\n</div>',
            'about.origin',
        )
    if about.get('evolution'):
        evo_html = add_source_link_class(about['evolution'].strip())
        doc = replace_one(
            doc,
            r'<div class="story evolution">[\s\S]*?</div>(?=\n<ol class="cloud-flow")',
            f'<div class="story evolution">\n {evo_html}\n</div>',
            'about.evolution',
        )
    if about.get('center'):
        doc = replace_one(
            doc,
            r'(<ol class="cloud-flow"[^>]*>[\s\S]*?<li><a href=")[^"]*(")',
            f'<ol class="cloud-flow" aria-label="云端知识检索流程">\n <li>AI Agent</li><li>Reader Skill</li><li>MCP · KS CLI</li><li><a href="{html.escape(about["center"], quote=True)}"',
            'about.center',
        )
    if about.get('principle'):
        prin_html = add_source_link_class(about['principle'].strip())
        doc = replace_one(
            doc,
            r'<div class="principle">[\s\S]*?</div>(?=\n<a class="textlink")',
            f'<div class="principle">{prin_html}</div>',
            'about.principle',
        )
    if about.get('more') or about.get('moreURL'):
        more_url = html.escape(about.get('moreURL', 'https://nio.feishu.cn/wiki/Kx0iwKsvhixzXZkffQYcRgawnkg'), quote=True)
        more_txt = html.escape(about.get('more', '了解更多'))
        doc = replace_one(
            doc,
            r'<a class="textlink" href="[^"]*" target="_blank" rel="noopener">[^<]*<svg><use href="#out"/></svg></a>',
            f'<a class="textlink" href="{more_url}" target="_blank" rel="noopener">{more_txt} <svg><use href="#out"/></svg></a>',
            'about.more',
        )

    # 4. Install section (from firefly-wiki-content KV)
    inst_items = install.get('items') or []
    if len(inst_items) == 6:
        def paras(text: str) -> str:
            return ''.join(f'<p>{html.escape(line)}</p>' for line in text.split('\n') if line.strip())

        step_articles = []
        # Step 1 (a link), Step 2 (setup copy), Step 3 (check copy)
        s1, s2, s3 = inst_items[1], inst_items[2], inst_items[3]
        step_articles.append(
            f'<article><span>01</span><div><h3>{html.escape(s1["title"])}</h3>{paras(s1["body"])}</div>'
            f'<a class="pill grey" target="_blank" rel="noopener" href="{html.escape(s1["url"], quote=True)}">{html.escape(s1["action"])} <svg><use href="#out"/></svg></a></article>'
        )
        step_articles.append(
            f'<article><span>02</span><div><h3>{html.escape(s2["title"])}</h3>{paras(s2["body"])}</div>'
            f'<button class="pill lime" data-copy="setup">{html.escape(s2["action"])} <svg><use href="#copy"/></svg></button></article>'
        )
        step_articles.append(
            f'<article><span>03</span><div><h3>{html.escape(s3["title"])}</h3>{paras(s3["body"])}</div>'
            f'<button class="pill grey" data-copy="check">{html.escape(s3["action"])} <svg><use href="#copy"/></svg></button></article>'
        )
        d1, d2 = inst_items[4], inst_items[5]
        install_html = (
            '<section class="wrap reveal" id="install">\n'
            '<span class="tag">安装方法</span>\n'
            f'<h2>{html.escape(inst_items[0]["title"])}</h2>\n'
            f'<p>{html.escape(inst_items[0]["body"])}</p>\n'
            '<div class="steps">\n'
            + '\n'.join(step_articles) + '\n'
            '</div>\n'
            f'<details><summary>{html.escape(d1["title"])}</summary>{paras(d1["body"])}</details>\n'
            f'<details id="manual"><summary>{html.escape(d2["title"])}</summary>{paras(d2["body"])}'
            f'<a class="textlink" target="_blank" rel="noopener" href="{html.escape(d2["url"], quote=True)}">{html.escape(d2["action"])} <svg><use href="#out"/></svg></a></details>\n'
            '</section>'
        )
        doc = replace_one(
            doc,
            r'<section class="wrap reveal" id="install">[\s\S]*?</section>',
            install_html,
            'install section',
        )

    # 5. Footer settings
    footer = settings.get('footer') or {}
    if footer.get('brand'):
        doc = replace_one(
            doc,
            r'(<div class="footer-inner">\n<a class="brand" href="#home"><img src="assets/firefly\.png" alt="">)[^<]*(</a>)',
            f'<div class="footer-inner">\n<a class="brand" href="#home"><img src="assets/firefly.png" alt="">{html.escape(footer["brand"])}</a>',
            'footer.brand',
        )
    if footer.get('tagline'):
        doc = replace_one(
            doc,
            r'(<div class="footer-inner">\n<a class="brand"[^>]*><img[^>]*>[^<]*</a>\n<p>)[^<]*(</p>)',
            f'<div class="footer-inner">\n<a class="brand" href="#home"><img src="assets/firefly.png" alt="">{html.escape(footer.get("brand", "firefly Wiki"))}</a>\n<p>{html.escape(footer["tagline"])}</p>',
            'footer.tagline',
        )
    if isinstance(footer.get('links'), list) and footer['links']:
        link_tags = []
        for l in footer['links']:
            href = l['href']
            title = html.escape(l['title'])
            if href in ANCHORS:
                link_tags.append(f'<a href="{html.escape(href, quote=True)}">{title}</a>')
            else:
                link_tags.append(f'<a href="{html.escape(href, quote=True)}" target="_blank" rel="noopener noreferrer">{title}</a>')
        doc = replace_one(
            doc,
            r'<nav aria-label="页脚导航">[\s\S]*?</nav>',
            '<nav aria-label="页脚导航">' + ''.join(link_tags) + '</nav>',
            'footer.links',
        )

    # 6. Assistant settings
    asst = settings.get('assistant') or {}
    if asst:
        hover = html.escape(asst.get('hover', '问问 AI'))
        entry = (asst.get('entry') or '').strip()
        aria_ask = html.escape(entry or '打开 firefly Wiki AI 助手', quote=True)
        caption_attr = f' data-caption="{html.escape(entry, quote=True)}"' if entry else ''
        doc = replace_one(
            doc,
            r'<button id="wikiAsk" type="button" popovertarget="wikiChat"[^>]*>',
            f'<button id="wikiAsk" type="button" popovertarget="wikiChat" aria-label="{aria_ask}"{caption_attr}>',
            'assistant.wikiAsk',
        )
        doc = replace_one(
            doc,
            r'(</svg></svg><span>)[^<]*(</span></button>)',
            f'</svg></svg><span>{hover}</span></button>',
            'assistant.hover',
        )

        name = html.escape(asst.get('name', 'firefly Wiki · AI 助手'))
        name_attr = html.escape(asst.get('name', 'firefly Wiki · AI 助手'), quote=True)
        win_txt = html.escape(asst.get('window', '新窗口 ↗'))
        asst_url = html.escape(asst.get('url', 'https://gpt.nioint.com/#/application/experience/chat/11903/version/29576'), quote=True)
        login_copy = html.escape(asst.get('loginCopy', '请在新窗口登录，完成后回到这里。'))
        layout = asst.get('layout') if asst.get('layout') in ('conversation', 'full') else 'conversation'
        login_mode = 'manual' if asst.get('loginMode') == 'manual' else 'auto'

        styles = []
        if asst.get('cropTop') and str(asst['cropTop']) != '0':
            styles.append(f'--ask-crop-top:{asst["cropTop"]}px')
        if asst.get('cropLeft') and str(asst['cropLeft']) != '0':
            styles.append(f'--ask-crop-left:{asst["cropLeft"]}px')
        if asst.get('sizeWidth') and str(asst['sizeWidth']) != 'auto':
            styles.append(f'--assistant-width:{asst["sizeWidth"]}px')
        if asst.get('sizeHeight') and str(asst['sizeHeight']) != 'auto':
            styles.append(f'--assistant-height:{asst["sizeHeight"]}px')
        if asst.get('zoom') and str(asst['zoom']) != 'auto':
            styles.append(f'--configured-ask-scale:{int(asst["zoom"]) / 100:g}')
        style_attr = f' style="{";".join(styles)}"' if styles else ''

        doc = replace_one(
            doc,
            r'<section id="wikiChat" popover[^>]*>',
            f'<section id="wikiChat" popover aria-label="{name_attr}" data-default-layout="{layout}" data-login-mode="{login_mode}"{style_attr}>',
            'assistant.wikiChat',
        )
        doc = replace_one(
            doc,
            r'<div class="askBar"><strong>[^<]*</strong>\n<a href="[^"]*" target="_blank" rel="noopener noreferrer">[^<]*</a>',
            f'<div class="askBar"><strong>{name}</strong>\n<a href="{asst_url}" target="_blank" rel="noopener noreferrer">{win_txt}</a>',
            'assistant.askBar',
        )
        doc = replace_one(
            doc,
            r'(<div id="loginHint" hidden>\n<div><strong>登录遇到问题？</strong><span>)[^<]*(</span></div>)',
            f'<div id="loginHint" hidden>\n<div><strong>登录遇到问题？</strong><span>{login_copy}</span></div>',
            'assistant.loginCopy',
        )
        doc = replace_one(
            doc,
            r'(<div class="askStage"><iframe title=")[^"]*(" referrerpolicy="no-referrer"></iframe></div>)',
            f'<div class="askStage"><iframe title="{name_attr}" referrerpolicy="no-referrer"></iframe></div>',
            'assistant.iframe',
        )

    # 7. Refresh cache-busting query params for cases.js, faq-cloud.js, library.js, notices.js
    for fname in ('cases.js', 'faq-cloud.js', 'library.js', 'notices.js'):
        tag = hashlib.sha256((ROOT / fname).read_bytes()).hexdigest()[:12]
        doc = replace_one(
            doc,
            rf'{re.escape(fname)}\?v=[a-zA-Z0-9_-]+',
            f'{fname}?v={tag}',
            f'index.html {fname} tag',
        )

    (ROOT / 'index.html').write_text(doc, 'utf-8')


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument('--snapshot', type=Path, help='Use local cloud-snapshot.json instead of fetching from FX')
    ap.add_argument('--publish', action='store_true', help='Also run tools/sync_fx.py --publish after updating')
    args = ap.parse_args()

    cloud = load_cloud(args.snapshot)
    faq, examples, install = cloud['faq'], cloud['examples'], cloud['install']
    print(
        f"Loaded cloud data: faq v{faq['version']} ({faq['revision']}, {len(faq['items'])} items, "
        f"{len(faq.get('notices', []))} notices), examples v{examples['version']} ({len(examples['items'])} cases), "
        f"install v{install['version']} ({len(install['items'])} items)",
        flush=True,
    )

    update_cases_js(examples)
    update_faq_json(faq)
    update_app_js(faq, examples)
    update_notices_js(faq)
    update_library_js(faq, examples, install)
    update_index_html(faq, install)

    for js_file in ('cases.js', 'app.js', 'notices.js', 'library.js'):
        subprocess.run(['node', '--check', str(ROOT / js_file)], check=True)
    print('Synced all static defaults and verified JS syntax.', flush=True)

    if args.publish:
        subprocess.run([sys.executable, '-B', str(ROOT / 'tools/sync_fx.py'), '--publish'], check=True)


if __name__ == '__main__':
    main()
