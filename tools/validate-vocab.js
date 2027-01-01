/* Checks the vocabulary bank. Run: node tools/validate-vocab.js js/c-vocab-*.js
   It also loads the other content files so that every `art` key can be checked against the icons that exist. */
const fs=require('fs'),path=require('path');
const files=process.argv.slice(2);if(!files.length){console.error('usage: node tools/validate-vocab.js js/c-vocab-*.js');process.exit(2)}
global.window={};
const dir=path.resolve(__dirname,'../js');
for(const f of fs.readdirSync(dir).filter(x=>/^c-/.test(x)&&!/^c-(audio|vocab)/.test(x)))try{new Function('window',fs.readFileSync(path.join(dir,f),'utf8'))(window)}catch(e){}
for(const f of files)new Function('window',fs.readFileSync(f,'utf8'))(window);
const C=window.CONTENT,T=((C.vocab||{}).topics)||[];
let errs=0;const E=(w,m)=>{errs++;console.log('ERROR '+w+': '+m)};
const AR=/[\u0600-\u06FF]/,EN=/^[A-Za-z][A-Za-z' -]*$/,str=x=>typeof x==='string'&&x.trim().length>0;
const ids=new Set(),seenEn=new Map();let n=0;
for(const t of T){
 const id=t&&t.id;if(!/^v-(a1|a2|b1|b2|c1)-\d\d$/.test(id||'')){E(String(id),'bad topic id');continue}
 if(ids.has(id))E(id,'duplicate topic id');ids.add(id);
 if(!['A1','A2','B1','B2','C1'].includes(t.lvl)||id.slice(2,4)!==t.lvl.toLowerCase())E(id,'lvl does not match the id');
 if(!str(t.ar)||!AR.test(t.ar))E(id,'ar must be an Arabic title');
 if(!str(t.en)||AR.test(t.en))E(id,'en must be an English title');
 const W=t.words;if(!Array.isArray(W)||W.length<6||W.length>12){E(id,'needs 6 to 12 words');continue}
 const ars=new Set();
 W.forEach((w,i)=>{const at=id+'#'+i+'('+(w&&w.en)+')';n++;
  if(!w||!str(w.en)||!EN.test(w.en)||w.en!==w.en.toLowerCase()){E(at,'en must be a lowercase English word or phrase');return}
  if(seenEn.has(w.en))E(at,'word already in '+seenEn.get(w.en));seenEn.set(w.en,id);
  if(!str(w.ar)||!AR.test(w.ar)||/[A-Za-z]/.test(w.ar))E(at,'ar must be Arabic only');
  if(ars.has(w.ar))E(at,'two words of the topic share the meaning '+w.ar);ars.add(w.ar);
  if(!str(w.ex)||AR.test(w.ex)||!/[.!?]$/.test(w.ex))E(at,'ex must be an English sentence with end punctuation');
  else{const stem=w.en.replace(/e$/,''),re=new RegExp('(^|[^a-z])'+stem.replace(/[-' ]/g,m=>'\\'+m).replace(/\\ /g,' ')+'[a-z]{0,3}($|[^a-z])','i');if(!re.test(w.ex))E(at,'ex does not contain the word')}
  if(str(w.ex)&&w.ex.split(/\s+/).length>9)E(at,'ex is longer than 9 words');
  if(!str(w.exAr)||!AR.test(w.exAr))E(at,'exAr must be the Arabic translation of ex');
  if(w.art!=null&&!(C.art&&C.art[w.art]))E(at,'unknown art '+w.art);
  if(w.sw!=null&&!/^#[0-9a-f]{6}$/.test(w.sw))E(at,'sw must be a #rrggbb colour');
  if(w.art!=null&&w.sw!=null)E(at,'art and sw together');
  if(w.alt!=null&&!(Array.isArray(w.alt)&&w.alt.length&&w.alt.every(a=>str(a)&&EN.test(a)&&a!==w.en)))E(at,'alt must list other accepted spellings');
  for(const k of Object.keys(w))if(!['en','ar','ex','exAr','art','sw','alt'].includes(k))E(at,'unknown field '+k);
 });
}
const per={};T.forEach(t=>{per[t.lvl]=per[t.lvl]||[0,0];per[t.lvl][0]++;per[t.lvl][1]+=(t.words||[]).length});
console.log('checked '+T.length+' topics, '+n+' words: '+Object.entries(per).map(([l,[a,b]])=>l+' '+a+' topics / '+b+' words').join(', '));
console.log(errs?errs+' errors':'OK');process.exit(errs?1:0);
