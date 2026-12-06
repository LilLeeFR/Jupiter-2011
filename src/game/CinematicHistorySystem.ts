import {isCutsceneId,type CutsceneId} from './CinematicDirectorSystem.ts';
export function restoreCutsceneHistory(value:unknown):CutsceneId[]{if(!Array.isArray(value))return [];return [...new Set(value.filter(isCutsceneId))];}
export function hasSeenCutscene(history:unknown,id:CutsceneId):boolean{return restoreCutsceneHistory(history).includes(id);}
export function markCutsceneSeen(history:unknown,id:CutsceneId):CutsceneId[]{const safe=restoreCutsceneHistory(history);return safe.includes(id)?safe:[...safe,id];}

export function recordCutsceneCompletion(history:unknown,id:CutsceneId,completed:boolean):CutsceneId[]{return completed?markCutsceneSeen(history,id):restoreCutsceneHistory(history);}
