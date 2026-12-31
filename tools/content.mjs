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
 const user=ctx.user?.username,owner='travis.xie',superuser=user===owner;
 const account=x=>typeof x==='string'&&/^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,63}$/.test(x);
 if(route==='access'||route==='admin'){
  if(!account(user))return send({},403);
  const acl=kv.get('team.acl')||{version:0,members:[],pending:[]};
  const member=acl.members.includes(user);
  const session=()=>({version:acl.version,user,role:superuser?'owner':member?'publisher':'visitor',requested:acl.pending.includes(user),...(superuser?{members:acl.members,pending:acl.pending}:{})});
  if(route==='access'){
   if(req.method==='GET')return send(session());
   if(req.method!=='POST'||!req.headers.get('content-type')?.startsWith('application/json'))return send({},405);
   let body;try{body=await req.json()}catch{return send({},422)}
   if(key==='apply'){
    if(superuser||member||acl.pending.includes(user))return send(session());
    if(acl.pending.length>=100)return send({error:'申请列表已满，请联系管理员'},409);
    acl.pending.push(user)
   }else{
    if(!superuser)return send({},403);
    const target=body?.username;
    if(!account(target)||target===owner||!['grant','remove','reject'].includes(key))return send({},422);
    if(body.version!==acl.version)return send({error:'名单已更新，请刷新后重试'},409);
    if(key==='grant'&&!acl.members.includes(target)){
     if(acl.members.length>=100)return send({error:'成员已达上限'},409);
     acl.members.push(target)
    }
    if(key==='remove')acl.members=acl.members.filter(x=>x!==target);
    acl.pending=acl.pending.filter(x=>x!==target)
   }
   acl.version++;
   kv.set('team.acl',acl);
   return send(session())
  }
  if(!superuser&&!(member&&['examples','install'].includes(key)))return send({error:'暂无管理权限'},403)
 }
 // FX serializes calls to the same function, so increments are serialized.
 if(route==='views'){
  const idOK=id=>typeof id==='string'&&/^[a-z0-9-]{1,80}$/.test(id);
  const catalog=kv.get('faq.view.catalog')||[];
  if(key==='catalog'&&req.method==='POST'){
   if(ctx.user?.username!=='travis.xie')return send({error:'仅管理员可访问'},403);
   let ids;try{ids=(await req.json()).ids}catch{return send({},422)}
   if(!Array.isArray(ids)||ids.length>500||!ids.every(idOK)||new Set(ids).size!==ids.length)return send({},422);
   kv.set('faq.view.catalog',ids);return send({ok:true})
  }
  if(!ctx.user?.username)return send({},403);
  if(!key&&req.method==='GET'){
   const ids=(new URL(req.url).searchParams.get('ids')||'').split(',').filter(Boolean);
   if(ids.length>50||!ids.every(id=>idOK(id)&&catalog.includes(id)))return send({error:'目录未同步'},422);
   const values=kv.mget(ids.map(id=>'faq.view.'+id));
   return send({counts:Object.fromEntries(ids.map((id,i)=>[id,values[i]||0]))})
  }
  if(key==='counts'&&req.method==='POST'){
   let ids;try{ids=(await req.json()).ids}catch{return send({},422)}
   if(!Array.isArray(ids)||ids.length>50||!ids.every(idOK))return send({error:'问题 ID 无效'},422);
   const known=ids.filter(id=>catalog.includes(id));
   const values=known.length?kv.mget(known.map(id=>'faq.view.'+id)):[];
   const counts=Object.fromEntries(ids.map(id=>[id,null]));
   known.forEach((id,i)=>counts[id]=values[i]||0);
   return send({counts})
  }
  if(key==='hit'&&req.method==='POST'){
   let id;try{id=(await req.json()).id}catch{return send({},422)}
   if(!idOK(id)||!catalog.includes(id))return send({error:'问题不存在'},404);
   const user=String(ctx.user.username);
   if(!/^[a-zA-Z0-9_.-]{1,64}$/.test(user))return send({},422);
   const seen='faq.seen.'+id+'.'+user, countKey='faq.view.'+id;
   let count=kv.get(countKey)||0;
   if(!cache.get(seen)){
    count++;kv.set(countKey,count);cache.set(seen,true,30)
   }
   return send({count})
  }
  return send({},405)
 }
 if(route!=='admin'&&(route!=='read'||req.method!=='GET'))return send({},403);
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
