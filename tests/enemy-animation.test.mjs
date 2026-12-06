import test from 'node:test';
import assert from 'node:assert/strict';
import {enemyPose,enemyMotionFromDelta,enemyNeckPose,blendEnemyNeckPose,blendEnemyPose,enemyFootPlacements} from '../src/game/EnemyAnimation.ts';

test('hostile adopts a horizontal body posture inside the maintenance duct',()=>{
 const pose=enemyPose(true,1,true,false);
 assert.equal(pose.bodyPitch,-Math.PI/2);
 assert.ok(Math.abs(pose.legSwing)<=.34);
});
test('hostile alternates arm and leg motion while crawling',()=>{
 const a=enemyPose(true,.2,true,false),b=enemyPose(true,.2+Math.PI/5.2,true,false);
 assert.notEqual(a.legSwing,b.legSwing);
 assert.notEqual(a.armSwing,b.armSwing);
});
test('hostile holds a still low profile when waiting inside a vent',()=>{
 const pose=enemyPose(true,2,false,false);
 assert.equal(pose.bodyPitch,-Math.PI/2);
 assert.equal(pose.legSwing,0);
 assert.equal(pose.armSwing,0);
});
test('hostile returns upright when leaving the duct and telegraphs attacks',()=>{
 const pose=enemyPose(false,1,true,true);
 assert.ok(Math.abs(pose.bodyPitch)<1e-9);
 assert.ok(pose.armSwing<-.7);
 assert.ok(pose.headPitch>.1);
 assert.ok(pose.jawOpen>0);
});
test('non-finite animation time cannot poison the pose',()=>{
 const pose=enemyPose(true,Number.NaN,true,false);
 assert.ok(Object.values(pose).every(Number.isFinite));
});

test('hostile bends elbows during a vent crawl',()=>{
 const pose=enemyPose(true,.5,true,false);
 assert.ok(pose.elbowBend>.2);
 assert.equal(pose.shoulderRoll,.12);
});
test('hostile uses a stronger shoulder and torso telegraph for attacks',()=>{
 const pose=enemyPose(false,1,true,true,false,'lunge',.3);
 assert.ok(pose.shoulderRoll>.12);
 assert.ok(pose.bodyLean>.08);
 assert.ok(pose.elbowBend>.82);
});
test('search mode adds deliberate head scanning',()=>{
 const a=enemyPose(false,.4,false,false,true),b=enemyPose(false,1.2,false,false,true);
 assert.notEqual(a.headYaw,b.headYaw);
});

test('slash and lunge attacks use visibly distinct telegraph poses',()=>{
 const slash=enemyPose(false,1,true,true,false,'slash',.175);
 const lunge=enemyPose(false,1,true,true,false,'lunge',.3);
 assert.notEqual(slash.torsoTwist,lunge.torsoTwist);
 assert.notEqual(slash.bodyLean,lunge.bodyLean);
 assert.ok(lunge.bodyBob>slash.bodyBob);
});
test('attack pose progresses from a coiled windup to a committed strike',()=>{
 const early=enemyPose(false,1,false,true,false,'slash',.34);
 const late=enemyPose(false,1,false,true,false,'slash',.02);
 assert.ok(late.wristSnap<early.wristSnap);
 assert.ok(late.armSwing<early.armSwing);
});
test('idle hostile has subtle breathing and a moving jaw',()=>{
 const a=enemyPose(false,.2,false,false),b=enemyPose(false,1.1,false,false);
 assert.notEqual(a.torsoTwist,b.torsoTwist);
 assert.notEqual(a.jawOpen,b.jawOpen);
});
test('vent idle keeps a faint breathing motion without standing upright',()=>{
 const pose=enemyPose(true,.7,false,false);
 assert.equal(pose.bodyPitch,-Math.PI/2);
 assert.ok(pose.jawOpen>0);
});


test('blocked hostile does not play a walking gait just because its AI is active',()=>{
 const motion=enemyMotionFromDelta({x:2,z:3},{x:2,z:3},1/60);
 assert.deepEqual(motion,{moving:false,speed:0});
 const pose=enemyPose(false,2,motion.moving,false,false,null,0,motion.speed);
 assert.equal(pose.legSwing,0);
 assert.equal(pose.armSwing,0);
});

test('hostile gait amplitude scales with actual resolved movement speed',()=>{
 const slow=enemyPose(false,1,true,false,false,null,0,.2);
 const fast=enemyPose(false,1,true,false,false,null,0,1);
 assert.ok(Math.abs(slow.legSwing)<Math.abs(fast.legSwing));
});

test('hostile motion estimator ignores invalid timing and clamps speed',()=>{
 assert.deepEqual(enemyMotionFromDelta({x:0,z:0},{x:1,z:0},0),{moving:false,speed:0});
 assert.deepEqual(enemyMotionFromDelta({x:0,z:0},{x:1,z:0},1/60),{moving:true,speed:1});
 assert.deepEqual(enemyMotionFromDelta({x:0,z:0},{x:0,z:0},1/60),{moving:false,speed:0});
});


