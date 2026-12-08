export const galleryPowerSequence=['isolate','route','stabilize'] as const;
export type GalleryPowerAction=typeof galleryPowerSequence[number];
export type GalleryPowerState={step:number;complete:boolean};
export function initialGalleryPower():GalleryPowerState{return {step:0,complete:false};}
export function isValidGalleryPowerRecord(value:unknown):value is GalleryPowerState{
 if(!value||typeof value!=='object'||Array.isArray(value))return false;
 const v=value as Partial<GalleryPowerState>;
 return Number.isInteger(v.step)&&typeof v.step==='number'&&v.step>=0&&v.step<=galleryPowerSequence.length&&typeof v.complete==='boolean'&&v.complete===(v.step===galleryPowerSequence.length);
}
export function restoreGalleryPower(value:unknown):GalleryPowerState{
 if(!isValidGalleryPowerRecord(value))return initialGalleryPower();
 const v=value as GalleryPowerState;
 return {step:v.step,complete:v.complete};
}
export function applyGalleryPowerAction(state:GalleryPowerState,action:GalleryPowerAction):GalleryPowerState{if(state.complete)return state;const expected=galleryPowerSequence[state.step];if(action!==expected)return state.step===0?state:{step:0,complete:false};const step=state.step+1;return {step,complete:step===galleryPowerSequence.length};}
export function galleryPowerProgress(state:GalleryPowerState):number{return state.step/galleryPowerSequence.length;}
