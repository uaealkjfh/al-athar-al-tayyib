// Supabase Edge Function: athar-dropbox-backup
// Deploy with Verify JWT OFF; every action is authenticated explicitly below.
const APP_KEY = "e9ohekvo7adz37g";
const GROUP = "6b1d8fc2-c631-4d28-b583-a0ec78d45348";
const ORIGIN = "https://uaealkjfh.github.io";
const URL_ROOT = Deno.env.get("SUPABASE_URL");
const SERVICE = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
const cors = {"Access-Control-Allow-Origin":ORIGIN,"Access-Control-Allow-Headers":"authorization,apikey,content-type,x-backup-job-key","Access-Control-Allow-Methods":"POST,OPTIONS","Cache-Control":"no-store"};
const response=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{...cors,"Content-Type":"application/json"}});
async function rest(path,options={}) {
 const r=await fetch(URL_ROOT+"/rest/v1/"+path,{...options,headers:{apikey:SERVICE,Authorization:"Bearer "+SERVICE,"Content-Type":"application/json",...(options.headers||{})}});
 if(!r.ok)throw Error("database_request_failed");
 return r.status===204?null:r.json();
}
async function secret(name,value) {
 return rest("rpc/athar_backup_secret",{method:"POST",body:JSON.stringify({secret_name:name,...(value===undefined?{}:{secret_value:value})})});
}
async function owner(req) {
 const auth=req.headers.get("Authorization")||"";
 if(!auth.startsWith("Bearer "))return null;
 const r=await fetch(URL_ROOT+"/auth/v1/user",{headers:{apikey:SERVICE,Authorization:auth}});
 if(!r.ok)return null;
 const user=await r.json();
 if(!user.id||!user.email)return null;
 const rows=await rest("athar_access?select=role&group_id=eq."+GROUP+"&email=eq."+encodeURIComponent(user.email.toLowerCase()));
 return rows?.[0]?.role==="owner"?user:null;
}
async function token(params) {
 const r=await fetch("https://api.dropboxapi.com/oauth2/token",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:new URLSearchParams({client_id:APP_KEY,...params})});
 if(!r.ok)throw Error("dropbox_authorization_failed");
 return r.json();
}
async function dbx(access,path,body) {
 const r=await fetch("https://api.dropboxapi.com/2/"+path,{method:"POST",headers:{Authorization:"Bearer "+access,"Content-Type":"application/json"},body:JSON.stringify(body)});
 if(!r.ok)throw Error("dropbox_request_failed");
 return r.json();
}
const b64url=bytes=>btoa(String.fromCharCode(...bytes)).replaceAll("+","-").replaceAll("/","_").replaceAll("=","");
async function beginConnect(user) {
 const verifier=b64url(crypto.getRandomValues(new Uint8Array(48)));
 const challenge=b64url(new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(verifier))));
 await secret("athar_dropbox_pkce",JSON.stringify({verifier,user:user.id,expires:Date.now()+600000}));
 const params=new URLSearchParams({client_id:APP_KEY,response_type:"code",token_access_type:"offline",code_challenge_method:"S256",code_challenge:challenge,scope:"files.content.write files.content.read files.metadata.read"});
 return {url:"https://www.dropbox.com/oauth2/authorize?"+params};
}
async function completeConnect(user,code) {
 const raw=await secret("athar_dropbox_pkce");
 const saved=raw?JSON.parse(raw):null;
 if(!saved||saved.user!==user.id||saved.expires<Date.now()||typeof code!=="string"||!code.trim())throw Error("authorization_expired");
 const t=await token({grant_type:"authorization_code",code:code.trim(),code_verifier:saved.verifier});
 if(!t.refresh_token)throw Error("offline_permission_missing");
 await secret("athar_dropbox_refresh",t.refresh_token);
 await secret("athar_dropbox_pkce","");
 return {connected:true};
}
async function runBackup() {
 const refresh=await secret("athar_dropbox_refresh");
 if(!refresh)throw Error("dropbox_not_connected");
 const logs=await rest("athar_backup_runs",{method:"POST",headers:{Prefer:"return=representation"},body:JSON.stringify({group_id:GROUP,status:"running"})});
 const id=logs[0].id;
 const patch=data=>rest("athar_backup_runs?id=eq."+id,{method:"PATCH",body:JSON.stringify({...data,finished_at:new Date().toISOString()})});
 try {
  const t=await token({grant_type:"refresh_token",refresh_token:refresh});
  const [rows,access]=await Promise.all([
   rest("athar_state?select=payload,version,updated_at&group_id=eq."+GROUP),
   rest("athar_access?select=email,role&group_id=eq."+GROUP)
  ]);
  const row=rows?.[0];
  if(!row?.payload)throw Error("shared_state_not_initialized");
  const day=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Dubai",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
  const path="/athar-backup-"+day+".json";
  const content=JSON.stringify({...row.payload,_backup:{format:1,group_id:GROUP,version:row.version,created_at:new Date().toISOString(),access}},null,2);
  const upload=await fetch("https://content.dropboxapi.com/2/files/upload",{method:"POST",headers:{Authorization:"Bearer "+t.access_token,"Content-Type":"application/octet-stream","Dropbox-API-Arg":JSON.stringify({path,mode:"overwrite",autorename:false,mute:true})},body:content});
  if(!upload.ok)throw Error("upload_failed");
  const meta=await upload.json();
  if(meta.size!==new TextEncoder().encode(content).length)throw Error("size_verification_failed");
  const download=await fetch("https://content.dropboxapi.com/2/files/download",{method:"POST",headers:{Authorization:"Bearer "+t.access_token,"Dropbox-API-Arg":JSON.stringify({path})}});
  if(!download.ok||await download.text()!==content)throw Error("verification_failed");
  let retentionWarning=false;
  try {
   let list=await dbx(t.access_token,"files/list_folder",{path:"",recursive:false,limit:1000});
   const all=[...list.entries];
   while(list.has_more){list=await dbx(t.access_token,"files/list_folder/continue",{cursor:list.cursor});all.push(...list.entries);}
   const backups=all.filter(f=>f[".tag"]==="file"&&/^athar-backup-\d{4}-\d{2}-\d{2}\.json$/.test(f.name)).sort((a,b)=>b.name.localeCompare(a.name));
   for(const old of backups.slice(30))await dbx(t.access_token,"files/delete_v2",{path:old.id});
  }catch{retentionWarning=true;}
  await patch({status:"success",file_path:path,error_code:retentionWarning?"retention_cleanup_failed":null});
  return {success:true,file:path,retentionWarning};
 }catch(error){
  await patch({status:"failed",error_code:"backup_failed"}).catch(()=>{});
  throw error;
 }
}
Deno.serve(async req=>{
 if(req.method==="OPTIONS")return new Response(null,{headers:cors});
 if(req.method!=="POST")return response({error:"method_not_allowed"},405);
 try {
  const body=await req.json();
  const jobKey=req.headers.get("x-backup-job-key");
  if(jobKey){
   const saved=await secret("athar_backup_job_key");
   if(!saved||jobKey!==saved||body.action!=="run")return response({error:"unauthorized"},401);
   return response(await runBackup());
  }
  const user=await owner(req);
  if(!user)return response({error:"owner_required"},403);
  if(body.action==="start")return response(await beginConnect(user));
  if(body.action==="finish")return response(await completeConnect(user,body.code));
  if(body.action==="run")return response(await runBackup());
  if(body.action==="status"){
   const connected=!!await secret("athar_dropbox_refresh");
   const runs=await rest("athar_backup_runs?group_id=eq."+GROUP+"&select=status,started_at,finished_at,file_path,error_code&order=started_at.desc&limit=1");
   return response({connected,lastRun:runs[0]||null});
  }
  return response({error:"invalid_action"},400);
 }catch{
  // Never include Dropbox responses, authorization codes or credentials in logs or responses.
  return response({error:"backup_action_failed"},500);
 }
});