test('hostile articulates its knees and ankles during a land gait',()=>{
 const left=enemyPose(false,.4,true,false,false,null,0,1);
 const right=enemyPose(false,1.1,true,false,false,null,0,1);
 assert.ok(left.kneeBend>=0&&left.kneeBend<=.5);
 assert.ok(left.anklePitch<=0);
 assert.notEqual(left.kneeBend,right.kneeBend);
});

test('hostile flexes its lower limbs during a vent crawl and settles them when still',()=>{
 const moving=enemyPose(true,.8,true,false,false,null,0,.8);
 const still=enemyPose(true,.8,false,false,false,null,0,0);
 assert.ok(moving.kneeBend>0);
 assert.equal(still.kneeBend,0);
 assert.equal(still.anklePitch,0);
});

test('attack pose braces the knees and ankles independently of locomotion speed',()=>{
 const pose=enemyPose(false,1,false,true,false,'lunge',.3,0);
 assert.ok(pose.kneeBend>.3);
 assert.equal(pose.anklePitch,-.12);
});


test('hostile chest visibly expands and relaxes through a breathing cycle',()=>{
 const inhale=enemyPose(false,Math.PI/(2*1.35),false,false);
 const exhale=enemyPose(false,3*Math.PI/(2*1.35),false,false);
 assert.ok(inhale.breath>exhale.breath);
 assert.ok(exhale.breath>0);
});

test('hostile keeps a restrained breathing motion while concealed in a vent',()=>{
 const a=enemyPose(true,.5,false,false),b=enemyPose(true,2,false,false);
 assert.ok(a.breath>0&&b.breath>0);
 assert.notEqual(a.breath,b.breath);
});

test('hostile breathing tightens into an attack windup',()=>{
 const idle=enemyPose(false,1,false,false);
 const attack=enemyPose(false,1,false,true,false,'lunge',.3);
 assert.ok(attack.breath>idle.breath);
});


test('hostile neck follows head scans with smaller secondary motion',()=>{
 const neck=enemyNeckPose(.3,-.2);
 assert.ok(neck.yaw>0&&neck.yaw<.3);
 assert.ok(neck.pitch<0&&Math.abs(neck.pitch)<.2);
});

test('hostile neck follow-through safely clamps extreme and invalid head poses',()=>{
 assert.deepEqual(enemyNeckPose(100,-100),{yaw:.17,pitch:-.21});
 assert.deepEqual(enemyNeckPose(Number.NaN,Number.POSITIVE_INFINITY),{yaw:0,pitch:0});
});


test('creature pose transitions blend smoothly instead of snapping between animation states',()=>{
 const idle=enemyPose(false,0,false,false),attack=enemyPose(false,1,false,true,false,'lunge',.3);
 const first=blendEnemyPose(idle,attack,.016);
 assert.ok(first.armSwing<idle.armSwing&&first.armSwing>attack.armSwing);
 assert.ok(first.bodyLean>idle.bodyLean&&first.bodyLean<attack.bodyLean);
});

test('creature pose blend converges toward the requested animation over successive frames',()=>{
 const idle=enemyPose(false,0,false,false),attack=enemyPose(false,1,false,true,false,'slash',.1);
 let pose=idle;
 for(let i=0;i<90;i++)pose=blendEnemyPose(pose,attack,1/60);
 assert.ok(Math.abs(pose.armSwing-attack.armSwing)<.001);
 assert.ok(Math.abs(pose.jawOpen-attack.jawOpen)<.001);
});

test('creature pose blend safely handles first frame, invalid timing and non-finite response',()=>{
 const next=enemyPose(false,1,true,false);
 assert.deepEqual(blendEnemyPose(null,next,.016),next);
 const previous=enemyPose(false,0,false,false);
 assert.deepEqual(blendEnemyPose(previous,next,0),previous);
 assert.deepEqual(blendEnemyPose(previous,next,.016,Number.NaN),previous);
});


test('hostile gait adds subtle counter-rotation and lateral weight shift',()=>{
 const a=enemyPose(false,Math.PI/(2*4.8),true,false,false,null,0,1);
 const b=enemyPose(false,3*Math.PI/(2*4.8),true,false,false,null,0,1);
 assert.notEqual(a.torsoTwist,b.torsoTwist);
 assert.notEqual(a.bodyLean,b.bodyLean);
 assert.ok(Math.abs(a.torsoTwist)<=.04);
 assert.ok(Math.abs(a.bodyLean)<=.022);
});

test('hostile vent crawl uses restrained torso counter-motion without upright gait lean',()=>{
 const pose=enemyPose(true,.7,true,false,false,null,0,1);
 assert.ok(Math.abs(pose.torsoTwist)<=.045);
 assert.ok(Math.abs(pose.bodyLean)<=.026);
});


