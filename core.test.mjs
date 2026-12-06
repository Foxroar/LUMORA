import test from 'node:test';
import assert from 'node:assert/strict';
import {empty,addNode,connect,removeNode,search,importWorkspace,exportWorkspace} from './core.mjs';
const note=title=>({title,body:'Symmetry and sound',kind:'note',tags:['geometry'],status:'personal'});
test('capture, connect, search, round trip and delete',()=>{
 let w=addNode(empty(),note('Geometry'));
 w=addNode(w,note('Music'));
 const [a,b]=w.nodes;
 w=connect(w,{from:a.id,to:b.id,relation:'inspired by',explanation:'Creative association',status:'personal'});
 assert.equal(search(w,'geometry').length,2);
 assert.deepEqual(importWorkspace(exportWorkspace(w)),w);
 assert.equal(removeNode(w,a.id).edges.length,0);
});
test('reject invalid imports and dangling edges',()=>{
 const w=addNode(empty(),note('Geometry'));
 assert.throws(()=>importWorkspace('{"version":2}'));
 assert.throws(()=>connect(w,{from:w.nodes[0].id,to:'missing',relation:'related',explanation:'',status:'hypothesis'}));
 assert.equal(w.edges.length,0);
 assert.throws(()=>addNode(w,{...note('Unsafe'),sourceUrl:'javascript:alert(1)'}));
});
