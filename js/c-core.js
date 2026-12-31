/* Core content: cast, built-in art, episodes 1–2 */
window.CONTENT=window.CONTENT||{eps:{},art:{},cast:{},tests:{}};
var CONTENT=window.CONTENT;
(()=>{
const INK='#1C2430';
Object.assign(CONTENT.cast,{
 a:{name:'سارة',en:'Sara',body:'#C9627A',hair:'#3D405B',skin:'#E8B894',style:'long',voice:'airy'},
 b:{name:'عمر',en:'Omar',body:'#3D5A80',hair:'#2B2D42',skin:'#B9845E',style:'short',voice:'rounded'},
 c:{name:'لينا',en:'Lina',body:'#81B29A',hair:'#8C5A3C',skin:'#F0C9A6',style:'bun',voice:'airy'}
});

function starPts(cx,cy,R,r,n){const p=[];for(let k=0;k<n*2;k++){const a=(-90+k*180/n)*Math.PI/180,q=k%2?r:R;p.push((cx+q*Math.cos(a)).toFixed(1)+','+(cy+q*Math.sin(a)).toFixed(1))}return p.join(' ')}
function pentagram(cx,cy,R){const v=[];for(let k=0;k<5;k++){const a=(-90+k*72)*Math.PI/180;v.push((cx+R*Math.cos(a)).toFixed(1)+' '+(cy+R*Math.sin(a)).toFixed(1))}return 'M'+[0,2,4,1,3].map(i=>v[i]).join('L')+'Z'}
let uid=0;
function flag(c){
 const id='fl'+(++uid),st3=(a,b,d)=>`<rect width="96" height="22" fill="${a}"/><rect y="21" width="96" height="22" fill="${b}"/><rect y="42" width="96" height="22" fill="${d}"/>`;
 const B={
  jo:`${st3('#111','#fff','#007A3D')}<path d="M0 0L50 32L0 64Z" fill="#CE1126"/><polygon points="${starPts(17,32,7,3,7)}" fill="#fff"/>`,
  eg:`${st3('#CE1126','#fff','#111')}<path d="M48 24c-2.5 0-4 1.6-4.2 3.4L38 25l2.6 5.4L38 33h5.6l1 5.5h6.8l1-5.5H58l-2.6-2.6L58 25l-5.8 2.4C52 25.6 50.5 24 48 24z" fill="#C09300"/>`,
  ma:`<rect width="96" height="64" fill="#C1272D"/><path d="${pentagram(48,33,15)}" fill="none" stroke="#006233" stroke-width="3.2" stroke-linejoin="round"/>`,
  tn:`<rect width="96" height="64" fill="#E70013"/><circle cx="48" cy="32" r="16" fill="#fff"/><circle cx="47" cy="32" r="12" fill="#E70013"/><circle cx="50.5" cy="32" r="9.6" fill="#fff"/><polygon points="${starPts(52,32,7,2.8,5)}" fill="#E70013"/>`,
  ae:`${st3('#00732F','#fff','#111')}<rect width="26" height="64" fill="#FF0000"/>`,
  ca:`<rect width="96" height="64" fill="#fff"/><rect width="24" height="64" fill="#D52B1E"/><rect x="72" width="24" height="64" fill="#D52B1E"/><path d="M48 14L51 20L55 18L54 27L60 22L59 26L64 25L61 31L63 33L55 38L56 42L49 40V48H47V40L40 42L41 38L33 33L35 31L32 25L37 26L36 22L42 27L41 18L45 20Z" fill="#D52B1E"/>`
 };
 return `<svg viewBox="0 0 96 64" aria-hidden="true" style="direction:ltr"><defs><clipPath id="${id}"><rect width="96" height="64" rx="9"/></clipPath></defs><g clip-path="url(#${id})">${B[c]}</g><rect x="1" y="1" width="94" height="62" rx="8.5" fill="none" stroke="${INK}" stroke-opacity=".15" stroke-width="2"/></svg>`;
}
['jo','eg','ma','tn','ae','ca'].forEach(c=>CONTENT.art['flag:'+c]=()=>flag(c));

const S=`stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"`;
const FACE={
 happy:['#A8D5BA',`<path d="M34 47q5-6 10 0M56 47q5-6 10 0" ${S}/><path d="M36 62q14 14 28 0" ${S}/>`],
 tired:['#B8B3D9',`<path d="M33 49h11M56 49h11" ${S}/><circle cx="50" cy="68" r="5" fill="${INK}"/><path d="M72 16h9l-9 9h9" ${S}/>`],
 hungry:['#E8B4C0',`<circle cx="39" cy="47" r="4" fill="${INK}"/><circle cx="61" cy="47" r="4" fill="${INK}"/><path d="M54 64v6a4 4 0 008 0v-6z" fill="#C9627A"/><path d="M36 64h28" ${S}/>`],
 sad:['#9CC3D5',`<circle cx="39" cy="49" r="4" fill="${INK}"/><circle cx="61" cy="49" r="4" fill="${INK}"/><path d="M38 70q12-10 24 0" ${S}/>`]
};
Object.keys(FACE).forEach(k=>CONTENT.art['face:'+k]=()=>`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="54" r="38" fill="${FACE[k][0]}"/>${FACE[k][1]}</svg>`);

Object.assign(CONTENT.art,{
 pear:()=>`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M52 16q2-8 9-9" fill="none" stroke="#8C5A3C" stroke-width="4" stroke-linecap="round"/><path d="M56 15q13-9 22 2q-12 8-22-2z" fill="#81B29A"/><path d="M50 18c-9 0-10 12-14 21-3 8-14 16-14 32 0 14 12 24 28 24s28-10 28-24c0-16-11-24-14-32-4-9-5-21-14-21z" fill="#C8D879"/></svg>`,
 bear:()=>`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="25" cy="30" r="12" fill="#8C5A3C"/><circle cx="75" cy="30" r="12" fill="#8C5A3C"/><circle cx="50" cy="57" r="33" fill="#8C5A3C"/><ellipse cx="50" cy="68" rx="15" ry="11" fill="#B8B3D9"/><ellipse cx="50" cy="63" rx="5.5" ry="4" fill="${INK}"/><circle cx="38" cy="51" r="3.6" fill="${INK}"/><circle cx="62" cy="51" r="3.6" fill="${INK}"/></svg>`,
 fan:()=>`<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="46" y="68" width="8" height="18" fill="#3D405B"/><ellipse cx="50" cy="88" rx="22" ry="6" fill="#3D405B"/><circle cx="50" cy="40" r="32" fill="#E8EEF5"/><circle cx="50" cy="40" r="31" fill="none" stroke="#3D405B" stroke-width="3"/><g fill="#3D5A80">${[0,120,240].map(a=>`<path transform="rotate(${a} 50 40)" d="M50 40c-5-10-3-22 6-25 9 1 9 15-6 25z"/>`).join('')}</g><circle cx="50" cy="40" r="5.5" fill="#3D405B"/></svg>`,
 van:()=>`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M8 66V40q0-10 10-10h44q6 0 10 5l14 16q6 4 6 10v5z" fill="#B8B3D9"/><path d="M64 36l13 15H64z" fill="#9CC3D5"/><rect x="18" y="38" width="16" height="13" rx="3" fill="#9CC3D5"/><rect x="40" y="38" width="16" height="13" rx="3" fill="#9CC3D5"/><rect x="6" y="58" width="88" height="10" rx="4" fill="#3D5A80"/><circle cx="28" cy="71" r="10" fill="#3D405B"/><circle cx="28" cy="71" r="4" fill="#E8EEF5"/><circle cx="72" cy="71" r="10" fill="#3D405B"/><circle cx="72" cy="71" r="4" fill="#E8EEF5"/></svg>`
});

const TIP_P='صوت [[P]] غير موجود في العربية. ضع يدك أمام فمك: مع [[P]] تشعر بنفخة هواء، ومع [[B]] لا تشعر بها.';
const TIP_V='صوت [[V]] غير موجود في العربية. ضع أسنانك العليا على شفتك السفلى كما تنطق «ف»، ثم شغّل صوتك حتى تهتز شفتك.';
const FEEL="\\b(?:i'm|i am|i feel)\\s+(?:very\\s+|so\\s+|really\\s+|pretty\\s+|quite\\s+|a little\\s+|a bit\\s+)?(not bad|so so|all right|(?:not (?:so |very |too )?)?(?:fine|good|great|ok|okay|well|alright|tired|happy|hungry|sad|sleepy|bored|excellent|awesome|amazing|wonderful|fantastic|excited|nervous|sick|ill|stressed|worried|bad|terrible|exhausted))\\b";
/* a place name: up to five words, stopping at a word that starts a new clause ("I'm from Egypt. Nice to meet you!") */
/* what the microphone writes when it hears "I'm great": "I'm a great" and "immigrate" are the same spoken sentence */
const FEEL_HEARD="(?:"+FEEL.replace("(?:very\\s+|","(?:a\\s+|very\\s+|")+"|\\bimmigrate\\b)";
const FROM="\\b(?:i'm|i am)\\s+from\\s+((?:uk|us|[a-z']{3,})(?: (?!(?:and|but|nice|what|how|i|i'm|it|it's|my|where|thanks|thank|pleased|glad|happy|so|too|in|is|are|you|we|he|she|they|a|an|who|do|can|because|now|also|with|not|near|see|bye|goodbye|have|ok|okay|yes|no|this|that|there|here|please|sorry|great|wow|by|at|on|for|to|like|just|really|very|your|me|then|sir|hi|hello)\\b)[a-z']+){0,4})";
/* the errors Arabic speakers make with "I'm from X": no verb, misspelt from, the Arabic name of the country */
const FROM_BAD=[["\\b(?:i|me) (?:am )?(?:form|frm|fram|frome)\\b|\\bi'm (?:form|frm|fram|frome)\\b",'انتبه للتهجئة: [[from]].'],['\\b(?:i|me) from\\b','ينقص الفعل [[am]]: نقول [[I’m from Egypt]]، ولا نقول [[I from Egypt]].'],['\\bfrom (?:al |el )?(?:masr|misr|urdun|ordon|suriya|sooria|souria|yaman|maghrib|jazair|jazayer|saudia|emarat|imarat|lubnan|falastin|filastin|saudi(?! arabia))\\b','اكتب اسم بلدك كما يُكتب بالإنجليزية: [[Egypt]]، [[Jordan]]، [[Syria]]، [[Yemen]]، [[Morocco]]، [[Algeria]]، [[Saudi Arabia]]، [[Lebanon]]، [[Palestine]].']];
/* «أنا بخير، شكراً»: the type step compares whole sentences, so every natural variant is listed */
const FINE=[];
for(const a of ['fine','good','well','very well','ok','okay','all right','alright'])
 for(const t of ['thanks','thank you','thanks a lot','thank you very much','thank you so much'])
  for(const e of ['',' omar',' and you',' how about you',' what about you',' how are you'])FINE.push("i'm "+a+' '+t+e);

Object.assign(CONTENT.eps,{
 l1:{id:'l1',n:1,section:'adult',lvl:'A1',title:'التعرف على سارة وعمر',blurb:'يومك الأول في المدينة: تلتقي سارة، ثم صديقها عمر.',
  hero:{left:'a',right:'b',lm:'wave',rm:'',b1:"Hi! I'm Sara.",b2:'Nice to meet you!',label:'سارة وعمر يتعارفان في المدينة'},
  skills:[['أن تعرّف بنفسك',"I'm Sara."],['أن تقول من أين أنت',"I'm from Egypt."],['أن تحيّي من تقابله أول مرة','Nice to meet you.'],['أن تسأل غيرك من أين هو','Where are you from?'],['أن تميّز بين صوتين متشابهين','pear · bear']],
  tease:'غداً أول يوم لك في الجامعة. عمر لم ينم جيداً… وفي الصف طالبة جديدة لا يعرفها أحد.',
  steps:[
   {t:'present',ctx:'قبل أن تبدأ: أربع جمل ستسمعها اليوم من سارة وعمر.',title:"[[I'm]] = [[I am]]",ex:[
    {who:'a',en:"Hi! I'm Sara.",ar:'مرحباً! أنا سارة.'},
    {who:'a',en:"I'm from Egypt.",ar:'أنا من مصر.'},
    {who:'b',en:"I'm from Jordan. And you?",ar:'أنا من الأردن. وأنت؟'},
    {who:'b',en:'Nice to meet you.',ar:'تشرفت بمعرفتك.'}],
    rule:"[[I'm]] اختصار [[I am]]. بعدها اسمك: [[I'm Sara.]] ومع [[from]] بلدك: [[I'm from Egypt.]]",
    vs:"في العربية نقول «أنا سارة» بلا فعل. في الإنجليزية لا بد من [[am]]: [[I am Sara]]، ولا نقول [[I Sara]]."},
   {t:'reply',ctx:'يومك الأول في المدينة. فتاة مبتسمة تقترب منك.',q:'كيف ترد على سارة؟',who:'a',mood:'wave',en:"Hi! I'm Sara. What's your name?",opts:["I'm Ahmed.","I'm from Egypt.",'Good night.'],a:0,
    react:{mood:'smile',en:'Nice to meet you, Ahmed!',ar:'تشرفت بمعرفتك يا أحمد!'},
    hint:"سارة تسألك عن اسمك: [[What's your name?]] اختر الرد الذي فيه اسم.",ok:"[[I'm]] اختصار [[I am]]: «أنا» ومعها الفعل [[am]]. في آخر الحلقة ستقولها باسمك أنت."},
   {t:'match',ctx:'هذه كلمات قالتها سارة. هل تعرف معانيها؟',q:'طابق كل عبارة بمعناها',key:'m',label:'معاني كلمات التعارف',pairs:[['Hi','مرحباً'],["I'm",'أنا (I am)'],['from','من'],['Nice to meet you','تشرفت بمعرفتك']],ok:'صرت تعرف أهم كلمات التعارف.'},
   {t:'pick',ctx:'سارة تخبرك من أين هي.',q:'من أين سارة؟',key:'p',label:'جملة I’m from مع اسم البلد',who:'a',en:"I'm from Egypt.",opts:[{art:'flag:eg',label:'مصر'},{art:'flag:tn',label:'تونس'},{art:'flag:ae',label:'الإمارات'}],a:0,
    hint:'[[from]] تعني «من»، وبعدها اسم البلد. استمع مرة أخرى إلى الكلمة الأخيرة.',ok:"[[I'm from Egypt.]] = أنا من مصر."},
   {t:'dialog',ctx:'يصل عمر، صديق سارة. استمع إليهما.',q:'من أين عمر؟',key:'d',label:'فهم الحوار',lines:[
    {who:'a',en:"Hi! I'm Sara.",ar:'مرحباً! أنا سارة.'},
    {who:'b',en:"Hello, Sara. I'm Omar. Nice to meet you.",ar:'أهلاً يا سارة. أنا عمر. تشرفت بمعرفتك.'},
    {who:'a',en:'Nice to meet you too. Where are you from?',ar:'وأنا أيضاً. من أين أنت؟'},
    {who:'b',en:"I'm from Jordan. And you?",ar:'أنا من الأردن. وأنتِ؟'},
    {who:'a',en:"I'm from Egypt.",ar:'أنا من مصر.'}],
    opts:[{art:'flag:jo',label:'الأردن'},{art:'flag:eg',label:'مصر'},{art:'flag:ma',label:'المغرب'}],a:0,
    hint:'ابحث في الحوار عن جملة عمر التي فيها [[from]].',ok:"قال عمر: [[I'm from Jordan.]] أي: أنا من الأردن.",err:"قال عمر: [[I'm from Jordan.]] أي: أنا من الأردن. أما سارة فمن مصر."},
   {t:'build',ctx:'عمر يريد أن يخبرك من أين هو.',key:'b',label:'ترتيب جملة I’m from',who:'b',say:'رتّب جملة عمر: «أنا من الأردن.»',words:["I'm",'from','Jordan','Egypt','you'],answer:"I'm from Jordan",show:"I'm from Jordan.",
    hint:"ابدأ بـ [[I'm]] (أي [[I am]])، ثم [[from]] أي «من»، ثم البلد.",ok:"[[I'm]] = [[I am]]، ثم [[from]] أي «من»، ثم اسم البلد."},
   {t:'pair',at:9.5,ctx:'في السوق، تشير سارة إلى شيء وتقول كلمة واحدة.',q:'ماذا قالت سارة؟',key:'s',label:'التمييز بين صوتي P وB',words:[{en:'pear',ar:'كمثرى',art:'pear'},{en:'bear',ar:'دب',art:'bear'}],tip:TIP_P},
   {t:'build',ctx:'عمر يبتسم لك ويقول الجملة التي قالها لسارة.',key:'b2',label:'ترتيب Nice to meet you',who:'b',say:'رتّب ما قاله عمر: «تشرفت بمعرفتك.»',words:['Nice','to','meet','you','from','am'],answer:'Nice to meet you',show:'Nice to meet you.',
    hint:'تبدأ بـ [[Nice]] وتنتهي بـ [[you]]، وبينهما [[to meet]].',ok:'[[Nice to meet you.]] تقال عند أول لقاء فقط.'},
   {t:'type',ctx:'عمر يمد يده ليصافحك. هذا أول لقاء بينكما.',key:'w',label:'كتابة Nice to meet you',who:'b',say:'ماذا تقول لعمر وأنت تصافحه أول مرة؟ اكتبها بالإنجليزية.',re:["(?:(?:hi|hello|hey)(?: omar)? )?(?:it's |its |it is |i'm )?(?:very |so |really )?(?:nice|pleased|glad|good|great|happy|lovely) to meet you(?: too)?(?: omar)?"],good:['nice to meet you','nice to meet you too','pleased to meet you','glad to meet you','nice to meet you omar','nice to meet you too omar','hi omar nice to meet you','hello omar nice to meet you','hi nice to meet you','hello nice to meet you','good to meet you','great to meet you','happy to meet you','lovely to meet you','very nice to meet you','so nice to meet you','pleased to meet you too','glad to meet you too','pleased to meet you omar','glad to meet you omar',"i'm pleased to meet you","i'm glad to meet you","i'm happy to meet you",'its nice to meet you'],answer:'Nice to meet you.',ok:'تقولها عندما تتعرف على شخص لأول مرة.',
    hints:[['\\bto see you\\b','[[Nice to see you]] تقال لمن تعرفه من قبل. هذا أول لقاء، فاستعمل الفعل [[meet]].'],['\\bu\\b','قريب جداً! اكتب [[you]] كاملة بثلاثة أحرف.'],['\\btoo meet\\b','قريب جداً! [[too]] تعني «أيضاً». هنا نكتب [[to]] بحرف [[o]] واحد.'],['\\bmeat\\b','قريب جداً! انتبه لتهجئة [[meet]] بحرفي [[e]]. أما [[meat]] فتعني لحماً.'],['^(?!.*\\bto\\b).*nice.*meet','قريب جداً! تنقصك كلمة صغيرة بين [[Nice]] و[[meet]].'],['nice to meet(?! you\\b)','قريب جداً! من الذي تتشرف بمعرفته؟ أكمل الجملة بكلمة تعني «أنت».']],
    hint0:'قالها عمر لسارة عندما تعارفا. تبدأ بكلمة [[Nice]] وفيها أربع كلمات.'},
   {t:'match',ctx:'بعد قليل ستقول من أين أنت. هذه أسماء بلدان عربية بالإنجليزية.',q:'طابق كل بلد باسمه',key:'m2',label:'أسماء البلدان بالإنجليزية',pairs:[['Saudi Arabia','السعودية'],['Morocco','المغرب'],['Syria','سوريا'],['Yemen','اليمن']],ok:'وأيضاً: [[Egypt]] مصر، [[Jordan]] الأردن، [[Iraq]] العراق، [[Algeria]] الجزائر، [[Sudan]] السودان، [[Tunisia]] تونس، [[Palestine]] فلسطين، [[Lebanon]] لبنان.'},
   {t:'speak',ctx:'سارة تريد أن تسمع صوتك.',q:'عرّف بنفسك بصوتك',key:'k',label:'التعريف بنفسك بصوتك',model:"Hi, I'm Sara. I'm from Egypt.",note:'قل اسمك أنت وبلدك بدلاً من سارة ومصر.',
    need:[["\\b(i'm|i am|my name is)\\s+(?!from\\b)[a-z]","ابدأ بـ [[I'm]] ثم اسمك."],['\\bfrom\\s+[a-z]',"ثم قل [[I'm from]] واسم بلدك."]]},
   {t:'chat',ctx:'عمر يريد أن يتعرف عليك.',q:'تحدّث مع عمر',sub:'قل له اسمك، واسأله من أين هو، ثم قل له بلدك.',
    bot:{who:'b',start:["Hi! I'm Omar. What's your name?",'مرحباً! أنا عمر. ما اسمك؟'],
     goal:'the learner says their name in a full sentence ("I\'m X" or "My name is X"), asks you where you are from ("Where are you from?"), then says where they are from ("I\'m from X")',
     stages:[
      {id:'name',label:'قول اسمك في جملة كاملة',accept:"\\b(?:i'm called|my name is|my name's|i'm|i am)\\s+(?:(?:mr|mrs|ms|miss|dr)\\s+)?(?!(?:from|fine|good|great|ok|okay|well|tired|happy|sad|hungry|a|an|not|very|so|here|in|at|the|called|pleased|glad|sorry|new|really|just|also|doing|excited|nervous|sleepy|bored|sick|busy|ready)\\b)((?:abu|umm|um|abd|abdul|abdel|bin|ben|bint|al|el) (?:al |el )?(?!(?:and|from|i|i'm)\\b)[a-z']+|[a-z']+)",reply:'Nice to meet you, $1! Where are you from?',reply_ar:'تشرفت بمعرفتك يا $1! من أين أنت؟',hint:'جميل! قلها في جملة كاملة تبدأ بـ [[I’m]] ثم اسمك، كما فعلت مع سارة.',example:"I'm $1.",
       bad:[["^(?:(?:hi|hello)(?: omar)? )?(?:i|me) (?!am\\b)[a-z']+(?: [a-z']+)?$",'ينقص الفعل [[am]]: نقول [[I’m Ali]] أو [[I am Ali]]، ولا نقول [[I Ali]].'],['\\bmy name (?!is\\b)[a-z]','بعد [[My name]] تأتي [[is]]: [[My name is Ali.]]']]},
      {id:'country',label:'قول بلدك: I’m from',accept:FROM,reply:"$1? Cool!",reply_ar:'$1؟ رائع!',after:'دورك الآن: اسأل عمر من أين هو.',hint:'قلها كاملة: [[I’m from]] ثم اسم بلدك بالإنجليزية، مثل [[Egypt]] أو [[Iraq]] أو [[Saudi Arabia]].',example:"I'm from $1.",
       bad:FROM_BAD,react:[["^jordan$","Jordan? Really?","الأردن؟ حقاً؟"]]},
      {id:'ask',label:'السؤال: Where are you from?',accept:"\\b(where (?:are|r) (?:you|u) from|where're you from|where do you come from|and (?:you|u)|(?:how|what) about (?:you|u))\\b",reply:"I'm from Jordan. See you tomorrow at the university!",reply_ar:'أنا من الأردن. أراك غداً في الجامعة!',hint:'اسأله كما سألت سارة في الحوار: [[Where are you from?]] أو باختصار: [[And you?]]',example:'Where are you from?',
       bad:[['\\bwhere (?:you|u)\\b|\\bfrom where\\b','في السؤال تأتي [[are]] قبل [[you]]، و[[from]] في الآخر: [[Where are you from?]]'],['\\bwhere (?:is|am|do) (?:you|u)\\b(?! come)','مع [[you]] نستعمل [[are]]: [[Where are you from?]]'],['\\bwhere (?:are|r) (?:you|u)$','أكمل السؤال بكلمة [[from]] في آخره: [[Where are you from?]]']]}]}}
  ]},
 l2:{id:'l2',n:2,section:'adult',lvl:'A1',title:'أول يوم في الجامعة',blurb:'عمر متعب، وفي الصف طالبة جديدة من بلد بعيد.',
  hero:{left:'a',right:'b',lm:'smile',rm:'tired',b1:'Good morning!',b2:"I'm so tired…",label:'سارة وعمر أمام الجامعة في الصباح'},
  skills:[['أن تحيّي في الصباح','Good morning!'],['أن تسأل عن الحال وتجيب','How are you? · I’m fine, thanks.'],['أن تصف شعورك وتنفي',"I'm happy. I'm not tired."],['أن ترد على من يتعرف عليك','Nice to meet you too.']],
  tease:'بعد المحاضرة يدعوك عمر ولينا إلى المقهى… هل تستطيع أن تطلب قهوتك بالإنجليزية؟',
  steps:[
   {t:'present',ctx:'قبل أن تبدأ: هكذا تسأل عن الحال وتجيب.',title:"[[I'm]] + كلمة الحال",ex:[
    {who:'a',en:'Good morning! How are you?',ar:'صباح الخير! كيف حالك؟'},
    {who:'b',en:"I'm fine, thanks.",ar:'أنا بخير، شكراً.'},
    {who:'b',en:"I'm so tired!",ar:'أنا متعب جداً!'},
    {who:'a',en:"I'm happy!",ar:'أنا سعيدة!'},
    {who:'a',en:"I'm not tired.",ar:'لست متعبة.'}],
    rule:"بعد [[I'm]] تأتي كلمة الحال: [[I'm happy.]] وللنفي نضيف [[not]] بعدها: [[I'm not tired.]]",
    vs:"في العربية نقول «أنا متعب» بلا فعل. في الإنجليزية لا بد من [[am]]: [[I am tired]]، ولا نقول [[I tired]]."},
   {t:'reply',ctx:'صباح أول يوم في الجامعة. سارة تنتظرك عند البوابة.',q:'كيف ترد على سارة؟',who:'a',mood:'',en:'Good morning! How are you?',opts:["I'm fine, thanks.","I'm from Egypt.",'Good night.'],a:0,
    react:{mood:'smile',en:'Great! Welcome to the university!',ar:'رائع! أهلاً بك في الجامعة!'},
    hint:'سارة تسألك عن حالك: [[How are you?]] أي «كيف حالك؟». أحد الردود فيه كلمة «شكراً».',ok:"[[I'm fine, thanks.]] = أنا بخير، شكراً. أشهر رد على [[How are you?]]"},
   {t:'guess',ctx:'يصل عمر. انظر إليه واستمع.',q:'ماذا يقول عمر؟',who:'b',mood:'tired',en:"I'm so tired!",opts:['أنا متعب جداً!','أنا جائع جداً!','أنا سعيد جداً!'],a:0,
    hint:'انظر إلى عمر: رأسه مائل وهو يتثاءب. كيف يبدو؟',ok:'[[tired]] تعني «متعب»، و[[so]] هنا تعني «جداً».'},
   {t:'pick',ctx:'وسارة تخبرك عن حالها.',q:'أي وجه يناسب جملة سارة؟',key:'p',label:'كلمات الحال',who:'a',en:"I'm happy!",opts:[{art:'face:happy',label:'سعيدة'},{art:'face:sad',label:'حزينة'},{art:'face:hungry',label:'جائعة'},{art:'face:tired',label:'متعبة'}],a:0,
    hint:'[[happy]] عكس «حزين». أي وجه يبتسم؟',ok:'[[happy]] = سعيد. وباقي الوجوه: [[sad]] حزين، [[hungry]] جائع، [[tired]] متعب.'},
   {t:'match',ctx:'عبارات ستسمعها في الجامعة كل يوم.',q:'طابق كل عبارة بمعناها',key:'m',label:'عبارات التحية',pairs:[['Good morning','صباح الخير'],['How are you?','كيف حالك؟'],["I'm fine",'أنا بخير'],['See you later','أراك لاحقاً']],ok:'صار عندك ما تبدأ به أي محادثة وتنهيها.'},
   {t:'dialog',ctx:'في الصف، تجلس طالبة جديدة بجانب عمر.',q:'من أين لينا؟',key:'d',label:'فهم الحوار',lines:[
    {who:'c',en:"Good morning! I'm Lina. I'm new here.",ar:'صباح الخير! أنا لينا. أنا جديدة هنا.'},
    {who:'b',en:"Hi, Lina! I'm Omar. Nice to meet you.",ar:'أهلاً يا لينا! أنا عمر. تشرفت بمعرفتك.'},
    {who:'c',en:'Nice to meet you too. Where are you from?',ar:'وأنا أيضاً. من أين أنت؟'},
    {who:'b',en:"I'm from Jordan. And you?",ar:'أنا من الأردن. وأنتِ؟'},
    {who:'c',en:"I'm from Canada.",ar:'أنا من كندا.'}],
    opts:[{art:'flag:ca',label:'كندا'},{art:'flag:eg',label:'مصر'},{art:'flag:ma',label:'المغرب'}],a:0,
    hint:'ابحث في آخر جملة قالتها لينا عن [[from]].',ok:"قالت لينا: [[I'm from Canada.]] أي: أنا من كندا.",err:"قالت لينا: [[I'm from Canada.]] أي: أنا من كندا. أما عمر فمن الأردن."},
   {t:'build',ctx:'لينا تلتفت إليك وتقول: Nice to meet you!',key:'b',label:'الرد على Nice to meet you',who:'c',say:'ردّ على لينا: «وأنا أيضاً تشرفت بمعرفتك.»',words:['Nice','to','meet','you','too','from'],answer:'Nice to meet you too',show:'Nice to meet you too.',
    hint:'ابدأ بـ [[Nice]] وأنهِ الجملة بكلمة [[too]] أي «أيضاً».',ok:'[[too]] في آخر الجملة تعني «أيضاً».'},
   {t:'build',ctx:'عمر متعب اليوم. لينا تسألك: وأنت، هل أنت متعب؟',key:'b2',label:'النفي: I’m not',who:'c',say:'رتّب جوابك: «لست متعباً.»',words:["I'm",'not','tired','no','from'],answer:"I'm not tired",show:"I'm not tired.",
    hint:"ابدأ بـ [[I'm]]، ثم كلمة النفي [[not]]، ثم الحال.",ok:"للنفي نضع [[not]] بعد [[I'm]]: [[I'm not tired.]] أما [[no]] فهي جواب مستقل: [[No, I'm not tired.]]"},
   {t:'pair',at:9.5,ctx:'الأستاذ يقرأ كلمة مكتوبة على السبورة.',q:'ماذا قال الأستاذ؟',key:'s',label:'التمييز بين صوتي F وV',words:[{en:'fan',ar:'مروحة',art:'fan'},{en:'van',ar:'شاحنة صغيرة',art:'van'}],tip:TIP_V},
   {t:'type',ctx:'في الاستراحة يسألك عمر: How are you?',key:'w',label:'كتابة I’m fine, thanks',who:'b',say:'أنت بخير اليوم. أجب عن سؤال عمر، واشكره.',re:["i'm (?:very |really |so |pretty |doing )?(?:fine|good|well|great|ok|okay|all right|alright|happy|not bad|excellent|wonderful) (?:thanks|thank you)(?: (?:a lot|very much|so much))?(?: omar)?(?: (?:and|how about|what about) (?:you|u)| how are you)?"],good:FINE,answer:"I'm fine, thanks.",ok:'جواب مهذب ومثالي لسؤال [[How are you?]]',
    hints:[['^i (?:very |so )?(?:fine|good|well|great|ok|okay|happy)\\b',"ينقص الفعل [[am]]: نقول [[I'm fine]]، ولا نقول [[I fine]]."],['^(?:fine|good|great|ok|okay) thank(s| you)$',"صحيحة في الكلام اليومي! المطلوب هنا الجملة كاملة، فابدأ بـ [[I'm]]."],['\\b(fin|fain|fien|faine|fein)\\b','قريب جداً! انتبه لتهجئة كلمة «بخير»: [[f-i-n-e]].'],['^(?!.*\\bthank).*\\b(fine|good|well|great|ok|okay|happy)\\b','ممتاز! أضف كلمة «شكراً» بالإنجليزية، وهي تبدأ بـ [[th]].'],["^(?!.*\\b(i'm|i am)\\b).*\\bthank","ابدأ بـ [[I'm]]، وهي اختصار [[I am]]."],["^(?!.*\\b(fine|good|well|great|ok|okay|alright|all right|happy|bad|excellent|wonderful)\\b).*\\b(i'm|i am)\\b","بعد [[I'm]] اكتب كلمة تعني «بخير». أشهرها تبدأ بحرف [[f]] وفيها أربعة أحرف."]],
    hint0:"تبدأ بـ [[I'm]]، ثم كلمة تعني «بخير»، ثم «شكراً»."},
   {t:'speak',ctx:'لينا تسألك: How are you today?',q:'قل كيف حالك، ثم اسألها',key:'k',label:'قول حالك بصوتك',model:"I'm great, thanks. And you?",note:'اختر حالك أنت: fine أو happy أو tired.',
    need:[[FEEL_HEARD,"قل [[I'm]] ثم حالك، مثل [[I'm great]]."]]},
   {t:'chat',ctx:'بعد المحاضرة، لينا تريد أن تتعرف عليك أكثر.',q:'تحدّث مع لينا',sub:'أخبرها عن حالك، واسألها عن حالها، وقل لها من أين أنت.',
    bot:{who:'c',start:['Hi again! How are you today?','مرحباً مجدداً! كيف حالك اليوم؟'],
     goal:'the learner says how they are in a full sentence ("I\'m fine/great/tired..."), asks you back ("And you?" or "How are you?"), then says where they are from ("I\'m from X")',
     stages:[
      {id:'feel',label:'قول حالك في جملة كاملة',accept:FEEL,reply:"That's great!",reply_ar:'رائع!',
       react:[['^(?:tired|sleepy|exhausted)$','Oh, like Omar! You need some rest.','أوه، مثل عمر! تحتاج إلى بعض الراحة.'],['^hungry$',"Me too! Let's eat after class.",'وأنا أيضاً! لنأكل بعد المحاضرة.'],['^(?:sad|bored|sick|ill|stressed|worried|nervous|bad|terrible|so so|not (?:so |very |too )?(?:fine|good|great|ok|okay|well|alright|happy|excellent|awesome|amazing|wonderful|fantastic|excited))$','Oh no! I hope you feel better.','أوه لا! أتمنى أن تتحسن.']],
       hint:'أجب عن حالك بجملة تبدأ بـ [[I’m]]، مثل [[I’m fine.]]',example:"I'm fine.",
       bad:[['\\bi (?:very |so |really )?(?:fine|good|great|ok|okay|well|tired|happy|hungry|sad|sleepy|bored|sick)\\b','ينقص الفعل [[am]]: نقول [[I’m fine]]، ولا نقول [[I fine]].'],["\\b(?:i'm|i am) no (?:very |so )?[a-z]+",'للنفي نستعمل [[not]] بعد [[I’m]]: [[I’m not tired.]]']],after:'دورك الآن: اسأل لينا عن حالها بالإنجليزية.',note:'react to their feeling in one short sentence and do NOT ask any question, because the learner must ask you next'},
      {id:'ask',label:'السؤال عن حال غيرك بـ And you',accept:"\\b(and (?:you|u)|(?:how|what) about (?:you|u|yourself)|how (?:are|r) (?:you|u)|how's it going|hows it going|how is it going|how are things|how do you feel|are you (?:ok|okay|fine|good|well|all right|alright))\\b",reply:"I'm great, thanks! So, where are you from?",reply_ar:'أنا بأفضل حال، شكراً! إذن، من أين أنت؟',hint:'تذكّر كيف سأل عمر لينا في الحوار: كلمتان تبدآن بـ [[And]].',example:'And you?',
       bad:[['\\bhow (?:you|u)\\b','في السؤال تأتي [[are]] قبل [[you]]: [[How are you?]]'],['\\bhow (?:is|am|do) (?:you|u)\\b(?! feel)','مع [[you]] نستعمل [[are]]: [[How are you?]]'],['\\band (?:your|yours)$','تقصد [[And you?]] بلا حرف [[r]] في آخرها.']]},
      {id:'from',label:'قول بلدك: I’m from',accept:FROM,reply:"$1? Wow! I'm from Canada. See you later!",reply_ar:'$1؟ واو! أنا من كندا. أراك لاحقاً!',hint:'قلها كاملة: [[I’m from]] ثم اسم بلدك بالإنجليزية.',example:"I'm from $1.",bad:FROM_BAD}]}}
  ]}
});
})();
