export type PerformanceTier='low'|'balanced'|'high';
export type DeviceProfileInput={cores?:number;memoryGb?:number;coarsePointer?:boolean;viewportPixels?:number;devicePixelRatio?:number};
export type PerformanceProfile={tier:PerformanceTier;pixelRatio:number;shadows:boolean;antialias:boolean;maxPixelCount:number};
export type PerformanceGovernorState={tier:PerformanceTier;slowFrames:number;fastFrames:number;sampleCount:number};
const tierRank:Record<PerformanceTier,number>={low:0,balanced:1,high:2};
export function selectPerformanceProfile(input:DeviceProfileInput):PerformanceProfile{
 const cores=Number.isFinite(input.cores)?Math.max(1,input.cores!):4;
 const memory=Number.isFinite(input.memoryGb)?Math.max(.5,input.memoryGb!):4;
 const pixels=Number.isFinite(input.viewportPixels)?Math.max(0,input.viewportPixels!):0;
 const dpr=Number.isFinite(input.devicePixelRatio)?Math.max(1,input.devicePixelRatio!):1;
 let tier:PerformanceTier='high';
 if(cores<=4||memory<=4||pixels>4_800_000)tier='low';
 else if(cores<=8||memory<=8||input.coarsePointer||pixels>2_800_000)tier='balanced';
 const settings:Record<PerformanceTier,Omit<PerformanceProfile,'tier'>>={
  low:{pixelRatio:Math.min(1,dpr),shadows:false,antialias:false,maxPixelCount:1_800_000},
  balanced:{pixelRatio:Math.min(1.25,dpr),shadows:false,antialias:false,maxPixelCount:2_800_000},
  high:{pixelRatio:Math.min(1.5,dpr),shadows:true,antialias:true,maxPixelCount:4_800_000}
 };
 return {tier,...settings[tier]};
}
export const initialPerformanceGovernor=(tier:PerformanceTier):PerformanceGovernorState=>({tier,slowFrames:0,fastFrames:0,sampleCount:0});
export function samplePerformanceGovernor(state:PerformanceGovernorState,frameMs:number):PerformanceGovernorState{
 if(!Number.isFinite(frameMs)||frameMs<0)return state;
 const slow=frameMs>30?state.slowFrames+2:frameMs>22?state.slowFrames+1:Math.max(0,state.slowFrames-1);
 const fast=frameMs<14?state.fastFrames+1:0;
 let tier=state.tier;
 if(slow>=24&&tier!=='low')tier=tier==='high'?'balanced':'low';
 else if(fast>=600&&tier!=='high')tier=tier==='low'?'balanced':'high';
 return {tier,slowFrames:tier!==state.tier?0:Math.min(60,slow),fastFrames:tier!==state.tier?0:Math.min(900,fast),sampleCount:state.sampleCount+1};
}
export function profileForTier(tier:PerformanceTier,devicePixelRatio=1):PerformanceProfile{
 const safeDpr=Number.isFinite(devicePixelRatio)?Math.max(1,devicePixelRatio):1;
 return tier==='low'?{tier,pixelRatio:Math.min(1,safeDpr),shadows:false,antialias:false,maxPixelCount:1_800_000}:tier==='balanced'?{tier,pixelRatio:Math.min(1.25,safeDpr),shadows:false,antialias:false,maxPixelCount:2_800_000}:{tier,pixelRatio:Math.min(1.5,safeDpr),shadows:true,antialias:true,maxPixelCount:4_800_000};
}
export function interactionVisibleFromHits(targetDistance:number,hits:readonly {distance:number;object?:unknown}[],targetObject:unknown,epsilon=.08):boolean{
 if(!Number.isFinite(targetDistance)||targetDistance<0||!Number.isFinite(epsilon)||epsilon<0)return false;
 for(const hit of hits){if(hit.object===targetObject)continue;if(Number.isFinite(hit.distance)&&hit.distance>=0&&hit.distance<targetDistance-epsilon)return false;}
 return true;
}
