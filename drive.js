// All coordinates follow the live example controls, including their wrapped mobile layout.
(()=>{
 const run=document.querySelector('#drive'),screen=run.querySelector('canvas');
 const examples=document.querySelector('#examples'),tag=examples.querySelector('h2');
 const strip=examples.querySelector('.tabs'),context=screen.getContext('2d');
 const light=document.querySelector('.pointer-light');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 if(!context||typeof fireflyPoints==='undefined')return;
 const clamp=v=>Math.min(1,Math.max(0,v));
 function ease(t,a,b){const f=clamp((t-a)/(b-a));return f*f*(3-2*f)}
 const mix=(a,b,t)=>a+(b-a)*t;
 const curve=(a,b,c,d,t)=>mix(mix(mix(a,b,t),mix(b,c,t),t),mix(mix(b,c,t),mix(c,d,t),t),t);
 const lite=navigator.hardwareConcurrency<=4||navigator.deviceMemory<=4||navigator.connection?.saveData;
 // Preserve the approach and turn. Only the drive across the tabs gets extra scroll.
 const passStart=.708,passEnd=.956;
 let lead,passLength,baseDistance;
 function driveProgress(distance){
  if(distance<=lead)return clamp(distance/baseDistance);
  if(distance<lead+passLength)return mix(passStart,passEnd,(distance-lead)/passLength);
  return clamp(passEnd+(distance-lead-passLength)/baseDistance)
 }
 // Ease into a steady cruise and brake gently, avoiding a mid-strip speed spike.
 function cruise(t){
  const f=clamp((t-passStart)/(passEnd-passStart)),r=.18;
  if(f<r)return f*f/(2*r*(1-r));
  if(f>1-r)return 1-(1-f)*(1-f)/(2*r*(1-r));
  return (f-r/2)/(1-r)
 }
 let live=false,raf=0,progress=0,target=0,last=0;
 let w,h,ratio,bar,tabY,tabOffset,tabWidth,nodes=[],edges=[];
 // The entire turn is independently seekable, including during reverse scroll.
 const sheet=lite?'turn':'turn-hd';
 const tile=lite?230:368,tileHeight=lite?100:160,rowsize=lite?15:10;
 const ready=new Map(),loading=new Set();
 function load(name){
  if(ready.has(name)||loading.has(name))return;
  loading.add(name);
  const img=new Image();
  img.decoding='async';
  const timeout=setTimeout(()=>{img.onload=img.onerror=null;img.removeAttribute('src');loading.delete(name)},12000);
  img.onload=img.onerror=async e=>{
   clearTimeout(timeout);
   try{
    if(e.type!=='load'||!img.naturalWidth)return;
    // Resolve image decoding ahead of the first draw, outside the scroll loop.
    let source=img;
    if(window.createImageBitmap){
     try{source=await createImageBitmap(img)}catch{ /* draw the loaded image directly */ }
    }
    ready.set(name,source);
    if(live)schedule()
   }finally{loading.delete(name)}
  };
  img.src='assets/drive/'+name+'.webp'
 }
 function prepare(){
  load(sheet);
  load('000');
  load('149')
 }
 if(!reduced.matches&&!navigator.connection?.saveData)prepare();
 if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{
   if(entries[0].isIntersecting&&!reduced.matches)prepare()
  },{rootMargin:'140% 0px'});
  observer.observe(run)
 }
 function captureGraph(){
  const graph=document.querySelector('.network');
  const scale=Math.min(graph.clientWidth,graph.clientHeight);
  nodes=[];
  for(const el of graph.querySelectorAll('[data-vertex]')){
   nodes[el.dataset.vertex]=[(parseFloat(el.style.left)-graph.clientWidth/2)/scale,(parseFloat(el.style.top)-graph.clientHeight/2)/scale]
  }
  edges=Array.from(graph.querySelectorAll('line'),el=>[+el.dataset.a,+el.dataset.b])
 }
 function measure(){
  if(run.hidden)return;
  run.classList.toggle('enabled',!reduced.matches);
  w=innerWidth;h=innerHeight;ratio=Math.min(lite?1:2,devicePixelRatio||1,Math.sqrt((lite?1500000:3200000)/(w*h)));
  bar=document.querySelector('header').offsetHeight;

  tabOffset=parseFloat(getComputedStyle(examples).paddingTop)+tag.offsetHeight+parseFloat(getComputedStyle(tag).marginBottom)+strip.offsetHeight/2;
  tabY=bar+tabOffset;
  tabWidth=strip.offsetWidth;
  baseDistance=parseFloat(getComputedStyle(run).height)+h*.58-bar;
  lead=baseDistance*passStart;
  const original=baseDistance*(passEnd-passStart);
  passLength=Math.max(original,tabWidth*1.6);
  run.style.setProperty('--cruise-space',passLength-original+'px');
  captureGraph();
  if(live)sizeCanvas();
  scrollDrive(true)
 }
 function sizeCanvas(){
  screen.width=Math.round(w*ratio);screen.height=Math.round(h*ratio);
  context.setTransform(ratio,0,0,ratio,0,0)
 }
 function schedule(){if(!raf)raf=requestAnimationFrame(tick)}
 function scrollDrive(instant=false){
  if(run.hidden)return;
  const rect=run.getBoundingClientRect();
  target=reduced.matches?1:driveProgress(h*.58-rect.top);
  const nearby=!reduced.matches&&rect.top<h*1.1&&rect.bottom>0;
  if(!nearby&&!live&&target===progress&&!instant)return;
  if(nearby!==live){
   live=nearby;
   if(live){sizeCanvas();captureGraph();prepare()}
   else{screen.width=screen.height=1}
  }
  const changed=progress!==target;
  if(instant||!nearby||Math.abs(target-progress)>.28)progress=target;
  if(changed||instant||live||run.classList.contains('playing'))schedule()
 }
 function dot(x,y,r,color,opacity=1){
  if(r<=0||opacity<=0)return;
  context.globalAlpha=opacity;context.fillStyle=color;context.beginPath();
  context.arc(x,y,r,0,Math.PI*2);context.fill()
 }
 const lime='#eaff68',colors=['#9189ed','#84d7bd','#d0e650','#aaa5ee'];
 function gather(t,cx,cy,width){
  const expand=ease(t,.015,.155),collapse=ease(t,.125,.335);
  const r=Math.min(w*.81,(h-bar)*(w<780?.43:.53),412)*(.24+.76*expand);
  if(t>=.4)return;
  const positions=nodes.map(([x,y])=>[cx+x*r,cy+y*r]);
  const alpha=expand*(1-ease(t,.135,.23));
  if(alpha>0){
   context.globalAlpha=.22*alpha;context.strokeStyle='#9189dd';context.lineWidth=.72;
   context.beginPath();
   for(const [a,b] of edges){context.moveTo(...positions[a]);context.lineTo(...positions[b])}
   context.stroke();
   positions.forEach(([x,y],i)=>dot(x,y,i<12?5:2.4,colors[i%4],alpha))
  }
  if(!collapse)return;
  const fade=1-ease(t,.33,.405);
  for(let i=0;i<fireflyPoints.length;i+=lite?6:3){
   const [x,y]=positions[(i*37)%positions.length],tone=fireflyPoints[i+2];
   const k=ease(t,.112+(i%31)*.0015,.275+(i%23)*.001);
   const tx=cx+(fireflyPoints[i]-115)*width/230,ty=cy+(fireflyPoints[i+1]-50)*width/230;
   const arc=Math.sin(k*Math.PI)*r*.12;
   const color=k<.6?colors[i%4]:['#393d79','#968fe2','#cedf48'][tone];
   dot(mix(x,tx,k)+arc*Math.sin(i),mix(y,ty,k)+arc*Math.cos(i),mix(1.15,Math.max(.85,width/385),k),color,fade*clamp(k*6)*.86)
  }
 }
 // Echo the hero wave along the edges of the question field.
 function questionWave(t){
  const alpha=ease(t,.065,.214)*(1-ease(t,.59,.76));
  if(!alpha)return;
  const span=h-bar,step=lite?24:w<780?12:16;
  context.save();
  for(let j=0;j<16;j+=lite?2:1){
   const v=j/15;
   context.beginPath();
   const radius=(w<780?1:1.4)*(.7+.3*Math.sin(v*Math.PI));
   for(let x=-step+(j*.38%1)*step;x<w+step;x+=step){
    const u=x/w;
    const y=bar+span*(.55+.21*Math.cos(6.28*u+v*1.55-4*t)+.26*(v-.5)+.075*Math.sin(10*u+3*t));
    context.moveTo(x+radius,y);
    context.arc(x,y,radius,0,Math.PI*2)
   }
   context.globalAlpha=alpha*(.28+.36*Math.sin(v*Math.PI));
   context.fillStyle=j===3||j===4?'#c8e345':j<7?'#96d9c5':'#aba5ed';
   context.fill()
  }
  context.restore()
 }

 const palette=Object.fromEntries(['--lime','--lav','--paper','--ink'].map(k=>[k,getComputedStyle(document.documentElement).getPropertyValue(k).trim()]));
 const prompts=[
  '这周哪些项目节点有调整？',
  '这次变更影响哪些车型？',
  '为什么用挪威语唤不醒 Lumo？',
  '能按设计规范做个交互原型吗？',
  '本月哪些用户反馈值得跟进？',
  '哪些验证项要重测？',
  '上次评审定了什么？',
  '这项功能哪一版上线？',
  '海外版有哪些差异？',
  '能帮我整理一份用户 FAQ 吗？'
 ];
 function questions(t){
  const space=h-bar,compact=w<780;
  const size=Math.min(compact?15:19,Math.max(14,w*.016),Math.max(11,space*.043));
  const height=size*2.85;
  if(t<.065||t>.811)return;
  const fills=['--lav','--paper','--paper','--lav','--lime','--lime','--lav','--paper','--lav','--paper'];
  questionWave(t);
  const layout=compact?[
   [-1,.09,.08,.294],[1,.714,.125,.37],[-1,.837,.17,.425],
   [1,.208,.337,.55],[-1,.09,.566,.75],
   [-1,.09,.36,.50],[1,.714,.437,.537],[1,.208,.19,.27],
   [-1,.837,.492,.59],[1,.208,.616,.707]
  ]:[
   [-1,.14,.087,.49],[1,.18,.125,.535],[-1,.705,.167,.474],
   [1,.68,.205,.593],[-1,.14,.56,.745],
   [-1,.413,.26,.471],[1,.428,.292,.542],[1,.865,.335,.567],
   [-1,.87,.38,.534],[1,.18,.604,.719]
  ];
  context.save();
  context.font='500 '+size+'px FY,"PingFang SC",sans-serif';
  context.textAlign='center';context.textBaseline='middle';
  layout.forEach(([side,row,start,end],i)=>{
   const enter=ease(t,start,start+.072),leave=ease(t,end,end+.066);
   if(!enter||leave===1)return;
   const fontSize=compact?Math.min(size,Math.max(11,space*.032)):i===5||i===6?Math.min(size,w*.015):size;
   context.font='500 '+fontSize+'px FY,"PingFang SC",sans-serif';
   const text=prompts[i],width=context.measureText(text).width+size*2.25;
   const inset=compact?w*.055:Math.max(w*.057,(w-1190)/2)+[.04,.015,0,.05,.067,-.014,-.012,.145,.124,.07][i]*Math.min(w,1190);
   const x=side<0?inset:w-inset;
   const y=bar+space*row-18*leave;
   context.save();
   context.translate(x+side*32*(1-enter),y);
   const scale=.9+.1*enter-.045*leave;
   context.scale(scale,scale);
   context.globalAlpha=enter*(1-leave);
   const r=Math.min(height/2,fontSize*1.425),left=side<0?0:-width;
   context.fillStyle=palette[fills[i]];
   context.beginPath();
   context.roundRect(left,-r,width,height,[r,r,side<0?r:5,side<0?5:r]);
   context.fill();
   context.fillStyle=palette['--ink'];
   context.fillText(text,left+width/2,size*.025);
   context.restore()
  });
  context.restore()
 }
 const applied=new Map();
 function setExample(key,value){
  if(applied.get(key)===value)return;
  applied.set(key,value);
  examples.style.setProperty(key,value)
 }
 function paint(t){
  const cx=w/2,cy=bar+(h-bar)*.425;
  const big=Math.min(w*1.34,(h-bar)*(w<780?.83:1.02),920);
  const small=Math.min(w*.245,(h-bar)*.24,185);
  const turn=ease(t,.495,.735);
  const lane=mix(bar+(h-bar)*.65,tabY,ease(t,.675,.897));
  const width=mix(big*(.26+.74*ease(t,.208,.472)),small,ease(t,.48,.708));
  const left=Math.max(small*.53,cx-tabWidth/2-small*.92);
  const u=clamp(turn*2),v=clamp(turn*2-1);
  const bend=Math.max(small*.47,left-small*.48);
  let x=turn<.5?curve(cx,cx-(cx-bend)*.52,bend,bend,u):curve(bend,bend,bend,left,v);
  let y=turn<.5?curve(cy,cy,cy,mix(cy,lane,.48),u):curve(mix(cy,lane,.48),lane,lane,lane,v);
  // Round the left turn inside the viewport even while the car is still broadside.
  const margin=width*.45+6;
  x=(x+margin+Math.hypot(x-margin,16))/2;
  const pass=cruise(t);
  const exit=cx+tabWidth/2+small*.65;
  x=mix(x,exit,pass);
  const rear=x-width*.35;
  const exposed=t<.71?0:clamp((rear-(cx-tabWidth/2))/tabWidth);
  const runTop=t<.34?run.getBoundingClientRect().top:0;
  const lift=t<=.53?0:Math.min(0,lane-examples.getBoundingClientRect().top-tabOffset);
  setExample('--lift',lift*ease(t,.53,.635)+'px');
  setExample('--content-lift',lift*ease(t,.62,.782)+'px');
  setExample('--label',ease(t,.645,.744));
  setExample('--cover',(1-exposed)*100+'%');
  if(strip.inert!==(exposed<1))strip.inert=exposed<1;
  const playing=live&&t>0&&t<1;
  run.classList.toggle('playing',playing);
  document.body.classList.toggle('driving',playing);
  if(!playing)return;
  context.clearRect(0,0,w,h);
  const follow=light.classList.contains('visible')&&matchMedia('(min-width:1024px)').matches;
  const px=follow?lightPosition.x:w*.73,py=follow?lightPosition.y:h*.65;
  const centerY=Math.max(cy,runTop+Math.min(160,h*.17));
  y+=centerY-cy;
  questions(t);
  if(t<.4&&nodes.length)gather(t,cx,centerY,width);
  const cell=Math.round(149*turn);
  const still=cell===0?ready.get('000'):cell===149?ready.get('149'):null;
  const image=still||ready.get(sheet);
  const opacity=ease(t,.334,.403)*(1-ease(t,.928,.96));
  if(image&&opacity>0){
   const height=width/2.3;
   context.globalAlpha=opacity;
   context.save();context.translate(x,y+height*.394);
   context.scale(width*(.26+.22*turn),height*.056);
   const shade=context.createRadialGradient(0,0,0,0,0,1);
   shade.addColorStop(0,'#16183938');shade.addColorStop(1,'#16183900');
   context.fillStyle=shade;context.fillRect(-1,-1,2,2);context.restore();
   if(still)context.drawImage(image,x-width/2,y-height/2,width,height);
   else context.drawImage(image,cell%rowsize*tile,Math.floor(cell/rowsize)*tileHeight,tile,tileHeight,x-width/2,y-height/2,width,height)
  }else if(opacity>0){
   // Keep the handoff moving even when all WebP requests fail.
   dot(x,y,Math.min(24,width*.06),lime,opacity)
  }
  if(t<.34){
   const k=ease(t,0,.14);
   dot(mix(px,cx,k),mix(py,centerY,k),10*(1-ease(t,.18,.32)),lime,follow?1:ease(t,0,.05))
  }else if(t>.915){
   const back=ease(t,.947,1);
   dot(mix(Math.min(x,w-16),px,back),mix(y,py,back),10*ease(t,.915,.955),lime,follow?1:1-back)
  }
  context.globalAlpha=1
 }
 function tick(time){
  raf=0;
  const dt=Math.min(100,time-last);last=time;
  progress+=(target-progress)*(1-Math.exp(-dt/65));
  if(Math.abs(progress-target)<.00035)progress=target;
  try{paint(progress)}catch(error){
   // A failed canvas must never hide or disable the example controls.
   console.warn('Drive animation disabled',error);
   run.hidden=true;
   run.classList.remove('enabled','playing');
   document.body.classList.remove('driving');
   strip.inert=false;
   live=false;
   return
  }
  if(progress!==target)schedule()
 }
 addEventListener('mousemove',()=>{
  if(live&&(progress<.14||progress>.947))schedule()
 });
 addEventListener('scroll',()=>scrollDrive(),{passive:true});
 addEventListener('resize',measure);
 reduced.addEventListener('change',measure);
 document.fonts.ready.then(measure);
 measure()
})();
