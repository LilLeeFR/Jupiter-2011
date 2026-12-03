export const crewDialogue=[
 {id:'capcom-standby',speaker:'Nicholas Stewart',role:'CAPCOM / Flight Director',trigger:'terminal-read',text:'Odyssey Nine, CAPCOM. Telemetry is unstable. Acknowledge when the outbound array is restored.'},
 {id:'case-auxiliary',speaker:'Case D. Baker',role:'Commander',trigger:'auxiliary-restored',text:'Auxiliary bus is responding. Keep the channel open while we bring the rest of the ship back.'},
 {id:'darren-coolant',speaker:'Darren Watkins Jr.',role:'Flight Engineer',trigger:'coolant-restored',text:'Coolant flow is back. Stay clear of the regulator until the pressure settles.'},
 {id:'joseph-life-support',speaker:'Joseph J. Bartolozzi',role:'Science Officer',trigger:'life-support-restored',text:'The signal trace repeats after the relay drops. That is not a normal return.'},
 {id:'forrest-relay',speaker:'Forrest Waldron',role:'Pilot',trigger:'relay-restored',text:'Navigation reference is drifting. I can hold our attitude, but the star solution is not stable.'},
 {id:'mateo-relay',speaker:'Mateo O. Algo',role:'Mission Specialist',trigger:'relay-restored',text:'External scan shows a second return. It does not match the orbital track.'}
] as const;
export type CrewDialogueId=typeof crewDialogue[number]['id'];
export type CrewDialogueRecord=typeof crewDialogue[number];
export function getCrewDialogue(id:CrewDialogueId):CrewDialogueRecord{return crewDialogue.find(line=>line.id===id)??crewDialogue[0];}
export function isCrewDialogueId(value:unknown):value is CrewDialogueId{return typeof value==='string'&&crewDialogue.some(line=>line.id===value);}
export function restoreDialogueSeen(value:unknown):CrewDialogueId[]{if(!Array.isArray(value))return [];return [...new Set(value.filter(isCrewDialogueId))];}
