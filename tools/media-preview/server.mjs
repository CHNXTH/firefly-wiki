// Local trial. No FX credentials, no changes to live KV or the FX site.
import http from 'node:http';
import {randomBytes,randomUUID} from 'node:crypto';
import {readFileSync,writeFileSync,renameSync,createReadStream,mkdirSync,statSync} from 'node:fs';
import {homedir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawn} from 'node:child_process';
const root=fileURLToPath(new URL('../../',import.meta.url));
const dir=process.env.WIKI_TRIAL_DIR||join(homedir(),'Library/Application Support/Firefly Wiki/Media Preview');
mkdirSync(dir,{recursive:true,mode:0o700});
const token=randomBytes(32).toString('hex');
const types={html:'text/html',js:'text/javascript',css:'text/css',woff2:'font/woff2',png:'image/png',jpg:'image/jpeg',webp:'image/webp',gif:'image/gif',mp4:'video/mp4',webm:'video/webm',mov:'video/quicktime',svg:'image/svg+xml'};
function kind(b){
 const hex=b.subarray(0,12).toString('hex');
 if(hex.startsWith('89504e470d0a1a0a'))return 'png';
 if(hex.startsWith('ffd8ff'))return 'jpg';
 if(/^47494638(37|39)61/.test(hex))return 'gif';
 if(b.toString('ascii',0,4)==='RIFF'&&b.toString('ascii',8,12)==='WEBP')return 'webp';

}
let origin;
const server=http.createServer(async(req,res)=>{
 res.setHeader('X-Content-Type-Options','nosniff');
 res.setHeader('Cache-Control','no-store');
 res.setHeader('Referrer-Policy','no-referrer');
 res.setHeader('X-Frame-Options','DENY');
 const json=(status,data)=>{res.writeHead(status,{'Content-Type':'application/json'});res.end(JSON.stringify(data))};
 try{
  if(req.headers.host!==origin.slice(7))return json(403,{});
  const url=new URL(req.url,origin);
  if(url.pathname==='/enter/'+token){
   res.writeHead(303,{'Set-Cookie':'wikiTrial='+token+'; SameSite=Strict; HttpOnly; Path=/','Location':'/?admin'});return res.end()
  }
  if(!req.headers.cookie?.split('; ').includes('wikiTrial='+token))return json(403,{error:'请重新启动试用版'});
  const name=url.pathname.slice(1)||'index.html';
  const data=/^data\/(faq|examples|install)$/.exec(name);
  if(req.method==='POST'){
   if(req.headers.origin!==origin||req.headers['x-wiki-trial']!=='1')return json(403,{});
   const max=name==='upload'?15*1024*1024:1024*1024;
   const parts=[];let size=0;
   for await(const chunk of req){size+=chunk.length;if(size>max)return json(413,{error:'文件过大，单个文件上限为 15 MB'});parts.push(chunk)}
   const b=Buffer.concat(parts);
   if(name==='upload'){
    const ext=kind(b);
    if(!ext)return json(415,{error:'仅支持 PNG、JPEG、GIF 和 WebP'});
    const file=randomUUID()+'.'+ext;
    writeFileSync(join(dir,file),b,{mode:0o600,flag:'wx'});
    return json(201,{type:types[ext].split('/')[0],url:'media/'+file})
   }
   if(!data)return json(404,{});
   const doc=JSON.parse(b),path=join(dir,data[1]+'.json');
   if(!Array.isArray(doc.items))return json(400,{});
   if(doc.version!==read(path).version)return json(409,{error:'草稿已有新版本，请刷新'});
   doc.version++;
   writeFileSync(path+'.tmp',JSON.stringify(doc),{mode:0o600});renameSync(path+'.tmp',path);
   return json(200,{version:doc.version})
  }
  if(data)return json(200,read(join(dir,data[1]+'.json')));
  const media=/^media\/[a-f0-9-]{36}\.(png|jpg|webp|gif)$/.test(name);
  if(!media&&!/^(index\.html|(?:app|drive|library|cases)\.js|style\.css|tools\/media-preview\/editor\.(js|css)|assets\/[\w/-]+\.(png|jpg|svg|webp|woff2|mp4|js))$/.test(name))return json(404,{});
  const path=media?join(dir,name.slice(6)):join(root,name);
  res.setHeader('Content-Type',types[name.split('.').pop()]);
  if(name==='index.html')return res.end(readFileSync(path,'utf8').replace('<script defer src="library.js','<link rel="stylesheet" href="tools/media-preview/editor.css"><script defer src="tools/media-preview/editor.js"></script><script defer src="library.js'));
  const size=statSync(path).size;
  const range=/^bytes=(\d+)-(\d*)$/.exec(req.headers.range);
  const start=range?Number(range[1]):0,end=Math.min(size-1,Number(range?.[2]||size-1));
  if(start>end)return json(416,{});
  res.setHeader('Accept-Ranges','bytes');res.setHeader('Content-Length',end-start+1);
  if(range){res.statusCode=206;res.setHeader('Content-Range','bytes '+start+'-'+end+'/'+size)}
  createReadStream(path,{start,end}).on('error',()=>res.destroy()).pipe(res)
 }catch(e){if(!res.headersSent)json(500,{error:'本地文件读取或保存失败'});else res.destroy()}
});
function read(path){
 try{return JSON.parse(readFileSync(path,'utf8'))}catch(e){if(e.code==='ENOENT')return {version:0,items:null};throw e}
}
server.listen(0,'127.0.0.1',()=>{
 origin='http://127.0.0.1:'+server.address().port;
 const url=origin+'/enter/'+token;
 if(process.argv.includes('--test'))console.log(url);
 else {console.log('本地试用版运行中，关闭窗口即可停止服务。');spawn('open',[url])}
});
