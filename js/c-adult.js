/* Adult season 1 — episodes 3 to 6 (A1). */
(function(){
window.CONTENT=window.CONTENT||{eps:{},art:{},cast:{},tests:{}};
var CONTENT=window.CONTENT;

Object.assign(CONTENT.cast,{
 d:{name:'سام',en:'Sam',body:'#9CC3D5',hair:'#3D405B',skin:'#8C5A3C',style:'short',voice:'rounded'},
 e:{name:'نور',en:'Noor',body:'#B8B3D9',hair:'#3D405B',skin:'#E8B894',style:'long',voice:'airy'}
});

/* ---------- art helpers (local, no globals) ---------- */
function svg(s){return '<svg viewBox="0 0 100 100" aria-hidden="true">'+s+'</svg>';}
function shirt(c){return svg(
 '<path d="M34 16 L18 22 L6 42 L19 50 L26 41 V86 H74 V41 L81 50 L94 42 L82 22 L66 16 Q50 26 34 16 Z" fill="'+c+'"/>'+
 '<path d="M34 16 L50 30 L41 38 Z M66 16 L50 30 L59 38 Z" fill="#FFFFFF"/>'+
 '<rect x="49" y="30" width="2" height="56" fill="#3D405B" opacity="0.35"/>'+
 '<circle cx="50" cy="46" r="2.4" fill="#FFFFFF"/><circle cx="50" cy="60" r="2.4" fill="#FFFFFF"/><circle cx="50" cy="74" r="2.4" fill="#FFFFFF"/>');}
function hand(deg,len){var r=deg*Math.PI/180;return [ (50+len*Math.sin(r)).toFixed(1),(50-len*Math.cos(r)).toFixed(1)];}
function clock(h,m){
 var hp=hand(((h%12)+m/60)*30,20),mp=hand(m*6,31);
 return svg(
 '<circle cx="50" cy="50" r="44" fill="#3D5A80"/><circle cx="50" cy="50" r="38" fill="#E8EEF5"/>'+
 '<rect x="48" y="15" width="4" height="8" fill="#3D405B"/><rect x="48" y="77" width="4" height="8" fill="#3D405B"/>'+
 '<rect x="15" y="48" width="8" height="4" fill="#3D405B"/><rect x="77" y="48" width="8" height="4" fill="#3D405B"/>'+
 '<line x1="50" y1="50" x2="'+hp[0]+'" y2="'+hp[1]+'" stroke="#1C2430" stroke-width="6" stroke-linecap="round"/>'+
 '<line x1="50" y1="50" x2="'+mp[0]+'" y2="'+mp[1]+'" stroke="#C9627A" stroke-width="3.5" stroke-linecap="round"/>'+
 '<circle cx="50" cy="50" r="4" fill="#1C2430"/>');}
function shoe(x,y,c){return '<g transform="translate('+x+' '+y+')">'+
 '<path d="M0 30 V12 Q0 6 6 6 H14 Q18 15 28 17 L40 20 Q46 22 46 28 V30 Z" fill="'+c+'"/>'+
 '<rect x="0" y="29" width="46" height="5" rx="2.5" fill="#B8B3D9"/>'+
 '<rect x="16" y="12" width="2" height="6" fill="#FFFFFF"/><rect x="21" y="14" width="2" height="6" fill="#FFFFFF"/></g>';}

Object.assign(CONTENT.art,{
 coffee:function(){return svg(
  '<ellipse cx="48" cy="82" rx="36" ry="6" fill="#B8B3D9"/>'+
  '<path d="M74 46 C88 46 88 68 70 68" fill="none" stroke="#C9627A" stroke-width="6" stroke-linecap="round"/>'+
  '<path d="M22 40 H74 L69 74 Q68 80 62 80 H34 Q28 80 27 74 Z" fill="#C9627A"/>'+
  '<ellipse cx="48" cy="40" rx="26" ry="5" fill="#8C5A3C"/>'+
  '<path d="M40 30 C36 25 44 21 40 14 M54 30 C50 25 58 21 54 14" fill="none" stroke="#9CC3D5" stroke-width="3" stroke-linecap="round"/>');},
 tea:function(){return svg(
  '<path d="M28 56 L9 40 L6 44 L25 70 Z" fill="#81B29A"/>'+
  '<path d="M72 46 C88 46 88 72 70 72" fill="none" stroke="#81B29A" stroke-width="6" stroke-linecap="round"/>'+
  '<path d="M26 52 A24 22 0 0 1 74 52 V66 Q74 80 60 80 H40 Q26 80 26 66 Z" fill="#81B29A"/>'+
  '<rect x="26" y="58" width="48" height="6" fill="#B8B3D9"/>'+
  '<rect x="39" y="27" width="22" height="6" rx="3" fill="#3D5A80"/><circle cx="50" cy="23" r="4.5" fill="#3D5A80"/>'+
  '<ellipse cx="50" cy="84" rx="30" ry="4" fill="#B8B3D9"/>');},
 water:function(){return svg(
  '<rect x="43" y="8" width="14" height="9" rx="2" fill="#3D5A80"/>'+
  '<path d="M44 17 H56 V25 L65 36 V86 Q65 92 59 92 H41 Q35 92 35 86 V36 L44 25 Z" fill="#9CC3D5"/>'+
  '<rect x="35" y="50" width="30" height="18" fill="#3D5A80"/>'+
  '<path d="M50 54 Q55 60 50 64 Q45 60 50 54 Z" fill="#FFFFFF"/>');},
 cake:function(){return svg(
  '<ellipse cx="50" cy="82" rx="40" ry="6" fill="#B8B3D9"/>'+
  '<rect x="20" y="46" width="60" height="34" rx="4" fill="#8C5A3C"/>'+
  '<rect x="20" y="62" width="60" height="5" fill="#B8B3D9"/>'+
  '<path d="M20 50 Q20 46 24 46 H76 Q80 46 80 50 V55 Q74 61 68 55 Q62 61 56 55 Q50 61 44 55 Q38 61 32 55 Q26 61 20 55 Z" fill="#B8B3D9"/>'+
  '<circle cx="50" cy="39" r="6.5" fill="#C9627A"/><path d="M50 33 Q52 26 58 24" fill="none" stroke="#81B29A" stroke-width="2.5" stroke-linecap="round"/>');},
 sandwich:function(){return svg(
  '<rect x="12" y="62" width="76" height="16" rx="6" fill="#8C5A3C"/><rect x="15" y="62" width="70" height="12" rx="5" fill="#B8B3D9"/>'+
  '<rect x="16" y="55" width="68" height="8" fill="#C9627A"/>'+
  '<path d="M10 50 Q16 44 22 50 T34 50 T46 50 T58 50 T70 50 T82 50 T94 50 V57 H10 Z" fill="#81B29A"/>'+
  '<path d="M12 46 V40 Q12 26 30 26 H70 Q88 26 88 40 V46 Z" fill="#8C5A3C"/><path d="M15 46 V41 Q15 30 30 30 H70 Q85 30 85 41 V46 Z" fill="#B8B3D9"/>');},
 tag:function(){return svg(
  '<path d="M48 12 H86 V50 L46 90 L8 52 Z" fill="#81B29A"/>'+
  '<circle cx="72" cy="26" r="6" fill="#FFFFFF"/>'+
  '<path d="M72 26 Q86 10 96 14" fill="none" stroke="#3D405B" stroke-width="2.5" stroke-linecap="round"/>'+
  '<rect x="30" y="46" width="26" height="6" rx="3" fill="#FFFFFF" transform="rotate(-45 43 49)"/>');},
 sheep:function(){return svg(
  '<circle cx="50" cy="50" r="46" fill="#81B29A"/>'+
  '<rect x="34" y="62" width="6" height="18" fill="#3D405B"/><rect x="58" y="62" width="6" height="18" fill="#3D405B"/>'+
  '<circle cx="36" cy="48" r="12" fill="#FFFFFF"/><circle cx="50" cy="42" r="13" fill="#FFFFFF"/><circle cx="62" cy="50" r="12" fill="#FFFFFF"/><circle cx="46" cy="58" r="12" fill="#FFFFFF"/><circle cx="60" cy="60" r="10" fill="#FFFFFF"/>'+
  '<ellipse cx="25" cy="50" rx="8" ry="10" fill="#3D405B"/><ellipse cx="18" cy="45" rx="4" ry="2.5" fill="#3D405B"/>');},
 ship:function(){return svg(
  '<rect x="55" y="24" width="11" height="20" fill="#C9627A"/>'+
  '<rect x="28" y="42" width="44" height="18" fill="#B8B3D9"/>'+
  '<circle cx="38" cy="51" r="3" fill="#3D5A80"/><circle cx="50" cy="51" r="3" fill="#3D5A80"/><circle cx="62" cy="51" r="3" fill="#3D5A80"/>'+
  '<path d="M10 60 H90 L79 78 H21 Z" fill="#3D5A80"/>'+
  '<path d="M4 82 Q12 76 20 82 T36 82 T52 82 T68 82 T84 82 T100 82 V94 H4 Z" fill="#9CC3D5"/>');},
 three:function(){return svg(
  '<circle cx="20" cy="50" r="13" fill="#C9627A"/><circle cx="50" cy="50" r="13" fill="#C9627A"/><circle cx="80" cy="50" r="13" fill="#C9627A"/>');},
 tree:function(){return svg(
  '<rect x="44" y="56" width="12" height="32" rx="2" fill="#8C5A3C"/>'+
  '<circle cx="50" cy="38" r="26" fill="#81B29A"/><circle cx="32" cy="50" r="14" fill="#81B29A"/><circle cx="68" cy="50" r="14" fill="#81B29A"/>');},
 doctor:function(){return svg(
  '<path d="M38 34 V24 Q38 18 44 18 H56 Q62 18 62 24 V34" fill="none" stroke="#3D405B" stroke-width="5"/>'+
  '<rect x="16" y="32" width="68" height="50" rx="8" fill="#C9627A"/>'+
  '<rect x="44" y="43" width="12" height="28" rx="2" fill="#FFFFFF"/><rect x="36" y="51" width="28" height="12" rx="2" fill="#FFFFFF"/>');},
 teacher:function(){return svg(
  '<rect x="24" y="74" width="5" height="20" fill="#8C5A3C" transform="rotate(12 26 74)"/><rect x="71" y="74" width="5" height="20" fill="#8C5A3C" transform="rotate(-12 74 74)"/>'+
  '<rect x="10" y="16" width="80" height="60" rx="3" fill="#8C5A3C"/><rect x="15" y="21" width="70" height="50" fill="#3D405B"/>'+
  '<path d="M22 34 Q30 28 38 34 T54 34 M22 48 H60 M22 60 H46" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>'+
  '<circle cx="72" cy="54" r="7" fill="#C9627A"/><rect x="71" y="44" width="2" height="5" fill="#81B29A"/>');},
 engineer:function(){return svg(
  '<path d="M20 66 A30 30 0 0 1 80 66 Z" fill="#F2C230"/>'+
  '<rect x="44" y="34" width="12" height="32" rx="3" fill="#C9627A"/>'+
  '<rect x="10" y="64" width="80" height="10" rx="5" fill="#D9BD2B"/><rect x="20" y="70" width="60" height="4" fill="#C9627A"/>');},
 student:function(){return svg(
  '<path d="M28 48 V64 Q28 74 50 74 Q72 74 72 64 V48 L50 56 Z" fill="#3D5A80"/>'+
  '<path d="M50 24 L92 40 L50 56 L8 40 Z" fill="#3D405B"/>'+
  '<path d="M50 40 L80 46 V66" fill="none" stroke="#B8B3D9" stroke-width="3" stroke-linecap="round"/>'+
  '<rect x="76" y="64" width="8" height="12" rx="2" fill="#B8B3D9"/>');},
 'shirt:blue':function(){return shirt('#3D5A80');},
 'shirt:green':function(){return shirt('#81B29A');},
 'shirt:yellow':function(){return shirt('#F2C230');},
 'shirt:red':function(){return shirt('#D64545');},
 dress:function(){return svg(
  '<rect x="40" y="8" width="4" height="12" fill="#81B29A"/><rect x="56" y="8" width="4" height="12" fill="#81B29A"/>'+
  '<path d="M38 18 Q50 26 62 18 L64 40 L84 90 H16 L36 40 Z" fill="#81B29A"/>'+
  '<rect x="35" y="38" width="30" height="6" rx="2" fill="#3D5A80"/>');},
 shoes:function(){return svg(shoe(44,30,'#3D5A80')+shoe(8,48,'#3D5A80'));},
 bag:function(){return svg(
  '<path d="M34 42 V32 Q34 18 50 18 Q66 18 66 32 V42" fill="none" stroke="#8C5A3C" stroke-width="5"/>'+
  '<path d="M22 40 H78 L86 84 Q86 88 82 88 H18 Q14 88 14 84 Z" fill="#C9627A"/>'+
  '<rect x="18" y="52" width="64" height="5" fill="#8C5A3C"/>'+
  '<rect x="44" y="49" width="12" height="11" rx="2" fill="#B8B3D9"/>');},
 calendar:function(){return svg(
  '<rect x="12" y="18" width="76" height="70" rx="6" fill="#B8B3D9"/>'+
  '<path d="M12 24 Q12 18 18 18 H82 Q88 18 88 24 V36 H12 Z" fill="#C9627A"/>'+
  '<rect x="28" y="10" width="6" height="16" rx="3" fill="#3D405B"/><rect x="66" y="10" width="6" height="16" rx="3" fill="#3D405B"/>'+
  '<rect x="20" y="44" width="12" height="10" fill="#FFFFFF"/><rect x="38" y="44" width="12" height="10" fill="#FFFFFF"/><rect x="56" y="44" width="12" height="10" fill="#FFFFFF"/><rect x="74" y="44" width="8" height="10" fill="#FFFFFF"/>'+
  '<rect x="20" y="60" width="12" height="10" fill="#FFFFFF"/><rect x="38" y="60" width="12" height="10" fill="#FFFFFF"/><rect x="56" y="60" width="12" height="10" fill="#3D5A80"/><rect x="74" y="60" width="8" height="10" fill="#FFFFFF"/>'+
  '<rect x="20" y="74" width="12" height="8" fill="#FFFFFF"/><rect x="38" y="74" width="12" height="8" fill="#FFFFFF"/>');},
 car:function(){return svg(
  '<path d="M26 50 L34 32 Q36 28 40 28 H62 Q66 28 68 32 L76 50 Z" fill="#C9627A"/>'+
  '<path d="M33 49 L39 34 H49 V49 Z M53 49 V34 H61 L68 49 Z" fill="#9CC3D5"/>'+
  '<rect x="8" y="48" width="84" height="22" rx="8" fill="#C9627A"/>'+
  '<rect x="84" y="54" width="8" height="5" rx="2" fill="#B8B3D9"/><rect x="8" y="54" width="6" height="5" rx="2" fill="#3D405B"/>'+
  '<circle cx="28" cy="72" r="10" fill="#3D405B"/><circle cx="72" cy="72" r="10" fill="#3D405B"/>'+
  '<circle cx="28" cy="72" r="4" fill="#FFFFFF"/><circle cx="72" cy="72" r="4" fill="#FFFFFF"/>');},
 'clock:9':function(){return clock(9,0);},
 'clock:3':function(){return clock(3,0);},
 'clock:12':function(){return clock(12,0);},
 'clock:915':function(){return clock(9,15);},
 'clock:950':function(){return clock(9,50);}
});

/* shared pieces for the chat `bad` patterns and typed answers of episodes 3–5 */
var POLITE='please|can i|could i|may i|i\'d like|i would like';
var DRINKS='coffee|tea|water|juice|milk|latte|cappuccino|espresso|mocha|americano|hot chocolate|lemonade|cola|coke|pepsi|soda|milkshake|smoothie';
var FOODS='cake|cheesecake|cupcake|sandwich|cookie|croissant|muffin|donut|doughnut|brownie|biscuit|pie|salad|toast|bagel|burger|pizza|waffle|pancake';
var JOB_C='doctor|teacher|student|nurse|driver|cook|farmer|pilot|lawyer|dentist|housewife|manager|businessman|businesswoman|policeman|policewoman|soldier|mechanic|carpenter|plumber|pharmacist|programmer|developer|designer|worker|chef|baker|secretary|professor|lecturer|hairdresser|barber|salesman|saleswoman|writer|journalist|tailor|builder|butcher|waiter|waitress|cashier|guard|scientist|vet|surgeon|translator|principal|trader|merchant|shopkeeper|photographer|singer|musician|player|footballer|coach|cleaner|fisherman|sailor|judge|clerk|banker|consultant|technician|librarian|receptionist|painter|director|supervisor|firefighter';
var JOB_V='engineer|accountant|employee|officer|electrician|artist|architect|owner|imam|analyst|assistant|agent';
var COLORS='red|blue|green|yellow|brown|black|white|pink|purple|orange|grey|gray';
var SPELL_PLEASE=['\\b(?:blease|bleas|pleas|plz|pls|plese|pleaze)\\b','انتبه للتهجئة: [[please]]، وتبدأ بحرف [[p]].'];
/* a polite refusal on its own: natural after "Anything to eat?" or "Anything else?", but the stage practises ordering */
var NO_MORE='^(?:no|nope|nothing)(?: (?:thanks|thank you|thank u|i\'m (?:fine|good|ok|okay)))?(?: sam)?$|^(?:that\'s all|that is all|i\'m (?:fine|good|ok|okay))(?: (?:thanks|thank you))?$';
var CAN_ORDER=['\\bi can (?:have|get)\\b|\\bcan i (?:has|having|to have|had)\\b','ترتيب السؤال: [[Can I have…?]] تأتي [[Can]] قبل [[I]]، وبعدهما [[have]] كما هو.'];

Object.assign(CONTENT.eps,{

/* ===================== EPISODE 3 ===================== */
l3:{id:'l3',n:3,section:'adult',lvl:'A1',title:'في المقهى',
 blurb:'تطلب مشروبك وطعامك، وتفهم السعر، وتدفع بأدب.',
 hero:{left:'b',right:'d',lm:'smile',rm:'wave',b1:"Hi, Sam!",b2:"Hello, Omar!",label:'سام النادل يرحّب بعمر في المقهى'},
 skills:[['أن تطلب مشروباً أو طعاماً','A coffee, please.'],['أن تطلب بأدب','Can I have a tea, please?'],['أن تعدّ من 1 إلى 10','one, two, three…'],['أن تفهم السعر','It\'s four dollars.']],
 tease:'في المقهى يُخرج عمر هاتفه ويقول: «تعال، سأريك صور عائلتي!»… هل تستطيع أن تتحدث عن عائلتك بالإنجليزية؟',
 steps:[
 {t:'present',ctx:'قبل أن تدخل المقهى: هكذا يطلب الناس هنا.',title:'الطلب بأدب: [[Can I have…, please?]]',
  ex:[
   {who:'c',en:'Can I have a tea, please?',ar:'هل لي بكوب شاي، من فضلك؟'},
   {who:'b',en:'Can I have a sandwich, please?',ar:'هل لي بشطيرة، من فضلك؟'},
   {who:'b',en:'I\'m fine, thanks. A coffee, please.',ar:'أنا بخير، شكراً. قهوة، من فضلك.'},
   {who:'b',en:'Here you are. Thank you!',ar:'تفضّل. شكراً لك!'}],
  rule:'للطلب: [[Can I have]] ثم ما تريد ثم [[please]]. والطلب القصير: [[A coffee, please.]] وقبل الشيء الواحد نضع [[a]].',
  vs:'في العربية نقول «أريد قهوة» أو «أعطني قهوة» ولا حرج. في الإنجليزية [[Give me a coffee]] تبدو أمراً، فنطلب بسؤال: [[Can I have a coffee, please?]]'},

 {t:'reply',ctx:'تدخل المقهى مع عمر ولينا. النادل سام يبتسم لك.',q:'ماذا تقول لسام؟',who:'d',mood:'wave',
  en:'Good morning! What can I get for you?',
  opts:['A coffee, please.','I\'m fine, thanks.','Nice to meet you.'],a:0,
  react:{mood:'smile',en:'Sure! One coffee.',ar:'حسناً! قهوة واحدة.'},
  hint:'سام لا يسأل من أين أنت. هو يسأل ماذا تريد أن تشرب.',
  ok:'كلمة [[please]] تجعل طلبك مهذباً، وتأتي عادةً في آخر الجملة: [[A coffee, please.]]'},

 {t:'guess',ctx:'لينا تنظر إلى القائمة، ثم تتكلم مع سام.',q:'ماذا قالت لينا؟',who:'c',mood:'smile',
  en:'Can I have a tea, please?',
  opts:['هل لي بكوب شاي، من فضلك؟','هل تحب الشاي أكثر من القهوة؟','الشاي في هذا المقهى ساخن جداً.'],a:0,
  hint:'لينا لا تسأل سام عن رأيه، ولا تصف الشاي. هي تريد شيئاً لنفسها.',
  ok:'[[Can I have…?]] طريقة مهذبة للطلب. ضع بعدها ما تريد: [[a tea]]، [[a cake]]، [[a sandwich]].'},

 {t:'pick',ctx:'عمر جائع قليلاً. يطلب شيئاً للأكل.',q:'ماذا طلب عمر؟',key:'p',label:'طلب عمر',who:'b',
  en:'Can I have a sandwich, please?',
  opts:[{art:'sandwich',label:'شطيرة'},{art:'cake',label:'كعكة'},{art:'coffee',label:'قهوة'},{art:'tea',label:'شاي'}],a:0,
  hint:'استمع إلى الكلمة التي تأتي بعد [[a]] مباشرةً. هل هي مشروب أم طعام؟',
  ok:'[[sandwich]] = شطيرة. عمر جائع، أي [[hungry]]، لذلك طلب طعاماً لا مشروباً.',listen:false},

 {t:'match',ctx:'سام يكتب الحساب. الأرقام مهمة في المقهى!',q:'طابق كل عبارة بمعناها',key:'m',label:'الأرقام',
  pairs:[['three','ثلاثة'],['five','خمسة'],['eight','ثمانية'],['ten','عشرة']],
  ok:'الأرقام من 1 إلى 10: [[one, two, three, four, five, six, seven, eight, nine, ten]].'},

 {t:'build',ctx:'سام يعدّ الأكواب على الصينية بصوت عالٍ.',key:'b2',label:'ترتيب الأرقام',who:'d',say:'رتّب الأرقام من الأصغر إلى الأكبر.',
  words:['one','two','four','six','seven','nine'],
  answer:'one two four six seven nine',show:'one, two, four, six, seven, nine',
  hint:'ابدأ بـ [[one]] أي 1، ثم [[two]] أي 2. وبعدهما: [[four]] 4، [[six]] 6، [[seven]] 7، [[nine]] 9.',
  ok:'مع [[three]] و[[five]] و[[eight]] و[[ten]] صرت تعرف الأرقام العشرة كلها.'},

 {t:'pair',at:9.5,ctx:'سام يقول إن القهوة هنا [[cheap]]. انتبه: هذه الكلمة تشبه كلمة أخرى!',q:'استمع وميّز بين الكلمتين',key:'s',label:'ch أم sh؟',
  words:[{en:'cheap',ar:'رخيص',art:'tag'},{en:'sheep',ar:'خروف',art:'sheep'}],
  tip:'في [[ch]] يضرب طرف اللسان خلف الأسنان العليا أولاً ثم يخرج الهواء: «تْش» معاً، مثل «تشاي» في بعض اللهجات. أما [[sh]] فهو «ش» فقط بلا ضربة. قل «تْشيب» لـ [[cheap]] و«شيب» لـ [[sheep]].'},

 {t:'dialog',ctx:'تستمع إلى عمر وهو يطلب ويدفع.',q:'ماذا اشترى عمر، وبكم؟',key:'d',label:'عمر يدفع',
  lines:[
   {who:'d',en:'Good morning, Omar! How are you?',ar:'صباح الخير يا عمر! كيف حالك؟'},
   {who:'b',en:'I\'m fine, thanks. A coffee, please.',ar:'أنا بخير، شكراً. قهوة، من فضلك.'},
   {who:'d',en:'Sure. Anything else?',ar:'حسناً. هل تريد شيئاً آخر؟'},
   {who:'b',en:'Can I have a cake, too?',ar:'هل يمكنني أن أحصل على كعكة أيضاً؟'},
   {who:'d',en:'Of course. It\'s eight dollars.',ar:'طبعاً. المجموع ثمانية دولارات.'},
   {who:'b',en:'Here you are. Thank you!',ar:'تفضّل. شكراً لك!'}],
  opts:[{art:'cake',label:'قهوة وكعكة بثمانية دولارات'},{art:'sandwich',label:'قهوة وشطيرة بثمانية دولارات'},{art:'tea',label:'شاي وكعكة بخمسة دولارات'}],a:0,
  hint:'ارجع إلى الطلب الثاني لعمر، ثم إلى الرقم في آخر كلام سام.',
  ok:'[[Here you are.]] = تفضّل. نقولها عندما نعطي شخصاً شيئاً، مثل النقود.',
  err:'ليس هذا بالضبط. اقرأ الحوار مرة أخرى وركّز على الطلب الثاني والرقم.'},

 {t:'build',ctx:'دورك الآن. تريد شاياً، وتطلبه بأدب.',key:'b',label:'اطلب بأدب',who:'d',say:'What would you like?',
  words:['Can','I','have','a','tea','please','from','is'],
  answer:'Can I have a tea please',show:'Can I have a tea, please?',
  hint:'ابدأ بالكلمتين اللتين تطلبان الإذن، وضع الكلمة المهذبة في النهاية. هناك كلمتان زائدتان.',
  ok:'رائع! في السؤال يأتي [[Can]] قبل [[I]]: [[Can I…?]]'},

 {t:'type',ctx:'سام يضع القهوة أمامك ويبتسم. ردّ عليه بكلمتين.',key:'w',label:'اشكر سام',who:'d',say:'Here\'s your coffee!',
  good:['thank you','thanks','thank you very much','thanks a lot','thank you so much','thanks sam','thank you sam','thanks so much','thanks very much','many thanks','oh thank you','oh thanks','great thanks','great thank you','wow thanks','wow thank you','ok thanks','ok thank you','okay thanks','okay thank you','nice thank you','nice thanks','thank you very much sam','thank you so much sam','thanks a lot sam','thanks so much sam','cheers'],
  answer:'Thank you!',
  re:['(?:oh |wow |ok |okay |great |nice )?(?:thank you|thanks)(?: (?:very much|so much|a lot))?(?: sam)?(?: (?:very much|so much|a lot))?'],
  ok:'[[Thank you]] و[[Thanks]] كلاهما صحيح. [[Thanks]] أخفّ وأكثر ودّاً.',
  hints:[
   ['\\b(tank|tanks|tenk|thnk|thnx|thx|thak|thanke)\\b','قريب جداً! راجع التهجئة: الكلمة تبدأ بالحرفين th مثل صوت «ث».'],
   ['\\bthank\\b(?! you)','مع [[thank]] تحتاج كلمة بعدها: لمن الشكر؟'],
   ['\\b(yu|yo|u)\\b','اكتب الكلمة الثانية كاملة: ثلاثة أحرف.'],
   ['\\bplease\\b','[[please]] للطلب. أنت الآن تشكر سام، لا تطلب منه.']],
  hint0:'سام أعطاك القهوة. ماذا تقول له لتشكره؟'},

 {t:'speak',ctx:'تريد قهوة أخرى. قلها بصوتك لسام.',q:'اقرأ الجملة بصوت واضح',key:'k',label:'اطلب بصوتك',
  model:'Can I have a coffee, please?',
  note:'انتبه لصوتين: [[p]] في [[please]] بنفخة هواء، فلا تقل «بليز». و[[v]] في [[have]]: أسنانك العليا على شفتك السفلى، فلا تقل «هاف».',
  need:[['\\bcan i have\\b','ابدأ بالكلمات الثلاث متتالية: [[Can I have]].'],['\\bhave (?:a |an |one |some |the )?coffee\\b','بعد [[have]] قل [[a coffee]] بوضوح.'],['\\bplease\\b','أنهِ طلبك بالكلمة المهذبة.']]},

 {t:'chat',ctx:'المقهى هادئ الآن. سام ينتظر طلبك.',q:'دورك في المقهى',sub:'اطلب مشروباً، ثم شيئاً للأكل، ثم اطلب شيئاً آخر بسؤال، وادفع واشكر سام.',
  bot:{who:'d',goal:'Order a drink and some food politely, ask for one more thing with "Can I have…?", then pay and thank Sam.',
   start:['Hi again! What can I get for you?','أهلاً مجدداً! ماذا أحضر لك؟'],
   stages:[
    {id:'drink',label:'اطلب مشروباً',accept:'\\b(coffee|tea|water|juice|milk|latte|cappuccino|espresso|mocha|americano|hot chocolate|lemonade|cola|coke|pepsi|soda|milkshake|smoothie)s?\\b',
     reply:'$1? Sure! Anything to eat?',reply_ar:'حسناً! هل تريد شيئاً تأكله؟',
     hint:'اطلب مشروباً: قهوة أو شاي أو ماء، ولا تنسَ الكلمة المهذبة.',
     example:'A coffee, please.',after:'جميل! طلبت بأدب، كما يُطلب في المقهى.',
     bad:[
      ['\\b(?:coffe|cofee|cofe|cofi|kofi|coffie|caffee|cofy)\\b','قريب جداً! التهجئة: [[coffee]] بحرفي [[f]] وحرفي [[e]].'],
      ['\\b(?:tee|tae|shai|shay)\\b','قريب جداً! التهجئة: [[tea]].'],
      SPELL_PLEASE,
      ['\\b(?:give|bring) me\\b','[[Give me]] تبدو أمراً جافاً. الألطف: [[Can I have a coffee, please?]]'],
      ['\\bi (?:don\'t|do not) (?:like|want)\\b','سام يسأل ماذا تريد. اطلب مشروباً: [[A tea, please.]]'],
      CAN_ORDER,
      ['^(?!.*\\b(?:'+POLITE+')\\b).*\\b(?:'+DRINKS+')s?\\b','طلبك مفهوم، لكن تنقصه الكلمة المهذبة. أضف [[please]] في آخره: [[A coffee, please.]]']]},
    {id:'food',label:'اطلب شيئاً للأكل',accept:'\\b(cake|cheesecake|cupcake|sandwich|cookie|croissant|muffin|donut|doughnut|brownie|biscuit|pie|salad|toast|bagel|burger|pizza|waffle|pancake)(?:s|es)?\\b',
     reply:'$1? Good choice! Anything else?',reply_ar:'اختيار جيد! هل تريد شيئاً آخر؟',
     hint:'اطلب شيئاً تأكله: كعكة أو شطيرة. جرّب السؤال المهذب الذي تعلّمته.',
     example:'Can I have a cake, please?',after:'دورك الآن: اطلب شيئاً آخر، وهذه المرة بالسؤال [[Can I have…?]]',
     bad:[
      [NO_MORE,'ردّك طبيعي ومهذب. لكن في هذا التمرين جرّب أن تطلب شيئاً تأكله: [[Can I have a cake, please?]]','soft'],
      ['\\b(?:sandwitch|sandwish|sandwhich|sanwich|sandwch|sandwech|sandwitsh)(?:es)?\\b','قريب جداً! التهجئة: [[sandwich]].'],
      ['\\b(?:cak|kake|keik|kek|cacke)\\b','قريب جداً! التهجئة: [[cake]].'],
      SPELL_PLEASE,
      ['\\b(?:give|bring) me\\b','[[Give me]] تبدو أمراً جافاً. الألطف: [[Can I have a cake, please?]]'],
      CAN_ORDER,
      ['^(?!.*\\b(?:'+POLITE+')\\b).*\\b(?:'+FOODS+')(?:s|es)?\\b','طلبك مفهوم، لكن تنقصه الكلمة المهذبة. قل: [[Can I have a cake, please?]]']]},
    {id:'more',label:'اطلب شيئاً آخر بالسؤال Can I have',accept:'\\b(?:can|could|may) i (?:also )?(?:have|get)\\b',min:4,
     reply:'Of course! It\'s seven dollars.',reply_ar:'بالتأكيد! المجموع سبعة دولارات.',
     hint:'اطلب شيئاً آخر بالسؤال المهذب، كما طلب عمر الكعكة: [[Can I have a water, too?]]',
     example:'Can I have a water, please?',
     bad:[[NO_MORE,'ردّك طبيعي ومهذب. لكن في هذا التمرين جرّب أن تطلب شيئاً آخر: [[Can I have a water, too?]]','soft'],['\\b(?:give|bring) me\\b','[[Give me]] تبدو أمراً جافاً. الألطف: [[Can I have a water, too?]]'],CAN_ORDER,['\\bcan (?:have|get)\\b','ينقص [[I]] بعد [[Can]]: [[Can I have…?]]'],SPELL_PLEASE]},
    {id:'pay',label:'ادفع واشكر سام',accept:'\\b(thank you|thanks|here you are|here u are|here you go|there you go|here it is|here is|here\'s|here are|keep the change)\\b',
     reply:'Thank you! Have a nice day!',reply_ar:'شكراً لك! يوماً سعيداً!',
     hint:'سام قال السعر. أعطه النقود بعبارة مناسبة، أو اشكره.',
     example:'Here you are. Thank you!',after:'أحسنت! طلبت ودفعت بالإنجليزية وحدك.'}]}},

 /* added Dec 2026, shown after the first numbers match (at): the six numbers the ordering step asks for were never practised */
 {t:'match',at:4.5,ctx:'سام يكمل العدّ. هذه بقية الأرقام حتى عشرة.',q:'طابق كل رقم بمعناه',key:'m2',label:'بقية الأرقام',
  pairs:[['one','واحد'],['two','اثنان'],['four','أربعة'],['six','ستة'],['seven','سبعة'],['nine','تسعة']],
  ok:'مع [[three]] و[[five]] و[[eight]] و[[ten]] اكتملت الأرقام العشرة.'}
 ]},

/* ===================== EPISODE 4 ===================== */
l4:{id:'l4',n:4,section:'adult',lvl:'A1',title:'عائلة وأصدقاء',
 blurb:'عمر يريك صور عائلته، وتتعلم أن تقدّم الناس وتذكر مهنهم.',
 hero:{left:'b',right:'c',lm:'smile',rm:'smile',b1:"This is Karim.",b2:"Your brother?",label:'عمر يُري لينا صورة أخيه على الهاتف'},
 skills:[['أن تقدّم أحد أفراد عائلتك','This is my brother.'],['أن تذكر مهنة شخص','He\'s a doctor.'],['أن تميّز بين he و she','She\'s a teacher.'],['أن تسأل عن شخص في صورة','Who is this?']],
 tease:'تقول لينا: «غداً نذهب إلى السوق، أحتاج قميصاً جديداً!»… هل تستطيع أن تشتري ملابس بالإنجليزية؟',
 steps:[
 {t:'present',ctx:'قبل أن ترى صور عائلة عمر: هكذا نقدّم شخصاً ونذكر مهنته.',title:'[[He\'s]] = [[He is]] · [[She\'s]] = [[She is]]',
  ex:[
   {who:'b',en:'Look! This is my mother.',ar:'انظر! هذه أمي.'},
   {who:'b',en:'He\'s a doctor.',ar:'هو طبيب.'},
   {who:'b',en:'My father is an engineer.',ar:'أبي مهندس.'},
   {who:'b',en:'That\'s my sister, Huda. She\'s a student.',ar:'تلك أختي هدى. هي طالبة.'}],
  rule:'[[He\'s]] للرجل و[[She\'s]] للمرأة، وفيهما الفعل [[is]]. وقبل المهنة [[a]]، أو [[an]] إذا بدأت بصوت متحرك: [[a doctor]]، [[an engineer]].',
  vs:'في العربية نقول «هو طبيب» بلا فعل وبلا أداة. في الإنجليزية: [[He is a doctor]]، ولا نقول [[He doctor]] ولا [[He is doctor]].'},

 {t:'reply',ctx:'في المقهى، عمر يُخرج هاتفه ويريك صورة امرأة تبتسم.',q:'ماذا تقول لعمر؟',who:'b',mood:'smile',
  en:'Look! This is my mother.',
  opts:['She looks kind!','He looks kind!','This is my mother.'],a:0,
  react:{mood:'smile',en:'Thanks! She\'s very kind.',ar:'شكراً! إنها لطيفة جداً.'},
  hint:'عمر يتحدث عن أمه. هل يناسبها ضمير الرجل أم ضمير المرأة؟',
  ok:'[[she]] للمرأة و[[he]] للرجل. وفي العربية «هو» و«هي» تماماً مثلها.'},

 {t:'guess',ctx:'عمر يشير إلى رجل شاب في صورة أخرى: أخوه كريم.',q:'ماذا قال عمر؟',who:'b',mood:'smile',
  en:'He\'s a doctor.',
  opts:['هو طبيب.','هي طبيبة.','أنا طبيب.'],a:0,
  hint:'انتبه إلى الكلمة الأولى: عن مَن يتحدث عمر؟',
  ok:'لاحظ [[a]] قبل المهنة: [[a doctor]]. في العربية نقول «هو طبيب» بلا شيء، أما في الإنجليزية فلا تحذفها!'},

 {t:'pick',ctx:'لينا تسأل عن والد عمر.',q:'ما مهنة والد عمر؟',key:'p',label:'مهنة الأب',who:'b',
  en:'My father is an engineer.',
  opts:[{art:'engineer',label:'مهندس'},{art:'doctor',label:'طبيب'},{art:'teacher',label:'معلّم'}],a:0,
  hint:'انتبه: عمر قال [[an]] وليس [[a]]. أي مهنة تبدأ بصوت متحرك؟',
  ok:'نستعمل [[an]] قبل الصوت المتحرك: [[an engineer]]، و[[a]] قبل غيره: [[a doctor]]، [[a teacher]].',listen:false},

 {t:'match',ctx:'عمر يُريك صورة العائلة كلها.',q:'طابق كل عبارة بمعناها',key:'m',label:'العائلة',
  pairs:[['mother','أم'],['father','أب'],['brother','أخ'],['sister','أخت']],
  ok:'[[my]] = ـي (للملكية): [[my mother]] = أمّي، [[my brother]] = أخي.'},

 {t:'pair',at:8.5,ctx:'عمر يقول: «[[I have three sisters.]]» لينا تضحك: «[[Tree?]]»',q:'استمع وميّز بين الكلمتين',key:'s',label:'th أم t؟',
  words:[{en:'three',ar:'ثلاثة',art:'three'},{en:'tree',ar:'شجرة',art:'tree'}],
  tip:'في [[three]] أخرج طرف لسانك قليلاً بين أسنانك وادفع الهواء، تماماً مثل «ث» في «ثلاثة». في [[tree]] يبقى اللسان خلف الأسنان مثل «ت». لا تقل «تري» ولا «سري» لـ [[three]]!'},

 {t:'dialog',ctx:'لينا تنظر إلى صور عمر وتسأله.',q:'ماذا تعرف عن هدى؟',key:'d',label:'صور العائلة',
  lines:[
   {who:'c',en:'Who is this, Omar?',ar:'من هذا يا عمر؟'},
   {who:'b',en:'This is my father. He\'s from Amman.',ar:'هذا أبي. هو من عمّان.'},
   {who:'c',en:'Is he a teacher?',ar:'هل هو معلّم؟'},
   {who:'b',en:'No, he\'s an engineer. He\'s always tired!',ar:'لا، هو مهندس. هو متعب دائماً!'},
   {who:'c',en:'And who is this?',ar:'ومن هذه؟'},
   {who:'b',en:'That\'s my sister, Huda. She\'s a student.',ar:'تلك أختي هدى. هي طالبة.'}],
  opts:[{art:'student',label:'هي طالبة'},{art:'teacher',label:'هي معلّمة'},{art:'engineer',label:'هي مهندسة'}],a:0,
  hint:'لينا سألت عن شخصين. ابحث عن السطر الذي فيه اسم هدى.',
  ok:'[[That\'s]] = ذلك / تلك. وعمر قال [[He\'s always tired!]] — تذكّر [[tired]] من الحلقة الثانية.',
  err:'هذه معلومة عن شخص آخر. اقرأ آخر سطر في الحوار.'},

 {t:'build',ctx:'دورك: تُري عمر صورة أختك. هي معلّمة.',key:'b',label:'قدّم أختك',who:'b',say:'Who is this?',
  words:['This','is','my','sister','She\'s','He\'s','a','teacher'],
  answer:'This is my sister She\'s a teacher',show:'This is my sister. She\'s a teacher.',
  hint:'ابدأ بتقديم الشخص، ثم انتبه: أختك امرأة. وهناك كلمة زائدة.',
  ok:'ممتاز! جملتان قصيرتان: الأولى تقدّم الشخص، والثانية تذكر مهنته.'},

 {t:'type',ctx:'عمر يسأل عن عملك أنت. من المهن: [[student]] طالب، [[teacher]] معلّم، [[doctor]] طبيب، [[nurse]] ممرّض، [[driver]] سائق، [[engineer]] مهندس، [[accountant]] محاسب، [[housewife]] ربّة بيت.',key:'w',label:'قل مهنتك',who:'b',say:'And you? What do you do?',
  re:['i\'m an? (?:\\w+ )?(?:'+JOB_C+'|'+JOB_V+')(?: (?:too|here|now))?(?: (?:at|in) (?:the |a |an )?\\w+(?: \\w+)?)?','i work (?:in|at|for|as|with) (?:the |a |an |my )?\\w+(?: \\w+){0,2}','i\'m (?:retired|unemployed|not working)(?: now)?','i don\'t work(?: now)?','i study (?:at|in) (?:the |a )?(?:university|college)'],
  good:['i\'m a student','i am a student','i\'m a university student','i\'m a student at the university','i am a university student','i\'m a student here','i am a student at the university','i am a student here','i\'m a student too','i\'m also a student','i\'m a student at university','i\'m a college student','i\'m a student at this university','i\'m a student like you','me too i\'m a student'],
  answer:'I\'m a student.',
  ok:'[[What do you do?]] سؤال عن العمل، وليس عمّا تفعله الآن. والجواب: [[I\'m a…]] + المهنة.',
  hints:[
   ['\\b(he|she)(\'s| is)?\\b','أنت تتحدث عن نفسك، لا عن شخص آخر.'],
   ['^i (?:an? )?(?:'+JOB_C+'|'+JOB_V+')\\b','ينقص الفعل [[am]]: نقول [[I\'m a teacher]]، ولا نقول [[I teacher]].'],
   ['\\ban (?:'+JOB_C+')\\b','[[an]] تأتي قبل صوت متحرك فقط. هل تبدأ هذه الكلمة بصوت متحرك؟'],
   ['\\ba (?:'+JOB_V+')\\b','قبل الصوت المتحرك نستعمل [[an]]: [[an engineer]]، [[an accountant]].'],
   ['\\b(?:in|at|for) (?:company|hospital|bank|office|shop|restaurant|factory)\\b','تنقص [[a]] قبل المكان: [[I work in a company.]]'],
   ['\\b(studen|stodent|studint|studant|stident|studnet|studint)\\b','راجع تهجئة الكلمة: s-t-u ثم أكمل.'],
   ['\\b(i\'m|i am|im) (?:university student|'+JOB_C+'|'+JOB_V+')\\b','جملتك قريبة جداً! تنقصها كلمة صغيرة قبل المهنة: [[a]] أو [[an]].'],
   ['^(a )?student$','قل الجملة كاملة: ابدأ بنفسك كما في الحلقة الأولى.']],
  hint0:'اذكر عملك أنت، وابدأ كما قلت [[I\'m…]] في الحلقة الأولى.'},

 {t:'speak',ctx:'لينا تريد أن تعرف عن أخ عمر. قلها أنت بصوتك.',q:'اقرأ الجملتين بصوت واضح',key:'k',label:'قدّم شخصاً',
  model:'This is my brother. He\'s a doctor.',
  note:'في [[brother]] و[[mother]] و[[this]] أخرج طرف لسانك قليلاً: صوت «ذ» العربي. قل «براذر» وليس «برادر».',
  need:[['\\bthis is\\b','ابدأ بتقديم الشخص.'],['\\bbrother\\b','ينقصك اسم القريب: «أخي».'],['\\bhe(\'s| is)\\b','تحدّث عن أخيك بالضمير المناسب للرجل.'],['\\ba doctor\\b','لا تنسَ الكلمة الصغيرة قبل المهنة.']]},

 {t:'chat',ctx:'عمر يعطيك الهاتف: «الآن دورك!»',q:'حدّث عمر عن عائلتك',sub:'قدّم شخصاً من عائلتك، واذكر مهنته، وقل من أين عائلتك، ثم اسأل عمر عن صورته.',
  bot:{who:'b',goal:'Introduce a family member, say their job, say where your family is from, then ask Omar who is in his photo ("Who is this?").',
   start:['Now you! Show me a photo. Who is this?','الآن دورك! أرني صورة. من هذا؟'],
   stages:[
    {id:'who',label:'قدّم أحد أفراد عائلتك',accept:'\\b(?:this is|that\'s|that is|it\'s|it is|he\'s|she\'s|he is|she is|these are|those are|they\'re|they are|here is|here\'s|meet|look at)(?: \\w+){0,4}? my (?:\\w+ )?(mother|father|brother|sister|mom|dad|mum|mama|mommy|mummy|daddy|papa|wife|husband|son|daughter|grandmother|grandfather|grandma|grandpa|grandson|granddaughter|uncle|aunt|cousin|nephew|niece|parents|grandparents|brothers|sisters|sons|daughters)\\b',
     reply:'Oh, nice photo! What\'s their job?',reply_ar:'صورة جميلة! ما مهنته أو مهنتها؟',
     react:[['^(?:mother|sister|mom|mum|mama|mommy|mummy|wife|daughter|grandmother|grandma|granddaughter|aunt|niece)$','Oh, nice photo! What\'s her job?','صورة جميلة! ما مهنتها؟'],['^(?:father|brother|dad|daddy|papa|husband|son|grandfather|grandpa|grandson|uncle|nephew)$','Oh, nice photo! What\'s his job?','صورة جميلة! ما مهنته؟']],
     hint:'قدّم شخصاً من عائلتك بجملة كاملة، كما قدّم عمر أمه: [[This is my…]]',
     example:'This is my brother.',
     bad:[['\\b(?:this|that|she|he|it) my\\b','ينقص الفعل [[is]]: نقول [[This is my mother]]، ولا نقول [[This my mother]].'],['^is my\\b','ابدأ بـ [[This]]: [[This is my brother.]]'],['\\b(?:this|that|he|she) (?:are|am) my\\b','مع [[this]] نستعمل [[is]]: [[This is my brother.]]']]},
    {id:'job',label:'اذكر المهنة',accept:'\\b(?:an? (?:\\w+ ){0,2}(doctor|teacher|engineer|student|nurse|driver|cook|farmer|pilot|lawyer|dentist|accountant|housewife|manager|businessman|businesswoman|employee|officer|policeman|policewoman|soldier|mechanic|carpenter|electrician|plumber|pharmacist|programmer|developer|designer|worker|chef|baker|secretary|professor|lecturer|hairdresser|barber|salesman|saleswoman|writer|journalist|artist|tailor|builder|butcher|waiter|waitress|cashier|guard|scientist|vet|surgeon|architect|translator|principal|trader|merchant|shopkeeper|owner|photographer|singer|musician|player|footballer|coach|cleaner|fisherman|sailor|judge|clerk|banker|consultant|technician|librarian|receptionist|painter|director|supervisor|assistant|analyst|agent|firefighter|imam)|(?:is|he\'s|she\'s) (?:\\w+ )?(?:retired|unemployed)|works? (?:in|at|for|as|with|from)|(?:doesn\'t|does not) work|stays? at home|has (?:a|an|his|her) (?:\\w+ )?(?:shop|company|business|farm|restaurant|store|office))\\b',
     reply:'$1? Wow, great! And where is your family from?',reply_ar:'رائع! ومن أين عائلتك؟',
     react:[['\\b(?:retired|unemployed|works?|stays? at home|has)\\b','I see! And where is your family from?','فهمت! ومن أين عائلتك؟']],
     hint:'اذكر المهنة، ولا تنسَ الكلمة الصغيرة التي تأتي قبلها.',
     example:'He\'s a doctor.',after:'ممتاز! [[He\'s]] للرجل و[[She\'s]] للمرأة.',
     bad:[
      ['^an? (?:\\w+ )?\\w+$','قلها في جملة كاملة تبدأ بـ [[He\'s]] أو [[She\'s]]: [[He\'s a doctor.]]'],
      ['\\b(?:he|she|my \\w+) an? \\w','ينقص الفعل [[is]]: نقول [[She\'s a teacher]] أو [[She is a teacher]]، ولا نقول [[She a teacher]].'],
      ['\\ban (?:'+JOB_C+')\\b','قبل الصوت الساكن نستعمل [[a]]: [[a doctor]]، [[a teacher]]. أما [[an]] فقبل الصوت المتحرك: [[an engineer]].'],
      ['\\ba (?:'+JOB_V+')\\b','قبل الصوت المتحرك نستعمل [[an]]: [[an engineer]]، [[an accountant]].'],
      ['\\b(?:he\'s|she\'s|is) (?:'+JOB_C+'|'+JOB_V+')\\b','تنقص [[a]] أو [[an]] قبل المهنة: [[He\'s a doctor.]] [[She\'s an engineer.]]'],
      ['\\b(?:he|she|my \\w+) (?:doctor|teacher|engineer|student|nurse|driver|housewife|accountant)\\b','ينقص الفعل والأداة: نقول [[He\'s a doctor]]، ولا نقول [[He doctor]].'],
      ['\\b(?:he|she|my \\w+) work\\b','مع [[he]] و[[she]] يأخذ الفعل [[s]]: [[He works in a bank.]] أو اذكر المهنة: [[He\'s a doctor.]]'],
      ['\\b(?:in|at|for) (?:company|hospital|bank|office|shop|restaurant|factory)\\b','تنقص [[a]] قبل المكان: [[He works in a company.]]']]},
    {id:'from',label:'قل من أين عائلتك',accept:'\\bfrom (?:the )?([a-z\']+(?: (?!(?:and|but|nice|what|how|i|i\'m|it|it\'s|my|where|thanks|thank|pleased|glad|happy|so|too|in|is|are|you|we|he|she|they|a|an|who|do|can|because|now|also|with|not|near|see|bye|goodbye|have|ok|okay|yes|no|this|that|there|here|please|sorry|great|wow|by|at|on|for|to|like|just|really|very|your|me|then|sir|hi|hello)\\b)[a-z\']+){0,4})',
     reply:'$1? Lovely! My family is from Jordan. Look, one more photo!',reply_ar:'جميل! عائلتي من الأردن. انظر، صورة أخرى!',
     hint:'قل من أين عائلتك بجملة كاملة: [[My family is from…]]',
     example:'My family is from Egypt.',after:'دورك الآن: اسأل عمر عن الشخص الذي في الصورة.',min:3,
     bad:[['\\b(?:family|we|they|parents|i|he|she) from\\b','ينقص الفعل: نقول [[My family is from Egypt]] أو [[We are from Egypt]].'],['\\b(?:form|frm|fram|frome)\\b','انتبه للتهجئة: [[from]].'],['\\bfrom (?:al |el )?(?:masr|misr|urdun|ordon|suriya|sooria|souria|yaman|maghrib|jazair|jazayer|saudia|emarat|imarat|lubnan|falastin|filastin|saudi(?! arabia))\\b','اكتب اسم البلد كما يُكتب بالإنجليزية: [[Egypt]]، [[Jordan]]، [[Syria]]، [[Yemen]]، [[Morocco]]، [[Algeria]]، [[Saudi Arabia]].']]},
    {id:'ask',label:'اسأل: Who is this?',accept:'\\b(?:who is|who\'s) (?:this|that|he|she|it)\\b|\\bwho are (?:they|these|those)\\b',
     reply:'This is my brother, Karim. He\'s a doctor!',reply_ar:'هذا أخي كريم. هو طبيب!',
     hint:'اسأله كما سألته لينا في الحوار: [[Who is this?]]',
     example:'Who is this?',
     bad:[['\\bwho (?:this|that|he|she)\\b|\\b(?:this|that|he|she) is who\\b','السؤال يبدأ بـ [[Who]] وبعدها [[is]]: [[Who is this?]]'],['\\bwho (?:are|am) (?:this|that|he|she)\\b','مع [[this]] نستعمل [[is]]: [[Who is this?]]']]}]}}
 ]},

/* ===================== EPISODE 5 ===================== */
l5:{id:'l5',n:5,section:'adult',lvl:'A1',title:'في السوق',
 blurb:'تتسوّق مع لينا: الألوان والملابس، وتسأل عن السعر.',
 hero:{left:'c',right:'e',lm:'smile',rm:'wave',b1:"I like this one!",b2:"It's a nice shirt!",label:'لينا تختار قميصاً أزرق، ونور البائعة تبتسم'},
 skills:[['أن تسمّي الألوان','blue, green, yellow, red'],['أن تسمّي الملابس','a shirt, a dress, shoes, a bag'],['أن تسأل عن السعر','How much is it?'],['أن تقول ما يعجبك وما لا يعجبك','I like this blue shirt. I don\'t like…']],
 tease:'في طريق العودة يقول عمر: «الجمعة عطلة… لنذهب في رحلة!»… هل تستطيع أن تخطط لرحلة مع أصدقائك؟',
 steps:[
 {t:'present',ctx:'قبل أن تدخل المحل: هكذا تتكلم لينا مع البائعة.',title:'اللون ثم الشيء · [[I like]] و[[I don\'t like]]',
  ex:[
   {who:'c',en:'I like this blue shirt.',ar:'يعجبني هذا القميص الأزرق.'},
   {who:'c',en:'I don\'t like the yellow shirt.',ar:'لا يعجبني القميص الأصفر.'},
   {who:'c',en:'Excuse me. How much is this bag?',ar:'عفواً. بكم هذه الحقيبة؟'},
   {who:'e',en:'It\'s ten dollars.',ar:'سعرها عشرة دولارات.'}],
  rule:'اللون يأتي قبل الشيء: [[blue shirt]]. لما يعجبك: [[I like…]]، ولما لا يعجبك: [[I don\'t like…]]. وللسعر: [[How much is it?]]',
  vs:'في العربية نقول «قميص أزرق»: الشيء ثم اللون. في الإنجليزية بالعكس: [[a blue shirt]]، ولا نقول [[a shirt blue]].'},

 {t:'reply',ctx:'تدخل مع لينا محلاً صغيراً في السوق. البائعة نور تستقبلكما.',q:'ماذا تقول لنور؟',who:'e',mood:'wave',
  en:'Good morning! How are you?',
  opts:['I\'m fine, thanks. And you?','How much is this red bag?','I like this blue shirt.'],a:0,
  react:{mood:'smile',en:'I\'m fine, thank you!',ar:'أنا بخير، شكراً لك!'},
  hint:'نور تسأل عن حالك، لا عن السعر ولا عن الملابس.',
  ok:'سؤال [[And you?]] بعد جوابك يجعل الحديث لطيفاً ومهذباً.'},

 {t:'guess',ctx:'لينا تقف أمام رفّ الملابس وتكلّم نور.',q:'ماذا قالت لينا؟',who:'c',mood:'smile',
  en:'I like this blue shirt.',
  opts:['يعجبني هذا القميص الأزرق.','لا يعجبني هذا القميص الأزرق.','يعجبني هذا الفستان الأزرق.'],a:0,
  hint:'هل سمعت كلمة نفي مثل [[don\'t]]؟ ثم استمع إلى آخر كلمة: [[shirt]] أم [[dress]]؟',
  ok:'في الإنجليزية يأتي اللون <b>قبل</b> الشيء: [[blue shirt]] = قميص أزرق.'},

 {t:'pick',ctx:'لينا تريد أن ترى قطعة أخرى.',q:'ماذا تريد لينا أن ترى؟',key:'p',label:'اختيار لينا',who:'c',
  en:'Can I see the green dress, please?',
  opts:[{art:'dress',label:'الفستان الأخضر'},{art:'shirt:green',label:'القميص الأخضر'},{art:'shirt:yellow',label:'القميص الأصفر'}],a:0,
  hint:'استمع إلى الكلمتين بعد [[the]]: اللون، ثم القطعة نفسها.',
  ok:'[[green]] = أخضر، [[dress]] = فستان. ألوان أخرى: [[blue]] أزرق، [[yellow]] أصفر، [[red]] أحمر.',listen:false},

 {t:'match',at:2.5,ctx:'نور تُريكما ما في المحل.',q:'طابق كل عبارة بمعناها',key:'m',label:'الملابس',
  pairs:[['shirt','قميص'],['dress','فستان'],['shoes','حذاء'],['bag','حقيبة']],
  ok:'[[shoes]] تأتي بالجمع عادةً لأن الحذاء فردتان: [[These shoes are nice.]]'},

 {t:'pair',at:9.5,ctx:'على الحقيبة صورة صغيرة. نور تقول اسمها، فانتبه للصوت القصير والطويل!',q:'استمع وميّز بين الكلمتين',key:'s',label:'i قصيرة أم ee طويلة؟',
  words:[{en:'ship',ar:'سفينة',art:'ship'},{en:'sheep',ar:'خروف',art:'sheep'}],
  tip:'في [[sheep]] الصوت طويل مثل الياء الممدودة في «شيـــب» والشفتان تبتسمان. في [[ship]] الصوت قصير ومرتخٍ، أقرب إلى كسرة خفيفة. ونفس الفرق في [[this]] (قصير) و[[these]] (طويل)!'},

 {t:'dialog',ctx:'لينا تسأل نور عن الأسعار.',q:'ماذا اشترت لينا؟',key:'d',label:'كم السعر؟',
  lines:[
   {who:'c',en:'Excuse me. How much is this bag?',ar:'عفواً. بكم هذه الحقيبة؟'},
   {who:'e',en:'It\'s ten dollars.',ar:'سعرها عشرة دولارات.'},
   {who:'c',en:'And the shoes?',ar:'والحذاء؟'},
   {who:'e',en:'They\'re nine dollars.',ar:'سعره تسعة دولارات.'},
   {who:'c',en:'OK. The bag, please. Here you are.',ar:'حسناً. الحقيبة، من فضلك. تفضّلي.'},
   {who:'e',en:'Thank you! Have a nice day.',ar:'شكراً لك! يوماً سعيداً.'}],
  opts:[{art:'bag',label:'الحقيبة بعشرة دولارات'},{art:'shoes',label:'الحذاء بتسعة دولارات'},{label:'الحقيبة والحذاء معاً'}],a:0,
  hint:'لينا سألت عن سعرين، لكنها اختارت في النهاية. اقرأ سطرها الأخير.',
  ok:'[[How much is it?]] لشيء واحد، و[[How much are they?]] لأكثر من شيء، مثل [[shoes]].',
  err:'لينا سألت عن شيئين لكنها لم تأخذهما معاً. اقرأ الحوار مرة أخرى.'},

 {t:'build',ctx:'دورك: أعجبتك حقيبة صغيرة. اسأل نور عن سعرها.',key:'b',label:'اسأل عن السعر',who:'e',say:'Can I help you?',
  words:['How','much','is','it','many','are'],
  answer:'How much is it',show:'How much is it?',
  hint:'السؤال عن السعر يبدأ بكلمتين ثابتتين. هل اخترت الكلمة المناسبة للمال؟ والحقيبة شيء واحد.',
  ok:'[[How much]] للسعر، و[[How many]] للأشياء التي نعدّها: [[How many bags?]]'},

 {t:'build',ctx:'نور تُريك قميصاً أصفر. لا يعجبك هذا اللون.',key:'b2',label:'النفي: I don’t like',who:'e',say:'Do you like this yellow shirt?',
  words:['I','don\'t','like','the','yellow','shirt','not','am'],
  answer:'I don\'t like the yellow shirt',show:'I don\'t like the yellow shirt.',
  hint:'ابدأ بـ [[I]]، ثم [[don\'t]] قبل الفعل [[like]]. واللون قبل القطعة. هناك كلمتان زائدتان.',
  ok:'للنفي نضع [[don\'t]] قبل الفعل: [[I don\'t like…]]، ولا نقول [[I not like]] ولا [[I\'m not like]].'},

 {t:'type',ctx:'نور تُريك حقيبتين: حمراء وزرقاء. أعجبتك الحمراء.',key:'w',label:'قل ما يعجبك',who:'e',say:'Which one do you like?',
  good:['i like this red bag','i like the red bag','i like the red one','i like this red one','the red bag','the red one','the red bag please','the red one please','i like the red bag thank you','this red bag','this red one','i like that red bag','i like that red one','i like the red bag please','i like the red one please','i like the red bag thanks','i like the red one thanks','i like the red bag more','i like the red one more','i love the red bag','i love the red one','i love this red bag','i prefer the red bag','i prefer the red one','i want the red bag','i want the red one','i\'d like the red bag','i\'d like the red one'],
  answer:'I like the red bag.',
  re:['(?:i (?:like|love|prefer|want)|i\'d like) (?:the|this|that) red (?:bag|one)(?: (?:please|thanks|thank you|more))?','(?:the|this|that) red (?:bag|one)(?: please)?'],
  ok:'[[the red one]] أيضاً صحيحة: [[one]] تحلّ محلّ الاسم حتى لا نكرّره.',
  hints:[
   ['\\bi\'m like\\b|\\bi am like\\b','لا تضع [[I\'m]] قبل [[like]]. الفعل وحده يكفي.'],
   ['\\bi (?:not|no) like\\b','للنفي نقول [[I don\'t like]]. لكن نور تسأل عمّا يعجبك: ابدأ بـ [[I like]].'],
   ['\\bi likes\\b','مع [[I]] لا نضيف s إلى الفعل.'],
   ['\\b(bag|one) red\\b','في الإنجليزية مكان اللون يختلف عن العربية. راجع ترتيب الكلمتين.'],
   ['\\b(like|want|love|prefer) red (bag|one)\\b','قريب جداً! تنقصك كلمة صغيرة قبل اللون: [[the]] أو [[this]].'],
   ['\\b(blue|green|yellow|brown|black|white)\\b','هل هذا هو لون الحقيبة التي أعجبتك؟'],
   ['\\b(rad|redd|reed|rid)\\b','راجع تهجئة اللون: ثلاثة أحرف فقط.'],
   ['\\b(bage|bags|beg)\\b','راجع كلمة الحقيبة: ثلاثة أحرف، وهي حقيبة واحدة.'],
   ['^i like (this|the)?$','أكمل جملتك: اذكر اللون ثم الشيء.']],
  hint0:'ابدأ بـ [[I like…]] ثم اذكر اللون والشيء.'},

 {t:'speak',ctx:'أنت الآن مع نور. أعجبك قميص أزرق.',q:'استمع، ثم قل الجملتين بصوتك',key:'k',label:'تكلّم مع البائعة',hide:true,
  model:'I like this blue shirt. How much is it?',
  note:'في [[shirt]] الصوت «ش» ثم صوت مثل «أُر» خفيف بلا ترديد للراء. وفي [[this]] صوت «ذ» قصير.',
  need:[['\\bi like\\b','عبّر عن إعجابك أولاً: [[I like…]]'],['\\b(?:this|the|that|these|a) blue shirt\\b','قل [[this]] ثم اللون ثم القطعة: [[this blue shirt]].'],['\\bhow much is (?:it|this|that)\\b','اسأل عن السعر بسؤال كامل: [[How much is it?]]']]},

 {t:'chat',ctx:'نور تبتسم: «خذ وقتك، كل شيء هنا جميل!»',q:'تسوّق مع نور',sub:'اختر قطعة ولوناً، واسأل عن السعر، ثم اشترِها واشكر نور.',
  bot:{who:'e',goal:'Say which item and colour you like, ask the price, then buy it.',
   start:['Welcome! We have shirts, dresses, shoes and bags.','أهلاً بك! عندنا قمصان وفساتين وأحذية وحقائب.'],
   stages:[
    {id:'like',label:'قل ما يعجبك',accept:'\\b((?:red|blue|green|yellow|brown|black|white|pink|purple|orange|grey|gray|gold|silver|beige|navy) (?:t )?(?:shirt|dress|bag|shoes))(?:s|es)?\\b',
     reply:'$1? Great choice! Very nice!',reply_ar:'اختيار رائع! جميل جداً!',
     hint:'اذكر قطعة ولونها، وتذكّر أن اللون يأتي أولاً.',
     example:'I like this blue shirt.',after:'ممتاز! اللون قبل الشيء: [[blue shirt]].',min:3,
     bad:[
      ['\\b(?:don\'t|do not|dont|not|no) like\\b','نور تسأل عمّا يعجبك. قل: [[I like]] ثم اللون والقطعة.'],
      ['\\bi\'m like\\b|\\bi likes\\b','مع [[I]] نقول [[I like]] فقط: بلا [[am]] وبلا [[s]].'],
      ['\\b(?:shirt|dress|bag|shoes) (?:'+COLORS+')\\b','اللون يأتي قبل الشيء: [[blue shirt]]، ولا نقول [[shirt blue]].'],
      ['\\b(?:like|want|love) (?:'+COLORS+') (?:shirt|dress|bag)\\b','تنقص كلمة صغيرة قبل اللون: [[this]] أو [[the]]. مثلاً: [[I like this blue shirt.]]']]},
    {id:'price',label:'اسأل عن السعر',accept:'\\bhow much (?:is|are) (?:it|this|that|they|these|those|the|this|that|these|those)\\b|\\bhow much (?:does|do) (?:it|this|that|they|these|those|the \\w+(?: \\w+)?) cost\\b|\\bwhat(?:\'s| is) the price\\b',
     reply:'Eight dollars.',reply_ar:'ثمانية دولارات.',
     hint:'اسأل نور عن السعر بالسؤال الذي تعلّمته: [[How much…?]]',
     example:'How much is it?',
     bad:[
      ['\\bhow many\\b','[[How many]] للعدد. للسعر نقول: [[How much is it?]]'],
      ['\\bhow much is (?:they|these|those|the shoes)\\b','مع الجمع مثل [[shoes]] نستعمل [[are]]: [[How much are they?]]'],
      ['\\bhow much are (?:it|this|that)\\b','مع الشيء الواحد نستعمل [[is]]: [[How much is it?]]'],
      ['\\bhow much (?!is\\b|are\\b|does\\b|do\\b)\\w+','ينقص الفعل بعد [[How much]]: [[How much is it?]] لشيء واحد، و[[How much are they?]] لأكثر من شيء.'],
      ['^(?:and )?how much$|^(?:the )?price$','أكمل السؤال: [[How much is it?]]']]},
    {id:'buy',label:'اشترِ واشكر نور',accept:'\\b(no thanks|no thank you|ok|okay|yes|sure|great|perfect|here you are|here you go|here it is|here is|here\'s|thank you|thanks|i\'ll take (?:it|them|this|that)|i will take (?:it|them|this|that)|i take it|i\'ll buy (?:it|them)|i will buy (?:it|them)|i want (?:it|them)|i\'d like (?:it|them)|i\'ll have it)\\b',
     reply:'Thank you! See you soon.',reply_ar:'شكراً لك! أراك قريباً.',
     react:[['^no ','No problem. See you soon!','لا بأس. أراك قريباً!']],
     hint:'وافق على السعر، وأعطِ نور النقود أو اشكرها.',
     example:'OK. Here you are. Thank you!',after:'رائع! اشتريت شيئاً بالإنجليزية من البداية إلى النهاية.'}]}},

 /* added Dec 2026, shown right after the first reply (at): the episode names the colours as a goal but had no step that practises them */
 {t:'match',at:1.5,ctx:'في المحل ألوان كثيرة. تعرّف عليها قبل أن تختار.',q:'طابق كل لون بمعناه',key:'m2',label:'الألوان',
  pairs:[['blue','أزرق'],['green','أخضر'],['yellow','أصفر'],['red','أحمر']],
  ok:'اللون يأتي قبل الشيء: [[a red bag]]، [[a green dress]].'}
 ]},

/* ===================== EPISODE 6 ===================== */
l6:{id:'l6',n:6,section:'adult',lvl:'A1',title:'نخطط لرحلة',
 blurb:'الأصدقاء يخططون لرحلة نهاية الأسبوع: اليوم والساعة والموعد.',
 hero:{left:'a',right:'b',lm:'wave',rm:'smile',b1:"Let's go out!",b2:'OK, on Friday!',label:'سارة وعمر يخططان لرحلة نهاية الأسبوع'},
 skills:[['أن تسمّي أيام الأسبوع','Monday, Tuesday…'],['أن تقترح موعداً','Let\'s go on Friday.'],['أن تسأل عن الوقت وتجيب','What time? At nine o\'clock.'],['أن تودّع مع موعد','See you on Friday!']],
 tease:'الموسم الثاني قريباً… رحلة إلى مدينة جديدة، وأصدقاء جدد، ومغامرات أكبر بالإنجليزية!',
 steps:[
 {t:'reply',ctx:'سارة تتصل بك وصوتها سعيد.',q:'ماذا تقول لسارة؟',who:'a',mood:'wave',
  en:'Let\'s go to the beach this weekend!',
  opts:['Great idea! What time?','It\'s five dollars.','Nice to meet you too.'],a:0,
  react:{mood:'smile',en:'Let\'s talk with Omar and Lina!',ar:'لنتحدث مع عمر ولينا!'},
  hint:'سارة تقترح رحلة. اختر ردّاً يناسب اقتراحاً، لا سعراً ولا مهنة.',
  ok:'[[Great idea!]] = فكرة رائعة! و[[What time?]] = في أي ساعة؟'},

 {t:'guess',ctx:'في الجامعة، عمر يسمع الخبر ويقترح يوماً. الجمعة عطلة!',q:'ماذا قال عمر؟',who:'b',mood:'smile',
  en:'Let\'s go on Friday.',
  opts:['لنذهب يوم الجمعة.','لنذهب يوم السبت.','ذهبنا يوم الجمعة.'],a:0,
  hint:'هل يتحدث عمر عن الماضي أم يقترح شيئاً؟ وانتبه إلى اسم اليوم.',
  ok:'[[Let\'s]] = لِـ… (اقتراح لنا جميعاً). وبعدها الفعل مباشرةً: [[Let\'s go]]، [[Let\'s eat]].'},

 {t:'pick',ctx:'لينا تسأل متى تنطلق الرحلة.',q:'أي ساعة تقصد لينا؟',key:'p',label:'ساعة الانطلاق',who:'c',
  en:'What time? At nine o\'clock?',
  opts:[{art:'clock:9',label:'التاسعة'},{art:'clock:3',label:'الثالثة'},{art:'clock:12',label:'الثانية عشرة'}],a:0,
  hint:'استمع إلى الرقم بعد [[At]]، ثم انظر إلى العقرب القصير.',
  ok:'[[o\'clock]] للساعة الكاملة فقط، ونستعمل [[at]] مع الساعة: [[at nine o\'clock]].',listen:false},

 {t:'match',ctx:'سارة تفتح التقويم على هاتفها.',q:'طابق كل عبارة بمعناها',key:'m',label:'أيام الأسبوع',
  pairs:[['Monday','الاثنين'],['Wednesday','الأربعاء'],['Friday','الجمعة'],['Sunday','الأحد']],
  ok:'أيام الأسبوع تبدأ دائماً بحرف كبير: [[Monday]]، [[Friday]]. ولاحظ أن d الأولى في [[Wednesday]] لا تُنطق: «وِنزداي».'},

 {t:'pair',ctx:'عمر يقرأ موعد القطار: الساعة التاسعة و… كم دقيقة؟',q:'استمع وميّز بين الكلمتين',key:'s',label:'أين الضغط؟',
  words:[{en:'fifteen',ar:'خمسة عشر',art:'clock:915'},{en:'fifty',ar:'خمسون',art:'clock:950'}],
  tip:'في [[fifteen]] الضغط على آخرها والصوت طويل: فِف-<b>تيين</b>. في [[fifty]] الضغط على أولها والآخر قصير: <b>فِف</b>-تي. ونفس القاعدة في [[thirteen]] و[[thirty]].'},

 {t:'dialog',ctx:'الأصدقاء الثلاثة يجلسون معاً ليتفقوا على الخطة.',q:'ما الخطة النهائية؟',key:'d',label:'الخطة',
  lines:[
   {who:'a',en:'Hi, everyone! Friday or Saturday?',ar:'مرحباً يا أصدقاء! الجمعة أم السبت؟'},
   {who:'b',en:'Friday, please. I\'m busy on Saturday.',ar:'الجمعة، من فضلكم. أنا مشغول يوم السبت.'},
   {who:'c',en:'OK, Friday! What time?',ar:'حسناً، الجمعة! في أي ساعة؟'},
   {who:'a',en:'At nine o\'clock. Let\'s go by car.',ar:'في الساعة التاسعة. لنذهب بالسيارة.'},
   {who:'b',en:'Great idea! See you on Friday!',ar:'فكرة رائعة! أراكم يوم الجمعة!'}],
  opts:[{art:'car',label:'الجمعة، الساعة التاسعة، بالسيارة'},{art:'calendar',label:'السبت، الساعة التاسعة، بالسيارة'},{art:'clock:3',label:'الجمعة، الساعة الثالثة، بالسيارة'}],a:0,
  hint:'ابحث عن ثلاثة أشياء: اليوم الذي اتفقوا عليه، والساعة، ووسيلة الذهاب.',
  ok:'[[by car]] = بالسيارة. و[[See you on Friday!]] = أراك يوم الجمعة!',
  err:'تفصيل واحد غير صحيح. عمر مشغول في أحد اليومين — اقرأ الحوار مرة أخرى.'},

 {t:'build',ctx:'دورك: اقترح على أصدقائك يوم الجمعة.',key:'b',label:'اقترح يوماً',who:'a',say:'So, when do we go?',
  words:['Let\'s','go','on','Friday','in','at'],
  answer:'Let\'s go on Friday',show:'Let\'s go on Friday.',
  hint:'مع أيام الأسبوع نستعمل حرف جرّ واحداً من الثلاثة، وليس الذي نستعمله مع الساعة.',
  ok:'[[on]] مع الأيام: [[on Friday]]. و[[at]] مع الساعة: [[at nine]].'},

 {t:'type',ctx:'عمر يسأل عن الساعة. أنت تفضّل العاشرة.',key:'w',label:'قل الساعة',who:'b',say:'What time?',
  good:['at ten o\'clock','at ten','ten o\'clock','at 10','at 10 o\'clock','at ten oclock','ten oclock','at 10 oclock','let\'s go at ten','let\'s go at ten o\'clock'],
  answer:'At ten o\'clock.',
  ok:'[[at]] مع الساعة دائماً: [[at ten]]، [[at nine o\'clock]].',
  hints:[
   ['\\b(on|in) (ten|10)\\b','حرف الجر مع الساعة ليس نفسه مع الأيام. أيّها نستعمل للوقت؟'],
   ['\\b(tin|tenn|tan|teen)\\b','راجع تهجئة الرقم: ثلاثة أحرف فقط.'],
   ['\\b(one|two|three|four|five|six|seven|eight|nine|eleven|twelve|[1-9]|1[12])\\b','هل هذه هي الساعة التي تفضّلها؟ ارجع إلى السؤال.'],
   ['\\bo ?\'?clok\\b|\\bo clock\\b','كلمة [[o\'clock]] تنتهي بالحرفين ck، وتُكتب بفاصلة عليا بعد o.'],
   ['^(ten|10)$','صحيح! لكن جرّب جملة أكمل: أضف الكلمة الصغيرة التي تأتي قبل الساعة.']],
  hint0:'اكتب الساعة العاشرة مع حرف الجر المناسب للوقت.'},

 {t:'speak',ctx:'تودّع أصدقاءك وتؤكد الموعد.',q:'اقرأ الجملة بصوت واضح',key:'k',label:'أكّد الموعد',
  model:'See you on Friday at nine o\'clock!',
  note:'في [[Friday]] الضغط على أولها: <b>فراي</b>-دي. وفي [[o\'clock]] على آخرها: أُ-<b>كلوك</b>.',
  need:[['\\bsee you\\b','ابدأ بعبارة الوداع.'],['\\bon friday\\b','اذكر اليوم مع حرف الجر المناسب للأيام.'],['\\bat nine\\b','اذكر الساعة مع حرف الجر المناسب للوقت.']]},

 {t:'chat',ctx:'لينا ترسل لك رسالة صوتية: «لنثبّت الخطة!»',q:'خطّط للرحلة مع لينا',sub:'اقترح يوماً، ثم ساعة، ثم ودّع لينا.',
  bot:{who:'c',goal:'Plan the trip: suggest a day, then a time, then say goodbye.',
   start:['Hi! Let\'s plan our trip. Which day?','مرحباً! لنخطط لرحلتنا. أي يوم؟'],
   stages:[
    {id:'day',label:'اقترح يوماً',accept:'\\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday)\\b',
     reply:'$1? Perfect! What time?',reply_ar:'ممتاز! في أي ساعة؟',
     hint:'اقترح يوماً من أيام الأسبوع، كما اقترح عمر.',
     example:'Let\'s go on Friday.',after:'تذكّر: [[on]] مع الأيام.'},
    {id:'time',label:'اقترح ساعة',accept:'\\b((?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|\\d{1,2})(?: o\'?clock)?)\\b',
     reply:'$1? Great! I can bring sandwiches.',reply_ar:'رائع! يمكنني أن أُحضر شطائر.',
     hint:'قل الساعة، ولا تنسَ حرف الجر الذي يأتي قبلها.',
     example:'At nine o\'clock.'},
    {id:'bye',label:'ودّع لينا',accept:'\\b(see you|bye|goodbye|see ya)\\b',
     reply:'See you! It\'s going to be fun!',reply_ar:'أراك! ستكون رحلة ممتعة!',
     hint:'ودّع لينا واذكر يوم اللقاء.',
     example:'See you on Friday!',after:'أحسنت! أنهيت الموسم الأول. أنت الآن تعرّف بنفسك، وتطلب، وتتسوّق، وتخطط بالإنجليزية!'}]}}
 ]}

});
})();
