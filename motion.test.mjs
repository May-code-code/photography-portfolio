import assert from 'node:assert/strict';
import {advanceStrip,easeBloom} from './docs/motion.mjs';
const idle=advanceStrip({offset:0,velocity:0},1);
assert.equal(idle.offset,36);
const dragged=advanceStrip({offset:100,velocity:240,dragging:true},.05);
assert.equal(dragged.offset,100);
const released=advanceStrip({...dragged,dragging:false},.05);
assert(released.offset>100&&released.velocity>0&&released.velocity<240);
const one=advanceStrip({offset:0,velocity:240},1);
let many={offset:0,velocity:240};for(let i=0;i<120;i++)many=advanceStrip(many,1/120);
assert(Math.abs(one.offset-many.offset)<1e-9);
assert.equal(advanceStrip({offset:0,velocity:0,reduced:true},1).offset,0);
assert(easeBloom(0,1,.05)>0&&easeBloom(0,1,.05)<1);
assert.equal(easeBloom(0,1,.05,true),1);
console.log('PASS: continuous drift, drag release inertia, frame-rate independence, bloom easing, reduced motion');

