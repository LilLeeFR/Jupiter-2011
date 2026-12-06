import {getEnemyArchetypeProfile,isEnemyArchetype,type EnemyArchetype} from './EnemyArchetypeSystem.ts';
export type EnemyMode='dormant'|'pursuit'|'search';
export type EnemyAttack='slash'|'lunge';
export type EnemyState={x:number;z:number;archetype:EnemyArchetype;mode:EnemyMode;alert:number;lastKnownX:number;lastKnownZ:number;searchTime:number;searchElapsed:number;attackCooldown:number;attackWindup:number;attackRecovery:number;hideCheckElapsed:number;hideCheckDone:boolean;searchTravelGrace:boolean;attackCount:number};
export type EnemyTick={state:EnemyState;damage:number;visible:boolean;attacking:boolean;attackType:EnemyAttack|null};
export type EnemyMovementTarget={x:number;z:number};
export type EnvironmentalNoise=EnemyMovementTarget&{intensity:number;range?:number};
export const createEnemyState=():EnemyState=>({x:0,z:-69,archetype:'stalker',mode:'dormant',alert:0,lastKnownX:0,lastKnownZ:-69,searchTime:0,searchElapsed:0,attackCooldown:0,attackWindup:0,attackRecovery:0,hideCheckElapsed:0,hideCheckDone:false,searchTravelGrace:false,attackCount:0});
export function advanceEnemy(state:EnemyState,playerX:number,playerZ:number,dt:number,enabled:boolean,flashlightOn:boolean,sightBlocked=false,movementTarget:EnemyMovementTarget|null=null,crouched=false,sprinting=false,hidden=false,noiseLevel=0,hiddenSpot:EnemyMovementTarget|null=null,environmentalNoise:EnvironmentalNoise|null=null,soundTransmission=1):EnemyTick{
 const profile=getEnemyArchetypeProfile(state.archetype),transmission=Number.isFinite(soundTransmission)?Math.max(0,Math.min(1,soundTransmission)):0;
 const step=Math.max(0,Math.min(dt,.1));
 if(!enabled)return {state:{...state,mode:'dormant',alert:0,attackWindup:0,attackRecovery:0},damage:0,visible:false,attacking:false,attackType:null};
 const dx=playerX-state.x,dz=playerZ-state.z,distance=Math.hypot(dx,dz);
 const visualRange=(crouched?(flashlightOn?20:12):(flashlightOn?31:22))*profile.visualMultiplier,visible=!hidden&&!sightBlocked&&distance<=visualRange,noise=Math.max(0,Math.min(1,Math.max(Number.isFinite(noiseLevel)?noiseLevel:0,sprinting&&!crouched?1:0))),hearingRange=(sprinting&&!crouched?14:6+noise*10)*profile.hearingMultiplier,heard=!hidden&&!crouched&&(sprinting||noise>=.35)&&distance<=hearingRange*transmission,environmentDistance=environmentalNoise?Math.hypot(environmentalNoise.x-state.x,environmentalNoise.z-state.z):Infinity,environmentRange=environmentalNoise?Math.max(0,Math.min(30,environmentalNoise.range??(4+Math.max(0,Math.min(1,environmentalNoise.intensity))*13))):0,environmentHeard=!!environmentalNoise&&environmentDistance<=environmentRange&&environmentalNoise.intensity>=.12;
 let alert=visible||heard||environmentHeard?Math.min(2.2,state.alert+step*profile.alertGain*(visible?1:heard?Math.max(.35,noise*.8):Math.max(.3,environmentalNoise!.intensity*.75))):Math.max(0,state.alert-step*.25);
 let mode=state.mode,lastKnownX=state.lastKnownX,lastKnownZ=state.lastKnownZ,searchTime=Math.max(0,state.searchTime-step),searchElapsed=state.searchElapsed,attackCooldown=Math.max(0,state.attackCooldown-step),attackWindup=Math.max(0,state.attackWindup),attackRecovery=Math.max(0,state.attackRecovery-step),x=state.x,z=state.z,damage=0,attacking=false,attackCount=state.attackCount,hideCheckElapsed=state.hideCheckElapsed??0,hideCheckDone=state.hideCheckDone??false,searchTravelGrace=state.searchTravelGrace??false,attackType:EnemyAttack|null=null;
 if(visible){lastKnownX=playerX;lastKnownZ=playerZ;if(alert>=1.6)mode='pursuit';}else if(heard){lastKnownX=playerX;lastKnownZ=playerZ;if(alert>=1.6&&mode==='dormant'){mode='search';const goal=movementTarget??{x:lastKnownX,z:lastKnownZ};searchTime=Math.max(16,Math.min(65,Math.hypot(goal.x-x,goal.z-z)/1.25+16));searchElapsed=0;searchTravelGrace=false;}}else if(environmentHeard&&mode!=='pursuit'){const changedTarget=Math.hypot(environmentalNoise!.x-lastKnownX,environmentalNoise!.z-lastKnownZ)>1.2;lastKnownX=environmentalNoise!.x;lastKnownZ=environmentalNoise!.z;if(mode==='dormant'&&alert>=1.6){mode='search';searchTime=Math.max(16,Math.min(65,environmentDistance/1.25+16));searchElapsed=0;searchTravelGrace=false;}else if(mode==='search'&&changedTarget){searchTime=Math.max(searchTime,Math.max(16,Math.min(65,environmentDistance/1.25+16)));searchElapsed=0;searchTravelGrace=false;}}
 if(mode==='pursuit'&&!visible&&(sightBlocked||hidden||distance>1.45)){mode='search';const goal=movementTarget??{x:lastKnownX,z:lastKnownZ};searchTime=Math.max(16,Math.min(65,Math.hypot(goal.x-x,goal.z-z)/1.25+16));searchElapsed=0;searchTravelGrace=false;}
 if(mode!=='pursuit'){attackWindup=0;attackRecovery=0;}
 if(mode==='pursuit'){
  if(distance>1.35){
   // Follow the navigation system's current safe waypoint instead of steering
   // directly through bulkheads and room obstacles toward the player.
   const route=movementTarget??{x:playerX,z:playerZ},rx=route.x-x,rz=route.z-z,routeDistance=Math.hypot(rx,rz),travel=Math.min(routeDistance,profile.pursuitSpeed*step);
   if(routeDistance>.001){x+=rx/routeDistance*travel;z+=rz/routeDistance*travel;}
   attackWindup=0;attackRecovery=0;
  }
  else if(attackRecovery>0){attacking=true;attackType=(attackCount-1)%2===0?'slash':'lunge';}
  else if(attackCooldown<=0){
   attackType=attackCount%2===0?'slash':'lunge';
   if(attackWindup<=0){attackWindup=attackType==='slash'?.35:.6;attackCount++;attacking=true;}
   else{const active:EnemyAttack=(attackCount-1)%2===0?'slash':'lunge';attackType=active;attackWindup=Math.max(0,attackWindup-step);attacking=true;if(attackWindup<=0){damage=Math.round((active==='slash'?18:24)*profile.attackDamageMultiplier);attackCooldown=active==='slash'?1.4:2.2;attackRecovery=active==='slash'?.32:.55;}}
  }
 }else if(mode==='search'){
  const target=movementTarget??{x:lastKnownX,z:lastKnownZ},sx=target.x-x,sz=target.z-z,sd=Math.hypot(sx,sz);
  if(sd<=.65){searchElapsed=Math.min(65,searchElapsed+step);searchTravelGrace=false;}
  else if(!searchTravelGrace){searchTime=Math.max(searchTime,Math.min(65,sd/1.25+8));searchTravelGrace=true;} // One bounded travel allowance per inspection waypoint prevents both premature expiry and infinite retries.
  const checkingHide=!!hidden&&!!hiddenSpot&&!hideCheckDone&&Math.hypot(hiddenSpot.x-x,hiddenSpot.z-z)<=1.65;
  if(checkingHide){hideCheckElapsed=Math.min(profile.hideInspectionSeconds,hideCheckElapsed+step);if(hideCheckElapsed>=profile.hideInspectionSeconds)hideCheckDone=true;}
  else if(sd>.65){const travel=Math.min(sd,profile.searchSpeed*step);x+=sx/sd*travel;z+=sz/sd*travel;}
  if(visible&&alert>=1.6)mode='pursuit';
  else if(searchTime<=0){mode='dormant';alert=0;}
 }
 return {state:{x,z,archetype:state.archetype,mode,alert,lastKnownX,lastKnownZ,searchTime,searchElapsed,attackCooldown,attackWindup,attackRecovery,hideCheckElapsed,hideCheckDone,searchTravelGrace,attackCount},damage,visible,attacking,attackType};
}

