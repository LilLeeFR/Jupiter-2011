export type AmbientRoom='transit-spine'|'crew-quarters'|'navigation'|'medical-bay'|'engineering'|'storage'|'signal-lab'|'command-deck'|'maintenance-vent'|'armory'|'cargo-bay'|'security'|'airlock'|'escape-pod-bay'|'auxiliary-power';
export type AmbientProfile={toneHz:number;lowpassHz:number;noiseHz:number;toneGain:number;noiseGain:number;harmonicHz:number;harmonicGain:number;};
const profiles:Record<AmbientRoom,AmbientProfile>={
 'transit-spine':{toneHz:48,lowpassHz:310,noiseHz:190,toneGain:.012,noiseGain:.006,harmonicHz:96,harmonicGain:.0028},
 'crew-quarters':{toneHz:42,lowpassHz:220,noiseHz:145,toneGain:.008,noiseGain:.003,harmonicHz:84,harmonicGain:.0012},
 navigation:{toneHz:58,lowpassHz:760,noiseHz:510,toneGain:.009,noiseGain:.004,harmonicHz:174,harmonicGain:.0018},
 'medical-bay':{toneHz:52,lowpassHz:980,noiseHz:720,toneGain:.007,noiseGain:.005,harmonicHz:208,harmonicGain:.0015},
 engineering:{toneHz:66,lowpassHz:430,noiseHz:260,toneGain:.016,noiseGain:.009,harmonicHz:132,harmonicGain:.0048},
 storage:{toneHz:36,lowpassHz:170,noiseHz:105,toneGain:.006,noiseGain:.002,harmonicHz:68,harmonicGain:.001},
 'signal-lab':{toneHz:61,lowpassHz:1450,noiseHz:1080,toneGain:.008,noiseGain:.007,harmonicHz:246,harmonicGain:.0024},
 'command-deck':{toneHz:45,lowpassHz:540,noiseHz:350,toneGain:.01,noiseGain:.004,harmonicHz:90,harmonicGain:.002},
 'maintenance-vent':{toneHz:73,lowpassHz:620,noiseHz:430,toneGain:.011,noiseGain:.012,harmonicHz:146,harmonicGain:.0036}
, 'armory':{toneHz:54,lowpassHz:370,noiseHz:245,toneGain:.012,noiseGain:.005,harmonicHz:162,harmonicGain:.0028},
 'cargo-bay':{toneHz:31,lowpassHz:180,noiseHz:120,toneGain:.015,noiseGain:.008,harmonicHz:62,harmonicGain:.004},
 'security':{toneHz:64,lowpassHz:900,noiseHz:620,toneGain:.009,noiseGain:.005,harmonicHz:192,harmonicGain:.0021},
 'airlock':{toneHz:47,lowpassHz:290,noiseHz:190,toneGain:.013,noiseGain:.008,harmonicHz:94,harmonicGain:.003},
 'escape-pod-bay':{toneHz:39,lowpassHz:230,noiseHz:150,toneGain:.01,noiseGain:.006,harmonicHz:78,harmonicGain:.0022},
 'auxiliary-power':{toneHz:71,lowpassHz:520,noiseHz:340,toneGain:.018,noiseGain:.011,harmonicHz:142,harmonicGain:.0052}
};
export function ambientProfile(room:AmbientRoom,danger=0):AmbientProfile{
 const base=profiles[room]??profiles['transit-spine'],level=Number.isFinite(danger)?Math.max(0,Math.min(1,danger)):0;
 return {toneHz:base.toneHz*(1+level*.08),lowpassHz:base.lowpassHz,noiseHz:base.noiseHz*(1+level*.12),toneGain:base.toneGain*(1+level*.35),noiseGain:base.noiseGain*(1+level*.7),harmonicHz:base.harmonicHz*(1+level*.05),harmonicGain:base.harmonicGain*(1+level*.3)};
}
export function resolveAmbientRoom(x:number,z:number,vent=false):AmbientRoom{
 if(vent)return 'maintenance-vent';
 if(!Number.isFinite(x)||!Number.isFinite(z))return 'transit-spine';
 if(z< -110){if(z>=-135)return x<0?'armory':'cargo-bay';if(z>=-157)return x<0?'security':'airlock';return x<0?'escape-pod-bay':'auxiliary-power';}
 if(z< -70)return 'command-deck';
 if(Math.abs(x)<=5.25)return 'transit-spine';
 if(z>=-19)return x<0?'crew-quarters':'navigation';
 if(z>=-41)return x<0?'medical-bay':'engineering';
 return x<0?'storage':'signal-lab';
}
