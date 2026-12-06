import {suggestConnections} from './aurelia.mjs';
import {synthesize} from './ideara.mjs';
import {empty,addNode,connect,removeNode,search,importWorkspace,exportWorkspace} from './core.mjs';
import {initialize,readMemory,preserve,restore,purgeHistory,encodeMemory} from './memory.mjs';
const $=id=>document.getElementById(id), key='mnemosyne.workspace.v1';
let w=empty(), memory=initialize(w), blocked=false;
const memoryKey='lumora.memory.v1';
const status=s=>{$('status').textContent=s};
try{const journal=localStorage.getItem(memoryKey);if(journal){memory=readMemory(journal);w=memory.current}else{const raw=localStorage.getItem(key);if(raw)w=importWorkspace(raw);memory=initialize(w)}}catch{blocked=true;status('Saved workspace could not be read. Editing disabled to protect existing data.')}
let persisted;try{persisted=localStorage.getItem(memoryKey)}catch{blocked=true}
window.addEventListener('storage',e=>{if(e.key===memoryKey||e.key===null){blocked=true;status('Workspace changed in another tab. Reload before editing.')}});
function commit(next){if(blocked)throw Error('Storage unavailable');if(localStorage.getItem(memoryKey)!==persisted){blocked=true;throw Error('Workspace changed elsewhere. Reload before editing.')}const encoded=encodeMemory(next);try{localStorage.setItem(memoryKey,encoded);persisted=encoded}catch{throw Error('Unable to save: browser storage may be full. Export your current workspace before freeing space.')}memory=next;w=next.current;try{localStorage.removeItem(key)}catch{status('Legacy storage cleanup failed.')}render();}
function save(next,reason='Workspace update'){commit(preserve(memory,next,reason));}
function attempt(fn){try{fn();status('Workspace updated.')}catch(e){status(e.message)}}
function element(tag,text){const el=document.createElement(tag);el.textContent=text;return el}
function render(){
 const sources=$('sources');const chosen=new Set([...sources.querySelectorAll('input:checked')].map(x=>x.value));sources.replaceChildren(element('legend','Source discoveries'));for(const n of w.nodes){const label=element('label','');const input=document.createElement('input');input.type='checkbox';input.name='source';input.value=n.id;input.checked=chosen.has(n.id);label.append(input,document.createTextNode(n.title));sources.append(label)}
 $('snapshots').replaceChildren();
 memory.history.forEach((h,i)=>{const b=element('button',new Date(h.at).toLocaleString()+' — '+h.reason);b.onclick=()=>{if(confirm('Restore this snapshot? Current state will be preserved.'))attempt(()=>commit(restore(memory,i)))};$('snapshots').append(b)});
 $('notes').replaceChildren();
 for(const n of search(w,$('search').value)){const a=element('article','');a.append(element('h3',n.title),element('p',n.body),element('small',n.status+' · '+n.tags.join(', ')));if(n.sourceUrl){const link=element('a','Original source');link.href=n.sourceUrl;link.rel='noopener noreferrer';a.append(document.createElement('br'),link)}const edit=element('button','Edit');edit.onclick=()=>{const title=prompt('Title',n.title);if(title===null)return;const body=prompt('Knowledge',n.body);if(body===null)return;attempt(()=>save({...w,nodes:w.nodes.map(x=>x.id===n.id?{...x,title,body,updatedAt:new Date().toISOString()}:x)},'Edit discovery'))};a.append(edit);const b=element('button','Delete');b.onclick=()=>{if(confirm('Delete this discovery and its relationships?'))attempt(()=>save(removeNode(w,n.id),'Delete discovery (recoverable)'))};a.append(document.createElement('br'),b);$('notes').append(a)}
 const focus=$('focus'),selected=focus.value;focus.replaceChildren();const all=element('option','Choose a discovery');all.value='';focus.append(all);for(const n of w.nodes){const o=element('option',n.title);o.value=n.id;focus.append(o)}if(w.nodes.some(n=>n.id===selected))focus.value=selected;
 for(const name of ['from','to']){const s=$('link').elements.namedItem(name),old=s.value;s.replaceChildren();for(const n of w.nodes){const o=element('option',n.title);o.value=n.id;s.append(o)}if(w.nodes.some(n=>n.id===old))s.value=old;}
 $('relationships').replaceChildren();$('history').replaceChildren();
 const names=new Map(w.nodes.map(n=>[n.id,n.title]));
 $('neighborhood').replaceChildren();const active=w.nodes.find(n=>n.id===focus.value);if(active){$('neighborhood').append(element('h4',active.title),element('p',active.body));for(const e of w.edges.filter(e=>e.from===active.id||e.to===active.id))$('neighborhood').append(element('p',names.get(e.from)+' → '+e.relation+' → '+names.get(e.to)));}
 $('suggestions').replaceChildren();if(active){const suggestions=suggestConnections(w,active.id);if(!suggestions.length)$('suggestions').append(element('p','No unexplored shared-tag connections.'));for(const suggestion of suggestions){const a=element('article','');a.append(element('h4',suggestion.title),element('p','Shared tags: '+suggestion.sharedTags.join(', ')));const b=element('button','Preserve as hypothesis');b.onclick=()=>attempt(()=>save(connect(w,{from:active.id,to:suggestion.id,relation:'possibly related',explanation:'Shared tags: '+suggestion.sharedTags.join(', '),status:'hypothesis'}),'Accept Aurelia suggestion'));a.append(b);$('suggestions').append(a)}}
 for(const e of w.edges)$('relationships').append(element('p',names.get(e.from)+' → '+e.relation+' → '+names.get(e.to)+' ('+e.status+') '+e.explanation));
 for(const h of [...memory.history].reverse())$('history').append(element('li',new Date(h.at).toLocaleString()+' — '+h.reason));
 for(const n of [...w.nodes].sort((a,b)=>b.createdAt.localeCompare(a.createdAt)))$('history').append(element('li',new Date(n.createdAt).toLocaleString()+' — '+n.title));
 const g=$('graph');g.replaceChildren();const points=new Map(w.nodes.map((n,i)=>[n.id,[200+145*Math.cos(i*2*Math.PI/w.nodes.length),200+145*Math.sin(i*2*Math.PI/w.nodes.length)]]));
 function shape(tag,attrs,label){const el=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,String(v));if(label)el.textContent=label;g.append(el)}
 for(const e of w.edges){const [x1,y1]=points.get(e.from),[x2,y2]=points.get(e.to);shape('line',{x1,y1,x2,y2,stroke:'#a58e60'})}
 for(const n of w.nodes){const [cx,cy]=points.get(n.id);shape('circle',{cx,cy,r:18,fill:'#284b5a',stroke:'#d9c28d'});shape('text',{x:cx,y:cy+30,'text-anchor':'middle',fill:'#e8e3d7','font-size':10},n.title.slice(0,22))}
}
$('capture').onsubmit=e=>{e.preventDefault();attempt(()=>{const f=Object.fromEntries(new FormData(e.target));const {sourceUrl,...rest}=f;save(addNode(w,{...rest,kind:sourceUrl?'reference':'note',tags:f.tags.split(',').map(t=>t.trim()).filter(Boolean),...(sourceUrl?{sourceUrl}:{})}),'Capture discovery');e.target.reset()})};
$('link').onsubmit=e=>{e.preventDefault();attempt(()=>save(connect(w,Object.fromEntries(new FormData(e.target))),'Connect discoveries'))};
$('synthesis').onsubmit=e=>{e.preventDefault();attempt(()=>{const f=new FormData(e.target);save(synthesize(w,f.getAll('source'),f.get('title'),f.get('body')),'Creative synthesis');e.target.reset()})};
$('search').oninput=render;$('focus').onchange=render;
$('export').onclick=()=>{if(blocked&&!w.nodes.length){status('No readable workspace to export.');return}const url=URL.createObjectURL(new Blob([exportWorkspace(w)],{type:'application/json'}));const a=element('a','');a.href=url;a.download='lumora.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
$('import').onchange=async e=>{const file=e.target.files[0];if(!file)return;try{if(file.size>5_000_000)throw Error('Import exceeds 5 MB');const next=importWorkspace(await file.text());if(confirm('Replace current workspace with imported data?'))attempt(()=>save(next,'Import workspace'))}catch(err){status(err.message)}finally{e.target.value=''}};
$('purge').onclick=()=>{if(confirm('Permanently discard recovery history? Current workspace stays.'))attempt(()=>{commit(purgeHistory(memory));localStorage.removeItem(key)})};
render();
