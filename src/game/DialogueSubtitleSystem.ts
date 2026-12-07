import type {VoiceLine} from './VoiceSystem.ts';
import {cleanSpokenText,isCrewVoiceId,voiceSpeakerLabel} from './VoiceSystem.ts';
export type DialogueSubtitle={speaker:string;text:string};
/** Produces a safe, plain-text caption matching the words sent to SpeechSynthesis. */
export function resolveDialogueSubtitle(line:VoiceLine|null|undefined):DialogueSubtitle|null{
 if(!line||typeof line!=='object')return null;
 const rawSpeaker=typeof line.speaker==='string'?line.speaker.trim():'';
 const speaker=isCrewVoiceId(rawSpeaker)?voiceSpeakerLabel(rawSpeaker):rawSpeaker.replace(/[-_]+/g,' ').toUpperCase();
 const text=cleanSpokenText(line.text);
 if(!speaker||!text)return null;
 return {speaker,text};
}