test('neck lags behind a sudden head turn and smoothly catches up',()=>{
 const start=enemyNeckPose(0,0),target=enemyNeckPose(.4,-.3);
 const lag=blendEnemyNeckPose(start,.4,-.3,1/60);
 assert.ok(lag.yaw>start.yaw&&lag.yaw<target.yaw);
 assert.ok(lag.pitch<start.pitch&&lag.pitch>target.pitch);
 let settled=lag;
 for(let i=0;i<120;i++)settled=blendEnemyNeckPose(settled,.4,-.3,1/60);
 assert.ok(Math.abs(settled.yaw-target.yaw)<.001);
 assert.ok(Math.abs(settled.pitch-target.pitch)<.001);
});

test('neck follow-through preserves its last pose on invalid frame timing',()=>{
 const prior={yaw:.08,pitch:-.04};
 assert.deepEqual(blendEnemyNeckPose(prior,.4,.2,0),prior);
 assert.deepEqual(blendEnemyNeckPose(prior,.4,.2,.016,Number.NaN),prior);
});


test('hostile alternates foot clearance so only the swing foot lifts',()=>{
 const feet=enemyFootPlacements(Math.PI/2,.4,.2,1);
 assert.ok(feet[0].lift>.1);
 assert.equal(feet[1].lift,0);
 const opposite=enemyFootPlacements(3*Math.PI/2,-.4,.2,1);
 assert.equal(opposite[0].lift,0);
 assert.ok(opposite[1].lift>.1);
});

test('hostile ankle counter-rotation keeps both feet level through opposite leg swings',()=>{
 const feet=enemyFootPlacements(1,.35,.2,1);
 assert.ok(Math.abs(feet[0].anklePitch+.55)<1e-9);
 assert.ok(Math.abs(feet[1].anklePitch-.55)<1e-9);
});

test('hostile foot placement rejects non-finite inputs and clamps movement speed',()=>{
 const feet=enemyFootPlacements(Number.NaN,Number.NaN,.2,4);
 assert.ok(feet.every(foot=>Number.isFinite(foot.lift)&&Number.isFinite(foot.anklePitch)));
 assert.equal(feet[0].lift,0);
 assert.ok(feet[1].lift>=0&&feet[1].lift<=.11);
});


test('hostile attack impact produces a recoil that settles through recovery',()=>{
 const slashImpact=enemyPose(false,1,false,true,false,'slash',0,0,.32);
 const slashHalf=enemyPose(false,1,false,true,false,'slash',0,0,.16);
 const slashEnd=enemyPose(false,1,false,true,false,'slash',0,0,0);
 assert.ok(slashImpact.bodyPitch<slashHalf.bodyPitch);
 assert.ok(slashHalf.bodyPitch<slashEnd.bodyPitch);
 assert.ok(slashImpact.headPitch>slashHalf.headPitch);
 assert.ok(Math.abs(slashEnd.bodyPitch)<1e-9);
 assert.ok(Math.abs(slashEnd.torsoTwist)<1e-9);
});

test('heavy lunge recovery has a stronger counter-recoil than a quick slash',()=>{
 const slash=enemyPose(false,1,false,true,false,'slash',0,0,.32);
 const lunge=enemyPose(false,1,false,true,false,'lunge',0,0,.55);
 assert.ok(lunge.bodyPitch<slash.bodyPitch);
 assert.ok(lunge.bodyLean<slash.bodyLean);
});

test('attack recovery pose remains finite and bounded for invalid recovery timing',()=>{
 const pose=enemyPose(false,1,false,true,false,'lunge',0,0,Number.NaN);
 assert.ok(Object.values(pose).every(Number.isFinite));
 assert.equal(pose.bodyPitch,0);
});


test('invalid attack windup timers preserve a finite pose and restart at a readable telegraph',()=>{
 for(const remaining of [Number.NaN,Number.POSITIVE_INFINITY,Number.NEGATIVE_INFINITY]){
  const pose=enemyPose(false,1,false,true,false,'slash',remaining);
  assert.ok(Object.values(pose).every(Number.isFinite));
  assert.ok(Math.abs(pose.wristSnap)<1e-9);
  assert.equal(pose.armSwing,-1.15);
 }
});

test('attack windup timers clamp to the valid animation interval',()=>{
 const fresh=enemyPose(false,1,false,true,false,'slash',.35);
 const negative=enemyPose(false,1,false,true,false,'slash',-10);
 const impact=enemyPose(false,1,false,true,false,'slash',0);
 const oversized=enemyPose(false,1,false,true,false,'slash',10);
 assert.deepEqual(negative,impact);
 assert.deepEqual(oversized,fresh);
 assert.ok(Object.values(negative).every(Number.isFinite));
 assert.ok(Object.values(oversized).every(Number.isFinite));
});

test('invalid attack windup does not poison blended creature animation',()=>{
 const prior=enemyPose(false,0,false,false);
 const next=enemyPose(false,1,false,true,false,'lunge',Number.NaN);
 const blended=blendEnemyPose(prior,next,1/60);
 assert.ok(Object.values(next).every(Number.isFinite));
 assert.ok(Object.values(blended).every(Number.isFinite));
});
