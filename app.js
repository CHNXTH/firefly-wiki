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
 const desktop=[[15,30],[35,17],[53,17],[72,21],[89,40],[83,77],[59,78],[68,49],[36,79],[13,72],[31,48],[49,48]];
 const narrow=[[18,20],[49,64],[50,13],[83,15],[84,39],[82,65],[16,87],[51,87],[84,87],[16,63],[17,39],[50,39]];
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
   dot.title=title;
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
 for(const [a,b] of edges){
  const el=document.createElementNS('http://www.w3.org/2000/svg','line');
  el.classList.add(a>hub?'cross':a===hub?'relation':'twig');
  if(a>hub)lines.prepend(el);else lines.append(el);
  links.push({a:nodes[a],b:nodes[b],el})
 }
 let width,height,zoom=1,panX=0,panY=0,raf=0,held=null,gesture=null;
 const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
 const pointers=new Map();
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
  reset.textContent=Math.round(zoom*100)+'%';
  minus.disabled=zoom<=.6;plus.disabled=zoom>=2.5
 }
 function changeZoom(factor,x=width/2,y=height/2){
  const next=clamp(zoom*factor,.6,2.5);
  panX=x-(x-panX)*next/zoom;panY=y-(y-panY)*next/zoom;
  zoom=next;view()
 }
 // Show short, distinct links in the overview. Reveal finer links on selection.
 function pruneCrossings(){
  const ranked=links.filter(l=>l.a.parent!=null).sort((a,b)=>a.length-b.length);
  const degree=Array(hub).fill(0),pairs=new Set();
  for(const {a,b,el} of ranked){
   const i=a.parent,j=b.parent,key=i+'-'+j;
   const show=pairs.size<15&&!pairs.has(key)&&degree[i]<3&&degree[j]<3;
   el.classList.toggle('overview',show);
   if(show){pairs.add(key);degree[i]++;degree[j]++}
  }
 }
 function layout(){
  width=map.clientWidth;height=map.clientHeight;
  const arrangement=width<535?narrow:desktop;
  nodes.forEach((n,i)=>{
   if(i<=hub){
    n.x=width*arrangement[i][0]/100;n.y=height*arrangement[i][1]/100;
   }else{
    const base=nodes[n.parent],small=width<535;
    const angle=-.52+(n.j+.5)*(Math.PI+1.04)/n.count;
    const reach=.64+.36*((n.j*7+n.parent*3)%11)/10;
    n.x=base.x+Math.cos(angle)*reach*Math.min(width*(small?.16:.106),95);
    n.y=base.y-Math.sin(angle)*reach*height*(small?.117:.146);
   }
   n.fixed=false;n.homeX=n.x;n.homeY=n.y;
   n.vx=n.vy=0;
  });
  for(const l of links)l.length=Math.hypot(l.a.x-l.b.x,l.a.y-l.b.y);
  pruneCrossings();zoom=1;panX=panY=0;view();paint()
 }
 function choose(key,leaf){
  const current=key==='all'?null:nodes[Number(key)];
  const related=new Set();
  const focus=leaf?.classList.contains('module-dot')?nodes[leaf.dataset.vertex]:null;
  const visible=new Set(),destinations=new Set();
  if(current&&!focus){
   for(const l of links.filter(l=>l.a.parent!=null).sort((a,b)=>a.length-b.length)){
    const {a,b}=l;
    if(nodes[a.parent]!==current&&nodes[b.parent]!==current)continue;
    const other=nodes[a.parent]===current?b.parent:a.parent;
    if(destinations.has(other))continue;
    visible.add(l.el);destinations.add(other);
    if(visible.size===5)break;
   }
  }
  for(const {a,b,el} of links){
   const cross=a.parent!=null;
   const matches=n=>focus?n===focus:current&&nodes[n.parent]===current;
   const on=cross?(focus?matches(a)||matches(b):visible.has(el)):focus?b===focus||b===current:current===a||current===b;
   if(cross&&on){
    const other=matches(a)?b:a;
    related.add(nodes[other.parent]);
   }
   if(on){related.add(a);related.add(b)}
   el.classList.toggle('lit',on)
  }
  for(const n of nodes)n.el.classList.toggle('muted',!!current&&!related.has(n)&&n!==nodes[hub]);
  all('.vault [data-topic]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.topic===key)));
  const module=leaf?.classList.contains('module-dot')?leaf:null;
  for(const n of nodes.slice(hub+1))n.el.setAttribute('aria-pressed',String(n.el===module));
 }
 // Apply spring forces along the graph, with repulsion to keep labels apart.
 function step(){
  raf=0;
  for(const {a,b,length} of links){
   const dx=b.x-a.x,dy=b.y-a.y;
   const k=(a.parent!=null ? .009 : .042)*(1-length/Math.max(1,Math.hypot(dx,dy)));
   a.vx+=dx*k;a.vy+=dy*k;b.vx-=dx*k;b.vy-=dy*k
  }
  for(let i=0;i<nodes.length;i++)for(let j=i+1;j<nodes.length;j++){
   const b=nodes[j];
   const a=nodes[i],dx=b.x-a.x,dy=b.y-a.y;
   const d=Math.max(1,Math.hypot(dx,dy)),min=i>hub?15:j>hub?31:width<535?62:92;
   if(d<min){
    const k=.19*(min-d)/d;
    a.vx-=dx*k;a.vy-=dy*k;b.vx+=dx*k;b.vy+=dy*k
   }
  }
  let speed=0;
  for(const n of nodes){
   if(n===held||n.fixed){n.vx=n.vy=0;continue}
   n.vx=(n.vx+(n.homeX-n.x)*.023)*.78;n.vy=(n.vy+(n.homeY-n.y)*.023)*.78;
   const pad=n.parent==null?37:9;
   const x=clamp(n.x+n.vx,pad,width-pad),y=clamp(n.y+n.vy,pad,height-pad);
   speed=Math.max(speed,Math.abs(x-n.x),Math.abs(y-n.y));n.x=x;n.y=y
  }
  paint();
  if(speed>.025||held)raf=requestAnimationFrame(step)
 }
 function wake(){if(!raf)raf=requestAnimationFrame(step)}
 function release(){
  if(held){
   if(gesture?.moved){
    const dx=held.x-held.homeX,dy=held.y-held.homeY;
    held.fixed=true;held.homeX=held.x;held.homeY=held.y;
    for(const n of nodes)if(!n.fixed&&n.parent===nodes.indexOf(held)){
     n.homeX=clamp(n.homeX+dx,9,width-9);n.homeY=clamp(n.homeY+dy,9,height-9)
    }
   }
   held.el.classList.remove('held');held=null;wake()}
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
  const pos=locationOf(e),target=e.target.closest('[data-vertex]');
  pointers.set(e.pointerId,pos);map.setPointerCapture(e.pointerId);
  if(!target)map.focus({preventScroll:true});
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
  gesture.moved=true;
  if(held){
   const pad=held.parent==null?37:9;
   held.x=clamp(gesture.x+dx/zoom,pad,width-pad);
   held.y=clamp(gesture.y+dy/zoom,pad,height-pad);wake()
  }else{panX=gesture.px+dx;panY=gesture.py+dy;view()}
 });
 function finish(e){
  if(!pointers.delete(e.pointerId))return;
  if(!gesture.moved&&gesture.target&&e.type==='pointerup')activate(gesture.target);
  release();
  gesture=pointers.size?{start:[...pointers.values()][0],px:panX,py:panY,moved:true}:null
 }
 for(const type of ['pointerup','pointercancel','lostpointercapture'])map.addEventListener(type,finish);
 map.addEventListener('wheel',e=>{
  const factor=Math.exp(-clamp(e.deltaY*(e.deltaMode?16:1),-120,120)*.002);
  if(!e.ctrlKey&&!e.metaKey&&!map.matches(':focus-within'))return;
  e.preventDefault();const p=locationOf(e);changeZoom(factor,p.x,p.y)
 },{passive:false});
 function directory(open){toggle.setAttribute('aria-expanded',open);toggle.textContent=open?'收起':'知识目录'}
 toggle.onclick=()=>directory(toggle.getAttribute('aria-expanded')!=='true');
 function activate(b){
  choose(b.getAttribute('aria-pressed')==='true'?'all':b.dataset.topic,b);
  if(b.closest('.topics')){directory(false);zoom=1;panX=panY=0;view()}
 }
 $('.vault').addEventListener('click',e=>{
  const b=e.target.closest('[data-topic]');
  if(b&&(!map.contains(b)||e.detail===0))activate(b)
 });
 $('.vault').addEventListener('keydown',e=>{
  if(e.key==='Escape'){directory(false);choose('all')}
 });
 minus.onclick=()=>changeZoom(1/1.2);plus.onclick=()=>changeZoom(1.2);
 reset.onclick=()=>{layout();choose('all')};
 map.tabIndex=0;map.title='拖动节点或画布，点击后滚轮缩放，双指捏合缩放';
 layout();choose('all');new ResizeObserver(()=>{if(width!==map.clientWidth||height!==map.clientHeight)layout()}).observe(map)
}
setupKnowledgeMap();
