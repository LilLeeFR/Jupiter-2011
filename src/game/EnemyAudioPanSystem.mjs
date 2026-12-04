const clamp=(v,min,max,fallback=0)=>Number.isFinite(v)?Math.max(min,Math.min(max,v)):fallback;
/** Resolve a bounded stereo pan relative to the player's view yaw. */
export function resolveEnemyAudioPan(playerX,playerZ,enemyX,enemyZ,viewYaw){
 if(![playerX,playerZ,enemyX,enemyZ,viewYaw].every(Number.isFinite))return 0;
 const dx=enemyX-playerX,dz=enemyZ-playerZ;
 if(dx*dx+dz*dz<1e-8)return 0;
 const bearing=Math.atan2(dx,-dz),relative=Math.atan2(Math.sin(bearing-viewYaw),Math.cos(bearing-viewYaw));
 return clamp(Math.sin(relative),-1,1);
}
