export const galleryPowerSequence=['isolate','route','stabilize'] as const;
export type GalleryPowerAction=typeof galleryPowerSequence[number];
export type GalleryPowerState={step:number;complete:boolean};
export function initialGalleryPower():GalleryPowerState{return {step:0,complete:false};}
export function restoreGalleryPower(value:unknown):GalleryPowerState{if(!value||typeof value!=='object')return initialGalleryPower();const v=value as Partial<GalleryPowerState>;const step=Number.isInteger(v.step)?Math.max(0,Math.min(galleryPowerSequence.length,v.step as number)):0;const complete=step===galleryPowerSequence.length&&v.complete===true;return complete?{step,complete:true}:step>=galleryPowerSequence.length?initialGalleryPower():{step,complete:false};}
export function applyGalleryPowerAction(state:GalleryPowerState,action:GalleryPowerAction):GalleryPowerState{if(state.complete)return state;const expected=galleryPowerSequence[state.step];if(action!==expected)return state.step===0?state:{step:0,complete:false};const step=state.step+1;return {step,complete:step===galleryPowerSequence.length};}
export function galleryPowerProgress(state:GalleryPowerState):number{return state.step/galleryPowerSequence.length;}
