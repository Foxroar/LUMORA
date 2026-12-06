import test from 'node:test';
import assert from 'node:assert/strict';
import {empty,addNode} from './core.mjs';
import {initialize,preserve,restore,purgeHistory,encodeMemory,readMemory} from './memory.mjs';
test('restore preserves previous current and round trips',()=>{
 const a=empty(),b=addNode(a,{title:'Idea',body:'',kind:'note',tags:[],status:'personal'});
 const m=preserve(initialize(a),b,'Capture');
 const r=restore(m,0);
 assert.deepEqual(r.current,a);
 assert.deepEqual(r.history[1].workspace,b);
 assert.deepEqual(readMemory(encodeMemory(r)),r);
 assert.equal(purgeHistory(r).history.length,0);
});
test('bounded history and invalid input',()=>{
 let m=initialize(empty());
 for(let i=0;i<25;i++)m=preserve(m,empty(),String(i));
 assert.equal(m.history.length,20);
 assert.equal(m.history[0].reason,'5');
 assert.throws(()=>restore(m,-1));
 assert.throws(()=>readMemory('{"version":2}'));
 assert.throws(()=>preserve(m,{}));
});
