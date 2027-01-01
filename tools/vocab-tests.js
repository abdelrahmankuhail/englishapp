/* The vocabulary section: the bar, the topics list, the card deck, the round of questions, scoring, the link to spaced review,
   and the tests page that moved under «تقدّمي».
   Run: node tools/vocab-tests.js */
const {chromium}=require('playwright');
const path=require('path');
const U='file://'+path.resolve(__dirname,'../index.html');
const K='english-platform-v1';
let pass=0,fail=0;const ok=(c,m)=>{c?pass++:fail++;console.log((c?'PASS ':'FAIL ')+m)};
(async()=>{const b=await chromium.launch();const errs=[];
const mk=async(w=360,h=640)=>{const c=await b.newContext({viewport:{width:w,height:h}});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
 await p.route(/script\.google\.com|clarity\.ms/,r=>r.abort());return p};
const boot=async(p,hash='')=>{await p.goto(U+hash);await p.waitForFunction(()=>window.__T);await p.waitForTimeout(250)};
const go=async(p,hash)=>{await p.goto(U+hash);await p.reload();await p.waitForFunction(()=>window.__T);await p.waitForTimeout(300)};
const sheet=p=>p.evaluate(()=>{const s=document.querySelector('#sheet');return s&&!s.hidden?s.innerText:''});
const cur=p=>p.evaluate(()=>{const c=__T.cur();return c&&c.w?{vm:c.vm,en:c.w.en,ar:c.w.ar,i:c._wi,key:c.key,rv:c._rv||''}:null});
const pick=async(p,text)=>{const n=await p.evaluate(w=>[...document.querySelectorAll('.opt')].findIndex(b=>!b.disabled&&b.textContent.trim()===w),text);await p.click(`.opt[data-o="${n}"]`);await p.click('#go');await p.waitForTimeout(200)};
const wrongOpt=(p,right)=>p.evaluate(w=>[...document.querySelectorAll('.opt')].find(b=>!b.disabled&&b.textContent.trim()!==w).textContent.trim(),right);
const next=async p=>{await p.click('#shB');await p.waitForTimeout(180)};
/* answers the current question correctly */
const right=async p=>{const s=await cur(p);if(s.vm==='spell'){await p.fill('#tin',s.en);await p.click('#go');await p.waitForTimeout(200)}else await pick(p,s.vm==='hear'?s.en:s.ar);await next(p);return s};
/* answers it wrong twice, so the word is shown and queued again */
const wrong=async p=>{const s=await cur(p);
 if(s.vm==='spell'){await p.fill('#tin','zzz');await p.click('#go');await p.waitForTimeout(200);await next(p);await p.fill('#tin','zzzz');await p.click('#go');await p.waitForTimeout(200)}
 else{const r=s.vm==='hear'?s.en:s.ar;await pick(p,await wrongOpt(p,r));await next(p);await pick(p,await wrongOpt(p,r))}
 await next(p);return s};

let p=await mk();await boot(p);await p.click('#wNew');await p.waitForTimeout(250);
const T=await p.evaluate(()=>CONTENT.vocab.topics.map(t=>({id:t.id,lvl:t.lvl,ar:t.ar,n:t.words.length})));

// 1 the bar
await go(p,'#vocab');
let tabs=await p.evaluate(()=>[...document.querySelectorAll('#nav [data-tab]')].map(x=>x.dataset.tab).join());
ok(tabs==='story,grammar,vocab,kids,review,me','the bar: '+tabs);
ok(await p.evaluate(()=>document.querySelector('#nav [aria-current=page]').dataset.tab)==='vocab','«الكلمات» is lit on its own tab');
ok(await p.evaluate(()=>{const i=document.querySelector('#nav [data-tab=vocab] img');return i.complete&&i.naturalWidth>0}),'the tab icon loads');
ok(await p.evaluate(()=>{const n=document.querySelector('#nav');return n.scrollWidth<=n.clientWidth+1&&[...n.querySelectorAll('button')].every(b=>b.scrollWidth<=b.clientWidth+1)}),'six tabs fit the bar at 360px without clipping');

// 2 the topics list
let v=await p.evaluate(()=>({cards:document.querySelectorAll('[data-v]').length,lv:[...document.querySelectorAll('[data-vl]')].map(x=>x.dataset.vl+':'+x.getAttribute('aria-selected')).join(),txt:document.querySelector('#view').innerText}));
ok(v.cards===12&&v.lv==='A1:true,A2:false','A1 opens first with 12 topics: '+v.cards+' '+v.lv);
ok(/220 كلمة/.test(v.txt)&&/0 من 220/.test(v.txt),'the header counts the bank and what is known');
await p.click('[data-vl="A2"]');await p.waitForTimeout(200);
ok(await p.locator('[data-v]').count()===10&&await p.locator('[data-v="v-a2-01"]').isVisible(),'A2 shows its 10 topics, open without a gate');
await p.click('[data-vl="A1"]');await p.waitForTimeout(150);

// 3 the card deck
await p.click('[data-v="v-a1-05"]');await p.waitForTimeout(300);
let d=await p.evaluate(()=>({view:__T.state().view,w:document.querySelector('.vword .en').textContent,m:document.querySelector('.vmean').textContent,b:(document.querySelector('.vex b')||{}).textContent,pic:!!document.querySelector('.vcard .vpic svg,.vcard .vpic img'),go:document.querySelector('#go').textContent.trim(),dots:document.querySelectorAll('.vdots i').length,prev:!!document.querySelector('#vPrev')}));
ok(d.view==='voc'&&d.w==='water'&&d.m==='ماء'&&d.b==='water'&&d.pic&&d.dots===10&&!d.prev&&d.go==='الكلمة التالية','first card: word, meaning, picture, the word bold in its sentence');
await p.click('#go');await p.waitForTimeout(150);
ok(await p.evaluate(()=>document.querySelector('.vword .en').textContent)==='tea'&&await p.locator('#vPrev').isVisible(),'next card, and a way back');
await p.click('#vPrev');await p.waitForTimeout(150);
ok(await p.evaluate(()=>document.querySelector('.vword .en').textContent)==='water','previous card');
for(let i=0;i<9;i++){await p.click('#go');await p.waitForTimeout(60)}
d=await p.evaluate(()=>({w:document.querySelector('.vword .en').textContent,go:document.querySelector('#go').textContent.trim(),skip:!!document.querySelector('#vSkip'),note:(document.querySelector('.vdeck .note')||{}).textContent||''}));
ok(d.w==='cake'&&/ابدأ التمرين: 10/.test(d.go)&&!d.skip&&/10 أسئلة/.test(d.note),'last card offers the round: '+d.go);
await p.evaluate(()=>__T.voc.open('v-a1-04'));await p.waitForTimeout(250);
ok(await p.evaluate(()=>{const s=document.querySelector('.vcard .vsw');return !!s&&getComputedStyle(s).backgroundColor==='rgb(229, 57, 53)'}),'a colour word shows its colour');
await p.click('#vBack');await p.waitForTimeout(200);
ok(await p.evaluate(()=>__T.state().view==='tab'&&location.hash==='#vocab'),'back from a deck to the topics');

// 4 the round: every word once, meaning first, then by ear, then typed
await p.evaluate(()=>__T.voc.open('v-a1-05'));await p.waitForTimeout(200);await p.click('#vSkip');await p.waitForTimeout(300);
let st=await p.evaluate(()=>({s:__T.state(),idx:[...new Set(__T.state().steps.map((x,i)=>i))].length}));
ok(st.s.view==='lesson'&&st.s.lid==='v-a1-05'&&st.s.vm.join()==='mean,mean,mean,mean,hear,hear,hear,spell,spell,spell','the skip link starts the round: '+st.s.vm.join(' '));
const seenW=[];
// 4a a meaning question answered right
let s=await cur(p);
ok(await p.locator('.opt').count()===4&&await p.evaluate(()=>document.querySelector('.vword .en').textContent)===s.en,'meaning question: the word and four meanings');
ok(await p.evaluate(a=>[...document.querySelectorAll('.opt')].filter(b=>b.textContent.trim()===a).length,s.ar)===1,'the right meaning is among the options once');
await pick(p,s.ar);let sh=await sheet(p);ok(sh.includes(s.en)&&sh.includes(s.ar),'right answer shows the word with its sentence');await next(p);seenW.push(s.i);
// 4b a meaning question missed twice
const missed=await cur(p);let r=missed.ar;
await pick(p,await wrongOpt(p,r));sh=await sheet(p);ok(/تذكّرها في جملتها/.test(sh)&&!sh.includes(r),'first miss: a hint with the sentence, not the answer');await next(p);
await pick(p,await wrongOpt(p,r));sh=await sheet(p);ok(sh.includes(r)&&/ستعود إليك بعد قليل/.test(sh),'second miss: the meaning is shown and the word is queued again');await next(p);seenW.push(missed.i);
ok((await p.evaluate(()=>__T.state().steps.length))===11,'the missed word was added to the end of the round');
seenW.push((await right(p)).i,(await right(p)).i);
// 4c a listening question: the word is not printed; without sound the meaning can be shown and the question keeps its credit
s=await cur(p);
ok(s.vm==='hear'&&await p.evaluate(w=>!document.querySelector('.vask').innerText.includes(w),s.en)&&await p.locator('#vhid').isHidden(),'listening question hides the word and its meaning');
await p.click('#vNoS');ok(await p.locator('#vhid').isVisible()&&await p.locator('#vNoS').isHidden(),'«لا أسمع الصوت» shows the meaning');
await pick(p,s.en);ok((await p.evaluate(k=>__T.state().first[k],s.key))===true,'answered without sound: still counted as right first time');await next(p);seenW.push(s.i);
seenW.push((await right(p)).i,(await right(p)).i);
// 4d typing
s=await cur(p);ok(s.vm==='spell'&&await p.locator('#tin').isVisible()&&await p.evaluate(w=>!document.querySelector('#view').innerText.toLowerCase().includes(w),s.en),'typing question shows the meaning only');
ok(await p.locator('#go').isDisabled(),'the check button waits for text');
await p.fill('#tin','ماء');await p.click('#go');await p.waitForTimeout(150);sh=await sheet(p);ok(/بالإنجليزية/.test(sh)&&(await p.evaluate(k=>__T.state().first[k],s.key))===undefined,'Arabic typed: asked for English, no penalty');await next(p);
await p.fill('#tin',s.en.slice(0,-1)+(s.en.slice(-1)==='x'?'z':'x'));await p.click('#go');await p.waitForTimeout(150);sh=await sheet(p);
ok(/قريب جداً/.test(sh)&&sh.includes('تبدأ بحرف')&&!sh.toLowerCase().includes(s.en),'one letter off: told it is close, given the first letter, not the word');await next(p);
await p.fill('#tin','  '+s.en.toUpperCase()+'. ');await p.click('#go');await p.waitForTimeout(150);sh=await sheet(p);
ok(sh.includes(s.en)&&(await p.evaluate(k=>__T.state().first[k],s.key))===false,'second try right (capitals, spaces, full stop accepted), not counted as first time');await next(p);seenW.push(s.i);
seenW.push((await right(p)).i,(await right(p)).i);
ok(new Set(seenW).size===10,'the round asked each of the 10 words once');
// the queued word comes back once more
s=await cur(p);ok(s.i===missed.i,'the missed word comes back at the end');await right(p);await p.waitForTimeout(500);
// 5 result
let res=await p.evaluate(K=>({view:__T.state().view,txt:document.querySelector('#view').innerText,go:document.querySelector('#go').textContent.trim(),P:JSON.parse(localStorage.getItem(K))}),K);
ok(res.view==='done'&&/8 من 10/.test(res.txt)&&res.P.voc['v-a1-05']===8,'result 8 of 10, saved');
ok(/كلمتان ستعودان إليك غداً/.test(res.txt)&&res.txt.includes(missed.en),'the two missed words are listed');
const items=Object.entries(res.P.items).filter(([k])=>k.startsWith('v-a1-05:'));
const tomorrow=await p.evaluate(()=>{const d=new Date();d.setDate(d.getDate()+1);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`});
ok(items.length===2&&items.every(([k,it])=>it.due===tomorrow)&&items.some(([k])=>k==='v-a1-05:'+missed.i),'only the two missed words joined spaced review, due tomorrow');
ok(/الموضوع التالي: البيت/.test(res.go),'8 of 10 passes: the button offers the next topic');
await p.click('#go');await p.waitForTimeout(300);
ok(await p.evaluate(()=>__T.state().view==='voc'&&document.querySelector('.vword .en').textContent==='house'),'it opens the next topic\'s cards');
await go(p,'#vocab');
v=await p.evaluate(()=>({st:document.querySelector('[data-v="v-a1-05"] .est').textContent,ok:document.querySelector('[data-v="v-a1-05"]').classList.contains('ok'),tab:document.querySelector('[data-vl="A1"] small').textContent,txt:document.querySelector('.season .sub').textContent}));
ok(/عرفت 8 من 10/.test(v.st)&&v.ok&&v.tab==='1/12'&&/8 من 220/.test(v.txt),'after a reload the topic shows its score and a tick');

// 6 a weak round does not pass, and a better one never lowers the best score
await p.evaluate(()=>__T.voc.start('v-a1-05'));await p.waitForTimeout(250);
for(let i=0;i<3;i++)await wrong(p);for(let i=0;i<10;i++)await right(p);await p.waitForTimeout(500);
res=await p.evaluate(K=>({cards:!!document.querySelector('#vCards'),txt:document.querySelector('#view').innerText,go:document.querySelector('#go').textContent.trim(),voc:JSON.parse(localStorage.getItem(K)).voc}),K);
ok(/7 من 10/.test(res.txt)&&res.go==='راجع البطاقات'&&!res.cards&&res.voc['v-a1-05']===8,'7 of 10: sent back to the cards, best score stays 8');
await p.click('#vAgain');await p.waitForTimeout(250);
ok(await p.evaluate(()=>__T.state().view==='lesson'&&__T.state().i===0&&__T.state().steps.length===10),'«أعد التمرين» starts a fresh round');
// leaving midway goes back to the topics
await p.click('#quit');await p.waitForTimeout(200);if(await p.locator('#qLeave').isVisible()){await p.click('#qLeave');await p.waitForTimeout(250)}
ok(await p.evaluate(()=>__T.state().view==='tab'&&location.hash==='#vocab'),'leaving a round returns to the topics');

// 7 accepted spellings
const sp=await p.evaluate(()=>{const W={};CONTENT.vocab.topics.forEach(t=>t.words.forEach(w=>W[w.en]=w));const o=__T.voc.ok;return[
 o(W.grey,'gray'),o(W.grey,'Grey'),o(W.practise,'practice'),o(W.apple,'an apple'),o(W.eat,'to eat'),o(W['thank you'],'thanks'),o(W['thank you'],'thank  you'),o(W['bus stop'],'Bus stop'),o(W['try on'],'try on'),
 !o(W.apple,'aple'),!o(W.eat,'ate'),!o(W['bus stop'],'bus'),!o(W.grey,''),__T.voc.near('aple','apple'),__T.voc.near('recieve','receive'),!__T.voc.near('dog','apple')].map(Boolean)});
ok(sp.every(Boolean),'other spellings, articles and capitals are accepted; wrong words are not: '+sp.map(x=>x?1:0).join(''));

// 8 spaced review brings a missed word back as a typing question
await p.evaluate(([K,i])=>{const P=JSON.parse(localStorage.getItem(K));for(const k in P.items)if(k!=='v-a1-05:'+i)delete P.items[k];const d=new Date();const t=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;P.items['v-a1-05:'+i].due=t;P.items['v-a1-05:'+i].box=1;localStorage.setItem(K,JSON.stringify(P))},[K,missed.i]);
await go(p,'#review');
ok(/كلمات: الأكل والشرب/.test(await p.evaluate(()=>document.querySelector('#view').innerText)),'the review tab names the topic of the due word');
await p.click('#go');await p.waitForTimeout(300);
s=await cur(p);ok(s&&s.rv==='vocab'&&s.vm==='spell'&&s.en===missed.en&&/مراجعة كلمة/.test(await p.evaluate(()=>document.querySelector('#view').innerText)),'in review the word is asked by typing');
await p.fill('#tin',s.en);await p.click('#go');await p.waitForTimeout(200);await next(p);await p.waitForTimeout(500);
let it=await p.evaluate(([K,i])=>JSON.parse(localStorage.getItem(K)).items['v-a1-05:'+i],[K,missed.i]);
ok(it.box===2&&it.due>tomorrow,'answered right in review: the word moves to a later day (box '+it.box+', due '+it.due+')');
// the third review is by ear, with other words of the topic as options
await p.evaluate(([K,i])=>{const P=JSON.parse(localStorage.getItem(K));const d=new Date();P.items['v-a1-05:'+i].due=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;localStorage.setItem(K,JSON.stringify(P))},[K,missed.i]);
await go(p,'#review');await p.click('#go');await p.waitForTimeout(300);s=await cur(p);
ok(s.vm==='hear'&&await p.locator('.opt').count()===4,'the next review of the same word is by ear');
await pick(p,await wrongOpt(p,s.en));await next(p);await pick(p,await wrongOpt(p,s.en));await next(p);await p.waitForTimeout(500);
it=await p.evaluate(([K,i])=>JSON.parse(localStorage.getItem(K)).items['v-a1-05:'+i],[K,missed.i]);
ok(it.due===tomorrow&&it.box<=1,'missed in review: back tomorrow');

// 9 saved progress is checked when it loads
await p.evaluate(K=>{const P=JSON.parse(localStorage.getItem(K));P.voc={'v-a1-02':7,'v-a1-03':99,'bogus':3,'v-a2-01':-1,'v-a1-04':'5'};localStorage.setItem(K,JSON.stringify(P))},K);
await go(p,'#vocab');
ok(JSON.stringify(await p.evaluate(()=>__T.prog().voc))==='{"v-a1-02":7}','bad saved scores are dropped, good ones kept');

// 10 the tests page moved under «تقدّمي»
await go(p,'#me');
ok(await p.locator('#meTests').isVisible(),'«تقدّمي» has the tests card');
await p.click('#meTests');await p.waitForTimeout(300);
let tp=await p.evaluate(()=>({hash:location.hash,cur:document.querySelector('#nav [aria-current=page]').dataset.tab,q:document.querySelectorAll('[data-q]').length,back:!!document.querySelector('#tBack')}));
ok(tp.hash==='#tests'&&tp.cur==='me'&&tp.q>=6&&tp.back,'the card opens the tests page, with «تقدّمي» lit in the bar');
await p.click('#tBack');await p.waitForTimeout(250);
ok(await p.evaluate(()=>location.hash==='#me'&&!!document.querySelector('#meTests')),'the back link returns to «تقدّمي»');
await go(p,'#tests');
ok(await p.evaluate(()=>__T.state().view==='tab'&&!!document.querySelector('#tBack')),'an old link to #tests still opens the tests page');

// 11 the kids-only bar is unchanged and has no tests card
let k=await mk();await boot(k);await k.click('#wKids');await k.waitForTimeout(300);
tabs=await k.evaluate(()=>[...document.querySelectorAll('#nav [data-tab]')].map(x=>x.dataset.tab).join());
await go(k,'#me');
ok(tabs==='kids,review,me'&&!(await k.locator('#meTests').count()),'a kids-only learner keeps the short bar, with no tests card: '+tabs);
await k.close();

// 12 a placed learner lands on the level they were placed in
await p.evaluate(K=>{const P=JSON.parse(localStorage.getItem(K));P.level='A2';localStorage.setItem(K,JSON.stringify(P))},K);
await go(p,'#vocab');
ok(await p.evaluate(()=>document.querySelector('[data-vl][aria-selected=true]').dataset.vl)==='A2','a learner placed at A2 opens on the A2 topics');

// 13 the smallest phone: the longest words and phrases fit
const s3=await mk(320,568);await boot(s3);await s3.click('#wNew');await s3.waitForTimeout(200);
let fits=true,worst='';
for(const [id,i] of [['v-a2-05',7],['v-a2-04',4],['v-a2-03',8],['v-a2-09',8],['v-a1-01',3],['v-a2-08',8]]){
 await s3.evaluate(([id])=>__T.voc.open(id),[id]);for(let n=0;n<i;n++){await s3.click('#go');await s3.waitForTimeout(40)}
 const o=await s3.evaluate(()=>({over:document.documentElement.scrollWidth>innerWidth+1||[...document.querySelectorAll('.vcard *')].some(e=>e.getBoundingClientRect().right>innerWidth+1||e.getBoundingClientRect().left<-1),w:document.querySelector('.vword .en').textContent}));
 if(o.over){fits=false;worst+=o.w+' '}}
ok(fits,'cards fit a 320px phone'+(worst?': overflow at '+worst:''));
await s3.close();

// 14 no sound at all: listening questions become meaning questions (a headless browser always has a voice, so the plan itself is checked)
const plans=await p.evaluate(()=>[__T.voc.plan(10,true),__T.voc.plan(10,false),__T.voc.plan(6,true),__T.voc.plan(6,false)]);
ok(plans[0]==='mean,mean,mean,mean,hear,hear,hear,spell,spell,spell'&&plans[1]==='mean,mean,mean,mean,mean,mean,spell,spell,spell,spell'&&!/hear/.test(plans[3])&&plans[2].split(',').length===6,'without any voice the round has no listening questions: '+plans[1]);

ok(!errs.length,'no page errors'+(errs.length?': '+errs.join(' | '):''));
console.log(`\n${pass} passed, ${fail} failed`);await b.close();process.exit(fail?1:0)})();
