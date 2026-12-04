export type EnemyCollisionObstacle={minX:number;maxX:number;minZ:number;maxZ:number};
export type EnemyBounds={minX:number;maxX:number;minZ:number;maxZ:number};
export const ENEMY_HULL_BOUNDS:EnemyBounds={minX:-13.7,maxX:13.7,minZ:-80.8,maxZ:8.9};

/** Swept, axis-separated circle collision for the hostile's ground-plane movement. */
export function resolveEnemyPosition(
 start:{x:number;z:number},
 desired:{x:number;z:number},
 obstacles:readonly EnemyCollisionObstacle[],
 bounds:EnemyBounds=ENEMY_HULL_BOUNDS,
 radius=.38
):{x:number;z:number}{
 if(![start.x,start.z,desired.x,desired.z,radius,bounds.minX,bounds.maxX,bounds.minZ,bounds.maxZ].every(Number.isFinite)||radius<0)return {x:start.x,z:start.z};
 const distance=Math.hypot(desired.x-start.x,desired.z-start.z),steps=Math.max(1,Math.ceil(distance/.18));
 let x=Math.max(bounds.minX+radius,Math.min(bounds.maxX-radius,start.x));
 let z=Math.max(bounds.minZ+radius,Math.min(bounds.maxZ-radius,start.z));
 const blocked=(px:number,pz:number)=>{for(const o of obstacles){if(![o.minX,o.maxX,o.minZ,o.maxZ].every(Number.isFinite)||o.minX>o.maxX||o.minZ>o.maxZ)continue;const closestX=Math.max(o.minX,Math.min(o.maxX,px)),closestZ=Math.max(o.minZ,Math.min(o.maxZ,pz));const dx=px-closestX,dz=pz-closestZ;if(dx*dx+dz*dz<radius*radius-1e-9)return true;}return false;};
 const stepX=(desired.x-start.x)/steps,stepZ=(desired.z-start.z)/steps;
 for(let i=0;i<steps;i++){
  const nx=Math.max(bounds.minX+radius,Math.min(bounds.maxX-radius,x+stepX));
  const nz=Math.max(bounds.minZ+radius,Math.min(bounds.maxZ-radius,z+stepZ));
  if(!blocked(nx,z))x=nx;
  if(!blocked(x,nz))z=nz;
 }
 return {x,z};
}

export type ActiveEnemyCollisionObstacle=EnemyCollisionObstacle&{active:boolean};
/** Combines immutable scenery with the currently active moving-door colliders. */
export function collectEnemyObstacles(
 staticObstacles:readonly EnemyCollisionObstacle[],
 dynamicObstacles:readonly ActiveEnemyCollisionObstacle[]=[],
 output:EnemyCollisionObstacle[]=[]
):EnemyCollisionObstacle[]{
 let count=0;
 const valid=(o:EnemyCollisionObstacle)=>[o.minX,o.maxX,o.minZ,o.maxZ].every(Number.isFinite)&&o.minX<=o.maxX&&o.minZ<=o.maxZ;
 for(const obstacle of staticObstacles)if(valid(obstacle))output[count++]=obstacle;
 for(const obstacle of dynamicObstacles)if(obstacle.active&&valid(obstacle)){
  const slot=output[count];
  if(slot){slot.minX=obstacle.minX;slot.maxX=obstacle.maxX;slot.minZ=obstacle.minZ;slot.maxZ=obstacle.maxZ;}
  else output[count]={minX:obstacle.minX,maxX:obstacle.maxX,minZ:obstacle.minZ,maxZ:obstacle.maxZ};
  count++;
 }
 output.length=count;
 return output;
}
