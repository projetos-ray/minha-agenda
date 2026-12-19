import { mkdir, copyFile } from 'node:fs/promises';
const files=['index.html','manifest.webmanifest','favicon.png','apple-touch-icon.png','icon-192.png','icon-512.png'];
await mkdir('dist',{recursive:true});
for(const file of files)await copyFile(file,'dist/'+file);
