export const empty=()=>({version:1,nodes:[],edges:[]});
const str=x=>typeof x==='string';
const date=x=>str(x)&&Number.isFinite(Date.parse(x));
const statuses=['sourced','personal','hypothesis'];
export function validate(w){
 if(!w||w.version!==1||!Array.isArray(w.nodes)||!Array.isArray(w.edges))throw Error('Invalid workspace');
 const ids=new Set(), edges=new Set();
 for(const n of w.nodes){
 if(!n||!str(n.id)||!n.id||ids.has(n.id)||!str(n.title)||!n.title.trim()||!str(n.body)||!['note','reference'].includes(n.kind)||!Array.isArray(n.tags)||!n.tags.every(str)||!statuses.includes(n.status)||!date(n.createdAt)||!date(n.updatedAt))throw Error('Invalid node');
 if(n.sourceUrl!==undefined){const u=new URL(n.sourceUrl);if(!['http:','https:'].includes(u.protocol))throw Error('Invalid source URL');}
 ids.add(n.id);
 }
 for(const e of w.edges){
 if(!e||!str(e.id)||!e.id||edges.has(e.id)||!ids.has(e.from)||!ids.has(e.to)||e.from===e.to||!str(e.relation)||!e.relation.trim()||!str(e.explanation)||!statuses.includes(e.status)||!date(e.createdAt))throw Error('Invalid relationship');
 edges.add(e.id);
 }
 return structuredClone(w);
}
export function addNode(w,input){const now=new Date().toISOString();return validate({...w,nodes:[...w.nodes,{...input,id:crypto.randomUUID(),createdAt:now,updatedAt:now}]});}
export function connect(w,input){return validate({...w,edges:[...w.edges,{...input,id:crypto.randomUUID(),createdAt:new Date().toISOString()}]});}
export function removeNode(w,id){return validate({...w,nodes:w.nodes.filter(n=>n.id!==id),edges:w.edges.filter(e=>e.from!==id&&e.to!==id)});}
export function search(w,q){const term=q.trim().toLowerCase();return w.nodes.filter(n=>[n.title,n.body,...n.tags].some(s=>s.toLowerCase().includes(term)));}
export function importWorkspace(text){return validate(JSON.parse(text));}
export function exportWorkspace(w){return JSON.stringify(validate(w),null,2);}
