import * as T from 'three';
export type Kind='terminal'|'evidence'|'door'|'system';
export type Collider={box:T.Box3;active:boolean};
export type Target={mesh:T.Object3D;action:Kind;name:string;detail:string;door?:T.Group;collider?:Collider};
export function buildSpacecraft(){
 const scene=new T.Scene();scene.background=new T.Color(0x070b0e);scene.fog=new T.FogExp2(0x090e12,.021);
 scene.add(new T.HemisphereLight(0x9bb2bb,0x10171b,.78),new T.AmbientLight(0x40515a,.3));
 const mat=(c:number,m=.5,r=.65,e=0)=>new T.MeshStandardMaterial({color:c,metalness:m,roughness:r,emissive:e,emissiveIntensity:.8});
 const wall=mat(0x303a3e,.72),floor=mat(0x252e32,.65),trim=mat(0x111a1e,.82),panel=mat(0x153039,.5,.45,0x08212a),warn=mat(0x633323,.35,.7,0x260c05),tile=mat(0x394448,.58,.72),pipe=mat(0x667276,.82,.35);
 const colliders:Collider[]=[],interactables:Target[]=[];
 function box(w:number,h:number,d:number,x:number,y:number,z:number,m:T.Material,solid=false,parent:T.Object3D=scene){
  const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);
  if(solid)colliders.push({box:new T.Box3().setFromObject(o).expandByScalar(-.035),active:true});return o;
 }
 function sign(text:string,x:number,y:number,z:number,rot=0){
  const c=document.createElement('canvas');c.width=512;c.height=96;const ctx=c.getContext('2d');if(!ctx)return;
  ctx.fillStyle='#101b1e';ctx.fillRect(0,0,512,96);ctx.strokeStyle='#718783';ctx.lineWidth=3;ctx.strokeRect(5,5,502,86);
  ctx.font='bold 36px monospace';ctx.fillStyle='#c0d0c9';ctx.textAlign='center';ctx.fillText(text,256,61,470);
  const s=new T.Mesh(new T.PlaneGeometry(2.8,.52),new T.MeshBasicMaterial({map:new T.CanvasTexture(c)}));s.position.set(x,y,z);s.rotation.y=rot;scene.add(s);
 }
 // Eighty metres of transit spine with individual floor plates.
 box(10.3,.35,82,0,-1.65,-30,floor,true);box(10.3,.35,82,0,4.05,-30,trim);
 for(let z=10;z>=-70;z-=2)for(let x=-4;x<=4;x+=2){box(1.92,.035,1.92,x,-1.455,z,tile);box(.035,.04,1.9,x+.98,-1.43,z,trim);}
 for(const x of [-3.9,3.9]){const p=new T.Mesh(new T.CylinderGeometry(.075,.075,80,10),pipe);p.rotation.x=Math.PI/2;p.position.set(x,3.48,-30);scene.add(p);}
 for(let z=7;z>=-67;z-=4){const l=new T.PointLight(0x9dbbc2,14,14,2);l.position.set(0,3.25,z);scene.add(l);box(2.1,.08,.34,0,3.84,z,new T.MeshStandardMaterial({color:0xa7babc,emissive:0x9ab9bc,emissiveIntensity:1.1}));for(const s of [-1,1]){box(.14,.12,1.2,s*4.88,3.22,z,trim);box(.16,.16,1.25,s*4.9,-1.05,z,trim);}}
 const rooms=[[-1,-12,'CREW QUARTERS','quarters'],[1,-12,'NAVIGATION','nav'],[-1,-34,'MEDICAL BAY','medical'],[1,-34,'ENGINEERING','engineering'],[-1,-56,'STORAGE','storage'],[1,-56,'SIGNAL LAB','lab']] as const;
 // Segmented corridor bulkheads preserve a physical opening for each pressure door.
 for(const side of [-1,1]){let start=11;for(const [,z] of rooms.filter(r=>r[0]===side).sort((a,b)=>b[1]-a[1])){const end=z+1.45,len=start-end;if(len>.1)box(.35,5.7,len,side*5.12,1.15,(start+end)/2,wall,true);start=z-1.45;}const len=start+71;if(len>.1)box(.35,5.7,len,side*5.12,1.15,(start-71)/2,wall,true);}
 function door(side:number,z:number,name:string){
  const g=new T.Group();g.position.set(side*5,-.15,z);scene.add(g);
  const leaf=new T.Mesh(new T.BoxGeometry(.16,2.95,2.72),mat(0x344146,.72,.4));leaf.castShadow=true;g.add(leaf);
  const stripe=new T.Mesh(new T.BoxGeometry(.18,.12,2.45),warn);stripe.position.y=.72;g.add(stripe);
  const collider={box:new T.Box3().setFromObject(leaf).expandByScalar(.05),active:true};colliders.push(collider);
  interactables.push({mesh:leaf,action:'door',name,detail:'Cycle the pressure-rated access door.',door:g,collider});
 }
 for(const [side,z,name,kind] of rooms){
  const cx=side*10.05;
  box(9.8,.35,14,cx,-1.65,z,floor,true);box(9.8,.35,14,cx,4.05,z,trim);
  box(.35,5.7,14,side*15,1.15,z,wall,true);box(9.8,5.7,.35,cx,1.15,z+7,wall,true);box(9.8,5.7,.35,cx,1.15,z-7,wall,true);
  door(side,z,name);sign(name,side*10,3.45,z+(side<0?-6.75:6.75),side<0?Math.PI:0);
  const light=new T.PointLight(kind==='medical'?0x8eb8b1:0x9ab0b4,11,13,2);light.position.set(cx,3.35,z);scene.add(light);
  if(kind==='quarters'){for(const dz of [-3.8,0,3.8]){box(2.5,.38,3.1,side*8,-.9,z+dz,trim,true);box(2.35,.16,2.8,side*8,-.63,z+dz,mat(0x53636a,.15,.95));box(.9,.65,.65,side*11.5,-1.15,z+dz,panel,true);}box(1.4,1.8,.55,side*13.4,-.65,z,wall,true);}
  else if(kind==='medical'){for(const dz of [-3.5,2.5]){box(2.4,.35,4.1,side*8.2,-.92,z+dz,mat(0x8b9995,.15,.82),true);box(.12,.8,.12,side*7.1,-.45,z+dz,trim);box(.12,.8,.12,side*9.3,-.45,z+dz,trim);}box(1.2,1.4,.6,side*13.4,-.65,z,panel,true);}
  else if(kind==='engineering'){for(let i=0;i<4;i++){box(1.3,2.2,.55,side*13.6,-.45,z-4.5+i*3,trim,true);box(1.05,.85,.08,side*13.55,.05,z-4.8+i*3,panel);for(let j=0;j<3;j++)box(.12,.08,.035,side*(13.15+j*.32),-.65,z-4.82+i*3,warn);}box(2.6,.9,1.2,side*8.5,-1.05,z,warn,true);}
  else if(kind==='nav'||kind==='lab'){for(let i=0;i<3;i++){box(2.4,1.05,.55,side*13.2,-.65,z-3.5+i*3.5,trim,true);box(2.2,.72,.06,side*13.15,-.25,z-3.8+i*3.5,panel);}box(2.6,.25,1.5,side*8.5,-.95,z,trim,true);}
  else for(let i=0;i<4;i++)box(1.7,2.5,1.2,side*8.4,-.35,z-4.5+i*3,warn,true);
  for(const x of [side*6.2,side*14])box(.12,.16,11.5,x,2.9,z,pipe);
 }
 // Command/flight deck at the end of the spine.
 box(3.75,5.7,.35,-3.25,1.15,-71,wall,true);box(3.75,5.7,.35,3.25,1.15,-71,wall,true);
 const hatch=new T.Group();hatch.position.set(0,-.15,-71);scene.add(hatch);
 const hatchLeaf=new T.Mesh(new T.BoxGeometry(2.72,2.95,.16),mat(0x344146,.72,.4));hatchLeaf.castShadow=true;hatch.add(hatchLeaf);
 const hatchCollider={box:new T.Box3().setFromObject(hatchLeaf).expandByScalar(.05),active:true};colliders.push(hatchCollider);
 interactables.push({mesh:hatchLeaf,action:'door',name:'COMMAND DECK BULKHEAD',detail:'Open the forward pressure bulkhead.',door:hatch,collider:hatchCollider});
 box(10.3,.35,10,0,-1.65,-76,floor,true);box(10.3,.35,10,0,4.05,-76,trim);
 box(.35,5.7,10,-5.12,1.15,-76,wall,true);box(.35,5.7,10,5.12,1.15,-76,wall,true);sign('COMMAND / FLIGHT DECK',0,3.35,-80.7);
 const bridgeLight=new T.PointLight(0x9bc3c0,16,18,2);bridgeLight.position.set(0,3.2,-76);scene.add(bridgeLight);
 for(const x of [-3.5,-1.2,1.2,3.5]){box(1.1,1.2,1,x,-.65,-78.5,trim,true);box(.9,.7,.06,x,-.35,-79.05,panel);}
 const terminal=box(1.15,1.6,.48,-3.9,-.55,-3,trim,true);box(.98,.86,.06,-3.9,-.34,-3.28,panel);
 interactables.push({mesh:terminal,action:'terminal',name:'Communications terminal',detail:'Read the local communications diagnostics.'});
 const caseBox=box(1,.8,.85,-2.8,-.95,-17,warn,true);interactables.push({mesh:caseBox,action:'evidence',name:'Sealed equipment case',detail:'A sealed maintenance case.'});
 const powerPanel=box(1,1.3,.28,13.8,-.55,-34,trim,true);interactables.push({mesh:powerPanel,action:'system',name:'Engineering power panel',detail:'Auxiliary power distribution.'});
 return {scene,colliders,interactables,roomNames:rooms.map(r=>({minZ:r[1]-7,maxZ:r[1]+7,name:r[2]}))};
}