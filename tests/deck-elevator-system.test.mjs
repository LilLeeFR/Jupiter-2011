import test from 'node:test';
import assert from 'node:assert/strict';
import {ELEVATOR_CABIN_BASE_Y,initialDeckElevator,requestDeckElevator,advanceDeckElevator,elevatorVerticalOffset,restoreDeckElevator,elevatorPlayerIsOnPlatform} from '../src/game/DeckElevatorSystem.ts';
test('elevator starts at the upper landing with doors open',()=>{
 const state=initialDeckElevator();
 assert.deepEqual(state,{currentDeck:'upper',destinationDeck:null,progress:0,doorsOpen:true,moving:false});
 assert.equal(elevatorVerticalOffset(state),0);
});
test('request closes the doors and begins travel without teleporting between floors',()=>{
 const result=requestDeckElevator(initialDeckElevator(),'lower');
 assert.equal(result.accepted,true);
 assert.equal(result.state.moving,true);
 assert.equal(result.state.doorsOpen,false);
 assert.equal(result.state.currentDeck,'upper');
 assert.equal(elevatorVerticalOffset(result.state),0);
});
test('elevator advances smoothly and opens at the lower landing only at arrival',()=>{
 let state=requestDeckElevator(initialDeckElevator(),'lower').state;
 state=advanceDeckElevator(state,2.25);
 assert.ok(Math.abs(elevatorVerticalOffset(state)+4)<1e-9);
 assert.equal(state.currentDeck,'upper');
 assert.equal(state.doorsOpen,false);
 state=advanceDeckElevator(state,2.25);
 assert.equal(state.currentDeck,'lower');
 assert.equal(state.destinationDeck,null);
 assert.equal(state.doorsOpen,true);
 assert.equal(elevatorVerticalOffset(state),-8);
});
test('busy elevator rejects a second request and never reverses mid-shaft',()=>{
 let state=requestDeckElevator(initialDeckElevator(),'lower').state;
 const second=requestDeckElevator(state,'upper');
 assert.equal(second.accepted,false);
 assert.equal(second.state.destinationDeck,'lower');
});
test('negative, non-finite and oversized frame deltas are safely bounded',()=>{
 let state=requestDeckElevator(initialDeckElevator(),'lower').state;
 state=advanceDeckElevator(state,NaN);
 assert.equal(state.progress,0);
 state=advanceDeckElevator(state,100);
 assert.equal(state.currentDeck,'lower');
 assert.equal(state.moving,false);
});
test('restoration fails closed for malformed and contradictory travel states',()=>{
 assert.deepEqual(restoreDeckElevator(null),initialDeckElevator());
 assert.deepEqual(restoreDeckElevator({currentDeck:'upper',destinationDeck:'upper',moving:true,progress:.5}),initialDeckElevator());
 const state=restoreDeckElevator({currentDeck:'lower',destinationDeck:'upper',moving:true,progress:2,doorsOpen:true});
 assert.equal(state.progress,.999);
 assert.equal(state.doorsOpen,false);
});
test('player platform test checks both horizontal bounds and current cabin elevation',()=>{
 assert.equal(elevatorPlayerIsOnPlatform({x:0,y:.45,z:-113},0),true);
 assert.equal(elevatorPlayerIsOnPlatform({x:0,y:-7.55,z:-113},-8),true);
 assert.equal(elevatorPlayerIsOnPlatform({x:3,y:.45,z:-113},0),false);
 assert.equal(elevatorPlayerIsOnPlatform({x:0,y:.45,z:-100},0),false);
 assert.equal(elevatorPlayerIsOnPlatform({x:0,y:-7.55,z:-113},0),false);
});

test('return trip moves the same cabin back to the upper landing',()=>{let state=initialDeckElevator('lower');state=requestDeckElevator(state,'upper').state;state=advanceDeckElevator(state,4.5);assert.equal(state.currentDeck,'upper');assert.equal(state.doorsOpen,true);assert.equal(elevatorVerticalOffset(state),0);});
test('a caller can bring the empty cabin to the opposite landing without carrying the player',()=>{let state=requestDeckElevator(initialDeckElevator('upper'),'lower').state;state=advanceDeckElevator(state,4.5);assert.equal(state.currentDeck,'lower');assert.equal(state.moving,false);});

test('cabin floor top aligns with the upper deck and remains aligned on the lower deck',()=>{
 const floorHalfThickness=.14;
 assert.equal(ELEVATOR_CABIN_BASE_Y+floorHalfThickness,0);
 assert.equal(ELEVATOR_CABIN_BASE_Y-8+floorHalfThickness,-8);
});

import {elevatorEasedProgress,elevatorTravelSpeed} from '../src/game/DeckElevatorSystem.ts';
test('elevator easing starts and ends at rest with smooth midpoint travel',()=>{
 assert.equal(elevatorEasedProgress(0),0);
 assert.equal(elevatorEasedProgress(.5),.5);
 assert.equal(elevatorEasedProgress(1),1);
 assert.ok(elevatorEasedProgress(.25)<.25);
 assert.ok(elevatorEasedProgress(.75)>.75);
});
test('elevator easing clamps invalid and out-of-range progress',()=>{
 assert.equal(elevatorEasedProgress(-2),0);
 assert.equal(elevatorEasedProgress(2),1);
 assert.equal(elevatorEasedProgress(Number.NaN),0);
});
test('elevator travel speed is zero at rest and at both landings',()=>{
 const moving=requestDeckElevator(initialDeckElevator(),'lower').state;
 assert.equal(elevatorTravelSpeed(initialDeckElevator()),0);
 assert.equal(elevatorTravelSpeed({...moving,progress:0}),0);
 assert.equal(elevatorTravelSpeed({...moving,progress:1}),0);
 assert.equal(elevatorTravelSpeed(advanceDeckElevator(moving,4.5)),0);
});
test('elevator travel speed peaks near the middle and is symmetric',()=>{
 const moving=requestDeckElevator(initialDeckElevator(),'lower').state;
 const quarter=elevatorTravelSpeed({...moving,progress:.25});
 const middle=elevatorTravelSpeed({...moving,progress:.5});
 const threeQuarter=elevatorTravelSpeed({...moving,progress:.75});
 assert.ok(middle>quarter);
 assert.ok(Math.abs(quarter-threeQuarter)<1e-9);
 assert.ok(middle<=12/4.5);
});
