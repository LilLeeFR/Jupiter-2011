import {roomInspectionEntries,type RoomInspectionState,restoreRoomInspection} from './RoomInspectionSystem.ts';
export type InspectionWaypoint={id:string;title:string;room:string;x:number;z:number;distance:number;direction:string};
const stationPositions:Record<string,{x:number;z:number}>={
 'armory-rack-audit':{x:-12.25,z:-128.65},
 'cargo-restraint-audit':{x:12.25,z:-128.65},
 'security-buffer-audit':{x:-12.25,z:-150.65},
 'airlock-seal-audit':{x:12.25,z:-150.65},
 'escape-pod-checklist':{x:-12.25,z:-172.65},
 'auxiliary-bus-audit':{x:12.25,z:-172.65}
};
function direction(dx:number,dz:number,yaw:number){
 const angle=Math.atan2(Math.sin(Math.atan2(dx,-dz)-yaw),Math.cos(Math.atan2(dx,-dz)-yaw))*180/Math.PI,abs=Math.abs(angle);
 if(abs<22.5)return 'AHEAD';
 if(abs<67.5)return angle<0?'AHEAD / PORT':'AHEAD / STARBOARD';
 if(abs<112.5)return angle<0?'PORT':'STARBOARD';
 if(abs<157.5)return angle<0?'BEHIND / PORT':'BEHIND / STARBOARD';
 return 'BEHIND';
}
export function resolveRoomInspectionWaypoint(state:RoomInspectionState,position:{x:number;z:number},yaw=0):InspectionWaypoint|null{
 const safe=restoreRoomInspection(state),x=Number.isFinite(position?.x)?position.x:0,z=Number.isFinite(position?.z)?position.z:0,heading=Number.isFinite(yaw)?yaw:0;
 const remaining=roomInspectionEntries.filter(entry=>!safe.inspected.includes(entry.id)).map(entry=>{const target=stationPositions[entry.id],dx=target.x-x,dz=target.z-z;return {id:entry.id,title:entry.title,room:entry.room,x:target.x,z:target.z,distance:Math.hypot(dx,dz),direction:Math.hypot(dx,dz)<=.75?'AT LOCATION':direction(dx,dz,heading)};}).sort((a,b)=>a.distance-b.distance);
 return remaining[0]??null;
}
export function inspectionSurveyVisible(position:{x:number;z:number},auxiliaryOnline:boolean):boolean{
 return auxiliaryOnline===true&&Number.isFinite(position?.z)&&position.z<=-110&&position.z>=-180;
}
export function inspectionSurveySummary(state:RoomInspectionState){
 const inspected=restoreRoomInspection(state).inspected.length,total=roomInspectionEntries.length;
 return {inspected,total,complete:inspected===total,label:inspected===total?'LOWER-DECK SURVEY COMPLETE':inspected+'/'+total+' LOWER-DECK INSPECTIONS'};
}
