export type EnemyDoor={side:-1|1;z:number;open:boolean};
export type EnemyWaypoint={x:number;z:number};

// The open leaf and its collision margin narrow the usable threshold. Requiring
// close alignment prevents the hostile from scraping the hinge-side doorframe.
const DOORWAY_ALIGNMENT_TOLERANCE=.35;

function roomDoor(x:number,z:number,doors:EnemyDoor[]):EnemyDoor|null{
 if(Math.abs(x)<=5.2)return null;
 const side=x<0?-1:1;
 let nearest:EnemyDoor|null=null,nearestDistance=Infinity;
 for(const door of doors){const distance=Math.abs(z-door.z);if(door.side===side&&distance<=7&&distance<nearestDistance){nearest=door;nearestDistance=distance;}}
 return nearest;
}

/**
 * Routes a searching hostile through pressure doors instead of cutting
 * diagonally through bulkheads. Closed doors are hard navigation barriers.
 */
export function enemyRouteTarget(enemyX:number,enemyZ:number,playerX:number,playerZ:number,doors:EnemyDoor[]):EnemyWaypoint{
 const enemyDoor=roomDoor(enemyX,enemyZ,doors);
 const playerDoor=roomDoor(playerX,playerZ,doors);
 const sameRoom=!!enemyDoor&&!!playerDoor&&enemyDoor.side===playerDoor.side&&Math.abs(enemyDoor.z-playerDoor.z)<1;
 if(sameRoom)return {x:playerX,z:playerZ};
 if(enemyDoor){
  if(Math.abs(enemyZ-enemyDoor.z)>DOORWAY_ALIGNMENT_TOLERANCE)return {x:enemyDoor.side*6.3,z:enemyDoor.z};
  if(!enemyDoor.open)return {x:enemyDoor.side*6.3,z:enemyDoor.z};
  return {x:enemyDoor.side*4.1,z:enemyDoor.z};
 }
 if(playerDoor){
  if(Math.abs(enemyZ-playerDoor.z)>DOORWAY_ALIGNMENT_TOLERANCE){
   const corridorX=Math.abs(enemyX)<=5.2&&enemyX*playerDoor.side>0?playerDoor.side*Math.min(Math.abs(enemyX),4.1):0;
   return {x:corridorX,z:playerDoor.z};
  }
  if(!playerDoor.open)return {x:playerDoor.side*4.1,z:playerDoor.z};
  if(enemyX*playerDoor.side<6.2)return {x:playerDoor.side*6.3,z:playerDoor.z};
 }
 return {x:playerX,z:playerZ};
}


export type EnemyObstacle={minX:number;maxX:number;minZ:number;maxZ:number};

