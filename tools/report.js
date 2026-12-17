/* Usage report from the log sheet exported as CSV (see tools/logger/LOGGING.md).
   Run: node tools/report.js events.csv [report.html] [--tz=3]   (tz: hours from UTC used to split days, default 3) */
const fs=require('fs'),path=require('path');
const args=process.argv.slice(2),files=args.filter(a=>!a.startsWith('--'));
const TZ=+((args.find(a=>a.startsWith('--tz='))||'--tz=3').slice(5));
if(!files[0]){console.error('Usage: node tools/report.js events.csv [report.html] [--tz=3]');process.exit(1)}
const out=files[1]||'report.html';

/* ---------- content, to show what each step asks and expects ---------- */
global.window={};
for(const f of fs.readdirSync(path.join(__dirname,'..','js')).filter(f=>/^c-.*\.js$/.test(f)))require(path.join(__dirname,'..','js',f));
const C=window.CONTENT,EPS=C.eps;
const stepOf=(id,i)=>(EPS[id]&&EPS[id].steps[i])||null;
const epName=id=>EPS[id]?`${EPS[id].section==='kids'?'أطفال':EPS[id].lvl||''} · ${EPS[id].n}: ${EPS[id].title}`:id;
const strip=s=>String(s||'').replace(/\[\[|\]\]/g,'');
function stepInfo(id,i,stg){const s=stepOf(id,i);if(!s)return{ask:'',exp:''};
 if(s.t==='chat'&&s.bot){const g=(s.bot.stages||[]).find(x=>x.id===stg)||{};return{ask:strip(g.label||g.ask||s.q),exp:strip(g.model||g.example||'')}}
 const o=Array.isArray(s.opts)&&Number.isInteger(s.a)?s.opts[s.a]:'',ot=o&&typeof o==='object'?o.en||o.label||o.text||'':o;
 const exp=s.answer||s.model||ot||(Array.isArray(s.good)?s.good[0]:'');
 return{ask:strip(s.label||s.q||s.say||s.en||''),exp:strip(Array.isArray(exp)?exp.join(' / '):exp)}}

/* ---------- CSV ---------- */
function csv(t){const rows=[];let row=[],f='',q=false;t=t.replace(/^\uFEFF/,'');
 for(let i=0;i<t.length;i++){const c=t[i];
  if(q){if(c==='"'){if(t[i+1]==='"'){f+='"';i++}else q=false}else f+=c}
  else if(c==='"')q=true;else if(c===','){row.push(f);f=''}else if(c==='\n'||c==='\r'){if(c==='\r'&&t[i+1]==='\n')i++;row.push(f);rows.push(row);row=[];f=''}else f+=c}
 if(f||row.length){row.push(f);rows.push(row)}return rows}
const raw=csv(fs.readFileSync(files[0],'utf8')).filter(r=>r.some(Boolean));
const head=raw.shift().map(h=>h.trim());const col=n=>head.indexOf(n);
for(const n of ['client_time','server_time','device','session','event'])if(col(n)<0){console.error('Missing column: '+n);process.exit(1)}
const E=raw.map(r=>{const g=n=>col(n)>=0?(r[col(n)]||'').trim():'';let m={};try{m=g('meta')?JSON.parse(g('meta')):{}}catch(e){}
 const t=Date.parse(g('client_time'))||Date.parse(g('server_time'));
 return{t,day:Number.isFinite(t)?new Date(t+TZ*36e5).toISOString().slice(0,10):'',d:g('device'),s:g('session'),e:g('event'),a:g('audience'),id:g('id'),i:g('index')===''?null:+g('index'),st:g('step_type'),r:g('result'),x:g('text'),n:g('number')===''?null:+g('number'),m}}).filter(x=>x.day).sort((a,b)=>a.t-b.t);
if(!E.length){console.error('No events in the file.');process.exit(1)}

