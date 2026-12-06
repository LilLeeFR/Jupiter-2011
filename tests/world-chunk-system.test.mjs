import test from 'node:test';
import assert from 'node:assert/strict';
import {shouldRenderWorldChunk,updateWorldChunkVisibility,shouldUpdateChunkEffect} from '../src/game/WorldChunkSystem.ts';
const room={id:'engineering',kind:'room',minX:5.2,maxX:15.5,minZ:-41,maxZ:-27,doorName:'ENGINEERING'};
const corridor={id:'corridor-04',kind:'corridor',minX:-5.2,maxX:5.2,minZ:-34,maxZ:-22,renderDistance:12};
const deck={id:'command-deck',kind:'deck',minX:-5.2,maxX:5.2,minZ:-81.5,maxZ:-70,doorName:'COMMAND DECK BULKHEAD'};
test('closed room stays hidden while player is outside its pressure door',()=>assert.equal(shouldRenderWorldChunk(room,0,-34,[{name:'ENGINEERING',open:false}]),false));
test('opening a room pressure door reveals only its matching room chunk',()=>{assert.equal(shouldRenderWorldChunk(room,0,-34,[{name:'ENGINEERING',open:true}]),true);assert.equal(shouldRenderWorldChunk(room,0,-34,[{name:'MEDICAL BAY',open:true}]),false);});
test('room remains rendered when player enters even after door closes',()=>assert.equal(shouldRenderWorldChunk(room,10,-34,[{name:'ENGINEERING',open:false}]),true));
test('room chunk is hidden again after player leaves and door closes',()=>assert.equal(shouldRenderWorldChunk(room,0,-34,[{name:'ENGINEERING',open:false}]),false));
test('corridor activates only within its configured near-field distance',()=>{assert.equal(shouldRenderWorldChunk(corridor,0,-12,[]),true);assert.equal(shouldRenderWorldChunk(corridor,0,-8,[]),false);assert.equal(shouldRenderWorldChunk(corridor,0,-45,[]),true);});
test('command deck is gated by its own bulkhead or player occupancy',()=>{assert.equal(shouldRenderWorldChunk(deck,0,-76,[{name:'COMMAND DECK BULKHEAD',open:false}]),true);assert.equal(shouldRenderWorldChunk(deck,0,-60,[{name:'COMMAND DECK BULKHEAD',open:false}]),false);assert.equal(shouldRenderWorldChunk(deck,0,-60,[{name:'COMMAND DECK BULKHEAD',open:true}]),true);});
test('invalid player coordinates fail closed',()=>{assert.equal(shouldRenderWorldChunk(room,Number.NaN,-34,[{name:'ENGINEERING',open:true}]),false);});
test('visibility updater changes group state and returns active chunk IDs',()=>{const chunks=[{descriptor:room,group:{visible:true}},{descriptor:corridor,group:{visible:false}}];const changed=updateWorldChunkVisibility(chunks,0,-34,[{name:'ENGINEERING',open:false}]);assert.equal(changed,true);assert.equal(chunks[0].group.visible,false);assert.equal(chunks[1].group.visible,true);});
test('visibility updater preserves state when a chunk is already active',()=>{const group={visible:true};const chunks=[{descriptor:room,group}];assert.equal(updateWorldChunkVisibility(chunks,10,-34,[]),false);assert.equal(group.visible,true);});

test('room chunk prewarms behind a closed door only as player approaches',()=>{const preload={...room,preloadX:5,preloadZ:-34,preloadDistance:5.5};assert.equal(shouldRenderWorldChunk(preload,0,-34,[{name:'ENGINEERING',open:false}]),true);assert.equal(shouldRenderWorldChunk(preload,0,-43,[{name:'ENGINEERING',open:false}]),false);});
test('opening a distant door activates its room regardless of preload radius',()=>{const preload={...room,preloadX:5,preloadZ:-34,preloadDistance:5.5};assert.equal(shouldRenderWorldChunk(preload,0,-60,[{name:'ENGINEERING',open:true}]),true);});
test('visibility updater reports changes only once to avoid rebuilding active raycast lists',()=>{const chunks=[{descriptor:room,group:{visible:false}}];assert.equal(updateWorldChunkVisibility(chunks,10,-34,[]),true);assert.equal(updateWorldChunkVisibility(chunks,10,-34,[]),false);});

