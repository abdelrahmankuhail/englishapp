/* The Dec 2026 journey fixes: step order inside episodes 1 to 5 (`at`), the warm-up only after a day, the letter note for a lowercase l
   typed for I, the extra-words line, the friendlier café chat, the spoken "I'm great", and the two placement questions.
   Run: node tools/order-tests.js */
const {chromium}=require('playwright');
const path=require('path');
const U='file://'+path.resolve(__dirname,'../index.html');
let pass=0,fail=0;const ok=(c,m)=>{c?pass++:fail++;console.log((c?'PASS ':'FAIL ')+m)};
(async()=>{const b=await chromium.launch();const errs=[];
const c=await b.newContext({viewport:{width:360,height:640}});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto(U);await p.waitForFunction(()=>window.__T);await p.click('#wNew');await p.waitForTimeout(250);
const K='english-platform-v1';
const shown=id=>p.evaluate(id=>{__T.jump(id,0);return __T.state().steps.map(s=>s[0])},id);
const at=(id,i)=>p.evaluate(([id,i])=>{__T.jump(id,i)},[id,i]).then(()=>p.waitForTimeout(150));
const sheet=()=>p.evaluate(()=>{const s=document.querySelector('#sheet');return s&&!s.hidden?s.innerText:''});

// 1 the sound step sits right before the speaking step in episodes 1 to 5, and no step changed its place in the data
for(const id of ['l1','l2','l3','l4','l5']){const t=await shown(id),k=t.indexOf('pair');
 ok(k>0&&t[k+1]==='speak'&&t[0]==='present'&&t[t.length-1]==='chat',id+': sound step right before speaking: '+t.join(' '))}
const idx0=await p.evaluate(()=>['l1','l2','l3','l4','l5'].map(id=>CONTENT.eps[id].steps.findIndex(s=>s.t==='pair')));
ok(idx0.join()==='6,8,6,5,5','the sound steps keep their positions in the data: '+idx0.join());
const frozen=await p.evaluate(()=>['l6','l7','a2e5','a2e6','b1e2','b1e3'].some(id=>CONTENT.eps[id].steps.some(s=>s.at!=null)));
ok(!frozen,'no frozen episode carries a display position');

// 2 episode 3: the six numbers are matched before they are put in order
let t=await shown('l3');ok(t.slice(4,7).join()==='match,match,build','l3: two number matches, then the ordering: '+t.join(' '));
await p.evaluate(()=>{const e=CONTENT.eps.l3;__T.jump('l3',e.steps.findIndex(s=>s.key==='m2'))});await p.waitForTimeout(200);
const rows=await p.locator('.match .tile[data-side="en"]').count(),fits=await p.evaluate(()=>{const r=[...document.querySelectorAll('.match .tile')].pop().getBoundingClientRect();return r.bottom<=document.documentElement.scrollHeight});
ok(rows===6&&fits,'l3: the new match shows six numbers on a small phone');

// 3 episode 5: colours, then the listening question; clothes before the green dress
t=await shown('l5');ok(t.slice(0,6).join()==='present,reply,match,guess,match,pick','l5 opens: '+t.slice(0,6).join(' '));
const l5=await p.evaluate(()=>{__T.jump('l5',CONTENT.eps.l5.steps.findIndex(s=>s.key==='m2'));return document.querySelector('#view').innerText});
ok(/blue/.test(l5)&&/green/.test(l5)&&/أحمر/.test(l5),'l5: the colours match shows the four colours');

// 4 a lowercase l typed for I: still wrong, and the learner is told which letter it was
const ti=await p.evaluate(()=>CONTENT.eps.l2.steps.findIndex(s=>s.t==='type'));
await at('l2',ti);await p.fill('#tin',"l'm fine, thanks");await p.click('#go');await p.waitForTimeout(250);
let sh=await sheet();ok(/حرف L/.test(sh)&&(await p.evaluate(()=>__T.cur().t))==='type','l for I: first try names the letter and does not pass');
await p.click('#shB');await p.waitForTimeout(200);await p.fill('#tin','lm fine thanks');await p.click('#go');await p.waitForTimeout(250);
sh=await sheet();ok(/I'm fine, thanks/.test(sh)&&/حرف L/.test(sh)&&/lm fine thanks/.test(sh),'l for I: second try shows the answer, what was typed, and the letter note');
await at('l2',ti);await p.fill('#tin',"I'm fine, thanks");await p.click('#go');await p.waitForTimeout(250);
sh=await sheet();ok(!/حرف L/.test(sh)&&/I'm fine, thanks/.test(sh),'a correct sentence passes with no letter note');
await at('l2',ti);await p.fill('#tin','hello omar');await p.click('#go');await p.waitForTimeout(250);
ok(!/حرف L/.test(await sheet()),'a wrong answer with a normal l (hello) gets no letter note');
const fz=await p.evaluate(()=>CONTENT.eps.l6.steps.findIndex(s=>s.t==='type'));
await at('l6',fz);await p.fill('#tin',"l'm busy");await p.click('#go');await p.waitForTimeout(250);
ok(!/حرف L/.test(await sheet()),'frozen episode: no letter note');

// 5 the warm-up needs the previous episode finished on an earlier day
const rc=async d=>p.evaluate(([K,d])=>{const P=JSON.parse(localStorage.getItem(K));P.done=P.done||{};P.done.l1={xp:10,acc:100};if(d)P.done.l1.d=d;localStorage.setItem(K,JSON.stringify(P))},[K,d]);
const today=await p.evaluate(()=>{const x=new Date();return `${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,'0')}-${String(x.getDate()).padStart(2,'0')}`});
const recapN=async()=>{await p.reload();await p.waitForFunction(()=>window.__T);return p.evaluate(()=>__T.recap('l2').length)};
await rc(today);ok(await recapN()===0,'previous episode finished today: no warm-up');
await rc('2026-01-01');ok(await recapN()===2,'previous episode finished on an earlier day: two warm-up steps');
await rc('');ok(await recapN()===2,'progress saved before this change (no date): the warm-up stays');
await p.evaluate(K=>{const P=JSON.parse(localStorage.getItem(K));delete P.done.l1;localStorage.setItem(K,JSON.stringify(P))},K);ok(await recapN()===0,'previous episode never finished: no warm-up');

// 6 extra words in an ordering step are announced, except where there are none and in the frozen episodes
const bl=async(id,key)=>{await p.evaluate(([id,key])=>__T.jump(id,CONTENT.eps[id].steps.findIndex(s=>s.t==='build'&&(!key||s.key===key))),[id,key]);await p.waitForTimeout(150);return p.locator('#view .hint').innerText()};
ok(/كلمات زائدة/.test(await bl('l1')),'l1 ordering step: says some words are extra');
ok(!/زائدة/.test(await bl('l3','b2')),'l3 number ordering (no extra words): no such line');
ok(!/زائدة/.test(await bl('l6')),'frozen episode: no such line');

// 7 chat: a polite refusal is nudged, not failed; a one-letter place is not a country
const chat=(id,stage,text,tries)=>p.evaluate(([id,stage,text,tries])=>{const bot=CONTENT.eps[id].steps.find(s=>s.t==='chat').bot,st=bot.stages.find(x=>x.id===stage);const r=__T.scripted(bot,st,text,tries||0,'A1');return{c:!!r.correct,a:!!r.advance,s:!!r.soft,h:r.hint_ar||''}},[id,stage,text,tries]);
let r=await chat('l3','food','No thanks');ok(!r.c&&!r.a&&r.s&&/طبيعي/.test(r.h),'café, "Anything to eat?" → "No thanks": a soft nudge');
r=await chat('l3','food','No, thanks.');ok(!r.c&&r.s,'café: "No, thanks." with punctuation gets the same nudge');
r=await chat('l3','more','no thanks',2);ok(!r.c&&r.s&&/Can I have a water/.test(r.h),'café: a third refusal still gets the nudge with the sentence to say');
r=await chat('l3','more','no thank you');ok(!r.c&&r.s,'café, "Anything else?" → "no thank you": a soft nudge');
r=await chat('l3','more','yes please give me a cake also');ok(!r.c&&!r.s&&/Give me/.test(r.h),'café: "give me" still gets its own hint');
r=await chat('l3','food','No thanks, can I have a cake, please?');ok(r.c,'café: a refusal followed by an order is accepted');
r=await chat('l3','food','Can I have a sandwich, please?');ok(r.c,'café: an order is accepted as before');
r=await chat('l1','country',"I'm from G");ok(!r.c,'"I\'m from G" is not a country');
r=await chat('l1','country',"I'm from Gaza");ok(r.c,'"I\'m from Gaza" is accepted');
r=await chat('l1','country',"I'm from UK");ok(r.c,'"I\'m from UK" is accepted');
r=await chat('l2','from',"I am from Palestine");ok(r.c,'episode 2 country stage still accepts a full sentence');

// 8 speaking, episode 2: what the microphone writes for "I'm great" passes; the typed chat stays strict
const need=txt=>p.evaluate(txt=>{const s=CONTENT.eps.l2.steps.find(x=>x.t==='speak');return s.need.every(([re])=>new RegExp(re,'i').test(__T.norm(txt)))},txt);
ok(await need("I'm a great thanks and you"),'heard "I\'m a great thanks and you": passes');
ok(await need('immigrate thanks and you'),'heard "immigrate thanks and you": passes');
ok(await need("I'm great, thanks. And you?"),'the model sentence passes');
ok(!(await need('fine')),'"fine" alone does not pass');
r=await chat('l2','feel',"I'm a great");ok(!r.c,'typed chat: "I\'m a great" is still not accepted');

// 9 placement: the trap option is gone, the floor item is a B1 item
const pl=await p.evaluate(()=>{const all=[...CONTENT.tests.placement.items,...CONTENT.tests.placementBank];const bus=all.find(x=>/bus leave/.test(x.stem)),fl=all.find(x=>/second floor/.test(x.stem));
 return{bus:bus.opts.join(),ba:bus.opts[bus.a],fl:fl.lvl,n:['A1','A2','B1','B2','C1'].map(l=>all.filter(x=>x.lvl===l).length).join()}});
ok(!/9:00/.test(pl.bus)&&pl.ba==='9:15','bus question: no 9:00 option, answer 9:15 ('+pl.bus+')');
ok(pl.fl==='B1','floor question is a B1 item; pool sizes '+pl.n);

ok(errs.length===0,'no page errors'+(errs.length?': '+errs.join(' | '):''));
console.log(`${pass} passed, ${fail} failed`);await b.close();process.exit(fail?1:0);
})();
