/* Entry test for a locked season: tapping a locked level offers ten questions of that level; a pass opens it, a fail changes nothing. Also: no warm-up from an episode the learner never finished. Run: node tools/gate-tests.js */
const {chromium}=require('playwright');
const path=require('path');
const U='file://'+path.resolve(__dirname,'../index.html');
let pass=0,fail=0;const ok=(c,m)=>{c?pass++:fail++;console.log((c?'PASS ':'FAIL ')+m)};
(async()=>{const b=await chromium.launch();const errs=[];
const c=await b.newContext({viewport:{width:390,height:844}});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
const load=async()=>{await p.goto('about:blank');await p.goto(U+'#story');await p.waitForFunction(()=>window.__T);await p.waitForTimeout(250)};
const S=()=>p.evaluate(()=>({view:__T.state().view,quiz:__T.state().quiz,P:JSON.parse(localStorage.getItem('english-platform-v1')||'null'),
 sel:(document.querySelector('.seasons [aria-selected=true]')||{dataset:{}}).dataset.s,locked:[...document.querySelectorAll('.seasons .locked')].map(x=>x.dataset.s).join(),
 txt:document.querySelector('#view').innerText,go:document.querySelector('#go').innerText,dlg:document.querySelector('#qd').open}));
/* answers the whole test with `right` correct answers, the wrong ones first */
const run=async right=>{let n=0;for(;;){const s=await S();if(s.view!=='quiz')break;const total=s.quiz.lv.length,a=s.quiz.a,good=n>=total-right;
  const o=good?a:[0,1,2,3].find(x=>x!==a);await p.click(`.opt[data-o="${o}"]`);await p.click('#go');await p.waitForTimeout(60);n++}return n};

// a learner who started from zero: A1 open, the rest locked
await p.goto(U);await p.waitForFunction(()=>window.__T);await p.click('#wNew');await p.waitForTimeout(250);await load();
let s=await S();ok(s.sel==='A1'&&s.locked==='A2,B1,B2,C1','starting point: A1 selected, four seasons locked: '+s.locked);
const xp0=(s.P||{}).xp||0;
// 1 the dialog offers the test and can be put off
await p.click('.seasons [data-s=B1]');await p.waitForTimeout(200);s=await S();
ok(s.dlg&&/اختبار الدخول/.test(await p.locator('#qdm').innerText())&&(await p.locator('#qLeave').innerText())==='ابدأ الاختبار','locked level: dialog offers the entry test');
ok(!/افتحه الآن/.test(await p.locator('#qd').innerText()),'no way to open the level without a test');
await p.click('#qStay');await p.waitForTimeout(200);s=await S();ok(!s.dlg&&s.view==='tab'&&s.locked==='A2,B1,B2,C1','"later" closes the dialog and opens nothing');
// 2 the test is ten questions of that level
await p.click('.seasons [data-s=B1]');await p.click('#qLeave');await p.waitForTimeout(300);s=await S();
ok(s.view==='quiz'&&s.quiz.id==='gate-B1'&&s.quiz.lv.length===10&&s.quiz.lv.every(x=>x==='B1'),'entry test: ten questions, all of level B1');
ok(['vocab','grammar','listening','reading'].every(k=>s.quiz.sk.includes(k)),'entry test covers the four skills');
ok(/7/.test(s.txt)&&/B1/.test(s.txt),'first question states the pass mark');
// 3 leaving midway opens nothing and returns to the story
await p.click(`.opt[data-o="${s.quiz.a}"]`);await p.click('#go');await p.click('#quit');await p.click('#qLeave');await p.waitForTimeout(300);s=await S();
ok(s.view==='tab'&&s.sel==='A1'&&s.locked==='A2,B1,B2,C1'&&!p.url().endsWith('#tests'),'leaving midway: back on the story, nothing opened');
// 4 six of ten: fail, stays where they were
await p.click('.seasons [data-s=B1]');await p.click('#qLeave');await p.waitForTimeout(300);await run(6);await p.waitForTimeout(300);s=await S();
ok(s.view==='qdone'&&/لم يُفتح بعد/.test(s.txt)&&/6 من 10/.test(s.txt),'6 of 10: result says not opened');
ok(!s.P.open.B1&&!s.P.open.A2&&s.P.season!=='B1'&&s.P.xp===xp0,'6 of 10: nothing opened, season kept, no points');
ok(!/الصحيح/.test(s.txt),'6 of 10: no answer key shown');
await p.click('#go');await p.waitForTimeout(300);s=await S();ok(s.view==='tab'&&s.sel==='A1'&&s.locked==='A2,B1,B2,C1','after a fail: back on A1, levels still locked');
// 5 retake from the result screen, seven of ten: pass
await p.click('.seasons [data-s=B1]');await p.click('#qLeave');await p.waitForTimeout(300);await run(0);await p.waitForTimeout(300);
await p.click('#gAgain');await p.waitForTimeout(300);s=await S();ok(s.view==='quiz'&&s.quiz.id==='gate-B1','retake link starts a new entry test');
await run(7);await p.waitForTimeout(300);s=await S();
ok(s.view==='qdone'&&/فُتح لك/.test(s.txt)&&/7 من 10/.test(s.txt),'7 of 10: result says opened');
ok(s.P.open.B1&&s.P.open.A2&&!s.P.open.B2&&s.P.season==='B1'&&s.P.xp===xp0+35,'7 of 10: B1 and A2 opened, B2 not, season moved, 35 points');
ok(!s.P.passed.A2&&!s.P.passed.B1&&!('gate-B1' in s.P.tests),'a pass does not count as an end-of-season pass');
await p.click('#go');await p.waitForTimeout(300);s=await S();ok(s.view==='tab'&&s.sel==='B1'&&s.locked==='B2,C1','after a pass: B1 selected, only B2 and C1 locked');
// 6 it survives a reload, and an open level no longer asks for a test
await load();s=await S();ok(s.sel==='B1'&&s.locked==='B2,C1','after a reload: still on B1');
await p.click('.seasons [data-s=A2]');await p.waitForTimeout(200);s=await S();ok(!s.dlg&&s.sel==='A2','an open level switches at once, no dialog');
// 7 the first episode of a season reached by a test opens without the warm-up from an episode the learner never studied
const openEp=async id=>{await load();await p.click(`.seasons [data-s=${id.slice(0,2).toUpperCase()}]`).catch(()=>{});await p.waitForTimeout(150);await p.click(`[data-l="${id}"]`);await p.waitForTimeout(300);
 return p.evaluate(()=>{const c=__T.cur();return{t:c.t,recap:!!c.recap,txt:document.querySelector('#view').innerText}})};
let e1=await openEp('b1e1');
ok(!e1.recap&&!/استرجاع سريع/.test(e1.txt),'B1 reached by a test: episode 1 starts with its own first step, no warm-up ('+e1.t+')');
// once the previous episode is finished, the warm-up comes back
await p.evaluate(()=>{const P=JSON.parse(localStorage.getItem('english-platform-v1'));const last=Object.values(CONTENT.eps).filter(e=>(e.section||'adult')==='adult'&&e.lvl==='A2').sort((a,b)=>a.n-b.n).pop();P.done[last.id]={xp:10,acc:100};localStorage.setItem('english-platform-v1',JSON.stringify(P))});
e1=await openEp('b1e1');
ok(e1.recap&&/استرجاع سريع/.test(e1.txt),'previous episode finished: the warm-up opens the episode');
ok(errs.length===0,'no page errors'+(errs.length?': '+errs.join(' | '):''));
console.log(`${pass} passed, ${fail} failed`);await b.close();process.exit(fail?1:0);
})();
