// Content validator. Usage: node tools/validate.js js/c-a2.js [more files]
// Loads core content first so shared art/cast keys resolve, then checks every episode/test in the given files.
const path=require('path'),fs=require('fs');
global.window={};
const root=path.join(__dirname,'..','js');
const base=['c-core.js','c-adult.js','c-kids.js','c-tests.js'];
const files=process.argv.slice(2).map(f=>path.resolve(f));
const before={};
for(const f of base){const p=path.join(root,f);if(!files.includes(p))require(p)}
const C=window.CONTENT=window.CONTENT||{eps:{},art:{},cast:{},tests:{}};
const snap=o=>new Set(Object.keys(o||{}));
const pre={eps:snap(C.eps),art:snap(C.art),cast:snap(C.cast)};
for(const f of files)require(f);
const mine=Object.keys(C.eps).filter(k=>!pre.eps.has(k));
const newArt=Object.keys(C.art).filter(k=>!pre.art.has(k));
const newCast=Object.keys(C.cast).filter(k=>!pre.cast.has(k));
const myTests=Object.keys((C.tests||{}).levels||{});
// load remaining content files so cross-file art references resolve
for(const f of fs.readdirSync(root))if(/^c-.*\.js$/.test(f)){const p=path.join(root,f);if(!files.includes(p)&&!base.includes(f))try{require(p)}catch(e){}}
const err=[],warn=[];
const E=(id,m)=>err.push(id+': '+m),W=(id,m)=>warn.push(id+': '+m);
const norm=s=>String(s).toLowerCase().replace(/[’‘`´]/g,"'").replace(/[^a-z0-9'\s]/g,' ').replace(/\bim\b/g,"i'm").replace(/\s+/g,' ').trim();
const rx=(id,s)=>{try{return new RegExp(s)}catch(e){E(id,'bad regex '+s);return null}};
const LV=['A1','A2','B1','B2','C1'];
const words=s=>String(s).trim().split(/\s+/).filter(Boolean).length;
const ORANGE=h=>{h=h.slice(1);if(h.length===3)h=h.split('').map(x=>x+x).join('');const [r,g,b]=[0,2,4].map(i=>parseInt(h.substr(i,2),16)/255);const mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;if(d<.15)return false;let H=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4;H*=60;if(H<0)H+=360;const L=(mx+mn)/2;return H>=10&&H<=43&&L>.4};
const SKIN=new Set(['#E8B894','#B9845E','#8C5A3C','#D9A77F','#F0C9A6']);
// which ids belong to the given files
for(const k of newArt){let s='';try{s=C.art[k]()}catch(e){E('art '+k,'throws '+e.message);continue}
 if(!/^<svg[^>]*viewBox="0 0 100 100"/.test(s))E('art '+k,'must start with <svg viewBox="0 0 100 100"');
 (s.match(/#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b/g)||[]).forEach(c=>{if(ORANGE(c))E('art '+k,'orange/peach/amber colour '+c)});
 if(/<text/.test(s))E('art '+k,'no text in images');}
for(const k of newCast){const c=C.cast[k];['name','en','body','hair','skin','style'].forEach(f=>{if(!c[f])E('cast '+k,'missing '+f)});
 if(c.body&&ORANGE(c.body))E('cast '+k,'orange body');if(c.skin&&!SKIN.has(c.skin.toUpperCase()))W('cast '+k,'unusual skin tone '+c.skin);}
const okArt=a=>!a||C.art[a];
const qsCheck=(id,qs)=>{if(!Array.isArray(qs)||qs.length<2||qs.length>4)E(id,'qs must have 2-4 questions');(qs||[]).forEach((q,i)=>{if(!q.q)E(id,`q${i} missing q`);if(!Array.isArray(q.opts)||q.opts.length<3||q.opts.length>4)E(id,`q${i} needs 3-4 opts`);if(!(q.a>=0&&q.a<(q.opts||[]).length))E(id,`q${i} bad a`);if(!q.why)E(id,`q${i} missing why`);if(new Set(q.opts||[]).size!==(q.opts||[]).length)E(id,`q${i} duplicate opts`)})};
const RANGE={A2:[60,100],B1:[120,180],B2:[200,280],C1:[280,380]};
for(const id of mine){const e=C.eps[id];
 ['id','n','section','title','blurb','hero','skills','tease','steps','lvl'].forEach(f=>{if(e[f]==null)E(id,'missing '+f)});
 if(e.id!==id)E(id,'id field mismatch');if(!LV.includes(e.lvl))E(id,'bad lvl '+e.lvl);
 if(e.hero){if((e.hero.b1||'').length>16)W(id,'hero.b1 > 16 chars');if((e.hero.b2||'').length>18)W(id,'hero.b2 > 18 chars');[e.hero.left,e.hero.right].forEach(w=>{if(w&&!C.cast[w])E(id,'hero unknown cast '+w)})}
 const keys=new Set();
 (e.steps||[]).forEach((s,i)=>{const sid=`${id}#${i}(${s.t})`;
  if(e.section==='kids'){if(s.t==='guess')E(sid,'kids: no text guess steps; use a picture pick');if(/\[\[/.test((s.ctx||'')+(s.q||'')))E(sid,'kids: no English inside ctx or q (it is read aloud in Arabic)');if(i===0&&s.t!=='present')W(sid,'kids: an adventure opens with picture cards (present)');if(String(s.ctx||'').trim().split(/\s+/).filter(Boolean).length>8)W(sid,'kids: ctx longer than 8 words')}
  if(!s.ctx)E(sid,'missing ctx');
  if(s.at!=null&&(typeof s.at!=='number'||!(s.at>0&&s.at<(e.steps||[]).length)||Number.isInteger(s.at)))E(sid,'at must be a non-integer number between two step positions');if(s.at!=null&&['l6','l7','a2e5','a2e6','b1e2','b1e3'].includes(id))E(sid,'frozen episodes keep their step order');
  if(s.who&&!C.cast[s.who])E(sid,'unknown who '+s.who);
  if(s.key){if(keys.has(s.key))E(sid,'duplicate key '+s.key);keys.add(s.key)}
  const opts=s.opts;
  switch(s.t){
   case 'reply':case 'guess':if(!s.en||!Array.isArray(opts)||opts.length!==3)E(sid,'needs en + 3 opts');if(!(s.a>=0&&s.a<3))E(sid,'bad a');break;
   case 'match':if(!Array.isArray(s.pairs)||s.pairs.length<4||s.pairs.length>6)E(sid,'needs 4-6 pairs');(s.pairs||[]).forEach(p=>{if(p[2]&&!C.art[p[2]])E(sid,'unknown art '+p[2])});break;
   case 'pick':if(!Array.isArray(opts)||opts.length<2||opts.length>4)E(sid,'2-4 opts');(opts||[]).forEach(o=>{if(!okArt(o.art))E(sid,'unknown art '+o.art)});if(!(s.a>=0&&s.a<(opts||[]).length))E(sid,'bad a');if(!s.en)E(sid,'missing en');break;
   case 'dialog':if(!Array.isArray(s.lines)||s.lines.length<3)E(sid,'needs lines');(s.lines||[]).forEach(l=>{if(!C.cast[l.who])E(sid,'unknown line who '+l.who)});if(!Array.isArray(opts)||opts.length!==3)E(sid,'3 opts');(opts||[]).forEach(o=>{if(!okArt(o.art))E(sid,'unknown art '+o.art)});if(!(s.a>=0&&s.a<3))E(sid,'bad a');break;
   case 'build':{(s.alts||[]).forEach(al=>{const w2=(s.words||[]).slice();if(al===s.answer)E(sid,'alt equals answer');String(al).split(' ').forEach(w=>{const j=w2.indexOf(w);if(j<0)E(sid,'alt word not in words: '+w);else w2.splice(j,1)})});const ws=(s.words||[]).slice();(s.answer||'').split(' ').forEach(w=>{const j=ws.indexOf(w);if(j<0)E(sid,'answer word not in words: '+w);else ws.splice(j,1)});if(!s.show)E(sid,'missing show');if(norm(s.show)!==norm(s.answer))W(sid,'show differs from answer');if(!s.art&&false);if(s.art&&!C.art[s.art])E(sid,'unknown art '+s.art);break}
   case 'pair':if(!Array.isArray(s.words)||s.words.length!==2)E(sid,'2 words');(s.words||[]).forEach(w=>{if(!okArt(w.art))E(sid,'unknown art '+w.art)});break;
   case 'type':if(!Array.isArray(s.good)||!s.good.length)E(sid,'needs good');(s.good||[]).forEach(g=>{if(g!==norm(g))E(sid,`good not normalised: "${g}" -> "${norm(g)}"`)});if(s.answer&&!(s.good||[]).includes(norm(s.answer)))E(sid,'answer not in good (normalised)');(s.hints||[]).forEach(h=>rx(sid,h[0]));(s.re||[]).forEach(r=>{const R=rx(sid,'^(?:'+r+')$');(s.hints||[]).forEach(h=>{const H=rx(sid,h[0]);if(H&&s.answer&&H.test(norm(s.answer)))E(sid,'answer trips hint '+h[0])})});break;
   case 'present':if(!Array.isArray(s.ex)||s.ex.length<2||s.ex.length>6)E(sid,'present needs 2-6 ex');(s.ex||[]).forEach(x=>{if(!x.en)E(sid,'ex missing en');if(x.art&&!C.art[x.art])E(sid,'unknown art '+x.art);if(x.who&&!C.cast[x.who])E(sid,'unknown ex who')});if(!s.rule&&!(s.ex||[]).some(x=>x.art))E(sid,'present needs rule (or picture cards)');if(s.key)E(sid,'present is not scored: no key');break;
   case 'speak':if(!s.model)E(sid,'missing model');if(s.free&&!s.ask)E(sid,'free speak needs ask');if(s.free&&!(s.need||[]).length)E(sid,'free speak needs need');(s.need||[]).forEach(n=>{const r=rx(sid,n[0]);if(r&&!r.test(norm(s.model)))E(sid,'model fails need '+n[0])});break;
   case 'chat':{const b=s.bot||{};if(!C.cast[b.who])E(sid,'bot.who');if(!Array.isArray(b.start)||b.start.length!==2)E(sid,'bot.start [en,ar]');(b.stages||[]).forEach(g=>{(g.react||[]).forEach(x=>{rx(sid,x[0]);if(!x[1]||!x[2])E(sid,`stage ${g.id}: react needs [regex, English reply, Arabic translation]`)});(g.bad||[]).forEach(x=>{if(x[2]&&x[2]!=='soft')E(sid,`stage ${g.id}: the third element of a bad pattern can only be 'soft'`);const B=rx(sid,x[0]);if(!x[1])E(sid,`stage ${g.id}: bad pattern needs an Arabic hint`);if(B&&g.example&&B.test(norm(String(g.example).split('$1').join('Jordan'))))E(sid,`stage ${g.id}: example trips bad ${x[0]}`)});const r=rx(sid,g.accept);const ex=String(g.example||'').split('$1').join('Jordan');if(r&&g.example&&!r.test(norm(ex)))E(sid,`stage ${g.id}: example does not match accept`);['id','label','reply','hint','example'].forEach(f=>{if(!g[f])E(sid,`stage ${g.id||'?'} missing ${f}`)})});if(!(b.stages||[]).length)E(sid,'no stages');break}
   case 'read':{if(!s.passage||!s.title)E(sid,'passage+title');const n=words(s.passage||''),r=RANGE[e.lvl];if(r&&(n<r[0]*.85||n>r[1]*1.15))W(sid,`passage ${n} words, target ${r[0]}-${r[1]}`);qsCheck(sid,s.qs);break}
   case 'listen':if(!Array.isArray(s.lines)||s.lines.length<4)E(sid,'needs 4+ lines');(s.lines||[]).forEach(l=>{if(!C.cast[l.who])E(sid,'unknown who '+l.who);if(!l.en)E(sid,'line missing en')});qsCheck(sid,s.qs);break;
   case 'rush':{const it=s.items;if(!Array.isArray(it)||it.length<5||it.length>8)E(sid,'rush needs 5-8 items');(it||[]).forEach((x,k)=>{if(!C.cast[x.who])E(sid,`item ${k} who`);if(!x.en)E(sid,`item ${k} en`);if(!Array.isArray(x.opts)||x.opts.length<2||x.opts.length>3)E(sid,`item ${k} needs 2-3 opts`);if(!(x.a>=0&&x.a<(x.opts||[]).length))E(sid,`item ${k} bad a`)});if(s.sec!=null&&!(s.sec>=3&&s.sec<=12))E(sid,'sec 3-12');break}
   case 'clarify':{['en','miss','ask','reply','reply_ar','example','label'].forEach(f=>{if(!s[f])E(sid,'missing '+f)});if(!C.cast[s.who])E(sid,'who');const r=rx(sid,s.ask||'');if(r&&!r.test(norm(s.example||'')))E(sid,'example fails ask');if(r&&r.test(norm(s.en||''))&&/\?\s*$/.test(s.en||''))E(sid,'message already asks');if(!/\?\s*$/.test(s.example||''))E(sid,'example must be a question');break}
   case 'write':{['task','prompt','model','rubric','checks','min','max'].forEach(f=>{if(s[f]==null)E(sid,'missing '+f)});const n=words(s.model||'');if(n<s.min||n>s.max)E(sid,`model has ${n} words, outside ${s.min}-${s.max}`);(s.checks||[]).forEach(c=>{const r=rx(sid,c[0]);if(r&&!r.test(norm(s.model)))E(sid,'model fails check '+c[0])});break}
   default:E(sid,'unknown step type '+s.t);
  }
  if(['reply','guess','pick','dialog','build','type','match','pair','speak','read','listen','write','rush','clarify'].includes(s.t)&&!s.label&&s.t!=='reply'&&s.t!=='guess')E(sid,'missing label');
 });
 const n=(e.steps||[]).length;if(n<8||n>13)W(id,n+' steps');
 if(e.section==='adult'&&['B1','B2','C1'].includes(e.lvl)&&!(e.steps||[]).some(s=>s.t==='read'||s.t==='listen'))E(id,'B1+ episode needs a read or listen step');
}
// tests
const T=C.tests||{};
for(const lv of myTests){const t=T.levels[lv];const id='test '+lv;if(!LV.includes(lv))E(id,'bad level key');(t.items||[]).forEach((x,i)=>{const sid=id+'#'+i;if(!x.stem&&!x.passage&&!x.say)E(sid,'needs stem/passage/say');if(!x.why)E(sid,'missing why');if(x.kind==='type'){if(!x.answer||!Array.isArray(x.good)||!x.good.includes(norm(x.answer)))E(sid,'typed item needs answer and good (normalised, including the answer)');if(!x.ar)E(sid,'typed item needs ar (Arabic instruction)');return}if(!Array.isArray(x.opts)||x.opts.length<3)E(sid,'3-4 opts');if(!(x.a>=0&&x.a<(x.opts||[]).length))E(sid,'bad a');if(new Set(x.opts).size!==(x.opts||[]).length)E(sid,'duplicate opts')});if((t.items||[]).length<20)W(id,(t.items||[]).length+' items (want 20)');{const c={};(t.items||[]).slice(0,20).forEach(x=>{if(x.kind==='type')E(id,'the first 20 items set the skill mix and must be choice items');c[x.skill]=(c[x.skill]||0)+1});(t.items||[]).length>20&&Object.entries(c).forEach(([sk,n])=>{const have=(t.items||[]).filter(x=>x.skill===sk&&x.kind!=='type').length;if(have<Math.ceil(n*1.7))W(id,`pool for ${sk}: ${have} choice items, want ${Math.ceil(n*1.7)}+`)})}}
// length bias: the correct option must not stand out as the longest
{const txt=o=>typeof o==='string'?o:o&&(o.en||o.t||o.ar)||'';const L=o=>String(txt(o)).replace(/\[\[|\]\]/g,'').trim().length;
 let n=0,longest=0;
 const chk=(sid,opts,a)=>{if(!Array.isArray(opts)||opts.length<2||!(a>=0&&a<opts.length))return;if(opts.some(o=>!txt(o)))return;
  const ls=opts.map(L),others=ls.filter((_,i)=>i!==a),mo=Math.max(...others);n++;if(ls[a]>mo)longest++;
  if(ls[a]>=mo*1.2&&ls[a]-mo>=8)E(sid,`correct option is ${Math.round((ls[a]/mo-1)*100)}% longer than every distractor (${ls[a]} vs ${mo} chars): lengthen distractors or trim the answer`)};
 for(const id of mine){const e=C.eps[id];(e.steps||[]).forEach((s,i)=>{const sid=id+' step '+i+' ('+s.t+')';if(s.qs)s.qs.forEach((q,j)=>chk(sid+' q'+j,q.opts,q.a));else if(s.opts)chk(sid,s.opts,s.a)})}
 const has=f=>files.some(x=>path.basename(x)===f);
 {const lf=files.filter(x=>/^c-lib-/.test(path.basename(x)));if(lf.length){const AR=/[\u0600-\u06FF]/,seen=new Set();
  (C.lib||[]).forEach((x,i)=>{const sid='lib '+(x.id||'#'+i),st=x.step||{};
   if(!/^lib-(a1|a2|b1|b2|c1)-\d\d$/.test(x.id||''))E(sid,'id must look like lib-a2-01');if(seen.has(x.id))E(sid,'duplicate id');seen.add(x.id);if(C.eps[x.id])E(sid,'id clashes with an episode');
   if(!LV.includes(x.lvl)||!(x.id||'').startsWith('lib-'+String(x.lvl).toLowerCase()))E(sid,'lvl must match the id');
   if(!x.title||AR.test(x.title))E(sid,'title must be English');if(!AR.test(x.ar||''))E(sid,'ar (Arabic teaser) missing');if(!(x.mins>=1&&x.mins<=10))E(sid,'mins 1-10');
   if(st.key)E(sid,'library steps take no key');if(!st.ctx||!st.label)E(sid,'step needs ctx and label');
   if(st.t==='read'){if(!st.passage||!st.title)E(sid,'passage+title');const n=words(st.passage||''),r=RANGE[x.lvl];if(r&&(n<r[0]*.85||n>r[1]*1.25))W(sid,`passage ${n} words, target ${r[0]}-${r[1]}`);(st.gloss||[]).forEach(g=>{if(!Array.isArray(g)||g.length!==2||!new RegExp('\\b'+String(g[0]).replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'i').test(st.passage||''))E(sid,'gloss word not in passage: '+g[0])})}
   else if(st.t==='listen'){if(!Array.isArray(st.lines)||st.lines.length<4||st.lines.length>12)E(sid,'needs 4-12 lines');(st.lines||[]).forEach(l=>{if(!C.cast[l.who])E(sid,'unknown who '+l.who);if(!l.en)E(sid,'line missing en')})}
   else E(sid,'step must be read or listen');
   qsCheck(sid,st.qs);if((st.qs||[]).length<3)E(sid,'library texts need 3-4 questions');(st.qs||[]).forEach((q,j)=>{chk(sid+' q'+j,q.opts,q.a);if(!AR.test(q.why||''))E(sid,`q${j} why must be Arabic`)})});
  console.log(`checked ${(C.lib||[]).length} library texts`)}}
 if(has('c-tests-levels.js'))for(const lv of myTests)(T.levels[lv].items||[]).forEach((x,i)=>x.kind!=='type'&&chk('test '+lv+'#'+i,x.opts,x.a));
 if(has('c-tests.js')){((T.placement||{}).items||[]).forEach((x,i)=>chk('placement#'+i,x.opts,x.a));(T.sets||[]).forEach(st=>(st.items||[]).forEach((x,i)=>chk('set '+st.id+'#'+i,x.opts,x.a)))}
 if(has('c-placebank.js')){const AR=/[\u0600-\u06FF]/,SK=['grammar','vocab','reading','listening'],seen=new Set();(T.placementBank||[]).forEach((x,i)=>{const sid='bank#'+i+' ('+x.lvl+' '+x.skill+')';
  if(!LV.includes(x.lvl))E(sid,'bad lvl');if(!SK.includes(x.skill))E(sid,'bad skill');
  if(!Array.isArray(x.opts)||x.opts.length!==4||new Set(x.opts).size!==4)E(sid,'needs 4 different opts');if(!(Number.isInteger(x.a)&&x.a>=0&&x.a<4))E(sid,'bad a');
  if(!x.stem||AR.test(x.stem)||(x.opts||[]).some(o=>AR.test(o))||AR.test(x.say||'')||AR.test(x.passage||''))E(sid,'English fields must be English');
  if(!AR.test(x.why||''))E(sid,'why must be Arabic');if(x.skill==='reading'&&!x.passage)E(sid,'reading needs passage');if(x.skill==='listening'&&!x.say)E(sid,'listening needs say');
  const k=x.stem+'|'+(x.passage||'');if(seen.has(k))E(sid,'duplicate stem');seen.add(k);chk(sid,x.opts,x.a)})}
 if(n>=6&&longest/n>.4)E('length bias',`correct option is the longest in ${longest}/${n} questions (${Math.round(longest/n*100)}%); keep it at 40% or less`);
 else if(n)console.log(`length bias: correct is longest in ${longest}/${n} (${Math.round(longest/n*100)}%)`);}
console.log(`checked ${mine.length} episodes, ${newArt.length} new art, ${Object.keys(T.levels||{}).length} level tests`);
warn.forEach(w=>console.log('WARN '+w));err.forEach(e=>console.log('ERROR '+e));
console.log(err.length?`${err.length} errors`:'OK');process.exitCode=err.length?1:0;
