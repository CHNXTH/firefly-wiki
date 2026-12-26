const $=q=>document.querySelector(q), all=q=>document.querySelectorAll(q);
const cases=[
['项目管理','对比最近两次项目周会，哪些里程碑有调整？请附会议纪要。','里程碑变更清单','按节点对比原计划与最新日期，附上两次会议的决议。未确认的日期单独标注。'],
['整车工程','这次工程变更影响哪些车型？请列出需要复核的验证项。','变更影响分析','按车型整理变更范围、关联零件和验证项，逐项链接到变更单与试验记录。'],
['产品体验','切换语言后无法唤醒语音助手，应该先查什么？','语言与唤醒能力','先确认车辆版本、交互语言与地区配置，再核对该版本的语音能力表。区分语音播报与唤醒支持。'],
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
 setup:'请检查当前系统和 Agent 是否符合我提供的 firefly Wiki 配置包要求。先阅读安装说明并告知我所需权限，再按说明安装 Reader。登录授权由我本人完成。若缺少配置包，请先提示我提供。安装后请验证连接。',
 check:'请用 firefly Wiki 查询我有权访问的使用指南，简述如何开始提问，并附上原文链接。'
};
let timer;
all('[data-copy]').forEach(b=>b.onclick=async()=>{
 if(b.closest('dialog'))b.closest('dialog').close();
 const key=b.dataset.copy, txt=key==='prompt'?($('.demo').classList.contains('design')?'':'请使用 firefly Wiki，')+$('#prompt').textContent:messages[key];
 try{await navigator.clipboard.writeText(txt)}
 catch{const t=$('textarea');t.value=txt;$('#fallback').showModal();t.select();if(!document.execCommand('copy'))return;$('#fallback').close()}
 const toast=$('#toast');toast.textContent=key==='setup'?'已复制安装指令，请粘贴到 Agent':'已复制，请粘贴到 Agent';toast.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>toast.classList.remove('show'),2600)
});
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
// Small white pictograms for the public demo.
const paths=[
 'M3 4h7v15H3z M14 4h7v15h-7z',
 'M6 3v18l15-9z',
 'M12 1l3 8 8 3-8 3-3 8-3-8-8-3 8-3z',
 'M3 5h18v12H9l-6 5z',
 'M2 10l20-8-8 20-3-9z',
 'M8 15V4l13-3v15a4 4 0 1 1-3-4V7l-7 2v10a4 4 0 1 1-3-4',
 'M4 9l8-7 8 7v12h-6v-8h-4v8H4z',
 'M3 5h18v4H3zM3 12h14v3H3zM3 18h10v3H3z',
 'M13 1L3 14h7l-1 9 12-14h-8z'
];
const masks=new Map(),strands=new Map();
for(const path of paths){
 const mask=document.createElement('canvas');mask.width=mask.height=48;
 const g=mask.getContext('2d');g.scale(2,2);g.fillStyle='white';g.fill(new Path2D(path));masks.set(path,mask)
}
for(const j of [3,15,27])strands.set(j,paths.map((_,i)=>paths[(i+j/3)%paths.length]));
function wave(u,z,t){
 let a=u*6.65-z*3.7+t*.33,b=u*9.4+z*4.3-t*.45;
 let v=.776+.38*z-.166*cos(a)-.08*cos(b)-.052*sin(14*u+z*2+t*.36);
 v-=.15*Math.pow(Math.abs(u-.5)*2,3)*(1-z);
 const center=Math.max(0,1-Math.pow((u-.5)*(w<820?2.1:3.25),4));
 const floor=.37+center*(.37+.05*sin(a)+.21*z);
 return (v+floor+Math.hypot(v-floor,.065))/2;
}
const colors=[[115,115,210],[151,150,249],[190,188,253],[172,196,252],[210,235,148],[219,244,76],[187,219,63]];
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
 const radius=Math.min(2.05,scale*(1.12+.75*z*z)*(1+.09*sin(u*7+t)));
 ctx.globalAlpha=Math.min(1,.34+z*1.65)*(.89+.11*sin(i*72+j*91));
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

 const width=r*1.16,height=width;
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
