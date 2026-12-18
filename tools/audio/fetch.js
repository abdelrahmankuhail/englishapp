/* Downloads generated takes into audio/ and rebuilds js/c-audio.js.
   Input: a text file, one clip per line: <clip-file> <session_id> <generation_id> <signature> [expires]
   (the parts of the ElevenLabs media url: elevenlabsusercontent.com/database/workspace/<ws>/content_generation/<session>/<generation>/content.mp3?Expires=..&Signature=..)
   Run: node tools/audio/fetch.js <list.txt> --ws=<workspace id> [--expires=<unix>]
   Each take is re-encoded to mono MP3 64 kbps, which keeps speech clear at half the size. */
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const {ROOT}=require('./clips');
const args=process.argv.slice(2),opt=k=>(args.find(a=>a.startsWith('--'+k+'='))||'').split('=').slice(1).join('=');
const list=args.find(a=>!a.startsWith('--')),ws=opt('ws'),exp0=opt('expires');
if(!list||!/^[0-9a-f]{32}$/.test(ws)){console.error('Usage: node tools/audio/fetch.js <list.txt> --ws=<workspace id> [--expires=<unix>]');process.exit(1)}
const dir=path.join(ROOT,'audio'),tmp=fs.mkdtempSync(path.join(require('os').tmpdir(),'aud-'));fs.mkdirSync(dir,{recursive:true});
let ok=0,bad=[];
for(const line of fs.readFileSync(list,'utf8').split('\n').map(l=>l.trim()).filter(Boolean)){
 const [f,sid,gid,sig,exp=exp0]=line.split(/\s+/);
 if(!/^[0-9a-f]{8}$/.test(f)||!/^\w{10,40}$/.test(sid)||!/^\w{10,40}$/.test(gid)||!sig||!/^\d+$/.test(exp)){bad.push(line+' (format)');continue}
 const url=`https://elevenlabsusercontent.com/database/workspace/${ws}/content_generation/${sid}/${gid}/content.mp3?Expires=${exp}&KeyName=assets-cdn-key-1&Signature=${encodeURIComponent(sig).replace(/%3D/g,'=')}`;
 const raw=path.join(tmp,f+'.raw.mp3'),out=path.join(dir,f+'.mp3');
 try{execFileSync('curl',['-sS','-f','-o',raw,url]);
  execFileSync('ffmpeg',['-loglevel','error','-y','-i',raw,'-ac','1','-ar','44100','-b:a','64k','-map_metadata','-1',out]);ok++}
 catch(e){bad.push(f+' ('+String(e.message).split('\n')[0].slice(0,120)+')')}
}
require('./manifest');
console.log(`downloaded ${ok}`+(bad.length?`, failed ${bad.length}:\n `+bad.join('\n '):''));
process.exit(bad.length?1:0);
