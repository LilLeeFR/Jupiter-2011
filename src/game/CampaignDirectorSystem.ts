import type {StoryStageId} from './StoryCampaignSystem.ts';

export type CampaignChapterId='recovery'|'restoration'|'channel'|'records'|'reconstruction';
export type CampaignChapter={id:CampaignChapterId;number:number;title:string;summary:string;stages:readonly StoryStageId[];archiveGoal:string};
export const campaignChapters:readonly CampaignChapter[]=[
 {id:'recovery',number:1,title:'RECOVERY SIGNAL',summary:'Establish a reliable recovery record from the vessel diagnostics and the sealed maintenance evidence.',stages:['diagnostics','evidence'],archiveGoal:'Read the local diagnostics and recover the maintenance case.'},
 {id:'restoration',number:2,title:'RESTORE THE VESSEL',summary:'Restore the interlocked ship systems while preserving the original fault readings and repair order.',stages:['fuse','auxiliary','coolant','life-support'],archiveGoal:'Install the fuse, restore auxiliary power, restore coolant flow and stabilize life support.'},
 {id:'channel',number:3,title:'OPEN THE CHANNEL',summary:'Bring the outbound relay online and compare the return trace without assuming its origin.',stages:['relay'],archiveGoal:'Energize the outbound communications relay and preserve the unfiltered return.'},
 {id:'records',number:4,title:'CREW RECORDS',summary:'Recover the remaining transmissions. Their adaptation dialogue is not presented as verbatim source audio.',stages:['transmissions'],archiveGoal:'Recover all listed crew transmissions and retain their original order.'},
 {id:'reconstruction',number:5,title:'INCIDENT RECONSTRUCTION',summary:'Review the selected fan-created dossier, competing evidence and the one ending chosen for this game adaptation.',stages:['complete'],archiveGoal:'Review the evidence board, chronology and final debrief.'}
];
export function campaignChapterForStage(stage:StoryStageId):CampaignChapter{
 return campaignChapters.find(chapter=>chapter.stages.includes(stage))??campaignChapters[0];
}
export function campaignChapterProgress(stage:StoryStageId):{chapter:number;count:number;title:string;summary:string;archiveGoal:string}{
 const chapter=campaignChapterForStage(stage);
 return {chapter:chapter.number,count:campaignChapters.length,title:chapter.title,summary:chapter.summary,archiveGoal:chapter.archiveGoal};
}
