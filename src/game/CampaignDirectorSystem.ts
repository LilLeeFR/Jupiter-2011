import type {StoryStageId} from './StoryCampaignSystem.ts';

export type CampaignChapterId='recovery'|'restoration'|'channel'|'records'|'reconstruction';
export type CampaignChapter={
 id:CampaignChapterId;number:number;title:string;summary:string;location:string;narrativePurpose:string;objective:string;
 interactions:readonly string[];discoveries:readonly string[];storyTrigger:string;conclusion:string;transition:string;sourceBasis:string;
 stages:readonly StoryStageId[];archiveGoal:string;
};
export const campaignChapters:readonly CampaignChapter[]=[
 {id:'recovery',number:1,title:'RECOVERY SIGNAL',summary:'Establish a reliable recovery record from the vessel diagnostics and the sealed maintenance evidence.',
  location:'Transit spine and crew-quarters access',narrativePurpose:'The campaign first presents source-qualified planning, crew-announcement and launch/orbit cinematics, then gives the player a first-person pre-launch/departure exploration segment with physical dossier checkpoints in Navigation, Crew Quarters and the Command Deck. These interactions preserve the selected fan-created dossier’s dated entries and crew roster without adding undocumented decisions or transit events. The campaign then shifts to the 2016 recovery operator, who begins with the ship itself and reads the local diagnostic record before interpreting surviving crew evidence.',
  objective:'Read the communications terminal, then recover and preserve the sealed maintenance case.',interactions:['Communications terminal','Sealed maintenance case'],
  discoveries:['Local diagnostic state','Maintenance packet requesting preservation of raw sensor values'],
  storyTrigger:'A source-qualified cinematic prologue presents planning (2009-02-04), crew announcement (2010-11-29), launch (2011-03-23) and Jupiter orbit (2011-03-26). The player then visits three physical, ordered dossier checkpoints and explicitly preserves each record before the 2016 recovery-record opening. The checkpoint interactions are original game adaptation, not claims about undocumented crew actions. The maintenance-case review plays when the case is first recovered.',
  conclusion:'The packet establishes that discrepancies were recorded, but it does not identify their cause.',
  transition:'Move to Engineering and restore the vessel systems in their required dependency order.',
  sourceBasis:'2016 recovery-frame game adaptation; the terminal and maintenance packet are authored game evidence, not claims about universal Jupiter 2011 canon.',
  stages:['diagnostics','evidence'],archiveGoal:'Read the local diagnostics and recover the maintenance case.'},
 {id:'restoration',number:2,title:'RESTORE THE VESSEL',summary:'Restore the interlocked ship systems while preserving the original fault readings and repair order.',
  location:'Engineering and the life-support service area',narrativePurpose:'The recovery operator must make the spacecraft safe enough to continue the investigation without erasing the evidence recorded by its damaged systems.',
  objective:'Replace the failed fuse, restore auxiliary distribution, open the coolant bypass and stabilize life support.',
  interactions:['Auxiliary fuse rack','Engineering power panel','Coolant bypass valve','Life-support regulator','Circuit calibration controls'],
  discoveries:['Prerequisite-aware engineering fault telemetry','Power-state lighting changes','Crew-channel acknowledgements presented as original adaptation dialogue'],
  storyTrigger:'The life-support-stable cinematic plays once after the life-support regulator is restored.',
  conclusion:'Auxiliary power, coolant flow and life support are restored. This establishes the recovery systems state, not the cause of the 2011 incident.',
  transition:'Preserve the local readings, then bring the outbound communications relay online as a separate step.',
  sourceBasis:'Engineering sequence and repair interlocks are gameplay-authored recovery tasks; they are not presented as a verified chronology of the original incident.',
  stages:['fuse','auxiliary','coolant','life-support'],archiveGoal:'Install the fuse, restore auxiliary power, restore coolant flow and stabilize life support.'},
 {id:'channel',number:3,title:'OPEN THE CHANNEL',summary:'Bring the outbound relay online and compare the return trace without assuming its origin.',
  location:'Engineering communications relay and observation-array systems',narrativePurpose:'The restored vessel can now preserve a clean outbound test and its return separately. The operator must not treat a repeatable signal as proof of who or what sent it.',
  objective:'Energize the outbound communications relay and preserve the unfiltered return trace.',
  interactions:['Communications relay controls','Signal diagnostics','Observation-array archive'],discoveries:['Relay return trace','A distinct cinematic review of the anomalous signal'],
  storyTrigger:'The relay-return cinematic plays once when the communications relay is first energized.',
  conclusion:'A repeatable return trace is preserved, but its source, intent and origin remain unresolved.',
  transition:'Recover the remaining crew transmissions and compare them with the preserved machine records.',
  sourceBasis:'The unresolved return pulse is a deliberate game mystery; no external intelligence or definitive cause is asserted.',
  stages:['relay'],archiveGoal:'Energize the outbound communications relay and preserve the unfiltered return.'},
 {id:'records',number:4,title:'CREW RECORDS',summary:'Recover the remaining transmissions. Their adaptation dialogue is not presented as verbatim source audio.',
  location:'Crew quarters, navigation, medical bay, signal lab and lower-deck escape-pod bay',narrativePurpose:'The operator reconstructs the crew record from separate recoverable transmissions. The files remain partial and are not silently reordered into a definitive account.',
  objective:'Recover all four listed crew transmissions, then travel to the lower-deck Escape Pod Bay and preserve its surviving launch-checklist fragment.',
  interactions:['Crew-quarters recorder','Navigation recorder','Medical-bay recorder','Signal-lab recorder','Elevator and lower-deck Escape Pod Bay inspection station','Crew dossier and timeline archive'],
  discoveries:['Four original adaptation transcripts','A source-qualified escape-pod preparation checklist','Source-qualified chronology','Disputed and missing-status evidence retained as unresolved'],
  storyTrigger:'After the final listed recorder, the lower-deck checklist becomes the mandatory recovery objective. Once it is preserved, the archive-reconstruction cinematic plays once and leads into the final review.',
  conclusion:'The recovered transmissions, lower-deck checklist and archive-reconstruction cinematic lead into the post-incident review. The checklist is a recovery-era observation, not a second launch record; connective dialogue remains explicitly identified as original game adaptation text.',
  transition:'Return to the investigation archive and review the evidence board, selected dossier chronology and competing explanations.',
  sourceBasis:'Selected Creepypasta Fanon dossier summary plus four original game adaptation transmissions and a game-authored 2016 recovery inspection. The checklist does not add an incident event, alter the selected survivor outcome or claim verbatim source audio.',
  stages:['transmissions','pod-record'],archiveGoal:'Recover all four crew transmissions and preserve the Escape Pod Bay launch-checklist fragment.'},
 {id:'reconstruction',number:5,title:'INCIDENT RECONSTRUCTION',summary:'Review the selected fan-created dossier, competing evidence and the one ending chosen for this game adaptation.',
  location:'Investigation archive and observation gallery',narrativePurpose:'The final review separates documented dossier claims, conflicting evidence and the recovery operator’s hypotheses. It does not turn uncertainty into a new fact.',
  objective:'Complete the evidence review, examine the selected chronology, seal the debrief and recover the post-game archive fragments.',
  interactions:['In-world incident reconstruction terminal','Evidence board','Chronology archive','Theory assessment','Final debrief','Observation-array console','Post-game archive stations'],
  discoveries:['Selected Fanon dossier chronology','Source-qualified First Contact, Ambush and Survival reconstruction','One selected campaign ending','Final recovery epilogue preserving the unresolved return-pulse origin'],
  storyTrigger:'The physical incident reconstruction terminal becomes available after all five primary evidence files are recovered; activating it opens the source-qualified chronology archive. The debrief unlocks only after all five investigation records are recovered; after all 11 chronology entries are reviewed and the chronology section advances, a source-qualified incident reconstruction cinematic plays before the assessment step; the post-game archive unlocks after the debrief is sealed.',
  conclusion:'The selected adaptation has one ending: Case D. Baker escapes in the pod. Other crew statuses remain exactly as the selected dossier labels them, and the return-pulse origin remains unresolved.',
  transition:'The recovery archive closes with the final report; the player may return to the title screen and continue from the preserved save.',
  sourceBasis:'Creepypasta Fanon Wiki Fanon dossier as summarized by the independent Jupiter 2011 Incident archive; fan-created continuity, not official canon.',
  stages:['incident-archive','first-contact','ambush','survival','investigation','complete'],archiveGoal:'Complete the evidence review and chronology, seal the debrief, restore the observation array, preserve all four post-incident fragments and review the final epilogue.'}
];
export function campaignChapterForStage(stage:StoryStageId):CampaignChapter{return campaignChapters.find(chapter=>chapter.stages.includes(stage))??campaignChapters[0];}
export function campaignChapterProgress(stage:StoryStageId){
 const chapter=campaignChapterForStage(stage);
 return {chapter:chapter.number,count:campaignChapters.length,title:chapter.title,summary:chapter.summary,location:chapter.location,narrativePurpose:chapter.narrativePurpose,
  objective:chapter.objective,interactions:[...chapter.interactions],discoveries:[...chapter.discoveries],storyTrigger:chapter.storyTrigger,
  conclusion:chapter.conclusion,transition:chapter.transition,sourceBasis:chapter.sourceBasis,archiveGoal:chapter.archiveGoal};
}
