import { DatabaseSync } from 'node:sqlite'; import { readFileSync, writeFileSync } from 'node:fs'; import { createHash } from 'node:crypto';
const SRC=new URL('../worker/worker.js',import.meta.url);
writeFileSync(new URL('./w-under-test.mjs',import.meta.url), readFileSync(SRC,'utf8').replace('import { WorkerEntrypoint } from "cloudflare:workers";','class WorkerEntrypoint { constructor(ctx, env) { this.ctx = ctx; this.env = env; } }')+'\nexport { d1SchemaSql_, W_INIT_SQL_ };\n');
export const mod=await import('./w-under-test.mjs?'+Date.now()); export const sha=s=>createHash('sha256').update(s).digest('hex');
export function makeEnv(){const db=new DatabaseSync(':memory:');for(const q of [...mod.d1SchemaSql_(),...mod.W_INIT_SQL_])db.exec(q);
 const stmt=(sql,args=[])=>({sql,args,bind:(...a)=>stmt(sql,a)});
 const DB={raw:db,prepare:s=>stmt(s),async batch(l){return l.map(s=>/^\s*SELECT/i.test(s.sql)?{results:db.prepare(s.sql).all(...s.args).map(r=>({...r}))}:{meta:{changes:Number(db.prepare(s.sql).run(...s.args).changes)}})}};
 const add=(id,name,role,perms='[]')=>db.prepare('INSERT INTO members (id,name,role,groups,active,perms,token_hashes) VALUES (?,?,?,?,?,?,?)').run(id,name,role,'[]',1,perms,JSON.stringify([sha('tok-'+id)+'~'+(Date.now()+1e9)]));
 add('lea','Lea','leader');add('max','Max','leader');add('tom','Tom','member');add('eva','Eva','member');add('kim','Kim','middle');
 return {DB,ALLOWED_ORIGINS:'https://otierdei.github.io',DEMO_UPLOAD:'0'}}
export const raw=(env,b)=>mod.default.fetch(new Request('https://w.test/',{method:'POST',headers:{'CF-Connecting-IP':'1.1.1.1'},body:JSON.stringify(b)}),env).then(r=>r.json());
export const as=(env,who,action,b={})=>raw(env,{action,token:'tok-'+who,...b});
export const parts=()=>[["drums","Drums","tom"],["bass","Bass","eva"]].map(([key,name,owner])=>({key,name,owner,status:"open",note:"",ext:false}));
export const songObj=(id,o={})=>({id,title:'Testlied',stage:'vocalarr',rec:'studio',leads:['tom'],writers:[],key:'',tempo:'',meter:'',cello:false,gema:false,ccli:false,arr:{v:'open',i:'done'},parts:parts(),releases:[],links:[],note:'',log:[],...o});
export const taskObj=(id,o={})=>({id,title:'Aufgabe '+id,owners:['tom'],due:'',status:'open',prio:'mid',link:null,subs:[],comments:[],links:[],...o});
