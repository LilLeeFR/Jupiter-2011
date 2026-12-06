export type StoryStageId='diagnostics'|'evidence'|'fuse'|'auxiliary'|'coolant'|'life-support'|'relay'|'transmissions'|'complete';
export type StoryPosition={x:number;z:number};
export type StoryGuidance={chapter:number;chapterCount:number;chapterTitle:string;destination:string;instruction:string;direction:string;distance:number|null;target:{x:number;z:number}|null;};

type Destination={name:string;room:string;x:number;z:number;instruction:string};
const destinations:Record<Exclude<StoryStageId,'transmissions'|'complete'>,Destination>={
 diagnostics:{name:'COMMUNICATIONS TERMINAL',room:'TRANSIT SPINE',x:-3.9,z:-3,instruction:'Follow the transit spine to the communications terminal and read its local diagnostics.'},
 evidence:{name:'SEALED EQUIPMENT CASE',room:'CREW QUARTERS ACCESS',x:-2.8,z:-17,instruction:'Continue down the spine and inspect the sealed equipment case beside the crew-quarters access.'},
 fuse:{name:'AUXILIARY FUSE RACK',room:'ENGINEERING',x:11.5,z:-31.5,instruction:'Enter Engineering and locate the auxiliary fuse rack. Replace the failed fuse before restoring the bus.'},
 auxiliary:{name:'ENGINEERING POWER PANEL',room:'ENGINEERING',x:13.8,z:-34,instruction:'Use the engineering power panel to restore auxiliary distribution.'},
 coolant:{name:'COOLANT BYPASS VALVE',room:'ENGINEERING',x:12.1,z:-37.5,instruction:'Find the coolant bypass valve and restore flow. Keep clear of the damaged regulator.'},
 'life-support':{name:'ENGINEERING POWER PANEL',room:'ENGINEERING',x:13.8,z:-34,instruction:'Return to the engineering power panel and stabilize the life-support regulator.'},
 relay:{name:'ENGINEERING POWER PANEL',room:'ENGINEERING',x:13.8,z:-34,instruction:'Return to the engineering power panel and energize the outbound communications relay.'}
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
 complete:{chapter:5,title:'INCIDENT RECONSTRUCTION'}
};
function directionCue(dx:number,dz:number):string{
 const horizontal=Math.abs(dx),forward=Math.abs(dz);
 if(horizontal<1.25&&dz< -1.25)return 'AHEAD';
 if(horizontal<1.25&&dz>1.25)return 'BEHIND';
 if(forward<1.25&&dx< -1.25)return 'PORT';
 if(forward<1.25&&dx>1.25)return 'STARBOARD';
 if(dz<0)return dx<0?'AHEAD / PORT':'AHEAD / STARBOARD';
 if(dz>0)return dx<0?'BEHIND / PORT':'BEHIND / STARBOARD';
 return 'NEARBY';
}
function distanceTo(position:StoryPosition,target:StoryPosition):number{
 return Math.hypot(target.x-position.x,target.z-position.z);
}
export function resolveStoryGuidance(stage:StoryStageId,position:StoryPosition,recoveredRecordingIds:readonly string[]=[]):StoryGuidance{
 const chapter=chapters[stage];
 if(stage==='complete')return {chapter:chapter.chapter,chapterCount:5,chapterTitle:chapter.title,destination:'INCIDENT TIMELINE / CREW ARCHIVE',instruction:'The current recovery objectives are complete. Review the incident timeline and recovered crew archive to reconstruct the record.',direction:'ARCHIVE ACCESS',distance:null,target:null};
 if(stage==='transmissions'){
  const next=recordings.filter(record=>!recoveredRecordingIds.includes(record.id)).map(record=>({...record,distance:distanceTo(position,record)})).sort((a,b)=>a.distance-b.distance)[0];
  if(!next)return {chapter:chapter.chapter,chapterCount:5,chapterTitle:chapter.title,destination:'INCIDENT TIMELINE / CREW ARCHIVE',instruction:'All listed transmissions are recovered. Review the incident timeline and crew archive.',direction:'ARCHIVE ACCESS',distance:null,target:null};
  return {chapter:chapter.chapter,chapterCount:5,chapterTitle:chapter.title,destination:next.name,instruction:'Recover the remaining crew transmissions. The next recorder is in '+next.room+'.',direction:directionCue(next.x-position.x,next.z-position.z),distance:next.distance,target:{x:next.x,z:next.z}};
 }
 const target=destinations[stage];
 const distance=distanceTo(position,target);
 return {chapter:chapter.chapter,chapterCount:5,chapterTitle:chapter.title,destination:target.name,instruction:target.instruction,direction:directionCue(target.x-position.x,target.z-position.z),distance,target:{x:target.x,z:target.z}};
}
