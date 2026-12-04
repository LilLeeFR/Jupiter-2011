export type AmbientRoom='transit-spine'|'crew-quarters'|'navigation'|'medical-bay'|'engineering'|'storage'|'signal-lab'|'command-deck'|'maintenance-vent';
export type AmbientProfile={toneHz:number;lowpassHz:number;noiseHz:number;toneGain:number;noiseGain:number;};
const profiles:Record<AmbientRoom,AmbientProfile>={
 'transit-spine':{toneHz:48,lowpassHz:310,noiseHz:190,toneGain:.012,noiseGain:.006},
 'crew-quarters':{toneHz:42,lowpassHz:220,noiseHz:145,toneGain:.008,noiseGain:.003},
 navigation:{toneHz:58,lowpassHz:760,noiseHz:510,toneGain:.009,noiseGain:.004},
 'medical-bay':{toneHz:52,lowpassHz:980,noiseHz:720,toneGain:.007,noiseGain:.005},
 engineering:{toneHz:66,lowpassHz:430,noiseHz:260,toneGain:.016,noiseGain:.009},
 storage:{toneHz:36,lowpassHz:170,noiseHz:105,toneGain:.006,noiseGain:.002},
 'signal-lab':{toneHz:61,lowpassHz:1450,noiseHz:1080,toneGain:.008,noiseGain:.007},
 'command-deck':{toneHz:45,lowpassHz:540,noiseHz:350,toneGain:.01,noiseGain:.004},
 'maintenance-vent':{toneHz:73,lowpassHz:620,noiseHz:430,toneGain:.011,noiseGain:.012}
};
export function ambientProfile(room:AmbientRoom,danger=0):AmbientProfile{
 const base=profiles[room]??profiles['transit-spine'],level=Number.isFinite(danger)?Math.max(0,Math.min(1,danger)):0;
 return {toneHz:base.toneHz*(1+level*.08),lowpassHz:base.lowpassHz,noiseHz:base.noiseHz*(1+level*.12),toneGain:base.toneGain*(1+level*.35),noiseGain:base.noiseGain*(1+level*.7)};
}
export function resolveAmbientRoom(x:number,z:number,vent=false):AmbientRoom{
 if(vent)return 'maintenance-vent';
 if(!Number.isFinite(x)||!Number.isFinite(z))return 'transit-spine';
 if(z< -70)return 'command-deck';
 if(Math.abs(x)<=5.25)return 'transit-spine';
 if(z>=-19)return x<0?'crew-quarters':'navigation';
 if(z>=-41)return x<0?'medical-bay':'engineering';
 return x<0?'storage':'signal-lab';
}
