// Grading regression tests: node tools/grade-tests.js  (needs Playwright)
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
 ['c1e6','reassure','Of course.',false],['c1e6','reassure','Of course. When I first arrived, I felt the same.',true],
];
const TY=[['nice to meet you',"It's nice to meet you.",true],['nice to meet you',"It is nice to meet you too!",true],['nice to meet you','Nice meeting you',true],['nice to meet you','Nice to see you',false],
 ['fine',"I am good, thank you",true],['fine',"I'm doing well, thanks.",true],['fine',"I'm fine",false]];
(async()=>{const b=await chromium.launch();const p=await b.newPage();
 await p.goto('file://'+path.resolve(__dirname,'../index.html'));await p.waitForFunction(()=>window.__T);
 const res=await p.evaluate(({T,TY})=>{const E=CONTENT.eps,out=[];
  const chat=id=>{const e=E[id];for(const s of e.steps)if(s.t==='chat')return[e,s.bot]};
  for(const [ep,sid,text,ok,more] of T){const [e,bot]=chat(ep);const k=bot.stages.findIndex(x=>x.id===sid);const r=__T.scripted(bot,bot.stages[k],text,0,e.lvl);
   const ch=r.correct&&r.at&&/^A[12]$/.test(e.lvl)?__T.chain(bot,k+1,text,r.at[1]).length:0;
   const pass=r.correct===ok&&(more==null||ch===more);out.push({pass,ep,sid,text,got:r.correct,ch,reply:r.reply,hint:r.hint_ar})}
  const l1=E.l1.steps.find(s=>s.t==='type'&&/Nice/.test(s.label)),l2=E.l2.steps.find(s=>s.t==='type'&&/fine/.test(s.label))||E.l1.steps.find(s=>s.t==='type'&&/fine/.test(s.label));
  for(const [w,text,ok] of TY){const s=w==='fine'?l2:l1;const got=s.good.map(__T.canon).includes(__T.canon(text));out.push({pass:got===ok,ep:'type',sid:w,text,got})}
  return out},{T,TY});
 let f=0;for(const r of res){if(!r.pass)f++;console.log((r.pass?'PASS':'FAIL'),r.ep,r.sid,JSON.stringify(r.text),'→',r.got,r.ch!=null?'chain '+r.ch:'',r.pass?'':(r.reply||'')+' | '+(r.hint||''))}
 console.log(`\n${res.length-f}/${res.length} passed`);await b.close();process.exit(f?1:0)})();
