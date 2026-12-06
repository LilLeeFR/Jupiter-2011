export type EnemyArchetype='stalker'|'swarm'|'mimic'|'ceiling'|'hunter'|'giant'|'dormant';
export type EnemyArchetypeProfile={id:EnemyArchetype;name:string;visualMultiplier:number;hearingMultiplier:number;alertGain:number;pursuitSpeed:number;searchSpeed:number;attackDamageMultiplier:number;hideInspectionSeconds:number;description:string};
const profiles:Record<EnemyArchetype,EnemyArchetypeProfile>={
 stalker:{id:'stalker',name:'Stalker',visualMultiplier:1,hearingMultiplier:1,alertGain:1,pursuitSpeed:1.65,searchSpeed:1.25,attackDamageMultiplier:1,hideInspectionSeconds:1.5,description:'Patiently tracks visible movement and investigates the last known position'},
 swarm:{id:'swarm',name:'Swarm',visualMultiplier:.88,hearingMultiplier:1.42,alertGain:1.12,pursuitSpeed:1.48,searchSpeed:1.72,attackDamageMultiplier:.58,hideInspectionSeconds:.82,description:'Responds quickly to repeated sound and searches a wider area'},
 mimic:{id:'mimic',name:'Mimic',visualMultiplier:.9,hearingMultiplier:1.38,alertGain:.92,pursuitSpeed:1.42,searchSpeed:1.62,attackDamageMultiplier:.92,hideInspectionSeconds:1.72,description:'Uses sound evidence and prolonged inspection rather than immediate pursuit'},
 ceiling:{id:'ceiling',name:'Ceiling',visualMultiplier:.96,hearingMultiplier:1.16,alertGain:1.08,pursuitSpeed:1.78,searchSpeed:1.38,attackDamageMultiplier:1.02,hideInspectionSeconds:1.18,description:'Closes distance quickly once it has identified a target'},
 hunter:{id:'hunter',name:'Hunter',visualMultiplier:1.14,hearingMultiplier:1.2,alertGain:1.2,pursuitSpeed:2.02,searchSpeed:1.58,attackDamageMultiplier:1.08,hideInspectionSeconds:1.05,description:'Acquires targets quickly and maintains pressure during pursuit'},
 giant:{id:'giant',name:'Giant',visualMultiplier:1.12,hearingMultiplier:.92,alertGain:.86,pursuitSpeed:1.02,searchSpeed:.92,attackDamageMultiplier:1.82,hideInspectionSeconds:2.15,description:'Moves slowly but hits hard and spends longer checking hiding places'},
 dormant:{id:'dormant',name:'Dormant',visualMultiplier:.76,hearingMultiplier:1.5,alertGain:.78,pursuitSpeed:1.18,searchSpeed:1.86,attackDamageMultiplier:1.36,hideInspectionSeconds:2.25,description:'Remains difficult to wake but reacts strongly to close disturbances'}
};
export const enemyArchetypes=Object.values(profiles);
export const isEnemyArchetype=(value:unknown):value is EnemyArchetype=>typeof value==='string'&&Object.prototype.hasOwnProperty.call(profiles,value);
export function getEnemyArchetypeProfile(value:unknown):EnemyArchetypeProfile{return profiles[isEnemyArchetype(value)?value:'stalker'];}
export function setEnemyArchetype<T extends {archetype?:EnemyArchetype}>(state:T,value:unknown):T&{archetype:EnemyArchetype}{return {...state,archetype:isEnemyArchetype(value)?value:'stalker'};}
