export type BudgetedPointLight={position:{x:number;z:number};visible:boolean};
/** Keep corridor point lights near the player active; their authored illumination radius is shorter than this safety margin. */
export function updateLocalPointLightBudget(lights:readonly BudgetedPointLight[],playerX:number,playerZ:number,radius=24):number{
 const safeRadius=Number.isFinite(radius)?Math.max(0,radius):24;
 const radiusSquared=safeRadius*safeRadius;
 const validPlayer=Number.isFinite(playerX)&&Number.isFinite(playerZ);
 let active=0;
 for(const light of lights){
  const x=light.position.x,z=light.position.z;
  const limit=light.visible?safeRadius+safeHysteresis:safeRadius;\n  const visible=validPlayer&&Number.isFinite(x)&&Number.isFinite(z)&&(x-playerX)*(x-playerX)+(z-playerZ)*(z-playerZ)<=limit*limit;
  if(light.visible!==visible)light.visible=visible;
  if(visible)active++;
 }
 return active;
}
