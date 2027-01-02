(()=>{
const trial=location.hostname==='127.0.0.1'&&window.wikiEditor;
const fallbackFAQ=[
 {
  "body": "Firefly Wiki 提供网页、飞书机器人和 Agent 三种使用方式，均按本人权限访问同一套知识。\n\n• 网页端：打开知识中心即可提问，适合快速查询概念、核对原文。\n\n• 飞书机器人：在会话中 @机器人提问，适合团队讨论时随手查证。\n\n• Agent：调用 $ks-firefly-wiki-reader 后提问，适合多轮核对、查看原图和表格、读取会议逐字稿，或将结果整理成 PPT、网页、图表和交互演示。",
  "category": "快速入门",
  "id": "start",
  "media": [
   {
    "type": "image",
    "url": "https://fx.nioint.com/agent-pages/user/travis.xie/firefly-wiki-library/revision/20270101055800-2c415521/d7b30e82-646a-438c-8fbd-1238e8bf6398.png"
   },
   {
    "type": "image",
    "url": "https://fx.nioint.com/agent-pages/user/travis.xie/firefly-wiki-library/revision/20261231064042-06b2d4e8/85c033eb-8c4b-4a3f-b190-28890e3b814e.png"
   },
   {
    "type": "image",
    "url": "https://fx.nioint.com/agent-pages/user/travis.xie/firefly-wiki-library/revision/20261231064042-06b2d4e8/6f299a61-7197-4759-acd5-0ac79297549f.png"
   },
   {
    "type": "image",
    "url": "https://fx.nioint.com/agent-pages/user/travis.xie/firefly-wiki-library/revision/20261231064042-06b2d4e8/02e1c7fd-83b1-4e23-a430-befef0c4ab5a.png"
   }
  ],
  "title": "有哪些使用方式？该怎么选？",
  "rich": "<p class=\"\">Firefly Wiki 提供网页、飞书机器人和 Agent 三种使用方式，均按本人权限访问同一套知识。</p><img class=\"\" src=\"https://fx.nioint.com/agent-pages/user/travis.xie/firefly-wiki-library/revision/20270101055800-2c415521/d7b30e82-646a-438c-8fbd-1238e8bf6398.png\" alt=\"正文插图\"><p class=\"\">• 网页端：打开知识中心即可提问，适合快速查询概念、核对原文。</p><img class=\"\" src=\"https://fx.nioint.com/agent-pages/user/travis.xie/firefly-wiki-library/revision/20261231064042-06b2d4e8/85c033eb-8c4b-4a3f-b190-28890e3b814e.png\" alt=\"正文插图\"><p class=\"\">• 飞书机器人：在会话中 @机器人提问，适合团队讨论时随手查证。</p><img class=\"\" src=\"https://fx.nioint.com/agent-pages/user/travis.xie/firefly-wiki-library/revision/20261231064042-06b2d4e8/6f299a61-7197-4759-acd5-0ac79297549f.png\" alt=\"正文插图\"><p class=\"\">• Agent：调用 $ks-firefly-wiki-reader 后提问，适合多轮核对、查看原图和表格、读取会议逐字稿，或将结果整理成 PPT、网页、图表和交互演示。</p><img class=\"\" src=\"https://fx.nioint.com/agent-pages/user/travis.xie/firefly-wiki-library/revision/20261231064042-06b2d4e8/02e1c7fd-83b1-4e23-a430-befef0c4ab5a.png\" alt=\"正文插图\"><br class=\"\">",
  "publishedVersion": "20261231084911"
 },
 {
  "body": "知识中心覆盖 firefly 事业部维护的飞书 Wiki（空间 ID 200671，code firefly_wiki），包括产品 PRD、交互与视觉规范、Figma 资料、项目及版本规划、周会与评审纪要、决策记录、用户反馈和运营复盘等。\n\n知识中心每天同步 Firefly 飞书知识库，通常在 24 小时内完成内容更新。人工整理的知识节点约每周更新一次。核对最新内容或现行条款时，请以本人有权访问的飞书原文为准。",
  "category": "知识检索",
  "id": "scope",
  "media": [
   {
    "type": "image",
    "url": "https://fx.nioint.com/agent-pages/user/travis.xie/firefly-wiki-library/revision/20270101055930-58b3a6b1/7e5b29e0-79e3-4a2f-81af-65cf7f3cfb67.png"
   }
  ],
  "title": "可以检索到哪些资料？",
  "publishedVersion": "20261231084911",
  "rich": "<img class=\"\" src=\"https://fx.nioint.com/agent-pages/user/travis.xie/firefly-wiki-library/revision/20270101055930-58b3a6b1/7e5b29e0-79e3-4a2f-81af-65cf7f3cfb67.png\" alt=\"正文插图\"><br class=\"\"><p class=\"\">知识中心覆盖 firefly 事业部维护的飞书 Wiki（空间 ID 200671，code firefly_wiki），包括产品 PRD、交互与视觉规范、Figma 资料、项目及版本规划、周会与评审纪要、决策记录、用户反馈和运营复盘等。</p><p class=\"\">知识中心每天同步 Firefly 飞书知识库，通常在 24 小时内完成内容更新。人工整理的知识节点约每周更新一次。核对最新内容或现行条款时，请以本人有权访问的飞书原文为准。</p>"
 },
 {
  "body": "调用 $ks-firefly-wiki-reader 后，直接描述问题即可。补充模块名、版本号、时间范围或文档标题，有助于缩小检索范围。\n\n• 对比最近两次项目周会，哪些里程碑有调整？请附会议纪要。\n\n• BL230 AI 推歌目前是什么状态？能作为已上线能力引用吗？\n\n• 用户反馈中哪些已有研发票？请按处理状态分类。\n\n知道文档标题或知识 ID 时，可以直接提供。需要核对图片、表格或会议讨论，也可以在问题中说明。",
  "category": "使用技巧",
  "id": "ask",
  "media": [
   {
    "type": "image",
    "url": "https://fx.nioint.com/agent-pages/user/travis.xie/firefly-wiki-library/revision/20270101055930-58b3a6b1/146eb79f-93d2-4ec2-bff5-cbb096160ed6.png"
   }
  ],
  "title": "怎样提问才能更准确地找到资料？",
  "publishedVersion": "20261231084911",
  "rich": "<img class=\"\" src=\"https://fx.nioint.com/agent-pages/user/travis.xie/firefly-wiki-library/revision/20270101055930-58b3a6b1/146eb79f-93d2-4ec2-bff5-cbb096160ed6.png\" alt=\"正文插图\"><p class=\"\">调用 $ks-firefly-wiki-reader 后，直接描述问题即可。补充模块名、版本号、时间范围或文档标题，有助于缩小检索范围。</p><p class=\"\">• 对比最近两次项目周会，哪些里程碑有调整？请附会议纪要。</p><p class=\"\">• BL230 AI 推歌目前是什么状态？能作为已上线能力引用吗？</p><p class=\"\">• 用户反馈中哪些已有研发票？请按处理状态分类。</p><p class=\"\">知道文档标题或知识 ID 时，可以直接提供。需要核对图片、表格或会议讨论，也可以在问题中说明。</p>"
 },
 {
  "body": "回答基于 firefly Wiki 中可核验的资料，并尽可能附上原文链接、文档版本和适用范围。点击来源链接即可核对。\n\n回答会区分已发布、规划、开发中（WIP）、评审方案和待确认等状态。PRD、设计稿和会议讨论不能单独证明功能已上线。来源存在差异时，回答会说明差异及所依据的材料。",
  "category": "知识检索",
  "id": "source",
  "media": [
   {
    "type": "image",
    "url": "https://fx.nioint.com/agent-pages/user/travis.xie/firefly-wiki-library/revision/20270101060053-976f894a/ba2d44cf-ffa3-4ce9-a106-91183634e952.png"
   }
  ],
  "title": "如何核实回答并找到原文？",
  "publishedVersion": "20261231084911",
  "rich": "<img class=\"\" src=\"https://fx.nioint.com/agent-pages/user/travis.xie/firefly-wiki-library/revision/20270101060053-976f894a/ba2d44cf-ffa3-4ce9-a106-91183634e952.png\" alt=\"正文插图\"><p class=\"\">回答基于 firefly Wiki 中可核验的资料，并尽可能附上原文链接、文档版本和适用范围。点击来源链接即可核对。</p><p class=\"\">回答会区分已发布、规划、开发中（WIP）、评审方案和待确认等状态。PRD、设计稿和会议讨论不能单独证明功能已上线。来源存在差异时，回答会说明差异及所依据的材料。</p>"
 },
 {
  "body": "读取这些内容需要有效的本人飞书会话。可通过 Setup 或按提示扫码恢复登录和导出会话，通常无需重装 Skill。会话有效时无需重复扫码。\n\n多维表格和电子表格转换为 Markdown 后，格式、公式或图片可能有所变化。重要数据请与原表核对，画板等内容可在飞书中查看。若未授权飞书，仍可在已有权限范围内检索知识中心。",
  "category": "故障排查",
  "id": "media",
  "media": [
   {
    "type": "image",
    "url": "https://fx.nioint.com/agent-pages/user/travis.xie/firefly-wiki-library/revision/20270101060114-445d7c4c/cc2b6009-06e1-4b52-a759-8ecbf3cb8988.png"
   }
  ],
  "title": "Agent 读不到飞书图片、表格或会议记录怎么办？",
  "publishedVersion": "20261231084911",
  "rich": "<img class=\"\" src=\"https://fx.nioint.com/agent-pages/user/travis.xie/firefly-wiki-library/revision/20270101060114-445d7c4c/cc2b6009-06e1-4b52-a759-8ecbf3cb8988.png\" alt=\"正文插图\"><br class=\"\"><p class=\"\">读取这些内容需要有效的本人飞书会话。可通过 Setup 或按提示扫码恢复登录和导出会话，通常无需重装 Skill。会话有效时无需重复扫码。</p><p class=\"\">多维表格和电子表格转换为 Markdown 后，格式、公式或图片可能有所变化。重要数据请与原表核对，画板等内容可在飞书中查看。若未授权飞书，仍可在已有权限范围内检索知识中心。</p>"
 },
 {
  "body": "建议依次检查网络、权限和同步情况。\n\n• 公司网络：连接 NIO 内网或通过飞连 VPN 接入，使用统一 PAC 代理。\n\n• 本人权限：使用本人账号完成 KS SSO，并确认已获得空间只读权限。飞书集成节点同步原文权限，人工整理节点按部门授权管理。搜索到线索后，仍需具备原文访问权限。\n\n• 同步与检索：刚更新的资料可能尚未同步。可尝试更换关键词、输入准确标题，或直接核对飞书原文。\n\n网络故障、权限不足或检索无结果时，系统不会反复触发登录。请按对应原因处理。",
  "category": "故障排查",
  "id": "access",
  "media": [
   {
    "type": "image",
    "url": "https://fx.nioint.com/agent-pages/user/travis.xie/firefly-wiki-library/revision/20270101060053-976f894a/f8e35ce1-b254-4b88-adf9-159c483415ff.png"
   }
  ],
  "title": "为什么打不开知识中心，或搜不到资料？",
  "publishedVersion": "20261231084911",
  "rich": "<img class=\"\" src=\"https://fx.nioint.com/agent-pages/user/travis.xie/firefly-wiki-library/revision/20270101060053-976f894a/f8e35ce1-b254-4b88-adf9-159c483415ff.png\" alt=\"正文插图\"><p class=\"\">建议依次检查网络、权限和同步情况。</p><p class=\"\">• 公司网络：连接 NIO 内网或通过飞连 VPN 接入，使用统一 PAC 代理。</p><p class=\"\">• 本人权限：使用本人账号完成 KS SSO，并确认已获得空间只读权限。飞书集成节点同步原文权限，人工整理节点按部门授权管理。搜索到线索后，仍需具备原文访问权限。</p><p class=\"\">• 同步与检索：刚更新的资料可能尚未同步。可尝试更换关键词、输入准确标题，或直接核对飞书原文。</p><p class=\"\">网络故障、权限不足或检索无结果时，系统不会反复触发登录。请按对应原因处理。</p>"
 },
 {
  "body": "网页端适合快速查资料、核对原文。需要结合图片、表格和会议逐字稿开展多轮核对，或继续制作 PPT、网页、数据图表和交互演示时，可以在本地 Agent 中调用 $ks-firefly-wiki-reader。\n\n网页端、飞书机器人和 Agent 使用同一套知识与权限体系，可按任务选择入口。",
  "category": "快速入门",
  "id": "agent",
  "media": [
   {
    "type": "image",
    "url": "https://fx.nioint.com/agent-pages/user/travis.xie/firefly-wiki-library/revision/20270101060326-d13e2df7/b986c0fe-5429-4732-b4da-b1c973b18d5a.png"
   }
  ],
  "title": "网页端和本地 Agent 有什么区别？",
  "publishedVersion": "20261231084911",
  "rich": "<img class=\"\" src=\"https://fx.nioint.com/agent-pages/user/travis.xie/firefly-wiki-library/revision/20270101060326-d13e2df7/b986c0fe-5429-4732-b4da-b1c973b18d5a.png\" alt=\"正文插图\"><p class=\"\">网页端适合快速查资料、核对原文。需要结合图片、表格和会议逐字稿开展多轮核对，或继续制作 PPT、网页、数据图表和交互演示时，可以在本地 Agent 中调用 $ks-firefly-wiki-reader。</p><p class=\"\">网页端、飞书机器人和 Agent 使用同一套知识与权限体系，可按任务选择入口。</p>"
 },
 {
  "id": "4b643013-9943-49ce-b855-f323a9296a17",
  "category": "使用技巧",
  "title": "如何修复Codex重连问题",
  "body": "将下述Prompt发给你的Codex\n\n帮我排查并修复 Codex Desktop 一直 Reconnecting 的问题。检查网络和本地代理，确认实际代理协议及端口。若需要代理，请备份现有配置，按当前版本支持的方式设置 HTTP_PROXY 和 HTTPS_PROXY，保留其他配置。验证连接，并说明修改内容及是否需要重启 Codex。",
  "media": [
   {
    "type": "image",
    "url": "https://fx.nioint.com/agent-pages/user/travis.xie/firefly-wiki-library/revision/20261231081052-c36d8bf4/5c57860d-de11-4e9c-bd4a-18ec8e4a40ba.png"
   }
  ],
  "rich": "<b class=\"\">将下述Prompt发给你的Codex</b><br class=\"\"><ul class=\"\"><li class=\"\">帮我排查并修复 Codex Desktop 一直 Reconnecting 的问题。检查网络和本地代理，确认实际代理协议及端口。若需要代理，请备份现有配置，按当前版本支持的方式设置 HTTP_PROXY 和 HTTPS_PROXY，保留其他配置。验证连接，并说明修改内容及是否需要重启 Codex。</li></ul><div class=\"\"><img class=\"\" src=\"https://fx.nioint.com/agent-pages/user/travis.xie/firefly-wiki-library/revision/20261231081052-c36d8bf4/5c57860d-de11-4e9c-bd4a-18ec8e4a40ba.png\" alt=\"正文插图\"><br class=\"\"></div>",
  "publishedVersion": "20261231084911"
 },
 {
  "id": "3ddc3b01-b996-4b3e-b688-c308136c9259",
  "category": "使用技巧",
  "title": "与NIO Chat的区别",
  "body": "更新中",
  "media": [],
  "rich": "更新中<p class=\"\"></p>",
  "publishedVersion": "20261231084911"
 }
];
/*CLOUD_META_START*/const cloudSnapshotMeta={"faqVersion": 53, "faqRevision": "20270102133115-ba38a73a", "examplesVersion": 2, "installVersion": 2, "categories": ["快速入门", "使用技巧", "故障排查", "知识检索"], "syncedAt": "2027-01-02 21:31:36"};/*CLOUD_META_END*/
const params=new URLSearchParams(location.search),admin=params.has('admin'),question=params.get('question');
const endpoint='https://fxs.nioint.com/api/functions/run/travis.xie/firefly-wiki-content/';
const el=(tag,cls='',value='')=>Object.assign(document.createElement(tag),{className:cls,textContent:value});
const button=(label,fn,cls='')=>Object.assign(el('button',cls,label),{onclick:fn,type:'button'});
// Only typed text and links are configurable. Preserve inline SVGs and article links.
const sectionsConfig={header:[],home:[],about:[],assistant:[],footer:[]};
function setting(section,id,title,value,apply,kind='text'){
 sectionsConfig[section].push({id,title,value,apply,kind})
}
const validHTTPS=s=>{try{return /^https:\/\/[^\s\\]+$/i.test(s)&&!!new URL(s).hostname}catch{return false}};
const anchors=['#about','#examples','#install','#faq'];
function bindText(section,id,title,node,kind){
 const text=[...node.childNodes].find(n=>n.nodeType===3&&n.data.trim());
 if(text)setting(section,id,title,text.data.trim(),v=>text.data=text.data.replace(/\S[\s\S]*\S|\S/,()=>v),kind)
}
function bindLink(section,id,title,node){
 setting(section,id,title,node.href,v=>{node.href=v},'url')
}
bindText('header','brand','品牌名称',$('header .brand-name'));
all('#nav a').forEach((node,i)=>bindText('header','tab'+i,'栏目 '+(i+1),node));
for(const [id,label] of [['community','飞书群'],['guide','使用指南']]){
 const node=$('header .'+id);
 bindText('header',id,label+'按钮',node);bindLink('header',id+'URL',label+'链接',node)
}
bindText('home','title','首屏标题',$('.intro h1'));
bindText('home','line','副标题',$('.intro p'));
bindText('home','web','网页版按钮文案',$('.web-entry'));
setting('home','webTip','网页版悬停提示（留空隐藏）',$('#webTip').textContent,v=>{
 $('#webTip').textContent=v.trim()
},'optional');
bindLink('home','webURL','网页版跳转链接',$('.web-entry'));
const setupURL=skillBase+'ks-firefly-wiki-setup.json';
const tokens=[['{{安装包}}',setupURL],['{{安装校验值}}',setupHash],['{{Reader校验值}}',readerHash],['{{Reader包}}',skillBase+'ks-firefly-wiki-reader.json']];
function expand(v){for(const [tag,value] of tokens)v=v.replaceAll(tag,value);return v}
function compact(v){for(const [tag,value] of tokens)v=v.replaceAll(value,tag);return v}
for(const key of ['setup','update']){
 const title=key==='setup'?'安装':'更新 Skill';
 bindText('home',key+'Label',title+'按钮',$('.intro [data-copy="'+key+'"]'));
 setting('home',key,title+'指令',messages[key],v=>messages[key]=v,'command');
 if(key==='setup'){
  bindText('home','download','下载按钮',$('.intro [data-dialog="packs"]'));
  all('#files a[download]').forEach((a,i)=>setting('home','package'+i,(i?'Reader':'Setup')+' 下载链接',tokens[i?3:0][1],v=>a.href=v,'url'));
  bindLink('home','manual','下载面板 · 安装指南',$('#files a:not([download])'))
 }
}
bindText('about','label','模块标签',$('#about .tag'));
bindText('about','title','模块标题',$('#about h2'));
// Rebuild old paragraph settings in a detached copy before the first rich edit.
const storyTemplate=$('#about').cloneNode(true);
const storyParts=[['origin','开篇正文'],['evolution','发展历程'],['principle','结尾说明']];
function storyHTML(saved,id){
 if(typeof saved[id]==='string')return saved[id];
 const copy=storyTemplate.cloneNode(true);
 if(validHTTPS(saved.center))copy.querySelector('#knowledge-center').href=saved.center;
 copy.querySelectorAll('.story p,.story h3,.principle').forEach((p,i)=>{
  const v=saved['story'+i];if(typeof v!=='string')return;
  const a=p.querySelector('a');
  if(!a){p.textContent=v;return}
  const parts=v.split('【'+a.textContent.trim()+'】');
  if(parts.length===2)p.replaceChildren(parts[0],a,parts[1])
 });
 return wikiEditor.read(copy.querySelector('.'+id).innerHTML,true).innerHTML
}
for(const [id,title] of storyParts)setting('about',id,title,'',v=>{
 const target=$('#about .'+id);
 const clean=wikiEditor.read(v,true);
 for(const a of clean.querySelectorAll('a'))a.className='source-link';
 target.replaceChildren(...clean.childNodes);
 for(const child of target.children)entrances.observe(child)
},'rich');
bindLink('about','center','检索流程图 · NIO 知识中心',$('.cloud-flow a'));
bindText('about','more','了解更多按钮',$('#about .textlink'));
bindLink('about','moreURL','了解更多链接',$('#about .textlink'));
bindText('assistant','name','助手名称',$('.askBar strong'));
setting('assistant','entry','入口文案（留空仅显示图标）','',v=>{
 const trigger=$('#wikiAsk');
 trigger.setAttribute('aria-label',v);
 trigger.dataset.caption=v
},'optional');
bindText('assistant','hover','悬停提示',$('#wikiAsk span'));
bindText('assistant','window','新窗口按钮',$('.askBar a'));
bindLink('assistant','url','内嵌网站及新窗口链接',$('.askBar a'));
bindText('assistant','loginCopy','登录提示文案',$('#loginHint span'));
setting('assistant','loginMode','登录提示','auto',v=>{
 $('#wikiChat').dataset.loginMode=v==='manual'?'manual':'auto'
},'loginMode');
const zoomValues=['auto',...Array.from({length:17},(_,i)=>String(40+i*5)),'68'].sort((a,b)=>a==='auto'?-1:b==='auto'?1:Number(a)-Number(b));
const validZoom=v=>zoomValues.includes(String(v));
const cropValues=['0','48','56','60','64','72','80','96','120','260'];
const validCrop=(v,side)=>cropValues.includes(v)&&(side||v!=='260');
for(const [id,title,property,side] of [
 ['cropTop','顶部区域裁切（对话和完整页）','--ask-crop-top',false],
 ['cropLeft','左侧导航裁切（仅完整页）','--ask-crop-left',true]
])setting('assistant',id,title,'0',v=>{
 const panel=$('#wikiChat');
 if(validCrop(v,side)&&v!=='0')panel.style.setProperty(property,v+'px');
 else panel.style.removeProperty(property)
},side?'cropSide':'cropTop');
const validLayout=v=>['conversation','full'].includes(v);
const validDimension=(v,axis)=>axis==='width'&&v==='auto'||/^\d+$/.test(v)&&Number(v)>=(axis==='width'?420:360)&&Number(v)<=(axis==='width'?1600:1100);
for(const [id,axis,property,value] of [
 ['sizeWidth','width','--assistant-width','auto'],['sizeHeight','height','--assistant-height','630']
])setting('assistant',id,axis==='width'?'助手框宽度':'助手框高度',value,v=>{
 const panel=$('#wikiChat');
 if(validDimension(v,axis)&&v!=='auto')panel.style.setProperty(property,v+'px');
 else panel.style.removeProperty(property)
},axis);
setting('assistant','layout','默认展示模式','conversation',v=>{
 const panel=$('#wikiChat');
 panel.dataset.defaultLayout=validLayout(v)?v:'conversation';
 panel.dispatchEvent(new Event('assistant-default-layout'))
},'layout');
setting('assistant','zoom','内嵌网页缩放比例','auto',v=>{
 const panel=$('#wikiChat');
 if(!validZoom(v)||v==='auto')panel.style.removeProperty('--configured-ask-scale');
 else panel.style.setProperty('--configured-ask-scale',String(Number(v)/100))
},'scale');
bindText('footer','brand','页脚品牌',$('.footer-inner .brand'));
bindText('footer','tagline','页脚说明',$('.footer-inner p'));
const initialLinks=Array.from(all('.footer-inner nav a'),a=>({title:a.textContent.trim(),href:a.getAttribute('href')}));
function prepareFooter(){
 for(const a of all('.footer-inner nav a')){
  if(a.hasAttribute('data-label'))continue;
  a.dataset.label=a.textContent.trim();a.replaceChildren(el('span','',a.dataset.label))
 }
}
prepareFooter();
function migrateWebEntry(settings={}){
 const {web,webURL,...about}=settings.about||{};
 if(web===undefined&&webURL===undefined)return settings;
 return {...settings,about,home:{web,webURL,...settings.home}}
}
function applySettings(settings={}){
 settings=migrateWebEntry(settings);
 for(const [key,fields] of Object.entries(sectionsConfig)){
  for(const field of fields){
   if(field.kind==='rich')continue;
   if(key==='home'&&field.id.startsWith('package')&&settings.home?.release!==skillBase)continue;
   const value=settings[key]?.[field.id];
   if(typeof value!=='string'||(!value.trim()&&field.id!=='webTip'))continue;
   const v=key==='home'?expand(value):value;
   if(field.kind==='url'&&!validHTTPS(v))continue;
   field.apply(v)
  }
 }
 if(settings.about){
  for(const field of sectionsConfig.about.filter(f=>f.kind==='rich'))field.apply(storyHTML(settings.about,field.id))
 }
 $('#wikiChat').setAttribute('aria-label',$('.askBar strong').textContent);
 const frame=$('#wikiChat iframe');frame.title=$('.askBar strong').textContent;
 $('#wikiChat').dispatchEvent(new Event('assistant-configured'));
 if(frame.hasAttribute('src')&&frame.src!==$('.askBar a').href)frame.src=$('.askBar a').href;
 const links=settings.footer?.links;
 if(Array.isArray(links))$('.footer-inner nav').replaceChildren(...links.filter(l=>l.title&&(anchors.includes(l.href)||validHTTPS(l.href))).map(l=>{
  const a=el('a','',l.title);a.href=l.href;
  if(!anchors.includes(l.href)){a.target='_blank';a.rel='noopener noreferrer'}
  return a
 }))
 prepareFooter()
}
function assistantPreview(controls,changed){
 const root=el('section','assistant-preview'),heading=el('h3','','助手实时预览');
 const help=el('p','section-help','拖动右边、底边或右下角调整尺寸，也可锁定宽高比例。预览默认使用示意页面，加载真实页面可检查内嵌效果。');
 const tools=el('div','preview-controls'),canvas=el('div','preview-canvas');
 const size=el('div','preview-sizer'),panel=el('div','assistant-preview-window');
 const bar=el('div','askBar'),name=el('strong','','firefly Wiki · AI 助手');
 bar.append(name,el('span','preview-bar-button','新窗口 ↗'),el('span','preview-bar-button','完整页'),el('span','preview-bar-button','×'));
 const viewport=el('div','askViewport'),stage=el('div','askStage'),frame=el('iframe');
 frame.title='助手预览';frame.referrerPolicy='no-referrer';
 const mock='<!doctype html><meta charset="utf-8"><style>*{box-sizing:border-box}body{margin:0;font:20px system-ui,sans-serif;color:#182442;background:#fff}header{height:72px;background:#f3f3f5;padding:20px 24px;white-space:nowrap}aside{position:absolute;top:72px;bottom:0;left:0;width:60px;background:#f3f3f5;text-align:center;line-height:72px}main{position:absolute;top:72px;bottom:0;left:316px;width:832px;display:flex;flex-direction:column;justify-content:center;gap:20px;padding:24px}h1{font-size:32px;margin:0}section{border:1px solid #d8dbe3;border-radius:14px;height:110px;padding:16px;color:#8992a3}b{float:right;color:#758096}@media(max-width:1100px){main{left:60px;width:calc(100% - 60px)}}</style><header>←　firefly Wiki 答疑　　 基本信息　　 权限管理</header><aside>▤<br>⌕<br>☏</aside><main><h1>👋 Hi，有什么可以帮忙的？</h1><div>可以试试问我这些问题～</div><section>请输入…<b>↑</b></section></main>';
 frame.srcdoc=mock;stage.append(frame);viewport.append(stage);panel.append(bar,viewport);size.append(panel);canvas.append(size);
 let real=false,ratio=0,fit=1,drag=null,raf=0,pending=null;
 const field=(label,box)=>{const l=el('label','',label);l.append(box);tools.append(l)};
 const number=(min,max)=>Object.assign(el('input'),{type:'number',min:String(min),max:String(max),step:'1'});
 const wBox=number(420,1600),hBox=number(360,1100);
 field('宽度 px',wBox);field('高度 px',hBox);
 const ratios=el('select');
 for(const [v,t] of [['0','自由比例'],['1.7777778','16:9'],['1.5','3:2'],['1.3333333','4:3'],['1','1:1'],['current','锁定当前比例']]){
  const o=el('option','',t);o.value=v;ratios.append(o)
 }
 field('宽高比例',ratios);
 const reset=button('恢复自适应',()=>{controls.get('sizeWidth').value='auto';controls.get('sizeHeight').value='630';ratio=0;ratios.value='0';changed();draw()},'pill grey');
 const load=button('加载真实页面',()=>{
  if(real){frame.removeAttribute('src');frame.srcdoc=mock;real=false;load.textContent='加载真实页面';return}
  const url=controls.get('url').value;
  if(!validHTTPS(url))return;
  frame.removeAttribute('srcdoc');frame.src=url;real=true;load.textContent='返回示意预览'
 },'pill grey');
 tools.append(reset,load);
 const handles=[];
 for(const [axis,label] of [['x','调整宽度'],['y','调整高度'],['both','调整宽高']]){
  const h=button('',()=>{},'preview-handle '+axis);h.type='button';h.setAttribute('aria-label',label);h.title=label;
  handles.push(h);size.append(h);
  h.addEventListener('pointerdown',e=>{
   if(e.button!==0)return;
   e.preventDefault();h.setPointerCapture(e.pointerId);
   const rect=size.getBoundingClientRect();
   drag={axis,x:e.clientX,y:e.clientY,w:Number(wBox.value),h:Number(hBox.value),fit,left:rect.left-canvas.getBoundingClientRect().left+canvas.scrollLeft};
   size.classList.add('dragging');size.style.marginLeft=drag.left+'px';size.style.marginRight='0';
  });
  h.addEventListener('pointermove',e=>{
   if(!drag)return;
   const dx=(e.clientX-drag.x)/drag.fit,dy=(e.clientY-drag.y)/drag.fit;
   pending=[drag.w+(drag.axis==='y'?0:dx),drag.h+(drag.axis==='x'?0:dy),drag.axis==='y'||drag.axis==='both'&&Math.abs(dy)>Math.abs(dx)?'y':'x'];
   if(!raf)raf=requestAnimationFrame(()=>{raf=0;if(pending){setSize(...pending);pending=null}draw(false)})
  });
  const end=()=>{if(!drag)return;if(raf){cancelAnimationFrame(raf);raf=0}if(pending){setSize(...pending);pending=null}
   drag=null;size.classList.remove('dragging');size.style.removeProperty('margin-left');size.style.removeProperty('margin-right');draw()};
  h.addEventListener('pointerup',end);h.addEventListener('pointercancel',end);h.addEventListener('lostpointercapture',end);
  h.addEventListener('keydown',e=>{
   const delta={ArrowLeft:[-10,0],ArrowRight:[10,0],ArrowUp:[0,-10],ArrowDown:[0,10]}[e.key];
   if(!delta)return;e.preventDefault();
   setSize(Number(wBox.value)+delta[0],Number(hBox.value)+delta[1],axis==='y'||delta[1]?'y':'x');draw()
  });
 }
 const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
 function setSize(w,h,axis){
  if(ratio){
   if(axis==='y'){h=clamp(h,Math.max(360,420/ratio),Math.min(1100,1600/ratio));w=h*ratio}
   else{w=clamp(w,Math.max(420,360*ratio),Math.min(1600,1100*ratio));h=w/ratio}
  }else{w=clamp(w,420,1600);h=clamp(h,360,1100)}
  controls.get('sizeWidth').value=String(Math.round(w));controls.get('sizeHeight').value=String(Math.round(h));changed()
 }
 function draw(refit=true){
  const zoom=controls.get('zoom').value,scale=zoom==='auto'?.68:Number(zoom)/100;
  const raw=controls.get('sizeWidth').value;
  const w=raw==='auto'?Math.round(Math.max(760,832*scale+24)):Number(raw);
  const h=Number(controls.get('sizeHeight').value)||630;
  wBox.value=String(w);hBox.value=String(h);
  if(refit&&!drag)fit=Math.min(1,Math.max(1,canvas.clientWidth-28)/w,430/h);
  size.style.width=w*fit+'px';size.style.height=h*fit+'px';
  panel.style.width=w+'px';panel.style.height=h+'px';panel.style.transform='scale('+fit+')';
  name.textContent=controls.get('name').value||'firefly Wiki · AI 助手';
  panel.classList.toggle('full-page',controls.get('layout').value==='full');
  panel.style.setProperty('--ask-scale',String(scale));
  panel.style.setProperty('--ask-crop-top',controls.get('cropTop').value+'px');
  panel.style.setProperty('--ask-crop-left',controls.get('cropLeft').value+'px');
  const s=stage.getBoundingClientRect(),v=viewport.getBoundingClientRect();
  if(s.width>v.width)viewport.scrollLeft=(viewport.scrollWidth-viewport.clientWidth)/2
 }
 wBox.addEventListener('change',()=>{setSize(Number(wBox.value)||760,Number(hBox.value)||630,'x');draw()});
 hBox.addEventListener('change',()=>{setSize(Number(wBox.value)||760,Number(hBox.value)||630,'y');draw()});
 ratios.addEventListener('change',()=>{
  ratio=ratios.value==='current'?Number(wBox.value)/Number(hBox.value):Number(ratios.value);
  if(ratio){setSize(Number(wBox.value),Number(hBox.value),'x');draw()}
 });
 root.append(heading,help,tools,canvas);
 // The form is populated before this preview is created.
 root.addEventListener('assistant-refresh',()=>draw());
 const watched=['zoom','layout','cropTop','cropLeft'];
 for(const id of watched)controls.get(id).addEventListener('change',()=>draw());
 controls.get('name').addEventListener('input',()=>draw());
 let lastWidth=0;
 new ResizeObserver(()=>{if(canvas.clientWidth!==lastWidth){lastWidth=canvas.clientWidth;draw()}}).observe(canvas);
 requestAnimationFrame(()=>draw());
 return root
}
async function settingsEditor(key,nav,route,loading,data){
 data.settings=migrateWebEntry(data.settings);
 const form=el('form','site-fields'),saved=data.settings[key]||{};
 const state=el('span','','版本 '+data.version);state.role='status';
 const save=button('发布修改',()=>form.requestSubmit(),'pill navy');
 nav.append(state,save);
 let dirty=false;
 function changed(){dirty=true;state.textContent='有未发布的修改'}
 form.oninput=changed;
 route.guard(()=>!save.disabled&&(!dirty||confirm('有未发布的修改，确定放弃并切换栏目吗？')));
 window.onbeforeunload=e=>{if(dirty){e.preventDefault();e.returnValue=true}};
 const controls=new Map();
 function input(title,value,kind='text'){
  const label=el('label','',title),box=el(['scale','layout','cropTop','cropSide','loginMode'].includes(kind)?'select':['paragraph','command'].includes(kind)?'textarea':'input');
  if(kind==='cropTop'||kind==='cropSide'){
   const side=kind==='cropSide';
   for(const n of cropValues.filter(n=>validCrop(n,side))){
    const option=el('option','',n==='0'?'显示（0 px）':'裁切 '+n+' px');option.value=n;box.append(option)
   }
   if(!validCrop(value,side))value='0'
  }
  if(kind==='loginMode'){
   box.append(new Option('自动检测','auto'),new Option('仅点击帮助时显示','manual'))
  }
  if(kind==='layout'){
   for(const [v,name] of [['conversation','仅对话'],['full','完整页']]){
    const option=el('option','',name);option.value=v;box.append(option)
   }
   if(!validLayout(value))value='conversation'
  }
  if(kind==='scale'){
   for(const n of zoomValues){const option=el('option','',n==='auto'?'自动（桌面 68%，窄屏 60%）':n+'%');option.value=n;box.append(option)}
  }
  box.required=kind!=='optional';box.value=value;box.autocomplete='off';
  if(kind==='url')box.type='url';
  if(kind==='optional')box.maxLength=12;
  if(kind==='command')box.rows=10;
  if(kind==='paragraph')box.rows=3;
  label.append(box);return {label,box}
 }
 if(key==='assistant')form.append(el('p','section-help','默认模式在每次打开助手时生效。区域裁切会隐藏对应画面，无法禁用跨域网页内部按钮或键盘操作。裁切尺寸按内嵌网页原始像素计算，可能影响登录，必要时使用新窗口。仅对话模式已裁去两侧导航。'));
 if(key==='home')form.append(el('p','section-help','安装与更新指令共用当前固定版本。请保留版本链接和校验值，升级时会自动同步。下载链接支持同一版本的 ZIP 或 JSON。'));
 for(const field of sectionsConfig[key]){
  if(['width','height'].includes(field.kind)){
   const box=el('input');box.type='hidden';box.value=saved[field.id]??field.value;
   controls.set(field.id,box);
   continue
  }
  if(field.kind==='rich'){
   const wrap=el('div','story-edit');
   const x={title:field.title,body:'',media:[],rich:storyHTML(saved,field.id)};
   wikiEditor.mount({x,form:wrap,change:changed,save,noCover:true,textOnly:true});
   controls.set(field.id,wrap.querySelector('[contenteditable]'));form.append(wrap);continue
  }
  const value=key==='home'&&field.id.startsWith('package')&&saved.release!==skillBase?field.value:saved[field.id]??field.value;
  const {label,box}=input(field.title,key==='home'?expand(value):value,field.kind);
  controls.set(field.id,box);form.append(label)
 }
 if(key==='assistant')form.prepend(assistantPreview(controls,changed));
 const links=structuredClone(saved.links||initialLinks);
 if(key==='footer'){
  const rows=el('div','footer-rows');
  function draw(){
   rows.replaceChildren(...links.map((l,i)=>{
    const row=el('div','footer-edit'),name=input('按钮文案',l.title),url=input('跳转链接',l.href);
    name.box.oninput=()=>l.title=name.box.value;url.box.oninput=()=>l.href=url.box.value;
    row.append(name.label,url.label);
    for(const d of [-1,1]){
     const b=button(d<0?'上移':'下移',()=>{links.splice(i+d,0,...links.splice(i,1));changed();draw()},'pill grey');
     b.disabled=!links[i+d];row.append(b)
    }
    row.append(button('删除',()=>{links.splice(i,1);changed();draw()},'pill grey'));return row
   }))
  }
  form.append(el('h3','','页脚按钮'),el('p','section-help','支持 HTTPS 外链和站内位置 #about、#examples、#install、#faq。'),rows,button('＋ 添加按钮',()=>{
   links.push({title:'',href:''});changed();draw();rows.lastElementChild.querySelector('input').focus()
  },'pill grey'));draw()
 }
 form.onsubmit=async e=>{
  e.preventDefault();if(save.disabled)return;
  const progress=t=>state.textContent=t;
  try{
   const next={};
   for(const field of sectionsConfig[key]){
    if(field.kind==='rich'){
     const body=controls.get(field.id),clean=wikiEditor.read(body.innerHTML,true);
     if(!clean.textContent.trim()){body.focus();throw Error('请填写'+field.title)}
     next[field.id]=clean.innerHTML;continue
    }
    const v=controls.get(field.id).value.trim();
    if((!v&&field.kind!=='optional')||field.kind==='url'&&!validHTTPS(v)){
     controls.get(field.id).focus();throw Error('请检查'+field.title)
    }
    if(field.kind==='scale'&&!validZoom(v))throw Error('请选择有效缩放比例');
    if(field.kind==='layout'&&!validLayout(v))throw Error('请选择有效的默认展示模式');
    if(['cropTop','cropSide'].includes(field.kind)&&!validCrop(v,field.kind==='cropSide'))throw Error('请选择有效的裁切尺寸');
    if(['width','height'].includes(field.kind)&&!validDimension(v,field.kind))throw Error('请检查助手框尺寸');
    if(field.kind==='command'&&(!v.includes(setupURL)||!v.includes(setupHash)||field.id==='update'&&(!v.includes(readerHash)||!v.includes('ks-firefly-wiki-setup/assets/ks-firefly-wiki-reader.zip'))))throw Error('请保留指令中的固定版本、校验值及 Reader 路径');
    next[field.id]=key==='home'?compact(v):v
   }
   if(key==='footer'){
    next.links=links.map(l=>({title:l.title.trim(),href:l.href.trim()}));
    if(next.links.some(l=>!l.title||!anchors.includes(l.href)&&!validHTTPS(l.href)))throw Error('请检查页脚按钮文案和链接')
   }
   if(!confirm('发布本模块的修改？'))return;
   form.inert=true;save.disabled=true;
   if(key==='home')for(const i of [0,1]){
    const url=expand(next['package'+i]);
    if(url===tokens[i?3:0][1])continue;
    progress('正在核对下载链接…');
    const response=await fetch(url,{credentials:'omit',signal:AbortSignal.timeout(30000)});
    const bytes=await packageBytes(response);
    const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),v=>v.toString(16).padStart(2,'0')).join('');
    if(!response.ok||hash!==(i?readerHash:setupHash))throw Error('下载文件与当前版本不一致')
   }
   if(key==='home')next.release=skillBase;
   const settings={...data.settings,[key]:next};
   data=await faqCloud.publish(data.items,data,progress,data.notices||[],data.categories||faqCloud.categoriesFor(data),settings);
   dirty=false;progress('已发布 · 版本 '+data.version)
  }catch(err){progress(err.message)}
  finally{form.inert=false;save.disabled=false}
 };
 loading.replaceWith(form)
}
function bubbleEditor(values,change){
 const box=el('details','category-manager bubble-editor');
 box.append(el('summary','','环绕提问气泡 · 10 个位置'),el('p','category-help','点击预览里的气泡修改对应文案。预览按出现阶段分组，位置固定。'));
 const bar=el('div','sub-tabs'),stage=el('div','bubble-stage'),label=el('label','bubble-input'),input=el('input');
 input.maxLength=32;input.required=true;
 let index=0,mobile=innerWidth<780,phase=0;
 const groups=()=>mobile?[[0,1,2,7],[3,5,6,8],[4,9]]:[[0,1,2,3,5,6,7,8],[4,9]];
 function draw(){
  stage.classList.toggle('phone',mobile);
  const car=Object.assign(el('img'),{src:'assets/drive/000.webp',alt:'车辆位置参考'});
  stage.replaceChildren(car);bar.replaceChildren();
  const option=(text,active,fn)=>{
   const b=button(text,fn);b.setAttribute('aria-pressed',String(active));bar.append(b)
  };
  for(const m of [false,true])option(m?'手机':'电脑',mobile===m,()=>{
   mobile=m;phase=groups().findIndex(a=>a.includes(index));draw()
  });
  groups().forEach((group,i)=>option('阶段 '+(i+1),phase===i,()=>{phase=i;index=group[0];draw()}));
  const layout=bubbleLayout(mobile);
  for(const i of groups()[phase]){
   const [side,row]=layout[i];
   const b=button(values[i]||'请输入问题',()=>{index=i;draw();input.focus();input.select()});
   b.dataset.index=i;
   b.setAttribute('aria-pressed',String(i===index));
   b.style.background='var('+bubbleFills[i]+')';
   b.style.top=row*100+'%';
   const width=mobile?390:1440;
   b.style[side<0?'left':'right']=bubbleInset(width,mobile,i)/width*100+'%';
   stage.append(b)
  }
  label.replaceChildren('气泡 '+(index+1)+' / 10',input);
  input.value=values[index]
 }
 input.oninput=()=>{
  values[index]=input.value;stage.querySelector('[aria-pressed=true]').textContent=input.value||'请输入问题';change()
 };
 box.append(bar,stage,label);draw();return box
}
function prepareCase(x){
 const {body,formatted,...rest}=x;
 const linked=!formatted&&body.some(t=>/\]\(https:\/\/(?:nio|project)\.feishu\.cn/.test(t));
 if(linked){
  const content=el('div');content.append(...body.map(answerParagraph));
  rest.rich=content.innerHTML;rest.legacyBody=body
 }
 return {...rest,body:formatted?'':body.join('\n'),media:x.media||[],...(formatted?{rich:body[0]}:{})}
}
async function publishCases(rows,prompts,data,state){
 if(prompts.some(p=>!p.trim()))throw Error('请填写全部气泡文案');
 const items=rows.map(({rich,body,legacyBody,prompts:old,...rest},i)=>({
  ...rest,body:legacyBody|| (rich?[rich]:body.split('\n').filter(s=>s.trim())),...(rich&&!legacyBody?{formatted:true}:{}),...(!i?{prompts:prompts.map(t=>t.trim())}:{})
 }));
 const uploaded=await faqCloud.caseImages(items,t=>state.textContent=t);
 const result=await request('examples',{items:uploaded,version:data.version});
 rows.splice(0,rows.length,...uploaded.map(prepareCase));return {...result,items:uploaded}
}
const steps=Array.from(all('#install > details,.steps article'));
const defaults={
 faq:fallbackFAQ,
 examples:cases.flatMap(([department,items])=>items.map(x=>({...x,department}))),
 install:[{title:$('#install h2').textContent,body:$('#install > p').textContent},...steps.map(x=>{
  const control=x.querySelector('a,button');
  return {title:x.querySelector('h3,summary').textContent,body:Array.from(x.querySelectorAll('p'),p=>p.textContent).join('\n'),action:control?.textContent.trim(),url:control?.href}
 })]
};
async function request(key,payload){
 if(key==='notices'&&admin){
  await faqCloud.authorize();
  const doc=await faqCloud.load();
  return {...doc,faqItems:doc.items,items:doc.notices||[]}
 }
 if(!trial&&key==='faq'&&!admin)return faqCloud.load();
 const res=trial?await trial.data(key,payload):await fetch(endpoint+(admin?'admin/':'read/')+key,{
  credentials:'include',headers:{'x-fx-fn':'2',...(payload?{'Content-Type':'application/json'}:{})},
  method:payload?'POST':'GET',body:payload?JSON.stringify(payload):undefined,signal:AbortSignal.timeout(12000)
 });
 if(admin&&[401,403].includes(res.status))throw Object.assign(Error('登录状态或权限已变更，请刷新页面'),{status:res.status});
 const data=await res.json();
 if(res.status===401&&data.extra?.loginPath){
  const login=new URL(data.extra.loginPath,endpoint);
  if(login.origin===new URL(endpoint).origin){
   const err=new Error('请登录 FX 后重新打开本页');err.login=login.href;
   throw err
  }
 }
 if(!res.ok||!Number.isInteger(data.version))throw Error(res.status===401?'请先登录 FX，再刷新此页':res.status===403?'仅管理员可访问':data.error||'无法读取 FX 数据，请稍后重试');
 return !trial&&key==='faq'&&admin?faqCloud.load():data;
}
function applySteps(data){
 $('#install h2').textContent=data[0].title;$('#install > p').textContent=data[0].body;
 steps.forEach((step,i)=>{
  const x=data[i+1],action=step.querySelector('a,button');
  step.querySelector('h3,summary').textContent=x.title;
  step.querySelectorAll('p').forEach(p=>p.remove());
  step.querySelector('h3,summary').after(...x.body.split('\n').map(t=>el('p','',t)));
  if(action){action.firstChild.nodeValue=x.action+' ';if(x.url)action.href=x.url}
 })
}
function applyCases(data){
 if(Array.isArray(data[0]?.prompts)&&data[0].prompts.length===10&&data[0].prompts.every(p=>typeof p==='string'))examplePrompts.splice(0,10,...data[0].prompts);
 const groups=new Map();
 for(const x of data){
  if(!groups.has(x.department))groups.set(x.department,[]);
  groups.get(x.department).push(x)
 }
 cases.splice(0,cases.length,...groups.entries());refreshCases();
 if(location.hash==='#anima')openAnima()
}
function visual(x){
 const box=el('div','cover');
 const first=x.media.find(m=>m.type==='image');
 const src=x.cover||first?.url;
 const art=()=>{
  const names=['start','scope','ask','source','access','media','agent'];
  const i=Math.max(0,names.indexOf(x.id));
  box.dataset.art=i;
  const paths=[
   'M9 12h30v21H24l-9 6v-6H9z M17 22h.2 M24 22h.2 M31 22h.2',
   'M8 14l16-7 16 7-16 7z M8 23l16 7 16-7 M8 32l16 7 16-7',
   'M8 14l10 10L8 34 M24 34h15 M33 8v10 M28 13h10',
   'M10 9h20l7 7v23H10z M17 19h9 M17 28l5 5 9-10',
   'M24 6l15 6v9q0 13-15 21Q9 34 9 21v-9z M17 23l5 5 10-10',
   'M6 11h36v26H6z M20 18v12l10-6z',
   'M6 9h36v24H6z M24 33v6 M16 39h16 M13 17l5 4-5 4 M23 25h8'
  ];
  box.innerHTML='<div><svg viewBox="0 0 48 48" aria-hidden="true"><path d="'+paths[i]+'"/></svg></div>'
 };
 if(!src&&!x.media.length)art();
 else{
  const media=el(src?'img':'video');
  media.onerror=art;
  if(src){media.alt='';media.loading='lazy';media.src=src}
  else{media.muted=true;media.playsInline=true;media.preload='metadata';media.src=x.media[0].url.split('#')[0]+'#t=0.1'}
  box.append(media)
 }
 if(x.media.some(m=>m.type==='video'))box.append(el('span','playmark','▶'));
 return box
}
const desktop=matchMedia('(min-width:901px)');
const pageSize=()=>desktop.matches?8:6;
let categories=faqCloud.categoriesFor({categories:cloudSnapshotMeta.categories,items:defaults.faq});
let faqRevision=(cloudSnapshotMeta.faqRevision||'').slice(0,14),items=defaults.faq,limit=pageSize(),topic='全部',sort='default',counts={},viewsReady=false;
const viewRequest=async(path,body,keepalive=false)=>{
 const r=await fetch(endpoint+'views'+path,{credentials:'include',keepalive,headers:{'x-fx-fn':'2',...(body?{'Content-Type':'application/json'}:{})},method:body?'POST':'GET',body:body?JSON.stringify(body):undefined,signal:AbortSignal.timeout(12000)});
 if(!r.ok)throw Error('浏览量暂不可用');
 return r.json()
};
async function loadViews(){
 if(trial||location.hostname!=='fx.nioint.com')return;
 try{
  const result={};
  for(let i=0;i<items.length;i+=50){
   const ids=items.slice(i,i+50).map(x=>x.id).join(',');
   Object.assign(result,(await viewRequest('/counts',{ids:ids.split(',')})).counts)
  }
  counts=result;viewsReady=true;render()
 }catch{viewsReady=false;render()}
}
function recordView(id){return viewRequest('/hit',{id},true).catch(()=>null)}
const sortControl=$('.faq-sort'),sortButton=$('#faqSortButton'),sortMenu=$('#faqSortMenu');
const sortOptions=[...sortMenu.querySelectorAll('[role=option]')];
function closeSort(focus=false){
 sortMenu.hidden=true;sortButton.setAttribute('aria-expanded','false');
 if(focus)sortButton.focus()
}
function openSort(){
 sortMenu.hidden=false;sortButton.setAttribute('aria-expanded','true');
 sortOptions.find(o=>o.dataset.value===sort)?.focus()
}
sortButton.onclick=()=>sortMenu.hidden?openSort():closeSort(true);
sortOptions.forEach(o=>o.onclick=()=>{
 sort=o.dataset.value;$('#faqSortLabel').textContent=o.textContent;
 sortOptions.forEach(x=>x.setAttribute('aria-selected',String(x===o)));
 limit=pageSize();closeSort(true);render()
});
sortControl.onkeydown=e=>{
 if(e.key==='Escape'){e.preventDefault();closeSort(true);return}
 if(e.key==='ArrowDown'||e.key==='ArrowUp'||e.key==='Home'||e.key==='End'){
  e.preventDefault();if(sortMenu.hidden){openSort();return}
  const i=sortOptions.indexOf(document.activeElement);
  const n=e.key==='Home'?0:e.key==='End'?sortOptions.length-1:(i+(e.key==='ArrowDown'?1:-1)+sortOptions.length)%sortOptions.length;
  sortOptions[n].focus()
 }
};
document.addEventListener('click',e=>{if(!sortControl.contains(e.target))closeSort()});
sortControl.addEventListener('focusout',e=>{if(e.relatedTarget&&!sortControl.contains(e.relatedTarget))closeSort()});
const search=$('.find input'),more=$('#moreFAQ');
const mobile=matchMedia('(max-width:600px)');
const sizing=new ResizeObserver(entries=>{
 for(const {target} of entries){
  target.style.gridRowEnd=mobile.matches?'span '+(Math.ceil(target.getBoundingClientRect().height)+14):''
 }
});
function render(){
 sizing.disconnect();
 const topics=['全部',...categories];
 if(!topics.includes(topic))topic='全部';
 $('#topics').replaceChildren(...topics.map(name=>{
  const b=button(name,()=>{topic=name;limit=pageSize();render()});
  b.setAttribute('aria-pressed',name===topic);return b
 }));
 const words=search.value.trim().toLowerCase().split(/\s+/);
 const hits=items.filter(x=>(topic==='全部'||topic===x.category)&&words.every(w=>[x.title,x.category,x.body].join(' ').toLowerCase().includes(w)));
 const position=new Map(items.map((x,i)=>[x.id,i]));
 if(sort==='popular')hits.sort((a,b)=>(counts[b.id]||0)-(counts[a.id]||0)||position.get(a.id)-position.get(b.id));
 if(sort==='recent')hits.sort((a,b)=>String(b.publishedVersion||faqRevision).localeCompare(String(a.publishedVersion||faqRevision))||position.get(a.id)-position.get(b.id));
 $('#cards').replaceChildren(...hits.slice(0,limit).map(x=>{
  const a=el('a','storycard');
  a.href=x.url||'?question='+encodeURIComponent(x.id);
  if(x.url){a.target='_blank';a.rel='noopener noreferrer'}
  const caption=el('div','caption');
  caption.append(el('small','',x.category+(x.url?'  ↗':'')),el('h3','',x.title));
  const cover=visual(x);
  if(viewsReady&&counts[x.id]!=null){
   const views=el('span','view-count');
   views.title='打开问题的浏览次数';
   views.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5C6.5 5 2.5 10 1 12c1.5 2 5.5 7 11 7s9.5-5 11-7c-1.5-2-5.5-7-11-7zm0 11a4 4 0 1 1 0-8 4 4 0 0 1 0 8z"/></svg>';
   views.append(el('span','',String(counts[x.id])));cover.append(views);
  }
  if(x.url)a.addEventListener('click',()=>recordView(x.id));
  a.append(cover,caption);return a
 }));
 all('.storycard').forEach(c=>sizing.observe(c));
 more.hidden=hits.length<=limit;
 $('#result').textContent=hits.length?'':'没有找到相关问题，试试其他关键词或分类。'
}
search.oninput=()=>{limit=pageSize();render()};
more.onclick=()=>{limit+=pageSize();render()};
desktop.addEventListener('change',()=>{limit=pageSize();render()});
function detail(root){
 const x=items.find(v=>v.id===question);
 if(x&&!trial&&location.hostname==='fx.nioint.com')recordView(x.id);
 root.replaceChildren(Object.assign(el('a','back','←  常见问题'),{href:'?view=home#faq'}));
 if(!x){root.append(el('h1','','未找到该问题'));return}
 document.title=x.title+' · firefly Wiki';
 root.append(el('small','',x.category),el('h1','',x.title));
 if(x.url)root.append(Object.assign(el('a','textlink','查看原文 ↗'),{href:x.url}));
 wikiEditor.detailContent(root,x);
 const next=items[(items.indexOf(x)+1)%items.length];
 if(next!==x)root.append(Object.assign(el('a','following','下一个问题　'+next.title+' →'),{href:next.url||'?question='+next.id}))
}
const scopeText='可编辑并直接发布应用案例和安装方法';
async function changeAccess(action,username,version){
 const res=await fetch(endpoint+'access/'+action,{method:'POST',credentials:'include',headers:{'x-fx-fn':'2','Content-Type':'application/json'},body:JSON.stringify({username,version}),signal:AbortSignal.timeout(12000)});
 const data=await res.json();
 if(!res.ok)throw Error(res.status===401?'登录已过期，请刷新页面重新登录':data.error||'操作失败，请刷新后重试');
 return data
}
function team(root,nav,session){
 const panel=el('section','team-panel'),list=el('div'),status=el('p','','');
 status.role='status';
 const input=Object.assign(el('input'),{placeholder:'搜索成员或申请人，或输入完整 FX 账号',autocomplete:'off',maxLength:64});
 input.setAttribute('aria-label','公司账号');
 const form=el('form','team-row'),add=button('添加成员',()=>form.requestSubmit(),'pill navy');
 form.append(input,add);
 const reload=button('刷新名单',()=>location.reload(),'pill grey');
 const copy=button('复制申请链接',async()=>{
  const link=new URL('?admin',location.href).href;
  try{await navigator.clipboard.writeText(link);status.textContent='已复制。请发给同事，登录后即可申请。'}catch{prompt('复制后台申请链接',link)}
 },'pill grey');
 const actions=el('div','team-row');actions.append(copy,reload);
 panel.append(el('h3','','发布成员'),el('p','',scopeText+'。常见问题、公告和授权仅限超级管理员。'),actions,form,status,list);
 root.append(panel);
 function confirmAction(action,user){
  const dialog=el('dialog'),label={grant:'确认授权',reject:'拒绝申请',remove:'撤销权限'}[action];
  const note=action==='grant'?(session.pending.includes(user)?'该账号已通过公司 SSO 提交申请。':'手动输入的账号未经通讯录核验，请确认拼写。')+'授权后'+scopeText+'。':action==='remove'?'撤销后，该成员将无法继续发布。已发布内容会保留。':'该同事仍可重新提交申请。';
  const row=el('div','team-row'),cancel=button('取消',()=>dialog.close(),'pill grey');
  const ok=button(label,async()=>{
   dialog.close();panel.inert=true;status.textContent='正在更新…';
   try{
    Object.assign(session,await changeAccess(action,user,session.version));
    input.value='';draw();status.textContent=({grant:'已授权 ',reject:'已拒绝申请 · ',remove:'已撤销权限 · '})[action]+user
   }catch(e){status.textContent=e.name==='Error'?e.message:'未确认操作结果，请刷新名单核对'}
   finally{panel.inert=false}
  },'pill navy');
  row.append(cancel,ok);dialog.append(el('h3','',label+' · '+user),el('p','',note),row);
  dialog.onclose=()=>dialog.remove();panel.append(dialog);dialog.showModal()
 }
 function draw(){
  nav.querySelector('.selected').textContent='成员管理'+(session.pending.length?' ('+session.pending.length+')':'');
  list.replaceChildren();
  const q=input.value.trim().toLowerCase();
  for(const [title,arr] of [['待审批',session.pending],['已授权',[session.user,...session.members]]]){
   const found=arr.filter(u=>u.toLowerCase().includes(q));
   list.append(el('h3','',title+' · '+found.length));
   if(!found.length)list.append(el('p','',q?'没有匹配的账号':'暂无申请'));
   for(const u of found){
    const row=el('div','team-row team-person');row.append(el('strong','',u));
    if(u===session.user)row.append(el('span','','超级管理员 · 本人'));
    else if(title==='待审批')row.append(button('拒绝',()=>confirmAction('reject',u),'pill grey'),button('授权',()=>confirmAction('grant',u),'pill navy'));
    else row.append(button('撤销权限',()=>confirmAction('remove',u),'pill grey'));
    list.append(row)
   }
  }
 }
 input.oninput=()=>{status.textContent='';draw()};
 form.onsubmit=e=>{
  e.preventDefault();const u=input.value.trim();
  if(!/^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,63}$/.test(u))status.textContent='请输入完整 FX 账号，不含邮箱后缀';
  else if([session.user,...session.members].includes(u))status.textContent='该账号已有权限';
  else confirmAction('grant',u)
 };
 draw()
}
function startTabs(root,session,reauth){
 const events=new AbortController();
 let active='',generation=0,leave=()=>true,previous=location.href;
 const readKey=()=>new URLSearchParams(location.search).get('section');
 function open(key,mode){
  if(mode!=='retry'&&key===active)return;
  if(!leave()||root.querySelector('.team-panel[inert]')){
   if(mode==='history')history.pushState(null,'',previous);
   return
  }
  if(mode==='click')history.pushState(null,'','?admin&section='+key);
  previous=location.href;
  const id=++generation;
  window.onbeforeunload=null;
  leave=()=>true;
  const route={key,current:()=>id===generation,guard:fn=>{leave=fn},select:k=>{active=k}};
  editor(root,session,route).catch(e=>{
   if(!route.current())return;
   if(e.login||e.status===401||e.status===403){
    events.abort();reauth();return
   }
   const retry=button('重新加载',()=>open(key,'retry'),'pill navy');
   root.querySelector('.tab-loading')?.replaceChildren(el('p','','栏目加载失败，请检查网络后重试。'),retry)
  })
 }
 root.addEventListener('click',e=>{
  const link=e.target.closest('.manage-nav a,.sub-tabs a');
  if(!link||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  e.preventDefault();
  open(new URL(link.href).searchParams.get('section'),'click')
 },{signal:events.signal});
 window.addEventListener('popstate',()=>open(readKey(),'history'),{signal:events.signal});
 open(readKey(),'initial')
}
function syncDefaultsPanel(root){
 const panel=el('section','team-panel'),status=el('p','','');
 status.role='status';
 const meta=typeof cloudSnapshotMeta==='object'&&cloudSnapshotMeta?cloudSnapshotMeta:{};
 const info=el('div',''),actions=el('div','team-row');
 let snapshot=null;
 const renderInfo=cloud=>{
  info.replaceChildren();
  const rows=[
   ['常见问题 / 公告 / 站点配置','v'+(meta.faqVersion??'—')+(meta.faqRevision?' ('+meta.faqRevision+')':''),cloud?'v'+cloud.faq.version+' ('+cloud.faq.revision+') · '+cloud.faq.items.length+' 条 FAQ · '+(cloud.faq.notices||[]).length+' 条公告':'点击「拉取最新云端数据」检查'],
   ['应用案例 & 气泡文案','v'+(meta.examplesVersion??'—'),cloud?'v'+cloud.examples.version+' · '+(cloud.examples.items||[]).length+' 条案例':'待拉取'],
   ['安装方法','v'+(meta.installVersion??'—'),cloud?'v'+cloud.install.version+' · '+(cloud.install.items||[]).length+' 项':'待拉取']
  ];
  info.append(el('h3','','内置默认数据版本（上次同步：'+(meta.syncedAt||'未知')+'）'));
  for(const [name,localVer,cloudVer] of rows){
   const row=el('div','team-row team-person');
   row.append(el('strong','',name),el('span','','内置 '+localVer+'　→　云端 '+cloudVer));
   info.append(row)
  }
 };
 const downloadBtn=button('下载云端快照 JSON',()=>{
  if(!snapshot)return;
  const blob=new Blob([JSON.stringify(snapshot,null,2)],{type:'application/json'});
  const url=URL.createObjectURL(blob);
  const a=Object.assign(document.createElement('a'),{href:url,download:'cloud-snapshot.json'});
  a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);
  status.textContent='已下载 cloud-snapshot.json，可在本地运行 python3 -B tools/sync_cloud_defaults.py --snapshot cloud-snapshot.json --publish'
 },'pill grey');
 downloadBtn.disabled=true;
 const pullBtn=button('拉取最新云端数据',async()=>{
  pullBtn.disabled=true;status.textContent='正在拉取全部云端数据…';
  try{
   const [faq,examples,install]=await Promise.all([faqCloud.load(),request('examples'),request('install')]);
   snapshot={syncedAt:new Date().toISOString(),faq,examples,install};
   downloadBtn.disabled=false;
   renderInfo(snapshot);
   const changed=faq.revision!==meta.faqRevision||examples.version!==meta.examplesVersion||install.version!==meta.installVersion;
   status.textContent=changed?'已拉取最新云端数据：检测到云端有新版本，可下载快照或复制命令在本地同步并发布。':'已拉取最新云端数据：当前内置默认数据与云端完全一致。'
  }catch(e){status.textContent='拉取失败：'+(e.message||'请检查内网与 FX 登录状态')}
  finally{pullBtn.disabled=false}
 },'pill navy');
 const mirrorBtn=button('同步免登录云端镜像',async()=>{
  mirrorBtn.disabled=true;status.textContent='正在同步应用案例与安装方法到免登录云端…';
  try{
   const [examples,install]=await Promise.all([request('examples'),request('install')]);
   const updated=await faqCloud.mirror({
    ...(examples.items?{examples:{version:examples.version,items:examples.items}}:{}),
    ...(install.items?{install:{version:install.version,items:install.items}}:{})
   },t=>status.textContent='同步免登录云端… '+t);
   snapshot={syncedAt:new Date().toISOString(),faq:updated,examples,install};
   downloadBtn.disabled=false;renderInfo(snapshot);
   status.textContent='已同步免登录云端镜像（faq.json 版本 '+updated.version+'），未登录 FX 的内网同事刷新即可看到最新案例与安装方法。'
  }catch(e){status.textContent='同步失败：'+(e.message||'请检查 FX 登录状态')}
  finally{mirrorBtn.disabled=false}
 },'pill grey');
 const copyCmd=button('复制一键同步并发布命令',async()=>{
  const cmd='python3 -B tools/sync_cloud_defaults.py --publish';
  try{await navigator.clipboard.writeText(cmd);status.textContent='已复制命令：'+cmd+'（在项目目录终端运行或发给 Agent 即可同步静态默认数据并发布 FX）'}
  catch{prompt('复制同步命令',cmd)}
 },'pill grey');
 actions.append(pullBtn,mirrorBtn,downloadBtn,copyCmd);
 panel.append(
  el('h3','','同步云端默认数据'),
  el('p','','把 FX 云端的全部最新数据（站点文案、FAQ、公告、应用案例、安装方法）写回网页静态默认数据，确保未连接云端或访问 GitHub 页面时也展示最新内容。'),
  el('p','','说明：浏览器端无法直接修改本地代码仓库或推送 GitHub（前端不保存 GitHub 密钥，且 GitHub 无法直连 NIO 内网）。请在此核对或导出云端快照，并在本地项目目录执行同步命令完成 FX 与 GitHub 更新。'),
  actions,status,info
 );
 renderInfo(null);
 root.append(panel)
}
async function editor(root,session,route){
 const names=trial?{examples:'应用案例',install:'安装方法',faq:'常见问题'}:session?.role==='publisher'?{examples:'应用案例',install:'安装方法'}:{
  header:'顶部导航栏',home:'首页',about:'认识 Wiki',examples:'应用案例',install:'安装方法',faq:'常见问题',assistant:'问答助手',footer:'页脚栏',
  members:'成员管理'+(session.pending.length?' ('+session.pending.length+')':''),sync:'同步默认数据'
 };
 const key=route.key==='notices'&&names.header?'notices':Object.hasOwn(names,route.key)?route.key:trial?'faq':Object.keys(names)[0];
 const parent=key==='notices'?'header':key;
 const title=key==='notices'?'更新公告':names[key];
 route.select(key);
 const nav=root.querySelector('.manage-nav')||el('div','manage-nav');
 for(const control of nav.querySelectorAll(':scope > :not(a)'))control.remove();
 for(const [id,name] of Object.entries(names)){
  let link=nav.querySelector('a[data-section="'+id+'"]');
  if(!link){
   link=Object.assign(el('a'),{href:'?admin&section='+id});
   link.dataset.section=id;nav.append(link)
  }
  link.textContent=name;
  link.classList.toggle('selected',id===parent);
  if(id===parent)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current')
 }
 if(!nav.isConnected)root.replaceChildren(Object.assign(el('a','back','←  firefly Wiki'),{href:'?view=home'}),el('h1'),nav);
 while(nav.nextSibling)nav.nextSibling.remove();
 root.querySelector('h1').textContent=key==='members'?'成员管理':key==='sync'?'同步默认数据':trial?'内容管理 · 本地试用':'内容管理';
 if(key==='members'){document.title='成员管理 · firefly Wiki';return team(root,nav,session)}
 if(key==='sync'){document.title='同步默认数据 · firefly Wiki';return syncDefaultsPanel(root)}
 if(parent==='header'){
  const sub=el('div','sub-tabs');
  for(const [id,text] of [['header','导航与按钮'],['notices','更新公告']])
   sub.append(Object.assign(el('a',id===key?'selected':'',text),{href:'?admin&section='+id}));
  root.append(sub)
 }
 const loading=el('div','tab-loading','正在加载'+title+'…');
 loading.role='status';
 root.append(loading);
 if(Object.hasOwn(sectionsConfig,key)){
  const doc=await faqCloud.load();
  if(route.current())return settingsEditor(key,nav,route,loading,doc);
  return
 }
 const data=await request(key);
 if(!route.current())return;
 if(key==='faq'&&!trial){
  viewRequest('/catalog',{ids:data.items.map(x=>x.id)}).catch(()=>console.warn('浏览量目录同步失败'))
 }
 let rows=data.items||structuredClone(defaults[key]),index=0,dirty=false;
 const prompts=key==='examples'?[...(rows[0]?.prompts||examplePrompts)]:[];
 if(key==='examples')rows=rows.map(prepareCase);
 let categoryNames=key==='faq'?faqCloud.categoriesFor({...data,items:rows}):[];
 document.title='内容管理 · firefly Wiki';
 const list=el('div','manage-list'),form=el('form','manage-form'),grid=el('div','manage-grid');
 const state=el('span','','版本 '+data.version);
 state.role='status';
 const save=button(trial?'保存草稿':'发布修改',async()=>{
  if(key==='faq'&&!categoryNames.length&&rows.length)return;
  if(!form.reportValidity()||!trial&&!confirm('发布「'+title+'」的全部修改？'))return;
  save.disabled=true;grid.inert=true;if(bubbles)bubbles.inert=true;categoryPanel.inert=true;state.textContent=trial?'保存中…':'正在发布…';
  try{
   const saved=key==='examples'?await publishCases(rows,prompts,data,state):key==='notices'
    ?await faqCloud.publish(data.faqItems,data,t=>state.textContent=t,rows)
    :key==='faq'&&!trial
    ?await faqCloud.publish(rows,data,t=>state.textContent=t,data.notices||[],categoryNames)
    :await request(key,{items:rows,version:data.version,...(key==='faq'?{categories:categoryNames}:{})});
   if(key==='examples')show();
   if(saved.revision){
    if(key==='faq'){try{await viewRequest('/catalog',{ids:saved.items.map(x=>x.id)})}catch{state.textContent='内容已发布，浏览量目录同步失败，请重新打开后台重试';data.revision=saved.revision;rows=saved.items;dirty=false;show();return}}
    data.revision=saved.revision;rows=key==='notices'?saved.notices:saved.items;show()}
   if(key==='faq'&&saved.categories)categoryNames=saved.categories;
   let mirrorNote='';
   if(!trial&&session?.role==='owner'&&(key==='examples'||key==='install')){
    try{
     await faqCloud.mirror({[key]:{version:saved.version,items:key==='examples'?saved.items:rows}},t=>state.textContent='同步免登录云端… '+t);
    }catch{mirrorNote='（免登录镜像待同步，可在「同步默认数据」重试）'}
   }
   data.version=saved.version;dirty=false;state.textContent=(trial?'草稿已保存 · 版本 ':'已发布 · 版本 ')+saved.version+mirrorNote
  }catch(e){state.textContent=e.message}
  finally{if(bubbles)bubbles.inert=false;grid.inert=false;categoryPanel.inert=false;save.disabled=false}
 },'pill navy');
 function change(){dirty=true;state.textContent=trial?'草稿未保存':'有未发布的修改'}
 route.guard(()=>!save.disabled&&(!dirty||confirm('有未发布的修改，确定放弃并切换栏目吗？')));
 window.onbeforeunload=e=>{if(dirty){e.preventDefault();e.returnValue=true}};
 nav.append(state,save);
 let filter='全部';
 const filters=el('div','admin-filters');
 filters.setAttribute('role','group');filters.setAttribute('aria-label','按分类筛选问题');
 function drawFilters(){
  if(!categoryNames.includes(filter))filter='全部';
  filters.replaceChildren(...['全部',...categoryNames].map(name=>{
   const count=name==='全部'?rows.length:rows.filter(v=>v.category===name).length;
   const b=button(name,()=>{
    if(filter===name)return;
    filter=name;list.scrollTop=0;show();
    filters.querySelector('[aria-pressed=true]').focus({preventScroll:true})
   });
   b.append(el('span','',String(count)));
   b.setAttribute('aria-pressed',String(name===filter));return b
  }))
 }
 function addQuestion(){
  rows.push({id:crypto.randomUUID(),category:filter==='全部'?rows[index]?.category||categoryNames[0]:filter,title:'',body:'',media:[]});
  index=rows.length-1;change();show();list.querySelector('.selected')?.scrollIntoView({block:'nearest'})
 }
 const categoryPanel=el('details','category-manager');
 if(key==='faq'){
  categoryPanel.append(el('summary','','分类管理'),el('p','category-help','调整分类后点击「发布修改」，前台筛选将按此顺序显示。'));
  const categoryList=el('div','category-list'),addRow=el('div','category-add'),newName=Object.assign(el('input'),{placeholder:'输入新分类名称',maxLength:24});
  newName.setAttribute('aria-label','新分类名称');
  const message=el('p','category-message');message.role='status';
  const valid=(name,old)=>name&&name!=='全部'&&name.length<=24&&!categoryNames.some(n=>n===name&&n!==old);
  function drawCategories(){
   categoryList.replaceChildren(...categoryNames.map((name,i)=>{
    const line=el('div','category-row'),label=el('span','category-name',name+' · '+rows.filter(x=>x.category===name).length+' 个问题');
    label.dataset.category=name;
    const edit=button('修改',()=>{
     const input=Object.assign(el('input'),{value:name,maxLength:24});
     input.setAttribute('aria-label','修改分类名称');
     const finish=()=>{
      const next=input.value.trim();
      if(!valid(next,name)){message.textContent='请输入不重复的分类名称，且不能使用「全部」。';return}
      if(next!==name){if(filter===name)filter=next;categoryNames[i]=next;rows.forEach(x=>{if(x.category===name)x.category=next});change()}
      message.textContent='';drawCategories();show()
     };
     line.replaceChildren(input,button('保存名称',finish),button('取消',drawCategories));
     input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();finish()}};
     input.focus();input.select()
    });
    const move=delta=>{
     const j=i+delta;if(j<0||j>=categoryNames.length)return;
     [categoryNames[i],categoryNames[j]]=[categoryNames[j],categoryNames[i]];
     change();drawCategories();show()
    };
    const up=button('上移',()=>move(-1)),down=button('下移',()=>move(1));
    up.disabled=i===0;down.disabled=i===categoryNames.length-1;
    const remove=button('删除',()=>{
     const used=rows.filter(x=>x.category===name).length,others=categoryNames.filter(n=>n!==name);
     if(used&&!others.length){message.textContent='请先新增其他分类，用于迁移已有问题。';return}
     const target=el('select');target.setAttribute('aria-label','迁移至分类');
     others.forEach(n=>target.append(Object.assign(el('option','',n),{value:n})));
     const finish=()=>{
      if(used)rows.forEach(x=>{if(x.category===name)x.category=target.value});
      categoryNames.splice(i,1);change();message.textContent='';drawCategories();show()
     };
     line.replaceChildren(el('span','category-name',used?'将 '+used+' 个问题迁移至':'删除此分类？'));
     if(used)line.append(target);
     line.append(button('确认删除',finish),button('取消',drawCategories));target.focus()
    });
    line.append(label,up,down,edit,remove);return line
   }))
  }
  const add=()=>{
   const name=newName.value.trim();
   if(!valid(name)){message.textContent='请输入不重复的分类名称，且不能使用「全部」。';return}
   categoryNames.push(name);newName.value='';message.textContent='';change();drawCategories();show()
  };
  newName.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();add()}};
  addRow.append(newName,button('新增分类',add));categoryPanel.append(categoryList,addRow,message);drawCategories()
 }
 grid.append(list,form);
 const bubbles=key==='examples'?bubbleEditor(prompts,change):null;
 loading.replaceWith(...(key==='faq'?[categoryPanel,filters]:bubbles?[bubbles]:[]),grid);
 form.onsubmit=e=>e.preventDefault();
 function show(){
  if(key==='faq'){
   drawFilters();
   categoryPanel.querySelectorAll('[data-category]').forEach(label=>{
    const name=label.dataset.category;
    label.textContent=name+' · '+rows.filter(v=>v.category===name).length+' 个问题'
   })
  }
  const slots=rows.map((_,i)=>i).filter(i=>filter==='全部'||rows[i].category===filter);
  if(!slots.includes(index))index=slots[0]??-1;
  if(key==='faq'&&index<0){
   list.replaceChildren(button('＋ 新增问题',addQuestion));
   form.replaceChildren(el('p','','该分类暂无问题，点击「新增问题」即可添加。'));return
  }
  const x=rows[index];
  function reorder(from,to){
   if(from===to||to<0||to>=slots.length)return;
   const ordered=slots.map(i=>rows[i]);
   ordered.splice(to,0,ordered.splice(from,1)[0]);
   slots.forEach((i,j)=>rows[i]=ordered[j]);
   index=rows.indexOf(x);change();show()
  }
  if(!x){list.replaceChildren(button('＋ 新增公告',()=>{index=0;rows.push({id:crypto.randomUUID(),title:'',body:'',media:[],date:''});change();show()}));form.replaceChildren();return}
  function menu(){
   list.replaceChildren(...slots.map((i,position)=>{
    const v=rows[i];
    const select=button(v.title||'未命名',()=>{index=i;show()},index===i?'selected':'');
    if(key==='faq')select.prepend(el('strong','',v.category),' ');
    else if(v.department||v.category)select.prepend((v.department||v.category)+'  ');
    if(!['faq','notices'].includes(key))return select;
    const line=el('div','sort-row'),handle=button('⠿',()=>{},'grip');
    handle.title='拖动排序，或按 ↑ ↓ 移动';
    handle.setAttribute('aria-label','调整顺序 '+v.title);
    const move=to=>{
     reorder(position,to);list.children[to]?.querySelector('.grip')?.focus()
    };
    handle.onkeydown=e=>{
     if(['ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();move(position+(e.key==='ArrowUp'?-1:1))}
    };
    handle.onpointerdown=e=>{
     if(e.button!==0)return;
     handle.setPointerCapture(e.pointerId);
     line.classList.add('moving');
     let target;
     handle.onpointermove=p=>{
      const rect=list.getBoundingClientRect();
      if(p.clientY<rect.top+26)list.scrollTop-=12;
      if(p.clientY>rect.bottom-26)list.scrollTop+=12;
      target?.classList.remove('drop');
      target=document.elementFromPoint(rect.left+rect.width/2,p.clientY)?.closest('.sort-row');
      if(target!==line)target?.classList.add('drop')
     };
     handle.onlostpointercapture=()=>{
      line.classList.remove('moving');target?.classList.remove('drop');handle.onpointermove=null
     };
     handle.onpointerup=()=>{if(target)move([...list.children].indexOf(target))}
    };
    line.append(handle,select);return line
   }));
   if(key!=='install')list.append(button('＋ 新增'+(key==='faq'?'问题':key==='notices'?'公告':'案例'),()=>{
    if(key==='faq')return addQuestion();
    rows.push(key==='notices'?{id:crypto.randomUUID(),title:'',body:'',media:[],date:''} :{department:x.department,question:'',title:'',summary:'',body:'',media:[]});
    index=rows.length-1;change();show()
   }))
  }
  menu();form.replaceChildren();
  function field(name,label,multi=false,optional=false,obj=x){
   const wrap=el('label','',label),input=el(multi?'textarea':'input');
   const json=['columns','rows'].includes(name),lines=Array.isArray(obj[name])&&!json;
   input.value=json?JSON.stringify(obj[name]):lines?obj[name].join('\n'):obj[name]||'';
   input.required=!optional;
   if(['url','cover','image'].includes(name)&&input.value!=='assets/ai-song-iteration.png'){input.type='url';input.pattern='https://.+'}
   input.oninput=()=>{
    change();input.setCustomValidity('');
    try{obj[name]=json?JSON.parse(input.value):lines?input.value.split('\n').filter(t=>t.trim()):input.value}
    catch{input.setCustomValidity('请检查表格数据格式')}
    if(['category','title','department'].includes(name))menu()
   };
   wrap.append(input);form.append(wrap)
  }
  if(key==='examples'){field('department','部门');field('question','提问',true)}
  if(key==='faq'){
   const group=el('fieldset','faq-category');
   group.append(el('legend','','分类'));
   for(const name of categoryNames){
    const label=el('label'),radio=Object.assign(el('input'),{type:'radio',name:'category',value:name,checked:name===x.category});
    radio.onchange=()=>{x.category=name;if(filter!=='全部')filter=name;change();show()};
    label.append(radio,name);group.append(label)
   }
   form.append(group)
  }
  field('title','标题');
  if(key==='examples')field('summary','卡片摘要',true);
  if(key==='notices'){
   const time=Object.assign(el('input'),{type:'datetime-local'});
   if(x.date)time.value=new Date(Date.parse(x.date)+8*3600000).toISOString().slice(0,16);
   time.oninput=()=>{x.date=time.value?new Date(time.value+'+08:00').toISOString():'';change()};
   const label=el('label','','发布时间（北京时间，留空按发布时刻）');label.append(time);form.append(label)
  }
  if(['faq','notices','examples'].includes(key)){
   if(key==='examples'&&session?.role==='publisher')form.append(el('small','','本地图片上传仅限站点所有者，其他成员可使用图片链接。'));
   wikiEditor.mount({x,form,change,save,noCover:key==='notices',linkedImages:key==='examples'&&session?.role==='publisher'})
  }
  else field('body',key==='install'?'说明':'正文 · 每段一行',true);
  if(x.kind==='table'){field('columns','表头（JSON）',true);field('rows','表格行（JSON）',true)}
  if(x.kind==='image'){field('image','配图地址');field('alt','图片说明')}
  if(key==='install'){
   if([1,2,3,5].includes(index))field('action','按钮文案');
   if([1,5].includes(index))field('url','跳转链接');
   return
  }
  if(key==='faq'){
   field('url','跳转链接 · 留空打开站内详情',false,true);
  }
  const actions=el('div','manage-actions');
  const position=slots.indexOf(index);
  for(const delta of [-1,1])if(slots[position+delta]!==undefined)actions.append(button(delta===1?'下移':'上移',()=>reorder(position,position+delta)));
  if(rows.length>1||key==='notices')actions.append(button('删除',()=>{if(confirm(trial?'从本地草稿中删除这条内容？':'删除这条内容？发布后生效。')){rows.splice(index,1);index=Math.max(0,index-1);change();show()}}));
  form.append(actions)
 }
 show()
}
if(admin||question){
 document.body.classList.add('subpage');
 const root=el('div',admin?'manager':'reading','正在加载…');
 document.body.append(root);
 if(admin){
  document.title='管理后台 · firefly Wiki';
  const gate=(title,description)=>{
   const panel=el('section','fy-login');
   const brand=el('div','fy-login-brand');
   brand.append(Object.assign(el('img'),{src:'assets/firefly.png',alt:''}),el('span','','firefly Wiki'));
   panel.append(brand,el('h1','',title),el('p','',description));
   root.replaceChildren(panel);
   return panel
  };
  async function enter(){
   gate('管理后台','正在验证公司账号…');
   try{
    if(!trial){
     const res=await fetch(endpoint+'access',{credentials:'include',cache:'no-store',headers:{'x-fx-fn':'2'},signal:AbortSignal.timeout(12000)});
     const data=await res.json();
     if(res.status===401&&data.extra?.loginPath){
      const url=new URL(data.extra.loginPath,endpoint);
      if(url.origin!==new URL(endpoint).origin||url.pathname!=='/api/account/login'||url.username||url.password)throw Error();
      const back=new URL('?admin',location.href);
      const section=new URLSearchParams(location.search).get('section');
      if(['header','home','about','examples','install','faq','notices','assistant','footer','members','sync'].includes(section))back.searchParams.set('section',section);
      url.searchParams.set('redirect_to',back.href);
      const panel=gate('管理后台','使用公司账号登录，完成后将自动返回此页。');
      panel.append(Object.assign(el('a','pill navy','使用 NIO SSO 登录'),{href:url.href}));
      return
     }
     if(!res.ok||!Number.isInteger(data.version))throw Error();
     if(data.role==='visitor'){
      const panel=gate(data.requested?'等待审批':'申请管理权限',data.user+' · '+(data.requested?'已提交申请，审批通过后即可进入。':'授权后'+scopeText+'。'));
      if(data.requested)panel.append(button('检查审批结果',enter,'pill navy'));
      else panel.append(button('提交申请',async e=>{
       e.currentTarget.disabled=true;
       try{await changeAccess('apply');await enter()}catch{gate('暂时无法确认申请结果','请重新检查登录和申请状态。').append(button('重新检查',enter,'pill navy'))}
      },'pill navy'));
      panel.append(Object.assign(el('a','team-home','返回官网'),{href:'?view=home'}));
      return
     }
     if(!['owner','publisher'].includes(data.role))throw Error();
     return startTabs(root,data,enter)
    }
    startTabs(root,null,enter)
   }catch{
    gate('暂时无法打开后台','请检查内网连接和公司登录状态。').append(button('重新尝试',enter,'pill navy'))
   }
  }
  window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
  enter()
 }
 else if(trial||location.hostname==='fx.nioint.com')request('faq').then(d=>{items=d.items||items;faqRevision=(d.revision||'').slice(0,14)}).catch(()=>{}).finally(()=>detail(root));
 else detail(root)
}else{
 render();
 if(trial||location.hostname==='fx.nioint.com'){
  const applied={examples:-1,install:-1};
  const applyNewer=(key,d,apply)=>{
   if(!d?.items||!Number.isInteger(d.version)||d.version<=applied[key])return;
   applied[key]=d.version;apply(d.items)
  };
  request('faq').then(d=>{
   applySettings(d.settings);faqRevision=(d.revision||'').slice(0,14);categories=faqCloud.categoriesFor(d);
   if(d.items){items=d.items;render();loadViews()}
   applyNewer('examples',d.examples,applyCases);
   applyNewer('install',d.install,applySteps);
  }).catch(()=>console.warn('使用站点内置内容','faq'));
  for(const [key,apply] of Object.entries({examples:applyCases,install:applySteps})){
   request(key).then(d=>applyNewer(key,d,apply)).catch(()=>{})
  }
 }
}
})();
