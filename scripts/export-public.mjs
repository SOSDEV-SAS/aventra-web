// Render the read-only public site from the built Worker, never a development server.
import {spawn} from 'node:child_process';
import {cp,mkdir,writeFile,rm,readdir,stat} from 'node:fs/promises';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createVideoHandler} from '../config/pages-video-worker.mjs';
import {setTimeout as delay} from 'node:timers/promises';
const port=Number(process.env.AVENTRA_EXPORT_PORT || 5192);
const origin=`http://127.0.0.1:${port}`;
const server=spawn(process.execPath,['--import','./scripts/environment.mjs','./node_modules/wrangler/bin/wrangler.js','dev','--config','dist/server/wrangler.json','--local','--ip','127.0.0.1','--port',String(port),'--inspector-port','0'],{stdio:['ignore','pipe','pipe'],env:process.env});
let errors='';
server.stderr.on('data',chunk=>{errors=(errors+chunk).slice(-6000)});
server.stdout.resume();
try{
 let ready=false;
 for(let attempt=0;attempt<60;attempt++){
  if(server.exitCode!==null)throw new Error(`Render server exited: ${errors}`);
  try{const response=await fetch(origin+'/');if(response.ok){ready=true;break}}catch{}
  await delay(500);
 }
 if(!ready)throw new Error('Render server did not become ready. '+errors);
 // Only clear the generated directory inside this checkout, never an arbitrary path.
 const output=resolve('out');
 if(output!==fileURLToPath(new URL('../out',import.meta.url)))throw new Error('Run the export from the project root');
 await rm(output,{recursive:true,force:true});
 await mkdir(output,{recursive:true});
 await cp('dist/client','out',{recursive:true});
 await cp('LICENSE','out/LICENSE.txt');
 await cp('THIRD_PARTY_NOTICES.md','out/THIRD_PARTY_NOTICES.txt');
 for(const route of ['/','/terminos','/privacidad','/derechos']){
  const response=await fetch(origin+route);
  if(!response.ok)throw new Error(`Cannot render ${route}: ${response.status}`);
  const html=await response.text();
  if(!html.includes('Aventra')||html.includes('/@vite/client'))throw new Error('Unexpected development or incomplete HTML');
  const directory=route==='/'?'out':`out${route}`;
  await mkdir(directory,{recursive:true});
  await writeFile(`${directory}/index.html`,html);
 }
 // A top-level 404 prevents Pages from treating this multi-page site as an SPA.
 await writeFile('out/404.html','<!doctype html><html lang="es"><meta charset="utf-8"><title>Página no encontrada · Aventra</title><h1>Página no encontrada</h1><a href="/">Volver a Aventra</a></html>');
 await writeFile('out/healthz','ok');
 await cp('config/pages-headers','out/_headers');
 // Build-only metadata is not part of the public website.
 await rm('out/.vite',{recursive:true,force:true});
 await rm('out/.assetsignore',{force:true});
 await rm('out/vinext-client-entry-manifest.json',{force:true});
 let files=0;
 const videoSizes={};
 async function validate(directory){
  for(const entry of await readdir(directory,{withFileTypes:true})){
   const path=`${directory}/${entry.name}`;
   if(entry.isDirectory())await validate(path);
   else{
    files++;
    const size=(await stat(path)).size;
    if(size>25*1024*1024)throw new Error(`Pages asset exceeds 25 MiB: ${path}`);
    if(path.endsWith('.mp4'))videoSizes[path.replace(/^out/,'')]=size;
   }
  }
 }
 await validate('out');
 await writeFile('out/_worker.js',`export default (${createVideoHandler.toString()})(${JSON.stringify(videoSizes)});\n`);
 await writeFile('out/_routes.json',JSON.stringify({version:1,include:['/videos/*'],exclude:[]}));
 if(files>20000)throw new Error('Pages export exceeds 20,000 files');
 console.log(`Pages limits verified: ${files} files, each at most 25 MiB.`);
 console.log('Read-only public site exported to out/.');
}finally{server.kill();}
