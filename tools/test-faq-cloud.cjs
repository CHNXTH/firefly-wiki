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
   if(url.includes('faq.json?'))return new Response(store.get('faq.json'));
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
