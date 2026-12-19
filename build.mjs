import { mkdir, copyFile, readFile } from 'node:fs/promises';
import { Script } from 'node:vm';
const files=['index.html','manifest.webmanifest','favicon.png','agenda-icon-black.svg','apple-touch-icon.png','icon-192.png','icon-512.png'];
const html=await readFile('index.html','utf8');
for(const match of html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)){
  if(match[1].trim())new Script(match[1],{filename:'index.html'});
}
const manifest=JSON.parse(await readFile('manifest.webmanifest','utf8'));
if(manifest.display!=='standalone'||!manifest.icons?.some(i=>i.sizes==='192x192')||!manifest.icons?.some(i=>i.sizes==='512x512'))throw new Error('Manifest PWA incompleto');
await mkdir('dist',{recursive:true});
for(const file of files)await copyFile(file,'dist/'+file);
console.log('Minha Agenda: scripts validados e '+files.length+' arquivos preparados em dist.');
