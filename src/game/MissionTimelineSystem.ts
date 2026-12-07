export type TimelineEvent={id:string;date:string;title:string;detail:string;source:string;certainty:'dossier'|'version-dependent'|'contradictory'};
export const missionTimeline:TimelineEvent[]=[
 {id:'planning',date:'2009-02-04',title:'Mission planning begins',detail:'The selected Fanon dossier places the start of Odyssey 9 planning on this date.',source:'Selected Fanon dossier summary',certainty:'dossier'},
 {id:'crew-announcement',date:'2010-11-29',title:'Crew announced',detail:'The dossier names five flight crew members. Nicholas Stewart is assigned to CAPCOM / Flight Director on the ground.',source:'Selected Fanon dossier summary',certainty:'dossier'},
 {id:'launch',date:'2011-03-23',title:'Odyssey 9 launches',detail:'The dossier records the launch of the fictional Jupiter mission.',source:'Selected Fanon dossier summary',certainty:'dossier'},
 {id:'jupiter-orbit',date:'2011-03-26',title:'Jupiter orbit reached',detail:'The spacecraft is reported to reach Jupiter orbit before the later incident account.',source:'Selected Fanon dossier summary',certainty:'dossier'},
 {id:'incident-recording',date:'2011-08-29 · 07:30',title:'Callisto incident recording',detail:'A 39-second recovered recording is associated with the incident. The exact transition sequence is not fully established.',source:'Selected Fanon dossier summary',certainty:'version-dependent'},
 {id:'first-contact',date:'2011-08-29 · TIME NOT GIVEN',title:'First Contact',detail:'Named as the first incident beat in the selected dossier. The summary does not establish an exact time.',source:'Selected Fanon dossier summary',certainty:'version-dependent'},
 {id:'ambush',date:'2011-08-29 · TIME NOT GIVEN',title:'Ambush',detail:'Named as a distinct incident beat after First Contact in the selected dossier grouping; exact timing remains unresolved.',source:'Selected Fanon dossier summary',certainty:'version-dependent'},
 {id:'survival',date:'2011-08-29 · TIME NOT GIVEN',title:'Survival',detail:'The final named incident beat in the selected dossier grouping; individual crew outcomes remain disputed.',source:'Selected Fanon dossier summary',certainty:'version-dependent'},
 {id:'satellite-image',date:'2011-08-29 · 23:47:12',title:'Final satellite image',detail:'The dossier lists a final satellite image at this time. Its meaning and relationship to individual crew fates remain open to interpretation.',source:'Selected Fanon dossier summary',certainty:'version-dependent'},
 {id:'rescue-attempt',date:'2011-08-30',title:'Rescue attempt',detail:'A rescue attempt is recorded for the following day. The selected dossier does not settle every crew recovery outcome.',source:'Selected Fanon dossier summary',certainty:'dossier'},
 {id:'recorder-recovery',date:'2016',title:'Recorder recovered',detail:'The recovered-recorder framing places the discovery of the flight recorder in 2016.',source:'Selected Fanon dossier summary',certainty:'dossier'}
];
export function getTimelineEvent(id:string){return missionTimeline.find(event=>event.id===id)??null;}

/** Return no event details until the complete evidence archive is recovered. */
export function timelineEventsForArchive(archiveComplete:boolean):TimelineEvent[]{
 return archiveComplete?missionTimeline:[];
}
