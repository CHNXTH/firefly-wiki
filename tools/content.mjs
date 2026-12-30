// FX supplies the identity. Never use a username supplied by a client.
const text=s=>typeof s==='string' && s.trim().length>0;
const link=s=>!s || (text(s) && /^https:\/\/[^\s\\]+$/i.test(s) && new URL(s).hostname);
const list=a=>Array.isArray(a)&&a.length>0;
function valid(section,a){
 if(!list(a))return false;
 if(section==='faq')return new Set(a.map(x=>x.id)).size===a.length && a.every(x=>
  /^[a-z0-9-]+$/.test(x.id)&&text(x.category)&&text(x.title)&&text(x.body)&&link(x.url)&&link(x.cover)&&
  Array.isArray(x.media)&&x.media.every(m=>['image','video'].includes(m.type)&&text(m.url)&&link(m.url)));
 if(section==='install')return a.length===6&&a.every(x=>text(x.title)&&text(x.body)&&link(x.url))&&
  text(a[1].url)&&a.slice(1,4).every(x=>text(x.action))&&text(a[5].url)&&text(a[5].action);
 return a.every(x=>text(x.department)&&text(x.question)&&text(x.title)&&text(x.summary)&&list(x.body)&&x.body.every(text)&&
  (!x.kind||['image','table','anima'].includes(x.kind))&&
  (x.kind!=='image'||(text(x.image)&&(x.image==='assets/ai-song-iteration.png'||link(x.image))))&&
  (x.kind!=='table'||(list(x.columns)&&x.columns.every(text)&&list(x.rows)&&x.rows.every(r=>list(r)&&r.length===x.columns.length&&r.every(text)))));
}
export default {async fetch(req,ctx){
 const [,route,key]=new URL(req.url).pathname.split('/');
 const send=(data,status=200)=>Response.json(data,{status});
 if(route==='admin'){
  if(ctx.user?.username!=='travis.xie')return send({error:'仅管理员可访问'},403);
 }else if(route!=='read'||req.method!=='GET')return send({},403);
 if(!['faq','install','examples'].includes(key))return send({},404);
 const current=kv.get(key)||{version:0,items:null};
 if(req.method==='GET')return send(current);
 if(req.method!=='POST'||!req.headers.get('content-type')?.startsWith('application/json'))return send({},405);
 let body;
 try{
  body=await req.json();
  if(!valid(key,body.items))return send({error:'请检查必填项和 HTTPS 链接'},422);
 }catch{return send({error:'内容格式错误'},422)}
 if(body.version!==current.version)return send({error:'内容已变更，请刷新后重试'},409);
 const next={version:current.version+1,items:body.items};
 if(encodeURIComponent(JSON.stringify(next)).replace(/%../g,'x').length>32000)return send({error:'本栏目超过 32 KB，请精简内容'},413);
 if(current.version)kv.set(key+'.previous',current);
 kv.set(key,next);
 return send({version:next.version});
}};