export function restoreEnemyState(value:unknown):EnemyState{
 const fallback=createEnemyState();
 if(!value||typeof value!=='object')return fallback;
 const data=value as Partial<EnemyState>;
 const number=(candidate:unknown,defaultValue:number,min:number,max:number)=>typeof candidate==='number'&&Number.isFinite(candidate)?Math.max(min,Math.min(max,candidate)):defaultValue;
 const mode:EnemyMode=data.mode==='pursuit'||data.mode==='search'||data.mode==='dormant'?data.mode:'dormant';
 return {
  x:number(data.x,fallback.x,-14.35,14.35),
  z:number(data.z,fallback.z,-81.5,9.6),
  archetype:isEnemyArchetype(data.archetype)?data.archetype:'stalker',
  mode,
  alert:number(data.alert,0,0,2.2),
  lastKnownX:number(data.lastKnownX,fallback.lastKnownX,-14.35,14.35),
  lastKnownZ:number(data.lastKnownZ,fallback.lastKnownZ,-81.5,9.6),
  searchTime:number(data.searchTime,0,0,65),
  searchElapsed:number(data.searchElapsed,0,0,65),
  attackCooldown:number(data.attackCooldown,0,0,2.2),
  attackWindup:number(data.attackWindup,0,0,.6),
  attackRecovery:number(data.attackRecovery,0,0,.55),
  hideCheckElapsed:number(data.hideCheckElapsed,0,0,2.25),
  hideCheckDone:typeof data.hideCheckDone==='boolean'?data.hideCheckDone:false,
  searchTravelGrace:typeof data.searchTravelGrace==='boolean'?data.searchTravelGrace:false,
  attackCount:number(data.attackCount,0,0,1000000)
 };
}
