import test from 'node:test';
import assert from 'node:assert/strict';
import {empty,addNode,connect} from './core.mjs';
import {suggestConnections} from './aurelia.mjs';
test('suggestions are ranked, explained and non-mutating',()=>{
 const note=(title,tags)=>({title,body:'',kind:'note',tags,status:'personal'});
 let w=empty();
 for(const n of [note('Geometry',['Sound','Form']),note('Cymatics',['sound','form','form']),note('Music',['sound']),note('Other',['history'])])w=addNode(w,n);
 const [a,b,c]=w.nodes;
 const suggestions=suggestConnections(w,a.id);
 assert.deepEqual(suggestions.map(s=>s.id),[b.id,c.id]);
 assert.equal(suggestions[0].score,2);
 assert.equal(suggestions[0].status,'hypothesis');
 assert.equal(w.edges.length,0);
 w=connect(w,{from:b.id,to:a.id,relation:'related',explanation:'',status:'personal'});
 assert.deepEqual(suggestConnections(w,a.id).map(s=>s.id),[c.id]);
 assert.throws(()=>suggestConnections(w,'missing'));
});
