// Checks where Microsoft Clarity loads: only while the usage log is on, never from disk; in the kids section only when the config sets clarityKids.
// Both settings of clarityKids are checked: the server below rewrites that one value in js/config.js.
// The page is served over http with the real js/config.js; requests to Clarity and to the log receiver are caught here and never leave this machine.
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
const ROOT=path.resolve(__dirname,'..'),T={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.png':'image/png','.svg':'image/svg+xml','.mp3':'audio/mpeg','.webp':'image/webp'};
let pass=0,fail=0;const ok=(c,m)=>{c?pass++:fail++;console.log((c?'PASS ':'FAIL ')+m)};
(async()=>{
 const cfg=fs.readFileSync(path.join(ROOT,'js/config.js'),'utf8'),id=(cfg.match(/clarity:'([a-z0-9]+)'/)||[])[1];
 if(!id){console.log('no Clarity id in js/config.js: nothing to check');return}
 let kidsOn=false;
 const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]),f=path.join(ROOT,u==='/'?'index.html':u);
  if(u==='/js/config.js'){r.writeHead(200,{'Content-Type':T['.js'],'Cache-Control':'no-store'});r.end(cfg.replace(/,clarityKids:(true|false)/,'').replace(/clarity:'([a-z0-9]+)'/,"clarity:'$1',clarityKids:"+kidsOn));return}if(!f.startsWith(ROOT)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);r.end();return}r.writeHead(200,{'Content-Type':T[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});fs.createReadStream(f).pipe(r)});
 await new Promise(res=>srv.listen(0,res));const U='http://127.0.0.1:'+srv.address().port+'/index.html';
 const b=await chromium.launch(),errs=[];
 const mk=async()=>{const c=await b.newContext({viewport:{width:390,height:844}}),tags=[];
  await c.route('**/*',(rt,rq)=>{const u=rq.url();
   if(u.startsWith('https://www.clarity.ms/')){tags.push(u);return rt.fulfill({status:200,contentType:'text/javascript',body:''})}
   if(u.startsWith('https://script.google.com/'))return rt.fulfill({status:200,body:'ok'});
   if(u.startsWith('http://127.0.0.1')||u.startsWith('file:'))return rt.continue();return rt.abort()});
  await c.addInitScript(()=>{navigator.sendBeacon=()=>true});// page-hide beacons skip the route above; nothing may reach the real receiver
  const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));p._tags=tags;return p};
 const load=async(p,u=U)=>{await p.goto('about:blank');await p.goto(u);await p.waitForFunction(()=>window.__T);await p.waitForTimeout(300)};
 const S=p=>p.evaluate(()=>({view:__T.state().view,tab:(document.querySelector('#nav [aria-current]')||{dataset:{}}).dataset.tab,nav:document.querySelectorAll('#nav button').length,cl:typeof window.clarity}));
 const settle=async p=>{await p.waitForTimeout(500);await p.waitForFunction(()=>window.__T);await p.waitForTimeout(300)};

 // 1 new visitor: nothing on the welcome screen, the tag loads once the adult section opens
 let p=await mk();await load(p);
 ok(p._tags.length===0,'welcome screen: Clarity not loaded');
 await p.click('#wNew');await p.waitForTimeout(400);
 ok(p._tags.length===1&&p._tags[0]==='https://www.clarity.ms/tag/'+id,'first adult lesson: one request for the tag with the configured id');
 await load(p,U+'#story');
 ok(p._tags.length===2,'adult home after a reload: tag loaded again');
 // 2 opening the kids tab reloads the page without the tag
 await p.click('#nav [data-tab=kids]');await settle(p);let s=await S(p);
 ok(s.view==='tab'&&s.tab==='kids'&&p._tags.length===2&&s.cl==='undefined','kids tab: page reloaded on the kids home, Clarity gone');
 await p.click('#nav [data-tab=review]');await p.waitForTimeout(300);await p.click('#nav [data-tab=me]');await p.waitForTimeout(300);
 ok(p._tags.length===2,'review and progress while in the kids section: still no Clarity');
 // 3 back to the adult section in the same browser tab: it stays off; a new visit loads it again
 await p.click('#nav [data-tab=story]');await p.waitForTimeout(400);
 ok(p._tags.length===2,'story tab after the kids section, same browser tab: still off');
 await p.evaluate(()=>sessionStorage.clear());await load(p,U+'#story');
 ok(p._tags.length===3,'new visit on the adult home: tag loaded again');
 // 4 the off switch stops it at once and it stays off
 await p.click('#nav [data-tab=me]');await p.waitForTimeout(300);await p.locator('[data-pv]').click();await p.waitForTimeout(300);
 ok(/Microsoft Clarity/.test(await p.locator('#view').innerText()),'privacy page names Microsoft Clarity');
 ok(!/أدوات تتبّع من جهات أخرى/.test(await p.locator('#view').innerText()),'privacy page no longer says there are no third-party tools');
 await p.click('[data-tl="0"]');await settle(p);s=await S(p);
 ok(s.cl==='undefined'&&p._tags.length===3,'turning the usage data off reloads the page without Clarity');
 ok(s.view==='privacy','after that reload the learner is back on the privacy page');
 await load(p,U+'#story');await p.click('#nav [data-tab=grammar]');await p.waitForTimeout(300);
 ok(p._tags.length===3,'while it is off: no Clarity on later visits');
 await p.context().close();
 // 5 a kids-only learner never gets it
 p=await mk();await load(p);await p.click('#wKids');await p.waitForTimeout(400);s=await S(p);
 ok(s.tab==='kids'&&s.nav===3&&p._tags.length===0,'for my child: kids home, short bar, no Clarity');
 await p.locator('[data-ep]').first().click().catch(()=>{});await p.waitForTimeout(500);
 ok(p._tags.length===0,'inside a kids adventure: no Clarity');
 await p.context().close();
 // 6 from disk: never (the file on disk keeps the real setting)
 p=await mk();await load(p,'file://'+path.join(ROOT,'index.html'));await p.click('#wNew');await p.waitForTimeout(400);
 ok(p._tags.length===0,'opened from disk: no Clarity');
 await p.context().close();
 // 7 with clarityKids on (the owner's setting): it runs in the kids section and on the welcome screen, and the off switch still stops it
 kidsOn=true;
 p=await mk();await load(p);
 ok(p._tags.length===1,'kids on: welcome screen loads the tag');
 await p.click('#wKids');await p.waitForTimeout(500);s=await S(p);
 ok(s.tab==='kids'&&p._tags.length===1&&s.cl==='function','kids on: kids home keeps Clarity, no reload');
 await p.context().close();
 p=await mk();await load(p);await p.click('#wNew');await p.waitForTimeout(300);await load(p,U+'#story');let n0=p._tags.length;
 await p.click('#nav [data-tab=kids]');await p.waitForTimeout(700);s=await S(p);
 ok(s.tab==='kids'&&p._tags.length===n0&&s.cl==='function','kids on: opening the kids tab does not reload or drop Clarity');
 await p.click('#nav [data-tab=me]');await p.waitForTimeout(300);await p.locator('[data-pv]').click();await p.waitForTimeout(300);
 const pv=await p.locator('#view').innerText();
 ok(/Clarity تسجّل التصفح في هذا القسم أيضاً/.test(pv)&&!/ولا تعمل فيه خدمة Clarity/.test(pv)&&!/في قسم الكبار: تسجيل/.test(pv),'kids on: privacy page says Clarity records the kids section too');
 await p.click('[data-tl="0"]');await settle(p);s=await S(p);
 ok(s.cl==='undefined'&&s.view==='privacy','kids on: the off switch still reloads without Clarity');
 await load(p,U+'#kids');ok(p._tags.length===n0,'kids on, switched off: no Clarity on later visits');
 await p.context().close();
 ok(errs.length===0,'no page errors'+(errs.length?': '+errs.join(' | '):''));
 console.log(`${pass} passed, ${fail} failed`);await b.close();srv.close();process.exit(fail?1:0);
})();
