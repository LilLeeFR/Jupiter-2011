export type DoorTogglePlan={
 ok:boolean;
 opening:boolean;
 rotationY:number;
 colliderActive:boolean;
 reason?:'invalid-state'|'invalid-angle'|'occupied';
};

export function doorIsOpen(rotationY:number):boolean{
 return Number.isFinite(rotationY)&&Math.abs(rotationY)>=.8;
}

export function resolveDoorToggle(rotationY:number,openAngle:number,thresholdOccupied:boolean):DoorTogglePlan{
 if(!Number.isFinite(rotationY))return {ok:false,opening:false,rotationY:0,colliderActive:true,reason:'invalid-state'};
 if(!Number.isFinite(openAngle)||Math.abs(openAngle)<.8)return {ok:false,opening:false,rotationY,colliderActive:!doorIsOpen(rotationY),reason:'invalid-angle'};
 const opening=!doorIsOpen(rotationY);
 if(!opening&&thresholdOccupied)return {ok:false,opening,rotationY,colliderActive:false,reason:'occupied'};
 return {ok:true,opening,rotationY:opening?openAngle:0,colliderActive:!opening};
}
