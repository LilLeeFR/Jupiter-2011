export type CutsceneId='mission-planning'|'crew-announcement'|'launch-and-orbit'|'recovery-opening'|'maintenance-case-review'|'life-support-stable'|'relay-return'|'archive-reconstruction'|'incident-reconstruction'|'first-contact-reconstruction'|'ambush-reconstruction'|'survival-reconstruction'|'final-archive-ending';
export type CutsceneSpeaker='nicholas'|'case'|'joseph'|'forrest';
export type CutsceneKeyframe={at:number;position:readonly [number,number,number];lookAt:readonly [number,number,number]};
export type CutsceneCue={at:number;speaker:CutsceneSpeaker;title:string;text:string};
const cutsceneSpeakerLabels:Record<CutsceneSpeaker,string>={case:'CASE D. BAKER',forrest:'FORREST WALDRON',joseph:'JOSEPH J. BARTOLOZZI',nicholas:'NICHOLAS STEWART'};
export function cutsceneSpeakerLabel(speaker:CutsceneSpeaker):string{return cutsceneSpeakerLabels[speaker];}
export type CutsceneDefinition={id:CutsceneId;duration:number;label:string;keyframes:readonly CutsceneKeyframe[];cues:readonly CutsceneCue[]};
export type CutsceneSample={progress:number;position:{x:number;y:number;z:number};lookAt:{x:number;y:number;z:number};cue:CutsceneCue|null;cueIndex:number};
export const cutsceneCatalog:readonly CutsceneDefinition[]=[
 {id:'mission-planning',duration:8,label:'SELECTED FANON DOSSIER // PLANNING 2009',keyframes:[{at:0,position:[0,1.7,4.8],lookAt:[0,.2,-4]},{at:2.5,position:[-1.2,1.35,2],lookAt:[-2,.2,-6]},{at:5.5,position:[1.1,1.05,-1.2],lookAt:[1,.2,-8]},{at:8,position:[0,0,0],lookAt:[0,.2,-5]}],cues:[{at:.2,speaker:'nicholas',title:'PLANNING ENTRY // 2009-02-04',text:'The selected fan-created dossier dates mission planning to February 4, 2009. This is a date in that account, not an independently verified mission record.'},{at:4,speaker:'case',title:'ARCHIVE LIMIT // PLANNING FILE',text:'Keep the planning file intact. The surviving summary gives us a date, not every decision made that day.'}]},
 {id:'crew-announcement',duration:8,label:'SELECTED FANON DOSSIER // CREW ANNOUNCEMENT 2010',keyframes:[{at:0,position:[0,1.7,4.6],lookAt:[0,.2,-4]},{at:2.5,position:[1.25,1.35,1.8],lookAt:[2,.2,-6]},{at:5.5,position:[-1.1,1.05,-1.1],lookAt:[-1,.2,-8]},{at:8,position:[0,0,0],lookAt:[0,.2,-5]}],cues:[{at:.2,speaker:'nicholas',title:'CREW ANNOUNCEMENT // 2010-11-29',text:'November 29, 2010: the selected dossier lists the five-person flight crew. Nicholas Stewart remains ground-side in the flight-director role.'},{at:4,speaker:'case',title:'ROSTER PRESERVATION // SOURCE QUALIFIED',text:'Names and roles are preserved as that dossier records them. This reconstruction is original adaptation dialogue, not source audio.'}]},
 {id:'launch-and-orbit',duration:9,label:'SELECTED FANON DOSSIER // LAUNCH AND JUPITER ORBIT 2011',keyframes:[{at:0,position:[0,1.8,5],lookAt:[0,.2,-4]},{at:2.5,position:[-1.4,1.45,1.8],lookAt:[-2,.2,-6]},{at:6,position:[1.2,1.1,-1.5],lookAt:[1,.2,-8]},{at:9,position:[0,0,0],lookAt:[0,.2,-5]}],cues:[{at:.2,speaker:'nicholas',title:'LAUNCH // 2011-03-23',text:'March 23, 2011: launch. The selected fanon dossier records this as the departure date.'},{at:3.2,speaker:'forrest',title:'JUPITER ORBIT // 2011-03-26',text:'The same account dates arrival in Jupiter orbit to March 26. No additional transit events are supplied in this reconstruction.'},{at:6.4,speaker:'nicholas',title:'NEXT FILE // INCIDENT RECORD',text:'The chronology now advances toward the Callisto incident entry. Its three named beats have no supplied exact times.'}]},
 {id:'recovery-opening',duration:10,label:'RECOVERED FLIGHT RECORD // 2016',keyframes:[
  {at:0,position:[0,1.6,1.2],lookAt:[0,.1,-4]},
  {at:4,position:[-1.1,1.2,-2],lookAt:[-2.4,.2,-5.5]},
  {at:7,position:[-2.2,.65,-4],lookAt:[-3.9,.2,-3]},
  {at:10,position:[0,0,0],lookAt:[-3.9,.2,-3]}
 ],cues:[
  {at:.25,speaker:'nicholas',title:'RECOVERY FILE // JT-2011-01',text:'This is the recovered Odyssey Nine flight record. The source file is incomplete. Preserve the original sequence.'},
  {at:3.7,speaker:'nicholas',title:'RECORDER STATUS // PARTIAL',text:'The surviving diagnostics do not establish what happened to every crew member. Do not treat an unanswered signal as proof.'},
  {at:7.1,speaker:'nicholas',title:'RECOVERY OPERATOR // BEGIN',text:'Start with the local communications terminal. Record what the ship can verify.'}
 ]},
 {id:'maintenance-case-review',duration:7,label:'MAINTENANCE CASE // EVIDENCE PRESERVED',keyframes:[
  {at:0,position:[0,1.6,3.8],lookAt:[0,.2,-3]},
  {at:2.5,position:[-1,1.25,1.2],lookAt:[-2,.2,-5]},
  {at:5,position:[1,.9,-1.5],lookAt:[-3,.2,-7]},
  {at:7,position:[0,0,0],lookAt:[-2,.2,-4]}
 ],cues:[
  {at:.25,speaker:'nicholas',title:'MAINTENANCE PACKET // RECOVERED',text:'The maintenance packet is intact. Preserve its original sensor values before comparing it with later records.'},
  {at:3.5,speaker:'nicholas',title:'EVIDENCE LIMIT // CAUSE UNCONFIRMED',text:'The packet documents a discrepancy and a request to retain raw readings. It does not identify the cause.'}
 ]},
 {id:'life-support-stable',duration:7,label:'RECOVERY SYSTEMS // STABLE',keyframes:[
  {at:0,position:[0,1.7,4.2],lookAt:[0,1,-3]},
  {at:2.5,position:[1.2,1.3,1.6],lookAt:[-1,1,-5]},
  {at:5,position:[-.8,1,-1.1],lookAt:[1,1,-7]},
  {at:7,position:[0,0,0],lookAt:[0,1,-4]}
 ],cues:[
  {at:.25,speaker:'nicholas',title:'LIFE SUPPORT // STABLE',text:'Auxiliary distribution, coolant flow and life support are responding. The recovery systems are stable.'},
  {at:3.6,speaker:'nicholas',title:'INCIDENT CAUSE // STILL UNKNOWN',text:'A stable ship is not an explanation. Keep the original fault readings separate and open the outbound channel only when ready.'}
 ]},
 {id:'relay-return',duration:8,label:'OUTBOUND ARRAY // RETURN TRACE',keyframes:[
  {at:0,position:[0,1.5,4.5],lookAt:[0,1,-3]},
  {at:3,position:[1.6,1.35,1.5],lookAt:[-1,1,-5]},
  {at:5.5,position:[-.8,1.05,-1.2],lookAt:[1,1,-7]},
  {at:8,position:[0,0,0],lookAt:[0,1,-4]}
 ],cues:[
  {at:.25,speaker:'joseph',title:'SCIENCE // RAW RETURN',text:'The relay is receiving a second return. Keep it separate from the outbound test.'},
  {at:3.8,speaker:'forrest',title:'FLIGHT // NAVIGATION',text:'The filtered heading is moving. I am preserving the uncorrected reference.'},
  {at:6.4,speaker:'joseph',title:'UNRESOLVED SIGNAL',text:'We have a repeatable trace. We do not have a confirmed source.'}
 ]},
 {id:'incident-reconstruction',duration:12,label:'SELECTED FANON DOSSIER // INCIDENT REVIEW',keyframes:[
  {at:0,position:[0,1.7,4.6],lookAt:[0,.2,-4]},
  {at:3,position:[-1.5,1.35,1.7],lookAt:[-2,.2,-7]},
  {at:6,position:[1.4,1.15,-1.2],lookAt:[2,.2,-9]},
  {at:9,position:[-.7,.9,-3.4],lookAt:[-1,.2,-8]},
  {at:12,position:[0,0,0],lookAt:[0,.2,-5]}
 ],cues:[
  {at:.2,speaker:'nicholas',title:'FIRST CONTACT // TIME NOT GIVEN',text:'The selected Fanon dossier places Darren Watkins Jr. outside the Camera Room during First Contact. It does not supply an exact time or a complete sequence.'},
  {at:3.2,speaker:'nicholas',title:'AMBUSH // VERSION-DEPENDENT',text:'The same dossier describes Joseph J. Bartolozzi and a group of seven Keis, followed by a loss of communications. These details belong to this fan-created branch.'},
  {at:6.2,speaker:'nicholas',title:'SURVIVAL // SELECTED DOSSIER',text:'The selected account places Case D. Baker near the armory, then records an escape-pod departure. This is the ending used by this adaptation.'},
  {at:9.2,speaker:'nicholas',title:'RECORD LIMIT // UNRESOLVED',text:'Forrest and Darren are listed as presumed dead, Mateo as missing, and Joseph as disputed. The dossier contradictions remain unresolved; these are not verified real events.'}
 ]},
 {id:'archive-reconstruction',duration:9,label:'INCIDENT FILE // RECONSTRUCTION',keyframes:[
  {at:0,position:[0,1.8,4.8],lookAt:[0,.2,-4]},
  {at:3,position:[-1.4,1.4,1.6],lookAt:[-2,.2,-7]},
  {at:6,position:[1.3,1.1,-1],lookAt:[2,.2,-9]},
  {at:9,position:[0,0,0],lookAt:[0,.2,-5]}
 ],cues:[
  {at:.2,speaker:'case',title:'COMMAND // SURVIVING RECORD',text:'Keep the original logs together. A missing entry is not an answer.'},
  {at:3.7,speaker:'nicholas',title:'GROUND CONTROL // FILE REVIEW',text:'The dossier records First Contact, Ambush and Survival as separate beats. Exact times are not supplied.'},
  {at:6.8,speaker:'nicholas',title:'FINAL REVIEW // UNCERTAINTY PRESERVED',text:'One ending is selected for this adaptation. The disputed details remain disputed.'}
 ]},
 {id:'final-archive-ending',duration:10,label:'FINAL RECOVERY REPORT // ARCHIVE SEALED',keyframes:[
  {at:0,position:[0,1.7,4.8],lookAt:[0,.2,-4]},
  {at:3,position:[-1.3,1.35,1.5],lookAt:[-2,.2,-7]},
  {at:6.5,position:[1.1,1.05,-1.2],lookAt:[1,.2,-9]},
  {at:10,position:[0,0,0],lookAt:[0,.2,-5]}
 ],cues:[
  {at:.2,speaker:'nicholas',title:'FINAL RECOVERY REPORT // COMPLETE',text:'All four post-incident fragments are preserved. The recovery record is complete, and the selected campaign ending is now sealed.'},
  {at:3.2,speaker:'nicholas',title:'SELECTED DOSSIER // ONE ENDING',text:'This adaptation records Case D. Baker escaping in the pod. It does not create alternate survivor outcomes or convert disputed crew statuses into confirmed deaths.'},
  {at:6.6,speaker:'nicholas',title:'RETURN PULSE // ORIGIN UNRESOLVED',text:'The final trace remains unauthenticated. Preserve the recording. Do not answer it.'},
  {at:8.7,speaker:'nicholas',title:'ARCHIVE STATUS // CLOSED TO NEW CLAIMS',text:'The report is sealed. The evidence remains available for review, but no unsupported explanation will be added.'}
 ]}

 ,{id:'first-contact-reconstruction',duration:8,label:'INCIDENT REVIEW // FIRST CONTACT // TIME NOT GIVEN',keyframes:[
  {at:0,position:[-2.8,1.55,4.4],lookAt:[-2.8,.3,-3.5]},
  {at:2.5,position:[-3.6,1.25,1.3],lookAt:[-3.1,.3,-5.5]},
  {at:5.5,position:[-2.2,1.05,-1.4],lookAt:[-2.5,.3,-7]},
  {at:8,position:[0,0,0],lookAt:[0,.2,-5]}
 ],cues:[
  {at:.2,speaker:'nicholas',title:'FIRST CONTACT // TIME NOT GIVEN',text:'The selected dossier names First Contact as the opening incident beat and places Darren Watkins Jr. outside the Camera Room. It does not provide an exact time or a complete sequence.'},
  {at:4.1,speaker:'nicholas',title:'RECORD LIMIT // FIRST CONTACT',text:'This reconstruction preserves only the location and role stated in the dossier. It does not invent what was said, what was seen, or what happened inside the room.'}
 ]},
 {id:'ambush-reconstruction',duration:9,label:'INCIDENT REVIEW // AMBUSH // VERSION-DEPENDENT',keyframes:[
  {at:0,position:[2.8,1.65,4.6],lookAt:[2.8,.25,-4]},
  {at:2.8,position:[1.4,1.3,1.4],lookAt:[3.4,.25,-6]},
  {at:6,position:[3.5,1.05,-1.7],lookAt:[1.6,.25,-8]},
  {at:9,position:[0,0,0],lookAt:[0,.2,-5]}
 ],cues:[
  {at:.2,speaker:'nicholas',title:'AMBUSH // VERSION-DEPENDENT',text:'The selected fanon dossier describes Joseph J. Bartolozzi and a group of seven Keis in the Ambush beat. This is the account preserved by this adaptation, not a verified event.'},
  {at:4.4,speaker:'nicholas',title:'COMMUNICATIONS // LOSS RECORDED',text:'The dossier summary records a loss of communications after this beat. It does not establish the precise actions, positions, or timing, so this reconstruction adds none.'}
 ]},
 {id:'survival-reconstruction',duration:9,label:'INCIDENT REVIEW // SURVIVAL // SELECTED DOSSIER',keyframes:[
  {at:0,position:[-1.8,1.55,4.5],lookAt:[-1.8,.25,-4]},
  {at:2.8,position:[-2.9,1.25,1.4],lookAt:[-2.5,.25,-6]},
  {at:6,position:[-1.2,1.05,-1.8],lookAt:[-1.6,.25,-8]},
  {at:9,position:[0,0,0],lookAt:[0,.2,-5]}
 ],cues:[
  {at:.2,speaker:'nicholas',title:'SURVIVAL // CASE D. BAKER',text:'The selected dossier places Case D. Baker near the armory during the Survival beat, then records an escape-pod departure.'},
  {at:4.2,speaker:'case',title:'OUTCOME // SINGLE SELECTED ENDING',text:'This adaptation follows the dossier’s one selected outcome: Case escapes in the pod. No alternate survivor route is created.'},
  {at:7,speaker:'nicholas',title:'OTHER CREW // STATUS UNRESOLVED',text:'Forrest and Darren remain listed as presumed dead, Mateo as missing, and Joseph as disputed. These labels are preserved without converting uncertainty into confirmed outcomes.'}
 ]},
];
export function isCutsceneId(value:unknown):value is CutsceneId{return typeof value==='string'&&cutsceneCatalog.some(item=>item.id===value);}
export function getCutscene(id:CutsceneId):CutsceneDefinition{return cutsceneCatalog.find(item=>item.id===id)!;}
export function sampleCutscene(id:CutsceneId,elapsed:number):CutsceneSample{
 const scene=getCutscene(id),time=Number.isFinite(elapsed)?Math.max(0,Math.min(scene.duration,elapsed)):0;
 let index=0;while(index<scene.keyframes.length-2&&scene.keyframes[index+1].at<time)index++;
 const a=scene.keyframes[index],b=scene.keyframes[Math.min(index+1,scene.keyframes.length-1)],span=Math.max(.0001,b.at-a.at),raw=Math.max(0,Math.min(1,(time-a.at)/span)),t=raw*raw*(3-2*raw);
 const mix=(x:number,y:number)=>x+(y-x)*t,position={x:mix(a.position[0],b.position[0]),y:mix(a.position[1],b.position[1]),z:mix(a.position[2],b.position[2])},lookAt={x:mix(a.lookAt[0],b.lookAt[0]),y:mix(a.lookAt[1],b.lookAt[1]),z:mix(a.lookAt[2],b.lookAt[2])};
 let cueIndex=-1;for(let i=0;i<scene.cues.length;i++)if(scene.cues[i].at<=time)cueIndex=i;
 return {progress:time/scene.duration,position,lookAt,cue:cueIndex>=0?scene.cues[cueIndex]:null,cueIndex};
}
