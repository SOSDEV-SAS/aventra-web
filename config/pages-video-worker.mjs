// Pages static assets ignore Range; preserve video seeking without buffering files.
// This factory is embedded in the export alongside sizes from the current build.
export function createVideoHandler(sizes) {
 return {
  async fetch(request, env, context) {
   const size=sizes[new URL(request.url).pathname];
   if(!size||!['GET','HEAD'].includes(request.method))return env.ASSETS.fetch(request);
   const assetRequest=new Request(request);
   assetRequest.headers.delete('Range');
   assetRequest.headers.delete('If-Range');
   const asset=await env.ASSETS.fetch(assetRequest);
   if(asset.status!==200)return asset;
   const headers=new Headers(asset.headers);
   headers.set('Accept-Ranges','bytes');
   headers.set('X-Content-Type-Options','nosniff');
   headers.set('Referrer-Policy','strict-origin-when-cross-origin');
   headers.set('X-Frame-Options','DENY');
   headers.set('X-Aventra-Hosting','cloudflare-pages');
   headers.set('Cache-Control','public, max-age=0, must-revalidate');
   headers.delete('Content-Encoding');
   if(request.method==='HEAD')return new Response(null,{headers});
   const range=request.headers.get('Range');
   const ifRange=request.headers.get('If-Range');
   const match=range?.match(/^bytes=(\d*)-(\d*)$/);
   if(!match||(!match[1]&&!match[2])||(ifRange&&ifRange!==asset.headers.get('ETag'))){
    return new Response(asset.body,{headers});
   }
   let start=match[1]?Number(match[1]):Math.max(0,size-Number(match[2]));
   let end=match[1]?(match[2]?Math.min(Number(match[2]),size-1):size-1):size-1;
   if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start>=size||start>end||(!match[1]&&Number(match[2])===0)){
    await asset.body?.cancel();
    headers.set('Content-Range',`bytes */${size}`);
    headers.delete('Content-Length');
    return new Response(null,{status:416,headers});
   }
   const reader=asset.body.getReader();
   let offset=0;
   const slice=new ReadableStream({
    async pull(controller){
     while(true){
      const {value,done}=await reader.read();
      if(done){controller.close();return;}
      const next=offset+value.byteLength;
      if(next<=start){offset=next;continue;}
      const part=value.subarray(Math.max(0,start-offset),Math.min(value.byteLength,end+1-offset));
      offset=next;
      if(part.byteLength)controller.enqueue(part);
      if(next>end){controller.close();await reader.cancel();}
      return;
     }
    },
    cancel(reason){return reader.cancel(reason);},
   });
   const length=end-start+1;
   const fixed=new FixedLengthStream(length);
   context.waitUntil(slice.pipeTo(fixed.writable));
   headers.set('Content-Range',`bytes ${start}-${end}/${size}`);
   headers.set('Content-Length',String(length));
   return new Response(fixed.readable,{status:206,headers});
  },
 };
}
