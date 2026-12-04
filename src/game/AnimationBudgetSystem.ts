export type AnimationTier='near'|'mid'|'far'|'culled';
export type AnimationBudgetState={tier:AnimationTier;elapsed:number};
export type AnimationBudgetResult={state:AnimationBudgetState;tier:AnimationTier;update:boolean;elapsed:number};
const INTERVAL:Record<AnimationTier,number>={near:0,mid:1/30,far:1/15,culled:Infinity};
function tierFor(distance:number,previous:AnimationTier|undefined):AnimationTier{
 if(!Number.isFinite(distance)||distance<0)return 'culled';
 switch(previous){
  case'near':return distance<=16?'near':distance<=30?'mid':distance<=46?'far':'culled';
  case'mid':return distance<=12?'near':distance<=30?'mid':distance<=46?'far':'culled';
  case'far':return distance<=12?'near':distance<=26?'mid':distance<=46?'far':'culled';
  case'culled':return distance<=12?'near':distance<=26?'mid':distance<=42?'far':'culled';
  default:return distance<=14?'near':distance<=28?'mid':distance<=44?'far':'culled';
 }
}
/** Distance-tiered visual update budget. Gameplay simulation must remain outside this scheduler. */
export function advanceAnimationBudget(previous:AnimationBudgetState|undefined,distance:number,delta:number):AnimationBudgetResult{
 const tier=tierFor(distance,previous?.tier);
 const dt=Number.isFinite(delta)&&delta>0?Math.min(delta,.25):0;
 if(tier==='culled')return {state:{tier,elapsed:0},tier,update:false,elapsed:0};
 const reactivated=previous?.tier==='culled';
 const accumulated=reactivated?dt:Math.min(1,(previous?.elapsed??0)+dt);
 const update=reactivated||tier==='near'||accumulated>=INTERVAL[tier];
 return {state:{tier,elapsed:update?0:accumulated},tier,update,elapsed:update?Math.max(dt,accumulated):0};
}
