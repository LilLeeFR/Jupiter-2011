export function interactionVisible(targetDistance:number,blockerDistances:readonly number[],epsilon=.08):boolean{
 if(!Number.isFinite(targetDistance)||targetDistance<0)return false;
 if(!Number.isFinite(epsilon)||epsilon<0)return false;
 for(const distance of blockerDistances){
  if(!Number.isFinite(distance)||distance<0)continue;
  if(distance<targetDistance-epsilon)return false;
 }
 return true;
}
