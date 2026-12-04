export type EnemyAudioCue='step'|'vent'|'search'|'pursuit'|'windup'|'impact'|'breath';
export type EnemyAudioInput={dt:number;mode:'dormant'|'pursuit'|'search';moving:boolean;speed:number;insideVent:boolean;attacking:boolean;attackType:'slash'|'lunge'|null;attackWindup:number;attackRecovery:number;distance:number;occluded:boolean};
export type EnemyAudioState={mode:EnemyAudioInput['mode'];stepClock:number;ventClock:number;searchClock:number;breathClock:number;previousWindup:number;previousRecovery:number;previousAttackType:EnemyAudioInput['attackType']};
export type EnemyAudioEvent={cue:EnemyAudioCue;gain:number;attackType:'slash'|'lunge'|null;occluded:boolean};
export const initialEnemyAudioState=():EnemyAudioState=>({mode:'dormant',stepClock:0,ventClock:0,searchClock:0,breathClock:0,previousWindup:0,previousRecovery:0,previousAttackType:null});
const clamp=(v:number,min:number,max:number,fallback=0)=>Number.isFinite(v)?Math.max(min,Math.min(max,v)):fallback;
export function advanceEnemyAudio(previous:EnemyAudioState,input:EnemyAudioInput):{state:EnemyAudioState;events:EnemyAudioEvent[]}{
 const dt=clamp(input.dt,0,.1),speed=clamp(input.speed,0,3),distance=clamp(input.distance,0,1000,1000),windup=clamp(input.attackWindup,0,.6),recovery=clamp(input.attackRecovery,0,.55),gain=clamp(1/(1+distance*.075),.12,1),events:EnemyAudioEvent[]=[];
 let stepClock=Math.max(0,previous.stepClock-dt),ventClock=Math.max(0,previous.ventClock-dt),searchClock=Math.max(0,previous.searchClock-dt),breathClock=Math.max(0,previous.breathClock-dt);
 const emit=(cue:EnemyAudioCue,scale=1,attackType:EnemyAudioInput['attackType']=null)=>events.push({cue,gain:clamp(gain*scale*(input.occluded?.42:1),0,1),attackType,occluded:input.occluded});
 if(input.mode!==previous.mode){if(input.mode==='pursuit')emit('pursuit',1.15);else if(input.mode==='search'){emit('search',.72);searchClock=7.5;}}
 if(input.moving&&speed>.18&&input.mode!=='dormant'){
  if(input.insideVent){if(ventClock<=0){emit('vent',.7);ventClock=.46;}}
  else if(stepClock<=0){emit('step',clamp(speed/1.65,.45,1));stepClock=clamp(.62-speed*.13,.34,.62);}
 }
 if(input.mode==='search'&&searchClock<=0){emit('search',.38);searchClock=7.5;}
 if(input.mode==='pursuit'&&breathClock<=0){emit('breath',.3);breathClock=5.2;}
 if(windup>previous.previousWindup+.04){emit('windup',input.attackType==='lunge'?1:.72,input.attackType); }
 if(previous.previousWindup>0&&windup<=0&&recovery>0){emit('impact',input.attackType==='lunge'?1:.75,input.attackType??previous.previousAttackType);}
 return {state:{mode:input.mode,stepClock,ventClock,searchClock,breathClock,previousWindup:windup,previousRecovery:recovery,previousAttackType:input.attackType},events};
}

/** Resolve a bounded stereo pan for a hostile relative to the player's view direction.
 * Three.js camera yaw zero faces -Z; positive pan places the cue to the listener's right.
 */
export function resolveEnemyAudioPan(playerX:number,playerZ:number,enemyX:number,enemyZ:number,viewYaw:number):number{
 if(![playerX,playerZ,enemyX,enemyZ,viewYaw].every(Number.isFinite))return 0;
 const dx=enemyX-playerX,dz=enemyZ-playerZ;
 if(dx*dx+dz*dz<1e-8)return 0;
 const bearing=Math.atan2(dx,-dz),relative=Math.atan2(Math.sin(bearing-viewYaw),Math.cos(bearing-viewYaw));
 return clamp(Math.sin(relative),-1,1);
}
