const $=q=>document.querySelector(q), all=q=>document.querySelectorAll(q);
const guide=$('.guide').href, auto=guide+'#Qfw2dOw2Go22ukxjJftcCWxInQb';
const cases=[
 [
  "项目管理",
  [
   [
    "对比最近两次项目周会，哪些里程碑有调整？请附会议纪要。",
    "先看哪些日期已经确认",
    "把已确认改期和仍在讨论的节点分开。只有会议明确通过的新日期，才写入排期。",
    "例如，前次纪要写了周五提测，本次只说“争取下周一”，应保留周五基线，并标注下周一待确认。",
    "逐项列出原日期、最新决议和受影响的验收节点，附两次纪要对应段落。若下游联调窗口不变，优先确认能否分批提测。"
   ],
   [
    "AI 推歌在 BL220、BL230 分别是什么状态？可以直接当作已上线能力写进对外材料吗？",
    "先分清「规划」和「已上线」",
    "PRD 标 planned、周会讨论过都不等于发布；先核版本说明书，再标注证据状态。",
    "按「已发布 / 规划（planned）/ WIP / 评审方案」分档，每一档用对应证据支撑，不要把过程材料混成上线结论。",
    "例如，Launcher AI 推歌的 PRD 与目录索引仍标注 planned，BL220 上线工作流复盘与群聊讨论只能说明推进过程；只有版本说明书和正式发布记录才能证明已上线。",
    "逐项列出能力、所属版本、当前状态和证据类型，附原文链接；证据缺失写「未找到」，不构造占位链接，也不凭设计稿或会议讨论推断落地。"
   ]
  ]
 ],
 [
  "整车工程",
  [
   [
    "硬件和软件的验收问题分别走哪套闭环流程？现在该看哪份问题清单？",
    "先分硬件与软件，再核现行清单",
    "硬件、软件流程不同；问题清单已迁至 Feishu Project，旧 PD Dashboard 停用。",
    "先按问题类型分流：硬件类走《FY-PD硬件类验收问题闭环流程》，软件类走《FY S/W UAT Guidelines Reference》，两者不要互相套用。",
    "例如，现行体验问题清单在 Feishu Project Space 持续维护，原 PD Dashboard 已停用；UAT 走查另有一份清单，让步评审表只记录特定版本的处置结论。",
    "输出时逐条列问题、归属流程、当前依据和原文链接，注明清单更新时间与版本范围；停用入口不引用为现状，评审结论不直接等同于已修复。"
   ],
   [
    "一个需求从整车 CRB 到软件 CCB，中间还要过哪些评审？通过 IPD 是不是就能排期了？",
    "按变更类型对评审入口",
    "整车 CRB、软件 CCB、IPD/PRM 各管不同对象；IPD 批准不等于软件已排期。",
    "先确认变更属于整车、软件还是 IPD 需求变更，再对应到 PD 管理总纲、IPD Master Plan 和设计周报里的评审入口，不要按单一流程一路外推。",
    "例如，设计周报里提到「100 需求变更：整车 CRB - 软件 CCB」，说明整车与软件是两道关口；IPD Master Plan 的 Approved 记录针对 PRM 议题本身，通常还会附带版本与实现范围约束。",
    "逐项列出变更内容、已通过的评审、结论与日期、尚未完成的关口及原文链接；对「已批准但未排期」的项单独标注，避免下游把它当成已承诺交付。"
   ]
  ]
 ],
 [
  "产品体验",
  [
   [
    "这批用户反馈里哪些已有研发票、哪些只是体验建议？帮我逐条分层。",
    "先给数量，再逐条定位",
    "按处置状态先汇总，再逐条列证据与票据；无链接写「未找到」，不构造占位链接。",
    "先给数量结论：总条数及各处置状态数量，再点出用户失望最集中的问题，最后给一张逐条总表，列为「用户反馈 / 已有定位证据 / 当前处置状态 / 初步解决方案 / 优先级」。",
    "例如，2026-11-23 的 27 条反馈中，4 条已有研发票并闭环或有明确归因、6 条已有版本规划或产品结论、9 条需新建票并实车复现、4 条纳入版本池评估、4 条属音响声学专项；统计和票据状态以案例原文为准。",
    "每条都要给真实可核验的 PRD、研发票或 Figma 链接，无链接就写「未找到」；Figma 设计稿与实现证据分开标注，初步方案注明为推断建议、需模块负责人确认。"
   ],
   [
    "PRD 里对某个功能写得很详细，我能不能直接按 PRD 答复用户「已支持」？",
    "先核已发布证据，再说设置路径",
    "PRD 与 Figma 只证明定义和设计；答复前先查版本说明书和现行模块页。",
    "把证据分成三层：版本说明书与正式发布记录证明已上线，PRD/WIP 证明定义与计划，会议讨论和 Figma 只证明过程或设计意图；三层不能互相替代。",
    "例如，某些 PRD 虽已写清入口、联动与互斥，但状态仍是 planned，或存在已登记的待核冲突；此时应回答「当前定义的边界」，而不是「现在可以用」。",
    "先直接回答支持与否，再给准确菜单路径、适用版本和边界条件，最后附依据链接；若关键条款被截断或版本不明，明确说明证据缺口和待确认项。"
   ]
  ]
 ],
 [
  "设计",
  [
   [
    "按 FY 车机设计规范，做一个可切换 P/D 挡、可触摸氛围环的 Anima 交互原型。",
    "Anima 交互原型",
    "打开原型，切换挡位，再轻触氛围环里的猫咪。",
    "先观察驻车时的默认状态，再切换到行驶状态，对比入口位置、信息层级和可操作区域。",
    "触摸氛围环后观察反馈与恢复过程。原型用于讨论交互，实际功能以对应版本的交付记录为准。"
   ],
   [
    "这个页面的视觉和交互规范在哪？有没有可直接参考的 Figma？",
    "规范原文与 Figma 分开引",
    "Figma 是设计参考，不能单独证明落地；先引现行规范版本，再附设计稿。",
    "先定位对应模块的设计规范原文，核对发布时间、版本号与修改记录；再按业务链接目录或模块页找到 Figma，标注它是设计参考而不是实现证据。",
    "例如，《UI_视觉规范》当前版本为 V1.0.0（2023.02.03 首次发布），附视觉规范 PDF 与 Figma 资源标注；地图导航另有专门的设计规范与交互规则分析页。",
    "输出时分别列出规范链接、版本与 Figma 链接，并注明「设计参考」；涉及具体尺寸、色值或状态时回查原文，不凭截图或文字描述臆测，图片按需取原图核验。"
   ],
   [
    "同一个方案的内审和外审结论不一致，到底按哪一版推进？",
    "按时间线与签核角色收敛",
    "内审多是过程稿，外审与跨团队 Sign-off 才是收敛依据；列出每轮结论与遗留项。",
    "按时间顺序排齐内审、外审、UI 评审和 Case Review，逐轮标注 Pass / Conditional Pass / Fail 以及参与签核的角色，不把最早的一轮当最终结论。",
    "例如，BL230 AI 音乐座舱依次有内审、UX 外审、UX 内审和 UI 内审，每轮关注点不同；跨团队 Case Review 还会分别记录 PD、UI/UXO、FO、PM、SQE、DEV 的 Sign-off。",
    "输出一张轮次对照表：日期、评审类型、结论、遗留修改项和原文链接；若两轮结论冲突，保留差异并说明现行依据，不擅自合并为单一口径。"
   ]
  ]
 ],
 [
  "用户运营",
  [
   [
    "最近几期用户满意度调研能放在一起做趋势对比吗？",
    "先对齐版本、样本与渠道",
    "不同期调研的样本和口径不同，不能直接合并或同比；先标版本再列结论。",
    "先核对每期报告对应的软件版本、样本量、投放渠道和统计口径，口径不一致时只做分期陈述，不做合并均值或同比结论。",
    "例如，PEO 周报明确提示历史版本反馈复盘与本周报样本、渠道、版本不同，不能合并统计；主题交叉的两份反馈材料也应各自保留时间范围与证据来源。",
    "逐期列出版本、时间、样本与口径、核心结论及原文链接；跨期变化只作为参考方向，并标注「口径不同，不可直接比较」。"
   ],
   [
    "Lumo 主动服务被用户拒绝或要求减少，算不算体验问题？运营该怎么看？",
    "拒绝也是闭环输入",
    "把采纳、拒绝、要求减少分开看；同时标清资料的探索性口径与版本范围。",
    "先按用户反应分成「采纳」「拒绝」「要求减少主动服务」三类，分别对应分寸调整、触发条件收敛和个性化策略，不把拒绝一概记为功能失败。",
    "例如，2026-05-28 的 NOMI x Lumo AI Workshop 将用户采纳、拒绝或要求减少主动服务作为后续个性化和分寸调整的输入；该材料为探索性讨论、版本未知。",
    "逐条列出反馈类型、对应处置方向、证据级别与原文链接；涉及探索性材料时标 exploratory 与版本状态，不写成已上线的运营规则。"
   ]
  ]
 ]
];
const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
const easing='cubic-bezier(.22,.72,.22,1)';
const tabs=$('.tabs'),demo=$('.demo');
let resizingDemo;
function moveTab(){
 const button=tabs.querySelector('[aria-pressed=true]');
 if(!button)return;
 for(const [key,value] of Object.entries({x:button.offsetLeft,y:button.offsetTop,w:button.offsetWidth,h:button.offsetHeight}))
  tabs.style.setProperty('--tab-'+key,value+'px');
 tabs.classList.add('ready')
}
const logoButton=$('.agents');
const logos=['nio.jpg','chatgpt.png','claude.png','workbuddy.png','mark-black.png','deepseek.png','kimi.png','cue.png','green-cat.png','mark-blue.png'].map((file,i)=>{
 const img=new Image();img.alt='';img.src='assets/agents/'+file;
 img.classList.toggle('active',i===0);logoButton.append(img);return img
});
let logoIndex=0,rotation,logosVisible=false;
function advanceLogo(manual){
 for(let step=1;step<logos.length;step++){
  const next=(logoIndex+step)%logos.length;
  if(!logos[next].naturalWidth)continue;
  logoButton.classList.toggle('manual-switch',manual);
  logos[logoIndex].classList.remove('active');
  logos[next].classList.add('active');
  logoIndex=next;
  break
 }
}
function restartRotation(){
 clearInterval(rotation);
 if(logosVisible)rotation=setInterval(()=>{
  if(!document.hidden&&!motionPreference.matches)advanceLogo(false)
 },3200)
}
logoButton.addEventListener('click',()=>{
 advanceLogo(true);
 restartRotation()
});
new IntersectionObserver(([entry])=>{
 logosVisible=entry.isIntersecting;
 restartRotation()
}).observe(logoButton);
let category=0;
const indices=cases.map(()=>0);
function select(i,n=indices[i]){
 const previous=tabs.querySelector('[aria-pressed=true]');
 if(previous===tabs.children[i]&&indices[i]===n)return;
 category=i;indices[i]=n;
 const height=demo.offsetHeight;
 resizingDemo?.cancel();
 all('.tabs button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
 moveTab();
 const [q,h,...paragraphs]=cases[i][1][n];
 $('#prompt span').textContent=q;
 $('.answer b').textContent=h;$('.answer p').textContent=paragraphs[0];
 $('#answerTitle').textContent=h;
 $('#answerBody').replaceChildren(...paragraphs.map(text=>{const p=document.createElement('p');p.textContent=text;return p}));
 $('#anima-panel').hidden=!(i===3&&n===0);
 $('#readMore').textContent=$('#anima-panel').hidden?'查看完整回答 ↗':'体验交互原型 ↗';
 if(previous&&!motionPreference.matches&&height!==demo.offsetHeight)
  resizingDemo=demo.animate([{height:height+'px'},{height:demo.offsetHeight+'px'}],{duration:320,easing});
 const chat=$('.chat');chat.classList.remove('play');void chat.offsetWidth;chat.classList.add('play');
}
$('#swap').onclick=()=>select(category,(indices[category]+1)%cases[category][1].length);
$('#readMore').onclick=()=>{
 const dialog=$('#fullAnswer');
 if(!$('#anima-panel').hidden){
  const frame=$('#anima-panel iframe');
  if(!frame.hasAttribute('src'))frame.src=$('.anima-head a').href
 }
 dialog.showModal();dialog.scrollTop=0
};
cases.forEach(([label],i)=>{const b=document.createElement('button');b.className='pill';b.textContent=label;b.onclick=()=>select(i);$('.tabs').append(b)});
new ResizeObserver(moveTab).observe(tabs);
document.fonts.ready.then(moveTab);
function openAnima(){
 select(3,0);if(!$('#fullAnswer').open)$('#readMore').click();
 $('#examples').scrollIntoView({behavior:'instant'});
}
if(location.hash==='#anima')openAnima();else select(0);
window.addEventListener('hashchange',()=>{if(location.hash==='#anima')openAnima()});
const skillBase='https://fx.nioint.com/agent-pages/user/travis.xie/firefly-wiki-skills/latest/';
const setupHash='35ded011511a904c94cb2102db740ca671fc2b77cf9713a370764439d804ce9b';
const readerHash='113545a3cc78d8d8d67624dbb8f42688917ba3243dd4149b7dfceac30618f529';
const messages={
 link:auto,
 setup:'请在公司内网为我完整配置 firefly Wiki。请从 '+skillBase+'ks-firefly-wiki-setup.json 下载 Setup 安装包。该 JSON 的 data 字段为 Base64 编码，解码为 ks-firefly-wiki-setup.zip，并核对 SHA-256 为 '+setupHash+'。校验通过后解压到临时目录，阅读并按 ks-firefly-wiki-setup/SKILL.md 完成配置。Setup 已包含 Reader 和 LarkAgentX，无需下载介绍网页。请复用本人已有配置，按需完成个人 MCP 申请、SSO 和飞书授权；涉及系统网络设置变更时先征得我同意。最后实际验证 KS 和可用的 MCP，报告完成状态及需要我本人处理的步骤。',
 check:'请用 firefly Wiki 查询我有权访问的使用指南，简述如何开始提问，并附上原文链接。'
};
let timer;
all('[data-copy]').forEach(b=>b.onclick=async()=>{
 if(b.closest('dialog'))b.closest('dialog').close();
 const key=b.dataset.copy, txt=key==='prompt'?$('#prompt').textContent+(category===3&&indices[3]===0?'请用 HTML 实现可触摸的 Launcher 界面，保留胶囊、氛围环和底部入口。':'请附上依据和原文链接，未确认的信息单独标注。'):messages[key];
 try{await navigator.clipboard.writeText(txt)}
 catch{const t=$('textarea');t.value=txt;$('#fallback').showModal();t.select();if(!document.execCommand('copy'))return;$('#fallback').close()}
 const toast=$('#toast');toast.textContent=key==='link'?'已复制飞书安装指南链接':key==='setup'?'已复制安装指令，请粘贴到 Agent':'已复制，请粘贴到 Agent';toast.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>toast.classList.remove('show'),2600)
});
const web=$('#knowledge-center').href;
for(const [title,subtitle,url] of [['macOS 自动配置','含 Reader · 需 Python 3','downloads/ks-firefly-wiki-setup.zip'],['Reader Skill','适用于已配置的环境','downloads/ks-firefly-wiki-reader.zip'],['网页问答','Windows 用户可从这里开始',web],['安装指南','自动配置章节 · 需飞书权限',auto]]){
 const a=document.createElement('a');a.href=url;const zip=url.endsWith('.zip');
 if(zip){
  a.download=url.split('/').pop();
  if(location.hostname==='fx.nioint.com'){
   a.onclick=async e=>{
    e.preventDefault();
    try{
     const name=url.split('/').pop();
     const response=await fetch(skillBase+name.replace(/\.zip$/,'.json'));
     if(!response.ok)throw Error('download');
     const pack=await response.json();
     const bytes=Uint8Array.from(atob(pack.data),c=>c.charCodeAt(0));
     const digest=[...new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))].map(b=>b.toString(16).padStart(2,'0')).join('');
     if(digest!==(name.includes('setup')?setupHash:readerHash))throw Error('checksum');
     const objectUrl=URL.createObjectURL(new Blob([bytes],{type:'application/zip'}));
     const link=document.createElement('a');link.href=objectUrl;link.download=name;link.click();
     setTimeout(()=>URL.revokeObjectURL(objectUrl),30000);
    }catch{
     const toast=$('#toast');toast.textContent='下载失败，请检查公司网络后重试';toast.classList.add('show');
     clearTimeout(timer);timer=setTimeout(()=>toast.classList.remove('show'),3500);
    }
   };
  }
 }else{a.target='_blank';a.rel='noopener'}
 a.innerHTML='<span>'+title+'<small>'+subtitle+'</small></span><svg><use href="#'+(zip?'down':'out')+'"/></svg>';$('#files').append(a)
}
$('.manual').onclick=()=>$('#manual').open=true;
$('#manual a').href=guide+'#N9ZId4wENoDOvYxqPFNcNPTanyd';
$('[data-dialog]').onclick=()=>$('#packs').showModal();
$('.tutorial-trigger').onclick=()=>{
 const dialog=$('#tutorial'),media=dialog.querySelector('.tutorial-media'),video=media.querySelector('video');
 if(media.dataset.videoSrc&&!video.getAttribute('src')){
  video.src=location.hostname.endsWith("github.io") ? media.dataset.fxVideoSrc : media.dataset.videoSrc;video.hidden=false;video.load();media.querySelector('.tutorial-placeholder').hidden=true;
  media.querySelector('.tutorial-placeholder').style.display='none'
 }
 dialog.showModal()
};
$('#tutorial').addEventListener('close',()=>$('#tutorial video').pause());
all('dialog').forEach(d=>{d.querySelector('button').onclick=()=>d.close();d.onclick=e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}}});
function menu(open){$('nav').classList.toggle('open',open);$('.menu').setAttribute('aria-expanded',open)}
$('.menu').onclick=()=>menu(!$('nav').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('.menu'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
const sections=[...all('main section[id]')];
const navLinks=[...all('nav a')];
let activeSection='';
function updateNav(){
 const current=sections.filter(s=>s.getBoundingClientRect().top<=innerHeight*.55).pop()?.id||'';
 if(current===activeSection)return;
 activeSection=current;
 navLinks.forEach(a=>a.classList.toggle('active',a.hash==='#'+current));

}

// Keep the existing wave timing for the knowledge graph.
const canvas=$('canvas'),ctx=canvas.getContext('2d'),motion=$('#motion');
let w,h,time=0,last=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,visible=true,frame;
const {sin,cos,PI}=Math;
// FY master artwork, slides 74–79. Preserve each SVG's original proportions.
const strands = new Map([
 [3, ["p78-signal-navigation-18", "p76-lifestyle-01", "p76-lifestyle-22", "p75-apps-35", null, "p75-apps-36", "p79-vehicle-03", "p75-apps-34", "p74-driving-40"]],
 [15, ["p76-lifestyle-08", "p76-lifestyle-42", "p75-apps-06", "p78-signal-navigation-04", "p79-vehicle-07", "p76-lifestyle-10", "p75-apps-38", "p76-lifestyle-27", "p75-apps-26"]],
 [27, ["p79-vehicle-14", "p75-apps-23", "p76-lifestyle-23", "p74-driving-36", "p75-apps-44", "p78-signal-navigation-21", "p76-lifestyle-18", "p75-apps-43", "p74-driving-09"]]
]);
for(const [j,files] of strands){
 strands.set(j,files.map(file=>{
  if(!file)return $('.brand img');
  const img=new Image();
  img.src='assets/icons/'+file+'.svg';
  return img;
 }));
}
// Cache white silhouettes without altering the source files or header logo.
const masks=new Map();
Promise.allSettled([...strands.values()].flat().map(async img=>{
 await img.decode();
 const mask=document.createElement('canvas');
 mask.width=mask.height=64;
 const c=mask.getContext('2d');
 c.drawImage(img,0,0,64,64);
 c.globalCompositeOperation='source-in';
 c.fillStyle='#fff';c.fillRect(0,0,64,64);
 masks.set(img,mask);
})).then(()=>draw());
function wave(u,z,t){
 let a=u*6.65-z*3.7+t*.33,b=u*9.4+z*4.3-t*.45;
 let v=.776+.38*z-.166*cos(a)-.08*cos(b)-.052*sin(14*u+z*2+t*.36);
 v-=.15*Math.pow(Math.abs(u-.5)*2,3)*(1-z);
 const center=Math.max(0,1-Math.pow((u-.5)*(w<820?2.1:3.25),4));
 const floor=.37+center*(.37+.05*sin(a)+.21*z);
 return (v+floor+Math.hypot(v-floor,.065))/2;
}
const colors=[[102,103,203],[131,130,240],[161,157,247],[141,171,243],[182,219,118],[203,231,55],[171,204,46]];
const palette=Array.from({length:256},(_,i)=>{
 let s=i/256*6,j=Math.floor(s);return 'rgb('+colors[j].map((v,k)=>Math.round(v+(colors[j+1][k]-v)*(s-j))).join(',')+')'
});
// Replace selected dot samples with icons.
function draw(){
 ctx.clearRect(0,0,w,h);
 let scale=Math.max(.63,Math.min(1.6,w/1440)),t=time;
 const count=w<540?5:w<820?7:9;
 const icons=[];
 for(let j=0;j<54;j++){
 const z=j/53,spacing=(12+6*z)*scale;
 const iconsHere=strands.get(j);
 const offset=j===15 ? .32 : j===27 ? -.32 : 0;
 const placements=new Map();
 if(iconsHere){
  for(let k=0;k<count;k++){
   const column=Math.round((k+.5+offset)*w/(count*spacing)-.18*j+4.5);
   placements.set(column,iconsHere[k+(9-count)/2]);
  }
 }
 for(let i=-7;i<w/spacing+8;i++){
 let x=(i+.18*j-4.5)*spacing,u=x/w;
 const y=wave(u,z,t)*h;
 const icon=placements.get(i);
 if(masks.has(icon)){
  const hue=115+98*sin(u*6-z*4+t*.29+2.7)+47*cos(9*u+z*4-t*.26);
  // Keep the front strand prominent; ease crowded neighbours back into dots.
  let strength=1;
  for(const other of icons){
   const gap=Math.hypot(x-other.x,y-other.y)/scale;
   const mix=Math.max(0,Math.min(1,(gap-49)/56));
   strength*=1-other.strength*(1-mix*mix*(3-2*mix));
  }
  if(strength>.01)icons.push({x,y,r:7.5*scale,icon,strength,color:palette[Math.max(0,Math.min(255,Math.floor(hue)))]});
  if(strength>.98)continue;
 }
 if(y>h+6)continue;
 const radius=Math.min(2.5,scale*(1.4+.94*z*z)*(1+.09*sin(u*7+t)));
 ctx.globalAlpha=Math.min(1,.49+z*1.52)*(.92+.08*sin(i*72+j*91));
 ctx.fillStyle=palette[Math.max(0,Math.min(255,Math.floor(115+98*sin(u*6-z*4+t*.29+2.7)+47*cos(9*u+z*4-t*.26)+14*cos(i*78+j*33))))];
 ctx.beginPath();ctx.arc(x,y,radius,0,2*PI);ctx.fill()
 }
 }
 for(const p of icons)dot(p);
 ctx.globalAlpha=1;
}
function dot({x,y,r,icon,color,strength}){
 ctx.globalAlpha=strength;
 ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,2*PI);ctx.fill();

 const factor=r*1.16/Math.max(icon.naturalWidth,icon.naturalHeight);
 const width=icon.naturalWidth*factor,height=icon.naturalHeight*factor;
 ctx.globalAlpha=.94*strength;
 ctx.drawImage(masks.get(icon),x-width/2,y-height/2,width,height);
}
function resize(){
 const d=Math.min(devicePixelRatio,2);w=canvas.clientWidth;h=canvas.clientHeight;canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0);draw()
}
function loop(now){
 if(now-last>=32){time+=Math.min(50,now-last)/1000;last=now;draw()}
 frame=requestAnimationFrame(loop)
}
function sync(){
 cancelAnimationFrame(frame);motion.classList.toggle('paused',paused);motion.setAttribute('aria-label',paused?'播放动画':'暂停动画');
 if(!paused&&visible)frame=requestAnimationFrame(loop)
}
motion.onclick=()=>{paused=!paused;sync()};
// The next section slides over the pinned hero. Only its backdrop blurs.
const hero=$('.hero'),intro=$('.intro'),about=$('#about');
const wordmark=$('header .brand');
function updateCover(){
 const edge=about.getBoundingClientRect().top;
 const rect=hero.getBoundingClientRect();
 const progress=Math.max(0,Math.min(1,(rect.bottom-edge)/rect.height));
 wordmark.classList.toggle('revealed',progress>=.82);
 wordmark.parentElement.classList.toggle('capsule',edge<=wordmark.parentElement.offsetHeight+1);
 const fade=Math.max(0,Math.min(1,(progress-.37)/.4));
 const eased=fade*fade*(3-2*fade);
 intro.style.opacity=1-eased;
 intro.style.transform=motionPreference.matches?'translateY(-50%)':'translateY(calc(-50% - '+(eased*16)+'px)) scale('+(1-eased*.035)+')';
 intro.inert=fade>=.98;
 motion.inert=edge<rect.bottom-40;
 const exposed=edge>rect.top+1;
 if(visible!==exposed){visible=exposed;sync()}
 updateNav();
}
addEventListener('scroll',updateCover,{passive:true});
addEventListener('resize',updateCover);
updateCover();
addEventListener('resize',resize);resize();sync();

