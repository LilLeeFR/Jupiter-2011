import * as T from 'three';

export type StaticInstanceResult={instancedBatches:number;instancedMeshes:number;preservedMeshes:number;sourceMeshes:number};

/** Convert only opaque, static BoxGeometry meshes sharing parent, geometry and material.
 * Collider boxes are stored separately by WorldBuilder, so replacing render meshes cannot
 * remove physical collision. Objects explicitly marked protected remain ordinary meshes.
 */
export function instanceStaticBoxes(root:T.Object3D,candidates:readonly T.Mesh[],protectedMeshes:ReadonlySet<T.Mesh>=new Set()):StaticInstanceResult{
 root.updateMatrixWorld(true);
 const byParent=new Map<T.Object3D,Map<T.BufferGeometry,Map<T.Material,T.Mesh[]>>>();
 let preservedMeshes=0;
 for(const mesh of candidates){
  const meshParent=mesh.parent;if(meshParent===null){preservedMeshes++;continue;}let belongsToRoot=false;for(let ancestor:T.Object3D|null=meshParent;ancestor!==null;ancestor=ancestor.parent)if(ancestor===root){belongsToRoot=true;break;}
  if(!belongsToRoot||protectedMeshes.has(mesh)||!(mesh.geometry instanceof T.BoxGeometry)||Array.isArray(mesh.material)||mesh.material.transparent||mesh.visible===false||mesh.renderOrder!==0||mesh.morphTargetInfluences){preservedMeshes++;continue;}
  let byGeometry=byParent.get(meshParent);if(!byGeometry){byGeometry=new Map();byParent.set(meshParent,byGeometry);}
  let byMaterial=byGeometry.get(mesh.geometry);if(!byMaterial){byMaterial=new Map();byGeometry.set(mesh.geometry,byMaterial);}
  let group=byMaterial.get(mesh.material);if(!group){group=[];byMaterial.set(mesh.material,group);}group.push(mesh);
 }
 let instancedBatches=0,instancedMeshes=0;
 for(const [parent,geometries] of byParent)for(const [geometry,materials] of geometries)for(const [material,meshes] of materials){
  if(meshes.length<2){preservedMeshes+=meshes.length;continue;}
  const instances=new T.InstancedMesh(geometry,material,meshes.length);
  instances.name='static-box-instances';instances.castShadow=meshes.some(mesh=>mesh.castShadow);instances.receiveShadow=meshes.some(mesh=>mesh.receiveShadow);
  instances.instanceMatrix.setUsage(T.StaticDrawUsage);
  parent.updateWorldMatrix(true,false);const inverseParent=new T.Matrix4().copy(parent.matrixWorld).invert(),relative=new T.Matrix4();
  for(let index=0;index<meshes.length;index++){
   const source=meshes[index];source.updateWorldMatrix(true,false);relative.multiplyMatrices(inverseParent,source.matrixWorld);instances.setMatrixAt(index,relative);parent.remove(source);
  }
  instances.instanceMatrix.needsUpdate=true;parent.add(instances);instances.computeBoundingBox();instances.computeBoundingSphere();
  instancedBatches++;instancedMeshes+=meshes.length;
 }
 return {instancedBatches,instancedMeshes,preservedMeshes,sourceMeshes:candidates.length};
}
