import http from 'node:http';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const root=new URL('./',import.meta.url);
const types={html:'text/html',css:'text/css',js:'text/javascript',json:'application/json',svg:'image/svg+xml',md:'text/markdown'};
http.createServer((req,res)=>{
 res.setHeader('X-Content-Type-Options','nosniff');
 res.setHeader('Referrer-Policy','no-referrer');
 res.setHeader('Content-Security-Policy',"default-src 'self'; script-src 'self' https://true-protocol.vercel.app; style-src 'self' 'unsafe-inline'; img-src 'self' data: https://true-protocol.vercel.app; connect-src 'self' https://openrouter.ai; object-src 'none'; base-uri 'none'; frame-ancestors 'self'; form-action 'self'");
 const pathname=new URL(req.url,'http://localhost').pathname, path=pathname==='/'?'index.html':pathname.slice(1);
 if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);return res.end();}
 if(!/^(index\.html|app\.js|common\.js|sprites\.js|style\.css|base\.css|data\.json|true\.md|LICENSE|assets\/[a-z0-9-]+\.svg)$/.test(path)){res.writeHead(404);return res.end();}
 try{const body=readFileSync(fileURLToPath(new URL(path,root))),ext=path.split('.').at(-1);res.writeHead(200,{'Content-Type':(types[ext]||'text/plain')+'; charset=utf-8','Cache-Control':'no-cache'});res.end(req.method==='HEAD'?undefined:body);}catch{res.writeHead(404);res.end();}
}).listen(Number(process.env.PORT||4173),process.env.HOST||'127.0.0.1',()=>console.log('Projet prêt.'));
