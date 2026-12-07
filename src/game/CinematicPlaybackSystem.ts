export function advanceCinematicElapsed(elapsed:number,dt:number,speechPending:boolean,duration=12):number{
 const safeDuration=Number.isFinite(duration)?Math.max(0,duration):12;
 const safeElapsed=Number.isFinite(elapsed)?Math.max(0,Math.min(safeDuration,elapsed)):0;
 if(speechPending===true)return safeElapsed;
 const safeDt=Number.isFinite(dt)?Math.max(0,Math.min(.05,dt)):0;
 return Math.min(safeDuration,safeElapsed+safeDt);
}
