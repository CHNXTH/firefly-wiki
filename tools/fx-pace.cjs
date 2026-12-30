const send=globalThis.fetch;let next=0;
globalThis.fetch=async function(url,...args){
if(String(url).endsWith('/publish/file-token')){
const when=Math.max(next,Date.now());next=when+1250;
await new Promise(r=>setTimeout(r,when-Date.now()))
}
return send(url,...args)
}
