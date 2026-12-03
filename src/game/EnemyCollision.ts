export type EnemyCollisionObstacle={minX:number;maxX:number;minZ:number;maxZ:number};
export type EnemyBounds={minX:number;maxX:number;minZ:number;maxZ:number};
export const ENEMY_HULL_BOUNDS:EnemyBounds={minX:-13.7,maxX:13.7,minZ:-80.8,maxZ:8.9};

/** Swept, axis-separated circle collision for the hostile's ground-plane movement. */
export function resolveEnemyPosition(
 start:{x:number;z:number},
 desired:{x:number;z:number},
 obstacles:EnemyCollisionObstacle[],
 bounds:EnemyBounds=ENEMY_HULL_BOUNDS,
 radius=.38
):{x:number;z:number}{
 if(![start.x,start.z,desired.x,desired.z,radius,bounds.minX,bounds.maxX,bounds.minZ,bounds.maxZ].every(Number.isFinite)||radius<0)return {x:start.x,z:start.z};
 const valid=obstacles.filter(o=>[o.minX,o.maxX,o.minZ,o.maxZ].every(Number.isFinite)&&o.minX<=o.maxX&&o.minZ<=o.maxZ);
 const distance=Math.hypot(desired.x-start.x,desired.z-start.z),steps=Math.max(1,Math.ceil(distance/.18));
 let x=Math.max(bounds.minX+radius,Math.min(bounds.maxX-radius,start.x));
 let z=Math.max(bounds.minZ+radius,Math.min(bounds.maxZ-radius,start.z));
 const blocked=(px:number,pz:number)=>valid.some(o=>px>=o.minX-radius&&px<=o.maxX+radius&&pz>=o.minZ-radius&&pz<=o.maxZ+radius);
 for(let i=1;i<=steps;i++){
  const t=i/steps,tx=start.x+(desired.x-start.x)*t,tz=start.z+(desired.z-start.z)*t;
  const nx=Math.max(bounds.minX+radius,Math.min(bounds.maxX-radius,tx));
  const nz=Math.max(bounds.minZ+radius,Math.min(bounds.maxZ-radius,tz));
  if(!blocked(nx,z))x=nx;
  if(!blocked(x,nz))z=nz;
 }
 return {x,z};
}
