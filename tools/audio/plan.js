/* Lists the clips still missing for the given episodes and groups them into generation batches.
   Each batch is one voice; lines are joined by blank lines (break tags are billed as text), and tools/audio/cut.js splits the take on the pauses.
   Run: node tools/audio/plan.js <out-dir> l1 l2 ...   (or a level: A1, kids) */
const fs=require('fs'),path=require('path');
const {ROOT,loadContent,linesOf,fileOf,VOICES}=require('./clips');
const [outDir,...want]=process.argv.slice(2);
if(!outDir||!want.length){console.error('Usage: node tools/audio/plan.js <out-dir> <episode ids or levels>');process.exit(1)}
const C=loadContent(),MAX=900;
const eps=Object.values(C.eps).filter(e=>want.includes(e.id)||want.includes(e.section==='kids'?'kids':e.lvl)).filter(e=>!want.includes('-'+e.id));
const have=new Set(fs.existsSync(path.join(ROOT,'audio'))?fs.readdirSync(path.join(ROOT,'audio')).map(f=>f.replace(/\.mp3$/,'')):[]);
const need=new Map();
for(const e of eps)for(const c of linesOf(C,e)){const f=fileOf(c.v,c.t);if(!have.has(f)&&!need.has(f))need.set(f,Object.assign({f},c))}
fs.mkdirSync(outDir,{recursive:true});
const batches=[];
for(const v of ['f','m']){let cur=null;
 for(const c of [...need.values()].filter(x=>x.v===v)){
  if(!cur||cur.chars+c.t.length>MAX){cur={v,voice:VOICES[v].id,lines:[],chars:0};batches.push(cur)}
  cur.lines.push({f:c.f,t:c.t});cur.chars+=c.t.length}}
batches.forEach((b,i)=>{b.name=`b${String(i+1).padStart(2,'0')}-${b.v}`;b.prompt=b.lines.map(l=>l.t).join('\n\n');fs.writeFileSync(path.join(outDir,b.name+'.json'),JSON.stringify(b,null,1))});
const tot=batches.reduce((a,b)=>a+b.chars,0);
console.log(`episodes ${eps.map(e=>e.id).join(' ')}\nclips ${need.size}, characters ${tot}, batches ${batches.length}`);
batches.forEach(b=>console.log(` ${b.name}: ${b.lines.length} lines, ${b.chars} chars`));
