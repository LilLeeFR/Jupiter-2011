import * as T from 'three';

export function createInteractionHitbox(parent:T.Object3D,x:number,y:number,z:number,w:number,h:number,d:number):T.Mesh{
 const values=[x,y,z,w,h,d];
 if(!values.every(Number.isFinite))throw new RangeError('Interaction hitbox values must be finite.');
 if(w<=0||h<=0||d<=0)throw new RangeError('Interaction hitbox dimensions must be greater than zero.');
 const geometry=new T.BoxGeometry(w,h,d);
 geometry.computeBoundingBox();
 geometry.computeBoundingSphere();
 const material=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,colorWrite:false,depthWrite:false,side:T.DoubleSide});
 const hitbox=new T.Mesh(geometry,material);
 hitbox.name='interaction-hitbox';
 hitbox.userData.interactionHitbox=true;
 hitbox.position.set(x,y,z);
 hitbox.frustumCulled=false;
 parent.add(hitbox);
 return hitbox;
}

export function disposeInteractionHitbox(hitbox:T.Mesh):void{
 hitbox.removeFromParent();
 hitbox.geometry.dispose();
 const materials=Array.isArray(hitbox.material)?hitbox.material:[hitbox.material];
 for(const material of materials)material.dispose();
}
