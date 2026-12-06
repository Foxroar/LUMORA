import {validate} from './core.mjs';
export function suggestConnections(workspace,id){
 const w=validate(workspace), source=w.nodes.find(n=>n.id===id);
 if(!source)throw Error('Discovery not found');
 const tags=new Set(source.tags.map(t=>t.trim().toLowerCase()).filter(Boolean));
 const linked=new Set(w.edges.filter(e=>e.from===id||e.to===id).map(e=>e.from===id?e.to:e.from));
 return w.nodes.filter(n=>n.id!==id&&!linked.has(n.id)).map(n=>{
 const shared=[...new Set(n.tags.map(t=>t.trim().toLowerCase()).filter(t=>tags.has(t)))];
 return {id:n.id,title:n.title,sharedTags:shared,score:shared.length,status:'hypothesis'};
 }).filter(n=>n.score>0).sort((a,b)=>b.score-a.score||a.id.localeCompare(b.id)).slice(0,10);
}
