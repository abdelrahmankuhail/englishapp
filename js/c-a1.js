/* Adult season 1 (A1) — episodes 7 and 8 (season finale). */
window.CONTENT=window.CONTENT||{eps:{},art:{},cast:{},tests:{}};
(function(){
var C=window.CONTENT;
var S=function(b){return '<svg viewBox="0 0 100 100" aria-hidden="true">'+b+'</svg>';};

/* ---------- art helpers (local) ---------- */
// round blue road sign with a white arrow
function arrowSign(dir){
 var p,head;
 if(dir==='straight'){p='M50 82 V40';head='<polygon points="50,16 31,40 69,40" fill="#FFFFFF"/>';}
 else if(dir==='left'){p='M60 82 V56 Q60 46 50 46 H40';head='<polygon points="18,46 42,27 42,65" fill="#FFFFFF"/>';}
 else{p='M40 82 V56 Q40 46 50 46 H60';head='<polygon points="82,46 58,27 58,65" fill="#FFFFFF"/>';}
 return S('<circle cx="50" cy="50" r="45" fill="#3D5A80"/><path d="'+p+'" fill="none" stroke="#FFFFFF" stroke-width="12" stroke-linejoin="round"/>'+head);
}
// small side-view bus, top-left corner at (x,y), width w
function busIcon(x,y,w,body,win){
 var k=w/88;
 var r=function(a,b,c,d,f,rx){return '<rect x="'+(x+a*k)+'" y="'+(y+b*k)+'" width="'+(c*k)+'" height="'+(d*k)+'" rx="'+((rx||0)*k)+'" fill="'+f+'"/>';};
 var c=function(a,b,rr,f){return '<circle cx="'+(x+a*k)+'" cy="'+(y+b*k)+'" r="'+(rr*k)+'" fill="'+f+'"/>';};
 return r(0,0,88,46,body,8)+r(6,7,14,16,win,2)+r(24,7,14,16,win,2)+r(42,7,14,16,win,2)+r(62,7,12,32,win,2)+r(77,7,8,18,win,2)+
  c(20,48,8,'#3D405B')+c(68,48,8,'#3D405B')+c(20,48,3,'#E8EEF5')+c(68,48,3,'#E8EEF5');
}

Object.assign(C.art,{
 'l7:bus':function(){return S(
  '<rect x="6" y="22" width="88" height="52" rx="9" fill="#3D5A80"/>'+
  '<rect x="12" y="30" width="15" height="18" rx="2" fill="#9CC3D5"/><rect x="31" y="30" width="15" height="18" rx="2" fill="#9CC3D5"/><rect x="50" y="30" width="15" height="18" rx="2" fill="#9CC3D5"/>'+
  '<rect x="69" y="30" width="11" height="38" rx="2" fill="#9CC3D5"/><rect x="74" y="30" width="1.5" height="38" fill="#3D5A80"/>'+
  '<rect x="83" y="30" width="7" height="20" rx="2" fill="#9CC3D5"/>'+
  '<rect x="6" y="55" width="60" height="5" fill="#FFFFFF"/>'+
  '<rect x="84" y="60" width="8" height="5" rx="2" fill="#F2C230"/>'+
  '<rect x="18" y="16" width="40" height="7" rx="3" fill="#3D405B"/>'+
  '<circle cx="26" cy="76" r="10" fill="#3D405B"/><circle cx="26" cy="76" r="4" fill="#E8EEF5"/>'+
  '<circle cx="76" cy="76" r="10" fill="#3D405B"/><circle cx="76" cy="76" r="4" fill="#E8EEF5"/>');},
 'l7:ticket':function(){return S(
  '<g transform="rotate(-12 50 50)">'+
  '<path d="M6 28 H94 V43 A7 7 0 0 0 94 57 V72 H6 V57 A7 7 0 0 0 6 43 Z" fill="#C9627A"/>'+
  '<path d="M68 31 V69" stroke="#FFFFFF" stroke-width="2.5" stroke-dasharray="4 4"/>'+
  '<rect x="16" y="38" width="42" height="6" rx="3" fill="#FFFFFF"/>'+
  '<rect x="16" y="50" width="30" height="5" rx="2.5" fill="#FFFFFF" opacity="0.7"/>'+
  '<rect x="16" y="60" width="20" height="5" rx="2.5" fill="#FFFFFF" opacity="0.7"/>'+
  busIcon(72,32,18,'#FFFFFF','#C9627A')+'</g>');},
 'l7:station':function(){return S(
  '<rect x="4" y="88" width="92" height="4" rx="2" fill="#3D405B" opacity="0.3"/>'+
  '<rect x="4" y="36" width="58" height="8" rx="3" fill="#81B29A"/>'+
  '<rect x="8" y="44" width="50" height="40" fill="#9CC3D5" opacity="0.6"/>'+
  '<rect x="6" y="44" width="4" height="46" fill="#3D405B"/><rect x="54" y="44" width="4" height="46" fill="#3D405B"/>'+
  '<rect x="14" y="70" width="36" height="5" rx="2" fill="#8C5A3C"/><rect x="18" y="75" width="3" height="10" fill="#8C5A3C"/><rect x="43" y="75" width="3" height="10" fill="#8C5A3C"/>'+
  '<rect x="76" y="40" width="5" height="50" fill="#3D405B"/>'+
  '<circle cx="78.5" cy="26" r="20" fill="#3D5A80"/>'+busIcon(64,15,29,'#FFFFFF','#3D5A80'));},
 'l7:map':function(){return S(
  '<polygon points="8,22 36,13 36,81 8,90" fill="#81B29A"/>'+
  '<polygon points="36,13 64,22 64,90 36,81" fill="#E8EEF5"/>'+
  '<polygon points="64,22 92,13 92,81 64,90" fill="#81B29A"/>'+
  '<path d="M12 74 Q26 62 38 68 T62 52 T88 32" fill="none" stroke="#3D5A80" stroke-width="4" stroke-linecap="round"/>'+
  '<path d="M14 40 L30 46 M70 70 L86 60" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>'+
  '<path d="M52 64 C45 54 41 49 41 43 A11 11 0 0 1 63 43 C63 49 59 54 52 64 Z" fill="#C9627A"/>'+
  '<circle cx="52" cy="43" r="4.5" fill="#FFFFFF"/>');},
 'l7:left':function(){return arrowSign('left');},
 'l7:right':function(){return arrowSign('right');},
 'l7:straight':function(){return arrowSign('straight');},
 'l7:walk':function(){return S(
  '<rect x="8" y="8" width="84" height="84" rx="14" fill="#81B29A"/>'+
  '<circle cx="54" cy="22" r="8" fill="#FFFFFF"/>'+
  '<path d="M52 34 L47 58" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round"/>'+
  '<path d="M47 58 L37 84 M47 58 L58 70 L62 84" fill="none" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>'+
  '<path d="M51 38 L38 50 M51 38 L64 50" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round"/>');},
 'l7:work':function(){return S(
  '<path d="M38 30 V22 Q38 17 43 17 H57 Q62 17 62 22 V30" fill="none" stroke="#3D405B" stroke-width="5"/>'+
  '<rect x="10" y="30" width="80" height="54" rx="7" fill="#3D5A80"/>'+
  '<rect x="10" y="50" width="80" height="6" fill="#3D405B"/>'+
  '<rect x="44" y="46" width="12" height="14" rx="2" fill="#F2C230"/>'+
  '<rect x="22" y="30" width="5" height="54" fill="#3D405B" opacity="0.35"/><rect x="73" y="30" width="5" height="54" fill="#3D405B" opacity="0.35"/>');},

 'l8:alarm':function(){return S(
  '<path d="M30 82 L22 94 M70 82 L78 94" stroke="#3D405B" stroke-width="5" stroke-linecap="round"/>'+
  '<circle cx="26" cy="22" r="11" fill="#C9627A"/><circle cx="74" cy="22" r="11" fill="#C9627A"/>'+
  '<rect x="46" y="12" width="8" height="10" rx="2" fill="#3D405B"/>'+
  '<circle cx="50" cy="56" r="34" fill="#C9627A"/><circle cx="50" cy="56" r="27" fill="#E8EEF5"/>'+
  '<line x1="50" y1="56" x2="50" y2="35" stroke="#C9627A" stroke-width="3.5" stroke-linecap="round"/>'+
  '<line x1="50" y1="56" x2="41" y2="71" stroke="#1C2430" stroke-width="5" stroke-linecap="round"/>'+
  '<circle cx="50" cy="56" r="3.5" fill="#1C2430"/>'+
  '<path d="M8 40 L2 36 M8 50 L1 50 M92 40 L98 36 M92 50 L99 50" stroke="#3D405B" stroke-width="2.5" stroke-linecap="round"/>');},
 'l8:breakfast':function(){return S(
  '<circle cx="40" cy="56" r="34" fill="#9CC3D5"/><circle cx="40" cy="56" r="27" fill="#E8EEF5"/>'+
  '<path d="M26 50 Q24 38 36 38 Q44 32 50 42 Q60 44 56 56 Q58 68 44 66 Q32 72 28 62 Q18 58 26 50 Z" fill="#FFFFFF"/>'+
  '<circle cx="40" cy="52" r="8" fill="#F2C230"/>'+
  '<path d="M74 48 C86 48 86 66 74 66" fill="none" stroke="#81B29A" stroke-width="5" stroke-linecap="round"/>'+
  '<path d="M60 42 H80 L77 74 Q76 78 72 78 H68 Q64 78 63 74 Z" fill="#81B29A"/>'+
  '<path d="M66 34 C63 30 69 27 66 22 M74 34 C71 30 77 27 74 22" fill="none" stroke="#9CC3D5" stroke-width="2.5" stroke-linecap="round"/>');},
 'l8:bed':function(){return S(
  '<circle cx="50" cy="50" r="46" fill="#3D405B"/>'+
  '<circle cx="70" cy="24" r="10" fill="#F2C230"/><circle cx="75" cy="20" r="9" fill="#3D405B"/>'+
  '<circle cx="34" cy="20" r="2" fill="#F2C230"/><circle cx="48" cy="30" r="1.6" fill="#F2C230"/><circle cx="24" cy="34" r="1.6" fill="#F2C230"/>'+
  '<rect x="14" y="44" width="8" height="38" rx="3" fill="#8C5A3C"/>'+
  '<rect x="20" y="58" width="66" height="14" rx="4" fill="#E8EEF5"/>'+
  '<rect x="24" y="50" width="18" height="10" rx="5" fill="#FFFFFF"/>'+
  '<path d="M40 56 Q40 52 46 52 H82 Q88 52 88 58 V72 H40 Z" fill="#81B29A"/>'+
  '<rect x="20" y="72" width="68" height="6" rx="2" fill="#8C5A3C"/>'+
  '<rect x="80" y="72" width="6" height="10" rx="2" fill="#8C5A3C"/>');},
 'l8:shower':function(){return S(
  '<path d="M20 92 V24 Q20 12 32 12 H50 Q58 12 58 20 V24" fill="none" stroke="#3D405B" stroke-width="5" stroke-linecap="round"/>'+
  '<path d="M42 24 H74 Q74 36 58 36 Q42 36 42 24 Z" fill="#3D5A80"/>'+
  '<g fill="#9CC3D5">'+
  '<ellipse cx="46" cy="48" rx="2.5" ry="4"/><ellipse cx="58" cy="46" rx="2.5" ry="4"/><ellipse cx="70" cy="48" rx="2.5" ry="4"/>'+
  '<ellipse cx="42" cy="62" rx="2.5" ry="4"/><ellipse cx="54" cy="60" rx="2.5" ry="4"/><ellipse cx="66" cy="60" rx="2.5" ry="4"/><ellipse cx="78" cy="62" rx="2.5" ry="4"/>'+
  '<ellipse cx="48" cy="74" rx="2.5" ry="4"/><ellipse cx="60" cy="74" rx="2.5" ry="4"/><ellipse cx="72" cy="74" rx="2.5" ry="4"/></g>'+
  '<rect x="30" y="84" width="58" height="8" rx="4" fill="#B8B3D9"/>');}
});

var NUM='(?:\\d{1,2}|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)';
/* «أركب الحافلة»: the type step compares whole sentences, so every natural variant is listed */
var BUS=['by bus','by bus every day','every day i take the bus','every day i go by bus'];
['','always ','usually ','often '].forEach(function(f){
 ['','every day','everyday','every morning'].forEach(function(t){
  ['take the bus','take a bus','get the bus','catch the bus','ride the bus','use the bus','go by bus','come by bus','travel by bus','go on the bus'].forEach(function(v){
   ['','to university','to the university','there'].forEach(function(d){BUS.push(['i',f+v,d,t].filter(Boolean).join(' '));});});
  ['go to university by bus','go to the university by bus','go there by bus','go to university on the bus'].forEach(function(v){BUS.push(['i',f+v,t].filter(Boolean).join(' '));});
 });});

Object.assign(C.eps,{

/* ===================== EPISODE 7 ===================== */
l7:{id:'l7',n:7,section:'adult',lvl:'A1',title:'في محطة الحافلات',
 blurb:'رحلة الجمعة تبدأ: تبحث مع عمر ولينا عن المحطة والحافلة الصحيحة.',
 hero:{left:'b',right:'c',lm:'',rm:'smile',b1:"Where's the bus?",b2:"Let's ask!",label:'عمر ولينا يبحثان عن محطة الحافلات في الشارع'},
 skills:[['أن تسأل عن مكان','Where is the bus station?'],['أن تفهم الاتجاهات','Turn left. It\'s on the right.'],['أن تصف مكان شيء','It\'s next to the door.'],['أن تقول ما يوجد في مكان','There are two buses.']],
 tease:'في المساء تعود إلى البيت متعباً، وسارة تسألك: «كيف يمرّ يومك هنا عادةً؟»… هل تستطيع أن تصف يومك بالإنجليزية؟',
 steps:[
 {t:'reply',ctx:'صباح الجمعة. سارة مشغولة وستلحق بكم لاحقاً، فتذهب مع عمر ولينا بالحافلة. لا أحد يعرف أين المحطة! فجأة ترون سام، النادل من المقهى.',q:'ماذا تقول لسام؟',who:'d',mood:'wave',
  en:'Hello again! Can I help you?',
  opts:['Yes, please. Where is the bus station?','Yes, please. The station is on the left.','Yes, please. A coffee, please.'],a:0,
  react:{mood:'smile',en:'The bus station? It\'s near here.',ar:'محطة الحافلات؟ إنها قريبة من هنا.'},
  hint:'أنت لا تعرف مكان المحطة. هل تحتاج أن تسأل أم أن تُخبر؟ وسام ليس في المقهى الآن!',
  ok:'[[Where is…?]] = أين…؟ وفي الكلام السريع نقول غالباً [[Where\'s…?]]'},

 {t:'pick',ctx:'سام يشير إلى آخر الشارع ويشرح الطريق.',q:'إلى أين تنعطف عند البنك؟',key:'p',label:'الاتجاه',who:'d',
  en:'Go to the bank and turn left.',
  opts:[{art:'l7:left',label:'انعطف يساراً'},{art:'l7:right',label:'انعطف يميناً'},{art:'l7:straight',label:'امشِ إلى الأمام'}],a:0,
  hint:'استمع إلى آخر كلمة في الجملة: [[left]] أم [[right]]؟',
  ok:'[[Turn left]] = انعطف يساراً، و[[Turn right]] = انعطف يميناً. حيلة سهلة: افتح إبهام يدك اليسرى وسبّابتها، فترى حرف L مثل [[Left]]!',listen:false},

 {t:'guess',ctx:'سام يكمل كلامه ويبتسم.',q:'ماذا قال سام؟',who:'d',mood:'smile',
  en:'The station is on the right, next to a big café.',
  opts:['المحطة على اليمين، بجانب مقهى كبير.','المحطة على اليسار، بجانب مقهى كبير.','المحطة على اليمين، بعيدة عن المقهى.'],a:0,
  hint:'انتبه إلى جهة المحطة، ثم إلى ما يوجد بجانبها.',
  ok:'[[on the right]] = على اليمين، و[[next to]] = بجانب. ونقول أيضاً [[near]] = قريب من.'},

 {t:'pair',ctx:'تقول لينا: «المحطة قريبة، لنمشِ!» لكن عمر يسمع كلمة أخرى ويضحك.',q:'استمع وميّز بين الكلمتين',key:'s',label:'walk أم work؟',
  words:[{en:'walk',ar:'يمشي',art:'l7:walk'},{en:'work',ar:'يعمل',art:'l7:work'}],
  tip:'في [[walk]] حرف l لا يُنطق، والصوت «وو» طويل والشفتان مستديرتان: «ووك». أما في [[work]] فالشفتان مسترخيتان والصوت مثل [[bird]]: «وِرك» بلا ترديد للراء.'},

 {t:'match',ctx:'وصلتم إلى المحطة! أشياء كثيرة جديدة هنا.',q:'طابق كل عبارة بمعناها',key:'m',label:'في المحطة',
  pairs:[['bus','حافلة','l7:bus'],['ticket','تذكرة','l7:ticket'],['station','محطة','l7:station'],['map','خريطة','l7:map']],
  ok:'حافلة واحدة [[a bus]]، وحافلتان [[two buses]]: بعد s نضيف [[es]].'},

 {t:'build',ctx:'على خريطة المحطة ترى حافلتين تذهبان إلى البحر: رقم 5 ورقم 9.',key:'b',label:'هناك…',who:'c',say:'How many buses go to the beach?',
  words:['There','are','two','buses','is','bus'],
  answer:'There are two buses',show:'There are two buses.',
  hint:'ابدأ بـ [[There]]. الحافلات أكثر من واحدة، فأيّ فعل تختار؟ وهناك كلمتان زائدتان.',
  ok:'[[There is]] لشيء واحد: [[There is a café.]] و[[There are]] لأكثر من شيء: [[There are two buses.]]'},

 {t:'dialog',ctx:'لينا وعمر ينظران إلى الخريطة ويختاران الحافلة.',q:'أيّ حافلة سيركبون، وأين هي؟',key:'d',label:'الحافلة الصحيحة',
  lines:[
   {who:'c',en:'There are two buses to the beach.',ar:'هناك حافلتان إلى البحر.'},
   {who:'b',en:'Yes. The number 5 is very slow. Let\'s take the 9.',ar:'نعم. الحافلة رقم 5 بطيئة جداً. لنركب رقم 9.'},
   {who:'c',en:'OK! Where is it?',ar:'حسناً! أين هي؟'},
   {who:'b',en:'Look, it\'s over there, on the left.',ar:'انظري، إنها هناك، على اليسار.'},
   {who:'c',en:'Next to the ticket office?',ar:'بجانب مكتب التذاكر؟'},
   {who:'b',en:'Yes! Come on, let\'s go!',ar:'نعم! هيا، لنذهب!'}],
  opts:[{label:'رقم 9، على اليسار، بجانب مكتب التذاكر'},{label:'رقم 5، على اليسار، بجانب مكتب التذاكر'},{label:'رقم 9، على اليمين، بجانب المقهى'}],a:0,
  hint:'ابحث عن الرقم الذي اختاره عمر، ثم عن الجهة، ثم عمّا بجانب الحافلة.',
  ok:'[[over there]] = هناك. و[[Let\'s take the 9.]] = لنركب رقم 9. تذكّر [[Let\'s]] من الحلقة الماضية!',
  err:'تفصيل واحد غير صحيح. اقرأ ما قاله عمر عن رقم الحافلة ومكانها.'},

 {t:'type',ctx:'مكتب التذاكر مغلق اليوم! لينا تبحث عن آلة التذاكر، وأنت تراها بجانب الباب.',key:'w',label:'ساعد لينا',who:'c',say:'Where is the ticket machine?',
  good:['it\'s next to the door','it is next to the door','its next to the door','next to the door','the machine is next to the door','the ticket machine is next to the door','it\'s next to the door lina','look it\'s next to the door','it\'s there next to the door','it\'s over there next to the door','it\'s by the door','it is by the door','it\'s beside the door','it is beside the door'],
  answer:'It\'s next to the door.',
  ok:'[[It\'s]] = إنه / إنها، لشيء واحد. و[[next to the door]] = بجانب الباب.',
  hints:[
   ['\\bnext (?!to\\b)','بعد [[next]] تحتاج كلمة صغيرة: [[next to]] = بجانب.'],
   ['\\bnext to door\\b','لا تنسَ [[the]] قبل [[door]].'],
   ['\\bnear\\b','[[near]] = قريب من. أما «بجانب» تماماً فهي كلمتان: [[next to]].'],
   ['\\b(left|right)\\b','الآلة ليست على اليمين ولا على اليسار. هي بجانب الباب.'],
   ['\\b(dor|doar|dore|dour|doer)\\b','راجع تهجئة «الباب»: d-o-o-r.'],
   ['\\b(he|she)(\'s| is)\\b','الآلة شيء، لا شخص. استعمل [[It\'s]].'],
   ['\\b(window|caf|cafe|office|bus)\\b','أين ترى الآلة؟ ارجع إلى القصة: بجانب الباب.']],
  hint0:'قل للينا إن الآلة بجانب الباب. ابدأ بـ [[It\'s…]]'},

 {t:'speak',ctx:'الحافلة رقم 9 وصلت! عمر ولينا لا يريانها. أخبرهما أين هي.',q:'اقرأ الجملة بصوت واضح',key:'k',label:'أين الحافلة؟',
  model:'Look! Our bus is on the left, next to the ticket office.',
  note:'في [[bus]] الصوت قصير ومرتخٍ، أقصر من «باص» في العربية. وفي [[left]] انطق f واضحة: الأسنان العليا على الشفة السفلى.',
  need:[['\\bbus\\b','اذكر الحافلة.'],['\\bon the left\\b','قل الجهة: على اليسار.'],['\\bnext to\\b','قل «بجانب» بكلمتين.']]},

 {t:'rush',ctx:'وأنتم في الحافلة، يتحداك عمر: «لنرَ مَن يجيب أسرع!»',label:'جولة السرعة',sec:7,
  items:[
   {who:'d',en:'Good morning! How are you?',opts:["I'm fine, thanks.","I'm from Jordan."],a:0},
   {who:'b',en:'Can I help you?',opts:['A tea, please.','See you on Friday!'],a:0},
   {who:'c',en:"Where's the bus station?",opts:["It's on the left.","It's four dollars."],a:0},
   {who:'a',en:'How much is the ticket?',opts:["It's two dollars.","It's on the right."],a:0},
   {who:'b',en:'What time is the bus?',opts:["At nine o'clock.",'Next to the café.'],a:0},
   {who:'c',en:'Who is this?',opts:['This is my brother.','There are two buses.'],a:0},
   {who:'a',en:"Let's go on Friday!",opts:['Great! See you on Friday!','Nice to meet you.'],a:0}],
  ok:'كل هذه العبارات تعلّمتها من قبل. حين تجيب عنها بسرعة دون ترجمة في رأسك، تكون قد بدأت تتكلم بطلاقة.'},

 {t:'chat',ctx:'في اليوم التالي، سارة تريد أن تزورك لأول مرة. هي في شارعك الآن، لكنها لا تجد المبنى.',q:'صِف لسارة طريقاً جديداً',sub:'قل لها أين المبنى، ثم ماذا يوجد بجانبه، ثم صِف لها ما قرب بيتك الحقيقي في مدينتك.',
  bot:{who:'a',goal:'Tell Sara where your building is, say what is next to it, then describe what is near your real home.',
   start:["Hi! I'm in your street, but I can't find your building. Where is it?",'مرحباً! أنا في شارعك، لكني لا أجد مبناك. أين هو؟'],
   stages:[
    {id:'where',label:'قل أين المبنى',accept:'\\b(next to|near|on the left|on the right|opposite|behind|in front of|turn left|turn right|straight)\\b',
     reply:'OK! What can I see next to it? A shop? A café?',reply_ar:'حسناً! ماذا أرى بجانبه؟ متجراً؟ مقهى؟',
     hint:'قل لسارة أين المبنى: على اليمين أو اليسار، أو بجانب شيء.',
     example:"It's on the left, near the bank."},
    {id:'see',label:'قل ماذا بجانبه',accept:"\\b(there is|there's|there are)\\b|\\b(shop|cafe|caf|bank|park|mosque|school|supermarket|pharmacy|tree|restaurant|station|bus stop|market)\\b",
     reply:'I can see it now. Thanks! Tell me, what is near your real home, in your city?',reply_ar:'أراه الآن. شكراً! أخبرني، ماذا يوجد قرب بيتك الحقيقي، في مدينتك؟',
     hint:'قل لها ما تراه بجانب المبنى: [[There\'s a…]]',
     example:"There's a small shop next to it."},
    {id:'home',label:'صِف ما قرب بيتك',accept:"\\b(there is|there's|there are|near|next to|opposite)\\b",
     reply:'That sounds nice! I want to visit your city one day.',reply_ar:'هذا جميل! أريد أن أزور مدينتك يوماً ما.',
     hint:'صِف شارعك أنت: ماذا يوجد قرب بيتك؟ [[There\'s a… near my house.]]',
     example:"There's a big park near my house.",after:'أحسنت! وصفت شارعك أنت بالإنجليزية، لا شارعاً من القصة. هكذا تصير اللغة لغتك.'}]}}
 ]},

/* ===================== EPISODE 8 ===================== */
l8:{id:'l8',n:8,section:'adult',lvl:'A1',title:'يومي الجديد',
 blurb:'تحدّث سارة عن يومك الجديد في المدينة، ثم تكتب رسالة قصيرة إلى عائلتك.',
 hero:{left:'a',right:'b',lm:'smile',rm:'tired',b1:"You look tired!",b2:"I go to bed late!",label:'سارة تسأل عمر المتعب عن مواعيد يومه'},
 skills:[['أن تصف يومك','I get up at seven.'],['أن تقول كم مرة تفعل شيئاً','I usually… · I never…'],['أن تسأل غيرك عن يومه','What do you do in the evening?'],['أن تكتب رسالة قصيرة','Dear family, …']],
 tease:'في الصباح تتصل بك لينا: «عمر نائم في المحاضرة مرة أخرى!»… هل تستطيع أن تحكي عن يوم شخص آخر: متى يستيقظ، ومتى ينام؟',
 steps:[
 {t:'present',ctx:'قبل أن تحكي عن يومك: هكذا يحكي سارة وعمر عن يومهما.',title:'يومي: [[I]] + الفعل · [[at]] + الساعة',
  ex:[
   {who:'a',en:'I get up at seven.',ar:'أستيقظ في السابعة.'},
   {who:'a',en:'I usually have breakfast at home.',ar:'عادةً أتناول الفطور في البيت.'},
   {who:'b',en:'No, I never have breakfast. I only drink coffee.',ar:'لا، لا أتناول الفطور أبداً. أشرب القهوة فقط.'},
   {who:'a',en:'I take the bus.',ar:'أركب الحافلة.'}],
  rule:'مع الساعة نستعمل [[at]]: [[at seven]]. وكلمات التكرار [[always]] و[[usually]] و[[never]] تأتي قبل الفعل: [[I usually have breakfast.]]',
  vs:'في العربية نقول «في السابعة». في الإنجليزية لا نقول [[in seven]] ولا [[on seven]]، بل [[at seven]]. و[[never]] تنفي وحدها: [[I never have breakfast]]، بلا [[not]].'},

 {t:'reply',ctx:'مساء الجمعة، بعد الرحلة. سارة تزورك، وتشربان الشاي معاً.',q:'ماذا تقول لسارة؟',who:'a',mood:'smile',
  en:'So, tell me about your day here. What time do you get up?',
  opts:['I get up at seven.','I\'m fine, thanks.','It\'s seven dollars.'],a:0,
  react:{mood:'smile',en:'Seven? I get up at six!',ar:'السابعة؟ أنا أستيقظ في السادسة!'},
  hint:'سارة تسأل عن الوقت الذي تستيقظ فيه: [[What time…?]] اختر الجواب الذي فيه [[get up]].',
  ok:'[[get up]] = يستيقظ وينهض من السرير. ومع الساعة نقول [[at]]: [[at seven]].'},

 {t:'guess',ctx:'سارة تحكي عن صباحها.',q:'ماذا قالت سارة؟',who:'a',mood:'smile',
  en:'I usually have breakfast at home.',
  opts:['عادةً أتناول الفطور في البيت.','لا أتناول الفطور في البيت أبداً.','دائماً أتناول الغداء في البيت.'],a:0,
  hint:'كلمتان مهمّتان: كلمة التكرار، واسم الوجبة.',
  ok:'[[usually]] = عادةً، [[always]] = دائماً، [[never]] = لا… أبداً. وتأتي قبل الفعل: [[I usually have…]]، لكنها تأتي بعد [[am]] و[[is]] و[[are]]: [[He\'s always tired.]]'},

 {t:'match',ctx:'سارة تسألك عن يومك خطوة خطوة.',q:'طابق كل عبارة بمعناها',key:'m',label:'يومي',
  pairs:[['get up','يستيقظ','l8:alarm'],['have breakfast','يتناول الفطور','l8:breakfast'],['take the bus','يركب الحافلة','l7:bus'],['go to bed','يذهب إلى النوم','l8:bed']],
  ok:'[[have]] مع الوجبات: [[have breakfast]]، [[have lunch]]، [[have dinner]].'},

 {t:'dialog',ctx:'يصل عمر، وسارة تسأله عن صباحه.',q:'ماذا يفعل عمر في الصباح؟',key:'d',label:'صباح عمر',
  lines:[
   {who:'a',en:'Omar, what time do you get up?',ar:'عمر، متى تستيقظ؟'},
   {who:'b',en:'I usually get up at eight.',ar:'أستيقظ عادةً في الثامنة.'},
   {who:'a',en:'And do you have breakfast?',ar:'وهل تتناول الفطور؟'},
   {who:'b',en:'No, I never have breakfast. I only drink coffee.',ar:'لا، لا أتناول الفطور أبداً. أشرب القهوة فقط.'},
   {who:'a',en:'Never? That\'s not good!',ar:'أبداً؟ هذا ليس جيداً!'},
   {who:'b',en:'I know! But I always have a big lunch.',ar:'أعرف! لكنني أتناول دائماً غداءً كبيراً.'}],
  opts:[{label:'يستيقظ في الثامنة، ويشرب القهوة فقط'},{label:'يستيقظ في الثامنة، ويتناول فطوراً كبيراً'},{label:'يستيقظ في السادسة، ويشرب القهوة فقط'}],a:0,
  hint:'ابحث عن الساعة في جواب عمر الأول، ثم عن كلمة [[never]].',
  ok:'[[never]] فيها معنى النفي، فلا نضيف معها [[not]]: [[I never have breakfast.]]',
  err:'تفصيل واحد غير صحيح. اقرأ جوابَي عمر الأوّلين مرة أخرى.'},

 {t:'build',ctx:'سارة تسألك عن فطورك. أنت تتناوله عادةً في السابعة.',key:'b2',label:'جملة عن عادتك',who:'a',say:'What time do you have breakfast?',
  words:['I','usually','have','breakfast','at','seven','on','has'],
  answer:'I usually have breakfast at seven',show:'I usually have breakfast at seven.',
  hint:'ابدأ بـ [[I]]، ثم كلمة التكرار، ثم الفعل. وأيّ حرف جر نستعمل مع الساعة؟ هناك كلمتان زائدتان.',
  ok:'الترتيب: [[I]]، ثم كلمة التكرار، ثم الفعل، ثم [[at]] والساعة.'},

 {t:'type',ctx:'سارة تسأل كيف تذهب إلى الجامعة. أنت تركب الحافلة كل يوم.',key:'w',label:'كيف تذهب؟',who:'a',say:'And how do you go to university?',
  good:BUS,
  re:['i (?:always |usually |often |sometimes )?(?:take|get|catch|ride) the bus(?: (?:to (?:the )?university|there))?(?: every ?(?:day|morning))?','i (?:always |usually |often |sometimes )?(?:go|come|get) (?:to (?:the )?university |there )?by bus(?: every ?(?:day|morning))?'],
  answer:'I take the bus.',
  ok:'نقول [[I take the bus]] أو [[I go by bus]]. انتبه: [[by bus]] بلا [[the]].',
  hints:[
   ['\\bi (takes|goes|gets|rides)\\b','مع [[I]] لا نضيف s إلى الفعل.'],
   ['\\bby (the|a) bus\\b','نقول [[by bus]] بلا [[the]]، أو نقول [[take the bus]].'],
   ['\\b(with|in) (the |a )?bus\\b','في الإنجليزية نقول [[by bus]] أو [[take the bus]].'],
   ['\\b(take|takes|get|ride) bus\\b','تنقصك [[the]]: [[take the bus]].'],
   ['\\b(car|train|taxi|walk|metro)\\b','هل هذه وسيلتك؟ أنت تركب الحافلة كل يوم.'],
   ['\\b(bas|buss|bos|baas|pus)\\b','راجع تهجئة الحافلة: b-u-s.'],
   ['^(take|go)\\b','ابدأ بنفسك: [[I…]]']],
  hint0:'قل إنك تركب الحافلة، كما فعلت اليوم في الرحلة. ابدأ بـ [[I…]]'},

 {t:'clarify',ctx:'سارة تنهض لتغادر، ثم تلتفت إليك وتقترح شيئاً للغد.',key:'q',label:'اسأل عن الوقت',who:'a',mood:'smile',en:"Let's have breakfast at the café tomorrow!",miss:'الوقت',ask:"\\b(what time|when)\\b",reply:"At eight. Don't be late!",reply_ar:'في الثامنة. لا تتأخر!',example:'What time?',hint:'اسأل عن الساعة: [[What time?]]',ok:'سألت عن الوقت بدل أن تخمّنه. سؤال قصير مثل [[What time?]] يكفي.'},

 {t:'speak',ctx:'عمر قال لك متى يستيقظ. استمع إليه، ثم قل الجملة عن نفسك بصوتك.',q:'استمع، ثم قل متى تستيقظ أنت',key:'k2',label:'قل متى تستيقظ بصوتك',who:'b',hide:true,
  model:'I usually get up at eight.',
  note:'غيّر الساعة إلى ساعتك أنت: [[at six]]، [[at seven]]… وكلمة التكرار قبل الفعل.',
  need:[['\\bi (?:usually|always|often|sometimes|never) (?:get|wake) up\\b','ابدأ بـ [[I]]، ثم كلمة التكرار، ثم [[get up]].'],['\\bat \\w+','اذكر الساعة بعد [[at]]: [[at eight]].']]},

 {t:'chat',ctx:'سارة تصبّ لك كوباً آخر من الشاي: «والآن حدّثني أنت!»',q:'حدّث سارة عن يومك',sub:'قل متى تستيقظ، وكيف تذهب إلى الجامعة، وماذا تفعل في المساء، ثم اسأل سارة عن مسائها.',
  bot:{who:'a',goal:'Tell Sara what time you get up, how you get to university, and what you usually do in the evening, then ask her what she does in the evening.',
   start:['Tell me about your day. What time do you get up?','حدّثني عن يومك. متى تستيقظ؟'],
   stages:[
    {id:'up',label:'قل متى تستيقظ',accept:'\\b('+NUM+')\\b',topic:"\\b(?:at|around|about|get up|wake up|o'clock|am|pm|morning|half past|quarter)\\b|^(?:\\w+)$|^"+NUM+"(?: (?:\\d{1,2}|thirty|fifteen|forty five))?$",
     reply:'$1? OK! And how do you get to university?',reply_ar:'حسناً! وكيف تذهب إلى الجامعة؟',
     hint:'قل الساعة التي تستيقظ فيها، مع حرف الجر المناسب للوقت.',
     example:'I get up at seven.',after:'تذكّر: [[at]] مع الساعة.',
     bad:[
      ['\\bi (?:always |usually |often |never )?(?:gets|wakes|goes)\\b','مع [[I]] لا نضيف [[s]] إلى الفعل: [[I get up]]، لا [[I gets up]].'],
      ['\\bi\'m (?:always |usually )?(?:get|wake)\\b','لا نضع [[am]] قبل الفعل: [[I get up]]، لا [[I\'m get up]].'],
      ['\\b(?:my|me) (?:get|wake)\\b','ابدأ بـ [[I]]: [[I get up at seven.]]'],
      ['\\b(?:on|in) '+NUM+'\\b(?! (?:minutes|hours))','مع الساعة نستعمل [[at]]: [[at seven]]، لا [[on seven]] ولا [[in seven]].'],
      ['\\b(?:get|wake) up '+NUM+'\\b','ينقص [[at]] قبل الساعة: [[I get up at seven.]]'],
      ['\\bi (?:always |usually )?(?:get|wake) (?:at|'+NUM+')\\b','الفعل كلمتان: [[get up]]. قل: [[I get up at seven.]]']]},
    {id:'go',label:'قل كيف تذهب إلى الجامعة',accept:'\\b(bus|car|walk|train|taxi|metro|bike|foot|subway|drive|drives|bicycle|motorcycle|motorbike|tram|scooter|cycle|minibus|uber)\\b',
     reply:'Nice! And what do you usually do in the evening?',reply_ar:'جميل! وماذا تفعل عادةً في المساء؟',
     hint:'قل كيف تذهب: [[I take the bus]]، [[I go by car]]، [[I walk]].',
     example:'I take the bus.',
     bad:[
      ['\\bi (?:always |usually |often )?(?:takes|goes|walks|drives|rides|gets)\\b','مع [[I]] لا نضيف [[s]] إلى الفعل: [[I take]]، [[I go]].'],
      ['\\bby (?:the|a|my) (?:bus|car|train|taxi|metro|bike|bicycle|tram|subway)\\b','نقول [[by bus]] و[[by car]] بلا [[the]] ولا [[my]]. أو: [[I take the bus]]، [[I drive my car]].'],
      ['\\bwith (?:the |a |my )?(?:bus|car|train|taxi|metro|bike)\\b|\\bin (?:the |a )?bus\\b|\\b(?:on|in) (?:bus|car|train|taxi|metro)\\b','في الإنجليزية نقول [[by bus]] أو [[I take the bus]]، لا [[with bus]].'],
      ['\\b(?:take|ride|get|catch) (?:bus|train|taxi|metro)\\b','تنقص [[the]] أو [[a]]: [[I take the bus]]، [[I take a taxi]].'],
      ['\\bby (?:foot|feet|walk|walking)\\b|\\bon feet\\b','نقول [[on foot]]، أو ببساطة [[I walk]].'],
      ['^(?:the |a )?(?:bus|car|train|taxi|metro|bike|foot|walk)$','قلها في جملة: [[I take the bus]] أو [[I go by bus]].']]},
    {id:'evening',label:'قل ماذا تفعل في المساء',accept:'\\b(?:i|we|my family and i|my \\w+ and i|me and my \\w+)(?: (?:always|usually|often|sometimes|never|just|also|then))? (?:like to |love to )?(study|read|watch|cook|call|play|go|walk|sleep|eat|have|work|listen|talk|do|write|relax|visit|drink|meet|learn|pray|clean|phone|practise|practice|stay|rest|see|help|spend|use|make|take|get|come|chat|hang|sit|exercise|prepare|browse|surf|look|revise|review|run|swim|shop)\\b|\\b(?:i|we) (?:always |usually |often |sometimes )?(?:like|love|enjoy) \\w+ing\\b|\\b(?:i\'m|we\'re|we are) (?:usually |always |often |sometimes )?(?:with|at|in)\\b',min:3,
     reply:'That sounds great! Your English is really good now!',reply_ar:'يبدو هذا رائعاً! إنجليزيتك جيدة جداً الآن!',
     hint:'قل شيئاً تفعله في المساء، وجرّب كلمة مثل [[usually]].',
     example:'I usually study in the evening.',after:'دورك الآن: اسأل سارة ماذا تفعل هي في المساء.',
     bad:[
      ['\\bi (?:always |usually |often |sometimes |never )?(?:studies|reads|watches|cooks|plays|goes|eats|sleeps|works|walks|has|does|drinks|stays)\\b','مع [[I]] لا نضيف [[s]] إلى الفعل: [[I study]]، [[I watch TV]].'],
      ['\\bi (?:always|usually|often|sometimes|never) (?:tired|happy|busy|at|in|with)\\b','هنا نحتاج [[am]]: [[I\'m always tired]]، [[I\'m usually at home]].'],
      ['\\b(?:usually|always|often|sometimes|never) (?:am|i\'m)\\b|\\bi\'m (?:usually |always |never |often |sometimes )?(?:study|read|watch|cook|play|go|eat|sleep|work|walk|relax|have|do|drink|pray|stay)\\b','لا نضع [[am]] قبل الفعل: [[I usually study]]، لا [[I\'m study]].'],
      ['\\bi\'m (?:usually |always |often |sometimes |never )?\\w+ing\\b','للعادة نستعمل الفعل البسيط: [[I study in the evening]]، لا [[I\'m studying]].']]},
    {id:'ask',label:'اسأل: What do you do…?',accept:'\\bwhat do you (?:usually |always |often |sometimes )?do\\b',
     reply:'Me? I usually read a book, and I go to bed at ten. Good night!',reply_ar:'أنا؟ أقرأ كتاباً عادةً، وأذهب إلى النوم في العاشرة. تصبح على خير!',
     hint:'اسألها السؤال الذي سألتك إياه: [[What do you do in the evening?]]',
     example:'What do you do in the evening?',
     bad:[
      ['\\b(?:what|when|what time|how) (?:you|u)\\b','في السؤال تأتي [[do]] قبل [[you]]: [[What do you do in the evening?]]'],
      ['\\bwhat (?:are|is) you (?!doing)\\w+|\\bwhat does you\\b','مع [[you]] والفعل نستعمل [[do]]: [[What do you do in the evening?]]'],
      ['\\bwhat do you (?:usually |always )?(?:doing|does)\\b','بعد [[do you]] يأتي الفعل كما هو: [[What do you do?]]'],
      ['\\bwhat do you (?:in|at|every)\\b','ينقص الفعل [[do]] مرة ثانية: [[What do you do in the evening?]]']]}]}},

 {t:'write',ctx:'قبل النوم تفتح هاتفك. عائلتك تنتظر أخبارك!',key:'x',label:'رسالة إلى عائلتك',
  task:'اكتب رسالة قصيرة إلى عائلتك: ثلاث جمل عن يومك الجديد. قل متى تستيقظ، وماذا تفعل، واستعمل كلمة مثل [[always]] أو [[usually]] أو [[never]].',
  prompt:'Write a short message to your family. Write 3 sentences about your day: what time you get up, what you do, and one thing you always, usually or never do.',
  min:15,max:40,
  rubric:['Writes 3 clear sentences about a normal day','Uses the present simple correctly (I get up, I go, I study)','Includes at least one time phrase (at 7, in the morning, every day)','Uses at least one frequency word (always, usually, never)'],
  model:'Dear family, I get up at seven every day. I usually take the bus to university. In the evening, I study, and I never go to bed late. Love you!',
  checks:[
   ['\\bi (?:always |usually |never |often |sometimes )?(?:get|wake) up\\b','قل متى تستيقظ: [[I get up at…]]'],
   ['(?:\\bi (?:always |usually |never |often |sometimes )?(?:get|go|take|have|study|walk|eat|drink|work|read|cook|call|watch|play|sleep|like|love|live|wake|pray|do|start|finish|visit|meet|come|make|help|drive|stay|relax|write|learn|listen|talk)\\b.*?){3}','اكتب ثلاث جمل عن نفسك، في كل واحدة [[I]] وفعل: [[I get up…]]، [[I take…]]، [[I study…]].'],
   ['\\b(at '+NUM+'|in the (morning|afternoon|evening)|every (day|morning|evening|night)|at night)\\b','أضف عبارة وقت واحدة على الأقل: [[at 7]] أو [[in the morning]] أو [[every day]].'],
   ['\\b(always|usually|never|often|sometimes)\\b','استعمل كلمة تكرار: [[always]] أو [[usually]] أو [[never]].'],
   ['\\bi (always |usually |never |often |sometimes )?(get|go|take|have|study|walk|eat|drink|work|read|cook|call|watch|play|sleep|like|live|wake|pray|do|start|finish|visit|meet)\\b','اكتب عن نفسك: [[I]] ثم الفعل، مثل [[I get up…]] و[[I go…]] و[[I study…]].'],
   ['^(?!.*\\bi (always |usually |never |often |sometimes )?(gets|goes|takes|has|studies|works|walks|eats|drinks)\\b)','مع [[I]] لا نضيف s إلى الفعل: [[I get]]، [[I go]]، وليس [[I gets]].']]}
 ]},

/* ===================== EPISODE 9 (A1 finale) ===================== */
l9:{id:'l9',n:9,section:'adult',lvl:'A1',title:'يوم عمر',
 blurb:'لماذا عمر متعب دائماً؟ تحكي عن يوم شخص آخر: متى يستيقظ، وماذا يفعل، ومتى ينام.',
 hero:{left:'c',right:'a',lm:'smile',rm:'smile',b1:"Is Omar OK?",b2:"Bed at midnight!",label:'لينا تسأل سارة عن عمر المتعب'},
 skills:[['أن تتحدث عن عادات غيرك','She always gets up at six.'],['أن تضيف s إلى الفعل مع he و she','He goes · She gets up · He has'],['أن تسأل عن شخص آخر','What time does she get up?'],['أن تقارن يومك بيوم غيرك','I get up at seven. He gets up at eight.']],
 tease:'الموسم الثاني «الحياة في المدينة»: يوم الاثنين يجتمع الأصدقاء ويتحدثون عن رحلة الجمعة… ماذا رأوا؟ وماذا أكلوا؟ ستتعلم أن تحكي ما حدث بالإنجليزية!',
 steps:[
 {t:'present',ctx:'قبل أن تحكي عن عمر وسارة: لاحظ ما يتغيّر في الفعل.',title:'مع [[he]] و[[she]]: الفعل + [[s]]',
  ex:[
   {who:'a',en:'I get up at seven.',ar:'أستيقظ في السابعة.'},
   {who:'b',en:'She always gets up at six.',ar:'هي تستيقظ دائماً في السادسة.'},
   {who:'a',en:'Omar goes to bed at midnight!',ar:'عمر يذهب إلى النوم في منتصف الليل!'},
   {who:'b',en:'And Sara? What time does she get up?',ar:'وسارة؟ متى تستيقظ؟'}],
  rule:'مع [[he]] و[[she]] نضيف [[s]] إلى الفعل: [[she gets up]]، [[he goes]]، و[[have]] تصير [[has]]. وفي السؤال تأتي [[does]] ويعود الفعل بلا [[s]]: [[What time does she get up?]]',
  vs:'في العربية يتغيّر الفعل مع كل ضمير: أستيقظ، يستيقظ، تستيقظ. في الإنجليزية تغيير واحد فقط: [[s]] مع [[he]] و[[she]]. فلا نقول [[He go]]، بل [[He goes]].'},

 {t:'reply',ctx:'في الصباح تتصل بك لينا: «عمر نائم في المحاضرة مرة أخرى!»',q:'ماذا تقول للينا؟',who:'c',mood:'smile',
  en:'Omar is always tired! What time does he get up?',
  opts:['He gets up at eight.','I get up at eight.','She gets up at eight.'],a:0,
  react:{mood:'smile',en:'At eight? That\'s not early!',ar:'في الثامنة؟ ليس هذا مبكراً!'},
  hint:'لينا تسأل عن عمر، لا عنك. أيّ ضمير يناسب الرجل؟',
  ok:'مع [[he]] يأخذ الفعل [[s]]: [[He gets up]]. قارن بجملتك عن نفسك: [[I get up]].'},

 {t:'pick',ctx:'سارة تضحك وتتحدث عن عمر.',q:'ماذا يفعل عمر في منتصف الليل؟',key:'p',label:'عادة عمر',who:'a',
  en:'Omar goes to bed at midnight!',
  opts:[{art:'l8:bed',label:'يذهب إلى النوم'},{art:'l8:breakfast',label:'يتناول الفطور'},{art:'l8:shower',label:'يستحمّ'}],a:0,
  hint:'استمع إلى ما بعد [[goes]]: إلى أين يذهب عمر؟',
  ok:'مع [[he]] و[[she]] نضيف s إلى الفعل: [[Omar goes]]، [[he gets up]]. ولهذا عمر متعب دائماً!',listen:false},

 {t:'match',ctx:'الفعل نفسه، مرة عنك ومرة عن غيرك.',q:'طابق كل عبارة بمعناها',key:'m',label:'الفعل مع I ومع he / she',
  pairs:[['I go','أذهب'],['he goes','يذهب'],['I have','أتناول'],['she has','تتناول']],
  ok:'مع [[he]] و[[she]]: [[go]] تصير [[goes]]، و[[have]] تصير [[has]].'},

 {t:'dialog',ctx:'لينا تسأل سارة عن يوم عمر.',q:'ماذا تعرف عن يوم عمر؟',key:'d',label:'يوم عمر',
  lines:[
   {who:'c',en:'Does Omar have breakfast?',ar:'هل يتناول عمر الفطور؟'},
   {who:'a',en:'No, he never has breakfast. He only drinks coffee.',ar:'لا، لا يتناول الفطور أبداً. يشرب القهوة فقط.'},
   {who:'c',en:'And how does he get to university?',ar:'وكيف يذهب إلى الجامعة؟'},
   {who:'a',en:'He takes the bus. He usually sleeps on the bus!',ar:'يركب الحافلة. وعادةً ينام في الحافلة!'},
   {who:'c',en:'What time does he go to bed?',ar:'ومتى يذهب إلى النوم؟'},
   {who:'a',en:'At midnight. He always watches TV in the evening.',ar:'في منتصف الليل. يشاهد التلفاز دائماً في المساء.'}],
  opts:[{label:'يركب الحافلة، وينام في منتصف الليل'},{label:'يركب الحافلة، وينام في العاشرة'},{label:'يمشي إلى الجامعة، وينام في منتصف الليل'}],a:0,
  hint:'ابحث عن جواب سارة الثاني، ثم عن الوقت في جوابها الأخير.',
  ok:'في السؤال: [[does he get]]، [[does he go]] بلا [[s]] على الفعل. وفي الجواب: [[He takes]]، [[He watches]].',
  err:'تفصيل واحد غير صحيح. اقرأ جوابَي سارة الثاني والأخير مرة أخرى.'},

 {t:'build',ctx:'عمر يسألك عن سارة. أنت تعرف أنها تستيقظ في السادسة دائماً.',key:'b',label:'تحدّث عن سارة',who:'b',say:'And Sara? What time does she get up?',
  words:['She','always','gets','up','at','six','get','on'],
  answer:'She always gets up at six',show:'She always gets up at six.',
  hint:'مع [[she]] يأخذ الفعل s، وكلمة التكرار تأتي قبل الفعل. وأيّ حرف جر نستعمل مع الساعة؟ هناك كلمتان زائدتان.',
  ok:'الترتيب: الشخص، ثم كلمة التكرار، ثم الفعل مع s: [[She always gets up…]]'},

 {t:'type',ctx:'لينا تسأل الآن عن سارة. أنت تعرف أن سارة تركب الحافلة كل يوم.',key:'w',label:'كيف تذهب سارة؟',who:'c',say:'And Sara? How does she get to university?',
  good:['she takes the bus','she takes the bus every day','she takes the bus to university','she takes the bus to the university','she takes a bus','she goes by bus','she goes by bus every day','she goes to university by bus','she goes to the university by bus','she usually takes the bus','she always takes the bus','by bus'],
  re:['she (?:always |usually |often |sometimes )?(?:takes|gets|catches|rides) the bus(?: (?:to (?:the )?university|there))?(?: every ?(?:day|morning))?','she (?:always |usually |often |sometimes )?(?:goes|comes|gets) (?:to (?:the )?university |there )?by bus(?: every ?(?:day|morning))?'],
  answer:'She takes the bus.',
  ok:'مع [[she]]: [[takes]] و[[goes]]. قارن بجوابك عن نفسك: [[I take the bus.]]',
  hints:[
   ['\\bshe (?:always |usually |often |sometimes )?(?:take|go|get|ride|catch|come)\\b','مع [[she]] يأخذ الفعل [[s]]: [[She takes]]، [[She goes]].'],
   ['\\bshe(?:\'s| is) (?:take|takes|go|goes|taking|going)\\b','لا نضع [[is]] قبل الفعل: [[She takes the bus.]]'],
   ['^(?:he|i)\\b','السؤال عن سارة: ابدأ بـ [[She]].'],
   ['\\bby (the|a) bus\\b','نقول [[by bus]] بلا [[the]]، أو نقول [[takes the bus]].'],
   ['\\b(with|in) (the |a )?bus\\b','في الإنجليزية نقول [[by bus]] أو [[takes the bus]].'],
   ['\\b(takes|rides|gets) bus\\b','تنقصك [[the]]: [[takes the bus]].'],
   ['\\b(bas|buss|bos|baas|pus)\\b','راجع تهجئة الحافلة: b-u-s.'],
   ['^(takes?|goes|go)\\b','ابدأ بالشخص: [[She…]]']],
  hint0:'ابدأ بـ [[She]]، ثم الفعل مع [[s]].'},

 {t:'speak',ctx:'لينا تتصل وتسأل: «لماذا عمر متعب دائماً؟» أخبرها.',q:'اقرأ الجملتين بصوت واضح',key:'k',label:'تحدّث عن عمر',
  model:'Omar goes to bed at midnight. He never has breakfast.',
  note:'مع [[he]] انطق الصوت في آخر الفعل بوضوح: [[goes]] «غوز». و[[has]] تحلّ محلّ [[have]] مع [[he]] و[[she]].',
  need:[['\\bgoes to bed\\b','قل الفعل مع s: [[goes to bed]].'],['\\bat midnight\\b','اذكر الوقت: [[at midnight]].'],['\\bnever has\\b','قل إنه لا يتناول الفطور أبداً: [[never has]].']]},

 {t:'chat',ctx:'لينا تضحك: «مسكين عمر!» ثم تسألك عن شخص من حياتك أنت.',q:'حدّث لينا عن شخص تعرفه',sub:'اختر شخصاً تعرفه، وقل متى يستيقظ وماذا يفعل في المساء، ثم اسأل لينا عن سارة.',
  bot:{who:'c',goal:'Choose a person you know, say what time he or she gets up and what he or she does in the evening (verb + s), then ask Lina what time Sara gets up.',
   start:['Now tell me about a friend or someone in your family. Who is it?','والآن حدّثني عن صديق أو أحد أفراد عائلتك. من هو؟'],
   stages:[
    {id:'who',label:'اختر شخصاً تعرفه',accept:'\\b(?:my|a|an) (?:\\w+ )?(friend|brother|sister|mother|father|mom|dad|mum|wife|husband|son|daughter|uncle|aunt|cousin|classmate|roommate|neighbour|neighbor|teacher|colleague|grandfather|grandmother)\\b',
     reply:'Nice! What time does he get up?',reply_ar:'جميل! ومتى يستيقظ؟',
     react:[['^(?:sister|mother|mom|mum|wife|daughter|aunt|grandmother)$','Nice! What time does she get up?','جميل! ومتى تستيقظ؟']],
     hint:'اذكر شخصاً تعرفه جيداً: [[my friend]]، [[my brother]]، [[my mother]].',
     example:'It\'s my brother.'},
    {id:'up',label:'قل متى يستيقظ: الفعل مع s',accept:'\\b(?:gets|wakes) up (?:\\w+ ){0,3}?(?:at|around|about) '+NUM+'\\b',
     reply:'OK! And what does he do in the evening?',reply_ar:'حسناً! وماذا يفعل في المساء؟',
     react:[['\\b(?:she|sister|mother|mom|mum|wife|daughter|aunt|grandmother)\\b','OK! And what does she do in the evening?','حسناً! وماذا تفعل في المساء؟']],
     hint:'ابدأ بـ [[He]] أو [[She]]، ثم الفعل مع [[s]]، ثم الساعة: [[He gets up at seven.]]',
     example:'He gets up at seven.',after:'ممتاز! [[gets]] مع [[he]] و[[she]].',
     bad:[
      ['\\b(?:he|she|brother|sister|mother|father|friend|wife|husband|son|daughter|mom|dad|mum) (?:always |usually |often |sometimes |never )?(?:get|wake) up\\b','مع [[he]] و[[she]] يأخذ الفعل [[s]]: [[He gets up at seven.]]'],
      ['\\b(?:he|she)(?:\'s| is) (?:always |usually )?(?:get|gets|wake|wakes)\\b','لا نضع [[is]] قبل الفعل: [[He gets up]]، لا [[He is get up]].'],
      ['\\b(?:gets|wakes) up (?:\\w+ )?(?:on|in) '+NUM+'\\b','مع الساعة نستعمل [[at]]: [[at seven]].'],
      ['\\b(?:gets|wakes) up '+NUM+'\\b','ينقص [[at]] قبل الساعة: [[He gets up at seven.]]'],
      ['\\bi (?:always |usually )?(?:get|wake) up\\b','السؤال عن الشخص الآخر: ابدأ بـ [[He]] أو [[She]].']]},
    {id:'evening',label:'قل ماذا يفعل في المساء',accept:'\\b(?:studies|reads|watches|cooks|calls|plays|goes|walks|sleeps|eats|has|works|listens|talks|does|writes|relaxes|visits|drinks|meets|learns|prays|cleans|stays|rests|sees|helps|spends|uses|makes|takes|gets|comes|chats|sits|exercises|prepares|runs|swims|shops|likes|loves|enjoys|doesn\'t \\w+)\\b',min:3,
     reply:'Sounds like a nice evening!',reply_ar:'يبدو مساءً لطيفاً!',
     hint:'قل ماذا يفعل في المساء، والفعل مع [[s]]: [[She studies]]، [[He watches TV]].',
     example:'He watches TV in the evening.',after:'دورك الآن: اسأل لينا متى تستيقظ سارة.',
     bad:[
      ['\\b(?:he|she)(?:\'s| is) (?:always |usually |often )?(?:study|studies|read|reads|watch|watches|play|plays|go|goes|work|works|cook|cooks)\\b','لا نضع [[is]] قبل الفعل: [[She studies]]، لا [[She is study]].'],
      ['\\b(?:he|she)(?:\'s| is) (?:always |usually |often )?\\w+ing\\b','للعادة نستعمل الفعل البسيط مع [[s]]: [[He watches TV in the evening.]]'],
      ['\\b(?:he|she|brother|sister|mother|father|friend) (?:always |usually |often |sometimes |never )?(?:study|read|watch|cook|play|go|eat|sleep|work|have|do|drink|stay|pray|listen|relax|walk|visit|meet)\\b','مع [[he]] و[[she]] يأخذ الفعل [[s]]: [[He watches TV]]، [[She studies]].'],
      ['\\b(?:he|she) (?:don\'t|do not|dont)\\b','مع [[he]] و[[she]] نقول [[doesn\'t]]: [[She doesn\'t watch TV.]]'],
      ['\\b(?:haves|gos|studys|watchs|dos)\\b','انتبه للتهجئة: [[has]]، [[goes]]، [[studies]]، [[watches]]، [[does]].'],
      ['^i (?:always |usually |often )?(?:study|read|watch|play|go|work|have|cook)\\b','تحدّث عن الشخص الآخر: ابدأ بـ [[He]] أو [[She]].']]},
    {id:'ask',label:'اسأل: What time does she…?',accept:'\\b(?:what time|when) does (?:sara|she) (?:usually |always )?(?:get|wake) up\\b',
     reply:'She always gets up at six. Not like Omar! See you tomorrow!',reply_ar:'تستيقظ دائماً في السادسة. ليست مثل عمر! أراك غداً!',
     hint:'اسأل كما سأل عمر عن سارة: [[What time does she get up?]]',
     example:'What time does Sara get up?',
     bad:[
      ['\\b(?:what time|when) (?:sara|she)\\b','في السؤال تأتي [[does]] قبل الشخص: [[What time does she get up?]]'],
      ['\\bdoes (?:sara|she) (?:usually |always )?(?:gets|wakes)\\b','بعد [[does]] يعود الفعل بلا [[s]]: [[does she get up]].'],
      ['\\b(?:what time|when) do (?:sara|she)\\b','مع [[she]] نستعمل [[does]]: [[What time does she get up?]]'],
      ['\\b(?:what time|when) is (?:sara|she) (?:get|wake)','مع الأفعال نستعمل [[does]]، لا [[is]]: [[What time does she get up?]]']]}]}}
 ]}

});
})();
