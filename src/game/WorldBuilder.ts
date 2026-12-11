import * as T from 'three';import {MaterialCache} from './MaterialCacheSystem';import {createInteractionHitbox} from './InteractionTargets';import type {CrewMemoryId} from './CrewMemorySystem';import {crewPresenceCatalog,type CrewPresenceId} from './CrewPresenceSystem';import {instanceStaticBoxes} from './StaticInstancing';import {staticBoxCastsShadow} from './StaticShadowBudgetSystem';import {ELEVATOR_CABIN_BASE_Y} from './DeckElevatorSystem';import {splitWorldSpineSegments,worldChunkIndexAt} from './WorldChunkSystem';
export type Kind='terminal'|'evidence'|'door'|'system'|'recording'|'repair'|'pickup'|'hide'|'vent'|'postgame'|'postgame-console'|'crew-memory'|'forensic'|'inspection'|'elevator'|'incident-archive'|'incident-beat'|'incident-fieldwork'|'crew-era';
export type Collider={box:T.Box3;active:boolean};
export type Target={mesh:T.Object3D;action:Kind;name:string;detail:string;door?:T.Group;collider?:Collider;openAngle?:number;recordingId?:'quarters-01'|'navigation-01'|'medical-01'|'signal-01';repairId?:'fuse'|'coolant'|'seal';pickupId?:'medkit'|'battery-cell';hideSpot?:{x:number;z:number};ventId?:'start'|'end';postgameId?:'window-log'|'flight-recorder'|'crew-memorial'|'signal-echo';postgameGate?:boolean;crewMemoryId?:CrewMemoryId;forensicId?:'quarters-manifest'|'navigation-buffer'|'medical-inventory'|'engineering-worktag'|'storage-transfer'|'signal-spectrum'|'armory-log'|'cargo-manifest'|'security-access'|'airlock-cycle'|'escape-pod-launch'|'aux-power-trace';inspectionId?:'armory-rack-audit'|'cargo-restraint-audit'|'security-buffer-audit'|'airlock-seal-audit'|'escape-pod-checklist'|'auxiliary-bus-audit';requiresAuxiliary?:boolean;elevatorDeck?:'upper'|'lower';elevatorCall?:boolean;incidentBeatId?:'first-contact'|'ambush'|'survival';firstContactPassId?:'location-anchor'|'subject-reference'|'time-uncertainty';crewEraId?:'planning-record'|'crew-announcement'|'launch-orbit-record'};
export function buildSpacecraft(){
 const scene=new T.Scene();scene.background=new T.Color(0x070b0e);scene.fog=new T.FogExp2(0x090e12,.021);
 scene.add(new T.HemisphereLight(0x9bb2bb,0x10171b,.78),new T.AmbientLight(0x40515a,.3));
 const materialCache=new MaterialCache<T.Material>();const cachedMaterial=<M extends T.Material>(key:string,create:()=>M)=>materialCache.get(key,create);const mat=(c:number,m=.5,r=.65,e=0)=>cachedMaterial('standard:'+c+':'+m+':'+r+':'+e,()=>new T.MeshStandardMaterial({color:c,metalness:m,roughness:r,emissive:e,emissiveIntensity:.8}));
 const wall=mat(0x303a3e,.72),floor=mat(0x252e32,.65),trim=mat(0x111a1e,.82),panel=mat(0x153039,.5,.45,0x08212a),warn=mat(0x633323,.35,.7,0x260c05),tile=mat(0x394448,.58,.72),pipe=mat(0x667276,.82,.35);
 const colliders:Collider[]=[],interactables:Target[]=[],boxMeshes:T.Mesh[]=[],roomLights:{light:T.PointLight;baseColor:T.Color}[]=[],corridorLights:T.PointLight[]=[],protectedBoxMeshes=new Set<T.Mesh>(),boxGeometryCache=new Map<string,T.BoxGeometry>();const upperSpineSegments=splitWorldSpineSegments(-70,10,12);let staticShadowCasters=0,staticShadowExcluded=0;
 function box(w:number,h:number,d:number,x:number,y:number,z:number,m:T.Material,solid=false,parent:T.Object3D=scene){
  const key=w+','+h+','+d;let geometry=boxGeometryCache.get(key);if(!geometry){geometry=new T.BoxGeometry(w,h,d);boxGeometryCache.set(key,geometry);}
  const o=new T.Mesh(geometry,m);o.position.set(x,y,z);o.castShadow=staticBoxCastsShadow(w,h,d);if(o.castShadow)staticShadowCasters++;else staticShadowExcluded++;o.receiveShadow=true;parent.add(o);boxMeshes.push(o);
  if(solid)colliders.push({box:new T.Box3().setFromObject(o).expandByScalar(-.035),active:true});return o;
 }
 function lowerWallRun(side:number,minZ:number,maxZ:number){
  if(!Number.isFinite(minZ)||!Number.isFinite(maxZ)||maxZ<=minZ)return;
  for(const segment of splitWorldSpineSegments(minZ,maxZ,12,-182))box(.35,5.7,segment.length,side*5.12,1.15,segment.centerZ,wall);
  const bounds=new T.Box3().setFromCenterAndSize(new T.Vector3(side*5.12,1.15,(minZ+maxZ)/2),new T.Vector3(.35,5.7,maxZ-minZ)).expandByScalar(-.035);
  colliders.push({box:bounds,active:true});
 }
 function sign(text:string,x:number,y:number,z:number,rot=0){
  const c=document.createElement('canvas');c.width=512;c.height=96;const ctx=c.getContext('2d');if(!ctx)return;
  ctx.fillStyle='#101b1e';ctx.fillRect(0,0,512,96);ctx.strokeStyle='#718783';ctx.lineWidth=3;ctx.strokeRect(5,5,502,86);
  ctx.font='bold 36px monospace';ctx.fillStyle='#c0d0c9';ctx.textAlign='center';ctx.fillText(text,256,61,470);
  const s=new T.Mesh(new T.PlaneGeometry(2.8,.52),new T.MeshBasicMaterial({map:new T.CanvasTexture(c)}));s.position.set(x,y,z);s.rotation.y=rot;scene.add(s);
 }
 // Repeated structural ribs, service trays and safety markings establish the transit spine.
 for(let z=9;z>=-69;z-=8){box(.22,5.35,.22,-4.72,1.12,z,trim);box(.22,5.35,.22,4.72,1.12,z,trim);box(9.45,.18,.22,0,3.82,z,trim);for(const side of [-1,1]){box(.34,.035,1.5,side*4.45,-1.425,z+1.1,warn);box(.34,.035,1.5,side*4.45,-1.425,z-1.1,warn);}}
 for(const side of [-1,1]){for(const segment of upperSpineSegments){box(.12,.16,segment.length,side*4.52,3.58,segment.centerZ,pipe);box(.09,.1,segment.length,side*4.38,3.4,segment.centerZ,trim);}for(let z=6;z>=-66;z-=12){box(.035,.62,1.8,side*4.94,2.15,z,trim);for(let i=0;i<5;i++)box(.04,.035,1.55,side*4.91,1.92+i*.105,z,pipe);const alarm=new T.PointLight(0xb35b42,1.2,3,2);alarm.position.set(side*4.65,2.65,z+2.1);scene.add(alarm);corridorLights.push(alarm);box(.12,.16,.12,side*4.78,2.65,z+2.1,warn);}}
 // Eighty metres of transit spine with local floor/ceiling sections that can hide with their corridor chunk.
 for(const segment of upperSpineSegments){box(10.3,.35,segment.length,0,-1.65,segment.centerZ,floor,true);box(10.3,.35,segment.length,0,4.05,segment.centerZ,trim);}
 for(let z=10;z>=-70;z-=2)for(let x=-4;x<=4;x+=2){box(1.92,.035,1.92,x,-1.455,z,tile);box(.035,.04,1.9,x+.98,-1.43,z,trim);}
 for(const x of [-3.9,3.9])for(const segment of upperSpineSegments){const p=new T.Mesh(new T.CylinderGeometry(.075,.075,segment.length,10),pipe);p.rotation.x=Math.PI/2;p.position.set(x,3.48,segment.centerZ);scene.add(p);}
 for(let z=7;z>=-67;z-=4){const l=new T.PointLight(0x9dbbc2,14,14,2);l.position.set(0,3.25,z);scene.add(l);corridorLights.push(l);box(2.1,.08,.34,0,3.84,z,cachedMaterial('ceiling-panel',()=>new T.MeshStandardMaterial({color:0xa7babc,emissive:0x9ab9bc,emissiveIntensity:1.1})));for(const s of [-1,1]){box(.14,.12,1.2,s*4.88,3.22,z,trim);box(.16,.16,1.25,s*4.9,-1.05,z,trim);}}
 const rooms=[[-1,-12,'CREW QUARTERS','quarters'],[1,-12,'NAVIGATION','nav'],[-1,-34,'MEDICAL BAY','medical'],[1,-34,'ENGINEERING','engineering'],[-1,-56,'STORAGE','storage'],[1,-56,'SIGNAL LAB','lab']] as const;
 const aftRooms=[[-1,-124,'ARMORY','armory'],[1,-124,'CARGO BAY','cargo'],[-1,-146,'SECURITY','security'],[1,-146,'AIRLOCK','airlock'],[-1,-168,'ESCAPE POD BAY','escape'],[1,-168,'AUXILIARY POWER','power']] as const;
 const allRooms=[...rooms,...aftRooms] as const;
 // Segmented corridor bulkheads preserve a physical opening for each pressure door.
 for(const side of [-1,1]){let start=11;for(const [,z] of rooms.filter(r=>r[0]===side).sort((a,b)=>b[1]-a[1])){const end=z+1.45,len=start-end;if(len>.1)box(.35,5.7,len,side*5.12,1.15,(start+end)/2,wall,true);start=z-1.45;}const len=start+71;if(len>.1)box(.35,5.7,len,side*5.12,1.15,(start-71)/2,wall,true);}
 // The lower service deck is a separate door-streamed corridor with six additional compartments.
 for(let z=-116;z>=-176;z-=12){box(10.3,.35,12,0,-1.65,z,floor,true);box(10.3,.35,12,0,4.05,z,trim);}
 box(10.3,5.7,.35,0,1.15,-180.2,wall,true);
 for(const side of [-1,1]){
  let start=-110;
  for(const [,z] of aftRooms.filter(r=>r[0]===side).sort((a,b)=>b[1]-a[1])){const end=z+1.45;lowerWallRun(side,end,start);start=z-1.45;}
  lowerWallRun(side,-180,start);
  for(let z=-116;z>=-176;z-=12){box(.12,.16,12,side*4.52,3.58,z,pipe);box(.09,.1,12,side*4.38,3.4,z,trim);}
  for(let z=-112;z>=-176;z-=8){box(.22,5.35,.22,side*4.72,1.12,z,trim);box(.22,.18,.22,side*4.72,3.82,z,trim);for(let n=0;n<4;n++)box(.04,.035,1.2,side*4.9,1.9+n*.11,z,pipe);}
 }
 for(let z=-110;z>=-180;z-=2)for(let x=-4;x<=4;x+=2){box(1.92,.035,1.92,x,-1.455,z,tile);box(.035,.04,1.9,x+.98,-1.43,z,trim);}
 for(let z=-112;z>=-178;z-=4){const l=new T.PointLight(0x9dbbc2,10,12,2);l.position.set(0,3.25,z);scene.add(l);corridorLights.push(l);box(2.1,.08,.34,0,3.84,z,cachedMaterial('ceiling-panel',()=>new T.MeshStandardMaterial({color:0xa7babc,emissive:0x9ab9bc,emissiveIntensity:1.1})));for(const side of [-1,1]){box(.14,.12,1.2,side*4.88,3.22,z,trim);box(.16,.16,1.25,side*4.9,-1.05,z,trim);}}
 
 function aftServiceBulkhead(){const g=new T.Group();g.position.set(-4.9,-.15,-109.6);scene.add(g);const leaf=new T.Mesh(new T.BoxGeometry(9.8,2.95,.16),mat(0x344146,.72,.4));leaf.position.set(4.9,1.36,0);leaf.castShadow=true;g.add(leaf);const stripe=new T.Mesh(new T.BoxGeometry(9.4,.12,.18),warn);stripe.position.set(4.9,2.08,0);g.add(stripe);const collider={box:new T.Box3().setFromObject(leaf).expandByScalar(.05),active:true};colliders.push(collider);interactables.push({mesh:leaf,action:'door',name:'AFT SERVICE ACCESS',detail:'Restore auxiliary power before cycling the secured aft-service bulkhead.',door:g,collider,openAngle:Math.PI/2,requiresAuxiliary:true});}
aftServiceBulkhead();
 // Short connector landing joins the gallery floor to the secured aft service bulkhead.
 box(10.3,.35,6,0,-1.65,-107,floor,true);box(10.3,.35,6,0,4.05,-107,trim);
 for(const side of [-1,1])box(.35,5.7,6,side*5.12,1.15,-107,wall,true);
 const aftLandingLight=new T.PointLight(0x9dbbc2,8,10,2);aftLandingLight.position.set(0,3.25,-106.5);scene.add(aftLandingLight);corridorLights.push(aftLandingLight);
 
 function door(side:number,z:number,name:string){
  const g=new T.Group();g.position.set(side*5,-.15,z-1.36);scene.add(g);
  const leaf=new T.Mesh(new T.BoxGeometry(.16,2.95,2.72),mat(0x344146,.72,.4));leaf.position.z=1.36;leaf.castShadow=true;g.add(leaf);
  const stripe=new T.Mesh(new T.BoxGeometry(.18,.12,2.45),warn);stripe.position.y=.72;g.add(stripe);
  const collider={box:new T.Box3().setFromObject(leaf).expandByScalar(.05),active:true};colliders.push(collider);
  interactables.push({mesh:leaf,action:'door',name,detail:'Cycle the pressure-rated access door.',door:g,collider,openAngle:side*Math.PI/2});
 }
 for(const [side,z,name,kind] of allRooms){
  const cx=side*10.05;
  box(9.8,.35,14,cx,-1.65,z,floor,true);box(9.8,.35,14,cx,4.05,z,trim);
  box(.35,5.7,14,side*15,1.15,z,wall,true);box(9.8,5.7,.35,cx,1.15,z+7,wall,true);box(9.8,5.7,.35,cx,1.15,z-7,wall,true);
  door(side,z,name);sign(name,side*10,3.45,z+(side<0?-6.75:6.75),side<0?Math.PI:0);
  const light=new T.PointLight(kind==='medical'?0x8eb8b1:0x9ab0b4,11,13,2);light.position.set(cx,3.35,z);scene.add(light);roomLights.push({light,baseColor:light.color.clone()});
  if(kind==='quarters'){for(const dz of [-3.8,0,3.8]){box(2.5,.38,3.1,side*8,-.9,z+dz,trim,true);box(2.35,.16,2.8,side*8,-.63,z+dz,mat(0x53636a,.15,.95));box(.9,.65,.65,side*11.5,-1.15,z+dz,panel,true);}box(1.4,1.8,.55,side*13.4,-.65,z,wall,true);interactables.push({mesh:createInteractionHitbox(scene,side*13.4,.3,z,1.6,1.9,1.2),action:'hide',name:'Crew locker',detail:'Hide inside the locker and break hostile sight.',hideSpot:{x:side*13.4,z}});}
  else if(kind==='medical'){for(const dz of [-3.5,2.5]){box(2.4,.35,4.1,side*8.2,-.92,z+dz,mat(0x8b9995,.15,.82),true);box(.12,.8,.12,side*7.1,-.45,z+dz,trim);box(.12,.8,.12,side*9.3,-.45,z+dz,trim);}box(1.2,1.4,.6,side*13.4,-.65,z,panel,true);}
  else if(kind==='engineering'){for(let i=0;i<4;i++){box(1.3,2.2,.55,side*13.6,-.45,z-4.5+i*3,trim,true);box(1.05,.85,.08,side*13.55,.05,z-4.8+i*3,panel);for(let j=0;j<3;j++)box(.12,.08,.035,side*(13.15+j*.32),-.65,z-4.82+i*3,warn);}box(2.6,.9,1.2,side*8.5,-1.05,z,warn,true);}
  else if(kind==='armory'){for(let n=0;n<4;n++){box(1.35,2.3,.7,side*13.2,-.4,z-4.5+n*3,trim,true);box(1.12,1.8,.08,side*13.15,-.2,z-4.5+n*3,panel);box(.08,.08,.08,side*12.55,.45,z-4.5+n*3,warn);}box(2.4,.3,1.1,side*8.1,-1.05,z,trim,true);box(2.2,.05,.85,side*8.1,-.86,z,panel);}
  else if(kind==='cargo'){for(let n=0;n<5;n++){const x=side*(7.2+(n%2)*3.0),dz=-4.5+Math.floor(n/2)*4.4;box(2.15,1.7,2.1,x,-.8,z+dz,trim,true);box(1.95,.12,2.15,x,-.05,z+dz,warn);box(.12,1.45,.12,x+side*.85,-.75,z+dz,pipe);}}
  else if(kind==='security'){for(let n=0;n<3;n++){box(2.2,1.15,.65,side*13.15,-.6,z-3.8+n*3.8,trim,true);box(2.05,.75,.05,side*13.1,-.22,z-4+n*3.8,panel);}box(2.8,.22,1.3,side*8.2,-1.1,z,trim,true);}
  else if(kind==='airlock'){for(let n=0;n<2;n++){const x=side*(8.1+n*3.1);box(1.6,2.65,.5,x,-.3,z-2.8,trim,true);box(1.35,2.2,.05,x,-.2,z-3.08,panel);box(.1,.1,.1,x,-.7,z-3.12,warn);}box(2.2,.25,1.2,side*8.5,-1.1,z+4.2,trim,true);}
  else if(kind==='escape'){for(let n=0;n<2;n++){const x=side*(8.2+n*3.2);box(2.1,1.8,3.2,x,-.65,z-1.8,trim,true);box(1.75,1.3,.06,x,-.3,z-3.43,panel);box(.08,.08,.08,x,-.05,z-3.48,warn);}box(1.8,.3,1.2,side*8.5,-1.05,z+4.2,trim,true);}
  else if(kind==='power'){for(let n=0;n<4;n++){box(1.15,2.35,.62,side*13.4,-.4,z-4.5+n*3,trim,true);box(.9,1.5,.05,side*13.35,-.2,z-4.5+n*3,panel);for(let j=0;j<3;j++)box(.09,.09,.05,side*(13.0+j*.25),.4,z-4.5+n*3,warn);}box(2.4,.9,1.15,side*8.4,-1.05,z,warn,true);}
  else if(kind==='nav'||kind==='lab'){for(let i=0;i<3;i++){box(2.4,1.05,.55,side*13.2,-.65,z-3.5+i*3.5,trim,true);box(2.2,.72,.06,side*13.15,-.25,z-3.8+i*3.5,panel);}box(2.6,.25,1.5,side*8.5,-.95,z,trim,true);}
  else{for(let i=0;i<4;i++)box(1.7,2.5,1.2,side*8.4,-.35,z-4.5+i*3,warn,true);box(1.4,1.8,.55,side*13.4,-.65,z,wall,true);interactables.push({mesh:createInteractionHitbox(scene,side*13.4,.3,z,1.6,1.9,1.2),action:'hide',name:'Storage locker',detail:'Hide inside the locker and break hostile sight.',hideSpot:{x:side*13.4,z}});}
  for(const x of [side*6.2,side*14])box(.12,.16,11.5,x,2.9,z,pipe);
  // Detailed room dressing, deliberately procedural and non-canonical until source research is complete.
  box(2.1,.12,1.25,cx,3.62,z,trim);box(1.9,.045,1.05,cx,3.7,z,panel);
  for(const dz of [-5.5,5.5]){box(1.35,.08,.22,side*10.1,3.78,z+dz,trim);box(1.15,.035,.08,side*10.1,3.84,z+dz,warn);}
  for(let n=0;n<3;n++){const px=side*(13.65-n*.72),pz=z-4.4+n*4.4;box(.48,2.05,1.25,px,-.38,pz,trim,true);box(.035,1.82,1.08,px-side*.25,-.38,pz,pipe);box(.045,.12,.18,px-side*.28,.05,pz,panel);box(.06,.06,.06,px-side*.29,-.88,pz,warn);}
  box(.16,.22,11.2,side*14.62,2.45,z,pipe);for(let n=0;n<5;n++)box(.2,.42,.2,side*14.5,2.1,z-4.5+n*2.2,trim);
  if(rooms.some(r=>r[0]===side&&r[1]===z)){const forensicId=kind==='quarters'?'quarters-manifest':kind==='nav'?'navigation-buffer':kind==='medical'?'medical-inventory':kind==='engineering'?'engineering-worktag':kind==='storage'?'storage-transfer':'signal-spectrum';
  const forensicX=side*7.45,forensicZ=z+4.35;
  box(.62,.24,.58,forensicX,-1.28,forensicZ,trim);
  box(.34,.035,.28,forensicX,-1.12,forensicZ,panel);
  box(.07,.07,.07,forensicX+.19,-1.08,forensicZ-.12,warn);
  interactables.push({mesh:createInteractionHitbox(scene,forensicX,-.12,forensicZ,1.15,1.65,1.1),action:'forensic',name:'Environmental evidence // '+(kind==='quarters'?'Quarter Assignment Strip':kind==='nav'?'Navigation Buffer Cache':kind==='medical'?'Medical Inventory Seal':kind==='engineering'?'Engineering Work Tag':kind==='storage'?'Storage Transfer Receipt':'Signal Spectrum Printout'),detail:'Recover a local forensic record without altering the original evidence.',forensicId});
  }
  const aftForensicId=kind==='armory'?'armory-log':kind==='cargo'?'cargo-manifest':kind==='security'?'security-access':kind==='airlock'?'airlock-cycle':kind==='escape'?'escape-pod-launch':kind==='power'?'aux-power-trace':null;
  if(aftForensicId){const fx=side*7.45,fz=z+4.35;box(.62,.24,.58,fx,-1.28,fz,trim);box(.34,.035,.28,fx,-1.12,fz,panel);box(.07,.07,.07,fx+.19,-1.08,fz-.12,warn);const labels:{[key:string]:string}={'armory-log':'Armory Inventory Ledger','cargo-manifest':'Cargo Transfer Manifest','security-access':'Security Access Buffer','airlock-cycle':'Airlock Cycle Recorder','escape-pod-launch':'Escape Pod Launch Register','aux-power-trace':'Auxiliary Distribution Trace'};interactables.push({mesh:createInteractionHitbox(scene,fx,-.12,fz,1.15,1.65,1.1),action:'forensic',name:'Environmental evidence // '+labels[aftForensicId],detail:'Recover a local forensic record without altering the original evidence.',forensicId:aftForensicId});}
  const inspectionId=kind==='armory'?'armory-rack-audit':kind==='cargo'?'cargo-restraint-audit':kind==='security'?'security-buffer-audit':kind==='airlock'?'airlock-seal-audit':kind==='escape'?'escape-pod-checklist':kind==='power'?'auxiliary-bus-audit':null;
  if(inspectionId){const ix=side*12.25,iz=z-4.65;box(.58,.2,.5,ix,-1.28,iz,trim);box(.32,.035,.26,ix,-1.12,iz,panel);box(.06,.06,.06,ix+.18,-1.08,iz-.1,warn);interactables.push({mesh:createInteractionHitbox(scene,ix,-.12,iz,1.12,1.6,1.05),action:'inspection',name:'Room inspection // '+name,detail:'Inspect a physical environmental detail and preserve its observation in the vessel survey.',inspectionId});}
  box(.12,.9,.68,side*5.42,.25,z+2.05,trim);box(.035,.52,.48,side*5.34,.28,z+2.05,panel);box(.045,.1,.1,side*5.32,.64,z+1.85,warn);
  if(kind==='quarters'){for(const dz of [-4.5,4.5]){box(1.2,1.4,.12,side*6.1,.15,z+dz,trim);box(1.05,.85,.035,side*6.05,.25,z+dz-.08,panel);}box(1.1,.65,1.5,side*11.7,-1.1,z+5.4,trim,true);box(.85,.055,1.2,side*11.7,-.75,z+5.4,pipe);}
  else if(kind==='medical'){for(const dz of [-4.8,0,4.8]){box(.9,.75,.85,side*11.7,-1.0,z+dz,trim,true);box(.72,.48,.05,side*11.7,-.82,z+dz-.45,panel);}const tank=new T.Mesh(new T.CylinderGeometry(.28,.28,1.45,16),cachedMaterial('medical-tank-glass',()=>new T.MeshStandardMaterial({color:0x8aaba7,metalness:.25,roughness:.2,transparent:true,opacity:.58})));tank.position.set(side*7,-.68,z+5.3);scene.add(tank);}
  else if(kind==='engineering'){for(let n=0;n<4;n++){const run=new T.Mesh(new T.CylinderGeometry(.075,.075,7,10),pipe);run.rotation.x=Math.PI/2;run.position.set(side*(6.3+n*.48),2.6,z);scene.add(run);}for(let n=0;n<3;n++){const wheel=new T.Mesh(new T.TorusGeometry(.25,.055,8,18),warn);wheel.position.set(side*7.3,-.25,z-4+n*4);scene.add(wheel);}}
  else if(kind==='nav'||kind==='lab'){for(let n=0;n<3;n++){box(.08,1.3,.08,side*(7+n*1.2),-.5,z+5.4,pipe);box(.85,.06,.9,side*(7+n*1.2),.2,z+5.4,panel);}if(kind==='lab')for(let n=0;n<3;n++){const vial=new T.Mesh(new T.CylinderGeometry(.16,.16,.72,12),cachedMaterial('lab-vial-glass',()=>new T.MeshStandardMaterial({color:0x91b8ad,metalness:.1,roughness:.18,transparent:true,opacity:.5,emissive:0x17352d})));vial.position.set(side*(7+n*.9),-.42,z-5.1);scene.add(vial);}}
  else{for(let n=0;n<4;n++){box(.1,2.4,.12,side*(6.7+n*1.7),-.3,z+5.2,pipe);for(let row=0;row<2;row++)box(1.45,.08,1.1,side*(7.4+n*1.7),-.95+row*1.05,z+5.2,trim);}}

 }
 // A localized decompression fault gives the corridor a repairable environmental threat.
 box(.18,1.15,.72,4.42,-.05,-46.5,trim);
 box(.055,.82,.48,4.31,-.05,-46.5,warn);
 box(.06,.12,.12,4.27,.22,-46.5,panel);
 interactables.push({mesh:createInteractionHitbox(scene,4.05,.15,-46.5,1.25,1.7,1.25),action:'repair',name:'Corridor pressure-seal control',detail:'Isolate the damaged pressure seal before crossing the breach zone.',repairId:'seal'});
 // Command/flight deck at the end of the spine.
 box(3.75,5.7,.35,-3.25,1.15,-71,wall,true);box(3.75,5.7,.35,3.25,1.15,-71,wall,true);
 const hatch=new T.Group();hatch.position.set(-1.36,-.15,-71);scene.add(hatch);
 const hatchLeaf=new T.Mesh(new T.BoxGeometry(2.72,2.95,.16),mat(0x344146,.72,.4));hatchLeaf.position.x=1.36;hatchLeaf.castShadow=true;hatch.add(hatchLeaf);
 const hatchCollider={box:new T.Box3().setFromObject(hatchLeaf).expandByScalar(.05),active:true};colliders.push(hatchCollider);
 interactables.push({mesh:hatchLeaf,action:'door',name:'COMMAND DECK BULKHEAD',detail:'Open the forward pressure bulkhead.',door:hatch,collider:hatchCollider,openAngle:Math.PI/2});
 box(10.3,.35,10,0,-1.65,-76,floor,true);box(10.3,.35,10,0,4.05,-76,trim);
 box(.35,5.7,10,-5.12,1.15,-76,wall,true);box(.35,5.7,10,5.12,1.15,-76,wall,true);sign('COMMAND / FLIGHT DECK',0,3.35,-80.7);
 const bridgeLight=new T.PointLight(0x9bc3c0,16,18,2);bridgeLight.position.set(0,3.2,-76);scene.add(bridgeLight);
 for(const x of [-3.5,-1.2,1.2,3.5]){box(1.1,1.2,1,x,-.65,-78.5,trim,true);box(.9,.7,.06,x,-.35,-79.05,panel);}
 function crewMemoryStation(id:CrewMemoryId,name:string,x:number,z:number){box(.72,.46,.52,x,-.62,z,trim,true);box(.48,.035,.32,x,-.36,z-.02,cachedMaterial('crew-memory-screen',()=>new T.MeshStandardMaterial({color:0x83bca9,emissive:0x3e806c,emissiveIntensity:1.4})));const led=new T.PointLight(0x75c8a6,.75,2.1);led.position.set(x,-.12,z-.1);scene.add(led);interactables.push({mesh:createInteractionHitbox(scene,x,-.12,z,.95,1.65,1.05),action:'crew-memory',name,detail:'Recover a personal crew memory and listen to its original voice account.',crewMemoryId:id});}
crewMemoryStation('case-memory','Commander personal memory',-12.7,-12);
crewMemoryStation('forrest-memory','Pilot navigation memo',12.7,-12);
crewMemoryStation('mateo-memory','Medical research note',-12.7,-34);
crewMemoryStation('darren-memory','Engineer maintenance memo',8.1,-39.1);
crewMemoryStation('nicholas-memory','CAPCOM queued message',-12.7,-56);
crewMemoryStation('joseph-memory','Science signal memo',12.7,-56);
crewMemoryStation('case-memory-02','Commander private reflection',-10.9,-12);
crewMemoryStation('forrest-memory-02','Pilot raw-track journal',10.9,-12);
crewMemoryStation('mateo-memory-02','Mission specialist personal note',-10.9,-34);
crewMemoryStation('darren-memory-02','Engineer shift journal',6.3,-39.1);
crewMemoryStation('nicholas-memory-02','CAPCOM personal message',-10.9,-56);
crewMemoryStation('joseph-memory-02','Science private lab journal',10.9,-56);
const crewApparitions=crewPresenceCatalog.filter(item=>item.appearance==='visual').map((item,index)=>{
 const group=new T.Group();group.position.set(item.x,-1.4,item.z);group.visible=false;
 // A low-cost, anatomically layered crew silhouette. All pieces share one
 // translucent material so the existing apparition fade remains synchronized.
 const glow=new T.MeshStandardMaterial({color:0x9bd7c7,emissive:0x244b43,emissiveIntensity:.38,roughness:.82,metalness:.04,transparent:true,opacity:0,depthWrite:false});
 const torso=new T.Group();torso.position.y=.86;group.add(torso);
 // Small silhouette differences keep the six crew members visually distinct
 // while preserving the shared animation rig and low polygon budget.
 const buildProfile=item.crew==='case'?{width:1.04,height:1.01,depth:1.02}
  :item.crew==='forrest'?{width:.94,height:1.035,depth:.96}
  :item.crew==='mateo'?{width:.98,height:.99,depth:1.01}
  :item.crew==='darren'?{width:1.07,height:1,depth:1.04}
  :item.crew==='nicholas'?{width:.96,height:1.025,depth:.98}
  :{width:1,height:.985,depth:1.03};
 torso.scale.set(buildProfile.width,buildProfile.height,buildProfile.depth);
 const add=(geometry:T.BufferGeometry,x:number,y:number,z:number,scale?:[number,number,number])=>{
  const mesh=new T.Mesh(geometry,glow);mesh.position.set(x,y,z);if(scale)mesh.scale.set(...scale);mesh.castShadow=false;mesh.receiveShadow=false;torso.add(mesh);return mesh;
 };
 // Flight suit: shaped chest, shoulders, waist, collar, utility belt and pockets.
 add(new T.CapsuleGeometry(.205,.66,6,10),0,0,0,[1.05,1,.82]);
 add(new T.SphereGeometry(.235,12,10),0,.27,0,[1.32,.62,.88]);
 add(new T.CylinderGeometry(.155,.19,.22,10),0,-.38,.005);
 add(new T.TorusGeometry(.205,.018,5,16),0,-.39,0,[1,.65,.8]).rotation.x=Math.PI/2;
 add(new T.BoxGeometry(.16,.12,.035),-.105,.12,-.185);
 add(new T.BoxGeometry(.16,.12,.035),.105,.12,-.185);
 add(new T.BoxGeometry(.105,.09,.045),0,-.1,-.19);
 // Tailored flight-suit construction: a front closure, reinforced seams,
 // harness webbing and readable utility-pocket geometry.
 add(new T.BoxGeometry(.026,.43,.025),0,.005,-.214);
 const harnessLeft=add(new T.BoxGeometry(.045,.49,.035),-.105,.015,-.205);harnessLeft.rotation.z=-.2;
 const harnessRight=add(new T.BoxGeometry(.045,.49,.035),.105,.015,-.205);harnessRight.rotation.z=.2;
 add(new T.BoxGeometry(.18,.035,.035),0,.245,-.205);
 // Crew-specific uniform markings: rank bars and role patches remain geometric
 // so they are readable at apparition scale without extra textures.
 const nameplate=add(new T.BoxGeometry(.12,.045,.018),0,.19,-.241);
 const rankBars=item.crew==='case'?3:item.crew==='nicholas'?2:1;
 for(let bar=0;bar<rankBars;bar++)add(new T.BoxGeometry(.045,.012,.012),-.16+bar*.052,.255,-.225);
 const rolePatch=add(new T.BoxGeometry(.105,.105,.018),.19,.17,-.222);
 rolePatch.rotation.z=.12;
 if(item.crew==='case'){
  add(new T.BoxGeometry(.14,.025,.02),-.23,.29,-.205);
  add(new T.BoxGeometry(.14,.025,.02),.23,.29,-.205);
 }else if(item.crew==='forrest'){
  const wing=add(new T.ConeGeometry(.065,.14,4),.19,.17,-.235);wing.rotation.z=Math.PI/2;
 }else if(item.crew==='mateo'){
  add(new T.BoxGeometry(.045,.075,.02),.19,.17,-.24);
  add(new T.BoxGeometry(.105,.035,.02),.19,.17,-.24);
 }else if(item.crew==='darren'){
  const crossedTool=add(new T.BoxGeometry(.025,.13,.02),.19,.17,-.24);crossedTool.rotation.z=.55;
  const secondTool=add(new T.BoxGeometry(.025,.13,.02),.19,.17,-.24);secondTool.rotation.z=-.55;
 }else if(item.crew==='nicholas'){
  add(new T.BoxGeometry(.07,.08,.025),.19,.17,-.24);
  add(new T.BoxGeometry(.045,.012,.02),.19,.17,-.26);
 }else{
  const orbit=add(new T.TorusGeometry(.045,.009,4,12),.19,.17,-.24);
  orbit.rotation.x=Math.PI/2;
 }
 for(const side of [-1,1]){
  add(new T.BoxGeometry(.19,.035,.035),side*.115,-.01,-.208);
  add(new T.BoxGeometry(.18,.055,.045),side*.105,.19,-.218);
  add(new T.BoxGeometry(.11,.045,.045),side*.105,.115,-.22);
  add(new T.BoxGeometry(.055,.22,.035),side*.23,.02,-.005);
 }
 // Neck and head with jaw, ears, nose, brow and hairline to avoid a featureless orb.
 const head=new T.Group();head.position.set(0,.55,-.015);torso.add(head);
 const skull=new T.Mesh(new T.SphereGeometry(.17,16,12),glow);skull.scale.set(.86,1.08,.92);head.add(skull);
 const jaw=new T.Mesh(new T.SphereGeometry(.125,12,9),glow);jaw.scale.set(.82,.65,.88);jaw.position.set(0,-.105,-.035);head.add(jaw);
 const nose=new T.Mesh(new T.ConeGeometry(.035,.105,7),glow);nose.rotation.x=-Math.PI/2;nose.position.set(0,-.005,-.17);head.add(nose);
 const brow=new T.Mesh(new T.BoxGeometry(.205,.035,.045),glow);brow.position.set(0,.055,-.145);head.add(brow);
 // Subtle facial planes keep the crew readable as people without turning
 // the apparition into a blank, spherical mannequin.
 for(const side of [-1,1]){
  const cheek=new T.Mesh(new T.SphereGeometry(.073,10,8),glow);cheek.scale.set(1,.62,.48);cheek.position.set(side*.09,-.055,-.118);head.add(cheek);
  const eyelid=new T.Mesh(new T.BoxGeometry(.075,.018,.035),glow);eyelid.position.set(side*.067,.025,-.154);head.add(eyelid);
  const iris=new T.Mesh(new T.SphereGeometry(.012,7,6),glow);iris.position.set(side*.067,.018,-.166);head.add(iris);
  const nostril=new T.Mesh(new T.SphereGeometry(.012,6,5),glow);nostril.position.set(side*.018,-.035,-.19);head.add(nostril);
 }
 const mouth=new T.Mesh(new T.BoxGeometry(.075,.012,.025),glow);mouth.position.set(0,-.105,-.15);head.add(mouth);
 const chin=new T.Mesh(new T.SphereGeometry(.068,9,7),glow);chin.scale.set(1,.48,.55);chin.position.set(0,-.145,-.085);head.add(chin);
 const hair=new T.Mesh(new T.SphereGeometry(.174,14,9,0,Math.PI*2,0,Math.PI*.43),glow);hair.scale.set(1,.8,1);hair.position.y=.075;head.add(hair);
 for(const side of [-1,1]){
  const ear=new T.Mesh(new T.SphereGeometry(.035,8,7),glow);ear.position.set(side*.153,-.005,-.005);head.add(ear);
  const eye=new T.Mesh(new T.SphereGeometry(.018,8,6),glow);eye.position.set(side*.067,.018,-.148);head.add(eye);
  const boot=new T.Mesh(new T.BoxGeometry(.16,.12,.29),glow);boot.position.set(side*.12,-.82,-.055);torso.add(boot);
 }
 const neck=new T.Mesh(new T.CylinderGeometry(.065,.085,.16,9),glow);neck.position.y=.36;torso.add(neck);
 const collar=new T.Mesh(new T.TorusGeometry(.09,.018,5,16),glow);collar.position.set(0,.31,-.005);collar.rotation.x=Math.PI/2;torso.add(collar);
 // Articulated arms retain the existing animation pivots and add forearms, cuffs and hands.
 const leftArm=new T.Group();leftArm.position.set(-.285,.25,0);torso.add(leftArm);
 const rightArm=new T.Group();rightArm.position.set(.285,.25,0);torso.add(rightArm);
 const leftForearm=new T.Group();leftForearm.position.y=-.34;leftArm.add(leftForearm);
 const rightForearm=new T.Group();rightForearm.position.y=-.34;rightArm.add(rightForearm);
 for(const [arm,forearm] of [[leftArm,leftForearm],[rightArm,rightForearm]] as const){
  const shoulder=new T.Mesh(new T.SphereGeometry(.12,10,8),glow);shoulder.scale.set(1,.9,.9);arm.add(shoulder);
  const upper=new T.Mesh(new T.CapsuleGeometry(.072,.31,5,8),glow);upper.position.y=-.18;arm.add(upper);
  const elbow=new T.Mesh(new T.SphereGeometry(.068,8,7),glow);elbow.position.y=-.34;arm.add(elbow);
  const lower=new T.Mesh(new T.CapsuleGeometry(.058,.27,5,8),glow);lower.position.y=-.14;forearm.add(lower);
  const cuff=new T.Mesh(new T.CylinderGeometry(.061,.061,.055,8),glow);cuff.position.y=-.285;forearm.add(cuff);
  const hand=new T.Mesh(new T.SphereGeometry(.068,9,7),glow);hand.scale.set(.8,1.05,.7);hand.position.y=-.34;forearm.add(hand);
  // Individually shaped fingers and an opposing thumb make the hand silhouette legible.
  for(let finger=0;finger<4;finger++){
   const digit=new T.Mesh(new T.CapsuleGeometry(.012,.052,3,5),glow);
   digit.position.set((finger-1.5)*.026,-.405,-.012);digit.rotation.z=(finger-1.5)*-.08;forearm.add(digit);
  }
  const thumb=new T.Mesh(new T.CapsuleGeometry(.014,.045,3,5),glow);
  thumb.position.set(arm===leftArm?.065:-.065,-.365,-.012);thumb.rotation.z=arm===leftArm?-.7:.7;forearm.add(thumb);
 }
 // Hip and articulated legs with distinct knees and boots.
 // Compact life-support/radio pack sits behind the suit; antenna and hose
 // distinguish crew equipment from an unadorned human outline.
 const radioPack=new T.Mesh(new T.BoxGeometry(.27,.38,.13),glow);radioPack.position.set(0,.02,.19);torso.add(radioPack);
 const packTop=new T.Mesh(new T.BoxGeometry(.19,.07,.15),glow);packTop.position.set(0,.245,.19);torso.add(packTop);
 const antenna=new T.Mesh(new T.CylinderGeometry(.009,.009,.22,5),glow);antenna.position.set(.09,.31,.19);antenna.rotation.z=-.12;torso.add(antenna);
 const commMic=new T.Mesh(new T.SphereGeometry(.025,7,6),glow);commMic.position.set(.18,.28,-.12);torso.add(commMic);
 // Role-specific carried equipment helps identify the crew before a subtitle
 // or name prompt appears.
 if(item.crew==='case'){
  const commandSlate=new T.Mesh(new T.BoxGeometry(.17,.23,.035),glow);commandSlate.position.set(-.29,-.12,-.13);commandSlate.rotation.z=-.18;torso.add(commandSlate);
  const slateClip=new T.Mesh(new T.BoxGeometry(.09,.025,.025),glow);slateClip.position.set(-.29,.015,-.15);torso.add(slateClip);
 }else if(item.crew==='forrest'){
  const navPad=new T.Mesh(new T.BoxGeometry(.13,.2,.035),glow);navPad.position.set(.29,-.14,-.1);navPad.rotation.z=.22;torso.add(navPad);
  const wristBand=new T.Mesh(new T.TorusGeometry(.075,.014,5,12),glow);wristBand.position.set(.29,-.26,-.1);torso.add(wristBand);
 }else if(item.crew==='mateo'){
  const medScanner=new T.Mesh(new T.BoxGeometry(.12,.2,.06),glow);medScanner.position.set(-.28,-.15,-.12);torso.add(medScanner);
  const sampleVial=new T.Mesh(new T.CylinderGeometry(.025,.025,.13,7),glow);sampleVial.position.set(.27,-.16,-.08);torso.add(sampleVial);
 }else if(item.crew==='darren'){
  const wrenchGrip=new T.Mesh(new T.CylinderGeometry(.018,.018,.2,6),glow);wrenchGrip.position.set(.27,-.15,-.08);wrenchGrip.rotation.z=.45;torso.add(wrenchGrip);
  const wrenchJaw=new T.Mesh(new T.TorusGeometry(.035,.012,4,8,Math.PI),glow);wrenchJaw.position.set(.22,-.04,-.08);torso.add(wrenchJaw);
 }else if(item.crew==='nicholas'){
  const headset=new T.Mesh(new T.TorusGeometry(.18,.018,5,16,Math.PI),glow);headset.position.set(0,.56,.005);headset.rotation.z=Math.PI;torso.add(headset);
  const micBoom=new T.Mesh(new T.CylinderGeometry(.008,.008,.18,5),glow);micBoom.position.set(.15,.48,-.13);micBoom.rotation.z=-.55;torso.add(micBoom);
 }else{
  const sensorCase=new T.Mesh(new T.BoxGeometry(.2,.15,.12),glow);sensorCase.position.set(.27,-.18,.08);torso.add(sensorCase);
  const sensorLoop=new T.Mesh(new T.TorusGeometry(.045,.01,4,10),glow);sensorLoop.position.set(.27,-.18,-.01);torso.add(sensorLoop);
 }
 for(const side of [-1,1]){
  const pouch=new T.Mesh(new T.BoxGeometry(.09,.11,.08),glow);pouch.position.set(side*.23,-.37,-.015);torso.add(pouch);
 }
 const pelvis=new T.Mesh(new T.SphereGeometry(.19,12,9),glow);pelvis.scale.set(1,.72,.82);pelvis.position.set(0,-.48,.01);torso.add(pelvis);
 const leftLeg=new T.Group();leftLeg.position.set(-.115,-.48,0);torso.add(leftLeg);
 const rightLeg=new T.Group();rightLeg.position.set(.115,-.48,0);torso.add(rightLeg);
 for(const leg of [leftLeg,rightLeg]){
  const thigh=new T.Mesh(new T.CapsuleGeometry(.082,.32,5,8),glow);thigh.position.y=-.18;leg.add(thigh);
  const knee=new T.Mesh(new T.SphereGeometry(.073,8,7),glow);knee.position.y=-.35;leg.add(knee);
  const shin=new T.Mesh(new T.CapsuleGeometry(.065,.32,5,8),glow);shin.position.y=-.53;leg.add(shin);
  const sole=new T.Mesh(new T.BoxGeometry(.17,.035,.31),glow);sole.position.set(0,-.75,-.055);leg.add(sole);
 }
 scene.add(group);
 return {id:item.id as CrewPresenceId,crew:item.crew,group,material:glow,baseX:item.x,baseZ:item.z,baseY:-1.4,phase:index*1.73,torso,head,leftArm,rightArm,leftForearm,rightForearm,leftLeg,rightLeg};
});
function recorder(id:'quarters-01'|'navigation-01'|'medical-01'|'signal-01',name:string,x:number,z:number){box(.62,.28,.42,x,-.52,z,trim);box(.32,.035,.2,x,-.36,z-.02,cachedMaterial('recorder-display',()=>new T.MeshStandardMaterial({color:0x85b7a8,emissive:0x427d6d,emissiveIntensity:1.1})));const led=new T.PointLight(0x68bba1,.55,1.4);led.position.set(x,-.2,z);scene.add(led);interactables.push({mesh:createInteractionHitbox(scene,x,-.2,z,.9,1.6,.9),action:'recording',name,detail:'Recover and review a crew transmission.',recordingId:id});}
 box(.42,.26,.62,-12.2,-1.05,-33.5,warn);box(.28,.06,.34,-12.2,-.89,-33.5,panel);interactables.push({mesh:createInteractionHitbox(scene,-12.2,-.05,-33.5,1.2,1.7,1.1),action:'pickup',name:'Emergency medical kit',detail:'Recover a single-use field medical kit.',pickupId:'medkit'});box(.5,.22,.72,-12.4,-1.08,-56.2,panel);box(.34,.045,.48,-12.4,-.93,-56.2,cachedMaterial('battery-cell-glow',()=>new T.MeshStandardMaterial({color:0x6f9b82,emissive:0x285b42,emissiveIntensity:.7})));const batteryLed=new T.PointLight(0x69aa80,.35,1.8);batteryLed.position.set(-12.4,-.48,-56.2);scene.add(batteryLed);interactables.push({mesh:createInteractionHitbox(scene,-12.4,-.1,-56.2,1.15,1.6,1.1),action:'pickup',name:'Emergency flashlight battery cell',detail:'Install a replacement cell and restore flashlight charge.',pickupId:'battery-cell'});
 recorder('quarters-01','Crew quarters voice note',-8,-9);recorder('navigation-01','Navigation maintenance note',8,-9);recorder('medical-01','Medical bay incident report',-8,-31);recorder('signal-01','Unsent engineering transmission',8,-53);
 box(1.15,1.6,.48,-3.9,-.55,-3,trim,true);box(.98,.86,.06,-3.9,-.34,-3.28,panel);
 interactables.push({mesh:createInteractionHitbox(scene,-3.9,.3,-3,1.5,1.8,1.1),action:'terminal',name:'Communications terminal',detail:'Read the local communications diagnostics.'});
 box(1,.8,.85,-2.8,-.95,-17,warn,true);interactables.push({mesh:createInteractionHitbox(scene,-2.8,-.2,-17,1.2,1.6,1.2),action:'evidence',name:'Sealed equipment case',detail:'A sealed maintenance case.'});
 box(1,1.3,.28,13.8,-.55,-34,trim,true);interactables.push({mesh:createInteractionHitbox(scene,13.8,.3,-34,1.3,1.8,.9),action:'system',name:'Engineering power panel',detail:'Auxiliary power distribution.'});
 box(1.05,.7,.7,11.5,-.85,-31.5,trim,true);box(.5,.36,.08,11.5,-.7,-31.9,warn);interactables.push({mesh:createInteractionHitbox(scene,11.5,-.1,-31.5,1.3,1.8,1.1),action:'repair',name:'Auxiliary fuse rack',detail:'Isolate and replace the failed distribution fuse.',repairId:'fuse'});
 box(.55,1.1,.55,12.1,-.45,-37.5,trim,true);const valve=new T.Mesh(new T.TorusGeometry(.32,.065,8,20),warn);valve.position.set(12.1,.1,-37.5);scene.add(valve);interactables.push({mesh:createInteractionHitbox(scene,12.1,.2,-37.5,1.2,1.8,1.2),action:'repair',name:'Coolant bypass valve',detail:'Restore coolant flow to the life-support regulator.',repairId:'coolant'});const coolantAlarmLight=new T.PointLight(0xff3929,0,5,2);coolantAlarmLight.position.set(12.1,1.35,-37.5);scene.add(coolantAlarmLight);const coolantSteamGeometry=new T.BufferGeometry();coolantSteamGeometry.setAttribute('position',new T.BufferAttribute(new Float32Array(24*3),3));const coolantSteam=new T.Points(coolantSteamGeometry,new T.PointsMaterial({color:0x9bb9b5,size:.11,transparent:true,opacity:.42,depthWrite:false}));coolantSteam.position.set(12.1,.05,-37.5);coolantSteam.visible=true;scene.add(coolantSteam);
 // A physically modelled low-clearance service duct runs along the starboard transit spine.
 // Its open end hatches are the only entry/exit points; movement inside is constrained by VentSystem.
 box(.14,1.85,49.6,3.02,-.52,-34,wall,true);
 box(.14,1.85,49.6,4.48,-.52,-34,wall,true);
 box(1.6,.12,49.6,3.75,.42,-34,trim,true);
 for(let z=-10;z>=-58;z-=2){box(1.35,.045,.06,3.75,.28,z,pipe);box(.08,.08,.08,3.02,.3,z,warn);box(.08,.08,.08,4.48,.3,z,warn);}
 for(const [id,z,label] of [['start',-9.2,'SERVICE VENT ACCESS / A'],['end',-58.8,'SERVICE VENT ACCESS / B']] as const){
  box(1.25,1.7,.14,3.75,-.52,z,trim);
  box(1.02,1.45,.055,3.75,-.48,z-.09,panel);
  for(const y of [-1.05,-.72,-.39,-.06,.27])box(.86,.045,.035,3.75,y,z-.13,pipe);
  interactables.push({mesh:createInteractionHitbox(scene,2.75,.05,z-.35,1.35,1.8,1.2),action:'vent',name:label,detail:'Crawl through the connected maintenance duct.',ventId:id});
 }
 // A sealed forward gallery becomes accessible only after the investigator closes the debrief.
 // The bulkhead uses a real collider and the same occupancy-safe door transition as the ship's other doors.
 const galleryGate=new T.Group();galleryGate.position.set(-5,-.15,-82);scene.add(galleryGate);
 const galleryLeaf=new T.Mesh(new T.BoxGeometry(10,2.95,.16),mat(0x344146,.72,.4));galleryLeaf.position.set(5,0,0);galleryLeaf.castShadow=true;galleryGate.add(galleryLeaf);
 const galleryStripe=new T.Mesh(new T.BoxGeometry(9.6,.12,.18),warn);galleryStripe.position.set(5,.72,0);galleryGate.add(galleryStripe);
 const galleryCollider={box:new T.Box3().setFromObject(galleryLeaf).expandByScalar(.05),active:true};colliders.push(galleryCollider);
 interactables.push({mesh:galleryLeaf,action:'door',name:'FORWARD OBSERVATION BULKHEAD',detail:'The sealed observation gallery requires a completed investigator debrief.',door:galleryGate,collider:galleryCollider,openAngle:Math.PI/2,postgameGate:true});
 box(10.3,.35,22,0,-1.65,-92,floor,true);box(10.3,.35,22,0,4.05,-92,trim);
 box(.35,5.7,22,-5.12,1.15,-92,wall,true);box(.35,5.7,22,5.12,1.15,-92,wall,true);
 box(2.2,5.7,.35,-4.05,1.15,-103,wall,true);box(2.2,5.7,.35,4.05,1.15,-103,wall,true);
 box(2.2,1.45,.35,0,3.27,-103,wall,true);box(2.2,1.45,.35,0,-.97,-103,wall,true);
 const observationGlass=new T.Mesh(new T.BoxGeometry(5.7,2.8,.12),new T.MeshPhysicalMaterial({color:0x8eb5bd,metalness:.18,roughness:.12,transparent:true,opacity:.22,transmission:.45,thickness:.12,emissive:0x10252c,emissiveIntensity:.28}));observationGlass.position.set(0,1.35,-102.78);scene.add(observationGlass);colliders.push({box:new T.Box3().setFromObject(observationGlass).expandByScalar(-.025),active:true});
 for(let i=0;i<42;i++){const x=((i*37)%97)/97*10-5,y=((i*19)%53)/53*4.8-.7;const star=new T.Mesh(new T.SphereGeometry(i%7===0?.035:.018,6,5),new T.MeshBasicMaterial({color:i%5===0?0x9bc8d2:0xd4dedc}));star.position.set(x,y,-104.2);scene.add(star);}
 const galleryLight=new T.PointLight(0x8eafb8,1.1,16,2);galleryLight.position.set(0,3.15,-91);scene.add(galleryLight);const galleryEmergencyLights=[-3.8,3.8].map(x=>{const l=new T.PointLight(0x9d4938,1.1,8,2);l.position.set(x,2.7,-91);scene.add(l);return l;});
 sign('FORWARD OBSERVATION / ARCHIVE',0,3.35,-86);
 box(1.5,.85,.72,-3.35,-.95,-90,trim,true);box(1.2,.48,.05,-3.35,-.48,-90,panel);
 interactables.push({mesh:createInteractionHitbox(scene,-3.35,-.05,-90,1.5,1.8,1.2),action:'postgame',name:'Observation journal terminal',detail:'Review a personal observation log.',postgameId:'window-log'});
 box(1.2,.72,.8,3.25,-1.02,-93,trim,true);box(.9,.05,.48,3.25,-.63,-93,warn);
 interactables.push({mesh:createInteractionHitbox(scene,3.25,-.05,-93,1.5,1.8,1.2),action:'postgame',name:'Forward flight recorder',detail:'Recover a surviving flight-recorder buffer.',postgameId:'flight-recorder'});
 box(2.6,.25,.9,0,-1.18,-86.5,trim,true);box(2.35,.08,.65,0,-1.03,-86.5,panel);
 interactables.push({mesh:createInteractionHitbox(scene,0,-.05,-86.5,2.8,1.8,1.2),action:'postgame',name:'Unsent crew memorial',detail:'Review an unfinished memorial draft.',postgameId:'crew-memorial'});
 // Auxiliary observation-array console: its three physical controls are operated through a dedicated panel.
 box(1.7,1.2,.82,-3.25,-.95,-97,trim,true);box(1.48,.72,.06,-3.25,-.52,-97.43,panel);
 const gallerySwitches:T.Mesh[]=[];
 for(let i=0;i<3;i++){const sw=box(.2,.32,.16,-3.75+i*.5,-.1,-97.5,i===0?warn:pipe);gallerySwitches.push(sw);protectedBoxMeshes.add(sw);const lamp=new T.PointLight(0x9ac9ad,.08,1.5,2);lamp.position.set(-3.75+i*.5,.25,-97.55);scene.add(lamp);}
 sign('ARRAY POWER / MANUAL RESTORE',-3.2,1.25,-97,0);
 interactables.push({mesh:createInteractionHitbox(scene,-3.25,-.05,-97,2.2,2,1.5),action:'postgame-console',name:'Observation array power console',detail:'Isolate, route and stabilize the auxiliary observation array.'});
 interactables.push({mesh:createInteractionHitbox(scene,3.25,-.05,-99,1.7,1.8,1.2),action:'postgame',name:'Cached return-pulse trace',detail:'Recover the signal trace after restoring gallery array power.',postgameId:'signal-echo'});

 // Render chunks are separated after world construction so the existing authored geometry,
 // colliders and interaction references remain unchanged. Hidden groups are not traversed by Three.js,
 // so their meshes do not issue draw calls or upload GPU buffers until the player can see that area.
 const worldChunks:{descriptor:{id:string;kind:'room'|'corridor'|'deck'|'gallery';minX:number;maxX:number;minZ:number;maxZ:number;doorName?:string;deck?:'upper'|'lower';renderDistance?:number;preloadX?:number;preloadZ?:number;preloadDistance?:number};group:T.Group}[]=[];
 const attachChunk=(id:string,kind:'room'|'corridor'|'deck'|'gallery',bounds:{minX:number;maxX:number;minZ:number;maxZ:number},doorName?:string,renderDistance?:number,preload?:{x:number;z:number;distance?:number},deck:'upper'|'lower'='upper')=>{
  const group=new T.Group();group.name='world-chunk:'+id;group.visible=false;scene.add(group);
  worldChunks.push({descriptor:{id,kind,deck,...bounds,...(doorName?{doorName}:{}),...(renderDistance===undefined?{}:{renderDistance}),...(preload?{preloadX:preload.x,preloadZ:preload.z,preloadDistance:preload.distance??5.5}:{})},group});return group;
 };
 const doorRoots=new Set(interactables.filter(target=>target.action==='door'&&target.door).map(target=>target.door!));
 const roomGroups=allRooms.map(([side,z,name])=>({side,z,name,group:attachChunk('room-'+name.toLowerCase().replaceAll(' ','-'),'room',{minX:side<0?-15.5:5.2,maxX:side<0?-5.2:15.5,minZ:z-7.2,maxZ:z+7.2},name,undefined,{x:side*5,z,distance:5.5},z<=-110?'lower':'upper')}));
  const engineeringRoomGroup=roomGroups.find(item=>item.name==='ENGINEERING');if(engineeringRoomGroup){scene.remove(coolantSteam);engineeringRoomGroup.group.add(coolantSteam);}
  for(const apparition of crewApparitions){const room=roomGroups.find(item=>Math.abs(apparition.baseX)>5.2&&Math.abs(apparition.baseX)<15.6&&Math.abs(apparition.baseZ-item.z)<=7.25);if(room){scene.remove(apparition.group);room.group.add(apparition.group);}}
 const deckGroup=attachChunk('command-deck','deck',{minX:-5.2,maxX:5.2,minZ:-81.5,maxZ:-70},'COMMAND DECK BULKHEAD',undefined,{x:0,z:-71,distance:6});
 const galleryGroup=attachChunk('observation-gallery','gallery',{minX:-5.2,maxX:5.2,minZ:-110,maxZ:-81.5},'FORWARD OBSERVATION BULKHEAD',undefined,{x:0,z:-82,distance:6});
 const crewEraStations=[
  {id:'planning-record' as const,group:roomGroups.find(room=>room.name==='NAVIGATION')?.group,x:13.15,z:-14.6,label:'MISSION PLANNING RECORD // 2009-02-04',detail:'Review the dossier-supplied planning date. This is an original interactive adaptation checkpoint; no planning decisions are asserted.'},
  {id:'crew-announcement' as const,group:roomGroups.find(room=>room.name==='CREW QUARTERS')?.group,x:-13.15,z:-14.6,label:'CREW ANNOUNCEMENT // 2010-11-29',detail:'Review the five-person flight roster and Nicholas Stewart’s ground-side CAPCOM role as listed by the selected dossier.'},
  {id:'launch-orbit-record' as const,group:deckGroup,x:0,z:-75.2,label:'LAUNCH & JUPITER ORBIT RECORD // 2011',detail:'Preserve the selected dossier dates: launch 2011-03-23 and Jupiter orbit 2011-03-26. No transit events are invented.'}
 ];
 for(const station of crewEraStations){if(!station.group)continue;box(.9,.68,.52,station.x,-1.02,station.z,trim,true,station.group);box(.72,.38,.05,station.x,-.65,station.z-.27,panel,false,station.group);box(.1,.12,.06,station.x-.27,-.12,station.z-.31,warn,false,station.group);interactables.push({mesh:createInteractionHitbox(station.group,station.x,-.05,station.z,1.5,1.8,1.25),action:'crew-era',name:station.label,detail:station.detail,crewEraId:station.id});}
  // Ordered reconstruction stations live inside existing door-aware chunks; no new render loop is introduced.
  const beatStations=[{id:'first-contact' as const,group:galleryGroup,x:3.15,z:-101.2,label:'FIRST CONTACT // CAMERA ROOM DOSSIER RECORD'},{id:'ambush' as const,group:roomGroups.find(room=>room.name==='SIGNAL LAB')?.group,x:11.2,z:-54,label:'AMBUSH // SIGNAL INTERRUPTION RECORD'},{id:'survival' as const,group:roomGroups.find(room=>room.name==='ARMORY')?.group,x:-11.2,z:-123,label:'SURVIVAL // ARMORY AND ESCAPE POD RECORD'}];
  for(const station of beatStations){if(!station.group)continue;box(.92,.68,.52,station.x,-1.02,station.z,trim,true,station.group);box(.72,.38,.05,station.x,-.65,station.z-.27,panel,false,station.group);box(.1,.12,.06,station.x-.27,-.12,station.z-.31,warn,false,station.group);interactables.push({mesh:createInteractionHitbox(station.group,station.x,-.05,station.z,1.5,1.8,1.25),action:'incident-beat',name:station.label,detail:'Review the source-qualified incident beat reconstruction. This is a 2016 investigator archive interaction, not a claim to recreate undocumented actions.',incidentBeatId:station.id});}
  // Physical analysis consoles create a player-led review workflow without fabricating a 2011 reenactment.
  const firstContactBench=[{id:'location-anchor' as const,x:-3.35,label:'FIRST CONTACT // LOCATION ANCHOR',detail:'Compare the Camera Room location reference against the selected dossier statement.'},{id:'subject-reference' as const,x:0,label:'FIRST CONTACT // SUBJECT REFERENCE',detail:'Verify the named crew member and preserve only the stated outside-room relationship.'},{id:'time-uncertainty' as const,x:3.35,label:'FIRST CONTACT // TIME & SEQUENCE LIMIT',detail:'Mark the absent incident time and incomplete sequence as unresolved.'}];
  for(const item of firstContactBench){const z=-96.1;box(1.05,.82,.58,item.x,-1.05,z,trim,true,galleryGroup);box(.84,.5,.06,item.x,-.62,z-.3,panel,false,galleryGroup);box(.12,.12,.07,item.x-.31,-.12,z-.34,warn,false,galleryGroup);interactables.push({mesh:createInteractionHitbox(galleryGroup,item.x,-.04,z,1.65,1.85,1.35),action:'incident-fieldwork',name:item.label,detail:item.detail,firstContactPassId:item.id});}
 // Physical archive station: chronology review is entered from the observation gallery, not only from a menu shortcut.
 box(1.65,1.08,.82,0,-.98,-104.4,trim,true,galleryGroup);box(1.42,.66,.07,0,-.55,-104.84,panel,false,galleryGroup);box(.16,.22,.08,-.48,-.12,-104.9,warn,false,galleryGroup);box(.16,.22,.08,0,-.12,-104.9,pipe,false,galleryGroup);box(.16,.22,.08,.48,-.12,-104.9,pipe,false,galleryGroup);
 interactables.push({mesh:createInteractionHitbox(galleryGroup,0,-.08,-103.95,2.15,1.85,1.5),action:'incident-archive',name:'Incident reconstruction terminal',detail:'Activate the physical archive station to review the eleven source-qualified chronology entries. Unresolved incident times and outcomes remain marked as unknown.'});
 const aftServiceCorridorGroups:{minZ:number;maxZ:number;group:T.Group}[]=[];
 for(let minZ=-182;minZ< -110;minZ+=12){const maxZ=Math.min(-110,minZ+12),entry=minZ===-122,group=attachChunk('aft-service-corridor-'+String(aftServiceCorridorGroups.length+1).padStart(2,'0'),entry?'deck':'corridor',{minX:-5.2,maxX:5.2,minZ,maxZ},entry?'AFT SERVICE ACCESS':undefined,entry?undefined:12,entry?{x:0,z:-108.5,distance:6}:undefined,'lower');aftServiceCorridorGroups.push({minZ,maxZ,group});}
 const corridorGroups:{minZ:number;maxZ:number;group:T.Group}[]=[];
 for(let minZ=-70;minZ<10;minZ+=12){const maxZ=Math.min(10,minZ+12),group=attachChunk('corridor-'+String(corridorGroups.length+1).padStart(2,'0'),'corridor',{minX:-5.2,maxX:5.2,minZ,maxZ},undefined,12);corridorGroups.push({minZ,maxZ,group});}
 scene.updateMatrixWorld(true);
 for(const child of [...scene.children]){
  if(child===deckGroup||child===galleryGroup||aftServiceCorridorGroups.some(chunk=>chunk.group===child)||doorRoots.has(child as T.Group)||worldChunks.some(chunk=>chunk.group===child)||corridorGroups.some(chunk=>chunk.group===child))continue;
  let x=child.position.x,z=child.position.z,depth=0;
  if(child instanceof T.Mesh||child instanceof T.Group){const bounds=new T.Box3().setFromObject(child);if(!bounds.isEmpty()){const center=bounds.getCenter(new T.Vector3());x=center.x;z=center.z;depth=bounds.getSize(new T.Vector3()).z;}}
  const room=roomGroups.find(item=>Math.abs(x)>5.2&&Math.abs(x)<15.6&&Math.abs(z-item.z)<=7.25);
  if(room){scene.remove(child);room.group.add(child);continue;}
  if(Math.abs(x)<=5.2&&z>=-81.5&&z<=-70){scene.remove(child);deckGroup.add(child);continue;}
  if(Math.abs(x)<=5.2&&z>=-110&&z< -81.5){scene.remove(child);galleryGroup.add(child);continue;}
  const lowerCorridorIndex=worldChunkIndexAt(z,aftServiceCorridorGroups),lowerCorridor=lowerCorridorIndex>=0?aftServiceCorridorGroups[lowerCorridorIndex]:undefined;if(Math.abs(x)<=5.2&&lowerCorridor&&depth<=24){scene.remove(child);lowerCorridor.group.add(child);continue;}
  if(Math.abs(x)<=5.2&&z>=-70&&z<=10&&depth<=18){
   const corridorIndex=worldChunkIndexAt(z,corridorGroups),corridor=corridorIndex>=0?corridorGroups[corridorIndex]:undefined;if(corridor){scene.remove(child);corridor.group.add(child);}
  }
 }
 // The six aft compartments and their transit spine form a physically separate lower deck.
 const lowerDeckRoot=new T.Group();lowerDeckRoot.name='lower-deck-root';scene.add(lowerDeckRoot);
 for(const room of roomGroups.filter(item=>item.z<=-110)){scene.remove(room.group);lowerDeckRoot.add(room.group);}
 for(const chunk of aftServiceCorridorGroups){scene.remove(chunk.group);lowerDeckRoot.add(chunk.group);}
 for(const target of interactables.filter(item=>item.action==='door'&&item.door&&aftRooms.some(room=>room[2]===item.name))){scene.remove(target.door!);lowerDeckRoot.add(target.door!);}
 const lowerColliderOffset=new T.Vector3(0,-8,0);
 for(const collider of colliders){const center=collider.box.getCenter(new T.Vector3());if(center.z<=-110)collider.box.translate(lowerColliderOffset);}
 lowerDeckRoot.position.y=-8;
 // Elevator shaft spans the upper connector landing and the physically lowered aft-deck landing.
 const elevatorShaft=new T.Group();elevatorShaft.name='vertical-deck-elevator-shaft';scene.add(elevatorShaft);
 const shaftWall=mat(0x263237,.82,.52),shaftRail=mat(0x718184,.88,.34),elevatorFloor=mat(0x39464a,.76,.48);
 for(const side of [-1,1]){const wallMesh=new T.Mesh(new T.BoxGeometry(.18,8.5,6.2),shaftWall);wallMesh.position.set(side*2.48,-5.65,-113);wallMesh.castShadow=true;elevatorShaft.add(wallMesh);colliders.push({box:new T.Box3().setFromObject(wallMesh),active:true});const rail=new T.Mesh(new T.CylinderGeometry(.055,.055,8.1,10),shaftRail);rail.position.set(side*2.22,-5.65,-113);elevatorShaft.add(rail);}
 const backWall=new T.Mesh(new T.BoxGeometry(4.9,8.5,.18),shaftWall);backWall.position.set(0,-5.65,-116.05);elevatorShaft.add(backWall);colliders.push({box:new T.Box3().setFromObject(backWall),active:true});
 const upperLintel=new T.Mesh(new T.BoxGeometry(4.8,.24,.28),warn);upperLintel.position.set(0,.02,-110.1);elevatorShaft.add(upperLintel);
 const upperGate=new T.Group();upperGate.name='upper-elevator-landing-gate';upperGate.position.set(0,-.15,-110.12);galleryGroup.add(upperGate);
 const upperGateLeaf=new T.Mesh(new T.BoxGeometry(4.35,2.7,.12),shaftWall);upperGateLeaf.position.y=1.35;upperGate.add(upperGateLeaf);upperGate.position.x=4.6;
 const lowerGate=new T.Group();lowerGate.name='lower-elevator-landing-gate';lowerGate.position.set(0,-.15,-110.12);aftServiceCorridorGroups[0].group.add(lowerGate);
 const lowerGateLeaf=new T.Mesh(new T.BoxGeometry(4.35,2.7,.12),shaftWall);lowerGateLeaf.position.y=1.35;lowerGate.add(lowerGateLeaf);
 const elevatorUpperGateCollider={box:new T.Box3(new T.Vector3(-2.2,-.2,-110.2),new T.Vector3(2.2,2.5,-110.04)),active:false};
 const elevatorLowerGateCollider={box:new T.Box3(new T.Vector3(-2.2,-8.2,-110.2),new T.Vector3(2.2,-5.5,-110.04)),active:true};
 colliders.push(elevatorUpperGateCollider,elevatorLowerGateCollider);
 const elevatorCabin=new T.Group();elevatorCabin.name='vertical-deck-elevator-cabin';elevatorCabin.position.set(0,ELEVATOR_CABIN_BASE_Y,-113);scene.add(elevatorCabin);
 const cabinFloor=new T.Mesh(new T.BoxGeometry(4.35,.28,5.55),elevatorFloor);cabinFloor.position.y=0;cabinFloor.receiveShadow=true;elevatorCabin.add(cabinFloor);
 const cabinIndicatorLight=new T.PointLight(0x91b9c1,2.1,8,2);cabinIndicatorLight.position.set(0,2.05,0);elevatorCabin.add(cabinIndicatorLight);
 for(const side of [-1,1]){const rail=new T.Mesh(new T.BoxGeometry(.12,1.45,5.3),shaftRail);rail.position.set(side*2.08,.82,0);elevatorCabin.add(rail);const post=new T.Mesh(new T.BoxGeometry(.16,2.55,.16),shaftRail);post.position.set(side*2.08,1.3,2.45);elevatorCabin.add(post);}
 const rearCabinWall=new T.Mesh(new T.BoxGeometry(4.2,2.65,.14),shaftWall);rearCabinWall.position.set(0,1.3,-2.62);elevatorCabin.add(rearCabinWall);
 const cabinPanel=new T.Mesh(new T.BoxGeometry(.24,.72,.08),panel);cabinPanel.position.set(1.78,1.05,-1.45);elevatorCabin.add(cabinPanel);
 const cabinPanelTarget=createInteractionHitbox(elevatorCabin,1.72,1.05,-1.45,.85,1.25,.8);
 interactables.push({mesh:cabinPanelTarget,action:'elevator',name:'Elevator cabin controls',detail:'Select the opposite deck and ride the lift between landings.',elevatorDeck:'lower',elevatorCall:false,requiresAuxiliary:true});
 const upperCallPanel=new T.Mesh(new T.BoxGeometry(.28,.78,.12),panel);upperCallPanel.position.set(3.05,.25,-108.55);galleryGroup.add(upperCallPanel);
 const upperCallTarget=createInteractionHitbox(galleryGroup,3.05,.25,-108.55,.9,1.35,.9);
 interactables.push({mesh:upperCallTarget,action:'elevator',name:'Upper-deck elevator call panel',detail:'Call the lift to the upper landing.',elevatorDeck:'upper',elevatorCall:true,requiresAuxiliary:true});
 const lowerCallPanel=new T.Mesh(new T.BoxGeometry(.28,.78,.12),panel);lowerCallPanel.position.set(3.05,.25,-111);aftServiceCorridorGroups[0].group.add(lowerCallPanel);
 const lowerCallTarget=createInteractionHitbox(aftServiceCorridorGroups[0].group,3.05,.25,-111,.9,1.35,.9);
 interactables.push({mesh:lowerCallTarget,action:'elevator',name:'Lower-deck elevator call panel',detail:'Call the lift to the lower landing.',elevatorDeck:'lower',elevatorCall:true,requiresAuxiliary:true});
 scene.updateMatrixWorld(true);
 const instancingStats=instanceStaticBoxes(scene,boxMeshes,protectedBoxMeshes);
 return {scene,colliders,interactables,elevatorCabin,lowerDeckRoot,elevatorShaft,upperGate,lowerGate,elevatorUpperGateCollider,elevatorLowerGateCollider,roomLights,crewApparitions,coolantAlarmLight,coolantSteam,galleryLight,galleryEmergencyLights,gallerySwitches,worldChunks,instancingStats,boxMeshes,corridorLights,protectedBoxMeshes,materialStats:{uniqueMaterials:materialCache.size,cacheHits:materialCache.cacheHits},staticShadowStats:{casters:staticShadowCasters,excluded:staticShadowExcluded,total:staticShadowCasters+staticShadowExcluded},roomNames:[...allRooms.map(r=>({minZ:r[1]-7,maxZ:r[1]+7,name:r[2]})),{minZ:-103,maxZ:-82,name:'FORWARD OBSERVATION GALLERY'}]};
}