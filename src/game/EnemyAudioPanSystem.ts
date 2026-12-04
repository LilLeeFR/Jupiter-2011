const clamp=(v:number,min:number,max:number,fallback=0)=>Number.isFinite(v)?Math.max(min,Math.min(max,v)):fallback;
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
