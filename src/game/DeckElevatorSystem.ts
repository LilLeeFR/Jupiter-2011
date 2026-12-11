export type ShipDeck='upper'|'lower';
/** Cabin floor top aligns with the deck walking surface (Y=0) at the upper landing. */
export const ELEVATOR_CABIN_BASE_Y=-.14;
export type DeckElevatorState={
 currentDeck:ShipDeck;
 destinationDeck:ShipDeck|null;
 progress:number;
 doorsOpen:boolean;
 moving:boolean;
};
export function initialDeckElevator(deck:ShipDeck='upper'):DeckElevatorState{
 return {currentDeck:deck,destinationDeck:null,progress:0,doorsOpen:true,moving:false};
}
export function requestDeckElevator(state:DeckElevatorState,destination:ShipDeck):{state:DeckElevatorState;accepted:boolean}{
 const safe=restoreDeckElevator(state);
 if(safe.moving||safe.destinationDeck!==null||destination===safe.currentDeck)return {state:safe,accepted:false};
 return {state:{...safe,destinationDeck:destination,progress:0,doorsOpen:false,moving:true},accepted:true};
}
export function advanceDeckElevator(state:DeckElevatorState,dt:number,duration=4.5):DeckElevatorState{
 const safe=restoreDeckElevator(state);
 if(!safe.moving||!safe.destinationDeck)return safe;
 const seconds=Number.isFinite(duration)?Math.max(1,duration):4.5;
 const delta=Number.isFinite(dt)?Math.max(0,Math.min(dt,seconds)):0;
 const progress=Math.min(1,safe.progress+delta/seconds);
 if(progress>=1)return {currentDeck:safe.destinationDeck,destinationDeck:null,progress:1,doorsOpen:true,moving:false};
 return {...safe,progress,doorsOpen:false,moving:true};
}
export function elevatorEasedProgress(progress:number):number{
 const p=Number.isFinite(progress)?Math.max(0,Math.min(1,progress)):0;
 return p*p*(3-2*p);
}
export function elevatorTravelSpeed(state:DeckElevatorState,lowerOffset=-8,duration=4.5):number{
 const safe=restoreDeckElevator(state);if(!safe.moving||!safe.destinationDeck)return 0;
 const seconds=Number.isFinite(duration)?Math.max(1,duration):4.5;
 const rawProgress=Number.isFinite(state.progress)?Math.max(0,Math.min(1,state.progress)):0;
 if(rawProgress>=1)return 0;
 const p=Math.max(0,Math.min(1,safe.progress));
 return Math.abs(lowerOffset)*(6*p*(1-p))/seconds;
}
export function elevatorVerticalOffset(state:DeckElevatorState,lowerOffset=-8):number{
 const safe=restoreDeckElevator(state);
 if(!safe.moving||!safe.destinationDeck)return safe.currentDeck==='lower'?lowerOffset:0;
 const start=safe.currentDeck==='lower'?lowerOffset:0,end=safe.destinationDeck==='lower'?lowerOffset:0;
 return start+(end-start)*elevatorEasedProgress(safe.progress);
}
export function restoreDeckElevator(value:unknown):DeckElevatorState{
 if(!value||typeof value!=='object')return initialDeckElevator();
 const raw=value as Partial<DeckElevatorState>,currentDeck:ShipDeck=raw.currentDeck==='lower'?'lower':'upper';
 if(raw.moving===true&&(raw.destinationDeck==='upper'||raw.destinationDeck==='lower')&&raw.destinationDeck!==currentDeck){
  const progress=Number.isFinite(raw.progress)?Math.max(0,Math.min(.999,raw.progress!)):0;
  return {currentDeck,destinationDeck:raw.destinationDeck,progress,doorsOpen:false,moving:true};
 }
 return {currentDeck,destinationDeck:null,progress:0,doorsOpen:true,moving:false};
}
export function elevatorPlayerIsOnPlatform(position:{x:number;y:number;z:number},platformOffset:number):boolean{
 return Number.isFinite(position?.x)&&Number.isFinite(position?.y)&&Number.isFinite(position?.z)&&Math.abs(position.x)<=2.15&&position.z>=-116&&position.z<=-110&&Math.abs(position.y-(.45+platformOffset))<=.8;
}