// Match the brand site's per-frame easing, independent of the wave's 30 fps limit.
const lightPosition={};
function installPointerLight(){
 const desktop=matchMedia('(min-width: 1024px)');
 const light=document.createElement('div');
 light.className='pointer-light';
 light.setAttribute('aria-hidden','true');
 document.body.append(light);
 let x,y,goalX,goalY,frameId=0;
 function place(){
  lightPosition.x=x;lightPosition.y=y;
  light.style.transform='translate3d('+x+'px,'+y+'px,0)';
 }
 function follow(){
  x+=(goalX-x)*.05;
  y+=(goalY-y)*.05;
  place();
  frameId=Math.max(Math.abs(goalX-x),Math.abs(goalY-y))>.001?requestAnimationFrame(follow):0;
 }
 document.addEventListener('mousemove',event=>{
  if(!desktop.matches)return;
  goalX=event.clientX+30;
  goalY=event.clientY+30;
  if(x===undefined){
   x=goalX;y=goalY;
   place();
   light.classList.add('visible');
  }else if(!frameId)frameId=requestAnimationFrame(follow);
 });
 function hover(event){
  if(event.target.closest('a,button,summary,.firefly-cursor-clickable')){
   light.classList.toggle('over-link',event.type==='mouseover');
  }
 }
 document.addEventListener('mouseover',hover);
 document.addEventListener('mouseout',hover);
 desktop.addEventListener('change',()=>{
  cancelAnimationFrame(frameId);
  frameId=0;x=undefined;
  light.classList.remove('visible','over-link');
 });
}
installPointerLight();

