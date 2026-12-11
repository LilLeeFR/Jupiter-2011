export type StoryStageId='diagnostics'|'evidence'|'fuse'|'auxiliary'|'coolant'|'life-support'|'relay'|'transmissions'|'pod-record'|'incident-archive'|'first-contact'|'ambush'|'survival'|'investigation'|'complete';
export type StoryPosition={x:number;z:number};
export type StoryGuidance={chapter:number;chapterCount:number;chapterTitle:string;destination:string;instruction:string;direction:string;distance:number|null;target:{x:number;z:number}|null;};

type Destination={name:string;room:string;x:number;z:number;instruction:string};
const destinations:Record<Exclude<StoryStageId,'transmissions'|'investigation'|'complete'>,Destination>={
 diagnostics:{name:'COMMUNICATIONS TERMINAL',room:'TRANSIT SPINE',x:-3.9,z:-3,instruction:'Follow the transit spine to the communications terminal and read its local diagnostics.'},
 evidence:{name:'SEALED EQUIPMENT CASE',room:'CREW QUARTERS ACCESS',x:-2.8,z:-17,instruction:'Continue down the spine and inspect the sealed equipment case beside the crew-quarters access.'},
 fuse:{name:'AUXILIARY FUSE RACK',room:'ENGINEERING',x:11.5,z:-31.5,instruction:'Enter Engineering and locate the auxiliary fuse rack. Replace the failed fuse before restoring the bus.'},
 auxiliary:{name:'ENGINEERING POWER PANEL',room:'ENGINEERING',x:13.8,z:-34,instruction:'Use the engineering power panel to restore auxiliary distribution.'},
 coolant:{name:'COOLANT BYPASS VALVE',room:'ENGINEERING',x:12.1,z:-37.5,instruction:'Find the coolant bypass valve and restore flow. Keep clear of the damaged regulator.'},
 'life-support':{name:'ENGINEERING POWER PANEL',room:'ENGINEERING',x:13.8,z:-34,instruction:'Return to the engineering power panel and stabilize the life-support regulator.'},
 'incident-archive':{name:'INCIDENT RECONSTRUCTION TERMINAL',room:'FORWARD OBSERVATION GALLERY',x:0,z:-104,instruction:'Enter the forward observation gallery and activate the incident reconstruction terminal. Review all 11 source-qualified chronology entries; exact incident times and disputed outcomes remain unresolved.'},
 'first-contact':{name:'FIRST CONTACT ANALYSIS BENCH',room:'FORWARD OBSERVATION GALLERY',x:0,z:-96.1,instruction:'Complete the three ordered First Contact analysis passes at the gallery bench, then review the archive station. The dossier places Darren Watkins Jr. outside the Camera Room but does not document the complete event.'},
 ambush:{name:'AMBUSH / SIGNAL INTERRUPTION STATION',room:'SIGNAL LAB',x:11.2,z:-54,instruction:'Proceed to the Signal Lab and review the Ambush record. Preserve the dossier’s account of Joseph, seven Keis and the communications loss without inventing positions or actions.'},
 survival:{name:'SURVIVAL / ARMORY ARCHIVE STATION',room:'ARMORY',x:-11.2,z:-123,instruction:'Proceed to the lower-deck Armory and review the Survival record. The selected dossier places Case near the armory before the recorded escape-pod departure.'},
 relay:{name:'ENGINEERING POWER PANEL',room:'ENGINEERING',x:13.8,z:-34,instruction:'Return to the engineering power panel and energize the outbound communications relay.'},
 'pod-record':{name:'ESCAPE POD LAUNCH CHECKLIST',room:'ESCAPE POD BAY',x:-12.25,z:-172.65,instruction:'Use the elevator to reach the lower deck, follow the aft service corridor to the Escape Pod Bay, and preserve the clipped launch-checklist fragment. It documents preparation; it is not a second launch record.'}
};
const recordings=[
 {id:'quarters-01',name:'CREW QUARTERS VOICE NOTE',room:'CREW QUARTERS',x:-8,z:-9},
 {id:'navigation-01',name:'NAVIGATION MAINTENANCE NOTE',room:'NAVIGATION',x:8,z:-9},
 {id:'medical-01',name:'MEDICAL BAY INCIDENT REPORT',room:'MEDICAL BAY',x:-8,z:-31},
 {id:'signal-01',name:'UNSENT ENGINEERING TRANSMISSION',room:'SIGNAL LAB',x:8,z:-53}
] as const;
const chapters:Record<StoryStageId,{chapter:number;title:string}>={
 diagnostics:{chapter:1,title:'RECOVERY SIGNAL'},
 evidence:{chapter:1,title:'RECOVERY SIGNAL'},
 fuse:{chapter:2,title:'RESTORE THE VESSEL'},
 auxiliary:{chapter:2,title:'RESTORE THE VESSEL'},
 coolant:{chapter:2,title:'RESTORE THE VESSEL'},
 'life-support':{chapter:2,title:'RESTORE THE VESSEL'},
 relay:{chapter:3,title:'OPEN THE CHANNEL'},
 transmissions:{chapter:4,title:'CREW RECORDS'},
 'pod-record':{chapter:4,title:'CREW RECORDS'},
 'incident-archive':{chapter:5,title:'INCIDENT RECONSTRUCTION'},
 'first-contact':{chapter:5,title:'INCIDENT RECONSTRUCTION'},
 ambush:{chapter:5,title:'INCIDENT RECONSTRUCTION'},
 survival:{chapter:5,title:'INCIDENT RECONSTRUCTION'},
 investigation:{chapter:5,title:'INCIDENT RECONSTRUCTION'},
 complete:{chapter:5,title:'INCIDENT RECONSTRUCTION'}
};
function directionCue(dx:number,dz:number,yaw:number):string{
 const raw=Math.atan2(dx,-dz)-yaw,angle=Math.atan2(Math.sin(raw),Math.cos(raw)),degrees=angle*180/Math.PI,absolute=Math.abs(degrees);
 if(absolute<22.5)return 'AHEAD';
 if(absolute<67.5)return degrees<0?'AHEAD / PORT':'AHEAD / STARBOARD';
 if(absolute<112.5)return degrees<0?'PORT':'STARBOARD';
 if(absolute<157.5)return degrees<0?'BEHIND / PORT':'BEHIND / STARBOARD';
 return 'BEHIND';
}
function distanceTo(position:StoryPosition,target:StoryPosition):number{
 return Math.hypot(target.x-position.x,target.z-position.z);
}
export type PostgameGuidanceState={unlocked:boolean;galleryPowerComplete:boolean;recovered:readonly string[];evidenceComplete?:boolean;chronologyComplete?:boolean;debriefStep?:'evidence'|'chronology'|'assessment'|'closing';debriefComplete?:boolean};
const postgameDestinations=[
 {id:'window-log',name:'OBSERVATION JOURNAL',room:'FORWARD OBSERVATION GALLERY',x:-3.35,z:-90,instruction:'Preserve the observation journal and compare it with the recovered flight record.'},
 {id:'flight-recorder',name:'FORWARD FLIGHT RECORDER',room:'FORWARD OBSERVATION GALLERY',x:3.25,z:-93,instruction:'Recover the surviving flight-recorder buffer and preserve its missing interval.'},
 {id:'crew-memorial',name:'UNSENT CREW MEMORIAL',room:'FORWARD OBSERVATION GALLERY',x:0,z:-86.5,instruction:'Review and preserve the unfinished crew memorial without assigning unverified outcomes.'},
 {id:'signal-echo',name:'CACHED RETURN-PULSE TRACE',room:'FORWARD OBSERVATION GALLERY',x:3.25,z:-99,instruction:'Recover the cached return-pulse trace. Its origin remains unverified.'}
] as const;
export function resolveStoryGuidance(stage:StoryStageId,position:StoryPosition,recoveredRecordingIds:readonly string[]=[],yaw=0,postgame?:PostgameGuidanceState,firstContactReviewComplete=false):StoryGuidance{
 const safePosition={x:Number.isFinite(position?.x)?position.x:0,z:Number.isFinite(position?.z)?position.z:0};
 const safeYaw=Number.isFinite(yaw)?yaw:0;
 const chapter=chapters[stage];
 if(stage==='complete'||stage==='investigation'){
  if(postgame?.unlocked===true){
   if(postgame.galleryPowerComplete!==true){const target={x:-3.25,z:-97},distance=distanceTo(safePosition,target);return {chapter:chapter.chapter,chapterCount:5,chapterTitle:chapter.title,destination:'OBSERVATION ARRAY POWER CONSOLE',instruction:'Proceed to the forward observation gallery. Isolate, route and stabilize the array before recovering its final cached trace.',direction:directionCue(target.x-safePosition.x,target.z-safePosition.z,safeYaw),distance,target};}
   const next=postgameDestinations.find(item=>!postgame.recovered.includes(item.id));
   if(next){const target={x:next.x,z:next.z},distance=distanceTo(safePosition,target);return {chapter:chapter.chapter,chapterCount:5,chapterTitle:chapter.title,destination:next.name,instruction:'Preserve the remaining post-incident archive fragment in the '+next.room+'. '+next.instruction,direction:directionCue(target.x-safePosition.x,target.z-safePosition.z,safeYaw),distance,target};}
   return {chapter:chapter.chapter,chapterCount:5,chapterTitle:chapter.title,destination:'FINAL RECOVERY ARCHIVE',instruction:'All four post-incident fragments are preserved. The selected campaign record is complete; the final epilogue is available from the last archive entry.',direction:'ARCHIVE COMPLETE',distance:null,target:null};
  }
  if(postgame){
   if(postgame.evidenceComplete!==true)return {chapter:chapter.chapter,chapterCount:5,chapterTitle:chapter.title,destination:'INVESTIGATION EVIDENCE BOARD',instruction:'Open the investigation board and verify that the maintenance case and all four crew transmissions are preserved as five separate evidence files.',direction:'REVIEW REQUIRED',distance:null,target:null};
   if(postgame.chronologyComplete!==true)return {chapter:chapter.chapter,chapterCount:5,chapterTitle:chapter.title,destination:'MISSION CHRONOLOGY ARCHIVE',instruction:'Open the mission chronology and review every one of its 11 source-qualified entries. The chronology is not complete until every entry is marked reviewed.',direction:'11 ENTRIES REQUIRED',distance:null,target:null};
   const reviewStep=postgame.debriefStep??'evidence';
   if(reviewStep==='evidence')return {chapter:chapter.chapter,chapterCount:5,chapterTitle:chapter.title,destination:'FINAL DEBRIEF // EVIDENCE PRESERVATION',instruction:'Open the investigation board and enter the final debrief. Review the evidence-preservation statement before continuing.',direction:'DEBRIEF STEP 1 / 4',distance:null,target:null};
   if(reviewStep==='chronology')return {chapter:chapter.chapter,chapterCount:5,chapterTitle:chapter.title,destination:'FINAL DEBRIEF // RECONSTRUCTED CHRONOLOGY',instruction:'Continue the final debrief and review the reconstructed chronology. Keep conflicting timestamps and unresolved outcomes explicitly uncertain.',direction:'DEBRIEF STEP 2 / 4',distance:null,target:null};
   if(reviewStep==='assessment')return {chapter:chapter.chapter,chapterCount:5,chapterTitle:chapter.title,destination:'FINAL DEBRIEF // INVESTIGATOR ASSESSMENT',instruction:'Review the selected hypothesis and its counter-indicators. The assessment is an interpretation, not a confirmed explanation.',direction:'DEBRIEF STEP 3 / 4',distance:null,target:null};
   if(reviewStep==='closing')return {chapter:chapter.chapter,chapterCount:5,chapterTitle:chapter.title,destination:'FINAL DEBRIEF // SEAL REPORT',instruction:'Review the closing statement and seal the final report. This unlocks the post-incident observation archive.',direction:'DEBRIEF STEP 4 / 4',distance:null,target:null};
   return {chapter:chapter.chapter,chapterCount:5,chapterTitle:chapter.title,destination:'FINAL DEBRIEF',instruction:'Complete and seal the final debrief to unlock the post-incident archive.',direction:'DEBRIEF REQUIRED',distance:null,target:null};
  }
  return {chapter:chapter.chapter,chapterCount:5,chapterTitle:chapter.title,destination:'INCIDENT TIMELINE / CREW ARCHIVE',instruction:'The recovery systems and crew transmissions are complete. Finish the evidence review, chronology and final debrief to unlock the post-incident archive.',direction:'ARCHIVE ACCESS',distance:null,target:null};
 }
 if(stage==='transmissions'){
  const next=recordings.filter(record=>!recoveredRecordingIds.includes(record.id)).map(record=>({...record,distance:distanceTo(safePosition,record)})).sort((a,b)=>a.distance-b.distance)[0];
  if(!next)return {chapter:chapter.chapter,chapterCount:5,chapterTitle:chapter.title,destination:'INCIDENT TIMELINE / CREW ARCHIVE',instruction:'All listed transmissions are recovered. Review the incident timeline and crew archive.',direction:'ARCHIVE ACCESS',distance:null,target:null};
  return {chapter:chapter.chapter,chapterCount:5,chapterTitle:chapter.title,destination:next.name,instruction:'Recover '+next.name+' in '+next.room+'. Preserve it as a separate crew account; compare its wording with the other recovered transmissions rather than treating the partial files as one confirmed sequence. '+(recoveredRecordingIds.length)+' of '+recordings.length+' listed transmissions are already preserved.',direction:directionCue(next.x-safePosition.x,next.z-safePosition.z,safeYaw),distance:next.distance,target:{x:next.x,z:next.z}};
 }
 const target=stage==='first-contact'&&firstContactReviewComplete?{name:'FIRST CONTACT ARCHIVE STATION',room:'FORWARD OBSERVATION GALLERY',x:3.15,z:-101.2,instruction:'The three analysis passes are preserved. Review the source-qualified First Contact reconstruction at the archive station; the exact time and complete sequence remain unknown.'}:destinations[stage];
 const distance=distanceTo(safePosition,target);
 return {chapter:chapter.chapter,chapterCount:5,chapterTitle:chapter.title,destination:target.name,instruction:target.instruction,direction:directionCue(target.x-safePosition.x,target.z-safePosition.z,safeYaw),distance,target:{x:target.x,z:target.z}};
}
