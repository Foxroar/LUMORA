import {validate,addNode,connect} from './core.mjs';
export function synthesize(workspace,sourceIds,title,body){
 const w=validate(workspace);
 const ids=[...new Set(sourceIds)];
 if(ids.length<2||ids.some(id=>!w.nodes.some(n=>n.id===id)))throw Error('Choose at least two existing discoveries');
 let next=addNode(w,{title,body,kind:'note',tags:['synthesis'],status:'personal'});
 const id=next.nodes.at(-1).id;
 for(const source of ids)next=connect(next,{from:id,to:source,relation:'derived from',explanation:'User-selected creative source',status:'personal'});
 return next;
}