// Category and module labels follow the FYDC product index. Edges illustrate navigation.
function setupKnowledgeMap(){
 const topics=[
  ['车控','p79-vehicle-03','空调&香氛、座椅、车窗车锁、驾驶模式、充电、后视镜、外灯、无线充电、数字钥匙、方控、胎压、能耗管理、灯语、放电、3D车模、安全带'],
  ['基础能力','p75-apps-44','SOTA、FOTA、账号、埋点、系统性能、恢复出厂设置、数字维保、安全&合规、FY App'],
  ['场景','p74-driving-09','智能场景&推荐、快捷场景&自定义、整车模式（C端）'],
  ['语音&AI','p75-apps-35','TTS、语音技能、Lumo助手、AI能力、基础能力'],
  ['生态','p76-lifestyle-22','应用商城、音视频类、娱乐&游戏类、出行服务类'],
  ['系统应用','p75-apps-26','电话、日历、相册、播放器、用户手册、天气、输入法、壁纸氛围环、推送通知、Anima、音效与均衡器、FY radio、百变小莹、界面文言'],
  ['AD HMI','p79-vehicle-14','泊车HMI、行车HMI、主动安全HMI、AD 设置项、AD WTI'],
  ['整体','p78-signal-navigation-21','PEO产品运营、DC产品全球化'],
  ['LBS','p78-signal-navigation-18','国内基础导航、海外基础导航、加电助手、停车助手、换电下单'],
  ['感知（车内）','p75-apps-43','DMS、OMS、CPD'],
  ['感知（车外）','p74-driving-40','车外影像、开门预警、守卫模式、行车记录仪、寻车助手、远程查看']
 ];
 const sources=[['assets/','图片、截图和附件'],['inbox/','待整理的资料'],['sources/','归档的原始文档']];
 const map=$('.network'),plane=$('.graph-plane'),lines=$('.connections'),toggle=$('.tree-toggle');
 const [minus,reset,plus]=all('.zoom-tools button');
 // Angular seeds for the categories, with three inner branches.
 const polar=[[-148,.72],[-103,.76],[-62,.37],[-55,.79],[-11,.78],[32,.72],[78,.76],[43,.39],[124,.77],[169,.79],[-161,.36],[0,0]];
 let radius;
 const nodes=[],links=[];
 for(const [name,notes] of sources){
  const row=document.createElement('div');
  row.innerHTML='<b>'+name+'</b><small>'+notes+'</small>';
  $('#sources').append(row);
 }
 function point(el){
  el.dataset.vertex=nodes.length;
  nodes.push({el,x:0,y:0,vx:0,vy:0});
 }
 topics.forEach(([name,file],i)=>{
  const item=document.createElement('button');
  item.dataset.topic=i;
  item.innerHTML='<img draggable="false" alt="" src="assets/icons/'+file+'.svg"><span>'+name+'</span>';
  $('#knowledge').append(item);
  const node=item.cloneNode(true);
  node.className='topic-node';
  plane.append(node);point(node)
 });
 point($('.hub'));
 const hub=topics.length;
 const edges=topics.map((_,i)=>[hub,i]);
 topics.forEach(([name,,modules],parent)=>{
  const names=modules.split('、');
  names.forEach((title,j)=>{
   const dot=document.createElement('button');
   dot.className='module-dot';
   dot.dataset.name=title;
   dot.setAttribute('aria-label',name+' · '+title);
   dot.dataset.topic=parent;
   dot.style.setProperty('--dot-size',(6+j%4)+'px');
   plane.append(dot);
   edges.push([parent,nodes.length]);point(dot);
   Object.assign(nodes.at(-1),{parent,j,count:names.length});
  });
 });
 // Module pairs sharing a source cited by at most ten sampled modules.
 // Indices follow the module order in topics. Keep source documents private.
 const shared=[
  [15, 23],[3, 27],[0, 29],[10, 33],[11, 37],[3, 54],[7, 58],[15, 65],
  [4, 70],[19, 29],[20, 33],[23, 39],[24, 25],[23, 59],[21, 65],[18, 53],
  [23, 69],[23, 57],[26, 29],[25, 34],[27, 45],[27, 54],[26, 61],[25, 68],
  [29, 34],[29, 42],[30, 52],[30, 58],[30, 69],[31, 56],[30, 65],[34, 40],
  [34, 52],[34, 58],[37, 52],[37, 57],[50, 58],[45, 65],[39, 69],[51, 62],
  [51, 66],[53, 65],[56, 61],[60, 68],[10, 20],[11, 27],[11, 30],[14, 33],
  [5, 39],[11, 54],[8, 62],[9, 67],[18, 32],[22, 33],[20, 50],[18, 27],
  [20, 60],[18, 54],[18, 68],[25, 31],[25, 47],[26, 52],[26, 60],[26, 66],
  [31, 44],[31, 58],[35, 44],[40, 52],[46, 56],[40, 61],[39, 68],[54, 68],
  [61, 66],[7, 21],[11, 33],[1, 42],[6, 53],[2, 62],[15, 69],[24, 31],
  [17, 45],[20, 61],[21, 53],[35, 40],[44, 56],[40, 60],[39, 66],[53, 67],
  [60, 66],[10, 22],[10, 45],[8, 51],[3, 62],[7, 69],[16, 45],[14, 22],
  [7, 43],[2, 51],[3, 67],[21, 43]
 ];
 for(const [a,b] of shared)edges.push([hub+1+a,hub+1+b]);
 // One anonymous source marker for each module with indexed citations.
 const withoutSource=new Set([13,36,48,55,64]);
 nodes.slice(hub+1).forEach((module,i)=>{
  if(withoutSource.has(i))return;
  const dot=document.createElement('button');
  dot.className='source-dot';
  dot.dataset.topic=module.parent;
  dot.dataset.name=module.el.dataset.name+' · 来源';
  dot.setAttribute('aria-label',dot.dataset.name);
  plane.append(dot);
  edges.push([hub+1+i,nodes.length]);point(dot);
  Object.assign(nodes.at(-1),{parent:module.parent,source:true})
 });
 // Additional topic associations between small nodes. Both endpoints
 // belong to the same category or their modules share indexed sources.
 const associations=[
  [64, 63],[64, 131],[64, 132],[64, 65],[36, 104],[36, 105],[36, 106],[36, 35],[36, 33],
  [57, 124],[57, 100],[55, 120],[55, 121],[55, 122],[55, 123],[55, 51],[125, 124],[125, 100],
  [125, 94],[125, 107],[59, 100],[59, 126],[59, 128],[127, 100],[127, 126],[127, 129],[127, 130],
  [19, 87],[19, 88],[19, 89],[90, 91],[90, 92],[90, 93],[90, 95],[16, 17],[16, 88],
  [16, 91],[87, 89],[87, 92],[87, 93],[22, 94],[48, 38],[48, 41],[48, 49],[48, 108],
  [48, 109],[93, 95],[93, 91],[41, 110],[41, 112],[41, 113],[63, 132],[63, 75],[63, 81],
  [111, 114],[111, 115],[111, 116],[111, 117],[131, 132],[131, 83],[131, 96],[13, 12],[13, 72],
  [13, 73],[13, 74],[13, 76],[43, 118],[43, 119],[113, 107],[113, 38],[113, 46],[124, 101],
  [124, 105],[32, 102],[32, 28],[32, 99],[103, 101],[103, 102],[103, 28],[103, 99],[128, 129],
  [128, 130],[128, 126],[130, 129],[130, 126],[70, 133],[70, 135],[70, 71],[28, 101],[28, 102],
  [71, 134],[71, 136],[71, 137],[99, 101],[99, 102],[137, 138],[137, 133],[137, 135],[138, 134],
  [138, 136],[138, 133],[123, 122],[123, 75],[123, 83],[82, 85],[82, 83],[82, 77],[82, 78],
  [67, 135],[17, 24],[17, 94],[88, 95],[88, 89],[134, 136],[134, 135],[50, 108],[50, 109],
  [119, 110],[119, 114],[119, 115],[121, 120],[121, 75],[121, 122],[46, 47],[46, 49],[116, 112],
  [116, 117],[116, 118],[37, 38],[15, 79],[49, 110],[49, 114],[107, 47],[107, 108],[115, 109],
  [115, 42],[118, 112],[118, 117],[42, 110],[92, 94],[92, 89],[12, 6],[12, 78],[12, 86],
  [84, 6],[84, 78],[84, 80],[84, 0],[86, 79],[86, 72],[86, 4],[112, 38],[97, 98],
  [97, 96],[97, 105],[97, 129],[5, 74],[5, 1],[5, 73],[77, 2],[77, 74],[77, 9],
  [132, 136],[2, 81],[74, 1],[91, 24],[47, 44],[117, 114],[104, 106],[104, 35],[104, 105],
  [120, 122],[120, 133],[8, 85],[8, 76],[80, 79],[80, 0],[80, 9],[4, 72],[4, 14],
  [6, 73],[76, 85],[76, 83],[78, 75],[79, 81],[14, 0],[95, 96],[85, 72],[98, 96],
  [98, 106],[98, 1],[9, 73],[81, 106],[109, 108]
 ];
 for(const [a,b] of associations)edges.push([hub+1+a,hub+1+b,true]);
 for(const [a,b,extra] of edges){
  const el=document.createElementNS('http://www.w3.org/2000/svg','line');
  el.dataset.a=a;el.dataset.b=b;
  el.classList.add(extra?'association':nodes[b].source?'citation':a>hub?'cross':a===hub?'relation':'twig');
  if(a>hub)lines.prepend(el);else lines.append(el);
  links.push({a:nodes[a],b:nodes[b],el,extra})
 }
 let width,height,zoom=1,panX=0,panY=0,raf=0,held=null,gesture=null;
 const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
 const pointers=new Map();
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let selected=null,hover=null,zoomFrame=0,goal=1;
 for(const n of nodes)if(n.parent!=null){
  const degree=links.filter(l=>!l.extra&&(l.a===n||l.b===n)).length;
  n.el.style.setProperty('--dot-size',(5+Math.sqrt(degree-1)*1.65)+'px')
 }
 function glide(factor,x=width/2,y=height/2){
  goal=clamp((zoomFrame?goal:zoom)*factor,.6,2.5);
  cancelAnimationFrame(zoomFrame);
  function tick(){
   const done=reduced.matches||Math.abs(goal-zoom)<.002;
   changeZoom((done?goal:zoom+(goal-zoom)*.26)/zoom,x,y);
   zoomFrame=done?0:requestAnimationFrame(tick)
  }
  tick()
 }
 function paint(){
  for(const n of nodes){
   n.el.style.left=n.x+'px';n.el.style.top=n.y+'px'
  }
  for(const {a,b,el} of links){
   el.setAttribute('x1',a.x);el.setAttribute('y1',a.y);el.setAttribute('x2',b.x);el.setAttribute('y2',b.y)
  }
 }
 function view(){
  panX=clamp(panX,-width*zoom+width*.25,width*.75);
  panY=clamp(panY,-height*zoom+height*.25,height*.75);
  plane.style.transform='translate('+panX+'px,'+panY+'px) scale('+zoom+')';
  map.classList.toggle('zoomed',zoom>1.001);
  reset.textContent=Math.round(zoom*100)+'%';
  minus.disabled=zoom<=.6;plus.disabled=zoom>=2.5
 }
 function changeZoom(factor,x=width/2,y=height/2){
  const next=clamp(zoom*factor,.6,2.5);
  panX=x-(x-panX)*next/zoom;panY=y-(y-panY)*next/zoom;
  zoom=next;view()
 }
 function layout(){
  cancelAnimationFrame(zoomFrame);zoomFrame=0;
  cancelAnimationFrame(raf);raf=0;
  width=map.clientWidth;height=map.clientHeight;
  radius=Math.min(width,height)*.46;
  nodes.forEach((n,i)=>{
   const [degrees,fraction]=polar[i]||[0,0];
   const angle=i<=hub?degrees*Math.PI/180:(i-hub)*2.39996323;
   const r=radius*(i<=hub?fraction:Math.sqrt((i-hub-.5)/(nodes.length-hub-1)));
   n.x=width/2+Math.cos(angle)*r;
   n.y=height/2+Math.sin(angle)*r;
   n.rim=null;n.fixed=false;n.homeX=n.x;n.homeY=n.y;
   n.vx=n.vy=0;
  });
  for(const l of links){
   const {a,b}=l;
   const d=Math.hypot(a.x-b.x,a.y-b.y);
   l.rest=l.extra?null:b.source?radius*.158:a.parent!=null?radius*.73:a===nodes[hub]?d:radius*(.29+.045*(b.j%5));
  }
  for(let i=0;i<90;i++)simulate();
  // Spread the outermost dots around the perimeter without changing their angular order.
  const rim=nodes.slice(hub+1).map(n=>{
   const x=n.x-width/2,y=n.y-height/2;
   return {n,d:Math.hypot(x,y),angle:Math.atan2(y,x)}
  }).sort((a,b)=>b.d-a.d).slice(0,36).sort((a,b)=>a.angle-b.angle);
  const gap=2*Math.PI/rim.length;
  const start=rim.reduce((sum,v,i)=>sum+v.angle-gap*i,0)/rim.length;
  rim.forEach(({n},i)=>{
   const theta=start+gap*i,r=radius*(.982+.013*Math.sin(i*2.4));
   n.rim={x:width/2+r*Math.cos(theta),y:height/2+r*Math.sin(theta)}
  });
  for(let i=0;i<80;i++)simulate();
  for(const l of links)if(l.extra)l.rest=Math.hypot(l.a.x-l.b.x,l.a.y-l.b.y);
  zoom=1;panX=panY=0;view();paint()
 }
 function choose(key,leaf){
  selected=key==='all'?(leaf===nodes[hub].el?leaf:null):leaf;
  hover=null;highlight(selected);
  const activeRow=selected&&!selected.matches('.module-dot,.source-dot')?rows[key]:null;
  const list=$('#knowledge');
  if(activeRow)list.style.setProperty('--row',activeRow.dataset.topic);
  list.classList.toggle('has-row',!!activeRow);
  for(const b of all('.vault [data-topic]')){
   const active=selected&&(b===selected||(!selected.matches('.module-dot,.source-dot')&&b.dataset.topic===key));
   b.setAttribute('aria-pressed',String(!!active))
  }
 }
 function highlight(leaf){
  const focus=leaf?nodes[leaf.dataset.vertex??leaf.dataset.topic]:null;
  const related=new Set();
  for(const {a,b,el} of links){
   const direct=a===focus||b===focus;
   el.classList.toggle('lit',direct);
   if(direct){related.add(a);related.add(b)}
  }
  for(const n of nodes){
   n.el.classList.toggle('muted',!!focus&&!related.has(n));
   n.el.classList.toggle('previewing',n===focus)
  }
 }
 function preview(target){
  if(target===hover)return;
  hover=target;highlight(hover||selected)
 }
 map.addEventListener('pointermove',e=>{
  if(!pointers.size&&e.pointerType==='mouse')preview(e.target.closest('[data-vertex]'))
 });
 map.addEventListener('pointerleave',()=>{if(!held)preview(null)});
 function simulate(){
  for(const {a,b,rest,extra} of links){
   if(rest===null)continue;
   const dx=b.x-a.x,dy=b.y-a.y,d=Math.max(.01,Math.hypot(dx,dy));
   const k=(extra ? .002 : b.source ? .012 : a.parent!=null ? .0015 : a===nodes[hub] ? .016 : .016)*(1-rest/d);
   const bias=a===nodes[hub] ? .45 : a.parent==null ? .16 : .5;
   a.vx+=dx*k*bias;a.vy+=dy*k*bias;
   b.vx-=dx*k*(1-bias);b.vy-=dy*k*(1-bias)
  }
  for(let i=0;i<nodes.length;i++)for(let j=i+1;j<nodes.length;j++){
   const b=nodes[j];
   const a=nodes[i],dx=b.x-a.x,dy=b.y-a.y;
   const d2=dx*dx+dy*dy;
   if(d2>40000)continue;
   const d=Math.sqrt(d2)||.01,small=width<535;
   const min=i>hub?radius*(b.source ? .16 : .178):j>hub?Math.max(27,radius*.18):Math.max(63,radius*.46);
   const k=(Math.max(0,min-d)*.12+min*min*.16/(d2+16))/d;
   const weight=i<=hub&&j>hub ? .12 : .5;
   a.vx-=dx*k*weight;a.vy-=dy*k*weight;
   b.vx+=dx*k*(1-weight);b.vy+=dy*k*(1-weight);
   if(i<hub&&j>hub&&dy>10&&dy<54){
    const halfLabel=topics[i][0].length*(small?6:7)+12;
    const edge=clamp((halfLabel-Math.abs(dx))/9,0,1);
    const bottom=small?43:52;
    b.vy+=(dy<bottom*.6?10-dy:bottom-dy)*.28*edge
   }
  }
  let speed=0;
  for(const n of nodes){
   if(n===held||n.fixed){n.vx=n.vy=0;continue}
   const main=n.parent==null,gravity=main ? .052 : .0011;
   n.vx=(n.vx+((main?n.homeX:width/2)-n.x)*gravity)*.81;
   n.vy=(n.vy+((main?n.homeY:height/2)-n.y)*gravity)*.81;
   if(n.rim){
    n.vx+=(n.rim.x-n.x)*.18;
    n.vy+=(n.rim.y-n.y)*.18
   }
   // Soft circular boundary allows dragging beyond the initial silhouette.
   const dx=n.x-width/2,dy=n.y-height/2,d=Math.hypot(dx,dy);
   const limit=main?radius-19:n.rim?radius:radius*.86;
   const pull=Math.max(0,d-limit)*.29/Math.max(1,d);
   n.vx-=dx*pull;n.vy-=dy*pull;
   const pad=n.parent==null?37:9;
   const x=clamp(n.x+n.vx,pad,width-pad),y=clamp(n.y+n.vy,pad,height-pad);
   speed=Math.max(speed,Math.abs(x-n.x),Math.abs(y-n.y));n.x=x;n.y=y
  }
  return speed
 }
 // Fixed integration steps keep movement consistent across refresh rates.
 let last=0,settleUntil=0;
 function step(time){
  raf=0;
  const ticks=clamp(Math.floor((time-last)/10),0,5);
  let speed=1;
  for(let i=0;i<ticks;i++)speed=simulate();
  if(ticks){last=Math.max(last+ticks*10,time-10);paint()}
  if((speed>.025&&time<settleUntil)||held)raf=requestAnimationFrame(step)
 }
 function wake(){settleUntil=performance.now()+1600;if(!raf){last=performance.now()-10;raf=requestAnimationFrame(step)}}
 function release(){
  if(!held)return;
  if(gesture?.moved){
   held.fixed=true;held.homeX=held.x;held.homeY=held.y;
  }
  held.el.classList.remove('held');held=null;preview(null);if(gesture?.moved)wake()
 }
 function locationOf(e){
  const box=map.getBoundingClientRect();return {x:e.clientX-box.left,y:e.clientY-box.top}
 }
 function pinch(){
  const [a,b]=pointers.values();
  return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))}
 }
 map.addEventListener('pointerdown',e=>{
  if(e.button!==0||pointers.size>=2)return;
  cancelAnimationFrame(zoomFrame);zoomFrame=0;
  const pos=locationOf(e),target=e.target.closest('[data-vertex]');
  pointers.set(e.pointerId,pos);map.setPointerCapture(e.pointerId);
  if(!target&&e.pointerType!=='touch')map.focus({preventScroll:true});
  if(pointers.size===2){release();gesture={pinch:pinch(),moved:true};return}
  gesture={start:pos,px:panX,py:panY,target,moved:false};
  if(target){
   held=nodes[target.dataset.vertex];target.classList.add('held');
   gesture.x=held.x;gesture.y=held.y
  }
 });
 map.addEventListener('pointermove',e=>{
  if(!pointers.has(e.pointerId))return;
  const p=locationOf(e);pointers.set(e.pointerId,p);
  if(pointers.size===2){
   const prev=gesture.pinch,next=pinch();
   panX+=next.x-prev.x;panY+=next.y-prev.y;
   changeZoom(next.d/prev.d,next.x,next.y);gesture.pinch=next;return
  }
  const dx=p.x-gesture.start.x,dy=p.y-gesture.start.y;
  if(!gesture.moved&&Math.hypot(dx,dy)<4)return;
  if(!gesture.moved&&tourActive&&e.pointerType==='touch'&&!held){
   if(Math.abs(dy)>=Math.abs(dx))return;
   takeControl()
  }
  gesture.moved=true;
  if(held){
   const pad=held.parent==null?37:9;
   held.x=clamp(gesture.x+dx/zoom,pad,width-pad);
   held.y=clamp(gesture.y+dy/zoom,pad,height-pad);wake()
  }else{panX=gesture.px+dx;panY=gesture.py+dy;view()}
 });
 function finish(e){
  if(!pointers.delete(e.pointerId))return;
  if(!gesture.moved&&e.type==='pointerup'){
   takeControl();if(gesture.target)activate(gesture.target);else choose('all')
  }
  release();
  gesture=pointers.size?{start:[...pointers.values()][0],px:panX,py:panY,moved:true}:null
 }
 for(const type of ['pointerup','pointercancel','lostpointercapture'])map.addEventListener(type,finish);
 map.addEventListener('wheel',e=>{
  const factor=Math.exp(-clamp(e.deltaY*(e.deltaMode?16:1),-120,120)*.002);
  if(!e.ctrlKey&&!e.metaKey&&(tourActive||(!map.matches(':focus-within')&&!e.target.closest('[data-vertex]'))))return;
  takeControl();
  e.preventDefault();const p=locationOf(e);glide(factor,p.x,p.y)
 },{passive:false});
 function directory(open){toggle.setAttribute('aria-expanded',open);toggle.textContent=open?'收起':'知识目录'}
 toggle.onclick=()=>directory(toggle.getAttribute('aria-expanded')!=='true');
 function activate(b){
  if(b.getAttribute('aria-pressed')==='true')choose('all');else choose(b.dataset.topic,b);
  if(b.closest('.topics')){directory(false);zoom=1;panX=panY=0;view()}
 }
 $('.vault').addEventListener('click',e=>{
  const b=e.target.closest('[data-topic]');
  if(b&&(!map.contains(b)||e.detail===0))activate(b)
 });
 $('.vault').addEventListener('keydown',e=>{
  if(e.key==='Escape'){directory(false);choose('all')}
  if(!map.contains(e.target))return;
  const move={ArrowLeft:[1,0],ArrowRight:[-1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key];
  if(move){
   const distance=e.shiftKey?84:28;
   panX+=move[0]*distance;panY+=move[1]*distance;view();e.preventDefault()
  }else if(['+','=','-'].includes(e.key)){glide(e.key==='-'?1/1.2:1.2);e.preventDefault()}
 });
 minus.onclick=()=>glide(1/1.2);plus.onclick=()=>glide(1.2);
 reset.onclick=()=>{layout();choose('all')};
 // Use native page scrolling. Manual actions take priority over the walkthrough.
 const tour=$('.map-tour'),vault=$('.vault'),tree=$('#tree');
 const folders=Array.from(tree.querySelectorAll('.folder'));
 const rows=Array.from(tree.querySelectorAll('[data-topic]'));
 const compact=matchMedia('(max-width:820px)');
 let tourActive=false,manual=false,stage=-1,frame=0,top=0,travel=0;
 let cursor=0,lastTime=0;
 const smoothFolders=CSS.supports('interpolate-size','allow-keywords')&&CSS.supports('selector(details::details-content)');
 function measureTour(){
  const bar=$('header').offsetHeight;
  top=bar+Math.max(10,(innerHeight-bar-vault.offsetHeight)/2);
  travel=reduced.matches||innerHeight<bar+vault.offsetHeight+12?0:
   Math.round(clamp(innerHeight*.134,92,148)*(rows.length+5));
  tour.style.setProperty('--pin',top+'px');
  if(!manual)tour.style.setProperty('--travel',travel+'px');
  cancelAnimationFrame(frame);stage=-1;updateTour()
 }
 function showStage(next){
  if(stage===next)return;
  stage=next;
  const index=next-3,row=rows[index];
  const layer=next<1?-1:next===1?0:next<rows.length+3?1:2;
  const switching=folders.some((folder,i)=>folder.open!==(i===layer));
  if(switching){
   const before=folders.map(folder=>folder.offsetTop);
   folders.forEach((folder,i)=>{folder.open=i===layer});
   if(!compact.matches&&!smoothFolders&&!reduced.matches)folders.forEach((folder,i)=>{
    const dy=before[i]-folder.offsetTop;
    if(dy)folder.animate([{transform:'translateY('+dy+'px)'},{transform:'translateY(0)'}],
     {duration:280,easing:'cubic-bezier(.2,.75,.25,1)'})
   })
  }
  if(row)choose(row.dataset.topic,row);else choose('all');
  directory(compact.matches&&layer>=0&&!row);
  if(compact.matches&&row)toggle.textContent='wiki/  '+topics[index][0];
  if(row&&!compact.matches){
   const bounds=tree.getBoundingClientRect(),box=row.getBoundingClientRect();
   const delta=Math.max(0,box.bottom-bounds.bottom+8)+Math.min(0,box.top-bounds.top-8);
   if(delta)tree.scrollBy({top:delta,behavior:'smooth'});
  }else tree.scrollTop=0
 }
 function updateTour(time=performance.now()){
  frame=0;
  const pos=top-tour.getBoundingClientRect().top;
  if(manual){
   // On reverse scroll, release any remaining pinned distance without a jump.
   if(pos<parseFloat(tour.style.getPropertyValue('--travel')))
    tour.style.setProperty('--travel',Math.max(0,pos)+'px');
   return
  }
  tourActive=travel>0&&pos>=-vault.offsetHeight&&pos<travel+vault.offsetHeight;
  if(!travel){showStage(0);return}
  // Ease the walkthrough independently of native scrolling. No queued timers.
  const target=clamp(pos/travel*(rows.length+5),0,rows.length+3.99);
  const dt=clamp(time-lastTime,1,35);
  lastTime=time;
  if(stage<0||!tourActive||Math.abs(cursor-target)<.012)cursor=target;
  else cursor+=(target-cursor)*(1-Math.exp(-dt/78));
  showStage(Math.floor(cursor+.001));
  if(cursor!==target)frame=requestAnimationFrame(updateTour)
 }
 function takeControl(){
  if(manual)return;
  manual=true;tourActive=false;
  const pos=clamp(top-tour.getBoundingClientRect().top,0,travel);
  tour.style.setProperty('--travel',pos+'px');
  if(toggle.getAttribute('aria-expanded')==='false')directory(false)
 }
 vault.addEventListener('pointerdown',e=>{
  if(e.pointerType==='touch'&&map.contains(e.target)&&!e.target.closest('[data-vertex]')&&!pointers.size)return;
  takeControl()
 },true);
 vault.addEventListener('click',takeControl,true);
 vault.addEventListener('keydown',takeControl,true);
 window.addEventListener('scroll',()=>{if(!frame)frame=requestAnimationFrame(updateTour)},{passive:true});
 window.addEventListener('resize',measureTour);
 reduced.addEventListener('change',measureTour);
 map.tabIndex=0;map.setAttribute('aria-description','拖动节点或画布，滚轮或双指缩放');
 layout();choose('all');measureTour();new ResizeObserver(()=>{if(width!==map.clientWidth||height!==map.clientHeight)layout()}).observe(map)
}
setupKnowledgeMap();

// Animate each section once, leaving anchored navigation and sticky geometry intact.
const entrances=new IntersectionObserver(entries=>{
 for(const {target,isIntersecting} of entries){
  if(!isIntersecting)continue;
  entrances.unobserve(target);
  if(motionPreference.matches||target.getBoundingClientRect().top<0)continue;
  if(target.matches(".cloud-flow"))target.classList.add("in-view");
  if(target===demo){
   const chat=$('.chat');
   chat.classList.remove('play');void chat.offsetWidth;chat.classList.add('play')
  }
  target.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],
   {duration:660,easing})
 }
},{rootMargin:'0px'});
all('#about .wrap > :is(.tag,h2,.cloud-flow,.principle),#about .story > *,#examples > .demo,#install > :is(.tag,h2,p),.steps article,#manual,#faq > *').forEach(el=>entrances.observe(el));