/** Returns a safe corner waypoint when a small piece of room dressing blocks a route. */
export function enemyObstacleWaypoint(enemyX:number,enemyZ: number,target:EnemyWaypoint,obstacles:EnemyObstacle[]):EnemyWaypoint{
 const dx=target.x-enemyX,dz=target.z-enemyZ,lengthSq=dx*dx+dz*dz;
 if(lengthSq<.01)return target;
 const intersects=(box:EnemyObstacle,ax:number,az:number,bx:number,bz:number)=>{
  const vx=bx-ax,vz=bz-az;let low=0,high=1;
  for(const [origin,delta,min,max] of [[ax,vx,box.minX-.48,box.maxX+.48],[az,vz,box.minZ-.48,box.maxZ+.48]] as const){
   if(Math.abs(delta)<1e-8){if(origin<min||origin>max)return false;continue;}
   let a=(min-origin)/delta,b=(max-origin)/delta;if(a>b)[a,b]=[b,a];low=Math.max(low,a);high=Math.min(high,b);if(low>high)return false;
  }
  return high>=.025&&low<=.98;
 };
 const blocked=obstacles.filter(o=>enemyX<o.maxX+.48&&enemyX>o.minX-.48&&enemyZ<o.maxZ+.48&&enemyZ>o.minZ-.48?false:intersects(o,enemyX,enemyZ,target.x,target.z));
 if(!blocked.length)return target;
 blocked.sort((a,b)=>{
  const projection=(o:EnemyObstacle)=>{const cx=(o.minX+o.maxX)/2,cz=(o.minZ+o.maxZ)/2;return ((cx-enemyX)*dx+(cz-enemyZ)*dz)/lengthSq;};
  return projection(a)-projection(b);
 });
 const obstacle=blocked[0],pad=.62;
 const corners:EnemyWaypoint[]=[
  {x:obstacle.minX-pad,z:obstacle.minZ-pad},
  {x:obstacle.minX-pad,z:obstacle.maxZ+pad},
  {x:obstacle.maxX+pad,z:obstacle.minZ-pad},
  {x:obstacle.maxX+pad,z:obstacle.maxZ+pad}
 ];
 const candidates=corners.filter(p=>p.x>=-13.7&&p.x<=13.7&&p.z>=-180.8&&p.z<=8.9&&!obstacles.some(o=>o!==obstacle&&p.x>o.minX-.5&&p.x<o.maxX+.5&&p.z>o.minZ-.5&&p.z<o.maxZ+.5));
 if(!candidates.length)return target;
 candidates.sort((a,b)=>{
  const da=Math.hypot(a.x-enemyX,a.z-enemyZ)+Math.hypot(target.x-a.x,target.z-a.z);
  const db=Math.hypot(b.x-enemyX,b.z-enemyZ)+Math.hypot(target.x-b.x,target.z-b.z);
  return da-db;
 });
 return candidates[0];
}


/**
 * Creates a deterministic sweep around the last known player position.
 * Each perimeter leg lasts long enough for the hostile to travel to its waypoint; the sweep expands after four legs.
 */
export function enemySearchWaypoint(lastX:number,lastZ:number,elapsedSeconds:number,doors:EnemyDoor[]=[]):EnemyWaypoint{
 const elapsed=Math.max(0,Math.min(65,Number.isFinite(elapsedSeconds)?elapsedSeconds:0));
 const boundedX=Math.max(-13.7,Math.min(13.7,lastX)),boundedZ=Math.max(-80.8,Math.min(8.9,lastZ));
 // First inspect the bounded last-known position before widening the sweep.
 if(elapsed<1.2)return {x:boundedX,z:boundedZ};
 const sweepElapsed=elapsed-1.2;
 const phase=Math.floor((sweepElapsed+1e-6)/6.5)%8;
 const radius=1.8+Math.min(4.2,Math.floor((sweepElapsed+1e-6)/26)*1.4);
 const offsets:EnemyWaypoint[]=[
  {x:radius,z:0},{x:radius,z:radius*.65},{x:0,z:radius},
  {x:-radius,z:radius*.65},{x:-radius,z:0},{x:-radius,z:-radius*.65},
  {x:0,z:-radius},{x:radius,z:-radius*.65}
 ];
 const seed=Math.abs(Math.round(lastX*3)+Math.round(lastZ*5))%4;
 const offset=offsets[(phase+seed*2)%8];
 const rotate=seed===1?{x:-offset.z,z:offset.x}:seed===2?{x:-offset.x,z:-offset.z}:seed===3?{x:offset.z,z:-offset.x}:offset;
 let x=Math.max(-13.7,Math.min(13.7,boundedX+rotate.x)),z=Math.max(-80.8,Math.min(8.9,boundedZ+rotate.z));
 const room=roomDoor(boundedX,boundedZ,doors);
 if(room){x=room.side===1?Math.max(5.8,Math.min(13.7,x)):Math.max(-13.7,Math.min(-5.8,x));z=Math.max(room.z-6.4,Math.min(room.z+6.4,z));}
 else if(Math.abs(lastX)<=5.2)x=Math.max(-4.6,Math.min(4.6,x));
 return {x,z};
}


