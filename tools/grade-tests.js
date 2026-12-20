// Grading regression tests: node tools/grade-tests.js [slice…]  (needs Playwright)
// Extra cases live in tools/cases/<slice>.json:
//  {"chat":[[ep,stageId,text,ok]],"type":[[ep,stepKey,text,ok]],"speak":[[ep,stepKey,text,ok]],"clarify":[[ep,stepKey,text,ok]],
//   "gram":[[lessonId,quizIndex,text,ok]],"end":[[level,itemIndex,text,ok]]}
// With slice names as arguments only those files run (the built-in cases are skipped).
const {chromium}=require('playwright');const path=require('path');
const T=[ // [episode, stage id, text, expect correct?, expect extra stages chained (optional)]
 ['l1','name',"I'm Ali.",true],['l1','name','My name is Sara',true],['l1','name','call me Noor',true],['l1','name',"I'm from Egypt",false],['l1','name',"I'm yesterday",false],
 ['l1','country',"I'm from Egypt.",true],['l1','country','I come from Egypt.',true],['l1','country','I am from Saudi Arabia',true],["l1",'country',"I'm originally from Jordan",true],
 ['l1','country',"I'm from yesterday.",false],['l1','country',"I'm from today",false],['l1','country',"I'm from home",false],['l1','country',"I'm from Egyptian",false],['l1','country','من مصر',false],['l1','country','Egypt',false],
 ['l1','name',"Hi, I'm Ali. I'm from Gaza.",true,1],
 ['l2','feel',"I'm good, thanks. How about you?",true,1],['l2','feel',"I'm fine, thank you. And you?",true,1],['l2','feel',"I'm doing well",true,0],['l2','feel',"I am very happy",true,0],['l2','feel','fine',false],
 ['l2','ask','And yourself?',true],['l2','ask','How are you?',true],
 ['l3','drink','A coffee, please.',true,0],['l3','drink','Tea and a cake please',true,1],['l3','drink','A coffee please, thanks',true,0],
 ['l4','from','My family is from Egypt.',true],['l4','from','My family is from tomorrow',false],['l4','from','They are from Jordanian',false],
 ['l6','time','At nine o\'clock.',true],['l8','go','I take the bus.',true],
 ['a2e1','where','I went to the beach.',true],
 ['b1e3','sorry','Sorry.',false],['b1e3','sorry',"I'm really sorry about the mistake, Noor.",true],
 ['c1e6','reassure','Of course.',false],['c1e6','reassure','Of course. When I first arrived, I felt the same.',true], // review 2026-12: place names, meaning-right/target-form, off-question guard, contractions
 ['l1','country',"I'm from New York",true],['l1','country',"I'm from Great Britain",true],['l1','country',"I'm from new",false],['l1','country',"I'm Egyptian",false],
 ['l1','country',"I'm from Egypt. Nice to meet you too!",true],['l1','country','im from egypt',true],['l1','country',"I'M FROM EGYPT!",true],['l1','name',"I'm called Ahmed",true],
 ['l2','feel',"I'm not bad",true],['l4','job',"He's retired",true],['l4','job',"He's doctor",false],['l4','job',"She's an English teacher.",true],
 ['l8','up','I get up at seven.',true],['l8','up','seven',true],['l8','up','I have two brothers.',false],
 ['b1e6','lanterns',"They're made by local schoolchildren.",true],
 ['c1e3','future','What I want to do next is eat a very big pizza with my brother.',false],['c1e3','future','What we want to do next is train fifty new volunteers.',true],
];
const TS=[ // [episode, text, accepted?] for the episode's first type step
 ['l1','Nice to meet you',true],["l1","It's nice to meet you.",true],['l1','Pleased to meet you!',true],['l1','NICE TO MEET YOU',true],['l1','its nice to meet you',true],['l1','Nice to meet you, Omar.',true],
 ['l1','nice to meet u',false],['l1','Nice to see you',false],
 ['l2',"I'm fine, thanks. And you?",true],['l2',"I'm good, thanks. How about you?",true],['l2','im fine thanks',true],['l2','Fine, thanks',false],
 ['l8','I go to university by bus every day',true],['l8','I go by the bus',false],
];
const TY=[['nice to meet you',"It's nice to meet you.",true],['nice to meet you',"It is nice to meet you too!",true],['nice to meet you','Nice meeting you',true],['nice to meet you','Nice to see you',false],
 ['fine',"I am good, thank you",true],['fine',"I'm doing well, thanks.",true],['fine',"I'm fine",false]];
const fs=require('fs'),CD=path.join(__dirname,'cases'),want=process.argv.slice(2);
const X=[];for(const f of fs.existsSync(CD)?fs.readdirSync(CD).filter(f=>f.endsWith('.json')).sort():[]){const sl=f.replace(/\.json$/,'');if(want.length&&!want.includes(sl))continue;
 const j=JSON.parse(fs.readFileSync(path.join(CD,f),'utf8'));for(const k of ['chat','type','speak','clarify','gram','end'])for(const c of j[k]||[])X.push([sl,k,...c])}
