// FX Agent Pages owns both the release pointer and immutable file versions.
// The browser uses the signed-in FX session. Never embed an API token.
(()=>{
 const owner='travis.xie',pageKey='firefly-wiki-library';
 const base='https://fx.nioint.com/agent-pages/user/'+owner+'/'+pageKey+'/';
 const files=new Map();
 const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
 const check=(ok,msg)=>{if(!ok)throw Error(msg)};
 async function api(path,body){
  const res=await fetch('https://fxs.nioint.com/api/agent-pages/'+path,{
   method:body?'POST':'GET',credentials:'include',headers:{'Content-Type':'application/json'},
   body:body?JSON.stringify(body):undefined,signal:AbortSignal.timeout(30000)
  });
  const result=await res.json();
  check(res.ok&&result.success,result.display_msg||result.err_msg||'请重新登录 FX');
  return result.data
 }
 async function current(){
  const info=await api('detail',{pageKey});
  check(info.subjectKey===owner&&info.pageKey===pageKey&&info.status==='active','内容站身份不匹配');
  return info.currentVersion?.version||null
 }
 async function load(version='latest'){
  const path=version==='latest'?'latest/':'revision/'+version+'/';
  const res=await fetch(base+path+'faq.json?t='+Date.now(),{cache:'no-store',signal:AbortSignal.timeout(15000)});
  check(res.ok,'读取云端常见问题失败');
  const d=await res.json();
  check(Array.isArray(d.items)&&d.revision&&Number.isInteger(d.version),'内容版本无效');
  return d
 }
 async function stage(file){
  const bytes=new Uint8Array(await file.slice(0,12).arrayBuffer());
  const magic=Array.from(bytes,n=>n.toString(16).padStart(2,'0')).join('');
  const ext=magic.startsWith('89504e470d0a1a0a')?'png':magic.startsWith('ffd8ff')?'jpg':/^47494638(37|39)61/.test(magic)?'gif':/^52494646........57454250/.test(magic)?'webp':'';
  check(ext,'请选择 PNG、JPEG、GIF 或 WebP 图片');
  let blob=file;
  if(file.size>5*1024*1024){
   check(ext!=='gif','GIF 请压缩至 5 MB 以内');
   const bitmap=await createImageBitmap(file);
   const canvas=document.createElement('canvas'),scale=Math.min(1,2400/Math.max(bitmap.width,bitmap.height));
   canvas.width=Math.round(bitmap.width*scale);canvas.height=Math.round(bitmap.height*scale);
   canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height);bitmap.close();
   blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/webp',.86));
   check(blob&&blob.size<=5*1024*1024,'压缩后图片仍超过 5 MB，请缩小图片')
  }
  const url=URL.createObjectURL(blob);
  files.set(url,{blob,name:crypto.randomUUID()+'.'+(blob===file?ext:'webp')});return url
 }
 function categoriesFor(doc){
  return [...new Set([...(doc.categories||[]),...(doc.items||[]).map(x=>x.category)].filter(Boolean))]
 }
 function validateCategories(categories,rows){
  check(Array.isArray(categories)&&categories.every(n=>typeof n==='string'&&n.trim()===n&&n.length>0&&n.length<=24&&n!=='全部'),'分类名称须为 1–24 个字符，且不能为「全部」');
  check(new Set(categories).size===categories.length,'分类名称不能重复');
  check(rows.every(x=>categories.includes(x.category)),'每个问题都需要有效分类')
 }
 async function publish(rows,previous,progress,notices=previous.notices||[],categories=categoriesFor({...previous,items:rows}),settings=previous.settings,mirrors){
  validateCategories(categories,rows);
  for(const [i,x] of rows.entries()){
   check(x.title.trim()&&x.category&&(x.body.trim()||x.media.length||x.url),'请补全第 '+(i+1)+' 条问题');
   if(x.url)check(/^https:\/\/[^\s]+$/i.test(x.url)&&new URL(x.url).hostname,'请检查第 '+(i+1)+' 条链接')
  }
  check((await api('current-user')).username===owner,'仅限本人发布');
  const guard=async()=>check((await current())===previous.revision,'版本已变化，请刷新后重新编辑');
  await guard();
  const original=await load(previous.revision);
  const oldItems=new Map(original.items.map(x=>[x.id,x]));
  const {version}=await api('publish/prepare',{pageKey});
  check(/^\d{14}-[a-z0-9]+$/.test(version),'FX 返回的版本无效');
  const prefix=base+'revision/'+version+'/';
  const batch=new Map([['index.html',new Blob(['<!doctype html><title>firefly Wiki</title>'],{type:'text/html'})]]);
  const datedRows=rows.map(x=>({...x,publishedVersion:oldItems.get(x.id)?.publishedVersion||((oldItems.has(x.id)?original.revision:version).slice(0,14))}));
  let json=JSON.stringify(datedRows);
  notices=JSON.parse(JSON.stringify(notices));
  for(const [url,{blob,name}] of files){
   if(!json.includes(url)&&!JSON.stringify(notices).includes(url))continue;
   batch.set(name,blob);json=json.replaceAll(url,prefix+name)
  }
  const doc={version:previous.version+1,revision:version,items:JSON.parse(json),categories:[...categories]};
  if(settings||original.settings)doc.settings=settings||original.settings;
  if(mirrors?.examples||original.examples)doc.examples=mirrors?.examples||original.examples;
  if(mirrors?.install||original.install)doc.install=mirrors?.install||original.install;
  let noticeJSON=JSON.stringify(notices);
  for(const [url,{name}] of files)noticeJSON=noticeJSON.replaceAll(url,prefix+name);
  doc.notices=JSON.parse(noticeJSON);
  for(const x of doc.notices){
   if(!x.date)x.date=new Date().toISOString();
   check(Number.isFinite(Date.parse(x.date)),'请检查公告发布时间');
   check(x.title?.trim()&&x.body?.trim(),'请填写公告标题和正文');
  }
  for(const x of doc.items){
   for(const src of [x.cover,...(x.media||[]).filter(m=>m.type==='image').map(m=>m.url)].filter(Boolean))
    check(src.startsWith(base+'revision/'),'请用本地文件或截图重新插入外部图片');
   check(!/(?:src|href)="(?:blob:|data:|file:|media\/)/i.test(x.rich||''),'有未上传的图片')
  }
  batch.set('faq.json',new Blob([JSON.stringify(doc)],{type:'application/json'}));
  await uploadBatch(batch,version,progress);
  progress('核对云端内容…');
  check(JSON.stringify(await load(version))===JSON.stringify(doc),'云端正文校验失败');
  const sources=new Set([...doc.items,...doc.notices].flatMap(x=>[x.cover,...(x.media||[]).filter(m=>m.type==='image').map(m=>m.url)]).filter(Boolean));
  for(const src of sources){
   const image=new Image();image.src=src;
   await image.decode().catch(()=>{throw Error('图片不可读取，未切换版本')})
  }
  await guard();
  await api('release/select',{pageKey,version});
  for(let i=0;i<4;i++){
   if((await load()).revision===version)return doc;
   await wait(1300)
  }
  throw Error('FX 已切换，最新内容待刷新，请勿重复发布')
 }
 async function uploadBatch(batch,version,progress){
  let totalSize=0,n=0;
  for(const [relativePath,blob] of batch){
   if(n)await wait(1300);
   progress('上传中 '+(++n)+' / '+batch.size);
   const ticket=await api('publish/file-token',{pageKey,version,relativePath});
   check(new URL(ticket.presignUrl).protocol==='https:','上传地址无效');
   const res=await fetch(ticket.presignUrl,{method:ticket.method||'PUT',credentials:'omit',headers:{...ticket.headers,'Content-Type':blob.type},body:blob,signal:AbortSignal.timeout(90000)});
   check(res.ok,'文件上传失败，未切换版本');totalSize+=blob.size
  }
  await api('publish/commit',{pageKey,version,indexFile:'index.html',fileCount:batch.size,totalSize,filePaths:[...batch.keys()]});
 }
 // Case images have immutable revision URLs. Do not switch the FAQ release.
 async function caseImages(items,progress){
  let raw=JSON.stringify(items);
  const used=[...files].filter(([url])=>raw.includes(url));
  if(!used.length)return items;
  check((await api('current-user')).username===owner,'本地图片需由站点所有者上传，请使用已有图片链接或联系管理员');
  const {version}=await api('publish/prepare',{pageKey});
  check(/^\d{14}-[a-z0-9]+$/.test(version),'FX 返回的版本无效');
  const batch=new Map([['index.html',new Blob(['<!doctype html><title>firefly Wiki</title>'],{type:'text/html'})]]);
  for(const [url,{blob,name}] of used){
   batch.set(name,blob);raw=raw.replaceAll(url,base+'revision/'+version+'/'+name)
  }
  await uploadBatch(batch,version,progress);
  for(const [,{name}] of used){
   const image=new Image();image.src=base+'revision/'+version+'/'+name;await image.decode()
  }
  return JSON.parse(raw)
 }
 async function mirror(mirrors,progress=()=>{}){
  const latest=await load();
  return publish(latest.items,latest,progress,latest.notices||[],latest.categories||categoriesFor(latest),latest.settings,mirrors)
 }
 window.faqCloud={caseImages,load,mirror,publish,stage,categoriesFor,validateCategories,authorize:async()=>check((await api('current-user')).username===owner,'仅限本人管理'),has:url=>files.has(url)}
})();