/* ---------- helpers ---------- */
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pct=(a,b)=>b?Math.round(a/b*100):0;
const uniq=a=>[...new Set(a)];
const by=(a,f)=>{const o={};for(const x of a){const k=f(x);(o[k]=o[k]||[]).push(x)}return o};
const med=a=>{if(!a.length)return null;const s=[...a].sort((x,y)=>x-y),h=s.length>>1;return s.length%2?s[h]:(s[h-1]+s[h])/2};
const addD=(d,n)=>{const x=new Date(d+'T00:00:00Z');x.setUTCDate(x.getUTCDate()+n);return x.toISOString().slice(0,10)};
const norm=s=>String(s||'').toLowerCase().replace(/[’`]/g,"'").replace(/[^a-z0-9' ]+/g,' ').replace(/\s+/g,' ').trim();
const table=(h,rows,cls='')=>rows.length?`<table class="${cls}"><thead><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`:'<p class="none">لا توجد بيانات كافية بعد.</p>';
const bar=(v,max)=>`<span class="bar"><i style="width:${max?Math.round(v/max*100):0}%"></i></span>`;
const ev=n=>E.filter(x=>x.e===n);

/* ---------- numbers ---------- */
const devs=uniq(E.map(x=>x.d).filter(Boolean)),first={},days={};
for(const x of E){if(!x.d)continue;if(!first[x.d])first[x.d]=x.day;(days[x.d]=days[x.d]||new Set()).add(x.day)}
const lastDay=E[E.length-1].day,firstDay=E[0].day,sessions=uniq(E.map(x=>x.s)).length;
const dWith=n=>new Set(ev(n).map(x=>x.d).filter(Boolean));
const started=dWith('ls'),finished=by(ev('ld').filter(x=>x.d),x=>x.d);
const fin1=Object.keys(finished).length,fin3=Object.values(finished).filter(a=>uniq(a.map(x=>x.id)).length>=3).length;
const back=devs.filter(d=>days[d].size>1).length;
const old1=devs.filter(d=>first[d]<=addD(lastDay,-1)),d1=old1.filter(d=>days[d].has(addD(first[d],1))).length;
const old7=devs.filter(d=>first[d]<=addD(lastDay,-7)),w1=old7.filter(d=>[1,2,3,4,5,6,7].some(k=>days[d].has(addD(first[d],k)))).length;
const wel=by(ev('wel'),x=>x.r);
const opens=ev('open'),openFirst=by(opens.filter(x=>x.d),x=>x.d),devInfo=Object.values(openFirst).map(a=>a[a.length-1]);
const funnel=[['فتحوا المنصة',devs.length],['بدؤوا حلقة',started.size],['أنهوا حلقة واحدة على الأقل',fin1],['أنهوا 3 حلقات أو أكثر',fin3],['عادوا في يوم آخر',back]];

/* episodes */
const epRows=Object.entries(by(ev('ls'),x=>x.id)).map(([id,a])=>{const st=uniq(a.map(x=>x.d)).length,dn=ev('ld').filter(x=>x.id===id),fd=uniq(dn.map(x=>x.d)).length,ql=ev('lq').filter(x=>x.id===id);
 const acc=med(dn.map(x=>x.n).filter(Number.isFinite)),sec=med(dn.map(x=>x.m.sec).filter(Number.isFinite));
 const qAt=Object.entries(by(ql,x=>x.i)).sort((a,b)=>b[1].length-a[1].length)[0];
 return{id,st,fd,rate:pct(fd,st),acc,sec,quit:ql.length,qAt:qAt?`الخطوة ${+qAt[0]+1} (${qAt[1].length})`:'—'}}).sort((a,b)=>(EPS[a.id]?Object.keys(EPS).indexOf(a.id):1e4)-(EPS[b.id]?Object.keys(EPS).indexOf(b.id):1e4));

/* hardest steps: share of learners whose first result on the step was not ok */
const steps=ev('step').filter(x=>x.id&&EPS[x.id]&&Number.isInteger(x.i)&&x.m.md!=='review');
const firstRes=by(steps,x=>x.id+'|'+x.i+(x.st==='chat'?'|'+(x.m.stg||''):'')+(Number.isInteger(x.m.qi)?'|q'+x.m.qi:''));
const hard=Object.entries(firstRes).map(([k,a])=>{const per=by(a,x=>x.s);const firsts=Object.values(per).map(v=>v[0]);const bad=firsts.filter(x=>x.r!=='ok').length;
 const [id,i,stg]=k.split('|');return{id,i:+i,stg,type:a[0].st,n:firsts.length,bad,rate:pct(bad,firsts.length)}}).filter(x=>x.n>=5).sort((a,b)=>b.rate-a.rate||b.n-a.n).slice(0,25);

/* rejected answers on free-text steps: candidates for the accepted list */
const freeT=['type','chat','recall','reply','ask'];
const rej=steps.filter(x=>x.r!=='ok'&&x.x&&freeT.includes(x.st));
const rejG=Object.entries(by(rej,x=>x.id+'|'+x.i+'|'+(x.m.stg||'')+'|'+norm(x.x))).map(([k,a])=>{const [id,i,stg]=k.split('|');return{id,i:+i,stg,x:a[0].x,n:a.length,dv:uniq(a.map(z=>z.d)).length}})
 .sort((a,b)=>b.dv-a.dv||b.n-a.n).slice(0,40);

/* writing */
const wr=steps.filter(x=>x.st==='write');

/* quits by step type */
const quitT=Object.entries(by(ev('lq'),x=>x.m.st||'?')).map(([t,a])=>[t,a.length]).sort((a,b)=>b[1]-a[1]);

/* placement */
const plS=ev('step').filter(x=>x.id==='placement');
const plQ=Object.entries(by(plS,x=>x.m.q||'')).map(([q,a])=>({q,lv:a[0].m.lv,sk:a[0].m.sk,n:a.length,bad:a.filter(x=>x.r!=='ok').length,idk:a.filter(x=>x.r==='idk').length})).filter(x=>x.n>=3).sort((a,b)=>pct(b.bad,b.n)-pct(a.bad,a.n));
const plD=ev('qd').filter(x=>x.id==='placement'),plL=by(plD,x=>x.r||'?');
const plStart=ev('qs').filter(x=>x.id==='placement').length;

/* tests other than placement */
const tests=Object.entries(by(ev('qd').filter(x=>x.id!=='placement'),x=>x.id)).map(([id,a])=>[id,a.length,med(a.map(x=>x.n)),a.filter(x=>x.r==='pass').length]);

/* devices */
const mob=devInfo.filter(x=>x.m.dev==='m').length,tts=devInfo.filter(x=>x.m.tts===1).length,sr=devInfo.filter(x=>x.m.sr===1).length;
const brw=ua=>/Edg\//.test(ua)?'Edge':/SamsungBrowser/.test(ua)?'Samsung':/CriOS|Chrome\//.test(ua)?'Chrome':/FxiOS|Firefox/.test(ua)?'Firefox':/Safari/.test(ua)?'Safari':'أخرى';
const os=ua=>/iPhone|iPad|iPod/.test(ua)?'iOS':/Android/.test(ua)?'Android':/Windows/.test(ua)?'Windows':/Mac OS/.test(ua)?'macOS':'أخرى';
const plat=Object.entries(by(devInfo,x=>os(x.x)+' · '+brw(x.x))).map(([k,a])=>[k,a.length]).sort((a,b)=>b[1]-a[1]);
const srBy=Object.entries(by(devInfo,x=>os(x.x)+' · '+brw(x.x))).map(([k,a])=>[k,pct(a.filter(x=>x.m.sr===1).length,a.length)]);

/* errors and reports */
const errs=Object.entries(by(ev('err'),x=>x.x+' @ '+(x.m.f||'')+':'+(x.m.l||''))).map(([k,a])=>[k,a.length,uniq(a.map(x=>x.d)).length]).sort((a,b)=>b[1]-a[1]);
const reps=ev('rep').slice(-60).reverse();
const opt=ev('opt'),offN=uniq(opt.filter(x=>x.r==='off').map(x=>x.d)).length;

/* ---------- summary lines (facts only) ---------- */
const sum=[];
sum.push(`عدد الأجهزة: ${devs.length}، وعدد الجلسات: ${sessions}، من ${firstDay} إلى ${lastDay}.`);
sum.push(`${pct(started.size,devs.length)}% بدؤوا حلقة، و${pct(fin1,devs.length)}% أنهوا حلقة واحدة على الأقل.`);
if(old1.length)sum.push(`العودة في اليوم التالي: ${pct(d1,old1.length)}% (من أصل ${old1.length} من الأجهزة التي مضى على أول زيارة لها يوم كامل).`);
if(old7.length)sum.push(`العودة خلال الأسبوع الأول: ${pct(w1,old7.length)}% (من أصل ${old7.length} من الأجهزة).`);
if(hard[0])sum.push(`أصعب خطوة: ${esc(epName(hard[0].id))}، الخطوة ${hard[0].i+1}: ${hard[0].rate}% أخطؤوا في أول محاولة.`);
if(rejG[0])sum.push(`أكثر إجابة مرفوضة تكراراً: «${esc(rejG[0].x)}» (عدد الأجهزة: ${rejG[0].dv}). راجع جدول الإجابات المرفوضة: بعضها قد يكون صحيحاً.`);
if(errs.length)sum.push(`الأخطاء التقنية: ${ev('err').length} مرة، من ${errs.length} نوع مختلف.`);
if(reps.length)sum.push(`بلاغات المتعلمين: ${ev('rep').length}.`);
if(devs.length<30)sum.push('العيّنة أقل من 30 جهازاً: اعتبر النسب مؤشرات أولية لا نتائج ثابتة.');

const html=`<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>تقرير استخدام المنصة</title>
<style>body{font-family:system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif;margin:0;background:#F5F3EE;color:#1C2430;line-height:1.6}
main{max-width:1000px;margin:auto;padding:24px 16px 60px}h1{margin:0 0 4px}h2{margin:32px 0 10px;font-size:20px;border-bottom:2px solid #E2DED5;padding-bottom:6px}
.sub{color:#5A6473;margin:0 0 16px}.card{background:#fff;border-radius:14px;padding:16px 18px;box-shadow:0 1px 3px #0001}
.sum li{margin:4px 0}.kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:14px 0}.kpi{background:#fff;border-radius:12px;padding:12px 14px}.kpi b{display:block;font-size:26px}.kpi span{color:#5A6473;font-size:13px}
table{width:100%;border-collapse:collapse;background:#fff;border-radius:12px;overflow:hidden;font-size:14px}th,td{padding:8px 10px;border-bottom:1px solid #EEE;text-align:start;vertical-align:top}th{background:#EFEBE3;font-weight:600}
.en{direction:ltr;unicode-bidi:isolate;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:13px}.bar{display:inline-block;width:140px;height:10px;background:#EEE;border-radius:5px;vertical-align:middle;margin-inline-start:8px}.bar i{display:block;height:100%;background:#2F7D6D;border-radius:5px}
.none{color:#8A93A0}.note{font-size:13px;color:#5A6473}</style></head><body><main>
<h1>تقرير استخدام المنصة</h1><p class="sub">من ${firstDay} إلى ${lastDay} · عدد الأحداث: ${E.length} · الأيام محسوبة بتوقيت UTC${TZ>=0?'+':''}${TZ}</p>
<div class="card sum"><h3 style="margin-top:0">الخلاصة</h3><ul>${sum.map(s=>`<li>${s}</li>`).join('')}</ul></div>
<div class="kpis"><div class="kpi"><b>${devs.length}</b><span>جهاز</span></div><div class="kpi"><b>${sessions}</b><span>جلسة</span></div><div class="kpi"><b>${ev('ld').length}</b><span>حلقة مكتملة</span></div><div class="kpi"><b>${old1.length?pct(d1,old1.length)+'%':'—'}</b><span>عادوا في اليوم التالي</span></div><div class="kpi"><b>${old7.length?pct(w1,old7.length)+'%':'—'}</b><span>عادوا خلال الأسبوع</span></div></div>

<h2>قمع الاستخدام</h2>${table(['المرحلة','الأجهزة','من الكل'],funnel.map(([l,n])=>[l,n,`${pct(n,devs.length)}% ${bar(n,devs.length)}`]))}
<p class="note">اختيارات شاشة الترحيب: من الصفر ${(wel.new||[]).length} · اختبار المستوى ${(wel.placement||[]).length} · لطفلي ${(wel.kids||[]).length}. أجهزة أوقفت الإرسال: ${offN}، ولا نرى ما يفعلونه بعد ذلك.</p>

<h2>الحلقات</h2>${table(['الحلقة','بدأها','أنهاها','نسبة الإنهاء','وسيط الدقة','وسيط المدة','غادرها','أكثر نقطة مغادرة'],epRows.map(r=>[esc(epName(r.id)),r.st,r.fd,`${r.rate}% ${bar(r.rate,100)}`,r.acc==null?'—':Math.round(r.acc)+'%',r.sec==null?'—':Math.round(r.sec/60)+' د',r.quit,r.qAt]))}

<h2>أصعب الخطوات</h2><p class="note">نسبة الجلسات التي كانت أول نتيجة لها في الخطوة غير صحيحة. تظهر الخطوة إذا مرّ عليها 5 جلسات على الأقل، وتُستثنى المراجعة.</p>
${table(['الحلقة','الخطوة','النوع','ما تطلبه','المتوقع','جلسات','أخطؤوا أولاً'],hard.map(h=>{const f=stepInfo(h.id,h.i,h.stg);return[esc(epName(h.id)),h.i+1,h.type,esc(f.ask),`<span class="en">${esc(f.exp)}</span>`,h.n,`${h.rate}% ${bar(h.rate,100)}`]}))}

<h2>أكثر الإجابات المرفوضة</h2><p class="note">إجابات حرة (كتابة أو محادثة) لم تُقبل. إن كانت صحيحة لغوياً ومناسبة للموقف فهي مرشّحة لإضافتها إلى الإجابات المقبولة، وإن تكررت خطأً بعينه فالشرح يحتاج إلى تقوية.</p>
${table(['الحلقة','الخطوة','ما تطلبه','الإجابة المرفوضة','أجهزة','مرات'],rejG.map(r=>{const f=stepInfo(r.id,r.i,r.stg);return[esc(epName(r.id)),r.i+1+(r.stg?` · ${esc(r.stg)}`:''),esc(f.ask),`<span class="en">${esc(r.x)}</span>`,r.dv,r.n]}))}

<h2>الكتابة</h2><p>${wr.length} محاولة كتابة: ${wr.filter(x=>x.r==='ok').length} ناجحة، ${wr.filter(x=>x.r==='err').length} تحتاج تحسيناً، ${wr.filter(x=>x.r==='unsure').length} لم يُحسم تقييمها. وسيط عدد الكلمات: ${med(wr.map(x=>x.n).filter(Number.isFinite))??'—'}.</p>

<h2>المغادرة قبل نهاية الدرس حسب نوع الخطوة</h2>${table(['نوع الخطوة','مرات المغادرة'],quitT)}

<h2>اختبار المستوى</h2><p>بدأه ${plStart} وأنهاه ${plD.length}. توزيع النتائج: ${Object.entries(plL).map(([l,a])=>`${l==='pre'?'دون A1':esc(l)}: ${a.length}`).join(' · ')||'—'}. أُنهي مبكراً ${plD.filter(x=>x.m.early).length} مرة.</p>
${table(['السؤال','المستوى','المهارة','مرات','خطأ','لا أعرف'],plQ.slice(0,20).map(q=>[`<span class="en">${esc(q.q)}</span>`,esc(q.lv),esc(q.sk),q.n,`${pct(q.bad,q.n)}%`,q.idk]))}

<h2>الاختبارات الأخرى</h2>${table(['الاختبار','مرات','وسيط النسبة','نجاح'],tests.map(([id,n,m,p])=>[esc(id),n,m==null?'—':Math.round(m)+'%',p]))}

<h2>الأجهزة والمتصفحات</h2><p>${pct(mob,devInfo.length)}% من الأجهزة هواتف أو أجهزة لوحية. الصوت المدمج متاح في ${pct(tts,devInfo.length)}%، والتعرّف على الكلام (الميكروفون) في ${pct(sr,devInfo.length)}%.</p>
${table(['النظام · المتصفح','أجهزة','الميكروفون متاح'],plat.map(([k,n])=>[k,n,(srBy.find(x=>x[0]===k)||[0,0])[1]+'%']))}

<h2>الأخطاء التقنية</h2>${table(['الخطأ','مرات','أجهزة'],errs.slice(0,30).map(([k,n,d])=>[`<span class="en">${esc(k)}</span>`,n,d]))}

<h2>بلاغات المتعلمين</h2>${table(['التاريخ','المكان','البلاغ','إجابته'],reps.map(r=>[r.day,esc(EPS[r.id]?epName(r.id)+(Number.isInteger(r.i)?' · الخطوة '+(r.i+1):''):r.id),esc(r.x),`<span class="en">${esc(r.m.ans||'')}</span>`]))}
</main></body></html>`;
fs.writeFileSync(out,html);
console.log(`Report written: ${out} (${E.length} events, ${devs.length} devices)`);
