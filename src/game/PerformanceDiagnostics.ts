export type RenderDiagnostics={drawCalls:number;triangles:number;geometries:number;textures:number;visibleChunks:number;chunkTransitions:number;lastChunkTransitionMs:number;activeCorridorLights:number;worldMaterials:number;materialCacheHits:number;instancedBatches:number;instancedMeshes:number;shadowCasters:number;shadowExcluded:number;shadowTotal:number};
export type PerformanceSnapshot=RenderDiagnostics&{samples:number;averageMs:number;p50Ms:number;p95Ms:number;p99Ms:number;maxMs:number;estimatedFps:number};
const finiteNonNegative=(value:number)=>Number.isFinite(value)?Math.max(0,value):0;
const percentile=(sorted:readonly number[],fraction:number)=>sorted.length?sorted[Math.min(sorted.length-1,Math.max(0,Math.ceil(sorted.length*fraction)-1))]:0;

/** Fixed-capacity frame ring. Recording is O(1); sorting/allocation happens only on explicit snapshots. */
export class PerformanceDiagnostics{
 private readonly frames:Float64Array;
 private cursor=0;
 private count=0;
 private totalFrames=0;
 private drawCalls=0;
 private triangles=0;
 private geometries=0;
 private textures=0;
 private visibleChunks=0;
 private chunkTransitions=0;
 private lastChunkTransitionMs=0;
 private activeCorridorLights=0;
 private worldMaterials=0;
 private materialCacheHits=0;
 private instancedBatches=0;
 private instancedMeshes=0;
 private shadowCasters=0;
 private shadowExcluded=0;
 private shadowTotal=0;
 constructor(capacity=240){this.frames=new Float64Array(Math.max(30,Math.min(1800,Math.floor(Number.isFinite(capacity)?capacity:240))));}
 recordFrame(frameMs:number,render:{drawCalls:number;triangles:number;geometries:number;textures:number}):void{
  if(!Number.isFinite(frameMs)||frameMs<=0)return;
  this.frames[this.cursor]=frameMs;this.cursor=(this.cursor+1)%this.frames.length;this.count=Math.min(this.count+1,this.frames.length);this.totalFrames++;
  this.drawCalls=finiteNonNegative(render.drawCalls);this.triangles=finiteNonNegative(render.triangles);this.geometries=finiteNonNegative(render.geometries);this.textures=finiteNonNegative(render.textures);
 }
 recordChunkTransition(durationMs:number,visibleChunks:number):void{this.chunkTransitions++;this.lastChunkTransitionMs=finiteNonNegative(durationMs);this.visibleChunks=Math.floor(finiteNonNegative(visibleChunks));}
 recordLightingState(activeCount:number):void{this.activeCorridorLights=Math.floor(finiteNonNegative(activeCount));}
 recordMaterialCache(uniqueMaterials:number,cacheHits:number,instancedBatches=0,instancedMeshes=0):void{this.worldMaterials=Math.floor(finiteNonNegative(uniqueMaterials));this.materialCacheHits=Math.floor(finiteNonNegative(cacheHits));this.instancedBatches=Math.floor(finiteNonNegative(instancedBatches));this.instancedMeshes=Math.floor(finiteNonNegative(instancedMeshes));}
 recordShadowBudget(casters:number,excluded:number):void{this.shadowCasters=Math.floor(finiteNonNegative(casters));this.shadowExcluded=Math.floor(finiteNonNegative(excluded));this.shadowTotal=this.shadowCasters+this.shadowExcluded;}
 snapshot():PerformanceSnapshot{
  const sorted=Array.from(this.frames.subarray(0,this.count)).sort((a,b)=>a-b);
  let total=0,maxMs=0;for(let i=0;i<this.count;i++){const value=this.frames[i];total+=value;if(value>maxMs)maxMs=value;}
  const averageMs=this.count?total/this.count:0;
  return {samples:this.count,averageMs,p50Ms:percentile(sorted,.5),p95Ms:percentile(sorted,.95),p99Ms:percentile(sorted,.99),maxMs,estimatedFps:averageMs>0?1000/averageMs:0,drawCalls:this.drawCalls,triangles:this.triangles,geometries:this.geometries,textures:this.textures,visibleChunks:this.visibleChunks,chunkTransitions:this.chunkTransitions,lastChunkTransitionMs:this.lastChunkTransitionMs,activeCorridorLights:this.activeCorridorLights,worldMaterials:this.worldMaterials,materialCacheHits:this.materialCacheHits,instancedBatches:this.instancedBatches,instancedMeshes:this.instancedMeshes,shadowCasters:this.shadowCasters,shadowExcluded:this.shadowExcluded,shadowTotal:this.shadowTotal};
 }
 reset():void{this.frames.fill(0);this.cursor=0;this.count=0;this.totalFrames=0;this.drawCalls=0;this.triangles=0;this.geometries=0;this.textures=0;this.visibleChunks=0;this.chunkTransitions=0;this.lastChunkTransitionMs=0;this.activeCorridorLights=0;this.worldMaterials=0;this.materialCacheHits=0;this.instancedBatches=0;this.instancedMeshes=0;this.shadowCasters=0;this.shadowExcluded=0;this.shadowTotal=0;}
 get recordedFrames():number{return this.totalFrames;}
}
export function formatPerformanceSnapshot(s:PerformanceSnapshot):string{
 if(!s.samples)return 'PERFORMANCE DIAGNOSTICS // WAITING FOR SAMPLES';
 return ['PERFORMANCE DIAGNOSTICS // F3 CLOSE',`FRAME MS  AVG ${s.averageMs.toFixed(1)}  P50 ${s.p50Ms.toFixed(1)}  P95 ${s.p95Ms.toFixed(1)}  P99 ${s.p99Ms.toFixed(1)}  MAX ${s.maxMs.toFixed(1)}`,`EST. FPS ${s.estimatedFps.toFixed(1)}  DRAW CALLS ${s.drawCalls}  TRIANGLES ${Math.round(s.triangles).toLocaleString()}`,`GPU RESOURCES  GEO ${s.geometries}  TEX ${s.textures}  VISIBLE CHUNKS ${s.visibleChunks}`,`CHUNK TRANSITIONS ${s.chunkTransitions}  LAST ${s.lastChunkTransitionMs.toFixed(2)} MS`,`ACTIVE CORRIDOR POINT LIGHTS  ${s.activeCorridorLights}`,`WORLD MATERIALS  ${s.worldMaterials}  CACHE REUSES ${s.materialCacheHits}`,`STATIC INSTANCING  ${s.instancedBatches} BATCHES / ${s.instancedMeshes} MESHES`,`STATIC SHADOWS  ${s.shadowCasters} CASTERS / ${s.shadowTotal} BOXES (${s.shadowExcluded} EXCLUDED)`].join('\n');
}
