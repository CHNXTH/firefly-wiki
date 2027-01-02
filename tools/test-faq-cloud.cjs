// Run with node --test tools/test-faq-cloud.cjs. In-memory FX, no credentials or network.
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
function fixture(user='travis.xie'){
 const store=new Map(),revision='20261231000000-deadbeef';
 let currentVersion={version:'old'},failImage=false;
 const ctx={window:{},URL,crypto:require('node:crypto').webcrypto,Blob,AbortSignal,setTimeout:fn=>fn(),
  Image:class{async decode(){if(failImage||!store.has(this.src.split('/').pop()))throw Error()}},
  async fetch(url,opt){
   if(url.startsWith('https://storage.test/')){
    store.set(url.split('/').pop(),opt.body);return new Response('')
   }
   if(url.includes('faq.json?')){
    if(!store.has('faq.json'))return Response.json({version:2,revision:'old',items:[]});
    return new Response(store.get('faq.json'))
   }
   const path=url.split('/api/agent-pages/')[1],body=JSON.parse(opt.body||'{}');
   const result={
    'current-user':{username:user},detail:{subjectKey:'travis.xie',pageKey:'firefly-wiki-library',status:'active',currentVersion},
    'publish/prepare':{version:revision},'publish/file-token':{presignUrl:'https://storage.test/'+body.relativePath},
    'publish/commit':{},'release/select':{}
   };
   assert(Object.hasOwn(result,path));if(path==='release/select')currentVersion={version:body.version};
   return Response.json({success:true,data:result[path]})
  }
 };
 vm.runInNewContext(fs.readFileSync(require.resolve('../faq-cloud.js'),'utf8'),ctx);
 return {cloud:ctx.window.faqCloud,live:()=>currentVersion.version,fail:()=>failImage=true,store}
}
async function article(cloud){
 const src=await cloud.stage(new Blob([fs.readFileSync(require.resolve('../assets/firefly.png'))],{type:'image/png'}));
 return {title:'图文',category:'快速入门',body:'介绍',cover:src,media:[{type:'image',url:src}],rich:'<p>介绍</p><img src="'+src+'">'}
}
const prev={version:2,revision:'old'};
test('published image, cover and body share a persistent URL',async()=>{
 const f=fixture(),d=await f.cloud.publish([await article(f.cloud)],prev,()=>{});
 const x=d.items[0];assert.equal(f.live(),d.revision);assert.equal(d.version,3);
 assert(!JSON.stringify(d).includes('blob:'));assert(x.rich.includes(x.cover));assert.equal(x.cover,x.media[0].url);
 assert.equal(f.store.size,3)
});
test('non-owner, stale version and unreadable images cannot change the release',async()=>{
 for(const scenario of ['other','stale','image']){
  const f=fixture(scenario==='other'?'visitor':undefined);
  if(scenario==='image')f.fail();
  await assert.rejects(f.cloud.publish([await article(f.cloud)],scenario==='stale'?{revision:'stale'}:prev,()=>{}));
  assert.equal(f.live(),'old')
 }
});
test('notice publishing retains FAQ and uploads notice images',async()=>{
 const f=fixture(),faq=await article(f.cloud);
 const src=await f.cloud.stage(new Blob([fs.readFileSync(require.resolve('../assets/firefly.png'))],{type:'image/png'}));
 const notice={id:'release-1',title:'更新公告',body:'更新说明',rich:'<p>更新说明</p><img src="'+src+'">',media:[{type:'image',url:src}]};
 const d=await f.cloud.publish([faq],prev,()=>{},[notice]);
 assert.equal(d.items[0].title,'图文');
 assert.equal(d.notices[0].id,'release-1');
 assert.match(d.notices[0].media[0].url,/revision\//);
 assert.ok(d.notices[0].rich.includes(d.notices[0].media[0].url));
});
test('FAQ publishing preserves existing notices',async()=>{
 const f=fixture(),notice={id:'one',title:'公告',body:'说明',media:[]};
 const d=await f.cloud.publish([await article(f.cloud)],{...prev,notices:[notice]},()=>{});
 assert.equal(d.notices[0].title,'公告');
});

test('categories retain order and empty categories across publishing',async()=>{
 const f=fixture(),x=await article(f.cloud);x.id='one';
 const d=await f.cloud.publish([x],prev,()=>{},[],['空分类','快速入门']);
 assert.deepEqual([...d.categories],['空分类','快速入门']);
 assert.deepEqual([...f.cloud.categoriesFor(d)],['空分类','快速入门']);
});
test('invalid and orphan categories are rejected before publishing',async()=>{
 for(const categories of [['全部'],['快速入门','快速入门'],['其他']]){
  const f=fixture(),x=await article(f.cloud);
  await assert.rejects(f.cloud.publish([x],prev,()=>{},[],categories));
  assert.equal(f.live(),'old');
 }
});
test('notice publishing keeps configured categories',async()=>{
 const f=fixture(),x=await article(f.cloud);
 const d=await f.cloud.publish([x],{...prev,categories:['空分类','快速入门']},()=>{},[{title:'公告',body:'正文'}]);
 assert.deepEqual([...d.categories],['空分类','快速入门']);
});
test('module settings and notice timestamps survive unrelated FAQ edits',async()=>{
 const {cloud}=fixture(), manual='2027-01-01T01:15:00.000Z';
 const settings={footer:{links:[{title:'使用反馈',href:'https://example.com/'}]}};
 const d=await cloud.publish([],prev,()=>{},[{title:'手动',body:'a',date:manual},{title:'自动',body:'b',date:''}],[],settings);
 assert.equal(d.notices[0].date,manual);
 assert(Number.isFinite(Date.parse(d.notices[1].date)));
 const next=await cloud.publish([],d,()=>{},d.notices);
 assert.equal(JSON.stringify(next.settings),JSON.stringify(settings));
 assert.equal(next.notices[1].date,d.notices[1].date)
});
test('case upload returns immutable URLs without switching FAQ latest',async()=>{
 const f=fixture(),item=await article(f.cloud);
 const [result]=await f.cloud.caseImages([item],()=>{});
 assert.equal(f.live(),'old');
 assert(!JSON.stringify(result).includes('blob:'));
 assert.match(result.cover,/\/revision\//);
 assert.equal(result.cover,result.media[0].url)
});
test('assistant zoom is persisted and retained across content changes',async()=>{
 const {cloud}=fixture();
 const settings={assistant:{zoom:'85',name:'知识助手'}};
 const d=await cloud.publish([], {...prev,settings},()=>{});
 assert.equal(d.settings.assistant.zoom,'85');
 assert.equal(d.settings.assistant.name,'知识助手');
});
test('assistant default layout is persisted with zoom',async()=>{
  const {cloud}=fixture();
  const settings={assistant:{layout:'full',zoom:'85'}};
  const d=await cloud.publish([], {...prev,settings},()=>{});
  assert.equal(d.settings.assistant.layout,'full');
  assert.equal(d.settings.assistant.zoom,'85');
});
test('assistant viewport crop settings survive cloud publishing',async()=>{
  const {cloud}=fixture();
  const settings={assistant:{layout:'conversation',cropTop:'72',cropLeft:'60',sizeWidth:'960',sizeHeight:'640'}};
  const d=await cloud.publish([], {...prev,settings},()=>{});
  assert.equal(d.settings.assistant.cropTop,'72');
  assert.equal(d.settings.assistant.cropLeft,'60');
  assert.equal(d.settings.assistant.sizeWidth,'960');
  assert.equal(d.settings.assistant.sizeHeight,'640');
});
test('mirrored examples and install persist across unrelated FAQ edits',async()=>{
  const {cloud}=fixture();
  const ex={version:2,items:[{department:'产品体验',title:'案例A',question:'q',summary:'s',body:['b']}]};
  const inst={version:3,items:[{title:'安装',body:'说明'}]};
  const d1=await cloud.mirror({examples:ex,install:inst},()=>{});
  assert.equal(d1.examples.version,2);
  assert.equal(d1.install.version,3);
  const d2=await cloud.publish([await article(cloud)],d1,()=>{});
  assert.equal(d2.examples.version,2);
  assert.equal(d2.examples.items[0].title,'案例A');
  assert.equal(d2.install.version,3);
});
