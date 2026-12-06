export type RoomLightingTier='emergency'|'auxiliary'|'stable';
export type RoomLightingProfile={tier:RoomLightingTier;intensity:number;emergencyTint:number};
const finite=(value:unknown)=>typeof value==='boolean'?value:false;
/** Resolves static room-light targets from restored ship power, not from per-frame state. */
export function resolveRoomLighting(auxiliaryOnline:unknown,lifeSupportOnline:unknown):RoomLightingProfile{
 if(!finite(auxiliaryOnline))return {tier:'emergency',intensity:2.35,emergencyTint:.72};
 if(!finite(lifeSupportOnline))return {tier:'emergency',intensity:2.35,emergencyTint:.72};
 if(!auxiliaryOnline)return {tier:'emergency',intensity:2.35,emergencyTint:.72};
 if(!lifeSupportOnline)return {tier:'auxiliary',intensity:6.1,emergencyTint:.16};
 return {tier:'stable',intensity:10.5,emergencyTint:0};
}
