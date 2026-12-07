export type FirstContactPassId='location-anchor'|'subject-reference'|'time-uncertainty';
export type FirstContactReviewState={completed:FirstContactPassId[]};
export const firstContactPassSequence:readonly FirstContactPassId[]=['location-anchor','subject-reference','time-uncertainty'];
const validIds=new Set<string>(firstContactPassSequence);
const details:Record<FirstContactPassId,{title:string;source:string;record:string}>={
 'location-anchor':{title:'LOCATION ANCHOR // CAMERA ROOM',source:'SELECTED FANON DOSSIER SUMMARY // FIRST CONTACT',record:'The selected dossier places Darren Watkins Jr. outside the Camera Room during First Contact. Preserve this location relationship only. The available summary does not describe the room layout, what was visible, or any action at the doorway.'},
 'subject-reference':{title:'SUBJECT REFERENCE // DARREN WATKINS JR.',source:'SELECTED FANON DOSSIER SUMMARY // CREW ROSTER + FIRST CONTACT',record:'The selected fan-created roster lists Darren Watkins Jr. as Flight Engineer. Its First Contact summary places him outside the Camera Room. This pass links only the named crew member, listed role and stated location; it does not establish dialogue, intent, movement or what he witnessed.'},
 'time-uncertainty':{title:'TIME & SEQUENCE LIMIT // UNRESOLVED',source:'SELECTED FANON DOSSIER SUMMARY // INCIDENT CHRONOLOGY',record:'No exact time or complete First Contact sequence is supplied by the selected summary. Preserve both as unresolved. Do not interpolate from the later incident recording timestamp or from the ordering of the dossier headings.'}
};
export function initialFirstContactReview():FirstContactReviewState{return {completed:[]};}
export function restoreFirstContactReview(value:unknown):FirstContactReviewState{if(!value||typeof value!=='object')return initialFirstContactReview();const raw=(value as {completed?:unknown}).completed;if(!Array.isArray(raw))return initialFirstContactReview();const supplied=new Set(raw.filter((id):id is FirstContactPassId=>typeof id==='string'&&validIds.has(id)));const completed:FirstContactPassId[]=[];for(const id of firstContactPassSequence){if(!supplied.has(id))break;completed.push(id);}return {completed};}
export function nextFirstContactPass(state:unknown):FirstContactPassId|null{return firstContactPassSequence[restoreFirstContactReview(state).completed.length]??null;}
export function completeFirstContactPass(state:unknown,id:unknown):FirstContactReviewState{const safe=restoreFirstContactReview(state);if(typeof id!=='string'||nextFirstContactPass(safe)!==id)return safe;return {completed:[...safe.completed,id as FirstContactPassId]};}
export function firstContactPassDetails(id:unknown){return typeof id==='string'&&validIds.has(id)?details[id as FirstContactPassId]:null;}
