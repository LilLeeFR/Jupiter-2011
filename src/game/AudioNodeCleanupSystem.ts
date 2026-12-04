export interface DisconnectableAudioNode { disconnect():void; }
/** Disconnect a one-shot audio graph only after every scheduled source has ended. */
export function createAudioNodeCleanup(nodes:readonly DisconnectableAudioNode[],sourceCount=1):()=>void {
 let remaining=Number.isFinite(sourceCount)?Math.max(1,Math.floor(sourceCount)):1;
 let cleaned=false;
 return ()=>{if(cleaned)return;remaining--;if(remaining>0)return;cleaned=true;for(const node of nodes){try{node.disconnect();}catch{/* already disconnected or browser teardown */}}};
}
