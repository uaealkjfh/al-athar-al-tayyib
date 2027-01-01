const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
const inline = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]).find(x=>x.includes('const FIXED_IBAN'));
const cloud = fs.readFileSync(path.join(__dirname,'cloud-sync.js'),'utf8');
let row={payload:null,version:0,updated_at:new Date().toISOString()}, writes=0, failSave=false;
const roles={owner:'owner',editor:'editor',viewer:'viewer'};
function app(actor, configured=true) {
 const elements=new Map();
 class Element {
  constructor(id=''){this.id=id;this.value='';this.textContent='';this.hidden=false;this._html='';const set=new Set();this.classList={add:x=>set.add(x),remove:x=>set.delete(x),contains:x=>set.has(x),toggle:(x,yes)=>yes?set.add(x):set.delete(x)};}
  set innerHTML(value){this._html=value;for(const m of value.matchAll(/id="([^"]+)"/g)) if(!elements.has(m[1]))elements.set(m[1],new Element(m[1]));}
  get innerHTML(){return this._html;}
  setAttribute(){} after(){} prepend(){} querySelector(){return new Element()} click(){}
 }
 for(const m of html.matchAll(/id="([^"]+)"/g)) elements.set(m[1],new Element(m[1]));
 const get=id=>{if(!elements.has(id))elements.set(id,new Element(id));return elements.get(id)};
 const storage=new Map(),alerts=[];
 const document={hidden:false,documentElement:new Element(),body:new Element(),
  getElementById:get,createElement:()=>new Element(),querySelector:()=>new Element(),querySelectorAll:()=>[],addEventListener(){},
  head:{appendChild:el=>el.onload()}};
 const sandbox={document,console,location:{origin:'https://example.test',pathname:'/'},navigator:{onLine:true},
  localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},
  setTimeout,clearTimeout,setInterval(){},alert:t=>alerts.push(t),confirm:()=>true,
  Chart:class{destroy(){}},addEventListener(){},scrollTo(){},
  ATHAR_CLOUD:configured?{url:'https://example.supabase.co',publicKey:'sb_publishable_test',groupId:'group'}:{url:''}};
 sandbox.window=sandbox;
 sandbox.supabase={createClient:()=>({auth:{onAuthStateChange(cb){setTimeout(()=>cb('INITIAL_SESSION',actor==='anonymous'?null:{access_token:'test',user:{email:actor+'@example.test'}}),0)},signInWithOtp:async()=>({error:null}),signOut:async()=>({error:null})},
  from(table){let filters={},update;const chain={select(){return chain},eq(k,v){filters[k]=v;return chain},update(payload){update=payload;return chain},async maybeSingle(){
   const role=roles[actor];if(table==='athar_access')return {data:role?{role}:null,error:null};
   if(!update)return {data:role?JSON.parse(JSON.stringify(row)):null,error:null};
   writes++;
   if(failSave)return {data:null,error:{message:'Network failure'}};
   if(!['owner','editor'].includes(role)||filters.version!==row.version)return {data:null,error:null};
   row={...row,...JSON.parse(JSON.stringify(update)),updated_at:new Date().toISOString()};return {data:{version:row.version,updated_at:row.updated_at},error:null};
  }};return chain},channel(){const c={on(e,f,cb){sandbox.notify=cb;return c},subscribe(){return c}};return c},removeChannel:async()=>{},rpc:async()=>({error:null})})};
 vm.createContext(sandbox);vm.runInContext(inline,sandbox);vm.runInContext(cloud,sandbox);
 return {sandbox,elements,alerts,storage,run:code=>vm.runInContext(code,sandbox)};
}
const tick=()=>new Promise(r=>setTimeout(r,20));
async function add(a,amount){a.elements.get('txType').value='contribution';a.elements.get('txCat').value='مساهمة';a.elements.get('txAmount').value=String(amount);a.elements.get('txDate').value='2027-01-01';await a.sandbox.saveTransaction();}
(async()=>{
 const local=app('owner',false);
 assert.equal(local.elements.get('kpiCount').textContent,55);
 local.elements.get('newCatInput').value='<img src=x onerror="steal()">';local.sandbox.addCategory();
 assert(!local.elements.get('catGrid').innerHTML.includes('<img'));
 assert(local.elements.get('catGrid').innerHTML.includes('&lt;img'));
 console.log('PASS original local mode; stored HTML is escaped');
 const anon=app('anonymous');await tick();
 assert.equal(anon.elements.get('syncLogin').hidden,false);
 assert.equal(anon.sandbox.document.documentElement.classList.contains('sync-authorized'),false);
 console.log('PASS anonymous access gate');
 const owner=app('owner');await tick();
 assert.equal(owner.elements.get('syncInitialize').hidden,false);
 owner.elements.get('syncImportDefault').onclick();await tick();
 assert.equal(row.version,1);assert.equal(row.payload.transactions.length,55);
 assert.equal(owner.storage.size,0);
 console.log('PASS explicit owner initialization; no shared financial device cache');
 const editor=app('editor');await tick();
 await add(owner,10);const snapshot=JSON.stringify(row);
 await add(editor,20);assert.equal(JSON.stringify(row),snapshot);
 assert.equal(editor.elements.get('kpiCount').textContent,56);
 assert(editor.alerts.some(x=>x.includes('عدّل عضو آخر')));
 console.log('PASS concurrent stale save rejected; latest revision reloaded');
 // Ensure different operation IDs even in fast virtual test runs.
 await tick();await add(editor,30);await owner.sandbox.notify();
 assert.equal(owner.elements.get('kpiCount').textContent,57);
 console.log('PASS realtime event refreshes other member');
 const viewer=app('viewer');await tick();const count=writes;
 await add(viewer,40);assert.equal(writes,count);assert.equal(viewer.elements.get('syncManageAccess').hidden,true);
 console.log('PASS viewer cannot save or manage access');
 editor.sandbox.navigator.onLine=false;await add(editor,50);assert.equal(writes,count);
 editor.sandbox.navigator.onLine=true;
 console.log('PASS offline write rejected without reporting saved');
 failSave=true;await add(editor,60);failSave=false;
 assert.equal(row.payload.transactions.length,57);assert.equal(editor.elements.get('kpiCount').textContent,57);
 console.log('PASS failed remote write restores prior displayed data');
 roles.editor=null;await editor.elements.get('syncRetry').onclick();
 assert.equal(editor.sandbox.document.documentElement.classList.contains('sync-authorized'),false);
 console.log('PASS revoked member loses shared data access on refresh');
 console.log('All 9 client integration scenarios passed with mocked Supabase. Live RLS/auth verification remains pending.');
})().catch(error=>{console.error(error);process.exitCode=1});
