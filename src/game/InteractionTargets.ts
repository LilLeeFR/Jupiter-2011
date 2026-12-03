import * as T from 'three';
export function createInteractionHitbox(scene:T.Scene,x:number,y:number,z:number,w:number,h:number,d:number):T.Mesh{
 const hitbox=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide}));
 hitbox.position.set(x,y,z);hitbox.frustumCulled=false;scene.add(hitbox);return hitbox;
}
