const $=q=>document.querySelector(q), all=q=>document.querySelectorAll(q);
const guide=$('.guide').href, auto=guide+'#Qfw2dOw2Go22ukxjJftcCWxInQb';
const cases=[
['项目管理','对比最近两次项目周会，哪些里程碑有调整？请附会议纪要。','里程碑变更清单','按节点对比原计划与最新日期，附上两次会议的决议。未确认的日期单独标注。'],
['整车工程','这次工程变更影响哪些车型？请列出需要复核的验证项。','变更影响分析','按车型整理变更范围、关联零件和验证项，逐项链接到变更单与试验记录。'],
['产品体验','挪威语环境下无法唤醒 Lumo，应该先查什么？','语言与唤醒能力','先确认车辆版本、交互语言与地区配置，再核对该版本的语音能力表。区分语音播报与唤醒支持。'],
['设计','$firefly-wiki-reader\n根据 FY 车机设计规范，制作一个支持触摸点击交互的 Anima HTML Demo。严格还原现有 Launcher 界面，包括字体、氛围环、胶囊的位置及视觉样式。支持点击底部功能入口、切换 P/D 挡状态，以及触摸氛围环触发简单的交互反馈。使用简单的 HTML 页面实现即可。'],
['用户运营','将本月用户反馈归类，整理三个值得跟进的问题。','用户反馈摘要','按场景归纳问题，列出反馈次数、典型描述和原文。相似反馈合并，待核实原因另列。']
];
function select(i){
 all('.tabs button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
 const [label,q,h,a]=cases[i];
 const design=label==='设计';
 $('#anima-panel').hidden=!design;
 $('.demo').classList.toggle('design',design);
 $('.answer').hidden=design;
 $('#prompt').textContent=q;
 const chat=$('.chat');chat.classList.remove('play');void chat.offsetWidth;chat.classList.add('play');
 if(design){
   const frame=$('#anima-panel iframe');
   if(!frame.hasAttribute('src'))frame.src=$('.anima-head a').href;
   return;
 }
 $('.answer b').textContent=h;$('.answer p').textContent=a;
}
cases.forEach(([label],i)=>{const b=document.createElement('button');b.className='pill';b.textContent=label;b.onclick=()=>select(i);$('.tabs').append(b)});
function openAnima(){
 select(cases.findIndex(([label])=>label==='设计'));
 $('#examples').scrollIntoView({behavior:'instant'});
}
if(location.hash==='#anima')openAnima();else select(0);
window.addEventListener('hashchange',()=>{if(location.hash==='#anima')openAnima()});
const messages={
 link:auto,
 setup:'请按 firefly Wiki 使用指南为我配置知识库：'+auto+' 。先检查系统、NIO 网络和个人 MCP 权限。macOS 请读取自动配置章节的 ks-firefly-wiki-setup.zip，检查包内说明后配置并安装 Reader。更改网络设置前先征得我同意，授权由我完成。若无法读取附件，请提示我上传压缩包。其他系统请先核实适配情况。完成后验证连接并报告结果。',
 check:'请用 firefly Wiki 查询我有权访问的使用指南，简述如何开始提问，并附上原文链接。'
};
let timer;
all('[data-copy]').forEach(b=>b.onclick=async()=>{
 if(b.closest('dialog'))b.closest('dialog').close();
 const key=b.dataset.copy, txt=key==='prompt'?($('.demo').classList.contains('design')?'':'请使用 firefly Wiki，')+$('#prompt').textContent:messages[key];
 try{await navigator.clipboard.writeText(txt)}
 catch{const t=$('textarea');t.value=txt;$('#fallback').showModal();t.select();if(!document.execCommand('copy'))return;$('#fallback').close()}
 const toast=$('#toast');toast.textContent=key==='link'?'已复制飞书安装指南链接':key==='setup'?'已复制安装指令，请粘贴到 Agent':'已复制，请粘贴到 Agent';toast.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>toast.classList.remove('show'),2600)
});
const web='https://ks-admin.nioint.com/workspaces/NKS/knowledge-service/klgeRetrievalDatabase/klgeDatabaseDetail/RETRIEVAL_LIBRARY:1878';
for(const [title,subtitle,url] of [['macOS 自动配置','含 Reader · 需 Python 3','downloads/ks-firefly-wiki-setup.zip'],['Reader Skill','适用于已配置的环境','downloads/ks-firefly-wiki-reader.zip'],['网页问答','Windows 用户可从这里开始',web],['安装指南','自动配置章节 · 需飞书权限',auto]]){
 const a=document.createElement('a');a.href=url;const zip=url.endsWith('.zip');
 if(zip)a.download=url.split('/').pop();else{a.target='_blank';a.rel='noopener'}
 a.innerHTML='<span>'+title+'<small>'+subtitle+'</small></span><svg><use href="#'+(zip?'down':'out')+'"/></svg>';$('#files').append(a)
}
$('.manual').onclick=()=>$('#manual').open=true;
$('#manual a').href=guide+'#N9ZId4wENoDOvYxqPFNcNPTanyd';
$('[data-dialog]').onclick=()=>$('#packs').showModal();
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
 if(current==='examples'&&!$('.demo').classList.contains('design')){
  const chat=$('.chat');chat.classList.remove('play');void chat.offsetWidth;chat.classList.add('play');
 }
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
 const fade=Math.max(0,Math.min(1,(progress-.37)/.4));
 intro.style.opacity=1-fade*fade*(3-2*fade);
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
function installPointerLight(){
 const desktop=matchMedia('(min-width: 1024px)');
 const light=document.createElement('div');
 light.className='pointer-light';
 light.setAttribute('aria-hidden','true');
 document.body.append(light);
 let x,y,goalX,goalY,frameId=0;
 function place(){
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

// A small illustrative graph. The topic list and the graph share one selection.
function setupKnowledgeMap(){
 const topics=[
  ['产品需求','p76-lifestyle-01',23,24,'什么时候应该提醒用户充电？','从需求文档找到触发条件，再对照评审纪要，了解阈值为何调整。'],
  ['交互设计','p75-apps-23',73,21,'充电提醒出现在哪里？','从设计稿查看提醒的位置与文案，再回到需求文档核对显示时机。'],
  ['工程验证','p79-vehicle-03',84,62,'怎样确认提醒按预期出现？','对照需求中的触发条件和测试用例，检查临界电量下的实测记录。'],
  ['项目计划','p76-lifestyle-08',48,78,'调整后的提醒计划在哪一版交付？','从评审纪要查到变更决定，再对照版本计划和发布记录，区分计划与实际交付。'],
  ['用户反馈','p75-apps-36',15,65,'用户为什么觉得提醒太频繁？','把反馈中的使用场景与触发规则对照，再查设计稿里有哪些关闭方式。']
 ];
 const map=$('.network'),lines=$('.connections'),list=$('.topics'),label=$('.insight strong'),explanation=$('.insight span');
 const edges=[[0,1],[0,4],[1,2],[2,3],[3,4]];
 const nodes=[];
 function edge(a,b,extra=''){
  const el=document.createElementNS('http://www.w3.org/2000/svg','line');
  for(const [key,value] of Object.entries({x1:a[0],y1:a[1],x2:b[0],y2:b[1]}))el.setAttribute(key,value+'%');
  if(extra)el.classList.add(extra);
  lines.append(el);
  return el;
 }
 topics.forEach(([name,file,x,y],i)=>{
  const item=document.createElement('button');
  item.dataset.topic=i;
  item.innerHTML='<img alt="" src="assets/icons/'+file+'.svg"><span>'+name+'</span>';
  list.append(item);
  const node=item.cloneNode(true);
  node.className='topic-node';
  node.style.left=x+'%';node.style.top=y+'%';
  map.append(node);
  const spoke=edge([50,46],[x,y]);
  nodes.push({node,item,spoke});
  // Satellite dots suggest source notes without exposing actual file names.
  for(let j=0;j<5;j++){
   const angle=Math.atan2(y-46,(x-50)*2)+(j-2)*.74;
   const reach=[8,10,8,10,8][j];
   const end=[x+Math.cos(angle)*reach,y+Math.sin(angle)*reach*1.68];
   if(end[1]>y+5 && Math.abs(end[0]-x)<6)continue;
   const leaf=document.createElement('i');
   leaf.style.left=end[0]+'%';leaf.style.top=end[1]+'%';
   leaf.className='leaf leaf-'+j;leaf.setAttribute('aria-hidden','true');
   map.append(leaf);
   edge([x,y],end,'branch');
  }
 });
 const links=edges.map(([i,j])=>edge(topics[i].slice(2,4),topics[j].slice(2,4),'relation'));
 function choose(key){
  const current=key==='all'?-1:Number(key);
  const allShown=current===-1;
  const related=new Set();
  links.forEach((line,i)=>{
   const on=edges[i].includes(current);
   if(on)edges[i].forEach(n=>related.add(n));
   line.classList.toggle('lit',on);
  });
  nodes.forEach(({node,spoke},i)=>{
   node.classList.toggle('muted',!allShown&&!related.has(i));
   spoke.classList.toggle('lit',i===current);
  });
  all('.vault [data-topic]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.topic===key)));
  label.textContent=allShown?'一条充电提醒，关联哪些资料？':topics[current][4];
  explanation.textContent=allShown?'点击分类，查看这项需求从用户反馈到工程验证的相关资料。':topics[current][5];
 }
 $('.vault').addEventListener('click',e=>{
  const button=e.target.closest('[data-topic]');
  if(button)choose(button.getAttribute('aria-pressed')==='true'?'all':button.dataset.topic);
 });
 $('.vault').addEventListener('keydown',e=>{if(e.key==='Escape')choose('all')});
 choose('all');
}
setupKnowledgeMap();
