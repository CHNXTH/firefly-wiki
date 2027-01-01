(()=>{
 const local=location.hostname==='127.0.0.1';
 const node=(tag,text='',cls='')=>Object.assign(document.createElement(tag),{textContent:text,className:cls});
 const btn=(name,run)=>Object.assign(node('button',name),{type:'button',onclick:run});
 const secure=url=>{try{return /^https:\/\//i.test(url)&&new URL(url).protocol==='https:'}catch{return false}};
 const imageUrl=url=>faqCloud.has(url)||secure(url)||local&&/^media\/[a-f0-9-]{36}\.(png|jpg|gif|webp)$/.test(url);
 function picture(url){
  return Object.assign(node('img'),{src:url,alt:'正文插图'})
 }
 function anchor(url,label){
  const a=node('a',label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a
 }
 function movie(url){
  const box=node('div','','movie');box.contentEditable='false';box.dataset.video=url;
  if(/\.(mp4|webm|mov)([?#]|$)/i.test(url))box.append(Object.assign(node('video'),{src:url,controls:true,preload:'metadata',playsInline:true}));
  box.append(anchor(url,'▶  打开视频 ↗'));return box
 }
 // Rebuild a known subset of formatting without trusting clipboard HTML or stored attributes.
 function read(markup,textOnly=false){
  const source=document.createElement('template');source.innerHTML=markup;
  const output=node('div','','fy-copy');
  function visit(parent,n){
   if(n.nodeType===3){parent.append(n.data);return}
   if(n.nodeType!==1||['STYLE','SCRIPT','IFRAME','OBJECT','SVG'].includes(n.tagName))return;
   if(textOnly&&(n.dataset.video||['IMG','VIDEO','AUDIO','PICTURE','SOURCE'].includes(n.tagName)))return;
   if(secure(n.dataset.video)){parent.append(movie(n.dataset.video));return}
   if(n.tagName==='IMG'){
    const src=n.getAttribute('src');if(imageUrl(src))parent.append(picture(src));return
   }
   let dest=parent;
   if(n.tagName==='A'&&secure(n.getAttribute('href')))dest=anchor(n.getAttribute('href'),'');
   else if(['P','DIV','BR','UL','LI','OL','B','STRONG','H3','EM','I'].includes(n.tagName))dest=node(n.tagName);
   else if(['bold','700'].includes(n.style.fontWeight))dest=node('strong');
   if(dest!==parent)parent.append(dest);
   for(const child of n.childNodes)visit(dest,child)
  }
  for(const n of source.content.childNodes)visit(output,n);
  return output
 }
 async function data(key,doc){
  return fetch('data/'+key,{method:doc?'POST':'GET',headers:{'x-wiki-trial':'1','Content-Type':'application/json'},body:doc?JSON.stringify(doc):undefined})
 }
 function mount({x,form,change,save,noCover=false,linkedImages=false,textOnly=false}){
  const shell=node('div','','writing'),tools=node('div','','write-tools'),body=node('div','','fy-copy'),help=node('small','可在光标处粘贴图片，视频请使用链接。'),cover=node('div','','cover-picker'),pick=node('input'),custom=node('input');
  body.contentEditable='true';body.role='textbox';body.setAttribute('aria-label','正文');body.setAttribute('aria-multiline','true');
  if(textOnly){
   body.setAttribute('aria-label',x.title);
   help.textContent='选中文字后点击「链接」，或直接点击已有链接修改文字和网址。'
  }
  if(x.rich)body.append(...read(x.rich,textOnly).childNodes);
  else{
   for(const line of x.body.split('\n'))body.append(node('p',line));
   for(const m of x.media)body.append(m.type==='image'?picture(m.url):movie(m.url))
  }
  let range;
  const remember=()=>{
   const s=getSelection();
   if(s.rangeCount&&body.contains(s.anchorNode)&&body.contains(s.focusNode))range=s.getRangeAt(0).cloneRange()
  };
  function restore(){
   body.focus();
   if(!range||!body.contains(range.commonAncestorContainer)){
    range=document.createRange();range.selectNodeContents(body);range.collapse(false)
   }
   const s=getSelection();s.removeAllRanges();s.addRange(range)
  }
  function refresh(){
   const first=x.media.find(m=>m.type==='image')?.url;
   if(x.coverFromBody&&!x.media.some(m=>m.url===x.cover)){delete x.cover;delete x.coverFromBody}
   const selected=x.cover||first;
   cover.replaceChildren(node('strong',x.cover?'手动封面':'自动封面 · 正文首图'));
   const choices=node('div','','cover-list');
   for(const url of new Set([selected,...x.media.filter(m=>m.type==='image').map(m=>m.url)].filter(Boolean))){
    const b=btn('',()=>{x.cover=url;x.coverFromBody=x.media.some(m=>m.url===url);refresh();change()});
    b.append(picture(url));b.title='设为封面';b.setAttribute('aria-pressed',url===selected);choices.append(b)
   }
   if(!selected)choices.append(node('small','暂用默认插画'));
   cover.append(choices,btn(linkedImages?'封面链接':'上传封面',()=>linkedImages?insertURL(true):custom.click()));
   if(x.cover)cover.append(btn('恢复自动',()=>{delete x.cover;delete x.coverFromBody;refresh();change()}))
  }
  function sync(){
   const clean=read(body.innerHTML,textOnly);
   delete x.legacyBody;
   x.rich=clean.innerHTML;x.body=body.innerText.trim()|| (clean.querySelector('img,[data-video]')?'媒体内容':'');
   x.media=Array.from(clean.querySelectorAll('img,[data-video]'),m=>m.dataset.video?{type:'video',url:m.dataset.video}:{type:'image',url:m.getAttribute('src')});
   refresh();change();remember()
  }
  function insert(markup){
   restore();document.execCommand('insertHTML',false,markup);sync()
  }
  function command(cmd){
   remember();restore();document.execCommand(cmd,false);sync()
  }
  function insertURL(isCover=false){
   remember();
   const url=prompt('粘贴可访问的 HTTPS 图片链接')?.trim();
   if(!url)return;
   if(!secure(url)){help.textContent='请使用 HTTPS 图片链接';return}
   if(isCover){x.cover=url;x.coverFromBody=false;refresh();change()}
   else insert(picture(url).outerHTML)
  }
  if(linkedImages)help.textContent='点击图片按钮添加 HTTPS 图片，视频请使用链接。';
  async function upload(files,isCover=false){
   if(linkedImages){help.textContent='请使用图片按钮添加 HTTPS 图片链接';return}
   if(!files.length||save.disabled)return;
   save.disabled=true;form.closest('.manage-grid').inert=true;
   try{
    const images=[];
    for(const file of files){
     if(!file.type.startsWith('image/'))throw Error('视频请使用视频链接');
     if(file.size>15*1024*1024)throw Error('单张图片请控制在 15 MB 以内');
     help.textContent='正在处理图片…';
     if(!local){
      const img=picture(await faqCloud.stage(file));await img.decode();images.push(img);continue
     }
     const r=await fetch('upload',{method:'POST',headers:{'x-wiki-trial':'1'},body:file});
     const result=await r.json();if(!r.ok)throw Error(result.error);
     const img=picture(result.url);await img.decode();images.push(img)
    }
    form.closest('.manage-grid').inert=false;
    if(isCover){x.cover=images[0].getAttribute('src');x.coverFromBody=false;refresh();change()}
    else insert(images.map(i=>'<br>'+i.outerHTML+'<br>').join(''));
    help.textContent=local?'图片已上传到本机，保存草稿后生效。':'图片已添加，发布时上传至 FX。'
   }catch(e){help.textContent=e.message}
   finally{form.closest('.manage-grid').inert=false;save.disabled=false}
  }
  for(const input of [pick,custom]){
   input.type='file';input.accept='image/jpeg,image/png,image/webp,image/gif';input.multiple=input===pick;input.hidden=true;
   input.onchange=()=>{upload([...input.files],input===custom);input.value=''}
  }
  function editLink(existing){
   remember();
   if(existing?.closest('.movie'))return;
   const selection=range?.cloneRange();
   if(!existing&&selection&&!selection.collapsed){
    const hits=[...body.querySelectorAll('a')].filter(a=>selection.intersectsNode(a));
    if(hits.length===1&&selection.toString()===hits[0].textContent)existing=hits[0];
    else if(hits.length){help.textContent='选区包含已有链接，请先点击该链接编辑或移除。';return}
   }
   const modal=node('dialog','','inline-link-dialog');
   const heading=node('h3',existing?'编辑链接':'添加链接');
   const fields=node('form'),title=node('input'),url=node('input'),error=node('p');
   title.value=existing?.textContent||range?.toString()||'';
   url.value=existing?.href||'';url.type='url';url.placeholder='https://';
   for(const [name,input] of [['链接文字',title],['跳转地址',url]]){
    const label=node('label',name);input.required=true;label.append(input);fields.append(label)
   }
   const actions=node('div','','link-actions');
   const apply=remove=>{
    const text=title.value.trim();
    if(!remove&&(!text||!secure(url.value.trim()))){error.textContent='请填写链接文字及有效的 HTTPS 地址';return}
    modal.close();range=selection;restore();
    if(existing){
     if(!body.contains(existing))return;
     const r=document.createRange();
     r.selectNodeContents(existing);
     const sel=getSelection();sel.removeAllRanges();sel.addRange(r);range=r;
     if(remove){
      // Replacing selected text can inherit the surrounding link in Chromium.
      document.execCommand('unlink',false);
      if(body.contains(existing))existing.replaceWith(...existing.childNodes);
      sel.collapseToEnd();
      sync();help.textContent='已移除链接，正文已保留。';return
     }
     if(text===existing.textContent){
      document.execCommand('createLink',false,url.value.trim());
      if(body.contains(existing))existing.href=url.value.trim();
      sync();return
     }
     r.selectNode(existing);sel.removeAllRanges();sel.addRange(r)
    }
    document.execCommand('insertHTML',false,anchor(url.value.trim(),text).outerHTML);
    sync()
   };
   if(existing){
    actions.append(btn('移除链接',()=>apply(true)));
    fields.append(node('small','移除链接只取消跳转，保留原文。'))
   }
   const ok=node('button','确定','pill navy');ok.type='submit';
   actions.append(btn('取消',()=>modal.close()),ok);
   fields.append(error,actions);fields.onsubmit=e=>{e.preventDefault();apply(false)};
   modal.append(heading,fields);form.closest('.manager').append(modal);
   modal.onclose=()=>modal.remove();modal.showModal();(title.value?url:title).focus()
  }
  function link(video){
   remember();
   if(!video){
    const n=range?.commonAncestorContainer;
    const existing=(n?.nodeType===1?n:n?.parentElement)?.closest('a');
    return editLink(existing)
   }
   const url=prompt('粘贴视频链接（HTTPS）')?.trim();
   if(!url)return;
   if(!secure(url)){help.textContent='请使用有效的 HTTPS 地址';return}
   insert(movie(url).outerHTML+'<p><br></p>')
  }
  tools.append(btn('加粗',()=>command('bold')),btn('链接 ↗',()=>link(false)),btn('• 列表',()=>command('insertUnorderedList')),...(textOnly?[]:[btn('图片',()=>linkedImages?insertURL():pick.click()),btn('视频链接',()=>link(true))]),btn('撤销',()=>command('undo')));
  tools.onmousedown=e=>{remember();e.preventDefault()};
  body.addEventListener('click',e=>{
   const a=e.target.closest('a');
   if(!a)return;
   e.preventDefault();
   if(!a.closest('.movie'))editLink(a)
  });
  body.oninput=sync;body.onkeyup=body.onmouseup=body.onblur=remember;
  body.onkeydown=e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();link(false)}};
  body.onpaste=e=>{
   e.preventDefault();remember();
   const d=e.clipboardData;
   if(d.files.length)return textOnly?undefined:upload([...d.files]);
   const html=d.getData('text/html');
   if(html){
    const clean=read(html,textOnly);
    if(!local&&Array.from(clean.querySelectorAll('img')).some(img=>!faqCloud.has(img.src)&&!img.src.startsWith('https://fx.nioint.com/agent-pages/user/travis.xie/firefly-wiki-library/revision/'))){
     help.textContent='外部图片请使用截图粘贴或选择本地文件';return
    }
    insert(clean.innerHTML)
   }
   else{restore();document.execCommand('insertText',false,d.getData('text/plain'));sync()}
  };
  body.ondrop=e=>{e.preventDefault();if(e.dataTransfer.files.length)upload([...e.dataTransfer.files])};
  body.onclick=e=>{
   const target=e.target.closest('img,.movie');
   if(!target)return;
   if(e.target.closest('a')&&!target.matches('.movie'))return;
   const remove=btn('移除此素材',()=>{target.remove();sync();help.textContent='已移除'});
   help.replaceChildren(remove)
  };
  const preview=btn('预览',()=>{
   const modal=node('dialog','','draft-preview');
   const close=btn('关闭',()=>modal.close());
   modal.append(close,node('h2',x.title),read(body.innerHTML,textOnly));form.closest('.manager').append(modal);
   modal.onclose=()=>modal.remove();modal.showModal()
  });
  tools.append(preview);shell.append(tools,body);refresh();
  form.append(node('strong',textOnly?x.title:'正文'),shell,help,...(noCover?[]:[cover]),...(textOnly?[]:[pick,custom]))
 }
 function detailContent(root,x){
  if(x.rich){root.append(read(x.rich));return}
  for(const line of (x.body||'').split('\n'))root.append(node('p',line));
  for(const m of x.media||[]){
   if(m.type==='image'&&imageUrl(m.url))root.append(picture(m.url));
   else if(m.type==='video'&&secure(m.url))root.append(movie(m.url))
  }
 }
 window.wikiEditor={data,mount,read,detailContent}
})();
