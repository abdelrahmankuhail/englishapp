/* Home and first-visit flow: welcome screen, the three starting choices, audience-aware nav, old saves, deep links, reset. Run: node tools/home-tests.js */
const {chromium}=require('playwright');
const path=require('path');
const U='file://'+path.resolve(__dirname,'../index.html'),K='english-platform-v1';
let pass=0,fail=0;const ok=(c,m)=>{c?pass++:fail++;console.log((c?'PASS ':'FAIL ')+m)};
(async()=>{const b=await chromium.launch();const errs=[];
const mk=async(w=390,h=844)=>{const c=await b.newContext({viewport:{width:w,height:h}});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));return p};
const S=p=>p.evaluate(()=>({view:__T.state().view,nav:[...document.querySelectorAll('#nav button')].map(b=>b.dataset.tab),navHidden:document.querySelector('#nav').hidden,cur:(document.querySelector('#nav [aria-current]')||{dataset:{}}).dataset.tab,P:JSON.parse(localStorage.getItem('english-platform-v1')||'null'),hash:location.hash,h1:[...document.querySelectorAll('#view h1')].map(e=>e.innerText)}));
const load=async(p,u=U)=>{await p.goto(u);await p.waitForFunction(()=>window.__T);await p.waitForTimeout(250)};
// 1 new visitor sees welcome, no nav, no saved state yet
let p=await mk();await load(p);let s=await S(p);
ok(s.view==='welcome'&&s.navHidden,'new visitor: welcome screen, nav hidden');
ok(s.P===null,'welcome alone saves nothing');
ok(s.h1.length===1,'welcome has one h1: '+s.h1[0]);
ok(await p.locator('#wNew').isVisible()&&await p.locator('#wPl').isVisible()&&await p.locator('#wKids').isVisible(),'three choices visible');
// reload without choosing -> welcome again
await p.reload();await p.waitForFunction(()=>window.__T);s=await S(p);ok(s.view==='welcome','reload without choosing: welcome again');
// 2 start from zero -> lesson l1
await p.click('#wNew');await p.waitForTimeout(300);s=await S(p);
ok(s.view==='lesson'&&s.P&&s.P.wel===true,'start from zero: episode opens, choice remembered');
const lid=await p.evaluate(()=>__T.state().steps.length);ok(lid>0,'lesson has steps: '+lid);
await p.click('#quit');await p.click('#qLeave');await p.waitForTimeout(300);s=await S(p);
ok(s.view==='tab'&&s.cur==='story'&&s.nav.join()==='story,grammar,vocab,kids,review,me','leaving the lesson lands on home with 6 tabs: '+s.nav.join());
ok(await p.locator('#toPl').isVisible(),'home still offers placement to a new learner');
ok(!(await p.locator('.gmini').count()),'no daily goal row before any activity');
ok(!(await p.locator('.quick').count()),'quick cards are gone');
await p.reload();await p.waitForFunction(()=>window.__T);s=await S(p);ok(s.view==='tab','next visit: no welcome');
// 3 placement path
p=await mk();await load(p);await p.click('#wPl');await p.waitForTimeout(300);s=await S(p);
ok(s.view==='quiz'&&s.P.wel===true,'knows some English: placement opens');
const q=await p.evaluate(()=>__T.state().steps.length);ok(q===30,'placement drew 30 questions: '+q);
// answer everything with first option until done
for(let i=0;i<40;i++){const v=await p.evaluate(()=>__T.state().view);if(v!=='quiz')break;await p.locator('.opt').first().click();await p.click('#go');await p.waitForTimeout(60)}
s=await S(p);ok(s.view==='qdone'&&s.P.level,'placement finishes with a level: '+(s.P&&s.P.level));
// the result button opens the first episode of the level; the list stays one tap away
ok(await p.locator('#toList').isVisible()&&/الحلقة/.test(await p.locator('#go').innerText()),'placement result: the button names an episode, with a link to the list');
{const lv=s.P.level==='pre'?'A1':s.P.level,want=await p.evaluate(l=>Object.values(CONTENT.eps).filter(e=>(e.section||'adult')==='adult'&&e.lvl===l).sort((a,b)=>a.n-b.n)[0].id,lv);
await p.click('#go');await p.waitForTimeout(300);const now=await p.evaluate(()=>({v:__T.state().view,lid:__T.state().lid,t:(__T.cur()||{}).t}));
ok(now.v==='lesson'&&now.lid===want&&now.t==='present','after placement: the first episode of the level opens on its scene ('+now.lid+')');}
await p.evaluate(()=>{location.hash='#story'});await p.reload();await p.waitForFunction(()=>window.__T);await p.waitForTimeout(250);s=await S(p);ok(s.view==='tab'&&s.cur==='story','back on the story tab after a reload');
ok(!(await p.locator('#toPl').count()),'placement note hidden once level is known');
// 4 kids path
p=await mk();await load(p);await p.click('#wKids');await p.waitForTimeout(300);s=await S(p);
ok(s.view==='tab'&&s.cur==='kids'&&s.nav.join()==='kids,review,me'&&s.P.aud==='kids','for my child: kids home with 3 tabs: '+s.nav.join());
await p.reload();await p.waitForFunction(()=>window.__T);await p.waitForTimeout(200);s=await S(p);
ok(s.view==='tab'&&s.cur==='kids','kids audience reopens on kids home');
// kids lesson and back
await p.click('#go');await p.waitForTimeout(300);s=await S(p);ok(s.view==='lesson','kids adventure starts');
await p.click('#quit');await p.click('#qLeave');await p.waitForTimeout(300);s=await S(p);ok(s.cur==='kids','leaving kids adventure returns to kids');
await p.click('#nav [data-tab=me]');await p.waitForTimeout(200);s=await S(p);ok(s.nav.join()==='kids,review,me','progress tab keeps kids nav');
ok(await p.locator('[data-q=story]').isVisible(),'progress tab offers the adult section');
await p.click('[data-q=story]');await p.waitForTimeout(300);s=await S(p);
ok(s.cur==='story'&&s.nav.length===6&&s.P.aud==='adult','switch to adults: 6 tabs, remembered');
ok(!(await p.locator('[data-q=kids]').count()),'adult home has no kids card: the bar has the tab');
await p.click('#nav [data-tab=kids]');await p.waitForTimeout(300);s=await S(p);
ok(s.cur==='kids'&&s.P.aud==='kids'&&s.nav.length===6,'kids tab opens the kids section and the bar keeps 6 tabs');
ok(!(await p.locator('[data-q=story]').count()),'kids home has no adult card once the bar shows both sections');
await p.click('#nav [data-tab=story]');await p.waitForTimeout(300);s=await S(p);ok(s.cur==='story'&&s.P.aud==='adult','story tab returns to adults');
// 5 existing learner from the old version (no wel flag) never sees welcome
p=await mk();await load(p);await p.evaluate(k=>localStorage.setItem(k,JSON.stringify({xp:120,done:{l1:1,l2:1},streak:1,last:'2026-12-15',hist:['2026-12-15'],day:{d:'2026-12-15',xp:120,n:2}})),K);
await p.reload();await p.waitForFunction(()=>window.__T);await p.waitForTimeout(200);s=await S(p);
ok(s.view==='tab'&&s.cur==='story','old learner with progress: straight to home');
ok(await p.locator('.gmini').isVisible(),'returning learner sees the one-line goal');
await p.click('.gmini');await p.waitForTimeout(200);s=await S(p);ok(s.cur==='me','goal row opens progress');
// old learner who only placed
await p.evaluate(k=>localStorage.setItem(k,JSON.stringify({level:'B1',season:'B1',tests:{placement:60}})),K);await p.reload();await p.waitForFunction(()=>window.__T);s=await S(p);ok(s.view==='tab','old learner with only a placement result: home');
// old kids-only learner keeps finding kids (stays adult nav but has entry)
await p.evaluate(k=>localStorage.setItem(k,JSON.stringify({xp:30,done:{[Object.keys(window.CONTENT.eps).find(k=>window.CONTENT.eps[k].section==='kids')]:1}})),K);await p.goto(U);await p.reload();await p.waitForFunction(()=>window.__T);s=await S(p);
ok(s.view==='tab'&&s.cur==='kids'&&s.nav.length===3,'old kids-only learner: opens on kids home: '+s.cur);
// 6 deep links
p=await mk();await load(p,U+'#grammar');s=await S(p);ok(s.view==='tab'&&s.cur==='grammar','new visitor with #grammar link: grammar, no welcome');
p=await mk();await load(p,U+'#kids');s=await S(p);ok(s.view==='tab'&&s.cur==='kids'&&s.nav.join()==='kids,review,me','new visitor with #kids link: kids section');
// 7 review banner + due
p=await mk();await load(p);await p.evaluate(k=>{const d=new Date(),t=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');localStorage.setItem(k,JSON.stringify({xp:50,done:{l1:1},items:{'l1:2':{lid:'l1',idx:2,box:1,due:t}},wel:true}))},K);
await p.reload();await p.waitForFunction(()=>window.__T);await p.waitForTimeout(200);
ok(await p.locator('.rvb').isVisible(),'review banner shows when something is due: '+(await p.locator('.rvb').innerText()).replace(/\n/g,' | '));
await p.click('.rvb');await p.waitForTimeout(200);s=await S(p);ok(s.cur==='review','banner opens review');
// 8 reset -> progress tab now, welcome on next visit
p=await mk();await load(p);await p.evaluate(k=>localStorage.setItem(k,JSON.stringify({xp:50,done:{l1:1},wel:true})),K);await p.reload();await p.waitForFunction(()=>window.__T);
await p.click('#nav [data-tab=me]');await p.locator('#reset').scrollIntoViewIfNeeded();await p.click('#reset');await p.click('#qLeave');await p.waitForTimeout(300);s=await S(p);
ok(s.view==='tab'&&s.cur==='me','after reset: stays on progress tab');
await p.goto(U);await p.waitForFunction(()=>window.__T);await p.waitForTimeout(200);s=await S(p);ok(s.view==='welcome','after reset, next visit: welcome again');
// 9 keyboard: welcome options reachable by Tab + Enter
p=await mk(1280,800);await load(p);for(let i=0;i<4;i++)await p.keyboard.press('Tab');
const foc=await p.evaluate(()=>document.activeElement.id);ok(['wNew','wPl','wKids','thm','snd'].includes(foc),'keyboard reaches welcome controls: '+foc);
await p.focus('#wPl');await p.keyboard.press('Enter');await p.waitForTimeout(300);s=await S(p);ok(s.view==='quiz','Enter on a choice works');
console.log(errs.length?'PAGE ERRORS '+errs.join(' | '):'no page errors');console.log(`${pass} passed, ${fail} failed`);await b.close();process.exit(fail||errs.length?1:0)})();
