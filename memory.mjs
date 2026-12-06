import {validate} from './core.mjs';
export function initialize(workspace){return {version:1,current:validate(workspace),history:[]};}
export function readMemory(raw){
 const m=JSON.parse(raw);
 if(m.version!==1||!Array.isArray(m.history)||m.history.length>20)throw Error('Invalid memory journal');
 return {version:1,current:validate(m.current),history:m.history.map(h=>{
 if(typeof h.reason!=='string'||typeof h.at!=='string'||!Number.isFinite(Date.parse(h.at)))throw Error('Invalid snapshot');
 return {reason:h.reason,at:h.at,workspace:validate(h.workspace)};
 })};
}
export function preserve(memory,next,reason='Update'){
 const current=validate(next);
 if(typeof reason!=='string')throw Error('Invalid reason');
 return {version:1,current,history:[...memory.history,{at:new Date().toISOString(),reason,workspace:validate(memory.current)}].slice(-20)};
}
export function restore(memory,index){
 if(!Number.isInteger(index)||!memory.history[index])throw Error('Snapshot not found');
 return preserve(memory,memory.history[index].workspace,'Restore snapshot');
}
export function purgeHistory(memory){return initialize(memory.current);}
export function encodeMemory(memory){return JSON.stringify(readMemory(JSON.stringify(memory)));}
