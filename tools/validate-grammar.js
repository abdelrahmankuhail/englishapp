// Grammar content validator. Usage: node tools/validate-grammar.js js/c-gram-a1.js [more]
const fs=require('fs'),path=require('path'),vm=require('vm');
const files=process.argv.slice(2);let errs=[],warn=[],n=0,q=0;
const ctx={window:{}};ctx.window.CONTENT={eps:{},art:{},cast:{},tests:{}};vm.createContext(ctx);
for(const f of files)vm.runInContext(fs.readFileSync(path.resolve(f),'utf8'),ctx,{filename:f});
const G=(ctx.window.CONTENT.grammar||{}).lessons||[];const ids=new Set();
const str=(x,l)=>typeof x==='string'&&x.trim().length>=(l||1);
const AR=/[؀-ۿ]/;
G.forEach((L,i)=>{const at=(L&&L.id)||('#'+i);n++;
 const e=m=>errs.push(at+': '+m),w=m=>warn.push(at+': '+m);
 if(!/^g-(a1|a2|b1|b2|c1)-\d\d$/.test(L.id||''))e('bad id');if(ids.has(L.id))e('duplicate id');ids.add(L.id);
 if(!['A1','A2','B1','B2','C1'].includes(L.lvl))e('bad lvl');
 if(L.id&&L.lvl&&L.id.slice(2,4)!==L.lvl.toLowerCase())e('id/lvl mismatch');
 if(!str(L.ar)||!AR.test(L.ar))e('ar title');if(!str(L.en)||AR.test(L.en))e('en title');
 if(!str(L.intro,40))e('intro too short');
 if(!Array.isArray(L.use)||L.use.length<2||!L.use.every(x=>str(x,10)))e('use: need >=2');
 const F=L.form;if(!F||!Array.isArray(F.head)||!Array.isArray(F.rows)||!F.rows.length)e('form table missing');
 else F.rows.forEach((r,k)=>{if(!Array.isArray(r)||r.length!==F.head.length)e('form row '+k+' length != head')});
 if(!Array.isArray(L.ex)||L.ex.length<4)e('ex: need >=4');else L.ex.forEach((x,k)=>{if(!str(x.en)||AR.test(x.en))e('ex'+k+' en');if(!str(x.ar)||!AR.test(x.ar))e('ex'+k+' ar')});
 if(L.signals&&(!Array.isArray(L.signals)||L.signals.some(s=>!str(s)||AR.test(s))))e('signals');
 if(!Array.isArray(L.mistakes)||L.mistakes.length<2)e('mistakes: need >=2');else L.mistakes.forEach((x,k)=>{if(!str(x.bad)||!str(x.good)||!str(x.why,10))e('mistake'+k);if(x.bad===x.good)e('mistake'+k+' bad==good')});
 if(!Array.isArray(L.quiz)||L.quiz.length<8||L.quiz.length>20)e('quiz: need 8-20 items');else{if(L.quiz.filter(x=>x.kind!=='type').length<8)e('quiz: need at least 8 choice items');const cnt=[0,0,0,0,0,0];const seen=new Set();
  L.quiz.forEach((x,k)=>{q++;const z='quiz'+k;
   if(!str(x.stem)||AR.test(x.stem))e(z+' stem must be English');
   if(seen.has(x.stem))e(z+' duplicate stem');seen.add(x.stem);
   if(x.kind==='type'){const nm=t=>String(t).toLowerCase().replace(/[’‘`´]/g,"'").replace(/[^a-z0-9'\s]/g,' ').replace(/\s+/g,' ').trim();if(!str(x.ar)||!AR.test(x.ar))e(z+' typed item needs ar (Arabic instruction)');if(!str(x.answer)||AR.test(x.answer))e(z+' typed item needs an English answer');if(!Array.isArray(x.good)||!x.good.includes(nm(x.answer||'')))e(z+' good must hold the normalised answer');(x.good||[]).forEach(g=>{if(g!==nm(g))e(z+' good not normalised: '+g)});for(const r of [...(x.re||[]),...(x.hints||[]).map(h=>h[0])])try{new RegExp(r)}catch(_){e(z+' bad regex '+r)}if(!str(x.why,15)||!AR.test(x.why))e(z+' why (Arabic explanation) missing');return}
   if(!Array.isArray(x.opts)||x.opts.length<3||x.opts.length>4)e(z+' opts 3-4');
   else{if(new Set(x.opts.map(o=>o.trim().toLowerCase())).size!==x.opts.length)e(z+' duplicate opts');if(x.opts.some(o=>!str(o)||AR.test(o)))e(z+' opt empty/arabic');
    if(!Number.isInteger(x.a)||x.a<0||x.a>=x.opts.length)e(z+' bad a');else cnt[x.a]++;
    const lens=x.opts.map(o=>o.length),mx=Math.max(...lens);if(lens[x.a]===mx&&lens.filter(l=>l===mx).length===1&&mx>lens.reduce((s,l)=>s+l,0)/lens.length*1.4)w(z+' correct answer is clearly longest');}
   if(!str(x.why,15)||!AR.test(x.why))e(z+' why (Arabic explanation) missing');
   if(/_{2,}/.test(x.stem||'')===false&&!/\?$|:$/.test((x.stem||'').trim()))w(z+' stem has no blank ___ and is not a question');
  });
  if(Math.max(...cnt)>4)w('answer position skew '+cnt.join(','));}
 const txt=JSON.stringify(L);if(/\[\[(?!")[^\]]*[؀-ۿ][^\]]*\]\]/.test(txt))e('[[ ]] must wrap English only');
});
console.log(`lessons ${n}, quiz items ${q}`);
if(warn.length)console.log('WARN\n'+warn.join('\n'));
if(errs.length){console.log('ERRORS\n'+errs.join('\n'));process.exit(1)}else console.log('OK');
