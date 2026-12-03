export type EnemyDoor={side:-1|1;z:number;open:boolean};
export type EnemyWaypoint={x:number;z:number};

function roomDoor(x:number,z:number,doors:EnemyDoor[]):EnemyDoor|null{
 if(Math.abs(x)<=5.2)return null;
 const side=x<0?-1:1;
 return doors.find(d=>d.side===side&&Math.abs(z-d.z)<=7)??null;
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
  if(Math.abs(enemyZ-enemyDoor.z)>1)return {x:enemyDoor.side*6.3,z:enemyDoor.z};
  if(!enemyDoor.open)return {x:enemyDoor.side*6.3,z:enemyDoor.z};
  return {x:enemyDoor.side*4.1,z:enemyDoor.z};
 }
 if(playerDoor){
  if(Math.abs(enemyZ-playerDoor.z)>1){
   const corridorX=Math.abs(enemyX)<=5.2&&enemyX*playerDoor.side>0?playerDoor.side*Math.min(Math.abs(enemyX),4.1):0;
   return {x:corridorX,z:playerDoor.z};
  }
  if(!playerDoor.open)return {x:playerDoor.side*4.1,z:playerDoor.z};
  if(enemyX*playerDoor.side<6.2)return {x:playerDoor.side*6.3,z:playerDoor.z};
 }
 return {x:playerX,z:playerZ};
}
