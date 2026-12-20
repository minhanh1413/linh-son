/* Atlas viewer shared by the standalone art proof; no save or battle state. */
(function (root) {
  "use strict";
  const cache = new Map();
  const clipCache = new WeakMap();
  function validated(clip) {
    if (!clip || typeof clip !== "object") throw new TypeError("clip required");
    if (clipCache.has(clip)) return clipCache.get(clip);
    const { cols, rows, row, ms, loop = false, cell = 128, pivot = [64,64], end = "hold" } = clip;
    const frames = clip.frames ? [...clip.frames] : Array.from({length: cols}, (_, i) => i);
    if (![cols,rows,cell].every(x=>Number.isInteger(x)&&x>=1) || !Number.isInteger(row)
        || row < 0 || row >= rows || !(Number.isFinite(ms)&&ms>0) || !frames.length
        || frames.some(x=>!Number.isInteger(x)||x<0||x>=cols)
        || pivot.length !== 2 || pivot.some(x=>!Number.isFinite(x)||x<0||x>cell)
        || !["remove","hold","idle"].includes(end)) throw new RangeError("invalid atlas clip");
    const frameMs = clip.frameMs == null ? null : [...clip.frameMs];
    if(frameMs && (frameMs.length!==frames.length || frameMs.some(n=>!Number.isFinite(n)||n<=0) ||
      Math.abs(frameMs.reduce((a,b)=>a+b,0)-ms)>0.0001))throw new RangeError("invalid frame durations");
    const c = {cols,rows,row,ms,loop,frames,frameMs,cell,pivot:[...pivot],end};
    clipCache.set(clip,c);
    return c;
  }
  function sampleClip(clip, elapsedMs) {
    const c = validated(clip);
    const elapsed = Number.isFinite(elapsedMs) ? Math.max(0, elapsedMs) : 0;
    const cycles = elapsed/c.ms;
    const done = !c.loop && cycles >= 1;
    const u = c.loop ? cycles % 1 : Math.min(cycles,1);
    let index = Math.min(c.frames.length-1,Math.floor(u*c.frames.length));
    if(c.frameMs&&!done){
      let remain=u*c.ms;
      index=0;
      while(index<c.frameMs.length-1&&remain>=c.frameMs[index])remain-=c.frameMs[index++];
    }
    if (done && c.end === "idle") index = 0;
    return {row:c.row,col:c.frames[index],index,done,visible:!(done && c.end==="remove")};
  }
  function paintCanvas(ctx, img, clip, frame, x, y, size, flip = false) {
    if (!img || !frame.visible || !(size > 0)) return false;
    const c = validated(clip), scale = size/c.cell;
    ctx.save(); ctx.translate(x,y);
    if (flip) ctx.scale(-1,1);
    ctx.drawImage(img,c.cell*frame.col,c.cell*frame.row,c.cell,c.cell,-c.pivot[0]*scale,-c.pivot[1]*scale,size,size);
    ctx.restore();
    return true;
  }
  function paintDomFrame(node, clip, frame, size, flip = false) {
    const c=validated(clip); const [px,py]=c.pivot.map(n=>100*n/c.cell);
    node.hidden = !frame.visible;
    node.style.animation = "none";
    node.style.backgroundSize = `${c.cols*size}px ${c.rows*size}px`;
    node.style.backgroundPosition = `${-frame.col*size}px ${-frame.row*size}px`;
    node.style.transformOrigin = `${px}% ${py}%`;
    node.style.transform = flip ? "scaleX(-1)" : "";
  }
  function load(url) {
    if (root.LinhLoad) return root.LinhLoad.load('Đang tải hoạt ảnh',[url]).then(images=>images[0]);
    if (cache.has(url)) return cache.get(url);
    const p = new Promise((resolve,reject)=>{const img = new Image();img.onload=()=>resolve(img);img.onerror=()=>reject(new Error("Atlas not loaded: "+url));img.src=url;});
    cache.set(url,p);
    p.catch(()=>cache.delete(url));
    return p;
  }
  const api={sampleClip,paintCanvas,paintDomFrame,load};
  if(typeof module!=="undefined" && module.exports) module.exports=api;
  else Object.defineProperty(root,"LinhAnimation",{value:api,configurable:true});
})(typeof globalThis !== "undefined" ? globalThis : this);
