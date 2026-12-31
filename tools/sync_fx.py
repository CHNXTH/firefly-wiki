"""Run after selecting a new firefly-wiki-skills release. Default preview, --publish for FX."""
import argparse,base64,concurrent.futures,hashlib,io,json,os,re,shutil,subprocess,tempfile,zipfile
from pathlib import Path
root=Path(__file__).resolve().parents[1]
owner='travis.xie'
host='https://fx.nioint.com/agent-pages/user/'+owner+'/'
intro='firefly-wiki-introduction'
skills='firefly-wiki-skills'
names=['ks-firefly-wiki-setup','ks-firefly-wiki-reader']
def check(cond,msg):
 if not cond:raise SystemExit(msg)
def get(url):
 return subprocess.check_output(['curl','-q','-fsS','--retry','2','--max-time','45',url])
def check_setup_docs(z):
 prefix=names[0]+'/'
 for path in z.namelist():
  rel=path[len(prefix):]
  if rel.startswith(('tests/','work/','backups/')):raise SystemExit('Non-runtime files: '+rel)
  if rel.endswith('.md') and (rel=='SKILL.md' or rel.startswith('references/')):
   content=z.read(path).decode()
   for phrase in ('可选接入','可跳过','按你的要求跳过','旧版模板','测试记录','模拟测试','讨论过程','隔离测试','测试截图'):
    check(phrase not in content,'Review setup guide: '+rel+' / '+phrase)
 check('scripts/setup_all.py' in z.read(prefix+'SKILL.md').decode(),'Missing setup entry')
 check(z.read(prefix+'references/firefly-kit.md').decode().startswith('# Firefly Kit 配置'),'Unexpected Kit heading')
def read_release(version):
 check(re.fullmatch(r'[0-9]{14}-[a-z0-9]+',version),'Invalid FX version')
 base=host+skills+'/revision/'+version+'/'
 manifest=json.loads(get(base+'manifest.json'))
 def load(name):
  pack=json.loads(get(base+name+'.json'))
  data=base64.b64decode(pack['data'],validate=True)
  digest=hashlib.sha256(data).hexdigest()
  check(pack['filename']==name+'.zip' and pack['encoding'].lower()=='base64' and digest==pack['sha256']==manifest[name+'.zip'],'Digest or filename mismatch '+name)
  with zipfile.ZipFile(io.BytesIO(data)) as z:
   check(z.testzip() is None and name+'/SKILL.md' in z.namelist(),'Invalid ZIP '+name)
   if name==names[0]:check_setup_docs(z)
  return digest,data
 with concurrent.futures.ThreadPoolExecutor(2) as pool:packs=list(pool.map(load,names))
 with zipfile.ZipFile(io.BytesIO(packs[0][1])) as setup:
  check(setup.read(names[0]+'/assets/'+names[1]+'.zip')==packs[1][1],'Setup contains a different Reader release')
 return base,packs
def render(js,html,base,packs):
 for key,val in zip(['skillBase','setupHash','readerHash'],[base]+[p[0] for p in packs]):
  js,n=re.subn("const "+key+"='[^']*';","const "+key+"='"+val+"';",js)
  check(n==1,'Missing or duplicate '+key)
 check('${skillBase}ks-firefly-wiki-setup.json' in js and 'SHA-256：${setupHash}' in js and '/firefly-wiki-skills/latest/' not in js,'Unexpected template')
 update=js.partition(' update:`')[2].partition('`')[0]
 check(all(token in update for token in ('${skillBase}ks-firefly-wiki-setup.json','${setupHash}','${readerHash}','ks-firefly-wiki-setup/assets/ks-firefly-wiki-reader.zip')),'Unexpected Reader update instruction')
 check(html.count('data-copy="setup"')==2 and html.count('data-copy="update"')==1,'Missing copy controls')
 tag=hashlib.sha256(js.encode()).hexdigest()[:16]
 html,n=re.subn(r'app[.]js[?]v=[a-zA-Z0-9_-]+','app.js?v='+tag,html)
 check(n==1,'Missing app.js tag')
 return js,html
def main():
 ap=argparse.ArgumentParser();ap.add_argument('--publish',action='store_true');ap.add_argument('--stage',type=Path,default=Path.home()/'.agents/skills/fx-pages-publish/scripts/stage.mjs');a=ap.parse_args()
 tmp=Path(tempfile.mkdtemp(prefix='wiki-release-'));print(tmp,flush=True)
 def fx(w,*args):
  return json.loads(subprocess.check_output(['fx-agent-pages',*args,'--json'],cwd=w))
 check(fx(tmp,'whoami')['username']==owner,'Unexpected FX identity')
 def detail(code):
  w=tmp/code;w.mkdir(exist_ok=True)
  (w/'package.json').write_text(json.dumps(dict(private=True,fxAgentPages=dict(code=code))))
  p=fx(w,'page','detail')
  check(p['subjectType']=='user' and p['subjectKey']==owner and p['pageKey']==code and p['status']=='active','Unexpected FX target')
  return p['currentVersion']
 src=detail(skills);live=detail(intro)
 base,packs=read_release(src['version'])
 print(base,packs[0][0],flush=True)
 site=tmp/'source';site.mkdir()
 files=set(live['filePaths']) | {'library.js','faq-cloud.js','notices.js','notices.css','tools/media-preview/editor.css','tools/media-preview/editor.js'}
 for f in sorted(files):
  x=root/f
  check(not Path(f).is_absolute() and '..' not in Path(f).parts and x.resolve()==x and x.is_file(),'Check missing or invalid site file '+f)
  (site/f).parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(x,site/f)
 js,html=render((site/'app.js').read_text(),(site/'index.html').read_text(),base,packs)
 (site/'app.js').write_text(js);(site/'index.html').write_text(html)
 subprocess.run(['node','--check',site/'app.js'],check=True)
 out=tmp/'publish'
 subprocess.run(['node',a.stage.resolve(),site,intro,out],check=True)
 subprocess.run(['fx-agent-pages','checklist','--dir','site','--entry','index.html'],cwd=out,check=True)
 if not a.publish:return
 def guard():
  check(detail(skills)['version']==src['version'] and detail(intro)['version']==live['version'],'Concurrent release detected. Start again.')
 guard()
 env=dict(os.environ,NODE_OPTIONS='--require="'+str(root/'tools/fx-pace.cjs')+'"')
 rec=json.loads(subprocess.check_output(['fx-agent-pages','revision','publish','--dir','site','--entry','index.html','--json'],cwd=out,env=env))
 m=rec['manifest'];v=m['revision'];url=host+intro+'/revision/'+v+'/'
 check(m['page']==intro and m['fileCount']==len(files) and rec['access']['revisionUrl']==url,'Check FX receipt')
 def verify(u):
  for f in ['index.html','app.js','style.css','library.js','faq-cloud.js','notices.js','notices.css','tools/media-preview/editor.css','tools/media-preview/editor.js','cases.js','assets/firefly.png']:
   check(get(u+('' if f=='index.html' else f))==(site/f).read_bytes(),'FX mismatch '+f)
 verify(url);guard()
 fx(out,'release','select','--revision',v,'--for-sure')
 check(detail(intro)['version']==v,'Check live version')
 verify(host+intro+'/latest/')
 for f in ['app.js','index.html']:shutil.copyfile(site/f,root/f)
 for name,(_,data) in zip(names,packs):(root/'downloads'/(name+'.zip')).write_bytes(data)
 print('Verified',v,'previous',live['version'],'skills',src['version'])
if __name__=='__main__':main()
