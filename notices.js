(()=>{
 const wrap=document.querySelector('#noticeWrap'),bell=document.querySelector('#noticeBell'),panel=document.querySelector('#noticePanel');
 if(!wrap||new URLSearchParams(location.search).has("admin"))return;
 const make=(tag,cls='',text='')=>Object.assign(document.createElement(tag),{className:cls,textContent:text});
 const params=new URLSearchParams(location.search);
 const id=params.get('announcement'),listPage=params.has('announcements');
 /*CLOUD_NOTICES_START*/const fallbackNotices=[{"id": "9c850a5c-76d4-41b7-9a6d-5a5ceb4917ad", "title": "test", "body": "test", "media": [], "date": "2026-12-31T00:00:00.000Z", "rich": "test"}];/*CLOUD_NOTICES_END*/
 let notices=[...fallbackNotices],open=false,timer,loaded=fallbackNotices.length>0;
 const signature=x=>{let h=2166136261;for(const c of JSON.stringify([x.title,x.body,x.rich,x.media]))h=Math.imul(h^c.charCodeAt(0),16777619);return x.id+':'+(h>>>0).toString(36)};
 const read=()=>{try{return JSON.parse(localStorage.getItem('fy-notices-read')||'[]')}catch{return []}};
 const mark=x=>{try{localStorage.setItem('fy-notices-read',JSON.stringify([...new Set([...read(),signature(x)])]))}catch{}};
 const unread=x=>!read().includes(signature(x));
 const date=x=>{const d=new Date(x.date);return Number.isNaN(d.getTime())?'':new Intl.DateTimeFormat('zh-CN',{year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZone:'Asia/Shanghai'}).format(d)};
 const link=x=>'?announcement='+encodeURIComponent(x.id);
 function render(){
  bell.querySelector('i').hidden=!notices.some(unread);
  bell.setAttribute('aria-label',notices.some(unread)?'更新公告，有未读消息':'更新公告');
  panel.replaceChildren(make('h2','','更新公告'));
  if(!notices.length)panel.append(make('p','notice-empty',loaded?'暂无更新公告':'暂时无法加载公告'));
  for(const x of notices.slice(0,4)){
   const a=make('a','notice-item');a.href=link(x);
   const title=make('strong','',x.title);
   if(unread(x))title.append(make('i','notice-unread'));
   a.append(title,make('small','',date(x)),make('p','',(x.body||'').replace(/\s+/g,' ').slice(0,90)));
   panel.append(a)
  }
  const footer=make('div','notice-footer');
  const all=make('a','notice-all','查看全部公告 →');all.href='?announcements';footer.append(all);
  if(notices.some(unread)){
   const seen=make('button','notice-seen','全部标为已读');seen.type='button';
   seen.onclick=()=>{notices.forEach(mark);render()};footer.append(seen)
  }
  panel.append(footer)
 }
 function toggle(value){clearTimeout(timer);open=value;panel.hidden=!value;bell.setAttribute('aria-expanded',String(value));if(value)render()}
 const fine=matchMedia('(hover:hover) and (pointer:fine)');
 wrap.addEventListener('pointerenter',()=>{if(fine.matches)toggle(true)});
 wrap.addEventListener('pointerleave',()=>{if(fine.matches)timer=setTimeout(()=>{if(!wrap.contains(document.activeElement))toggle(false);else if(document.activeElement===bell)toggle(false)},180)});
 bell.onclick=()=>toggle(fine.matches?true:!open);
 wrap.addEventListener('focusout',e=>{if(!wrap.contains(e.relatedTarget))toggle(false)});
 document.addEventListener('pointerdown',e=>{if(!wrap.contains(e.target))toggle(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&open){toggle(false);bell.focus()}});
 window.addEventListener('storage',render);
 let page;
 if(id||listPage){
  document.body.classList.add('subpage');
  page=make('div','reading notice-reading');document.body.append(page)
 }
 function renderPage(){
  if(!page)return;
  page.replaceChildren();
  const back=make('a','back',listPage?'←  firefly Wiki':'←  更新公告');back.href=listPage?'?view=home':'?announcements';page.append(back);
  if(listPage){
   page.append(make('h1','','更新公告'));
   if(!notices.length)page.append(make('p','','暂无更新公告'));
   for(const x of notices){const a=make('a','notice-item');a.href=link(x);a.append(make('strong','',x.title),make('small','',date(x)));page.append(a)}
   return
  }
  const x=notices.find(n=>n.id===id);
  if(!x){page.append(make('h1','','公告暂不可用'));return}
  mark(x);render();document.title=x.title+' · firefly Wiki';
  page.append(make('small','',date(x)),make('h1','',x.title));
  wikiEditor.detailContent(page,x);
  const next=notices[(notices.indexOf(x)+1)%notices.length];
  if(next!==x){const a=make('a','following','下一条公告　'+next.title+' →');a.href=link(next);page.append(a)}
 }
 faqCloud.load().then(d=>{notices=d.notices||[];loaded=true;render();renderPage()}).catch(()=>{render();renderPage()});
})();
