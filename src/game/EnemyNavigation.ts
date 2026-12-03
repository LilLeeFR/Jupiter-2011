export type EnemyDoor={side:-1|1;z:number;open:boolean};
export type EnemyWaypoint={x:number;z:number};

/**
 * Routes a searching hostile through an existing open pressure door.
 * It first aligns with the doorway along the transit spine, then crosses
 * the threshold. Closed doors stop the hostile on the corridor side.
 */
export function enemyRouteTarget(enemyX:number,enemyZ:number,playerX:number,playerZ:number,doors:EnemyDoor[]):EnemyWaypoint{
 if(Math.abs(playerX)<=5.2)return {x:playerX,z:playerZ};
 const side=playerX<0?-1:1;
 const door=doors.find(d=>d.side===side&&Math.abs(playerZ-d.z)<=7);
 if(!door)return {x:playerX,z:playerZ};
 if(Math.abs(enemyZ-door.z)>1){
  const corridorX=enemyX*side>0?side*Math.min(Math.abs(enemyX),4.1):0;
  return {x:corridorX,z:door.z};
 }
 if(!door.open)return {x:side*4.1,z:door.z};
 if(enemyX*side<6.2)return {x:side*6.3,z:door.z};
 return {x:playerX,z:playerZ};
}
