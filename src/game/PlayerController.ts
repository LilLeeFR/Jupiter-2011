import * as T from 'three';import type {Collider} from './WorldBuilder';import type {Frame} from './InputManager';
export class PlayerController{
 readonly camera:T.PerspectiveCamera;readonly position=new T.Vector3(0,.45,8);private velocity=new T.Vector3();private yaw=0;private pitch=0;sensitivity=1;
 constructor(camera:T.PerspectiveCamera){this.camera=camera;}
 rotate(dx:number,dy:number){this.yaw-=dx*.0022*this.sensitivity;this.pitch=T.MathUtils.clamp(this.pitch-dy*.0022*this.sensitivity,-1.48,1.48);}
 update(dt:number,f:Frame,colliders:Collider[]){
  this.rotate(f.lookX*2.4,f.lookY*2.4);const len=Math.hypot(f.moveX,f.moveY),scale=len>1?1/len:1,speed=f.crouch?1.45:f.sprint?5.2:3.1;
  const dir=new T.Vector3(f.moveX*scale,0,-f.moveY*scale).applyAxisAngle(new T.Vector3(0,1,0),this.yaw),blend=Math.min(1,dt*12);
  this.velocity.x=T.MathUtils.lerp(this.velocity.x,dir.x*speed,blend);this.velocity.z=T.MathUtils.lerp(this.velocity.z,dir.z*speed,blend);
  const hit=(x:number,z:number)=>{if(Math.abs(x)>14.35||z>9.6||z< -81.5)return true;const b=new T.Box3(new T.Vector3(x-.32,-1.4,z-.32),new T.Vector3(x+.32,f.crouch?.2:.85,z+.32));return colliders.some(c=>c.active&&b.intersectsBox(c.box));};
  const nx=this.position.x+this.velocity.x*dt;if(!hit(nx,this.position.z))this.position.x=nx;else this.velocity.x=0;
  const nz=this.position.z+this.velocity.z*dt;if(!hit(this.position.x,nz))this.position.z=nz;else this.velocity.z=0;
  this.camera.position.set(this.position.x,f.crouch?.05:.45,this.position.z);this.camera.rotation.order='YXZ';this.camera.rotation.set(this.pitch,this.yaw,0);
 }
 getDirection(){return this.camera.getWorldDirection(new T.Vector3());}
}