test('preload radius includes an exact diagonal boundary point',()=>{const preload={...room,preloadX:0,preloadZ:0,preloadDistance:5};assert.equal(shouldRenderWorldChunk(preload,3,4,[]),true);});
test('preload radius excludes points just outside the squared boundary',()=>{const preload={...room,preloadX:0,preloadZ:0,preloadDistance:5};assert.equal(shouldRenderWorldChunk(preload,3,4.01,[]),false);});
test('negative preload radius is normalized to zero',()=>{const preload={...room,preloadX:0,preloadZ:0,preloadDistance:-5};assert.equal(shouldRenderWorldChunk(preload,0,0,[]),true);assert.equal(shouldRenderWorldChunk(preload,.01,0,[]),false);});

test('hidden chunk effects skip procedural updates',()=>{assert.equal(shouldUpdateChunkEffect(true,false),false);assert.equal(shouldUpdateChunkEffect(false,true),false);assert.equal(shouldUpdateChunkEffect(false,false),false);assert.equal(shouldUpdateChunkEffect(true,true),true);});
test('malformed visibility flags fail closed for procedural effects',()=>{assert.equal(shouldUpdateChunkEffect(undefined,true),false);assert.equal(shouldUpdateChunkEffect(true,undefined),false);assert.equal(shouldUpdateChunkEffect(1,true),false);});

test('aft service wing entrance chunk stays hidden behind its closed bulkhead',()=>{const chunk={id:'aft-service-corridor-06',kind:'deck',minX:-5.2,maxX:5.2,minZ:-122,maxZ:-110,doorName:'AFT SERVICE ACCESS',preloadX:0,preloadZ:-108.5,preloadDistance:6};assert.equal(shouldRenderWorldChunk(chunk,0,-90,[{name:'AFT SERVICE ACCESS',open:false}]),false);});
test('aft service wing entrance chunk prewarms only near its access bulkhead',()=>{const chunk={id:'aft-service-corridor-06',kind:'deck',minX:-5.2,maxX:5.2,minZ:-122,maxZ:-110,doorName:'AFT SERVICE ACCESS',preloadX:0,preloadZ:-108.5,preloadDistance:6};assert.equal(shouldRenderWorldChunk(chunk,0,-106,[{name:'AFT SERVICE ACCESS',open:false}]),true);});
test('opening the aft service wing bulkhead renders only the entrance chunk',()=>{const chunk={id:'aft-service-corridor-06',kind:'deck',minX:-5.2,maxX:5.2,minZ:-122,maxZ:-110,doorName:'AFT SERVICE ACCESS',preloadX:0,preloadZ:-108.5,preloadDistance:6};assert.equal(shouldRenderWorldChunk(chunk,0,-90,[{name:'AFT SERVICE ACCESS',open:true}]),true);});
test('aft service wing corridor chunks load by local z distance',()=>{const chunk={id:'aft-service-corridor-03',kind:'corridor',minX:-5.2,maxX:5.2,minZ:-158,maxZ:-146,renderDistance:12};assert.equal(shouldRenderWorldChunk(chunk,0,-90,[]),false);assert.equal(shouldRenderWorldChunk(chunk,0,-150,[]),true);});
test('aft service wing corridor stays active beside its side rooms',()=>{const chunk={id:'aft-service-corridor-03',kind:'corridor',minX:-5.2,maxX:5.2,minZ:-158,maxZ:-146,renderDistance:12};assert.equal(shouldRenderWorldChunk(chunk,10,-146,[]),true);});