/** Visibility-graph route around multiple static rectangular obstacles. */
export function enemyPathWaypoint(enemyX:number,enemyZ:number,target:EnemyWaypoint,obstacles:EnemyObstacle[]):EnemyWaypoint{
 if(![enemyX,enemyZ,target.x,target.z].every(Number.isFinite))return {x:Number.isFinite(target.x)?target.x:enemyX,z:Number.isFinite(target.z)?target.z:enemyZ};
 if(Math.hypot(target.x-enemyX,target.z-enemyZ)<.08)return target;
 // Ignore malformed rectangles and distant scenery before constructing the visibility graph.
 // The corridor envelope keeps obstacles that may block a modest detour, not only the direct ray.
 const minX=Math.min(enemyX,target.x)-3,maxX=Math.max(enemyX,target.x)+3,minZ=Math.min(enemyZ,target.z)-3,maxZ=Math.max(enemyZ,target.z)+3;
 const relevant=obstacles.filter(o=>[o.minX,o.maxX,o.minZ,o.maxZ].every(Number.isFinite)&&o.minX<=o.maxX&&o.minZ<=o.maxZ&&o.maxX>=minX&&o.minX<=maxX&&o.maxZ>=minZ&&o.minZ<=maxZ);
 const pad=.58;let destination={x:target.x,z:target.z};
 const containing=relevant.filter(o=>destination.x>=o.minX-pad*.72&&destination.x<=o.maxX+pad*.72&&destination.z>=o.minZ-pad*.72&&destination.z<=o.maxZ+pad*.72);
 if(containing.length){
  // A target may sit inside intersecting props. Consider the outer corners of every
  // containing rectangle, then reject any candidate still inside any other obstacle.
  const candidates=containing.flatMap(o=>[
   {x:o.minX-pad,z:o.minZ-pad},{x:o.minX-pad,z:o.maxZ+pad},
   {x:o.maxX+pad,z:o.minZ-pad},{x:o.maxX+pad,z:o.maxZ+pad}
  ]).filter(p=>p.x>=-13.7&&p.x<=13.7&&p.z>=-180.8&&p.z<=8.9&&!relevant.some(q=>p.x>=q.minX-pad*.5&&p.x<=q.maxX+pad*.5&&p.z>=q.minZ-pad*.5&&p.z<=q.maxZ+pad*.5));
  candidates.sort((a,b)=>Math.hypot(a.x-target.x,a.z-target.z)-Math.hypot(b.x-target.x,b.z-target.z));
  if(candidates.length)destination=candidates[0];
 }
 const nodes:EnemyWaypoint[]=[{x:enemyX,z:enemyZ},destination];
 for(const o of relevant)for(const p of [{x:o.minX-pad,z:o.minZ-pad},{x:o.minX-pad,z:o.maxZ+pad},{x:o.maxX+pad,z:o.minZ-pad},{x:o.maxX+pad,z:o.maxZ+pad}])if(p.x>=-13.7&&p.x<=13.7&&p.z>=-180.8&&p.z<=8.9&&!relevant.some(q=>q!==o&&p.x>q.minX-.12&&p.x<q.maxX+.12&&p.z>q.minZ-.12&&p.z<q.maxZ+.12))nodes.push(p);
 const clear=(a:EnemyWaypoint,b:EnemyWaypoint)=>{
  const dx=b.x-a.x,dz=b.z-a.z;
  for(const o of relevant){const minX=o.minX-pad*.72,maxX=o.maxX+pad*.72,minZ=o.minZ-pad*.72,maxZ=o.maxZ+pad*.72;let lo=0,hi=1;
   for(const [origin,delta,min,max] of [[a.x,dx,minX,maxX],[a.z,dz,minZ,maxZ]] as const){if(Math.abs(delta)<1e-8){if(origin<min||origin>max){lo=1;hi=0;break;}continue;}let t0=(min-origin)/delta,t1=(max-origin)/delta;if(t0>t1)[t0,t1]=[t1,t0];lo=Math.max(lo,t0);hi=Math.min(hi,t1);}
   if(hi>=Math.max(lo,0)+1e-6&&hi>1e-5&&lo<.99999)return false;
  }return true;
 };
 const dist=nodes.map(()=>Infinity),prev=nodes.map(()=>-1),used=nodes.map(()=>false);dist[0]=0;
 for(let n=0;n<nodes.length;n++){let at=-1;for(let i=0;i<nodes.length;i++)if(!used[i]&&(at<0||dist[i]<dist[at]))at=i;if(at<0||!Number.isFinite(dist[at]))break;if(at===1)break;used[at]=true;
  for(let j=1;j<nodes.length;j++){if(used[j]||j===at||!clear(nodes[at],nodes[j]))continue;const cost=dist[at]+Math.hypot(nodes[j].x-nodes[at].x,nodes[j].z-nodes[at].z);if(cost<dist[j]){dist[j]=cost;prev[j]=at;}}
 }
 if(!Number.isFinite(dist[1]))return enemyObstacleWaypoint(enemyX,enemyZ,destination,relevant);
 let step=1,guard=0;while(prev[step]!==0&&prev[step]!==-1&&guard++<nodes.length)step=prev[step];
 return prev[1]===-1?destination:nodes[step];
}


