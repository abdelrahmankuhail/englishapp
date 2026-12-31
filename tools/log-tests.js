/* Usage log: silent without an endpoint, the events it sends with one, kids without text, opt-out, reports, errors, retry after a failed send.
   Serves the site locally with a test endpoint in js/config.js and catches what would go to the sheet. Run: node tools/log-tests.js */
const {chromium}=require('playwright');
const http=require('http'),fs=require('fs'),path=require('path');
const ROOT=path.resolve(__dirname,'..'),LOG='https://log.example.test/exec';
const TYPES={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.mp3':'audio/mpeg','.json':'application/json'};
let pass=0,fail=0;const ok=(c,m)=>{c?pass++:fail++;console.log((c?'PASS ':'FAIL ')+m)};
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]);
 if(u==='/js/config.js'){r.writeHead(200,{'Content-Type':TYPES['.js']});r.end(`window.EP_CONFIG={logUrl:'${LOG}'};`);return}
 const f=path.join(ROOT,u==='/'?'index.html':u);if(!f.startsWith(ROOT)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);r.end();return}
 r.writeHead(200,{'Content-Type':TYPES[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)});
(async()=>{
 await new Promise(res=>srv.listen(0,res));const U=`http://127.0.0.1:${srv.address().port}/index.html`;
 const b=await chromium.launch();const errs=[];
 const mk=async(o={})=>{const c=await b.newContext({viewport:{width:390,height:844}});const p=await c.newPage();p.on('pageerror',e=>{if(!/boom-test/.test(e.message))errs.push(e.message)});
  const got=[],other=[];p._got=got;p._other=other;
  await c.route('**/*',(rt,rq)=>{const u=rq.url();
   if(u.startsWith(LOG)){if(o.down){rt.abort();return}try{const j=JSON.parse(rq.postData()||'{}');got.push(...(j.ev||[]))}catch(e){got.push({bad:1})}rt.fulfill({status:200,body:'ok'});return}
   if(!/^(http:\/\/127\.0\.0\.1|file:|data:|https:\/\/fonts\.(googleapis|gstatic)\.com)/.test(u))other.push(u);rt.continue()});
  if(o.init)await c.addInitScript(o.init);return p};
 const load=async(p,u=U)=>{await p.goto(u);await p.waitForFunction(()=>window.__T);await p.waitForTimeout(250)};
 const flush=async p=>{await p.evaluate(()=>__T.flush());await p.waitForTimeout(300)};
 const evs=(p,e)=>p._got.filter(x=>x.e===e);

 // 1 no endpoint (the file as it is in the repo): nothing leaves the page, old privacy line, no report links
 {const p=await mk();await load(p,'file://'+path.join(ROOT,'index.html'));await p.click('#wNew');await p.waitForTimeout(300);
  await p.evaluate(()=>__T.flush());await p.waitForTimeout(300);
  ok(p._got.length===0,'no endpoint: no events sent');
  await p.click('#quit');await p.click('#qLeave');await p.waitForTimeout(300);
  ok(/يُحفظ تقدمك على هذا الجهاز فقط/.test(await p.locator('#view').innerText()),'no endpoint: home keeps the local-only privacy line');
  ok(!(await p.locator('[data-pv]').count()),'no endpoint: no privacy page link');
  await p.click('#nav [data-tab="me"]');await p.waitForTimeout(200);ok(!(await p.locator('#meR').count()),'no endpoint: no report row in progress');
  ok(!(await p.evaluate(()=>localStorage.getItem('english-platform-did'))),'no endpoint: no device number created');
  await p.context().close()}

 // 2 with endpoint: open, welcome choice, lesson start, a wrong typed answer with its text, quit
 {const p=await mk();await load(p);
  ok(/الخصوصية/.test(await p.locator('#view').innerText())&&!/نسجّل استخدامك|elevenlabs/.test(await p.locator('#view').innerText()),'welcome carries only the small privacy link');
  ok(await p.locator('[data-pv]').isVisible(),'welcome links to the privacy page');
  await p.click('#wNew');await p.waitForTimeout(300);await flush(p);
  const o=evs(p,'open')[0];ok(o&&o.r==='new'&&o.d&&/^[a-z0-9]{12}$/.test(o.d)&&o.s,'open event with an anonymous device number and session');
  ok(o&&['m','d'].includes(JSON.parse(o.m).dev)&&JSON.parse(o.m).w===390,'open event carries device class and viewport');
  ok(evs(p,'wel').some(x=>x.r==='new'),'welcome choice logged: new');
  const ls=evs(p,'ls')[0];ok(ls&&ls.id==='l1'&&ls.n>0,'lesson start logged with episode id');
  ok(p._other.length===0,'no request to any host but the log and the fonts: '+p._other.slice(0,3).join(' '));
  const ti=await p.evaluate(()=>{const i=CONTENT.eps.l1.steps.findIndex(x=>x.t==='type');__T.jump('l1',i);return i});await p.waitForTimeout(200);
  await p.fill('#tin','my phone is wrong answer');await p.click('#go');await p.waitForTimeout(250);
  ok(await p.locator('#shR').isVisible(),'report link shows under a wrong answer');
  await flush(p);
  const st=evs(p,'step').find(x=>x.id==='l1'&&x.i===ti);ok(st&&st.st==='type'&&st.r==='try'&&st.x==='my phone is wrong answer','typed answer logged with step, result and text: '+JSON.stringify(st||{}));
  // report from the sheet carries the step and the answer
  await p.click('#shR');await p.waitForTimeout(150);ok(await p.locator('#rd').evaluate(d=>d.open),'report dialog opens');
  await p.fill('#rdx','my answer is right');await p.click('#rdS');await p.waitForTimeout(300);
  const rp=evs(p,'rep')[0];ok(rp&&rp.id==='l1'&&rp.i===ti&&rp.x==='my answer is right'&&JSON.parse(rp.m).ans==='my phone is wrong answer','report sent with step, text and the answer: '+JSON.stringify(rp||{}));
  await p.click('#shB');await p.waitForTimeout(150);
  // right answer on an option step
  const pi=await p.evaluate(()=>{const i=CONTENT.eps.l1.steps.findIndex(x=>x.t==='pick');__T.jump('l1',i);return i});await p.waitForTimeout(200);
  const ans=await p.evaluate(()=>{const s=__T.state();return s.i});
  await p.locator('.opt').first().click();await p.click('#go');await p.waitForTimeout(250);await flush(p);
  const s2=evs(p,'step').find(x=>x.i===pi);ok(s2&&s2.st==='pick'&&['ok','try'].includes(s2.r)&&s2.x,'option step logged with the chosen option text: '+(s2&&s2.r));
  await p.locator('#shB').click().catch(()=>{});
  await p.click('#quit');await p.click('#qLeave');await p.waitForTimeout(300);await flush(p);
  const lq=evs(p,'lq')[0];ok(lq&&lq.id==='l1'&&Number.isInteger(lq.i),'quit logged with episode and position');
  ok(evs(p,'tab').some(x=>x.id==='story'),'tab view logged');
  // error capture
  await p.evaluate(()=>setTimeout(()=>{throw new Error('boom-test')},0));await p.waitForTimeout(150);await flush(p);
  ok(evs(p,'err').some(x=>/boom-test/.test(x.x)),'JavaScript error logged');
  ok(p._got.every(x=>!x.bad),'every batch is valid JSON');
  // privacy page and opt-out
  await p.click('[data-pv]');await p.waitForTimeout(200);ok(await p.locator('h1').innerText()==='ما الذي نسجّله؟','privacy page opens');
  await p.click('[data-tl="0"]');await p.waitForTimeout(300);
  ok(await p.evaluate(()=>localStorage.getItem('english-platform-tl'))==='off','opt-out saved');
  ok(evs(p,'opt').some(x=>x.r==='off'),'opt-out itself is the last event');
  const n=p._got.length;await p.click('#pvB');await p.waitForTimeout(200);await p.evaluate(()=>__T.jump('l1',CONTENT.eps.l1.steps.findIndex(x=>x.t==='type')));await p.waitForTimeout(150);
  await p.fill('#tin','zzz');await p.click('#go');await p.waitForTimeout(200);await flush(p);
  ok(p._got.length===n,'after opt-out nothing more is sent');
  await p.click('#shR');await p.fill('#rdx','still broken');await p.click('#rdS');await p.waitForTimeout(300);
  const r2=evs(p,'rep').find(x=>x.x==='still broken');ok(r2&&r2.d==='','a report written after opt-out is sent without the device number');
  await p.reload();await p.waitForFunction(()=>window.__T);await p.waitForTimeout(200);await flush(p);
  ok(!evs(p,'open').some(x=>x.t>Date.now()-3000),'after opt-out a new visit sends no open event');
  ok(await p.locator('[data-pv]').isVisible(),'home keeps the privacy link after opt-out');
  await p.click('[data-pv]');await p.click('[data-tl="1"]');await p.waitForTimeout(300);
  ok(await p.evaluate(()=>localStorage.getItem('english-platform-tl'))===null&&evs(p,'opt').some(x=>x.r==='on'),'turning it back on works');
  await p.context().close()}

 // 3 kids: results only, no text
 {const p=await mk();await load(p);await p.click('#wKids');await p.waitForTimeout(250);
  const kid=await p.evaluate(()=>Object.values(window.CONTENT.eps).find(e=>e.section==='kids').id);
  await p.evaluate(id=>__T.jump(id,CONTENT.eps[id].steps.findIndex(x=>['pick','reply','guess'].includes(x.t))),kid);await p.waitForTimeout(250);
  await p.locator('.opt').first().click();await p.click('#go');await p.waitForTimeout(250);
  ok(!(await p.locator('#shR').isVisible()),'kids: no report link');
  await flush(p);const ks=evs(p,'step').filter(x=>x.id===kid);
  ok(ks.length>0&&ks.every(x=>!x.x),'kids: step logged without any text ('+ks.length+')');
  ok(evs(p,'wel').some(x=>x.r==='kids')&&p._got.every(x=>x.e==='open'||x.a==='kids'||x.e==='wel'),'kids events marked as kids audience');
  await p.context().close()}

 // 4 placement answers logged one by one with the question
 {const p=await mk();await load(p);await p.click('#wPl');await p.waitForTimeout(250);
  for(let k=0;k<3;k++){await p.locator('.opt').first().click();await p.click('#go');await p.waitForTimeout(120)}
  await p.click('#idk');await p.waitForTimeout(150);await flush(p);
  const pl=evs(p,'step').filter(x=>x.id==='placement');
  ok(evs(p,'qs').some(x=>x.id==='placement'&&x.n===30),'placement start logged');
  ok(pl.length===4&&pl.slice(0,3).every(x=>x.st==='quiz'&&JSON.parse(x.m).q&&x.x)&&pl[3].r==='idk','placement answers logged with question text and the "do not know" choice');
  await p.context().close()}

 // 5 send fails (offline): events are kept and go out on the next visit
 {const p=await mk({down:true});await load(p);await p.click('#wNew');await p.waitForTimeout(250);await flush(p);await p.waitForTimeout(300);
  const kept=await p.evaluate(()=>JSON.parse(localStorage.getItem('english-platform-tq')||'[]').length);ok(kept>0,'offline: events kept on the device ('+kept+')');
  const p2=await (async()=>{const c=p.context();await c.unroute('**/*');const got=[];p._got=got;await c.route('**/*',(rt,rq)=>{if(rq.url().startsWith(LOG)){try{got.push(...JSON.parse(rq.postData()).ev)}catch(e){}rt.fulfill({status:200,body:'ok'});return}rt.continue()});return p})();
  await p2.reload();await p2.waitForFunction(()=>window.__T);await p2.waitForTimeout(200);await flush(p2);
  ok(p2._got.filter(x=>x.e==='open').length>=2&&p2._got.some(x=>x.e==='ls'),'back online: kept events are sent with the new ones');
  ok(!(await p2.evaluate(()=>localStorage.getItem('english-platform-tq'))),'queue on the device is cleared after sending');
  await p.context().close()}

 // 6 inside Claude: silent
 {const p=await mk({init:()=>{window.claude={}}});await load(p);await p.click('#wNew');await p.waitForTimeout(200);await flush(p);
  ok(p._got.length===0,'inside Claude: nothing is sent');await p.context().close()}

 ok(errs.length===0,'no page errors'+(errs.length?': '+errs.slice(0,3).join(' | '):''));
 await b.close();srv.close();
 console.log(`\n${pass} passed, ${fail} failed`);process.exit(fail?1:0);
})().catch(e=>{console.error(e);process.exit(1)});
