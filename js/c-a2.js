var CONTENT=window.CONTENT=window.CONTENT||{eps:{},art:{},cast:{},tests:{}};
/* Adult season 2 — الحياة في المدينة (A2), episodes a2e1–a2e8. */
(function(){

/* ---------- art helpers (local, no globals) ---------- */
function svg(s){return '<svg viewBox="0 0 100 100" aria-hidden="true">'+s+'</svg>';}
function phone(caseCol,big,crack){
 var w=big?58:42,h=big?92:70,x=50-w/2,y=50-h/2;
 var s='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="9" fill="'+caseCol+'"/>'+
  '<rect x="'+(x+3)+'" y="'+(y+3)+'" width="'+(w-6)+'" height="'+(h-6)+'" rx="6" fill="#1C2430"/>'+
  '<rect x="'+(x+5.5)+'" y="'+(y+9)+'" width="'+(w-11)+'" height="'+(h-18)+'" rx="2" fill="#9CC3D5"/>'+
  '<circle cx="50" cy="'+(y+6)+'" r="1.4" fill="#E8EEF5"/>'+
  '<rect x="'+(50-5)+'" y="'+(y+h-7)+'" width="10" height="2" rx="1" fill="#E8EEF5"/>';
 if(crack){var cx=x+w-7,cy=y+11;
  s+='<path d="M'+cx+' '+cy+' L'+(cx-8)+' '+(cy+10)+' L'+(cx-4)+' '+(cy+14)+' L'+(cx-14)+' '+(cy+26)+' M'+(cx-8)+' '+(cy+10)+' L'+(cx-16)+' '+(cy+12)+'" fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>';}
 return svg(s);
}

Object.assign(CONTENT.art,{
 'a2:sofa':function(){return svg(
  '<rect x="16" y="26" width="68" height="34" rx="9" fill="#3D5A80"/>'+
  '<rect x="13" y="78" width="5" height="9" fill="#8C5A3C"/><rect x="82" y="78" width="5" height="9" fill="#8C5A3C"/>'+
  '<rect x="12" y="56" width="76" height="24" rx="4" fill="#3D5A80"/>'+
  '<rect x="20" y="48" width="29" height="13" rx="5" fill="#9CC3D5"/><rect x="51" y="48" width="29" height="13" rx="5" fill="#9CC3D5"/>'+
  '<rect x="5" y="42" width="15" height="38" rx="7" fill="#3D405B"/><rect x="80" y="42" width="15" height="38" rx="7" fill="#3D405B"/>');},
 'a2:bed':function(){return svg(
  '<rect x="8" y="26" width="11" height="62" rx="3" fill="#8C5A3C"/><rect x="85" y="48" width="9" height="40" rx="3" fill="#8C5A3C"/>'+
  '<rect x="17" y="54" width="70" height="16" rx="3" fill="#E8EEF5"/>'+
  '<rect x="20" y="44" width="20" height="12" rx="6" fill="#B8B3D9"/>'+
  '<path d="M38 50 H82 Q87 50 87 55 V72 H38 Z" fill="#81B29A"/><rect x="38" y="56" width="49" height="4" fill="#5E9C7F"/>'+
  '<rect x="17" y="70" width="70" height="8" fill="#8C5A3C"/>');},
 'a2:table':function(){return svg(
  '<rect x="5" y="30" width="5" height="54" rx="2" fill="#3D5A80"/><rect x="5" y="58" width="19" height="5" rx="2" fill="#3D5A80"/><rect x="20" y="62" width="4" height="22" fill="#3D5A80"/>'+
  '<rect x="90" y="30" width="5" height="54" rx="2" fill="#3D5A80"/><rect x="76" y="58" width="19" height="5" rx="2" fill="#3D5A80"/><rect x="76" y="62" width="4" height="22" fill="#3D5A80"/>'+
  '<rect x="30" y="50" width="5" height="34" fill="#8C5A3C"/><rect x="65" y="50" width="5" height="34" fill="#8C5A3C"/>'+
  '<rect x="22" y="44" width="56" height="7" rx="2" fill="#8C5A3C"/>'+
  '<path d="M38 36 H62 Q61 44 50 44 Q39 44 38 36 Z" fill="#81B29A"/>');},
 'a2:thermo':function(){return svg(
  '<circle cx="50" cy="50" r="46" fill="#9CC3D5"/>'+
  '<rect x="41" y="12" width="18" height="62" rx="9" fill="#FFFFFF"/>'+
  '<circle cx="50" cy="76" r="13" fill="#C9627A"/>'+
  '<rect x="46" y="22" width="8" height="54" rx="4" fill="#C9627A"/>'+
  '<rect x="60" y="24" width="7" height="2.5" fill="#3D405B"/><rect x="60" y="34" width="5" height="2.5" fill="#3D405B"/><rect x="60" y="44" width="7" height="2.5" fill="#3D405B"/><rect x="60" y="54" width="5" height="2.5" fill="#3D405B"/>'+
  '<path d="M78 18 L72 28 H79 L73 38" fill="none" stroke="#F2C230" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>');},
 'a2:headache':function(){return svg(
  '<circle cx="50" cy="50" r="46" fill="#B8B3D9"/>'+
  '<path d="M20 92 Q22 74 50 74 Q78 74 80 92 Z" fill="#3D5A80"/>'+
  '<rect x="44" y="62" width="12" height="14" fill="#8C5A3C"/>'+
  '<circle cx="50" cy="48" r="20" fill="#8C5A3C"/>'+
  '<path d="M30 46 Q30 26 50 26 Q70 26 70 46 Q62 36 50 37 Q38 36 30 46 Z" fill="#3D405B"/>'+
  '<path d="M80 14 L72 26 H81 L73 38" fill="none" stroke="#F2C230" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'+
  '<path d="M22 14 L28 24 H20 L26 34" fill="none" stroke="#F2C230" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'+
  '<path d="M50 8 V18" stroke="#C9627A" stroke-width="4" stroke-linecap="round"/>');},
 'a2:rice':function(){return svg(
  '<circle cx="50" cy="50" r="46" fill="#9CC3D5"/>'+
  '<path d="M20 54 Q22 28 50 26 Q78 28 80 54 Z" fill="#FFFFFF"/>'+
  '<rect x="34" y="38" width="6" height="2.6" rx="1.3" fill="#E8EEF5" transform="rotate(-20 37 39)"/><rect x="52" y="34" width="6" height="2.6" rx="1.3" fill="#E8EEF5" transform="rotate(25 55 35)"/><rect x="60" y="45" width="6" height="2.6" rx="1.3" fill="#E8EEF5"/><rect x="42" y="47" width="6" height="2.6" rx="1.3" fill="#E8EEF5" transform="rotate(15 45 48)"/>'+
  '<path d="M14 52 H86 Q84 80 50 82 Q16 80 14 52 Z" fill="#3D5A80"/>'+
  '<rect x="16" y="58" width="68" height="5" fill="#81B29A"/>');},
 'a2:onion':function(){return svg(
  '<path d="M46 16 Q44 8 38 6 M54 16 Q56 8 63 6" fill="none" stroke="#81B29A" stroke-width="4" stroke-linecap="round"/>'+
  '<path d="M50 14 Q54 26 66 33 Q84 44 82 64 Q78 86 50 86 Q22 86 18 64 Q16 44 34 33 Q46 26 50 14 Z" fill="#C9627A"/>'+
  '<path d="M50 20 Q38 40 40 84 M50 20 Q62 40 60 84" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-opacity="0.55"/>'+
  '<path d="M44 86 L40 94 M50 86 V95 M56 86 L60 94" stroke="#8C5A3C" stroke-width="2.4" stroke-linecap="round"/>');},
 'a2:gift':function(){return svg(
  '<path d="M50 30 Q34 12 28 22 Q24 32 50 30 Z M50 30 Q66 12 72 22 Q76 32 50 30 Z" fill="#C9627A"/>'+
  '<rect x="18" y="44" width="64" height="44" rx="3" fill="#81B29A"/>'+
  '<rect x="13" y="30" width="74" height="16" rx="3" fill="#5E9C7F"/>'+
  '<rect x="45" y="30" width="10" height="58" fill="#C9627A"/>');},
 'a2:balloons':function(){return svg(
  '<path d="M33 48 Q38 70 50 92 M66 42 Q60 68 50 92 M50 58 V92" fill="none" stroke="#3D405B" stroke-width="1.6"/>'+
  '<ellipse cx="33" cy="32" rx="15" ry="18" fill="#C9627A"/><path d="M30 50 H36 L33 46 Z" fill="#C9627A"/>'+
  '<ellipse cx="67" cy="26" rx="15" ry="18" fill="#3D5A80"/><path d="M64 44 H70 L67 40 Z" fill="#3D5A80"/>'+
  '<ellipse cx="50" cy="40" rx="14" ry="17" fill="#81B29A"/><path d="M47 57 H53 L50 53 Z" fill="#81B29A"/>'+
  '<ellipse cx="28" cy="25" rx="3" ry="5" fill="#FFFFFF" opacity="0.5"/><ellipse cx="62" cy="19" rx="3" ry="5" fill="#FFFFFF" opacity="0.5"/>');},
 'a2:phone':function(){return phone('#3D5A80',false,true);},
 'a2:phone2':function(){return phone('#C9627A',false,false);},
 'a2:phone3':function(){return phone('#3D5A80',true,false);}
});

Object.assign(CONTENT.eps,{

/* ===================== A2 · EPISODE 1 ===================== */
a2e1:{id:'a2e1',n:1,section:'adult',lvl:'A2',title:'كيف كانت الرحلة؟',
 blurb:'صباح الاثنين، الجميع يسألون عن رحلة الجمعة. تحكي ما حدث بالماضي البسيط.',
 hero:{left:'d',right:'c',lm:'wave',rm:'smile',b1:"How was Friday?",b2:"It was great!",label:'سام يسأل لينا عن رحلة الجمعة'},
 skills:[['أن تحكي ما فعلته بأفعال منتظمة','We visited the old market.'],['أن تستعمل أفعالاً شاذة شائعة','We went to the beach.'],['أن تسأل عن الماضي وتجيب باختصار',"Did you enjoy it? Yes, I did."],['أن تحدد متى حدث الشيء','three days ago, last Friday']],
 tease:'سام يتنهّد: «شقتي صغيرة جداً، أحتاج شقة جديدة!»… هل تساعده في البحث بالإنجليزية؟',
 steps:[
 {t:'present',ctx:'قبل أن تبدأ: هكذا نحكي بالإنجليزية عمّا حدث وانتهى.',title:'الماضي البسيط',
  ex:[
   {who:'c',en:'We took the bus and visited the old market.',ar:'ركبنا الحافلة وزرنا السوق القديم.'},
   {who:'a',en:'Did you go to the museum?',ar:'هل ذهبتم إلى المتحف؟'},
   {who:'b',en:"No, we didn't. It was closed on Friday.",ar:'لا. كان مغلقاً يوم الجمعة.'},
   {who:'b',en:'We came back at eight in the evening.',ar:'رجعنا في الثامنة مساءً.'}],
  rule:'الفعل المنتظم يأخذ ed: [[visit → visited]]، والشاذ له صيغة تُحفظ: [[go → went]]، [[take → took]]. وفي السؤال والنفي نستعمل [[did]] و[[didn\'t]] ويعود الفعل إلى أصله: [[Did you go?]]، [[We didn\'t go.]]',
  vs:'في العربية يتغيّر الفعل نفسه («ذهبنا»، «لم نذهب»)، أما في الإنجليزية فتحمل [[did]] الماضي وحدها: [[We didn\'t go]] وليس [[We didn\'t went]].'},

 {t:'reply',ctx:'صباح الاثنين في الجامعة. سام لم يذهب معكم في رحلة الجمعة، ويريد أن يعرف كل شيء.',q:'كيف تجيب سام؟',who:'d',mood:'wave',
  en:'Hi! How was your trip on Friday?',
  opts:['It was great! We went to the beach.','It is great! We go to the beach.','It was great! We goed to the beach.'],a:0,
  react:{mood:'smile',en:'Lucky you! I stayed at home.',ar:'محظوظ! أنا بقيت في البيت.'},
  hint:'سام يسأل عن يوم مضى، فالجواب بالماضي. و[[go]] فعل شاذ، فلا نقول [[goed]].',
  ok:'ماضي [[is]] هو [[was]]، وماضي [[go]] هو [[went]]: [[It was great. We went to the beach.]]'},

 {t:'guess',ctx:'لينا تنضم إليكما وتحكي لسام عن الرحلة.',q:'ماذا قالت لينا؟',who:'c',mood:'smile',
  en:'We took the bus and visited the old market.',
  opts:['ركبنا الحافلة وزرنا السوق القديم.','نركب الحافلة ونزور السوق القديم.','سنركب الحافلة ونزور السوق القديم.'],a:0,
  hint:'انظر إلى آخر [[visited]]: الحرفان ed يدلّان على الزمن. و[[took]] ماضي [[take]].',
  ok:'الفعل المنتظم يأخذ ed في الماضي: [[visit → visited]]. أما الشاذ فله صيغة خاصة: [[take → took]]. وتُنطق ed مقطعاً كاملاً بعد t أو d فقط: [[visited]] «ڤِزِتِد»، أما [[played]] فمقطع واحد: «پليْد».'},

 {t:'match',ctx:'سام يضحك: «أفعال الماضي صعبة!» لينا تكتب له أهمها على ورقة.',q:'طابق كل عبارة بمعناها',key:'m',label:'أفعال شاذة',
  pairs:[['went','ذهبَ'],['saw','رأى'],['ate','أكلَ'],['took','أخذَ / ركبَ']],
  ok:'هذه أفعال شاذة لا تأخذ ed، فاحفظها كما هي: [[go → went]]، [[see → saw]]، [[eat → ate]]، [[take → took]].'},

 {t:'listen',ctx:'عمر يصل ويحكي قصة الرحلة بطريقته. استمع جيداً.',key:'l',label:'قصة عمر',
  lines:[
   {who:'b',en:"We left at nine o'clock on Friday morning."},
   {who:'c',en:'But we missed the first bus!'},
   {who:'b',en:'Yes, so we waited for twenty minutes. Then we took the next one.'},
   {who:'d',en:'And what did you do at the beach?'},
   {who:'b',en:'We swam and played football. Lina took a lot of photos.'},
   {who:'c',en:'Then we ate fish at a small restaurant. It was delicious!'}],
  qs:[
   {q:'Why did they wait for twenty minutes?',opts:['They missed the first bus.','The beach was closed.','Omar was late.'],a:0,why:'لينا قالت: [[But we missed the first bus!]] فانتظروا الحافلة التالية.'},
   {q:'How did they get to the beach?',opts:['By bus','By car','On foot'],a:0,why:'عمر قال: [[Then we took the next one.]] أي الحافلة التالية، بعد أن فاتتهم الأولى.'},
   {q:'Who took a lot of photos?',opts:['Lina','Omar','Sam'],a:0,why:'عمر قال: [[Lina took a lot of photos.]] وسام لم يكن في الرحلة أصلاً.'}]},

 {t:'pick',ctx:'سام يسأل لينا: «هل اشتريتِ شيئاً من السوق القديم؟»',q:'ماذا اشترت لينا؟',key:'p',label:'هدية لينا',who:'c',
  en:'Yes! I bought a small bag for my mother.',
  opts:[{art:'bag',label:'حقيبة'},{art:'dress',label:'فستان'},{art:'shoes',label:'حذاء'}],a:0,
  hint:'استمع إلى ما بعد [[a small…]]. و[[bought]] ماضي [[buy]].',
  ok:'[[buy → bought]] فعل شاذ آخر. وتذكّر [[bag]] من حلقة السوق!',listen:false},

 {t:'dialog',ctx:'سارة لم تستطع الذهاب يوم الجمعة. الآن تسأل عمر عن الرحلة.',q:'ماذا تعرف عن رحلة عمر؟',key:'d',label:'أسئلة سارة',
  lines:[
   {who:'a',en:'Omar! Did you enjoy the trip?',ar:'عمر! هل استمتعت بالرحلة؟'},
   {who:'b',en:'Yes, I did! But I was very tired.',ar:'نعم! لكني كنت متعباً جداً.'},
   {who:'a',en:'Did you go to the museum?',ar:'هل ذهبتم إلى المتحف؟'},
   {who:'b',en:"No, we didn't. It was closed on Friday.",ar:'لا. كان مغلقاً يوم الجمعة.'},
   {who:'a',en:'What a pity! When did you come back?',ar:'يا للأسف! متى رجعتم؟'},
   {who:'b',en:'We came back at eight in the evening.',ar:'رجعنا في الثامنة مساءً.'}],
  opts:[{label:'استمتع بها، ولم يزوروا المتحف، ورجعوا في الثامنة'},{label:'لم يستمتع بها، وزاروا المتحف، ورجعوا في الثامنة'},{label:'استمتع بها، وزاروا المتحف، ورجعوا في التاسعة'}],a:0,
  hint:'ابحث عن ثلاثة أشياء: جواب عمر الأول، وخبر المتحف، وساعة الرجوع.',
  ok:'جواب [[Did you…?]] القصير: [[Yes, I did.]] أو [[No, I didn\'t.]] ولاحظ: [[come → came]].',
  err:'تفصيل واحد غير صحيح. اقرأ جوابي عمر عن الرحلة والمتحف مرة أخرى.'},

 {t:'build',ctx:'دورك: سام بقي في البيت يوم الجمعة. اسأله هل شاهد المباراة.',key:'b',label:'اسأل عن الماضي',who:'d',say:'I stayed at home on Friday.',
  words:['Did','you','watch','the','match','watched','Do'],
  answer:'Did you watch the match',show:'Did you watch the match?',
  hint:'بعد [[Did]] يعود الفعل إلى أصله بلا ed، لأن [[Did]] تحمل الماضي. هناك كلمتان زائدتان.',
  ok:'صحيح! [[Did you watch…?]] وليس [[Did you watched…?]]: علامة الماضي تظهر مرة واحدة فقط.'},

 {t:'build',ctx:'سام يظن أنكم زرتم المتحف أيضاً. صحّح له: أنتم لم تذهبوا إلى المتحف.',key:'b2',label:'انفِ في الماضي',who:'d',say:'And the museum? Was it interesting?',
  words:['We',"didn't",'go','to','the','museum','went',"don't"],
  answer:"We didn't go to the museum",show:"We didn't go to the museum.",
  hint:'النفي في الماضي: [[didn\'t]] ثم فعل مجرد. هناك كلمتان زائدتان.',
  ok:'ممتاز! [[didn\'t]] + فعل مجرد: [[We didn\'t go]] وليس [[We didn\'t went]]، مع كل الضمائر.'},

 {t:'type',ctx:'سام يسأل متى كانت الرحلة. اليوم الاثنين، والرحلة كانت يوم الجمعة: قبل ثلاثة أيام. أجبه بجملة كاملة.',key:'w',label:'متى ذهبتم؟',who:'d',say:'When did you go to the beach?',
  good:['we went three days ago','we went 3 days ago','we went there three days ago','we went to the beach three days ago','we went on friday','we went to the beach on friday','we went last friday','we went to the beach last friday','we went there on friday','we went there last friday','i went three days ago','i went 3 days ago','i went there three days ago','i went to the beach three days ago','i went on friday','i went last friday','we went to the beach 3 days ago'],
  answer:'We went three days ago.',
  re:['(?:we|i) went(?: there| to the beach)? (?:(?:three|3) days ago|on friday|last friday)(?: on friday)?','(?:(?:three|3) days ago|on friday|last friday) (?:we|i) went(?: there| to the beach)?','(?:it|the trip) was (?:(?:three|3) days ago|on friday|last friday)'],
  ok:'[[ago]] تأتي <b>بعد</b> المدة: [[three days ago]]، [[a week ago]]. ولا نقول [[before three days]].',
  hints:[
   ['^(?:(?:three|3) days ago|(?:on|last) friday)$','صحيح! والآن قلها في جملة كاملة: [[We went…]]','soft'],
   ['\\b(goed|go|goes|going)\\b','[[go]] فعل شاذ: ماضيه [[went]]، ولا نقول [[goed]].'],
   ['\\b(?:from|since) (?:three|3) days?\\b','لا نقول [[from three days]]: المدة أولاً ثم [[ago]]: [[three days ago]].'],
   ['\\bago (?:three|3) days?\\b','[[ago]] تأتي بعد المدة لا قبلها: [[three days ago]].'],
   ['\\b(?:was|were) went\\b','لا نجمع [[was]] مع [[went]]: [[We went…]]'],
   ['\\bbefore (three|3) days?\\b','في العربية نقول «قبل ثلاثة أيام»، أما في الإنجليزية فتأتي [[ago]] بعد المدة: [[three days ago]].'],
   ['\\b(three|3) day ago\\b','المدة أكثر من يوم، فأضف s: [[three days]].'],
   ['\\b(one|two|four|five|1|2|4|5) days?\\b','عُدّ مرة أخرى: من الجمعة إلى الاثنين كم يوماً؟'],
   ['\\b(agoo|agao|aggo|ego)\\b','راجع تهجئة [[ago]]: ثلاثة أحرف.'],
   ['\\bin friday\\b','مع الأيام نستعمل [[on]]: [[on Friday]].']],
  hint0:'قل متى ذهبتم بجملة كاملة: [[We went…]] ثم المدة و[[ago]]، أو اليوم.'},

 {t:'speak',ctx:'لينا تريك صور الرحلة على هاتفها. احكِ لسام بجملة واحدة.',q:'اقرأ الجملة بصوت واضح',key:'k',label:'احكِ عن الرحلة',
  model:'On Friday we went to the beach and ate fish.',
  note:'في [[went]] الصوت e قصير: «وِنت». و[[ate]] تُنطق مثل [[eight]]: «إيْت»، وليس «آت» ولا مثل [[eat]].',
  need:[['\\bwent\\b','استعمل ماضي [[go]]: [[went]].'],['\\bbeach\\b','اذكر المكان: [[beach]].'],['\\bate\\b','استعمل ماضي [[eat]]: [[ate]].']]},

 {t:'chat',ctx:'سام يجلس معك في المقهى: «الآن دورك، احكِ لي عن عطلتك!»',q:'احكِ لسام عن عطلتك',sub:'قل أين ذهبت، وماذا فعلت، وكيف كانت، ثم اسأل سام عن عطلته.',
  bot:{who:'d',goal:'Tell Sam about a past weekend: where you went, what you did, and how it was. Then ask Sam about his weekend.',
   start:['So tell me! Where did you go last weekend?','إذن احكِ لي! أين ذهبت في عطلة نهاية الأسبوع الماضية؟'],
   stages:[
    {id:'where',label:'قل أين ذهبت',min:3,accept:"\\b(?:went|visited|stayed|travelled|traveled|drove|flew|walked|spent|was (?:at|in|on)|were (?:at|in|on)|didn't go)\\b",
     bad:[['\\b(?:goed|wented|stayd|visitted)\\b','[[go]] فعل شاذ: ماضيه [[went]]. والمنتظم يأخذ ed: [[stayed]]، [[visited]].'],
      ['\\b(?:i|we) (?:go|goes|going|visit|stay|travel|drive)\\b','سام يسأل عن عطلة مضت، فاستعمل الماضي: [[went]]، [[visited]]، [[stayed]].'],
      ["\\bdid(?:n't| not)? (?:went|visited|stayed)\\b",'بعد [[did]] و[[didn\'t]] يعود الفعل إلى أصله: [[I didn\'t go anywhere.]]'],
      ["\\b(?:was|were|am|i'm|we're) (?:go|went|visit|visited|stay)\\b",'لا نضع [[was]] ولا [[am]] قبل الفعل في الماضي البسيط: [[I went to…]]']],
     reply:'Sounds nice! What did you do there?',reply_ar:'يبدو جميلاً! ماذا فعلت هناك؟',
     hint:'قل أين ذهبت بالماضي: [[I went to…]] أو [[I stayed at home.]]',
     example:'I went to the beach with my friends.',after:'ممتاز! [[went]] وليس [[goed]].'},
    {id:'what',label:'قل ماذا فعلت',min:2,accept:"\\b(?:ate|saw|played|watched|visited|swam|bought|met|walked|cooked|read|took|had|did|slept|studied|cleaned|talked|called|made|drank|listened|went|relaxed|worked|stayed|wrote|rested|helped|enjoyed|shopped|ran|drove|rode|got|came|spent|sat|danced|chatted|painted|baked|washed|prayed|travelled|traveled|finished|started|learned|learnt|practised|practiced|fixed|climbed|didn't (?:do|go|see|eat|play|have))\\b",
     bad:[['\\b(?:eated|goed|buyed|swimmed|taked|seed|sawed|maked|drinked|sleeped|readed|writed|comed|meeted|runned|haved)\\b','هذا فعل شاذ لا يأخذ ed: [[eat → ate]]، [[buy → bought]]، [[see → saw]]، [[take → took]].'],
      ["\\b(?:am|was|were|i'm|we're) (?:read|eat|ate|play|played|watch|watched|go|went|see|saw|visit|visited|swim|swam|cook|cooked|buy|bought|stay|stayed|sleep|slept|study|studied)\\b",'الماضي البسيط لا يحتاج [[am]] ولا [[was]] قبل الفعل: [[I read a book.]]'],
      ['\\b(?:i|we) (?:eat|play|watch|go|see|visit|swim|cook|buy|take|sleep|study|meet|walk|drink|make|stay|relax|work)\\b','هذا مضارع. العطلة انتهت، فاستعمل الماضي: [[I played]]، [[I ate]]، [[I saw]].'],
      ["\\bdid(?:n't| not)? (?:ate|saw|played|watched|went|did|visited|swam|bought|took|had|made)\\b",'بعد [[didn\'t]] فعل مجرد: [[I didn\'t do anything.]]']],
     reply:'Cool! And how was it?',reply_ar:'رائع! وكيف كانت؟',
     hint:'قل شيئاً فعلته بالماضي: [[I ate…]]، [[I saw…]]، [[I played…]].',
     example:'I played football and ate fish.'},
    {id:'how',min:2,topic:"\\b(?:it|that|this|everything|there|they|the [a-z]+(?: [a-z]+)?|we|i|my [a-z]+) (?:was|were|wasn't|weren't)\\b|\\b(?:i|we) (?:really |all )?(?:enjoyed|loved|liked|hated|had)\\b",label:'صِف التجربة',accept:"\\b(?:was|were|wasn't|weren't|enjoyed|loved|liked|hated|had (?:a |so much |lots of |a lot of )?(?:fun|great|good|nice|wonderful|lovely|bad|terrible))\\b",
     bad:[['\\b(?:it|that|everything|the (?:trip|beach|day|weather|food|weekend|place|film|movie|match)) were\\b','مع [[it]] والمفرد نقول [[was]]: [[It was great.]]'],
      ["\\b(?:we|they) (?:was|wasn't)\\b",'مع [[we]] و[[they]] نقول [[were]]: [[We were tired.]]'],
      ["\\b(?:it's|it is) (?:very |really |so )?(?:great|good|nice|fun|bad|boring|amazing|wonderful|beautiful|fantastic|ok|okay)\\b",'العطلة انتهت، فاستعمل الماضي: [[It was great.]]'],
      ['\\b(?:was|were) (?:enjoy|like|love)\\b','قل [[I enjoyed it]] أو [[It was fun]]، ولا تجمع [[was]] مع الفعل.']],
     react:[["\\b(?:wasn't|weren't|bad|boring|terrible|awful|hated|tiring)\\b","Oh no, I'm sorry to hear that! Next weekend will be better.",'يا للأسف! العطلة القادمة ستكون أفضل.']],
     reply:"That sounds great! Next time I'm coming with you!",reply_ar:'يبدو رائعاً! في المرة القادمة سآتي معكم!',
     hint:'صِف التجربة بماضي [[is]]: [[It was…]]',
     example:'It was great!',after:'أحسنت! حكيت عن الماضي بثلاث جمل. والآن دورك: اسأل سام عن عطلته هو.'},
    {id:'ask',label:'اسأل سام عن عطلته',min:3,accept:'\\b(?:(?:what|where|how|who|when|why) (?:did|was|were) (?:you|your|it|the)|did you|were you|was it|was your)\\b',
     bad:[['^(?:and |so )?(?:(?:what|how) about )?(?:you|yours|your weekend)$','سؤال سليم! والآن اسأله بسؤال كامل عن الماضي: [[What did you do last weekend?]]','soft'],
      ['\\bdid you (?:went|did|ate|saw|stayed|watched|played|visited|had|enjoyed|were|was)\\b','بعد [[did you]] فعل مجرد: [[Did you go…?]]، [[What did you do?]]'],
      ['\\b(?:what|where|when|how) you (?:did|do|went|go|were|was)\\b','لا تحذف [[did]]، وضعها قبل الفاعل: [[What did you do?]]، [[Where did you go?]]'],
      ['\\b(?:what|where|when) (?:do|does) you\\b','تسأل عن عطلة مضت: [[did]] لا [[do]]: [[What did you do?]]'],
      ['\\bwas you\\b|\\bdid you (?:was|were)\\b','مع [[you]] نقول [[were]]: [[Were you at home?]]'],
      ['\\bhow (?:is|are) your weekend\\b','العطلة انتهت: [[How was your weekend?]]']],
     reply:"Me? I stayed at home and watched the match. It wasn't a great weekend!",reply_ar:'أنا؟ بقيت في البيت وشاهدت المباراة. لم تكن عطلة رائعة!',
     hint:'اسأل سام عن عطلته: [[What did you do…?]] أو [[How was your weekend?]]',
     example:'What did you do last weekend?',after:'أحسنت! حكيت عن الماضي وسألت عنه أيضاً.'}]}}
 ]},

/* ===================== A2 · EPISODE 2 ===================== */
a2e2:{id:'a2e2',n:2,section:'adult',lvl:'A2',title:'شقة جديدة',
 blurb:'تبحث مع سام عن شقة جديدة: الغرف والأثاث، والمقارنة بين شقتين.',
 hero:{left:'d',right:'b',lm:'smile',rm:'',b1:"Nice flat!",b2:"Bigger than mine!",label:'سام وعمر يزوران شقة جديدة'},
 skills:[['أن تسمّي الغرف والأثاث','a kitchen, a bedroom, a sofa'],['أن تصف ما كان في مكان','There was a sofa. There were two beds.'],['أن تقارن بالصفات القصيرة',"It's bigger and cheaper than my flat."],['أن تقارن بالصفات الطويلة','more expensive than']],
 tease:'في الليل تبدأ تعطس وتسعل… ونور تقول: «ينبغي أن تذهب إلى الطبيب!»',
 steps:[
 {t:'present',ctx:'قبل أن تبدأ: هكذا نقارن بين شيئين، ونصف ما كان في مكان.',title:'المقارنة، و There was / There were',
  ex:[
   {who:'d',en:"It's nice, but it's more expensive than my flat.",ar:'جميلة، لكنها أغلى من شقتي.'},
   {who:'b',en:'True. Flat A is cheaper and closer to the university.',ar:'صحيح. الأولى أرخص وأقرب إلى الجامعة.'},
   {who:'b',en:"Flat B. It's newer, and the kitchen is bigger.",ar:'الثانية. هي أحدث، ومطبخها أكبر.'},
   {who:'d',en:'There was a big sofa in the living room.',ar:'كانت في غرفة الجلوس أريكة كبيرة.'}],
  rule:'الصفة القصيرة تأخذ er ثم [[than]]: [[cheaper than]]، والطويلة يسبقها [[more]]: [[more expensive than]]. ولما كان موجوداً في الماضي: [[There was]] للمفرد و[[There were]] للجمع.',
  vs:'في العربية نقول «أكبر مِن»، أما في الإنجليزية فبعد المقارنة [[than]] لا [[from]]: [[bigger than my flat]]. ولا نجمع [[more]] مع er: [[more bigger]] خطأ.'},

 {t:'reply',ctx:'سام يتصل بك بعد الدرس. شقته صغيرة جداً ويريد أن ينتقل.',q:'كيف ترد على سام؟',who:'d',mood:'tired',
  en:'My flat is too small. Can you help me find a new one?',
  opts:["Sure! Look at this one. It's bigger.",'Sure! This one is more big.','Sure! This one is bigger that yours.'],a:0,
  react:{mood:'smile',en:"Great! Let's go and see it.",ar:'رائع! لنذهب ونراها.'},
  hint:'الصفة القصيرة تأخذ er: [[big → bigger]]، ولا نقول [[more big]]. وبعد المقارنة [[than]] وليس [[that]].',
  ok:'[[bigger]] = أكبر. ولاحظ أن g تتضاعف: [[big → bigger]]، [[hot → hotter]].'},

 {t:'guess',ctx:'تزوران الشقة الأولى مع عمر. سام ينظر حوله.',q:'ماذا قال سام؟',who:'d',mood:'',
  en:"It's nice, but it's more expensive than my flat.",
  opts:['جميلة، لكنها أغلى من شقتي.','جميلة، وهي أرخص من شقتي.','جميلة، لكنها أغلى شقة في المدينة.'],a:0,
  hint:'[[more … than]] مقارنة بين شيئين اثنين فقط. و[[expensive]] عكس [[cheap]].',
  ok:'الصفة الطويلة نضع قبلها [[more]]: [[more expensive]]، [[more comfortable]]. والقصيرة تأخذ er: [[cheaper]].'},

 {t:'match',ctx:'صاحب الشقة يفتح الأبواب واحداً بعد الآخر.',q:'طابق كل عبارة بمعناها',key:'m',label:'غرف البيت',
  pairs:[['kitchen','مطبخ'],['bedroom','غرفة نوم'],['living room','غرفة جلوس'],['bathroom','حمّام']],
  ok:'[[bedroom]] و[[bathroom]] كلمة واحدة، أما [[living room]] فكلمتان.'},

 {t:'pick',ctx:'في الطريق، سام يتذكر الشقة الأولى.',q:'ماذا كان في غرفة الجلوس؟',key:'p',label:'أثاث الشقة',who:'d',
  en:'There was a big sofa in the living room.',
  opts:[{art:'a2:sofa',label:'أريكة'},{art:'a2:bed',label:'سرير'},{art:'a2:table',label:'طاولة وكرسيان'}],a:0,
  hint:'استمع إلى ما بعد [[a big…]]. وأين كان؟ في غرفة الجلوس.',
  ok:'[[There was]] لشيء واحد في الماضي: [[There was a sofa.]] ولأكثر من شيء: [[There were two chairs.]]',listen:false},

 {t:'match',ctx:'سام يكتب قائمة بما يحتاجه لشقته الجديدة.',q:'طابق كل عبارة بمعناها',key:'m2',label:'أثاث البيت',
  pairs:[['a bed','سرير'],['a desk','مكتب'],['a lamp','مصباح'],['a fridge','ثلاجة']],
  ok:'كلها أسماء مفردة تبدأ بـ [[a]]: [[a bed]]، [[a desk]]، [[a lamp]]، [[a fridge]]. وفي الجمع: [[two beds]]، [[two lamps]].'},

 {t:'read',ctx:'في المساء، سام يرسل لك إعلانين عن شقتين ويسأل: «ما رأيك؟»',key:'r',label:'إعلانات الشقق',
  title:'Flats for rent',
  passage:"Flat A: A sunny flat near the university. It has two bedrooms, a small kitchen and a living room. It's on the fourth floor, and there isn't a lift. Rent: $700 a month.\n\nFlat B: A modern flat in the city centre. It has one big bedroom, a new kitchen and a balcony. There are two buses to the university every hour. Rent: $850 a month.",
  gloss:[['rent','إيجار'],['floor','طابق'],['lift','مصعد'],['balcony','شرفة']],
  qs:[
   {q:'Which flat is cheaper?',opts:['Flat A','Flat B','They are the same price.'],a:0,why:'إيجار الأولى [[$700]] والثانية [[$850]]، فالأولى [[cheaper]]: أرخص.'},
   {q:'Sam wants to walk to his classes. Which flat is better for him?',opts:['Flat A','Flat B','Both are far away.'],a:0,why:'الأولى [[near the university]]، أما الثانية ففي وسط المدينة ويحتاج ساكنها إلى الحافلة: [[There are two buses to the university every hour.]]'},
   {q:'What is a problem with Flat A?',opts:["There isn't a lift.","It's far from the university.",'The kitchen is old.'],a:0,why:'الإعلان يقول: [[It\'s on the fourth floor, and there isn\'t a lift.]] أي لا يوجد مصعد.'}]},

 {t:'dialog',ctx:'في اليوم التالي، سام وعمر يقارنان بين الشقتين.',q:'أي شقة اختار سام، ولماذا؟',key:'d',label:'قرار سام',
  lines:[
   {who:'d',en:'So, which flat do you like, Omar?',ar:'إذن، أي شقة تعجبك يا عمر؟'},
   {who:'b',en:"Flat B. It's newer, and the kitchen is bigger.",ar:'الثانية. هي أحدث، ومطبخها أكبر.'},
   {who:'d',en:"Yes, but it's more expensive. And there was only one bedroom.",ar:'نعم، لكنها أغلى. وكانت فيها غرفة نوم واحدة فقط.'},
   {who:'b',en:'True. Flat A is cheaper and closer to the university.',ar:'صحيح. الأولى أرخص وأقرب إلى الجامعة.'},
   {who:'d',en:"You're right. I can walk to class! I'll call about Flat A.",ar:'معك حق. أستطيع المشي إلى المحاضرات! سأتصل بشأن الأولى.'}],
  opts:[{label:'الأولى: أرخص وأقرب إلى الجامعة'},{label:'الثانية: أحدث ومطبخها أكبر'},{label:'الأولى: أحدث ومطبخها أكبر'}],a:0,
  hint:'عمر أعجبته شقة، لكن سام قرّر شيئاً آخر. اقرأ آخر سطرين.',
  ok:'[[closer]] = أقرب. إذا انتهت الصفة بـ e نضيف r فقط: [[close → closer]]، [[nice → nicer]].',
  err:'هذا رأي عمر، لا قرار سام. اقرأ سطر سام الأخير.'},

 {t:'build',ctx:'سام يسألك عن رأيك. قل له إن الشقة الأولى أرخص من الثانية.',key:'b',label:'قارن بين الشقتين',who:'d',say:'Which one is better, do you think?',
  words:['Flat','A','is','cheaper','than','Flat','B','more','that'],
  answer:'Flat A is cheaper than Flat B',show:'Flat A is cheaper than Flat B.',
  hint:'الصفة القصيرة تأخذ er ولا تحتاج [[more]]، وبعدها [[than]]. هناك كلمتان زائدتان.',
  ok:'ممتاز! [[cheaper than]] = أرخص من. ولا تجمع بين [[more]] وer: [[more cheaper]] خطأ.'},

 {t:'type',ctx:'عمر يسأل عن شقتك القديمة في بلدك. كانت فيها ثلاث غرف نوم.',key:'w',label:'صِف شقتك القديمة',who:'b',say:'What was your old flat like?',
  good:['there were three bedrooms','there were 3 bedrooms','there were three bedrooms in my old flat','it had three bedrooms','it had 3 bedrooms','my old flat had three bedrooms','my old flat had 3 bedrooms','there were three bedrooms in it','there were three bedrooms in my flat','there were 3 bedrooms in my old flat','there were 3 bedrooms in my flat','my flat had three bedrooms','my flat had 3 bedrooms'],
  answer:'There were three bedrooms.',
  re:['(?:in my old flat )?there were (?:three|3) bedrooms(?: in (?:it|my flat|my old flat))?(?: and .+)?','(?:it|my flat|my old flat|we) had (?:three|3) bedrooms(?: and .+)?','it was (?:big|nice|large|great|small|old) (?:and )?(?:there were|it had) (?:three|3) bedrooms'],
  ok:'[[There was]] للمفرد و[[There were]] للجمع في الماضي: [[There were three bedrooms.]]',
  hints:[
   ['\\bthere was (three|3)\\b','الغرف أكثر من واحدة، فنستعمل [[There were]] لا [[There was]].'],
   ['\\bthere (is|are)\\b','الشقة القديمة في الماضي: [[is → was]]، [[are → were]].'],
   ['\\bit (was|were) (three|3)\\b','للحديث عن وجود شيء نقول [[There were…]] لا [[It was…]].'],
   ['\\b(three|3) bedroom\\b','ثلاث غرف = جمع، فأضف s: [[three bedrooms]].'],
   ['\\b(bedroms?|bed rooms?|badrooms?|bedrums?)\\b','راجع تهجئة [[bedroom]]: كلمة واحدة، وفيها oo.'],
   ['\\b(?:it|my flat|my old flat) (?:has|have)\\b','الشقة القديمة في الماضي: [[had]] لا [[has]].'],
   ['\\bthey were (?:three|3)\\b','للحديث عن وجود شيء نقول [[There were…]] لا [[They were…]].'],
   ['\\b(one|two|four|five|2|4|5) (?:bed ?rooms?)\\b','كم غرفة نوم كانت؟ ارجع إلى القصة.']],
  hint0:'ابدأ بـ [[There were…]] ثم العدد والغرف.'},

 {t:'speak',ctx:'سام وقّع العقد! يتصل بأمه في كندا، وأنت تساعده في الجملة.',q:'اقرأ الجملة بصوت واضح',key:'k',label:'قارن بصوتك',
  model:'The new flat is bigger and cheaper than my old flat.',
  note:'في [[cheaper]] ابدأ بصوت «تش». وفي [[than]] صوت «ذ» كما في [[this]]: «ذان» لا «زان».',
  need:[['\\bbigger\\b','قارن بالحجم: [[bigger]].'],['\\bcheaper\\b','قارن بالسعر: [[cheaper]].'],['\\bthan\\b','لا تنسَ [[than]] بعد المقارنة.']]},

 {t:'chat',ctx:'سام في شقته الجديدة، ويريد أن يعرف عن شقتك.',q:'حدّث سام عن شقتك',sub:'صِف الغرف، وقارن شقتك بشقة سام، واذكر الأثاث، ثم اسأل سام سؤالاً عن شقته.',
  bot:{who:'d',goal:'Describe your flat: the rooms, a comparison with Sam\'s flat, and the furniture. Then ask Sam if his new flat is more expensive than his old one.',
   start:['Welcome to my new flat! Tell me about yours. What rooms are there?','أهلاً بك في شقتي الجديدة! حدّثني عن شقتك. ما الغرف فيها؟'],
   stages:[
    {id:'rooms',label:'صِف الغرف',min:3,accept:'\\b(?:bedrooms?|kitchen|living room|bathrooms?|rooms?|balcony|garden|dining room)\\b',
     bad:[["\\b(?:there is|there's) (?:two|three|four|five|six|2|3|4|5|6|many|some)\\b",'لأكثر من شيء نقول [[There are]]: [[There are two bedrooms.]]'],
      ['\\bthere are (?:a|an|one) (?!lot\\b|few\\b|couple\\b)','لشيء واحد نقول [[There is]]: [[There is a kitchen.]]'],
      ['\\b(?:it|my flat|my house|my home) have\\b','مع [[it]] و[[my flat]] نقول [[has]]: [[It has two bedrooms.]]'],
      ['\\b(?:two|three|four|five|2|3|4|5) (?:bedroom|bathroom|room)\\b','أكثر من غرفة = جمع، فأضف s: [[two bedrooms]].']],
     reply:'Nice! Is your flat bigger or smaller than mine?',reply_ar:'جميل! هل شقتك أكبر أم أصغر من شقتي؟',
     hint:'اذكر الغرف في شقتك: [[There are two bedrooms and a kitchen.]]',
     example:'There are two bedrooms and a small kitchen.'},
    {id:'compare',label:'قارن الشقتين',min:3,accept:'\\b(?:[a-z]+er than|more [a-z]+ than|less [a-z]+ than|bigger|smaller|cheaper|nicer|newer|older|quieter|larger|closer|noisier|better|worse|more expensive|more modern|more comfortable|more beautiful|as [a-z]+ as|the same size)\\b',
     bad:[['\\bmore (?:big|small|cheap|nice|new|old|quiet|large|close|good|bad|bigger|smaller|cheaper|nicer|newer|older|larger|quieter|closer|better|worse)\\b','الصفة القصيرة تأخذ er وحدها بلا [[more]]: [[bigger]]، [[smaller]]، [[cheaper]].'],
      ['\\b(?:[a-z]+er|more [a-z]+) (?:that|from|then|of) (?:yours?|mine|my|sam|sam\'s|his|the|it|this)\\b','بعد المقارنة نستعمل [[than]]: [[bigger than yours]]، وليس [[that]] ولا [[from]].'],
      ['\\b(?:expensiver|beautifuller|comfortabler|moderner)\\b','الصفة الطويلة لا تأخذ er: [[more expensive]]، [[more modern]].'],
      ['\\b(?:gooder|badder)\\b','[[good → better]] و[[bad → worse]] شاذّتان.'],
      ['\\b(?:big|small|cheap|nice|new|old|quiet|large) than\\b','أضف er إلى الصفة: [[bigger than]]، [[smaller than]].']],
     reply:'I see! And what is there in your living room?',reply_ar:'فهمت! وماذا يوجد في غرفة الجلوس عندك؟',
     hint:'قارن شقتك بشقة سام: [[bigger than]]، [[smaller than]]، [[more expensive than]].',
     example:'My flat is smaller than yours.',after:'ممتاز! الصفة القصيرة + er + [[than]].'},
    {id:'furniture',label:'اذكر الأثاث',min:3,accept:'\\b(?:sofa|couch|table|chairs?|tv|television|carpet|rug|lamps?|bookcase|bookshelf|bookshelves|desk|armchairs?|beds?|shelf|shelves|cupboard|wardrobe|fridge|curtains?|mirror|cushions?|plants?|pictures?)\\b',
     bad:[["\\b(?:there is|there's) (?:two|three|four|five|six|2|3|4|5|6|many|some) [a-z]+s\\b",'لأكثر من شيء نقول [[There are]]: [[There are two chairs.]]'],
      ['\\bthere are (?:a|an|one) (?!lot\\b|few\\b|couple\\b)','لشيء واحد نقول [[There is]]: [[There is a sofa.]]'],
      ['\\b(?:there is|i have|we have|it has) (?:sofa|table|tv|television|carpet|rug|lamp|desk|bed|fridge|big|small)\\b','لا تنسَ [[a]] قبل الاسم المفرد: [[There is a sofa.]]']],
     reply:'Lovely! I need a sofa for my new flat too!',reply_ar:'جميل! أنا أيضاً أحتاج أريكة لشقتي الجديدة!',
     hint:'اذكر الأثاث: [[There is a sofa.]] أو [[There are two chairs.]]',
     example:'There is a big sofa and a TV.',after:'أحسنت! والآن دورك: اسأل سام هل شقته الجديدة أغلى من شقته القديمة.'},
    {id:'ask',label:'اسأل سام عن شقته',min:4,accept:'\\b(?:is|was) (?:it|this|that|your|the)\\b.*\\bmore expensive\\b|\\bdoes (?:it|this flat|your new flat|the new flat) cost more\\b|\\bis the rent (?:higher|more expensive)\\b',
     bad:[["\\b(?:it|your flat|your new flat|this flat|the new flat|this one) (?:is|was) more expensive\\b|\\bit's more expensive\\b",'في السؤال يأتي [[Is]] أولاً: [[Is your new flat more expensive…?]]'],
      ['\\b(?:expensiver|more expensiver)\\b','[[expensive]] صفة طويلة: [[more expensive]] بلا er.'],
      ['\\bmore expensive (?:that|from|then|of)\\b','بعد المقارنة [[than]]: [[more expensive than your old flat]].'],
      ['\\b(?:do|does|did) [a-z ]*more expensive\\b','مع الصفة نسأل بـ [[Is]] لا [[Does]]: [[Is it more expensive…?]]']],
     reply:'Yes, a little. But I saw five flats last week, and they were all smaller than this one.',reply_ar:'نعم، قليلاً. لكني رأيت خمس شقق الأسبوع الماضي، وكانت كلها أصغر من هذه.',
     hint:'اسأل سام: هل شقتك الجديدة أغلى من القديمة؟ ابدأ بـ [[Is your new flat…]]',
     example:'Is your new flat more expensive than your old flat?',after:'أحسنت! وصفت شقتك، وقارنت، وسألت سؤال مقارنة كاملاً.'}]}}
 ]},

/* ===================== A2 · EPISODE 3 ===================== */
a2e3:{id:'a2e3',n:3,section:'adult',lvl:'A2',title:'عند الطبيب',
 blurb:'تصاب بالزكام، ونور تأخذك إلى عيادة الجامعة: الأعراض والنصائح وتعليمات الدواء.',
 hero:{left:'e',right:'c',lm:'',rm:'smile',b1:"You should rest.",b2:"And drink water!",label:'نور ولينا تنصحانك في عيادة الجامعة'},
 skills:[['أن تصف ما تشعر به','I have a headache.'],['أن تسمّي الأعراض','a sore throat, a fever, a stomachache'],['أن تنصح وتفهم النصيحة',"You should rest. You shouldn't go out."],['أن تفهم تعليمات الدواء','Take two tablets after meals.']],
 tease:'بعد أن تتحسن، ترى ورقة على باب المقهى الذي يعمل فيه سام: «نبحث عن موظفين!»… هل تتقدّم للوظيفة؟',
 steps:[
 {t:'present',ctx:'قبل أن تبدأ: هكذا نصف ما نشعر به، وهكذا ننصح.',title:'الأعراض والنصيحة',
  ex:[
   {en:'I have a headache and a sore throat.',ar:'عندي صداع والتهاب في الحلق.'},
   {who:'e',en:"You should go home and rest. You shouldn't go to class today.",ar:'ينبغي أن تعود إلى البيت وترتاح، ولا ينبغي أن تذهب إلى المحاضرة اليوم.'},
   {who:'c',en:"It's a cold. You should drink a lot of water and sleep.",ar:'إنه زكام. ينبغي أن تشرب ماءً كثيراً وتنام.'},
   {who:'e',en:'Should we buy some medicine?',ar:'هل نشتري دواءً؟'}],
  rule:'للأعراض: [[I have a]] ثم العَرَض: [[I have a fever.]] وللنصيحة: [[should]] أو [[shouldn\'t]] ثم فعل مجرد: [[You should rest.]]، [[You shouldn\'t go out.]]',
  vs:'في العربية نقول «عندي صداع» و«ينبغي أن ترتاح»، أما في الإنجليزية فلا ننسى [[a]]: [[I have a headache]]، ولا نضع [[to]] بعد [[should]]: [[You should rest]] وليس [[You should to rest]].'},

 {t:'reply',ctx:'صباح الثلاثاء. تعطس كثيراً، ونور تراك في ممر الجامعة.',q:'ماذا تقول لنور؟',who:'e',mood:'',
  en:"You don't look well. What's the matter?",
  opts:['I have a headache and a sore throat.','I am have a headache.','I have headache and sore throat.'],a:0,
  react:{mood:'',en:'Oh no! You should see a doctor.',ar:'يا للأسف! ينبغي أن تذهب إلى الطبيب.'},
  hint:'مع الأعراض نقول [[I have a…]]: لا نجمع [[am]] و[[have]]، ولا ننسى [[a]] قبل [[headache]].',
  ok:'[[I have a headache.]] = عندي صداع. و[[a sore throat]] = التهاب في الحلق.'},

 {t:'guess',ctx:'نور قلقة عليك وتنصحك.',q:'ماذا قالت نور؟',who:'e',mood:'',
  en:"You should go home and rest. You shouldn't go to class today.",
  opts:['ينبغي أن تعود إلى البيت وترتاح، ولا ينبغي أن تذهب إلى المحاضرة اليوم.','ينبغي أن تذهب إلى المحاضرة اليوم، ثم تعود إلى البيت وترتاح بعد الظهر.','عدتُ إلى البيت وارتحت، ولم أذهب إلى المحاضرة اليوم لأنني كنت متعباً.'],a:0,
  hint:'[[should]] نصيحة: «ينبغي». و[[shouldn\'t]] عكسها: «لا ينبغي». وهل تتحدث نور عن الماضي؟',
  ok:'بعد [[should]] يأتي الفعل مجرداً بلا to: [[You should rest.]] وليس [[You should to rest.]]'},

 {t:'match',ctx:'نور تساعدك لتشرح حالتك في العيادة.',q:'طابق كل عبارة بمعناها',key:'m',label:'الأعراض',
  pairs:[['a headache','صداع'],['a sore throat','التهاب في الحلق'],['a stomachache','ألم في المعدة'],['a fever','حمّى']],
  ok:'الألم المستمر = [[ache]]: [[headache]] للرأس، [[stomachache]] للمعدة، [[backache]] للظهر. و[[ch]] فيها تُنطق «ك».'},

 {t:'pick',ctx:'في العيادة، نور تخبر الممرضة بحالتك.',q:'ماذا قالت نور عنك؟',key:'p',label:'حالتك',who:'e',
  en:'My friend has a high temperature.',
  opts:[{art:'a2:thermo',label:'حرارة مرتفعة'},{art:'a2:headache',label:'صداع'},{art:'face:tired',label:'تعب ونعاس'}],a:0,
  hint:'[[temperature]] = درجة الحرارة، و[[high]] = مرتفعة.',
  ok:'مع [[my friend]] نقول [[has]] لا [[have]]: [[He has a fever.]] [[She has a cold.]]',listen:false},

 {t:'dialog',ctx:'المفاجأة: الممرضة هي لينا! هي تدرس التمريض وتتدرّب في العيادة يوم الثلاثاء.',q:'ما نصيحة لينا؟',key:'d',label:'نصيحة لينا',
  lines:[
   {who:'c',en:'Hi Noor! Is your friend sick?',ar:'مرحباً يا نور! هل صديقك مريض؟'},
   {who:'e',en:'Yes. It started last night: a headache, a sore throat and a fever.',ar:'نعم. بدأ الأمر أمس ليلاً: صداع والتهاب في الحلق وحمّى.'},
   {who:'c',en:"It's a cold. You should drink a lot of water and sleep.",ar:'إنه زكام. ينبغي أن تشرب ماءً كثيراً وتنام.'},
   {who:'e',en:'Should we buy some medicine?',ar:'هل نشتري دواءً؟'},
   {who:'c',en:"Yes. Take this medicine after meals. And don't go to the gym this week.",ar:'نعم. خذ هذا الدواء بعد الأكل. ولا تذهب إلى النادي الرياضي هذا الأسبوع.'},
   {who:'e',en:'Thanks, Lina!',ar:'شكراً يا لينا!'}],
  opts:[{label:'اشرب ماءً كثيراً ونم، وخذ الدواء بعد الأكل'},{label:'اذهب إلى النادي الرياضي، وخذ الدواء قبل الأكل'},{label:'اشرب ماءً كثيراً، وخذ الدواء قبل الأكل'}],a:0,
  hint:'ابحث عن نصيحتين وعن وقت الدواء: [[after meals]] أم [[before meals]]؟',
  ok:'[[after meals]] = بعد الأكل، و[[before meals]] = قبله. انتبه لهما دائماً على علبة الدواء!',
  err:'تفصيل واحد غير صحيح. اقرأ ما قالته لينا عن الدواء والنادي.'},

 {t:'write',ctx:'هاتفك يرنّ. رسالة من سام: «أين أنت؟ المحاضرة بدأت!» اكتب له ردّاً قصيراً قبل أن تغادر العيادة.',key:'x',label:'رسالة قصيرة إلى سام',
  task:'اكتب لسام رسالة قصيرة من جملتين إلى ثلاث (15 إلى 35 كلمة): سلّم عليه، واذكر عَرَضين تشكو منهما، وقل ما ينبغي أن تفعله اليوم كما نصحتك لينا.',
  prompt:'Write a short message to Sam (two or three sentences). Say what symptoms you have and what you should do today.',
  min:15,max:35,
  rubric:['Starts with a greeting (Hi Sam, …).','Names two symptoms with "I have a …".','Says what you should or shouldn\'t do today.'],
  model:"Hi Sam,\nI'm sorry, I'm sick today. I have a headache and a fever. Lina says I should stay at home and rest.",
  checks:[
   ['^(?:hi|hello|dear|hey|good morning|sorry)\\b','ابدأ بتحية: [[Hi Sam,]]'],
   ["\\b(?:i have|i've got) (?:a|an) (?:bad |terrible |high |sore )?[a-z]+",'اذكر أعراضك: [[I have a headache and a fever.]]'],
   ["\\b(?:i|we|you) (?:should|shouldn't|should not) (?!to\\b)[a-z]+",'قل ما ينبغي أن تفعله اليوم: [[I should stay at home and rest.]]'],
   ["^(?!.*\\b(?:should to|shouldn't to|should not to|i am have|i'm have|i has|have headache|have fever|have cold|have sore|and fever|and headache|and sore throat)\\b)",'راجع: [[a]] قبل كل عَرَض: [[I have a headache and a fever]]، و[[should]] بلا [[to]] ولا [[am]] مع [[have]].']]},

 {t:'read',ctx:'في الصيدلية تشتري الدواء. اقرأ الورقة التي في العلبة.',key:'r',label:'تعليمات الدواء',
  title:'Cold and Flu Tablets',
  passage:"How to take: Adults should take two tablets every six hours. Don't take more than eight tablets in 24 hours. Take the tablets with water, after meals.\n\nYou shouldn't drive after you take this medicine, because it can make you sleepy. Don't give it to children under twelve.\n\nKeep in a cool, dry place. If you don't feel better after three days, see a doctor.",
  gloss:[['adults','البالغون'],['sleepy','نعسان'],['dry','جاف'],['under','أصغر من']],
  qs:[
   {q:'How many tablets can you take in one day?',opts:['Eight','Two','Six'],a:0,why:'الورقة تقول: [[Don\'t take more than eight tablets in 24 hours.]]'},
   {q:"Why shouldn't you drive?",opts:['The medicine can make you sleepy.','You need to eat a meal before you take it.','It is bad for children under twelve.'],a:0,why:'السبب بعد [[because]]: [[it can make you sleepy]] أي قد يسبب النعاس.'},
   {q:'Your brother is ten and has a cold. Can he take these tablets?',opts:['No, he is too young.','Yes, two tablets after meals.','Yes, but only one tablet a day.'],a:0,why:'الورقة تقول: [[Don\'t give it to children under twelve.]] وأخوك عمره عشر سنوات.'}]},

 {t:'build',ctx:'سارة تتصل بك. هي أيضاً مريضة، وعندها ألم في المعدة. انصحها.',key:'b',label:'انصح سارة',who:'a',say:'I have a stomachache. What should I do?',
  words:['You','should','drink','some','mint','tea','to','drinks'],
  answer:'You should drink some mint tea',alts:['You should drink mint tea','You should drink some tea'],show:'You should drink some mint tea.',
  hint:'بعد [[should]] يأتي الفعل مجرداً مباشرةً: لا [[to]] ولا s. هناك كلمتان زائدتان.',
  ok:'ممتاز! [[You should drink…]] وليس [[You should to drink…]] ولا [[You should drinks…]].'},

 {t:'type',ctx:'سارة تسأل: هل تأكل طعاماً حاراً الليلة؟ انصحها ألّا تفعل.',key:'w',label:'انصح بالنفي',who:'a',say:'Can I eat spicy food tonight?',
  good:["you shouldn't eat spicy food","you should not eat spicy food","you shouldnt eat spicy food","no you shouldn't eat spicy food","no you should not eat spicy food","no you shouldnt eat spicy food","you shouldn't eat spicy food tonight","no you shouldn't","no you should not","no you shouldnt","you shouldn't eat it","no you shouldn't eat it","you shouldn't","you should not","you shouldnt","you should not eat spicy food tonight","you shouldnt eat spicy food tonight","no you shouldn't eat spicy food tonight","no you should not eat spicy food tonight","you should not eat it","no you should not eat it"],
  answer:"You shouldn't eat spicy food.",
  re:["(?:no )?(?:sorry )?you (?:shouldn't|should not) (?:eat|have) (?:spicy food|it|that|anything spicy|spicy things|hot food)(?: tonight| today| now| this evening)?(?: sara)?","(?:no )?i (?:don't|do not) think you should(?: eat (?:spicy food|it|that))?(?: tonight)?"],
  ok:'[[shouldn\'t]] = [[should not]]: نصيحة بألّا تفعل شيئاً.',
  hints:[
   ['\\bshould(n\'t|nt| not)? to\\b','بعد [[should]] و[[shouldn\'t]] لا نضع [[to]]: [[You shouldn\'t eat…]]'],
   ['\\b(don\'t should|not should|should don\'t|dont should)\\b','النفي يلتصق بـ [[should]]: [[shouldn\'t]] = [[should not]].'],
   ['\\byou should eat\\b','هذه نصيحة بالأكل! ألم المعدة يحتاج النفي: [[shouldn\'t]].'],
   ['\\b(eats|eating|ate)\\b','بعد [[shouldn\'t]] يأتي الفعل مجرداً: [[eat]].'],
   ['\\b(spicey|spici|spysy|spysi|spicy foods)\\b','راجع: [[spicy food]]، و[[food]] هنا بلا s.'],
   ["\\byou (can't|cannot|cant|can not)\\b",'المعنى مفهوم وصحيح! لكن المطلوب هنا نصيحة لا منع: استعمل [[You shouldn\'t…]] ثم الفعل.','soft'],
   ["^(?:no )?(?:please )?(?:don't|do not|dont) eat\\b",'جملة صحيحة، لكنها أمر. الألطف مع صديقة مريضة نصيحة: [[You shouldn\'t…]] ثم الفعل.','soft']],
  hint0:'انصح سارة بالنفي: [[You shouldn\'t…]] ثم الفعل.'},

 {t:'speak',ctx:'في الصيدلية، تشرح حالتك للصيدلاني.',q:'استمع إلى الجملة، ثم قلها من ذاكرتك',key:'k',label:'صِف حالتك',hide:true,
  model:'I have a headache and a sore throat.',
  note:'في [[throat]] ابدأ بصوت «ث» واللسان بين الأسنان، ثم «رووت». وفي [[headache]] تُنطق ch «ك»: «هِد-إيك».',
  need:[['\\bi have\\b','ابدأ بـ [[I have]].'],['\\bheadache\\b','اذكر الصداع: [[headache]].'],['\\bsore throat\\b','اذكر التهاب الحلق: [[sore throat]].']]},

 {t:'chat',ctx:'بعد يومين تتحسّن، لكن عمر يتصل وصوته متعب.',q:'اسأل عمر وانصحه',sub:'اسأله عمّا يشكو منه، ثم انصحه بشيء يفعله، وبشيء لا يفعله، ثم احكِ له عن آخر مرة مرضتَ فيها أنت.',
  bot:{who:'b',goal:'Ask Omar what is wrong, give him advice with should and shouldn\'t, then tell him about the last time you were sick.',
   start:["I feel terrible today. I can't go to class.",'أشعر بتعب شديد اليوم. لا أستطيع الذهاب إلى المحاضرة.'],
   stages:[
    {id:'ask',label:'اسأله عن حاله',min:2,accept:"\\b(?:what's the matter|what is the matter|what's wrong|what is wrong|what's the problem|what is the problem|are you (?:ok|okay|all right|alright|ill|sick|unwell)|how do you feel|how are you(?: feeling)?|what happened|do you have a (?:fever|headache|cold|temperature|sore throat)|is everything (?:ok|okay|all right|alright))\\b",
     bad:[['\\bwhat (?:you have|have you|is you|happen|happened with you|is happen)\\b','اسأل هكذا: [[What\'s the matter?]] أو [[What happened?]]'],
      ['\\bhow (?:you feel|are you feel|do you feeling|you are)\\b','السؤال الصحيح: [[How do you feel?]] أو [[How are you feeling?]]'],
      ["\\b(?:what's|what is) (?:a |your )?matter\\b|\\bwhat's your (?:wrong|problem with you)\\b",'نقول [[What\'s the matter?]] مع [[the]].'],
      ['^(?:omar )?you are (?:ok|okay|sick|ill|all right|alright)\\b','في السؤال يأتي [[Are]] أولاً: [[Are you OK?]]']],
     reply:'I have a terrible headache and a fever.',reply_ar:'عندي صداع شديد وحمّى.',
     hint:'اسأل عمر عمّا يشكو منه، كما سألتك نور.',
     example:"What's the matter?"},
    {id:'should',label:'انصحه بشيء يفعله',min:3,accept:'\\byou should (?!not\\b)[a-z]+',
     bad:[['\\bshould to\\b','بعد [[should]] لا نضع [[to]]: [[You should rest.]]'],
      ['\\bshould (?:drinks|takes|sleeps|goes|rests|eats|sees|stays|drinking|taking|sleeping|going|resting|eating|seeing|staying|visiting|calling|having)\\b','بعد [[should]] فعل مجرد بلا s ولا ing: [[You should drink water.]]'],
      ['\\byou should (?:a|an|the|some|water|medicine|tablets?|tea|soup|doctor|bed|home|hospital|banana|food|juice|more|much|many|very)\\b','بعد [[should]] يأتي فعل أولاً: [[You should drink water.]]، [[You should go to bed.]]'],
      ['\\byou (?:must|have to) should\\b|\\bshould must\\b','استعمل [[should]] وحدها: [[You should rest.]]']],
     reply:'Good idea. Anything else?',reply_ar:'فكرة جيدة. شيء آخر؟',
     hint:'انصح عمر: [[You should…]] ثم فعل مجرد.',
     example:'You should take some medicine and sleep.',after:'ممتاز! [[should]] + فعل مجرد.'},
    {id:'shouldnt',label:'انصحه بشيء لا يفعله',min:3,accept:"\\byou (?:shouldn't|should not) (?!to\\b)[a-z]+|\\bdon't (?:go|eat|drink|take|work|study|play|stay|do|drive|run|use|forget|worry|sit|watch|sleep|get|come|smoke|have|leave|walk|talk|open|swim|exercise|be)\\b",
     bad:[["\\bshould(?:n't| not) to\\b",'بعد [[shouldn\'t]] لا نضع [[to]]: [[You shouldn\'t go out.]]'],
      ["\\b(?:don't should|not should|should don't|shouldn't don't|should no)\\b",'النفي يلتصق بـ [[should]]: [[shouldn\'t]] = [[should not]].'],
      ["\\bshould(?:n't| not) (?:going|eating|drinking|working|playing|studying|goes|eats|drinks|works|plays)\\b",'بعد [[shouldn\'t]] فعل مجرد: [[You shouldn\'t go…]]']],
     reply:"You're right. Thanks, I feel better already!",reply_ar:'معك حق. شكراً، أشعر بتحسن من الآن!',
     hint:'انصحه بألّا يفعل شيئاً: [[You shouldn\'t…]]',
     example:"You shouldn't go to class today.",after:'أحسنت! والآن احكِ لعمر عن آخر مرة مرضتَ فيها أنت: ماذا كان عندك، وماذا فعلت؟'},
    {id:'me',label:'احكِ عن آخر مرة مرضتَ فيها',min:4,accept:'\\bi (?:had|took|went|drank|slept|stayed|ate|saw|was|got|felt|rested|called|visited)\\b',
     bad:[['\\bi (?:haved|taked|goed|drinked|sleeped|eated|seed|getted|feeled|stayd)\\b','هذه أفعال شاذة: [[have → had]]، [[take → took]]، [[go → went]]، [[drink → drank]]، [[sleep → slept]].'],
      ["\\b(?:i was|i'm) (?:had|have|took|take|went|go|drank|drink|slept|sleep|stayed|stay)\\b",'الماضي البسيط بلا [[was]] قبل الفعل: [[I had a cold.]]، [[I took medicine.]]'],
      ["\\bdidn't (?:had|took|went|drank|slept|ate|saw)\\b",'بعد [[didn\'t]] فعل مجرد: [[I didn\'t go to work.]]'],
      ['\\b(?:before|from|since) (?:a|one|two|three|\\d+) (?:days?|weeks?|months?|years?)\\b','المدة أولاً ثم [[ago]]: [[two months ago]].']],
     reply:"Poor you! OK, I'll do the same: medicine and sleep.",reply_ar:'مسكين! حسناً، سأفعل مثلك: دواء ونوم.',
     hint:'احكِ بالماضي: [[Last month I had a cold. I took medicine and slept a lot.]]',
     example:'Last month I had a cold. I took medicine and slept a lot.',after:'أحسنت! سألت عن الحال، ونصحت بالإثبات والنفي، وحكيت عن نفسك بالماضي.'}]}}
 ]},

/* ===================== A2 · EPISODE 4 ===================== */
a2e4:{id:'a2e4',n:4,section:'adult',lvl:'A2',title:'وظيفة بدوام جزئي',
 blurb:'المقهى الذي يعمل فيه سام يبحث عن موظف. تتحدث عن مهاراتك وتطلب الاستمارة بأدب.',
 hero:{left:'d',right:'a',lm:'wave',rm:'smile',b1:"We need staff!",b2:"Can I help?",label:'سام يخبر سارة أن المقهى يحتاج موظفين'},
 skills:[['أن تتحدث عن قدراتك',"I can make coffee. I can't drive."],['أن تذكر ما تجيده',"I'm good at talking to people."],['أن تسأل بأدب','Could I have an application form, please?'],['أن تفهم خانات الاستمارة','first name, surname, phone number']],
 tease:'يوم السبت تقول لك سارة: «اطبخ لنا طبقاً من بلدك!»… هل تستطيع أن تشرح وصفة بالإنجليزية؟',
 steps:[
 {t:'present',ctx:'قبل أن تبدأ: هكذا نتحدث عن القدرة والمهارة، وهكذا نطلب بأدب.',title:'can، و good at، والطلب المؤدب',
  ex:[
   {who:'d',en:'We need a new person here. Can you make coffee?',ar:'نحتاج موظفاً جديداً هنا. هل تستطيع أن تصنع القهوة؟'},
   {who:'a',en:"I'm good at maths, but I can't cook at all.",ar:'أنا جيدة في الرياضيات، لكني لا أستطيع الطبخ أبداً.'},
   {who:'d',en:"I'm good at baking. I make all the cakes here!",ar:'أنا ماهر في الخَبز. أصنع كل الكعك هنا!'},
   {who:'b',en:'I see. Could I have an application form, please?',ar:'فهمت. هل يمكنني أن أحصل على استمارة طلب، من فضلك؟'}],
  rule:'بعد [[can]] و[[can\'t]] فعل مجرد: [[I can make coffee.]] وبعد [[good at]] اسم أو فعل بـ ing: [[good at baking]]. وللطلب المؤدب: [[Could I…, please?]]',
  vs:'في العربية نقول «أستطيع أن أصنع»، أما في الإنجليزية فلا شيء بين [[can]] والفعل: [[I can make]] وليس [[I can to make]].'},

 {t:'reply',ctx:'في المقهى القريب من الجامعة، سام يعلّق ورقة على الباب: [[Staff needed!]]',q:'كيف تجيب سام؟',who:'d',mood:'wave',
  en:'We need a new person here. Can you make coffee?',
  opts:['Yes, I can. I make coffee every morning.','Yes, I can to make coffee every morning.','Yes, I can making coffee every morning at home.'],a:0,
  react:{mood:'smile',en:"Great! Let's talk about the job.",ar:'رائع! لنتحدث عن الوظيفة.'},
  hint:'بعد [[can]] يأتي الفعل مجرداً: لا [[to]] ولا ing.',
  ok:'[[can]] + فعل مجرد: [[I can make coffee.]] والجواب القصير: [[Yes, I can.]] أو [[No, I can\'t.]]'},

 {t:'guess',ctx:'سارة تجلس معكما وتتكلم عن نفسها.',q:'ماذا قالت سارة؟',who:'a',mood:'smile',
  en:"I'm good at maths, but I can't cook at all.",
  opts:['أنا جيدة في الرياضيات، لكني لا أستطيع الطبخ أبداً.','أنا لا أحب الرياضيات أبداً، لكني أطبخ جيداً كل يوم.','أستطيع الطبخ قليلاً، وأنا جيدة جداً في الرياضيات.'],a:0,
  hint:'[[good at]] = ماهر في. و[[can\'t]] = لا أستطيع، و[[at all]] تقوّي النفي.',
  ok:'بعد [[good at]] يأتي اسم أو فعل بـ ing: [[I\'m good at maths.]] [[I\'m good at cooking.]]'},

 {t:'listen',ctx:'سام يشرح لك ولسارة تفاصيل الوظيفة، وسارة تسأل بدلاً منك.',key:'l',label:'تفاصيل الوظيفة',
  lines:[
   {who:'d',en:'OK, so the job is in the afternoon, from four to eight.'},
   {who:'d',en:'You work three days a week: Monday, Wednesday and Saturday.'},
   {who:'a',en:'Does the new person need to speak English well?'},
   {who:'d',en:'Yes. A lot of our customers are tourists. And you need to be friendly.'},
   {who:'a',en:'What about the pay?'},
   {who:'d',en:"It's fifteen dollars an hour. And the coffee is free!"}],
  qs:[
   {q:'What time does the job start?',opts:["At four o'clock","At eight o'clock",'In the morning'],a:0,why:'سام قال: [[from four to eight]] أي من الرابعة إلى الثامنة.'},
   {q:'How many hours is each working day?',opts:['Four','Eight','Three'],a:0,why:'سام قال: [[from four to eight]] أي أربع ساعات. أما [[three]] فهو عدد أيام العمل في الأسبوع.'},
   {q:'Why is English important for the job?',opts:['Many customers are tourists.','The menu is in English only.','Sam is from Canada.'],a:0,why:'سام قال: [[A lot of our customers are tourists.]]'}]},

 {t:'pick',ctx:'سام يحدثك عن نفسه في العمل.',q:'ما الذي يجيده سام؟',key:'p',label:'مهارة سام',who:'d',
  en:"I'm good at baking. I make all the cakes here!",
  opts:[{art:'cake',label:'الكعك'},{art:'coffee',label:'القهوة'},{art:'sandwich',label:'الشطائر'}],a:0,
  hint:'[[baking]] = الخَبز في الفرن. وماذا يصنع سام هنا؟ استمع إلى آخر الجملة.',
  ok:'[[I\'m good at]] + فعل بـ ing: [[I\'m good at baking.]] ولا نقول [[I\'m good at bake.]]',listen:false},

 {t:'dialog',ctx:'عمر يريد الوظيفة أيضاً! استمع كيف يسأل سام بأدب.',q:'ماذا طلب عمر في النهاية؟',key:'d',label:'أسئلة مهذبة',
  lines:[
   {who:'b',en:'Excuse me, Sam. Could you tell me about the job, please?',ar:'عفواً يا سام. هل يمكنك أن تخبرني عن الوظيفة، من فضلك؟'},
   {who:'d',en:'Sure. You serve customers, take orders and clean the tables.',ar:'طبعاً. تخدم الزبائن، وتأخذ الطلبات، وتنظّف الطاولات.'},
   {who:'b',en:"Can I work on Fridays? I'm free on Fridays.",ar:'هل يمكنني العمل أيام الجمعة؟ أنا متفرغ أيام الجمعة.'},
   {who:'d',en:"Sorry, we're closed on Fridays.",ar:'آسف، نحن مغلقون أيام الجمعة.'},
   {who:'b',en:'I see. Could I have an application form, please?',ar:'فهمت. هل يمكنني أن أحصل على استمارة طلب، من فضلك؟'},
   {who:'d',en:'Of course. Here you are. Fill it in and bring it back tomorrow.',ar:'طبعاً. تفضّل. املأها وأعِدها غداً.'}],
  opts:[{label:'استمارة طلب العمل'},{label:'أن يعمل أيام الجمعة'},{label:'فنجان قهوة مجاني'}],a:0,
  hint:'عمر سأل ثلاثة أسئلة. اقرأ سؤاله الأخير.',
  ok:'[[Could you…?]] و[[Could I…?]] أكثر أدباً من [[Can]]. و[[fill in]] = يملأ (استمارة).',
  err:'عمر سأل عن هذا، لكن ليس في النهاية. اقرأ سطره الأخير.'},

 {t:'type',ctx:'أنت أيضاً تريد الوظيفة، لكن الاستمارات عند سام خلف المنضدة. اطلب منه واحدة بأدب.',key:'w2',label:'اطلب بأدب',who:'d',say:'And you? Are you interested in the job too?',
  good:['could i have an application form please','could i have an application form','yes could i have an application form please','may i have an application form please','could i have a form please'],
  answer:'Could I have an application form, please?',
  re:['(?:yes |yes please |excuse me |excuse me sam |sam )?(?:could|may|can) i (?:please )?(?:have|get|take) (?:an application form|a form|the form|the application form|one)(?: too)?(?: please)?(?: sam)?','(?:yes |yes please |excuse me |sam )?(?:could|can|would) you (?:please )?give me (?:an application form|a form|the form|one)(?: too)?(?: please)?',"(?:yes |yes please )?(?:i'd|i would) like (?:an application form|a form|one)(?: too)?(?: please)?"],
  ok:'[[Could I have…, please?]] طلب مؤدب يصلح مع أي شخص، في المقهى أو المكتب أو الجامعة.',
  hints:[
   ['\\bcan i\\b','جملة سليمة! لكن في طلب رسمي [[Could I…?]] أكثر أدباً من [[Can I…?]]. جرّبها.','soft'],
   ["\\bi want\\b|^(?:yes )?(?:please )?give me\\b",'مفهوم، لكنه مباشر جداً مع صاحب العمل. اطلب بأدب: [[Could I have…, please?]]','soft'],
   ['\\bi could have\\b','في السؤال تأتي [[Could]] أولاً: [[Could I have…?]]'],
   ['\\b(?:could|can|may) i (?:to have|having|has|to get|to take)\\b','بعد [[Could I]] فعل مجرد: [[have]].'],
   ['\\b(?:have|get|take|me|like) (?:application|form)\\b','لا تنسَ أداة النكرة: [[an application form]].'],
   ['\\ba application\\b','قبل الصوت المتحرك نقول [[an]]: [[an application form]].'],
   ['\\b(?:aplication|applicasion|aplicasion|applecation|appliction)\\b|\\bapplication from\\b|\\ba from\\b','راجع التهجئة: [[application]]، و[[form]] لا [[from]].']],
  hint0:'اطلب بأدب: [[Could I have…, please?]]'},

 {t:'match',ctx:'عمر يعطيك نسخة من الاستمارة. افهم خاناتها قبل أن تملأها.',q:'طابق كل عبارة بمعناها',key:'m',label:'خانات الاستمارة',
  pairs:[['first name','الاسم الأول'],['surname','اسم العائلة'],['phone number','رقم الهاتف'],['available days','الأيام المتاحة']],
  ok:'في الاستمارات: [[first name]] اسمك أنت، و[[surname]] اسم العائلة. و[[available]] = متاح، متفرغ.'},

 {t:'build',ctx:'سام: «هذا مهم! الزبائن من كل مكان.» قل إنك تتكلم العربية والإنجليزية.',key:'b',label:'لغاتك',who:'d',say:'What languages can you speak?',
  words:['I','can','speak','Arabic','and','English','speaks','to'],
  answer:'I can speak Arabic and English',alts:['I can speak English and Arabic'],show:'I can speak Arabic and English.',
  hint:'بعد [[can]] فعل مجرد بلا s ولا [[to]]. هناك كلمتان زائدتان.',
  ok:'ممتاز! [[can]] لا تتغيّر مع أي ضمير: [[I can]]، [[he can]]، [[she can]]، ولا نقول [[he cans]].'},

 {t:'type',ctx:'سام يسأل هل تستطيع القيادة، لأن المقهى يوصل الطلبات أحياناً. أنت لا تستطيع.',key:'w',label:'أجب بالنفي',who:'d',say:'Can you drive? Sometimes we deliver orders.',
  good:["no i can't","no i cannot","no i can not","no i cant","sorry i can't","no sorry i can't","no i can't sorry","no i can't drive","no i cannot drive","no i cant drive","i can't drive","i cannot drive","i cant drive","sorry i can't drive","no i can't drive sorry","no i don't drive","i don't drive","no i do not drive","i do not drive","no i dont drive","i dont drive","no i can not drive","i can not drive","sorry i cannot drive","sorry i cant drive","sorry i cannot","sorry i cant","no sorry i cannot","no sorry i cant","i can't","i cannot","i cant"],
  answer:"No, I can't.",
  re:["(?:no |sorry |i'm sorry |no sorry |no i'm sorry |sorry no )?(?:i can't|i cannot|i can not)(?: drive)?(?: a car| at all| yet)?(?: sorry| i'm sorry)?","(?:no |sorry |no sorry )?i (?:don't|do not) (?:drive|have a (?:driving )?(?:licence|license)|know how to drive)(?: sorry)?"],
  ok:'الجواب القصير: [[Yes, I can.]] / [[No, I can\'t.]] و[[can\'t]] = [[cannot]] (كلمة واحدة).',
  hints:[
   ['\\bnot can\\b','النفي يلتصق بـ [[can]]: [[I can\'t]] أو [[I cannot]]، ولا نقول [[I\'m not can]].'],
   ['\\b(can\'t|cannot|cant|can) to\\b','بعد [[can\'t]] يأتي الفعل مجرداً بلا [[to]].'],
   ['\\b(can\'t|cannot|cant) (drives|driving)\\b','بعد [[can\'t]] فعل مجرد: [[drive]].'],
   ['^yes\\b','أنت لا تستطيع القيادة، فالجواب بالنفي.'],
   ['^no i can( drive)?$','جوابك يعني «لا، أستطيع»! أضف النفي إلى [[can]]: [[can\'t]].'],
   ['^no$','صحيح! لكن أكمل الجواب القصير: [[No, I…]]']],
  hint0:'أجب بالنفي القصير: [[No, I…]]'},

 {t:'speak',ctx:'تملأ الاستمارة، وسام يطلب منك جملة عن نفسك.',q:'استمع إلى الجملة، ثم قلها من ذاكرتك',key:'k',label:'قدّم مهاراتك',hide:true,
  model:"I'm good at talking to people, and I can work on Saturdays.",
  note:'في الجملة المثبتة تُنطق [[can]] خفيفة سريعة: «كَن وُرك». أما [[can\'t]] في النفي فأقوى وأوضح، فلا تخلط بينهما.',
  need:[['\\bgood at\\b','قل ما تجيده: [[I\'m good at…]]'],['\\btalking\\b','بعد [[good at]] فعل بـ ing: [[talking]].'],['\\bi can work\\b','قل إنك تستطيع العمل: [[I can work]].']]},

 {t:'chat',ctx:'سام يقدّمك إلى مقابلة قصيرة: «لا تقلق، أسئلة سهلة!»',q:'مقابلة في المقهى',sub:'قل ما تستطيع فعله، وما تجيده، والأيام التي تستطيع العمل فيها، ثم اسأل سام سؤالاً عن الوظيفة.',
  bot:{who:'d',goal:'Tell Sam what you can do, what you are good at, and which days you can work. Then ask Sam one question about the job.',
   start:['So, tell me about yourself. What can you do?','إذن، حدّثني عن نفسك. ماذا تستطيع أن تفعل؟'],
   stages:[
    {id:'can',label:'قل ما تستطيع فعله',min:3,accept:'\\bi can (?!not\\b)[a-z]+',
     bad:[['\\bi can to\\b','بعد [[can]] لا نضع [[to]]: [[I can make coffee.]]'],
      ['\\bi can (?:cooking|making|speaking|working|driving|serving|cleaning|talking|baking|helping|using|writing|reading|playing|swimming|doing|taking|selling|typing|running|teaching|learning|washing|carrying)\\b','بعد [[can]] فعل مجرد بلا ing: [[I can cook.]]'],
      ['\\bi can (?:cooks|makes|speaks|works|drives|serves|cleans|talks|bakes|helps)\\b','بعد [[can]] فعل مجرد بلا s: [[I can speak English.]]'],
      ["\\b(?:i'm|i am) can\\b",'لا نضع [[am]] قبل [[can]]: [[I can…]]'],
      ['\\bi can (?:a|the|coffee|english|arabic|good|very|well|food|cakes)\\b','بعد [[can]] يأتي فعل: [[I can make coffee.]]، [[I can speak English.]]']],
     reply:'Great! And what are you good at?',reply_ar:'رائع! وما الذي تجيده؟',
     hint:'اذكر شيئاً تستطيعه: [[I can make coffee.]] [[I can speak English.]]',
     example:'I can make coffee and serve customers.'},
    {id:'good',label:'قل ما تجيده',min:4,accept:'\\b(?:good|great|excellent|brilliant) at [a-z]+|\\bgood with [a-z]+',
     bad:[['\\bgood in (?:maths?|english|arabic|sports?|computers?|languages?|science|cook|cooking|talk|talking|speak|speaking|mak|making|bak|baking)\\b','نقول [[good at]] لا [[good in]]: [[I\'m good at maths.]]'],
      ['\\b(?:good|great) at (?:to )?(?:cook|speak|talk|make|bake|help|serve|clean|drive|write|read|play|swim|teach|learn|sell|use|do|sing|draw|listen|run|organise|organize|solve|fix)\\b','بعد [[good at]] فعل بـ ing: [[good at cooking]]، [[good at talking to people]].'],
      ['^(?:i|me) (?:good|great) at\\b|^(?:good|great) at\\b','لا تحذف الفعل: [[I\'m good at…]]'],
      ['\\bi (?:can|have) good at\\b','نقول [[I\'m good at…]] بفعل [[am]].']],
     reply:'Perfect! Which days can you work?',reply_ar:'ممتاز! أي أيام تستطيع العمل فيها؟',
     hint:'قل ما تجيده: [[I\'m good at…]] ثم اسم أو فعل بـ ing.',
     example:"I'm good at talking to people.",after:'[[good at]] + ing: اختيار ممتاز للمقابلات.'},
    {id:'days',label:'اذكر أيامك المتاحة',min:2,accept:'\\b(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday|mondays|tuesdays|wednesdays|thursdays|fridays|saturdays|sundays|weekends?|weekdays?|every day|any day|all week|the whole week|any ?time|afternoons?|evenings?|mornings?|(?:two|three|four|five|six) days)\\b',
     bad:[["^(?!.*\\b(?:except|not|but|closed|can't|cannot|don't)\\b).*\\bfridays?\\b",'تذكّر ما قاله سام لعمر: المقهى مغلق أيام الجمعة. اختر أياماً أخرى.'],
      ['\\b(?:in|at) (?:monday|tuesday|wednesday|thursday|saturday|sunday)s?\\b','مع الأيام نستعمل [[on]]: [[on Mondays]].'],
      ['\\bi can (?:to work|working|works)\\b','بعد [[can]] فعل مجرد: [[I can work on…]]']],
     reply:'Excellent! You can start next week. Welcome to the team!',reply_ar:'ممتاز! تستطيع أن تبدأ الأسبوع القادم. أهلاً بك في الفريق!',
     hint:'اذكر الأيام: [[I can work on Mondays and Saturdays.]]',
     example:'I can work on Mondays and Saturdays.',after:'ممتاز! وقبل أن تغادر، اسأل سام سؤالاً واحداً عن الوظيفة: الراتب، أو وقت البدء، أو الأيام.'},
    {id:'ask',label:'اسأل سام عن الوظيفة',min:3,accept:'^(?:and |so |ok |okay |yes |great |thanks |thank you |sam |one question |excuse me )*(?:how much|how many|how long|what|when|where|who|which|do|does|is|are|can|could|will|should)\\b.+',
     bad:[['\\b(?:what time|what|when|where|how much|how many (?:hours|days)) (?:i|you|we|the job|the pay|the work|the cafe) (?!is\\b|are\\b|can\\b|do\\b|does\\b|will\\b|should\\b)[a-z]+','في السؤال نحتاج [[do]] أو [[does]] قبل الفاعل: [[When do I start?]]، [[What time does the job start?]]'],
      ['\\bhow much (?:the|a|my) [a-z]+$|\\bhow much (?:pay|money|salary)$','لا تحذف الفعل: [[How much is the pay?]]'],
      ['\\bdoes (?:the job|it|the work|the cafe) (?:starts|finishes|pays|begins|opens|closes)\\b','بعد [[does]] فعل مجرد بلا s: [[What time does the job start?]]'],
      ['\\bdo (?:the job|it|the work|the pay|the cafe)\\b','مع [[the job]] و[[it]] نقول [[does]] لا [[do]].'],
      ['\\bdo i (?:needs|has|works|starts)\\b|\\bcan i (?:to|starting|working)\\b','بعد [[Do I]] و[[Can I]] فعل مجرد: [[Do I need…?]]، [[Can I start…?]]']],
     react:[['\\b(?:how many days|which days?|what days?)\\b','You work three days a week: Monday, Wednesday and Saturday.','تعمل ثلاثة أيام في الأسبوع: الاثنين والأربعاء والسبت.'],
      ['\\b(?:pay|paid|money|salary|how much)\\b',"It's fifteen dollars an hour. And the coffee is free!",'خمسة عشر دولاراً في الساعة. والقهوة مجانية!'],
      ['\\b(?:start|starts|finish|finishes|what time|when|hours|how long)\\b','OK, so the job is in the afternoon, from four to eight.','الوظيفة بعد الظهر، من الرابعة إلى الثامنة.'],
      ['\\b(?:english|language|languages|tourists)\\b','Yes. A lot of our customers are tourists. And you need to be friendly.','نعم. كثير من زبائننا سياح. وعليك أن تكون ودوداً.']],
     reply:"Good question! We can talk about that on your first day.",reply_ar:'سؤال جيد! نتحدث عن ذلك في يومك الأول.',
     hint:'اسأل عن الراتب أو الوقت: [[How much is the pay?]] أو [[What time does the job start?]]',
     example:'What time does the job start?',after:'أحسنت! أجبت عن أسئلة المقابلة، وسألت سؤالك أيضاً. مبروك الوظيفة!'}]}}
 ]},

/* ===================== A2 · EPISODE 5 ===================== */
a2e5:{id:'a2e5',n:5,section:'adult',lvl:'A2',title:'عشاء مع الأصدقاء',
 blurb:'تطبخ لأصدقائك الكبسة: المقادير، وما يُعدّ وما لا يُعدّ، وخطوات الوصفة.',
 hero:{left:'a',right:'b',lm:'smile',rm:'',b1:"How much rice?",b2:"Two cups, I think.",label:'سارة وعمر في المطبخ يحضّران العشاء'},
 skills:[['أن تفرّق بين ما يُعدّ وما لا يُعدّ','an onion, some rice'],['أن تستعمل some و any',"We need some onions. There isn't any salt."],['أن تسأل عن الكمية','How much rice? How many tomatoes?'],['أن تعطي خطوات وصفة','Cut the onions. Add a little salt.']],
 tease:'سارة تهمس لك: «الخميس القادم عيد ميلاد لينا… لنحضّر لها حفلة مفاجئة!»',
 steps:[
 {t:'reply',ctx:'يوم السبت. أصدقاؤك سيأتون إلى العشاء، وأنت تطبخ الكبسة. سارة جاءت مبكراً لتساعدك.',q:'كيف تجيب سارة؟',who:'a',mood:'smile',
  en:'Mmm, it smells good already! What do we need?',
  opts:['We need some rice and some onions.','We need a rice and an onions.','We need some rices and some onion.'],a:0,
  react:{mood:'smile',en:'OK! I can cut the onions.',ar:'حسناً! أستطيع أن أقطّع البصل.'},
  hint:'[[rice]] لا يُعدّ، فلا نقول [[a rice]] ولا [[rices]]. أما [[onion]] فيُعدّ: [[an onion]]، [[two onions]].',
  ok:'[[some]] تأتي مع ما لا يُعدّ: [[some rice]]، ومع الجمع: [[some onions]].'},

 {t:'guess',ctx:'سارة تفتح الخزانة وتبحث.',q:'ماذا قالت سارة؟',who:'a',mood:'',
  en:"There isn't any salt, but there's a little oil.",
  opts:['لا يوجد أي ملح، لكن يوجد قليل من الزيت.','يوجد ملح كثير، لكن لا يوجد زيت.','لا يوجد زيت، لكن يوجد قليل من الملح.'],a:0,
  hint:'[[any]] تأتي مع النفي: [[There isn\'t any…]]. و[[a little]] = قليل، لما لا يُعدّ.',
  ok:'[[some]] في الإثبات، و[[any]] في النفي والسؤال: [[Is there any salt?]] [[There isn\'t any salt.]]'},

 {t:'match',ctx:'سارة تكتب قائمة المقادير على ورقة.',q:'طابق كل عبارة بمعناها',key:'m',label:'المقادير',
  pairs:[['rice','أرز'],['salt','ملح'],['an onion','بصلة'],['a tomato','حبة طماطم']],
  ok:'الأرز والملح لا يُعدّان، فلا نضع قبلهما [[a]]. أما البصلة والطماطم فتُعدّان: [[an onion]]، [[three tomatoes]].'},

 {t:'pick',ctx:'عمر يصل ومعه أكياس من السوق، لكنه يبدو محرجاً.',q:'ماذا نسي عمر؟',key:'p',label:'ما نسيه عمر',who:'b',
  en:'I bought some chicken and a few onions, but I forgot the rice!',
  opts:[{art:'a2:rice',label:'الأرز'},{art:'a2:onion',label:'البصل'},{art:'water',label:'الماء'}],a:0,
  hint:'[[forgot]] = نسيتُ، ماضي [[forget]]. استمع إلى ما بعد [[forgot the…]].',
  ok:'[[a few]] مع ما يُعدّ: [[a few onions]]. و[[a little]] مع ما لا يُعدّ: [[a little oil]].',listen:false},

 {t:'dialog',ctx:'عمر يعود من الدكان بالأرز. الآن يحسبان الكميات.',q:'ماذا يحتاجون؟',key:'d',label:'كم نحتاج؟',
  lines:[
   {who:'a',en:'How many people are coming tonight?',ar:'كم شخصاً سيأتي الليلة؟'},
   {who:'b',en:'Six, with us.',ar:'ستة، معنا.'},
   {who:'a',en:'OK. And how much rice do we need?',ar:'حسناً. وكم من الأرز نحتاج؟'},
   {who:'b',en:'Three cups, I think. How many tomatoes?',ar:'ثلاثة أكواب على ما أظن. وكم حبة طماطم؟'},
   {who:'a',en:'Four or five. Is there any yogurt?',ar:'أربع أو خمس. هل يوجد لبن؟'},
   {who:'b',en:"Yes, there's some in the fridge.",ar:'نعم، يوجد بعضه في الثلاجة.'}],
  opts:[{art:'a2:rice',label:'ثلاثة أكواب أرز، وأربع أو خمس حبات طماطم، واللبن موجود'},{label:'ستة أكواب أرز، وثلاث حبات طماطم'},{label:'ثلاثة أكواب أرز، ولا يوجد لبن'}],a:0,
  hint:'ابحث عن جواب [[How much rice]] وجواب [[How many tomatoes]]، ثم عن اللبن.',
  ok:'[[How much]] لما لا يُعدّ: [[How much rice?]] و[[How many]] لما يُعدّ: [[How many tomatoes?]]',
  err:'تفصيل واحد غير صحيح. اقرأ جوابي سارة وعمر عن الأرز والطماطم واللبن.'},

 {t:'read',ctx:'سارة تقرأ الوصفة التي كتبتها أمك لك قبل السفر.',key:'r',label:'الوصفة',
  title:'Easy Kabsa (for 6 people)',
  passage:"You need: 3 cups of rice, 1 chicken, 2 onions, 4 tomatoes, a little oil, some salt and kabsa spices.\n\nFirst, cut the onions and cook them in a little oil. Then add the chicken and the spices, and cook for ten minutes. Next, add the tomatoes and six cups of water. Cook for one hour. After that, add the rice and cook for twenty-five minutes. Don't open the pot! Serve it hot with yogurt.",
  gloss:[['spices','بهارات'],['pot','قِدر'],['serve','قدِّم']],
  qs:[
   {q:'What do you do first?',opts:['Cut the onions.','Add the rice.','Cook the chicken for one hour.'],a:0,why:'الوصفة تبدأ بـ [[First, cut the onions…]]'},
   {q:'How long do you cook the rice?',opts:['Twenty-five minutes','Ten minutes','One hour','Thirty-five minutes'],a:0,why:'الوصفة تقول: [[add the rice and cook for twenty-five minutes]].'},
   {q:'How many cups of water do you need?',opts:['Six','Three','Four'],a:0,why:'الوصفة تقول: [[add the tomatoes and six cups of water]]. أما [[3 cups]] فهي للأرز.'}]},

 {t:'build',ctx:'لينا تصل وتسأل كيف تساعد. قل لها أن تضيف قليلاً من الملح.',key:'b',label:'أعطِ تعليمات',who:'c',say:'How can I help?',
  words:['Add','a','little','salt','please','few','salts'],
  answer:'Add a little salt please',show:'Add a little salt, please.',
  hint:'التعليمات تبدأ بالفعل مباشرةً. و[[salt]] لا يُعدّ ولا يُجمع: هل نختار [[a little]] أم [[a few]]؟',
  ok:'ممتاز! الأمر يبدأ بالفعل: [[Add…]]، [[Cut…]]، [[Cook…]]. و[[a little salt]] لأن الملح لا يُعدّ.'},

 {t:'type',ctx:'سام يتصل ويعرض أن يُحضر تفاحاً للتحلية. اسأله كم تفاحة.',key:'w',label:'اسأل عن العدد',who:'d',say:'I can bring some apples for dessert.',
  good:['how many apples','how many apples can you bring','how many apples will you bring','how many apples are you bringing','how many apples do you have','how many apples sam','how many'],
  answer:'How many apples?',
  ok:'[[How many]] + جمع: [[How many apples?]] و[[How much]] + ما لا يُعدّ: [[How much milk?]]',
  hints:[
   ['\\bhow much apples?\\b','التفاح يُعدّ، فنسأل بـ [[How many]] لا [[How much]].'],
   ['\\bhow many apple\\b','بعد [[How many]] يأتي الاسم بالجمع: [[apples]].'],
   ['\\b(meny|mani|maney|manny|mane)\\b','راجع تهجئة [[many]]: m-a-n-y.'],
   ['\\b(aples|appels|apels|appls)\\b','راجع تهجئة [[apples]]: pp ثم les.'],
   ['\\bhow much\\b','[[How much]] لما لا يُعدّ، مثل الأرز والماء. هل التفاح يُعدّ؟']],
  hint0:'اسأل سام عن العدد: ابدأ بـ [[How…]]'},

 {t:'speak',ctx:'لينا تريد أن تتعلّم الوصفة. اشرح لها أول خطوة.',q:'اقرأ الجملة بصوت واضح',key:'k',label:'اشرح خطوة',
  model:'First, cut the onions, then add a little oil.',
  note:'في [[onions]] يُنطق الحرف الأول o مثل «أَ»: «أَنيَنز». و[[oil]]: «أويل».',
  need:[['\\bcut\\b','ابدأ بالفعل: [[cut]].'],['\\bonions\\b','اذكر البصل بالجمع: [[onions]].'],['\\ba little oil\\b','قل [[a little oil]].']]},

 {t:'chat',ctx:'الجميع حول الطاولة. لينا تتذوق الكبسة وتبتسم.',q:'حدّث لينا عن طبقك',sub:'اذكر المقادير، واشرح خطوة، ثم أجبها بـ some أو any.',
  bot:{who:'c',goal:'Tell Lina the ingredients, explain one step, then answer her question with some or any.',
   start:['This is amazing! What do you need to make it?','هذا رائع! ماذا تحتاج لتحضيره؟'],
   stages:[
    {id:'need',label:'اذكر المقادير',accept:'\\b(rice|chicken|meat|onions?|tomato|tomatoes|oil|salt|spices|flour|eggs?|lentils|beans|milk|sugar|yogurt|potatoes|potato|vegetables|water)\\b',
     reply:'Mmm! And what do you do first?',reply_ar:'لذيذ! وماذا تفعل أولاً؟',
     hint:'اذكر المقادير مع [[some]] و[[a few]]: [[You need some rice and a few onions.]]',
     example:'You need some rice, some chicken and a few onions.'},
    {id:'step',label:'اشرح خطوة',accept:'\\b(cut|cook|add|put|mix|boil|fry|wash|serve|first)\\b',
     reply:'That sounds easy! Can I have some more? Is there any rice left?',reply_ar:'تبدو سهلة! هل يمكنني أن آخذ المزيد؟ هل بقي أرز؟',
     hint:'اشرح خطوة، وابدأ بالفعل: [[First, cut the onions.]]',
     example:'First, cut the onions and cook them in a little oil.',after:'ممتاز! التعليمات تبدأ بالفعل.'},
    {id:'some',label:'أجبها بـ some أو any',accept:"\\b(there's some|there is some|there isn't any|there is not any|isn't any|there's no|yes there is|no there isn't|have some|here you are|of course|sure)\\b",
     reply:'Thank you! This is a wonderful dinner!',reply_ar:'شكراً لك! هذا عشاء رائع!',
     hint:'أجب لينا: [[Yes, there\'s some rice.]] أو [[Sorry, there isn\'t any.]]',
     example:'Yes, there is some rice in the pot.',after:'أحسنت! استعملت [[some]] و[[any]] والأمر في محادثة حقيقية.'}]}}
 ]},

/* ===================== A2 · EPISODE 6 ===================== */
a2e6:{id:'a2e6',n:6,section:'adult',lvl:'A2',title:'عيد ميلاد لينا',
 blurb:'تخططون لحفلة مفاجئة للينا: من سيفعل ماذا، وكيف تدعو وتقبل وتعتذر بأدب.',
 hero:{left:'a',right:'d',lm:'smile',rm:'smile',b1:"Party for Lina?",b2:"Yes! A surprise!",label:'سارة وسام يخططان لحفلة مفاجئة للينا'},
 skills:[['أن تتحدث عن خططك',"I'm going to buy a cake."],['أن تدعو شخصاً بأدب','Would you like to come?'],['أن تقبل الدعوة',"I'd love to!"],['أن تعتذر بأدب وتذكر السبب',"I'm sorry, I can't. I have an exam."]],
 tease:'بعد الحفلة يبحث عمر في جيوبه ويقول: «أين هاتفي؟!»… هل تساعده في العثور عليه؟',
 steps:[
 {t:'reply',ctx:'سارة تكلّمك بصوت منخفض حتى لا تسمع لينا.',q:'كيف تجيب سارة؟',who:'a',mood:'smile',
  en:"Lina's birthday is on Thursday. Would you like to help with a surprise party?",
  opts:["I'd love to! What are we going to do?",'Yes, I like to help you with the party.','Yes, I would like help with the party.'],a:0,
  react:{mood:'smile',en:"Great! Let's make a plan.",ar:'رائع! لنضع خطة.'},
  hint:'للقبول المتحمّس نقول [[I\'d love to!]]. أما [[I like to help]] فتعني «أحب المساعدة عادةً»، وليست جواباً لدعوة.',
  ok:'[[Would you like to…?]] دعوة مهذبة. والجواب: [[I\'d love to!]] أو [[Yes, I\'d like to.]]'},

 {t:'guess',ctx:'سارة تشرح الخطة.',q:'ماذا قالت سارة؟',who:'a',mood:'',
  en:"I'm going to book a table at the café, and Sam is going to bake the cake.",
  opts:['سأحجز طاولة في المقهى، وسام سيخبز الكعكة.','حجزتُ طاولة في المقهى، وسام خبز الكعكة.','أحب أن أحجز طاولة، وسام يحب الكعك.'],a:0,
  hint:'[[going to]] + فعل للحديث عن خطة في المستقبل، لا عن الماضي.',
  ok:'[[am/is/are + going to + فعل مجرد]]: [[I\'m going to book…]]، [[Sam is going to bake…]]. لا تحذف [[am]] أو [[is]]!'},

 {t:'match',ctx:'سارة تكتب قائمة بما تحتاجه الحفلة.',q:'طابق كل عبارة بمعناها',key:'m',label:'كلمات الحفلة',
  pairs:[['a present','هدية'],['balloons','بالونات'],['an invitation','دعوة'],['a surprise','مفاجأة']],
  ok:'[[present]] و[[gift]] بمعنى واحد: هدية. و[[surprise party]] = حفلة مفاجئة.'},

 {t:'pick',ctx:'سام يقول ما سيشتريه للحفلة.',q:'ماذا سيشتري سام؟',key:'p',label:'مشتريات سام',who:'d',
  en:"I'm going to buy some balloons. Lina loves them!",
  opts:[{art:'a2:balloons',label:'بالونات'},{art:'a2:gift',label:'هدية'},{art:'cake',label:'كعكة'}],a:0,
  hint:'استمع إلى ما بعد [[buy some…]]. ولاحظ أن الكلمة بالجمع.',
  ok:'[[I\'m going to buy…]] = سأشتري: خطة قررتها من قبل.',listen:false},

 {t:'listen',ctx:'سارة أرسلت الدعوات، والردود تصل رسائل صوتية. استمع معها.',key:'l',label:'ردود الأصدقاء',
  lines:[
   {who:'b',en:"Hi Sara, it's Omar. Thanks for the invitation!"},
   {who:'b',en:"I'd love to come, but I'm working until seven on Thursday."},
   {who:'b',en:"So I'm going to come after work, at about seven thirty."},
   {who:'e',en:"Hi Sara, it's Noor. I'm really sorry, but I can't come on Thursday."},
   {who:'e',en:"My sister is going to visit me that day. But I'm going to send Lina a present!"}],
  qs:[
   {q:'What time is Omar going to arrive?',opts:['At about seven thirty',"At seven o'clock","He isn't going to come."],a:0,why:'عمر قال: [[I\'m going to come after work, at about seven thirty.]]'},
   {q:"Why can't Noor come?",opts:['Her sister is going to visit her.','She is working until seven on Thursday.','She is sick and has to stay at home.'],a:0,why:'نور قالت: [[My sister is going to visit me that day.]]'},
   {q:'What is Noor going to do?',opts:['Send Lina a present','Bake a cake','Book a table'],a:0,why:'نور قالت: [[I\'m going to send Lina a present!]] وهذه طريقة لطيفة للاعتذار.'}]},

 {t:'dialog',ctx:'سارة تتصل بسام لتتأكد أن كل شيء جاهز.',q:'لماذا لن يذهب سام إلى المحل؟',key:'d',label:'اعتذار سام',
  lines:[
   {who:'a',en:'Sam, is everything ready for Thursday?',ar:'سام، هل كل شيء جاهز ليوم الخميس؟'},
   {who:'d',en:"Almost. I'm going to bake the cake on Wednesday night.",ar:'تقريباً. سأخبز الكعكة ليلة الأربعاء.'},
   {who:'a',en:'Great. Would you like to come to the shop with me tomorrow? We need candles.',ar:'رائع. هل تحب أن تأتي معي إلى المحل غداً؟ نحتاج شموعاً.'},
   {who:'d',en:"I'm sorry, I can't. I have an exam tomorrow. Maybe Omar can go?",ar:'آسف، لا أستطيع. عندي امتحان غداً. ربما يستطيع عمر الذهاب؟'},
   {who:'a',en:"Good idea. I'm going to call him now.",ar:'فكرة جيدة. سأتصل به الآن.'}],
  opts:[{label:'عنده امتحان غداً'},{label:'سيخبز الكعكة غداً'},{label:'لا يحب التسوق'}],a:0,
  hint:'سام اعتذر بأدب وذكر السبب. ابحث عن السطر الذي فيه [[I\'m sorry]].',
  ok:'الاعتذار المهذب = أسف + سبب: [[I\'m sorry, I can\'t. I have an exam.]] ويمكنك أن تقترح بديلاً: [[Maybe Omar can go?]]',
  err:'سام سيخبز الكعكة، لكن ليلة الأربعاء. اقرأ سطره الثاني والرابع.'},

 {t:'build',ctx:'دورك: لينا لا تعرف شيئاً! ادعُها إلى المقهى يوم الخميس دون أن تكشف السر.',key:'b',label:'ادعُ لينا',who:'c',say:'What are you doing on Thursday?',
  words:['Would','you','like','to','come','to','the','café','with','me','Do','coming'],
  answer:'Would you like to come to the café with me',show:'Would you like to come to the café with me?',
  hint:'الدعوة المهذبة تبدأ بـ [[Would you like…]] ثم [[to]] + فعل مجرد. هناك كلمتان زائدتان.',
  ok:'ممتاز! [[Would you like to come…?]] أكثر أدباً من [[Do you want to come?]]. ولا نقول [[Would you like coming?]]'},

 {t:'type',ctx:'لينا تسأل عن خطتك ليوم الخميس قبل المساء. لا تكشف السر! قل إنك ستدرس في المكتبة.',key:'w',label:'قل خطتك',who:'c',say:'What are you going to do on Thursday afternoon?',
  good:["i'm going to study in the library","i am going to study in the library","i'm going to study at the library","i am going to study at the library","i'm going to study in the library on thursday","i'm going to study in the library after class","i'm going to go to the library","i am going to go to the library","i'm going to study","i am going to study"],
  answer:"I'm going to study in the library.",
  ok:'[[I\'m going to]] + فعل مجرد = سـ… (خطة). مثلاً: [[I\'m going to study.]]',
  hints:[
   ['^i going\\b|\\bi going to\\b','لا تحذف [[am]]: [[I\'m going to…]] أو [[I am going to…]].'],
   ['\\bgoing to (studying|studies|studied)\\b','بعد [[going to]] فعل مجرد: [[study]].'],
   ['\\bgoing (study|studying)\\b','لا تنسَ [[to]]: [[going to study]].'],
   ['\\b(i will|i\'ll)\\b','جملتك مفهومة! لكن للخطة المقررة جرّب الصيغة التي تعلمتها: [[I\'m going to…]]'],
   ['\\b(libary|librery|liberary|labrary|librari)\\b','راجع تهجئة [[library]]: l-i-b-r-a-r-y.'],
   ['^i study\\b','هذه عادة يومية. للخطة قل: [[I\'m going to study…]]']],
  hint0:'قل خطتك: [[I\'m going to…]] ثم الفعل والمكان.'},

 {t:'speak',ctx:'زميل في الصف يدعوك إلى مباراة يوم الخميس، لكنك ستكون في حفلة لينا. اعتذر بأدب.',q:'اقرأ الجملة بصوت واضح',key:'k',label:'اعتذر بأدب',
  model:"I'm sorry, I can't. I'm going to a birthday party.",
  note:'يقول الناس [[going to]] بسرعة «غونا»، لكن قلها الآن كاملة وواضحة. وفي [[birthday]] صوت «ث» خفيف ثم «دي».',
  need:[['\\bsorry\\b','ابدأ بالاعتذار: [[I\'m sorry]].'],["\\b(can't|cannot|can not)\\b",'قل إنك لا تستطيع: [[I can\'t]].'],['\\bgoing to\\b','اذكر خطتك بـ [[going to]].']]},

 {t:'rush',ctx:'قبل النوم، تراجع مع سام عبارات الأسابيع الماضية. سام يقرأ، وأنت تردّ بسرعة.',label:'جولة السرعة',sec:7,
  items:[
   {who:'a',en:'Would you like to help with the party?',opts:["I'd love to!",'I have a headache.'],a:0},
   {who:'d',en:'What are you going to do on Saturday?',opts:["I'm going to visit my family.",'Yes, I did. It was great.'],a:0},
   {who:'e',en:'Did you enjoy the trip?',opts:['Yes, I did. It was great!',"I'm going to buy a cake."],a:0},
   {who:'b',en:'How much rice do we need?',opts:['Just a little.',"At two o'clock."],a:0},
   {who:'c',en:'I have a sore throat.',opts:['Oh no! You should rest.',"Great! Let's go!"],a:0},
   {who:'a',en:'Is your new flat big?',opts:["Yes, it's bigger than my old flat.","Yes, I'd love to."],a:0},
   {who:'d',en:'Would you like to come to the cinema tonight?',opts:["I'm sorry, I can't. I have an exam.","It's next to the bank."],a:0}],
  ok:'كل هذه العبارات من حلقات سابقة. الطلاقة أن تخرج منك بلا تفكير طويل.'},

 {t:'chat',ctx:'مساء الأربعاء، بعد أن دعوت لينا، تصلك رسالة من نور. أختها تزورها هذا الأسبوع.',q:'اعتذر بأدب واقترح وقتاً آخر',sub:'اعتذر عن الدعوة، واذكر سببك أنت، ثم اقترح يوماً آخر.',
  bot:{who:'e',goal:'Decline Noor\'s invitation politely, give your own reason, and suggest another day.',
   start:["Hi! My sister and I are going to visit the museum on Saturday morning. Would you like to come with us?",'مرحباً! أنا وأختي سنزور المتحف صباح السبت. هل تحب أن تأتي معنا؟'],
   stages:[
    {id:'decline',label:'اعتذر بأدب',accept:"\\b(sorry|can't|cannot|can not|i'm afraid|unfortunately)\\b",
     reply:'Oh, no problem! Are you busy?',reply_ar:'لا مشكلة! هل أنت مشغول؟',
     hint:'ابدأ باعتذار مهذب: [[I\'m sorry, I can\'t.]]',
     example:"Thank you, but I'm sorry, I can't."},
    {id:'reason',label:'اذكر سببك',accept:"\\b(going to|have an?|have to|i've got|i have got|working|studying|visiting|exam|class|lesson|work|busy)\\b",
     reply:'I understand. Maybe another day?',reply_ar:'أفهم. ربما في يوم آخر؟',
     hint:'اذكر خطتك الحقيقية ليوم السبت: [[I\'m going to…]] أو [[I have…]]',
     example:"I'm going to study for my exam on Saturday."},
    {id:'suggest',label:'اقترح يوماً آخر',accept:"\\b(would you like|how about|what about|let's|can we|shall we|why don't we|are you free|maybe on|next)\\b",
     reply:'Sunday works for me! See you then.',reply_ar:'الأحد يناسبني! أراك حينها.',
     hint:'اقترح يوماً آخر بدعوة مهذبة: [[Would you like to go on Sunday?]]',
     example:'Would you like to go on Sunday afternoon?',after:'أحسنت! رفضت بأدب، وذكرت سبباً حقيقياً، واقترحت بديلاً. هكذا تحافظ على علاقاتك بالإنجليزية.'}]}}
 ]},

/* ===================== A2 · EPISODE 7 ===================== */
a2e7:{id:'a2e7',n:7,section:'adult',lvl:'A2',title:'الهاتف الضائع',
 blurb:'عمر أضاع هاتفه بعد الحفلة. تسأله عن ليلته خطوة خطوة، وتصف الهاتف.',
 hero:{left:'b',right:'a',lm:'tired',rm:'',b1:"My phone's gone!",b2:"Where did you go?",label:'عمر يبحث عن هاتفه وهو قلق'},
 skills:[['أن تسأل عن الماضي بأدوات الاستفهام','Where did you go? What did you do?'],['أن تصف شيئاً بدقة',"It's small, with a blue case."],['أن تعبّر عن الملكية',"Is it yours? No, it isn't mine."],['أن تبلّغ عن شيء ضائع','I lost my phone last night.']],
 tease:'الفصل الدراسي يقترب من نهايته… ما أجمل لحظة فيه؟ وما أصعبها؟',
 steps:[
 {t:'present',ctx:'قبل أن تبدأ: هكذا نسأل عمّا حدث، وهكذا نقول «لي» و«لك».',title:'أسئلة الماضي، و mine / yours',
  ex:[
   {who:'b',en:'Hi Sam. Did anyone find a phone here last night?',ar:'مرحباً يا سام. هل وجد أحد هاتفاً هنا الليلة الماضية؟'},
   {who:'b',en:'When did you last see it?',ar:'متى رأيته آخر مرة؟'},
   {who:'d',en:'We found this one under a table. Is it yours?',ar:'وجدنا هذا تحت طاولة. هل هو لك؟'},
   {who:'b',en:"No, it isn't mine. Mine has a blue case.",ar:'لا، ليس لي. هاتفي له غطاء أزرق.'}],
  rule:'سؤال الماضي: أداة السؤال ثم [[did]] ثم الفاعل ثم فعل مجرد: [[Where did you go?]]، [[What did you do?]] وللملكية بلا اسم بعدها: [[mine]] = لي، [[yours]] = لك.',
  vs:'في العربية نسأل «أين ذهبتَ؟» بلا كلمة إضافية، أما في الإنجليزية فلا بد من [[did]]، ويبقى الفعل مجرداً: [[Where did you go?]] وليس [[Where you went?]] ولا [[Where did you went?]]'},

 {t:'reply',ctx:'صباح الجمعة بعد حفلة لينا. عمر يتصل بك من هاتف سارة.',q:'ماذا تسأل عمر؟',who:'b',mood:'tired',
  en:"I can't find my phone! I had it at the party.",
  opts:['Oh no! Where did you go after the party?','Oh no! Where you went after the party?','Oh no! Where did you went after the party?'],a:0,
  react:{mood:'tired',en:'I took the bus home. Then I went to bed.',ar:'ركبت الحافلة إلى البيت، ثم نمت.'},
  hint:'سؤال الماضي: [[Where + did + you]] + فعل مجرد. لا نحذف [[did]]، ولا نضع الفعل بالماضي بعدها.',
  ok:'[[did]] تحمل الماضي، فيبقى الفعل مجرداً: [[Where did you go?]] وليس [[Where did you went?]]'},

 {t:'guess',ctx:'عمر يحاول أن يتذكّر.',q:'ماذا قال عمر؟',who:'b',mood:'tired',
  en:'I think I left it on the bus, or maybe at the café.',
  opts:['أظن أنني تركته في الحافلة، أو ربما في المقهى.','أظن أنني سأتركه في الحافلة، أو ربما في المقهى.','أنا متأكد أنني تركته في المقهى، وليس في الحافلة.'],a:0,
  hint:'[[left]] ماضي [[leave]] = ترك. و[[maybe]] = ربما، فعمر غير متأكد.',
  ok:'[[leave → left]] فعل شاذ: [[I left my phone on the bus.]]'},

 {t:'match',ctx:'سارة تقول: «لنكتب وصفاً دقيقاً للهاتف.»',q:'طابق كل عبارة بمعناها',key:'m',label:'وصف الأشياء',
  pairs:[['small','صغير'],['black','أسود'],['a case','غطاء / جراب'],['a crack','شَرخ']],
  ok:'الصفات قبل الاسم: [[a small black phone]]، والتفاصيل بعد [[with]]: [[with a blue case]].'},

 {t:'dialog',ctx:'عمر وسارة يذهبان إلى المقهى الذي كانت فيه الحفلة. المقهى مغلق اليوم، لكن سام هناك يرتّبه بعد الحفلة.',q:'لماذا ليس هذا هاتف عمر؟',key:'d',label:'في المقهى',
  lines:[
   {who:'b',en:'Hi Sam. Did anyone find a phone here last night?',ar:'مرحباً يا سام. هل وجد أحد هاتفاً هنا الليلة الماضية؟'},
   {who:'d',en:'Maybe. What does it look like?',ar:'ربما. كيف شكله؟'},
   {who:'b',en:"It's black and quite small. There's a crack on the screen.",ar:'إنه أسود وصغير نوعاً ما. وفي الشاشة شرخ.'},
   {who:'d',en:'We found this one under a table. Is it yours?',ar:'وجدنا هذا تحت طاولة. هل هو لك؟'},
   {who:'b',en:"No, it isn't mine. Mine has a blue case.",ar:'لا، ليس لي. هاتفي له غطاء أزرق.'},
   {who:'d',en:'Sorry, Omar. Did you call the bus company?',ar:'آسف يا عمر. هل اتصلت بشركة الحافلات؟'}],
  opts:[{label:'هاتف عمر له غطاء أزرق'},{label:'هاتف عمر كبير وأبيض'},{label:'هاتف عمر ليس فيه شرخ'}],a:0,
  hint:'ابحث عن السطر الذي فيه [[mine]].',
  ok:'[[mine]] = لي، وتحلّ محلّ [[my phone]] حتى لا نكرّر: [[It isn\'t mine. Mine has a blue case.]]',
  err:'هذا يخالف ما قاله عمر. اقرأ وصفه للهاتف وسطره الأخير.'},

 {t:'read',ctx:'سارة تساعد عمر في كتابة منشور على صفحة الجامعة.',key:'r',label:'منشور عمر',
  title:'Lost phone: please help!',
  passage:"I lost my phone on Thursday night, on the number 12 bus from the city centre to the university. I got on the bus at about 10:30 and got off at Park Road. I was very tired, and I didn't check my bag.\n\nIt's a small black phone with a blue case. There is a crack on the screen, and there is a photo of my family on it. It isn't new, but all my photos are on it.\n\nDid you find it? Please call me on 555 0147. Thank you!\nOmar",
  gloss:[['got on','صعدتُ / ركبتُ'],['got off','نزلتُ'],['screen','شاشة'],['crack','شرخ']],
  qs:[
   {q:'Why did Omar write this post?',opts:['He wants help to find his phone.','He wants to sell his old phone.','He wants to thank the bus driver.'],a:0,why:'العنوان [[Lost phone: please help!]] وآخر المنشور [[Did you find it? Please call me]]: عمر يطلب المساعدة ممن وجد الهاتف.'},
   {q:'What time did he get on the bus?',opts:['At about 10:30','At about 12:00','At about 9:30'],a:0,why:'المنشور يقول: [[I got on the bus at about 10:30]]. أما 12 فهو رقم الحافلة.'},
   {q:'Which sentence is NOT true about the phone?',opts:['It has a white case.','It is small.','There is a crack on the screen.'],a:0,why:'الغطاء أزرق: [[with a blue case]]، وليس أبيض.'}]},

 {t:'pick',ctx:'شركة الحافلات ترسل لعمر صور ثلاثة هواتف وُجدت في حافلاتها. عمر يصف هاتفه.',q:'أي هاتف لعمر؟',key:'p',label:'هاتف عمر',who:'b',
  en:'Mine is small, with a blue case and a crack on the screen.',
  opts:[{art:'a2:phone',label:'صغير، بغطاء أزرق وشرخ'},{art:'a2:phone2',label:'صغير، بغطاء وردي'},{art:'a2:phone3',label:'كبير، بغطاء أزرق'}],a:0,
  hint:'ثلاثة تفاصيل: الحجم، ولون الغطاء، والشرخ. استمع إلى ما بعد [[with]].',
  ok:'[[with]] تضيف تفاصيل للوصف: [[a small phone with a blue case]].',listen:false},

 {t:'type',ctx:'سام يتصل بك: وجد هاتفاً آخر في المقهى، لكنه لا يعرف شكل هاتف عمر. هاتف عمر صغير وأسود، وله غطاء أزرق. صِفه لسام.',key:'w2',label:'صِف الهاتف',who:'d',say:"I found another phone! What does Omar's phone look like?",
  good:["it's small and black with a blue case","it's black and small with a blue case","it's a small black phone with a blue case","it's small and black and it has a blue case"],
  answer:"It's small and black, with a blue case.",
  re:["(?:it's|it is|his phone is|omar's phone is) (?:quite |very )?(?:small and black|black and small)(?: with| and it has| it has| and has| and it's got) a blue case","(?:it's|it is) a small black (?:phone|one)(?: with| and it has| it has) a blue case","(?:it's|it is|his phone is|omar's phone is) (?:quite |very )?small it(?:'s| is) black (?:and it has|it has|with) a blue case"],
  ok:'الصفات قبل الاسم، والتفاصيل بعد [[with]]: [[a small black phone with a blue case]].',
  hints:[
   ["\\b(?:he is|he's|she is|she's) (?:small|black|a small)\\b",'الهاتف شيء لا شخص، فنقول [[It\'s]] لا [[He\'s]]: [[It\'s small and black.]]'],
   ['\\bcase blue\\b|\\bphone (?:small|black)\\b','في الإنجليزية الصفة قبل الاسم: [[a blue case]]، [[a small black phone]].'],
   ['\\bblack small\\b','الحجم قبل اللون: [[a small black phone]].'],
   ['\\b(?:with|has|got) blue\\b','لا تنسَ [[a]]: [[with a blue case]].'],
   ['\\b(?:it|his phone|the phone) have\\b','مع [[it]] نقول [[has]]: [[It has a blue case.]]'],
   ['^it (?:small|black)\\b|\\bphone is a small\\b','لا تحذف الفعل: [[It\'s small and black.]]'],
   ['\\b(?:blak|balck|smal|smoll|blu|bleu|caes|kase)\\b','راجع التهجئة: [[small]]، [[black]]، [[blue case]].'],
   ['\\b(?:big|white|pink|red|green)\\b','ارجع إلى الوصف: الهاتف صغير وأسود، والغطاء أزرق.']],
  hint0:'ابدأ بـ [[It\'s…]] ثم الحجم واللون، وأضف الغطاء بعد [[with]].'},

 {t:'build',ctx:'في انتظار ردّ الشركة، اسأل عمر متى رأى هاتفه آخر مرة.',key:'b',label:'اسأل عن الماضي',who:'b',say:"I really don't remember…",
  words:['When','did','you','last','see','it','saw','do'],
  answer:'When did you last see it',alts:['When did you see it last','When did you see it'],show:'When did you last see it?',
  hint:'أداة السؤال، ثم [[did]]، ثم الفاعل، ثم فعل مجرد. هناك كلمتان زائدتان.',
  ok:'ممتاز! [[When did you last see it?]] — [[see]] مجرد لأن [[did]] تحمل الماضي.'},

 {t:'type',ctx:'سام يرسل صورة حقيبة سوداء نُسيت في الحفلة. عمر يريك الصورة ويسألك. الحقيبة ليست لك.',key:'w',label:'ليست لي',who:'b',say:'Is this bag yours?',
  good:["no it isn't mine","no it's not mine","no it is not mine","no its not mine","no it isnt mine","it isn't mine","it's not mine","it is not mine","no it isn't","no it's not","no sorry it isn't mine","no it isn't mine sorry","no it isn't my bag","no it's not my bag","no it is not my bag","it isn't my bag","no it is not","no it isnt","no its not","its not mine","it isnt mine","no sorry it's not mine","it's not my bag","it is not my bag","no its not my bag","no it isnt my bag"],
  answer:"No, it isn't mine.",
  re:["(?:no |sorry |no sorry |sorry no )?(?:(?:it|that|this|this bag|that bag|this one|that one) (?:isn't|is not)|(?:it's|that's) not) (?:mine|my bag)(?: sorry)?(?: (?:mine|my bag) is [a-z]+)?"],
  ok:'[[mine]] = لي، [[yours]] = لك، [[his]] = له، [[hers]] = لها. ولا يأتي بعدها اسم: [[It\'s mine.]] أما [[his]] فصيغتها واحدة قبل الاسم وبدونه: [[his phone]]، [[It\'s his.]]',
  hints:[
   ["\\b(not|isn't|isnt) (my|me)$",'بدون اسم بعدها نستعمل [[mine]] لا [[my]]: [[It isn\'t mine.]] أو [[It isn\'t my bag.]]'],
   ['\\bit not\\b','لا تحذف الفعل: [[It isn\'t…]] = [[It is not…]].'],
   ['\\b(yours|your)\\b','عمر سأل [[Is this bag yours?]] وأنت تجيب عن نفسك: استعمل [[mine]].'],
   ["^no it('s| is) mine$",'«لا، إنها لي»؟ هذا تناقض! أضف النفي: [[It isn\'t mine.]]'],
   ['^yes\\b','الحقيبة ليست لك، فالجواب بالنفي.'],
   ['\\b(mien|mayn|main|myne)\\b','راجع تهجئة [[mine]]: m-i-n-e.']],
  hint0:'أجب بالنفي واستعمل [[mine]].'},

 {t:'clarify',ctx:'تصل رسالة من شركة الحافلات. عمر يقرؤها، ثم يخبرك بها فرحاً.',key:'q',label:'اسأل عن المكان',who:'b',mood:'smile',en:"They found my phone! I can pick it up tomorrow at ten.",miss:'المكان',ask:"\\b(where|which office|address|which station|which place|what place)\\b",reply:"At the lost property office at the central bus station.",reply_ar:'في مكتب المفقودات في محطة الحافلات المركزية.',example:'Where can you pick it up?',hint:'اسأل أين: [[Where…?]]',ok:'عرفت الوقت، فسألت عن المكان الناقص. هكذا لا يذهب عمر إلى المكان الخطأ.'},
{t:'speak',ctx:'تتصل بمكتب المفقودات لتتأكد من الموعد. الموظف يطلب منك أن تشرح ما حدث نيابةً عن عمر.',q:'استمع إلى الجملة، ثم قلها من ذاكرتك',key:'k',label:'بلّغ عن الهاتف',hide:true,
  model:'Excuse me, my friend lost his phone on the bus last night.',
  note:'في [[lost]] الصوت o قصير مفتوح، وst في آخرها واضحة: «لوست». و[[his]] تنتهي بصوت z: «هِز».',
  need:[['\\blost\\b','استعمل ماضي [[lose]]: [[lost]].'],['\\bhis phone\\b','الهاتف لصديقك: [[his phone]].'],['\\blast night\\b','قل متى: [[last night]].']]},

 {t:'chat',ctx:'قبل أن تتصل شركة الحافلات، عمر يجلس معك ويحاول أن يتذكّر.',q:'ساعد عمر على التذكّر',sub:'اسأله أين ذهب، ثم ماذا فعل، ثم انصحه بما يفعله، ثم احكِ له عن شيء أضعته أنت.',
  bot:{who:'b',goal:'Ask Omar questions about last night, suggest what he should do, then tell him about something you lost once.',
   start:['Please help me think! Ask me about last night.','أرجوك ساعدني أن أتذكّر! اسألني عن الليلة الماضية.'],
   stages:[
    {id:'where',label:'اسأله أين ذهب',min:3,accept:'\\bwhere (?:did you|were you|was (?:it|the phone|your phone))\\b',
     bad:[['\\bdid you (?:went|goed|were|was|did|left|took|put|saw|had|lost)\\b','بعد [[did you]] فعل مجرد: [[Where did you go?]] وليس [[Where did you went?]]'],
      ['\\bwhere (?:you|u) (?:went|go|did|were|was|left|put)\\b','لا تحذف [[did]]، وضعها قبل الفاعل: [[Where did you go?]]'],
      ['\\bwhere (?:do|does) you\\b','تسأل عن الليلة الماضية: [[did]] لا [[do]]: [[Where did you go?]]'],
      ['\\bwhere was you\\b','مع [[you]] نقول [[were]]: [[Where were you?]]'],
      ['\\bwhere did(?: you)?$','أكمل السؤال بفعل مجرد: [[Where did you go?]]']],
     reply:'After the party, I went to the bus stop with Sam.',reply_ar:'بعد الحفلة ذهبت إلى موقف الحافلات مع سام.',
     hint:'اسأل عمر أين ذهب: [[Where did you…?]]',
     example:'Where did you go after the party?'},
    {id:'what',label:'اسأله ماذا فعل',min:2,accept:'\\b(?:what did you|did you|what happened|who did you|when did you|how did you|what time did you|were you|was it|who was)\\b',
     bad:[['\\bdid you (?:went|did|took|put|saw|had|left|lost|called|used|were|was|made|got)\\b','بعد [[did you]] فعل مجرد: [[What did you do?]]، [[Did you take a photo?]]'],
      ['\\b(?:what|when|who|how) (?:you|u) (?:did|do|done|went|saw|took)\\b','لا تحذف [[did]]: [[What did you do?]]'],
      ['\\bwhat (?:do|does) you\\b','تسأل عن الليلة الماضية: [[did]] لا [[do]]: [[What did you do?]]'],
      ['\\b(?:what did you|did you|when did you|how did you)$','أكمل السؤال بفعل مجرد: [[What did you do there?]]'],
      ['\\bwas you\\b','مع [[you]] نقول [[were]]: [[Were you with Sam?]]']],
     reply:'Wait… I took a photo of Sam at the bus stop. Then I put my phone on the bus seat!',reply_ar:'لحظة… التقطت صورة لسام عند الموقف، ثم وضعت هاتفي على المقعد في الحافلة!',
     hint:'اسأل عمّا فعله: [[What did you do…?]] أو [[Did you…?]]',
     example:'What did you do at the bus stop?',after:'ممتاز! [[did]] + فعل مجرد.'},
    {id:'advice',label:'انصحه',min:3,accept:"\\b(?:you should(?! to\\b)|did you (?:call|phone|ask|check|look|try)|let's (?:call|go|ask|check|phone|look)|call the|go to the|ask the|phone the|check the|why don't (?:you|we)|you can (?:call|go|ask|check|phone)|you could (?:call|go|ask|check|phone)|we should(?! to\\b)|we can (?:call|go|ask))\\b",
     bad:[['\\bshould to\\b','بعد [[should]] لا نضع [[to]]: [[You should call…]]'],
      ['\\b(?:you|we) should (?:calling|going|asking|phoning|checking|calls|goes|asks|called|went|asked)\\b','بعد [[should]] فعل مجرد: [[You should call the bus company.]]'],
      ['\\bdid you (?:called|phoned|asked|checked|looked|tried)\\b','بعد [[did you]] فعل مجرد: [[Did you call…?]]'],
      ["\\bwhy (?:you don't|don't you to|you not)\\b",'نقول [[Why don\'t you call…?]]']],
     reply:'Yes! I am going to call the bus company now. Thank you so much!',reply_ar:'نعم! سأتصل بشركة الحافلات الآن. شكراً جزيلاً!',
     hint:'اقترح عليه حلاً: [[You should call the bus company.]] تذكّر [[should]] من حلقة الطبيب!',
     example:'You should call the bus company.',after:'ممتاز! وأنت؟ احكِ لعمر عن شيء أضعته أنت مرة: ماذا أضعت، وأين؟'},
    {id:'me',label:'احكِ عن شيء أضعته',min:4,accept:"\\bi (?:once |also |never |have never )?(?:lost|left|forgot|dropped)\\b|\\bi've never lost\\b|\\bi didn't lose\\b|\\bmy [a-z]+ (?:was|were|got) (?:lost|stolen)\\b",
     bad:[['\\bi (?:once |also )?(?:losed|loosed|leaved|forgetted|forgeted|lose|loose|losted)\\b','[[lose]] فعل شاذ: ماضيه [[lost]]. وماضي [[leave]] هو [[left]].'],
      ["\\b(?:i was|i'm|i am) (?:lost|lose|left|forgot) (?:my|a|the)\\b",'الماضي البسيط بلا [[was]]: [[I lost my keys.]]'],
      ["\\bdidn't (?:lost|left|forgot)\\b",'بعد [[didn\'t]] فعل مجرد: [[I didn\'t lose anything.]]'],
      ['\\b(?:before|from|since) (?:a|one|two|three|\\d+) (?:days?|weeks?|months?|years?)\\b','المدة أولاً ثم [[ago]]: [[two years ago]].']],
     reply:"Oh no! So you know how I feel. Come on, let's get my phone back!",reply_ar:'يا للأسف! إذن أنت تعرف شعوري. هيا، لنستعد هاتفي!',
     hint:'احكِ عن شيء أضعته: [[I lost my keys at the university last year.]]',
     example:'I lost my keys at the university last year.',after:'أحسنت! سألت بالماضي، ونصحت، وحكيت قصتك أنت أيضاً.'}]}}
 ]},

/* ===================== A2 · EPISODE 8 ===================== */
a2e8:{id:'a2e8',n:8,section:'adult',lvl:'A2',title:'نهاية الفصل',
 blurb:'نهاية الفصل الدراسي: أجمل اللحظات وأصعبها، ورسالة إلكترونية إلى صديق في بلدك.',
 hero:{left:'a',right:'d',lm:'smile',rm:'smile',b1:"Best term ever!",b2:"I'll miss it!",label:'سارة وسام يتذكران أجمل لحظات الفصل'},
 skills:[['أن تستعمل التفضيل بالصفات القصيرة','the cheapest, the biggest, the funniest'],['أن تستعمل التفضيل بالصفات الطويلة','the most difficult, the most expensive'],['أن تعرف التفضيل الشاذ','the best, the worst'],['أن تكتب رسالة إلكترونية قصيرة','Hi Yousef, Thanks for your email!']],
 tease:'الموسم القادم: عمل ودراسة. تصلك رسالة من شركة تصميم صغيرة: «نودّ دعوتك إلى مقابلة لتدريب عملي»… هل أنت مستعد لأول مقابلة عمل بالإنجليزية؟',
 steps:[
 {t:'present',ctx:'قبل أن تبدأ: هكذا نقول «الأفضل» و«الأصعب» و«الأطرف».',title:'صيغة التفضيل',
  ex:[
   {who:'a',en:'What was the best moment of the semester for you?',ar:'ما أجمل لحظة في الفصل عندك؟'},
   {who:'b',en:'For me, the most difficult moment was the first week. Everything was new!',ar:'بالنسبة لي، أصعب لحظة كانت الأسبوع الأول. كل شيء كان جديداً!'},
   {who:'c',en:'What was the funniest moment, Sam?',ar:'ما أطرف لحظة يا سام؟'},
   {who:'b',en:'Ha ha. OK, it was the worst night of my life!',ar:'ها ها. حسناً، كانت أسوأ ليلة في حياتي!'}],
  rule:'للتفضيل بين ثلاثة أو أكثر: [[the]] + صفة قصيرة + est: [[the cheapest]]، [[the funniest]]، أو [[the most]] + صفة طويلة: [[the most difficult]]. والشاذ: [[good → the best]]، [[bad → the worst]].',
  vs:'في العربية وزن واحد للمقارنة والتفضيل («أكبر»)، أما في الإنجليزية فصيغتان: [[bigger than]] للمقارنة بين اثنين، و[[the biggest]] للأعلى بين الجميع، ولا ننسى [[the]].'},

 {t:'reply',ctx:'آخر يوم في الفصل الدراسي. الأصدقاء في المقهى يتذكرون الأشهر الماضية.',q:'كيف تجيب سارة؟',who:'a',mood:'smile',
  en:'What was the best moment of the semester for you?',
  opts:["The best moment was Lina's party!",'The most good moment was the party!','The better moment was the party!'],a:0,
  react:{mood:'smile',en:'Me too! Lina was so surprised!',ar:'وأنا أيضاً! كانت لينا متفاجئة جداً!'},
  hint:'نقول [[the best]] لا [[the most good]]، لأن [[good → better → the best]] شاذة. و[[better]] للمقارنة بين اثنين فقط.',
  ok:'[[the best]] = الأفضل، الأجمل. وصيغة التفضيل تأتي مع [[the]]، إلا بعد كلمة ملكية: [[my best friend]].'},

 {t:'guess',ctx:'عمر يتذكر أيامه الأولى في المدينة.',q:'ماذا قال عمر؟',who:'b',mood:'',
  en:'For me, the most difficult moment was the first week. Everything was new!',
  opts:['بالنسبة لي، أصعب لحظة كانت الأسبوع الأول. كل شيء كان جديداً!','بالنسبة لي، الأسبوع الأول كان أسهل من الآن، لأن كل شيء كان جديداً!','بالنسبة لي، الأسبوع الأول كان أجمل لحظة. كل شيء كان جديداً!'],a:0,
  hint:'[[the most difficult]] = الأصعب. الصفة الطويلة تأخذ [[the most]] في التفضيل.',
  ok:'الصفة القصيرة تأخذ est: [[the cheapest]]، [[the biggest]]. والطويلة تأخذ [[the most]]: [[the most difficult]]، [[the most interesting]].'},

 {t:'match',ctx:'لينا تقترح لعبة: «كل واحد يختار الأفضل والأسوأ!»',q:'طابق كل عبارة بمعناها',key:'m',label:'صيغ التفضيل',
  pairs:[['the best','الأفضل'],['the worst','الأسوأ'],['the most difficult','الأصعب'],['the funniest','الأطرف']],
  ok:'انتبه: [[good → the best]] و[[bad → the worst]] شاذّتان. و[[funny → the funniest]]: الـ y تصبح i.'},

 {t:'read',ctx:'في المساء تفتح بريدك. رسالة من صديقك يوسف في بلدك!',key:'r',label:'رسالة من البلد',
  title:'An email from home',
  passage:"Hi!\n\nHow are you? We all miss you here. How was your first semester? Is the city bigger than ours? What was the most difficult thing for you?\n\nLife here is the same, but this summer was the hottest in ten years! I started a new job at my uncle's shop last month. It's the busiest shop in the street, so I'm always tired! But the money is good, and I'm saving for a car. My sister got married in March. It was the most beautiful wedding, and we danced all night.\n\nWrite soon and tell me everything!\nYousef",
  gloss:[['miss','نشتاق إلى'],['busiest','الأكثر ازدحاماً'],['saving','أدّخر'],['got married','تزوّجت'],['wedding','حفل زفاف']],
  qs:[
   {q:'How does Yousef feel about his new job?',opts:['Tiring, but the pay is good','Easy, but the pay is bad','Boring, and he wants to leave'],a:0,why:'كتب أولاً: [[I\'m always tired!]] ثم: [[But the money is good, and I\'m saving for a car.]] فالعمل متعب لكنه راضٍ عن الراتب.'},
   {q:'Why is Yousef always tired?',opts:['The shop is very busy.','He studies at night.','He went to a wedding.'],a:0,why:'كتب: [[It\'s the busiest shop in the street, so I\'m always tired!]]'},
   {q:'What does Yousef want to know?',opts:['How your first semester was','The name of your café','When the wedding is'],a:0,why:'سأل: [[How was your first semester?]] ثم عن المدينة وعن أصعب شيء.'}]},

 {t:'dialog',ctx:'في اليوم التالي تخبر أصدقاءك عن رسالة يوسف، فيبدؤون بتذكّر لحظاتهم.',q:'ما أطرف لحظة عند سام؟',key:'d',label:'ذكريات الفصل',
  lines:[
   {who:'c',en:'What was the funniest moment, Sam?',ar:'ما أطرف لحظة يا سام؟'},
   {who:'d',en:"Omar's phone! He looked everywhere, and it was on the bus.",ar:'هاتف عمر! بحث في كل مكان، وكان في الحافلة.'},
   {who:'b',en:'Ha ha. OK, it was the worst night of my life!',ar:'ها ها. حسناً، كانت أسوأ ليلة في حياتي!'},
   {who:'e',en:'For me, the most delicious moment was the kabsa dinner!',ar:'بالنسبة لي، ألذّ لحظة كانت عشاء الكبسة!'},
   {who:'c',en:'Yes! That was the best food in the city.',ar:'نعم! كان أفضل طعام في المدينة.'}],
  opts:[{art:'a2:phone',label:'عندما أضاع عمر هاتفه'},{art:'a2:rice',label:'عشاء الكبسة'},{art:'a2:balloons',label:'حفلة لينا'}],a:0,
  hint:'لينا سألت سام عن [[the funniest moment]]. ابحث عن جوابه.',
  ok:'[[the worst]] = الأسوأ، عكس [[the best]]. وعمر يضحك الآن على أسوأ ليلة في حياته!',
  err:'هذه لحظة ذكرها شخص آخر. اقرأ جواب سام.'},

 {t:'pick',ctx:'سام يتذكر الانتقال إلى شقته الجديدة.',q:'ما أغلى شيء في شقة سام؟',key:'p',label:'شقة سام',who:'d',
  en:'The most expensive thing in my new flat is the sofa!',
  opts:[{art:'a2:sofa',label:'الأريكة'},{art:'a2:bed',label:'السرير'},{art:'a2:table',label:'الطاولة'}],a:0,
  hint:'[[the most expensive]] = الأغلى. استمع إلى آخر كلمة.',
  ok:'[[expensive]] صفة طويلة، فنقول [[the most expensive]] لا [[the expensivest]].',listen:false},

 {t:'type',ctx:'لينا لا تملك مالاً كثيراً اليوم. في قائمة المقهى: الشاي بدولارين، والقهوة بثلاثة، والعصير بأربعة. أخبرها أيّ المشروبات الثلاثة سعره الأقل.',key:'w2',label:'الأرخص',who:'c',say:"I don't have much money today. What should I get?",
  good:['tea is the cheapest','the tea is the cheapest','tea is the cheapest drink','the cheapest drink is tea'],
  answer:'Tea is the cheapest.',
  re:['(?:(?:you should |you can )?(?:get|have|take|order|buy|drink) (?:the |some |a )?tea )?(?:the )?tea is the cheapest(?: drink| one| thing)?(?: here| on the menu)?','(?:the )?tea is the cheapest(?: drink| one| thing)? (?:it\'s|it is) (?:only )?(?:two|2) dollars','the cheapest(?: drink| one| thing)?(?: here| on the menu)? is (?:the )?tea','(?:you should |you can )?(?:get|have|take|order|buy|drink) (?:the |some |a )?tea (?:because )?(?:it\'s|it is) the cheapest(?: drink| one| thing)?(?: here| on the menu)?'],
  ok:'الصفة القصيرة تأخذ est مع [[the]]: [[cheap → the cheapest]]، [[big → the biggest]].',
  hints:[
   ['\\bmost cheap(?:est)?\\b','[[cheap]] صفة قصيرة: [[the cheapest]] بلا [[most]].'],
   ['\\bcheaper\\b','[[cheaper]] للمقارنة بين اثنين فقط. هنا ثلاثة مشروبات: [[the cheapest]].'],
   ["\\b(?:is|it's) cheapest\\b",'لا تنسَ [[the]] قبل صيغة التفضيل: [[the cheapest]].'],
   ['\\b(?:cheepest|chepest|cheapst|chipest|cheapist|cheapiest)\\b','راجع التهجئة: [[cheap]] + [[est]] = [[cheapest]].'],
   ['\\b(?:coffee|juice) is the cheapest\\b','انظر إلى الأسعار مرة أخرى: أيّ مشروب بدولارين؟'],
   ['^(?:the )?tea$','صحيح! والآن قلها في جملة كاملة: [[Tea is the…]]','soft'],
   ['^(?:i think )?(?:you should |you can )?(?:get|have|take|order|buy|drink) (?:the |some |a )?tea$','نصيحة جيدة! أضف السبب: هو الأقل سعراً بين الثلاثة: [[It\'s the…]]','soft']],
  hint0:'قل إن الشاي هو الأقل سعراً بين الثلاثة: [[Tea is the…]]'},

 {t:'build',ctx:'سارة تسأل عن رأيك في الفصل كله.',key:'b',label:'رأيك في الفصل',who:'a',say:'So, how was this semester for you?',
  words:['It','was','the','best','semester','of','my','life','most','good'],
  answer:'It was the best semester of my life',alts:['It was the best semester'],show:'It was the best semester of my life.',
  hint:'التفضيل من [[good]] شاذ، فلا نستعمل معه [[most]]. وبعد التفضيل نقول [[of my life]]. هناك كلمتان زائدتان.',
  ok:'رائع! [[the best … of my life]] = الأفضل في حياتي. لاحظ: [[of my life]] وليس [[in my life]] هنا.'},

 {t:'type',ctx:'عمر يسأل عن أصعب مادة درستها. الرياضيات كانت الأصعب.',key:'w',label:'الأصعب',who:'b',say:'What was the most difficult subject for you?',
  good:['maths was the most difficult subject','maths was the most difficult','math was the most difficult subject','math was the most difficult','the most difficult subject was maths','the most difficult subject was math','the most difficult was maths','maths was the most difficult subject for me','maths was the most difficult for me','math was the most difficult subject for me','math was the most difficult for me','the most difficult subject was maths for me','the most difficult was math','the most difficult subject for me was maths','the most difficult subject for me was math','mathematics was the most difficult subject','mathematics was the most difficult','the most difficult subject was mathematics'],
  answer:'Maths was the most difficult subject.',
  re:['(?:for me |i think )?(?:maths?|mathematics) was the (?:most difficult|hardest)(?: subject| one)?(?: for me)?','(?:for me |i think )?the (?:most difficult|hardest)(?: subject| one)?(?: for me)? was (?:maths?|mathematics)(?: for me)?','(?:for me |i think )?it was (?:maths?|mathematics) (?:it|maths?) was the (?:most difficult|hardest)(?: subject| one)?'],
  ok:'[[the most]] + صفة طويلة: [[the most difficult]]، [[the most interesting]].',
  hints:[
   ['\\bdifficultest\\b','لا نضيف est إلى الصفة الطويلة: [[the most difficult]].'],
   ['\\bmore difficult\\b','[[more difficult]] للمقارنة بين شيئين. للأصعب بين كل المواد: [[the most difficult]].'],
   ['\\b(was|is) most difficult\\b','لا تنسَ [[the]] قبل التفضيل: [[the most difficult]].'],
   ['^(it was )?(maths?|mathematics)$','صحيح! لكن قلها في جملة كاملة: [[Maths was the most…]]','soft'],
   ['\\bmost (?:hard|hardest|difficultest)\\b','لا تجمع [[most]] مع est: [[the hardest]] أو [[the most difficult]].'],
   ['\\b(?:was|is) hardest\\b','لا تنسَ [[the]] قبل التفضيل: [[the hardest]].'],
   ['\\bmaths? (is|are) the\\b','الفصل انتهى، فاستعمل الماضي: [[was]].'],
   ['\\b(dificult|deficult|difecult|difficault|difficalt|dificalt)\\b','راجع تهجئة [[difficult]]: d-i-f-f-i-c-u-l-t.']],
  hint0:'قل إن الرياضيات كانت الأصعب: [[Maths was the most…]]'},

 {t:'speak',ctx:'قبل أن تكتب ليوسف، جرّب أن تقول أهم جملتين بصوتك.',q:'استمع إلى الجملة، ثم قلها من ذاكرتك',key:'k',label:'الأفضل والأصعب',hide:true,
  model:'The best moment was the trip, and the most difficult was the first week.',
  note:'[[the]] قبل الصفة تُنطق «ذَ» خفيفة، والضغط على الصفة نفسها: ذَ <b>بِست</b>، ذَ <b>موست</b>.',
  need:[['\\bthe best\\b','اذكر [[the best]].'],['\\bthe most difficult\\b','اذكر [[the most difficult]].'],['\\bwas\\b','تحدّث بالماضي: [[was]].']]},

 {t:'write',ctx:'حان وقت الرد على يوسف. احكِ له عن فصلك الأول في المدينة.',key:'x',label:'ردّ على يوسف',
  task:'اكتب ردّاً على رسالة يوسف من 40 إلى 70 كلمة. ابدأ بتحية: [[Hi Yousef,]] واشكره على رسالته، ثم احكِ له عن أفضل لحظة وأصعب لحظة في الفصل، وقارن المدينة بمدينتك، واسأله سؤالاً واحداً عن حياته، ثم اختم: [[Write soon!]] أو [[Best wishes]].',
  prompt:"Reply to Yousef's email. Tell him about the best and the most difficult moments of your semester, compare the city with your hometown, ask him one question, and say goodbye.",
  min:40,max:70,
  rubric:['Opens and closes the email in a friendly way (Hi…, Write soon / Best wishes).','Uses at least one superlative correctly (the best, the most difficult…).','Uses the past simple correctly to talk about the semester.','Uses a comparative (bigger than, more expensive than) and answers Yousef\'s questions.','Asks Yousef at least one question about his life.'],
  model:"Hi Yousef,\n\nThanks for your email! Congratulations to your sister! My first semester was great. The best moment was a surprise party for my friend Lina. The most difficult thing was the first week, because everything was new. The city is bigger and more expensive than our town, but I made good friends here. How is your new job?\n\nWrite soon!\nBest wishes",
  checks:[
   ['^(?:hi|hello|dear|hey)\\b','ابدأ الرسالة بتحية: [[Hi Yousef,]]'],
   ['\\bthe (?:best|worst|most (?!good\\b|bad\\b|big\\b|small\\b|nice\\b|cheap\\b|new\\b|old\\b|hard\\b|easy\\b|funny\\b)[a-z]{4,}|(?!rest\\b|test\\b|west\\b|guest\\b|forest\\b|contest\\b|interest\\b|request\\b|nest\\b|chest\\b|quest\\b|protest\\b|harvest\\b|baddest\\b|goodest\\b|beautifulest\\b|difficultest\\b|expensivest\\b|interestingest\\b)[a-z]{3,}est)\\b','استعمل صيغة تفضيل صحيحة واحدة على الأقل: [[the best]]، [[the most difficult]]، [[the funniest]].'],
   ["\\b(was|were|went|had|saw|ate|visited|made|met|started|enjoyed|loved|liked|found|learned|learnt|studied|felt|got|came|took|missed|passed|moved|lived|worked|helped|played|cooked|lost|bought|wanted|tried|did|arrived|stayed|travelled|traveled|finished)\\b.*\\b(?!\\1\\b)(?:was|were|went|had|saw|ate|visited|made|met|started|enjoyed|loved|liked|found|learned|learnt|studied|felt|got|came|took|missed|passed|moved|lived|worked|helped|played|cooked|lost|bought|wanted|tried|did|arrived|stayed|travelled|traveled|finished|didn't|wasn't|weren't)\\b",'احكِ عن الفصل بفعلين مختلفين على الأقل في الماضي البسيط: [[was]]، [[went]]، [[made]]، [[met]]…'],
   ['\\b(?!more\\b|other\\b|rather\\b|another\\b)[a-z]{3,}er than\\b|\\bmore (?!big\\b|small\\b|cheap\\b|good\\b|bad\\b|nice\\b|old\\b|new\\b|bigger\\b|better\\b)[a-z]{4,} than\\b','قارن المدينة بمدينتك مقارنة صحيحة: [[bigger than]]، [[more expensive than]].'],
   ["\\b(?:how is|how are|how was|how were|how's|how about|what about|what is|what's|what are|are you|do you|did you|is your|is the|are the|when are|when will|when do|when is|where are|where is|where do|can you|will you|have you)\\b",'اسأل يوسف سؤالاً واحداً عن حياته: [[How is your new job?]]'],
   ['\\b(?:write soon|write back|best wishes|see you|take care|bye|love|your friend|regards|talk soon|miss you)\\b','اختم الرسالة: [[Write soon!]] أو [[Best wishes]].'],
   ['^(?!.*\\b(?:eated|goed|wented|buyed|maked|taked|seed|haved|comed|meeted|baddest|goodest|most good|most bad|most big|more good|more bad|more big|more small|more cheap|more bigger|more better|difficultest|expensivest|beautifulest|i has|was went|did went|didn\'t went)\\b)','راجع الصيغ الشاذة: [[ate]] لا [[eated]]، [[went]] لا [[goed]]، [[the worst]] لا [[the baddest]]، [[bigger]] لا [[more big]].']]}
 ]}

});
})();