export type EnemyVentRoute={start:EnemyWaypoint;end:EnemyWaypoint};
/** Routes a hostile to the nearest real vent hatch before allowing movement inside the duct. */
export function enemyVentWaypoint(enemyX:number,enemyZ:number,target:EnemyWaypoint,vent:EnemyVentRoute,doors:EnemyDoor[]):EnemyWaypoint{
 const inVent=(x:number,z:number)=>Math.abs(x-vent.start.x)<=.72&&z<=Math.max(vent.start.z,vent.end.z)&&z>=Math.min(vent.start.z,vent.end.z);
 const targetInVent=inVent(target.x,target.z);
 if(!targetInVent)return enemyRouteTarget(enemyX,enemyZ,target.x,target.z,doors);
 if(inVent(enemyX,enemyZ))return target;
 const startDistance=Math.hypot(enemyX-vent.start.x,enemyZ-vent.start.z);
 const endDistance=Math.hypot(enemyX-vent.end.x,enemyZ-vent.end.z);
 const hatch=startDistance<=endDistance?vent.start:vent.end;
 if(Math.hypot(enemyX-hatch.x,enemyZ-hatch.z)<.9)return target;
 return enemyRouteTarget(enemyX,enemyZ,hatch.x,hatch.z,doors);
}


/** Faces the hostile along its resolved movement vector, falling back to its intended target when stationary. */
export function enemyFacingWaypoint(previous:EnemyWaypoint,current:EnemyWaypoint,fallback:EnemyWaypoint):EnemyWaypoint{
 if(![previous.x,previous.z,current.x,current.z,fallback.x,fallback.z].every(Number.isFinite))return {x:current.x,z:current.z};
 const dx=current.x-previous.x,dz=current.z-previous.z;
 if(Math.hypot(dx,dz)<.015)return fallback;
 return {x:current.x+dx,z:current.z+dz};
}


/** Smoothly turns a ground-plane actor toward its target using the shortest yaw arc. */
export function enemyTurnYaw(currentYaw:number,origin:EnemyWaypoint,target:EnemyWaypoint,dt:number,turnRate=7):number{
 if(![currentYaw,origin.x,origin.z,target.x,target.z,dt,turnRate].every(Number.isFinite)||dt<=0||turnRate<=0)return currentYaw;
 const dx=target.x-origin.x,dz=target.z-origin.z;
 if(Math.hypot(dx,dz)<.001)return currentYaw;
 const desired=Math.atan2(dx,dz);
 const delta=Math.atan2(Math.sin(desired-currentYaw),Math.cos(desired-currentYaw));
 const blend=1-Math.exp(-Math.min(dt,.1)*turnRate);
 const next=currentYaw+delta*blend;
 return Math.atan2(Math.sin(next),Math.cos(next));
}
