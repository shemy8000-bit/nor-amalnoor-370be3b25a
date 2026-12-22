/* Runs the reading model off the main thread, so the page never freezes while it thinks (Amr 12-16: text page froze on phones) */
self.onmessage=async e=>{const m=e.data;
 if(m.type==='init'){try{importScripts(m.base+'ort/ort.wasm.min.js',m.base+'engine.js?v='+m.v);ort.env.wasm.wasmPaths=m.base+'ort/';ort.env.wasm.numThreads=self.crossOriginIsolated?Math.max(1,Math.min(4,(navigator.hardwareConcurrency||2)-1)):1;self.thr=ort.env.wasm.numThreads;
  self.sess=await ort.InferenceSession.create(new Uint8Array(m.buf),{executionProviders:['wasm']});postMessage({type:'ready',thr:self.thr})}catch(err){postMessage({type:'fail',err:String(err)})}return}
 if(m.type==='judge'){try{const L=await Noor.run(ort,self.sess,m.x);const r=Noor.judge(L,m.text,m.opts);postMessage({type:'res',id:m.id,r})}catch(err){postMessage({type:'res',id:m.id,err:String(err)})}}};
