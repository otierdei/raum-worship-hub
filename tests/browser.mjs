import { createRequire } from 'node:module'; const require=createRequire(process.env.PW||'/opt/npm-tools/node_modules/'); const {chromium}=require('playwright');
import { fileURLToPath } from 'node:url'; import http from 'node:http'; import {readFileSync,existsSync} from 'node:fs'; import {makeEnv,as,raw,songObj,taskObj} from './helper.mjs';
const ROOT=process.env.ROOT||fileURLToPath(new URL('..',import.meta.url)).replace(/\/$/,'');
const srv=http.createServer((q,s)=>{let p=ROOT+decodeURIComponent(q.url.split('?')[0]);if(p.endsWith('/'))p+='index.html';if(!existsSync(p)){s.writeHead(404);return s.end()}s.writeHead(200,{'content-type':/\.html$/.test(p)?'text/html':/woff2$/.test(p)?'font/woff2':/js$/.test(p)?'text/javascript':/webmanifest$/.test(p)?'application/json':'image/png'});s.end(readFileSync(p))}).listen(0);
const URL0='http://127.0.0.1:'+srv.address().port+'/';
export const br=await chromium.launch();
export async function open(env,who,{lat=120,vp={width:390,height:844},dark=false,ctl={}}={}){
 const c=await br.newContext({viewport:vp,serviceWorkers:ctl.sw?'allow':'block',colorScheme:dark?'dark':'light',hasTouch:vp.width<700});
 await c.addInitScript(w=>{localStorage.setItem('rw-token','tok-'+w);localStorage.setItem('rw-member',w)},who);
 const p=await c.newPage();p.errs=[];p.calls=[];p.on('pageerror',e=>p.errs.push(e.message));p.on('console',m=>m.type()==='error'&&p.errs.push(m.text()));
 await p.route('https://raumhub.othniel-erdei.workers.dev/**',async r=>{if(ctl.offline)return r.abort();const b=r.request().postDataJSON();p.calls.push(b.action);await new Promise(x=>setTimeout(x,ctl.lat??lat));const j=await raw(env,b);if(ctl.lose===b.action){ctl.lose=null;return r.abort()}await new Promise(x=>setTimeout(x,ctl.lat??lat));r.fulfill({status:200,headers:{'access-control-allow-origin':'*','content-type':'application/json'},body:JSON.stringify(j)}).catch(()=>{})});
 p.go=async h=>{await p.goto(URL0+(h||''));await p.waitForSelector('#view > *');await p.waitForTimeout(700)};p.ctl=ctl;return p}
// Ortszeit wie die App: mit toISOString stimmte der Tag kurz nach Mitternacht nicht
export const day=n=>{const d=new Date();d.setDate(d.getDate()+n);return [d.getFullYear(),d.getMonth()+1,d.getDate()].map(x=>String(x).padStart(2,'0')).join('-')};
export async function seed(){const e=makeEnv();
 await as(e,'lea','saveSong',{song:songObj('s1',{title:'Heller Morgen'})});await as(e,'lea','saveSong',{song:songObj('s2',{title:'Weites Land',stage:'rawdemo',key:'D',tempo:'72'})});
 await as(e,'lea','saveTask',{task:taskObj('t1',{title:'Pads vorbereiten',due:day(0),subs:[{t:'eins',d:false},{t:'zwei',d:false},{t:'drei',d:false}]})});
 await as(e,'lea','saveTask',{task:taskObj('t2',{title:'Setlist schreiben',due:day(-3),prio:'high'})});
 await as(e,'lea','saveProject',{project:{id:'p1',title:'Worship Night Test',when:'Februar oder März',note:''}});
 await as(e,'lea','saveSession',{session:{id:'x1',date:day(5),time:'19:00',place:'Raumhaus',agenda:'',results:[],decisions:[],attendees:[],rsvp:{},links:[]}});
 await as(e,'tom','prayerConsent',{on:true,text_version:'2026-11-18'});await as(e,'eva','prayerConsent',{on:true,text_version:'2026-11-18'});await as(e,'eva','addPrayer',{kind:'anliegen',text:'Bitte betet für die Probe.'});return e}
export const done=async()=>{await br.close();srv.close()};
