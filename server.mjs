import http from 'node:http';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const root=new URL('./',import.meta.url);
const types={html:'text/html',css:'text/css',js:'text/javascript',json:'application/json',svg:'image/svg+xml',md:'text/markdown'};
const contributionDir=new URL('./contributions/',root);
const maxFragment=256*1024;

function loadContributions(){
 const files=new Map();
 for(const entry of readdirSync(contributionDir,{withFileTypes:true,throwIfNoEntry:false})??[]){
  const match=/^([-a-z0-9][a-z0-9,_-]*)\.(html|css|json)$/.exec(entry.name);
  if(!entry.isFile()||!match||statSync(new URL(entry.name,contributionDir)).size>maxFragment) continue;
  files.set(entry.name,readFileSync(new URL(entry.name,contributionDir),'utf8'));
 }
 const json=(path,fallback)=>{try{return JSON.parse(files.get(path));}catch{return fallback;}};
 const hidden=json('masquees.json',[]);
 const slugs=new Set([...files.keys()].filter(name=>!name.endsWith('.json')).map(name=>name.split('.')[0]));
 const fragments=[...slugs].filter(slug=>slug!=='index'&&!(Array.isArray(hidden)&&hidden.includes(slug))).map(slug=>{
  const meta=json(`${slug}.json`,{});
  return {slug,html:files.get(`${slug}.html`)??'',css:files.get(`${slug}.css`)??'',
   createdAt:typeof meta?.createdAt==='string'?meta.createdAt:'',
   supersedes:Array.isArray(meta?.supersedes)?meta.supersedes:[]};
 }).sort((a,b)=>a.createdAt.localeCompare(b.createdAt)||a.slug.localeCompare(b.slug));
 const replaced=new Set(), seen=new Set();
 for(const {slug,supersedes} of fragments){
  for(const previous of supersedes){
   const prior=String(previous??'').trim();
   if(seen.has(prior)) replaced.add(prior);
  }
  seen.add(slug);
 }
 return fragments.filter(({slug})=>!replaced.has(slug)).map(({slug,html,css})=>({slug,html,css}));
}

const server=http.createServer((req,res)=>{
 res.setHeader('X-Content-Type-Options','nosniff');
 res.setHeader('Referrer-Policy','no-referrer');
 res.setHeader('Content-Security-Policy',"default-src 'self'; script-src 'self' https://true-protocol.vercel.app; style-src 'self' 'unsafe-inline'; img-src 'self' data: https://true-protocol.vercel.app; connect-src 'self' https://openrouter.ai; object-src 'none'; base-uri 'none'; frame-ancestors 'self'; form-action 'self'");
 const pathname=new URL(req.url,'http://localhost').pathname, path=pathname==='/'?'index.html':pathname.slice(1);
 if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);return res.end();}
 if(path==='api/data'){
  res.setHeader('Cache-Control','no-store');
  try{
   const data=JSON.parse(readFileSync(new URL('data.json',root),'utf8'));
   const body=JSON.stringify({data,contributions:loadContributions()});
   res.writeHead(200,{'Content-Type':'application/json; charset=utf-8'});
   return res.end(req.method==='HEAD'?undefined:body);
  }catch{res.writeHead(500);return res.end();}
 }
 if(!/^(index\.html|app\.js|common\.js|sprites\.js|style\.css|base\.css|data\.json|true\.md|LICENSE|assets\/[a-z0-9-]+\.svg)$/.test(path)){res.writeHead(404);return res.end();}
 try{const body=readFileSync(fileURLToPath(new URL(path,root))),ext=path.split('.').at(-1);res.writeHead(200,{'Content-Type':(types[ext]||'text/plain')+'; charset=utf-8','Cache-Control':'no-cache'});res.end(req.method==='HEAD'?undefined:body);}catch{res.writeHead(404);res.end();}
});
server.listen(Number(process.env.PORT||4173),process.env.HOST||'127.0.0.1',()=>console.log(`Projet prêt : port:${server.address().port}`));
