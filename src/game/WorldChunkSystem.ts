export type WorldChunkKind='room'|'corridor'|'deck'|'gallery';
export type WorldChunkDescriptor={id:string;kind:WorldChunkKind;deck?:'upper'|'lower';minX:number;maxX:number;minZ:number;maxZ:number;doorName?:string;renderDistance?:number;preloadX?:number;preloadZ?:number;preloadDistance?:number};
export type WorldDoorState={name:string;open:boolean};

/** Split a long straight corridor span into bounded, gap-free sections that fit local render chunks. */
export function splitWorldSpineSegments(minZ:number,maxZ:number,maxLength=12,gridOrigin=minZ):Array<{minZ:number;maxZ:number;centerZ:number;length:number}>{
 if(!Number.isFinite(minZ)||!Number.isFinite(maxZ)||!Number.isFinite(maxLength)||!Number.isFinite(gridOrigin)||maxZ<=minZ||maxLength<=0)return [];
 const segments:Array<{minZ:number;maxZ:number;centerZ:number;length:number}>=[];
 for(let start=minZ;start<maxZ;){const nextBoundary=gridOrigin+(Math.floor((start-gridOrigin)/maxLength)+1)*maxLength;const end=Math.min(maxZ,nextBoundary);if(end<=start)return [];segments.push({minZ:start,maxZ:end,centerZ:(start+end)/2,length:end-start});start=end;}
 return segments;
}

/** A room is rendered only from inside it or while its own pressure door is open. */
export function shouldRenderWorldChunk(chunk:WorldChunkDescriptor,playerX:number,playerZ:number,doors:readonly WorldDoorState[],playerY=.45):boolean{
 if(!Number.isFinite(playerX)||!Number.isFinite(playerZ)||!Number.isFinite(playerY))return false;
 const playerDeck=playerY<=-3.55?'lower':'upper';if(chunk.deck&&chunk.deck!==playerDeck)return false;
 if(chunk.kind==='corridor'){
  const distance=playerZ<chunk.minZ?chunk.minZ-playerZ:playerZ>chunk.maxZ?playerZ-chunk.maxZ:0;
  return distance<=Math.max(0,chunk.renderDistance??12);
 }
 const inside=playerX>=chunk.minX&&playerX<=chunk.maxX&&playerZ>=chunk.minZ&&playerZ<=chunk.maxZ;
 if(inside)return true;
 if(!chunk.doorName)return false;
 const doorOpen=doors.some(door=>door.name===chunk.doorName&&door.open);
 if(doorOpen)return true;
 if(Number.isFinite(chunk.preloadX)&&Number.isFinite(chunk.preloadZ)){const dx=playerX-chunk.preloadX!,dz=playerZ-chunk.preloadZ!,radius=Math.max(0,chunk.preloadDistance??5.5);if(dx*dx+dz*dz<=radius*radius)return true;}
 return false;
}

/** Applies visibility only when a chunk's state changes, avoiding per-frame scene churn. */
export function updateWorldChunkVisibility(chunks:readonly {descriptor:WorldChunkDescriptor;group:{visible:boolean}}[],playerX:number,playerZ:number,doors:readonly WorldDoorState[],playerY=.45):boolean{
 let changed=false;
 for(const chunk of chunks){const visible=shouldRenderWorldChunk(chunk.descriptor,playerX,playerZ,doors,playerY);if(chunk.group.visible!==visible){chunk.group.visible=visible;changed=true;}}
 return changed;
}

/** Skip procedural work for an effect whose owning render chunk is hidden. */
export function shouldUpdateChunkEffect(effectVisible:boolean,chunkVisible:boolean):boolean{return effectVisible===true&&chunkVisible===true;}


/** Resolve a world-space Z coordinate to one non-overlapping chunk interval. Shared boundaries belong to the next chunk; only the final endpoint is inclusive. */
export function worldChunkIndexAt(positionZ:number,chunks:readonly {minZ:number;maxZ:number}[]):number{
 if(!Number.isFinite(positionZ)||chunks.length===0)return -1;
 for(let index=0;index<chunks.length;index++){
  const chunk=chunks[index];
  if(!Number.isFinite(chunk.minZ)||!Number.isFinite(chunk.maxZ)||chunk.maxZ<=chunk.minZ)return -1;
  if(positionZ>=chunk.minZ&&positionZ<chunk.maxZ)return index;
 }
 const last=chunks[chunks.length-1];return positionZ===last.maxZ?chunks.length-1:-1;
}
