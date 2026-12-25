/* Shared by the audio tools: which English lines an episode speaks, in which voice, and the file name of each clip.
   The engine (js/app.js, clipKey) computes the same key, so the rules here must stay in step with it. */
const fs=require('fs'),path=require('path');
const ROOT=path.resolve(__dirname,'..','..');
function loadContent(){global.window={};for(const f of fs.readdirSync(path.join(ROOT,'js')).filter(f=>/^c-.*\.js$/.test(f)))require(path.join(ROOT,'js',f));return window.CONTENT}
/* f = female voice (Alice), m = male voice (David), from the cast's browser voice */
const VOICES={f:{id:'Xb7hH8MSUJpSbSDYk0k2',name:'Alice'},m:{id:'x8EpqJ1pKzP4vo35tTCm',name:'David'}};
const sexOf=(C,who)=>((C.cast[who]||C.cast.a||{}).voice==='rounded'?'m':'f');
const clean=t=>String(t||'').replace(/\s+/g,' ').trim();
/* FNV-1a, 32 bit: same function as clipKey in js/app.js */
function hash(s){let h=0x811c9dc5;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,0x01000193)>>>0}return h.toString(16).padStart(8,'0')}
/* the key ignores case and punctuation, so "How much is it" (an answer) and "How much is it?" (the line) share one clip;
   the planner records the most punctuated form, which reads with the right intonation */
const keyText=t=>clean(t).toLowerCase().replace(/[‘’]/g,"'").replace(/[^a-z0-9' ]+/g,' ').replace(/\s+/g,' ').trim();
const fileOf=(v,t)=>hash(v+'|'+keyText(t));
const SAY=new Set(['en','sayEn','model','answer','show','reply','say']);
function linesOf(C,ep){
 const out=new Map();
 const add=(who,t)=>{t=clean(t);if(!t||!/[A-Za-z]/.test(t)||/\$\d|\{|\}/.test(t)||/[\u0600-\u06FF]/.test(t))return;const v=sexOf(C,who),k=v+'|'+keyText(t),p=x=>(x.match(/[^\w\s']/g)||[]).length;if(!out.has(k)||p(t)>p(out.get(k).t))out.set(k,{v,t})};
 const walk=(o,who)=>{if(!o||typeof o!=='object')return;if(Array.isArray(o)){o.forEach(x=>walk(x,who));return}
  const w=o.who||who;
  for(const [k,v] of Object.entries(o)){
   if(SAY.has(k)&&typeof v==='string')add(w,v);
   else if(k==='start'&&Array.isArray(v)&&typeof v[0]==='string')add(w,v[0]);
   else if(k==='expect'&&Array.isArray(v)&&typeof v[0]==='string')add(w,v[0]);
   else if(k==='react'&&Array.isArray(v))v.forEach(x=>Array.isArray(x)&&typeof x[1]==='string'&&add(w,x[1])); /* a chat stage's replies to what the learner said */
   else if(k==='pairs'&&Array.isArray(v))v.forEach(p=>Array.isArray(p)&&typeof p[0]==='string'&&add('a',p[0]));
   /* word tiles in sentence building are left to the browser voice: one recording per tile costs a lot for little gain */
   if(v&&typeof v==='object')walk(v,w)}};
 walk(ep.steps,null);
 return [...out.values()];
}
module.exports={ROOT,loadContent,VOICES,linesOf,fileOf,clean,hash,keyText};