(async()=>{const b=await chromium.launch();const p=await b.newPage();
 await p.goto('file://'+path.resolve(__dirname,'../index.html'));await p.waitForFunction(()=>window.__T);
 const res=await p.evaluate(({T,TY,TS})=>{const E=CONTENT.eps,out=[];
  const chat=id=>{const e=E[id];for(const s of e.steps)if(s.t==='chat')return[e,s.bot]};
  for(const [ep,sid,text,ok,more] of T){const [e,bot]=chat(ep);const k=bot.stages.findIndex(x=>x.id===sid);const r=__T.scripted(bot,bot.stages[k],text,0,e.lvl);
   const ch=r.correct&&r.at&&/^A[12]$/.test(e.lvl)?__T.chain(bot,k+1,text,r.at[1]).length:0;
   const pass=r.correct===ok&&(more==null||ch===more);out.push({pass,ep,sid,text,got:r.correct,ch,reply:r.reply,hint:r.hint_ar})}
  const l1=E.l1.steps.find(s=>s.t==='type'&&/Nice/.test(s.label)),l2=E.l2.steps.find(s=>s.t==='type'&&/fine/.test(s.label))||E.l1.steps.find(s=>s.t==='type'&&/fine/.test(s.label));
  for(const [w,text,ok] of TY){const s=w==='fine'?l2:l1;const got=s.good.map(__T.canon).includes(__T.canon(text));out.push({pass:got===ok,ep:'type',sid:w,text,got})}
  for(const [ep,text,ok] of TS){const s=E[ep].steps.find(x=>x.t==='type');const got=s.good.map(__T.canonT).includes(__T.canonT(text));out.push({pass:got===ok,ep,sid:'type',text,got})}
  // class: every type step accepts its own answer typed without apostrophes, in capitals, and without punctuation
  let n=0,bad=[];for(const e of Object.values(E))e.steps.forEach((s,i)=>{if(s.t!=='type')return;n++;const G=s.good.map(__T.canonT);
   for(const v of [s.answer.replace(/'/g,''),s.answer.toUpperCase(),s.answer.toLowerCase().replace(/[.,!?]/g,'')])if(!G.includes(__T.canonT(v)))bad.push(e.id+':'+i+' '+v)});
  out.push({pass:!bad.length,ep:'class',sid:n+' type steps × 3 surface forms',text:bad.join(' ; '),got:!bad.length});
  return out},want.length?{T:[],TY:[],TS:[]}:{T,TY,TS});
 if(want.length)res.pop();
 res.push(...await p.evaluate(X=>{const E=CONTENT.eps,out=[],rx=s=>new RegExp(s,'i');
  for(const [sl,k,a,b,text,ok] of X){let got=null,reply='',hint='';try{
    if(k==='chat'){const e=E[a];let bot,st;for(const s of e.steps)if(s.t==='chat'){const x=s.bot.stages.find(y=>y.id===b);if(x){bot=s.bot;st=x}}
     if(!st)throw new Error('no stage '+b);const r=__T.scripted(bot,st,text,0,e.lvl);got=r.correct;reply=r.reply;hint=r.hint_ar}
    else if(k==='type'){const s=E[a].steps.find(x=>x.t==='type'&&x.key===b);if(!s)throw new Error('no type step '+b);got=__T.typeOk(s,text)}
    else if(k==='speak'){const s=E[a].steps.find(x=>x.t==='speak'&&x.key===b);if(!s)throw new Error('no speak step '+b);const v=__T.norm(text);got=(s.need||[]).every(([re])=>rx(re).test(v))}
    else if(k==='clarify'){const s=E[a].steps.find(x=>x.t==='clarify'&&(x.key===b||b==null));if(!s)throw new Error('no clarify step');const v=__T.norm(text);got=(/\?\s*$/.test(text)||/^(what|when|where|who|which|how|why|do|does|did|is|are|can|could|would|will|should|have|has)\b/.test(v))&&rx(s.ask).test(v)}
    else if(k==='gram'){const it=CONTENT.grammar.lessons.find(l=>l.id===a).quiz[b];if(!it||it.kind!=='type')throw new Error('not a typed item');got=__T.typeOk(it,text)}
    else if(k==='end'){const it=CONTENT.tests.levels[a].items[b];if(!it||it.kind!=='type')throw new Error('not a typed item');got=__T.typeOk(it,text)}
   }catch(err){reply=String(err.message)}
   out.push({pass:got===ok,ep:sl+'/'+k+' '+a,sid:String(b),text,got,reply,hint})}
  return out},X));
 let f=0;for(const r of res){if(!r.pass)f++;console.log((r.pass?'PASS':'FAIL'),r.ep,r.sid,JSON.stringify(r.text),'→',r.got,r.ch!=null?'chain '+r.ch:'',r.pass?'':(r.reply||'')+' | '+(r.hint||''))}
 console.log(`\n${res.length-f}/${res.length} passed`);await b.close();process.exit(f?1:0)})();
