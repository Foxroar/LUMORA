import test from 'node:test';
import assert from 'node:assert/strict';
import {empty,addNode} from './core.mjs';
import {synthesize} from './ideara.mjs';
test('synthesis retains source lineage',()=>{
 const note=title=>({title,body:'',kind:'note',tags:[],status:'personal'});
 const w=addNode(addNode(empty(),note('Geometry')),note('Music'));
 const next=synthesize(w,w.nodes.map(n=>n.id),'New idea','Explore symmetry');
 assert.equal(next.nodes.length,3);
 assert.equal(next.edges.length,2);
 assert.ok(next.edges.every(e=>e.from===next.nodes[2].id&&e.status==='personal'));
 assert.throws(()=>synthesize(w,[w.nodes[0].id],'Invalid',''));
 assert.throws(()=>synthesize(w,[w.nodes[0].id,'missing'],'Invalid',''));
 assert.equal(w.nodes.length,2);
});
