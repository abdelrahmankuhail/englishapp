var CONTENT=window.CONTENT=window.CONTENT||{eps:{},art:{},cast:{},tests:{}};
/* Season B1 — عمل ودراسة (b1e1–b1e8). */

Object.assign(CONTENT.cast,{
 f:{name:'السيدة غرانت',en:'Ms Grant',body:'#3D405B',hair:'#E8EEF5',skin:'#D9A77F',style:'bun',voice:'airy'}
});

Object.assign(CONTENT.art,{
 'b1:laptop':function(){return '<svg viewBox="0 0 100 100" aria-hidden="true">'+
  '<rect x="18" y="20" width="64" height="44" rx="4" fill="#3D405B"/><rect x="23" y="25" width="54" height="34" fill="#9CC3D5"/>'+
  '<rect x="29" y="31" width="26" height="4" rx="2" fill="#FFFFFF"/><rect x="29" y="39" width="38" height="4" rx="2" fill="#FFFFFF"/><rect x="29" y="47" width="18" height="6" rx="2" fill="#81B29A"/>'+
  '<path d="M8 68 H92 L86 78 H14 Z" fill="#3D5A80"/><rect x="42" y="68" width="16" height="3" rx="1.5" fill="#E8EEF5"/></svg>';},
 'b1:phone':function(){return '<svg viewBox="0 0 100 100" aria-hidden="true">'+
  '<rect x="30" y="8" width="40" height="84" rx="8" fill="#3D405B"/><rect x="34" y="16" width="32" height="62" rx="2" fill="#9CC3D5"/>'+
  '<rect x="38" y="22" width="24" height="10" rx="3" fill="#FFFFFF"/>'+
  '<rect x="38" y="36" width="10" height="10" rx="2" fill="#81B29A"/><rect x="52" y="36" width="10" height="10" rx="2" fill="#C9627A"/>'+
  '<rect x="38" y="50" width="10" height="10" rx="2" fill="#F2C230"/><rect x="52" y="50" width="10" height="10" rx="2" fill="#B8B3D9"/>'+
  '<circle cx="50" cy="85" r="3.5" fill="#E8EEF5"/></svg>';},
 'b1:badge':function(){return '<svg viewBox="0 0 100 100" aria-hidden="true">'+
  '<path d="M30 4 L46 40 M70 4 L54 40" stroke="#3D5A80" stroke-width="6" stroke-linecap="round" fill="none"/>'+
  '<rect x="44" y="35" width="12" height="9" rx="2" fill="#3D405B"/>'+
  '<rect x="22" y="42" width="56" height="52" rx="6" fill="#E8EEF5"/><path d="M22 48 Q22 42 28 42 H72 Q78 42 78 48 V55 H22 Z" fill="#81B29A"/>'+
  '<circle cx="50" cy="66" r="7" fill="#3D405B"/><path d="M37 87 Q37 75 50 75 Q63 75 63 87 Z" fill="#3D405B"/></svg>';},
 'b1:chart':function(){return '<svg viewBox="0 0 100 100" aria-hidden="true">'+
  '<rect x="24" y="74" width="5" height="22" fill="#8C5A3C" transform="rotate(12 26 74)"/><rect x="71" y="74" width="5" height="22" fill="#8C5A3C" transform="rotate(-12 74 74)"/>'+
  '<rect x="10" y="12" width="80" height="64" rx="3" fill="#E8EEF5"/><rect x="10" y="12" width="80" height="7" fill="#3D405B"/>'+
  '<rect x="22" y="50" width="12" height="18" fill="#9CC3D5"/><rect x="40" y="40" width="12" height="28" fill="#81B29A"/><rect x="58" y="28" width="12" height="40" fill="#3D5A80"/>'+
  '<rect x="18" y="68" width="62" height="2.5" fill="#3D405B"/><circle cx="78" cy="28" r="4" fill="#C9627A"/></svg>';},
 'b1:lantern':function(){return '<svg viewBox="0 0 100 100" aria-hidden="true">'+
  '<rect x="49" y="2" width="2" height="16" fill="#3D405B"/><rect x="40" y="16" width="20" height="6" rx="2" fill="#3D405B"/>'+
  '<ellipse cx="50" cy="52" rx="28" ry="32" fill="#C9627A"/><ellipse cx="50" cy="52" rx="11" ry="27" fill="#F2C230" opacity="0.55"/>'+
  '<path d="M25 42 H75 M24 54 H76 M27 66 H73" stroke="#FFFFFF" stroke-width="1.5" opacity="0.5"/>'+
  '<rect x="42" y="82" width="16" height="6" rx="2" fill="#3D405B"/><rect x="49" y="88" width="2" height="10" fill="#F2C230"/></svg>';},
 'b1:books':function(){return '<svg viewBox="0 0 100 100" aria-hidden="true">'+
  '<rect x="16" y="66" width="68" height="16" rx="2" fill="#3D5A80"/><rect x="16" y="66" width="8" height="16" fill="#3D405B"/><rect x="30" y="72" width="48" height="2.5" fill="#E8EEF5"/>'+
  '<rect x="22" y="48" width="60" height="16" rx="2" fill="#81B29A"/><rect x="74" y="48" width="8" height="16" fill="#5E9C7F"/><rect x="28" y="54" width="40" height="2.5" fill="#E8EEF5"/>'+
  '<rect x="18" y="30" width="58" height="16" rx="2" fill="#C9627A"/><rect x="18" y="30" width="8" height="16" fill="#B8B3D9"/><rect x="32" y="36" width="38" height="2.5" fill="#E8EEF5"/>'+
  '<rect x="10" y="82" width="80" height="5" rx="2" fill="#8C5A3C"/></svg>';}
});

Object.assign(CONTENT.eps,{

/* ===================== B1 · EPISODE 1 ===================== */
b1e1:{id:'b1e1',n:1,section:'adult',lvl:'B1',title:'مقابلة التدريب',
 blurb:'مقابلة لتدريب عملي في شركة تصميم صغيرة: تتحدث عن خبراتك ونقاط قوتك.',
 hero:{left:'a',right:'f',lm:'smile',rm:'smile',b1:"Good luck!",b2:"Please, sit down.",label:'السيدة غرانت تجري المقابلة، وسارة تشجّعك'},
 skills:[['أن تتحدث عن تجاربك',"I've worked in a café."],['أن تسأل عن الخبرة','Have you ever used Photoshop?'],['أن تميّز بين for و since','for two years / since 2023'],['أن تذكر نقاط قوتك',"I'm good at working in a team."]],
 tease:'في الصباح التالي يرنّ هاتفك: «مبروك، حصلت على التدريب! نراك يوم الاثنين في التاسعة.» ما القواعد التي ستشرحها السيدة غرانت في يومك الأول؟',
 steps:[
 {t:'reply',ctx:'قبل المقابلة بساعة، تتدرّب مع سارة في المقهى. هي تؤدي دور المديرة.',q:'كيف تجيب سارة؟',who:'a',mood:'smile',
  en:'Have you ever worked in a team?',
  opts:['Yes, I have. I worked in a team at the café last year.','Yes, I did. I work in a team at the café since last year.','Yes, I have ever worked in a team at the café.'],a:0,
  react:{mood:'smile',en:'Great answer! Short, then a detail.',ar:'إجابة رائعة! جواب قصير ثم تفصيل.'},
  hint:'سؤال [[Have you ever…?]] جوابه القصير [[Yes, I have]] وليس [[Yes, I did]]. ولا نستخدم [[ever]] في الجملة المثبتة.',
  ok:'نجيب بـ [[I have]] أولاً، ثم نذكر التفصيل بالماضي البسيط لأن له وقتاً محدداً: [[last year]].'},

 {t:'guess',ctx:'سارة تعطيك نصيحة أخيرة قبل أن تذهب.',q:'ماذا قالت سارة؟',who:'a',mood:'',
  en:"Don't just say you're creative. Give an example.",
  opts:['لا تكتفِ بقول إنك مبدع، بل أعطِ مثالاً.','لا تقل إنك مبدع لأن ذلك غير صحيح.','قل إنك مبدع ثم انتظر السؤال التالي.'],a:0,
  hint:'[[just]] هنا معناها «فقط/مجرد»، و[[Give an example]] طلب واضح.',
  ok:'نصيحة ذهبية للمقابلات: كل صفة تذكرها تحتاج دليلاً قصيراً.'},

 {t:'listen',ctx:'في مكتب الشركة، تنتظر دورك. السيدة غرانت تقابل عمر قبلك لوظيفة دعم تقني بدوام جزئي.',key:'l',label:'مقابلة عمر',
  lines:[
   {who:'f',en:'So, Omar, how long have you studied computer science?'},
   {who:'b',en:"I've studied it for two years. Before that, I studied in Amman."},
   {who:'f',en:'And have you ever worked in IT support?'},
   {who:'b',en:"Yes, I have. I've worked at the university help desk since last September."},
   {who:'f',en:"What's the hardest problem you've solved?"},
   {who:'b',en:'Once, all the printers stopped working before the exams. I found the problem in an hour.'},
   {who:'f',en:'Impressive. And why do you want to work here?'},
   {who:'b',en:"I've always liked design, and I want real experience in a small team."}],
  qs:[
   {q:'How long has Omar studied computer science?',opts:['For two years.','Since last September.','For one year.'],a:0,
    why:"قال عمر: [[I've studied it for two years.]] أما [[since last September]] فهي عن عمله في مكتب المساعدة."},
   {q:'Where does Omar work now?',opts:['At the university help desk.','At a small design studio in Amman.','In a computer shop.'],a:0,
    why:"[[I've worked at the university help desk since last September.]] المضارع التام مع [[since]] يعني أنه ما زال يعمل هناك."},
   {q:'What problem did Omar solve?',opts:['The printers stopped working.','A client lost some files.','The internet was very slow.'],a:0,
    why:'[[all the printers stopped working before the exams]]، ووجد عمر المشكلة في ساعة.'}]},

 {t:'match',ctx:'كلمات تسمعها كثيراً في المقابلات.',q:'طابق كل عبارة بمعناها',key:'m',label:'كلمات المقابلة',
  pairs:[['experience','خبرة'],['strength','نقطة قوة'],['internship','تدريب عملي'],['deadline','الموعد النهائي للتسليم']],
  ok:'[[strength]] نقطة قوة، وعكسها [[weakness]] نقطة ضعف.'},

 {t:'reply',ctx:'دورك الآن. تدخل مكتب السيدة غرانت وتجلس أمامها.',q:'كيف تجيب؟',who:'f',mood:'',
  en:'How long have you studied design?',
  opts:["I've studied design for two years.","I've studied design since two years.",'I study design for two years.'],a:0,
  react:{mood:'smile',en:'Two years. Good, that helps.',ar:'سنتان. جيد، هذا مفيد.'},
  hint:'[[since]] تأتي مع نقطة بداية ([[2024]]، [[last year]]، [[Monday]])، و[[for]] مع مدة ([[two years]]، [[six months]]). والمضارع البسيط [[I study]] لا يعبّر عن مدة مستمرة حتى الآن.',
  ok:'المضارع التام + [[for]] + مدة: شيء بدأ في الماضي وما زال مستمراً. خطأ شائع: [[since two years]].'},

 {t:'build',ctx:'السيدة غرانت تسأل عن البرامج التي تعرفها. أجبها بالمضارع التام.',key:'b',label:'منذ 2023',who:'f',say:'Which design programs have you used?',
  words:['I','have','used','Photoshop','since','2023','for','did','use'],
  answer:'I have used Photoshop since 2023',show:'I have used Photoshop since 2023.',
  hint:'الفاعل ثم [[have]] ثم التصريف الثالث للفعل. 2023 نقطة بداية، فأيّ الكلمتين تناسبها؟ هناك ثلاث كلمات زائدة.',
  ok:'[[have + used]]: بدأ في الماضي ومستمر حتى الآن. و[[since]] لأن 2023 نقطة بداية.'},

 {t:'type',ctx:'السيدة غرانت تسأل عن تجربة سابقة. أجب بجواب قصير صحيح.',key:'w',label:'جواب قصير',who:'f',say:'Have you ever designed a logo?',
  good:['yes i have','yes i have designed a logo','yes i have designed a logo before','yes i have designed a few logos','yes i have designed some logos','yes i have designed two logos','yes i have designed three logos',"no i haven't","no i have not","no i haven't designed a logo","no i've never designed a logo",'no i have never designed a logo',"no i haven't designed one","no not yet","no i haven't yet","yes i've designed a logo","yes i've designed a logo before","yes i've designed a few logos","yes i've designed one","yes i have designed one","yes i have designed logos","yes i've designed logos","no i have not designed a logo","no i've never designed one","no i have never designed one","no i havent","no never","no i never have","no i have never","no i've never","yes i have once","yes i have twice","yes i have a few times","yes i have many times"],
  answer:'Yes, I have.',
  ok:'جواب قصير ثم تفصيل: [[Yes, I have. I designed one for a café last year.]]',
  hints:[
   ["^yes i'?ve$","في الجواب القصير لا نختصر: قل [[Yes, I have.]] وليس [[Yes, I've.]]"],
   ["\\byes i did\\b|\\bno i didn'?t\\b",'السؤال بـ [[Have you…?]] فالجواب بـ [[have]] أو [[haven\'t]]، لا بـ [[did]].'],
   ['\\bi have ever\\b|\\bi\'?ve ever\\b','لا نستخدم [[ever]] في الجملة المثبتة. قل [[I have]] أو [[I have designed…]].'],
   ["\\b(?:i have|i'?ve) design\\b",'بعد [[have]] نحتاج التصريف الثالث: [[designed]].'],
   ['\\byes i designed\\b','الفكرة صحيحة، لكن ابدأ بالجواب القصير المناسب: [[Yes, I have.]]'],
   ['\\byes\\b(?!.*\\b(?:have|i\'?ve)\\b)','أكمل الجواب القصير بالفعل المساعد: [[Yes, I …]]']],
  hint0:'ابدأ بجواب قصير يناسب سؤال [[Have you ever…?]]: نعم أو لا مع الفعل المساعد.'},

 {t:'reply',ctx:'السؤال الصعب: السيدة غرانت تسأل عن نقطة ضعفك.',q:'أيّ جواب هو الأذكى؟',who:'f',mood:'',
  en:"What's your biggest weakness?",
  opts:['Sometimes I spend too long on details, so now I set time limits.',"I don't have any weaknesses. I'm good at everything I do.",'My weakness is that I work too perfect, so I check everything twice.'],a:0,
  react:{mood:'smile',en:'Honest, and you have a plan. I like that.',ar:'جواب صادق، ومعك خطة. يعجبني ذلك.'},
  hint:'المُقابِل يريد صدقاً وحلاً. «ليس لديّ نقاط ضعف» يبدو غير صادق، و[[work too perfect]] خطأ لغوي (الصحيح [[I\'m a perfectionist]]).',
  ok:'الصيغة الناجحة: ضعف حقيقي صغير + ما تفعله لتحسينه: [[so now I…]].'},

 {t:'speak',ctx:'السيدة غرانت تطلب منك أن تذكر نقطة قوة واحدة مع دليل.',q:'قل الجملة بصوت واضح',key:'k',label:'نقطة قوتك',
  model:"I'm good at working in a team, and I've worked on three group projects.",
  note:'بعد [[good at]] يأتي الفعل مع [[ing]]: [[good at working]]، لا [[good at work]]. وانطق [[I\'ve]] سريعاً: «آيڤ».',
  need:[["\\bi'?m good at\\b|\\bi am good at\\b",'ابدأ بـ [[I\'m good at]].'],['\\bgood at working\\b','بعد [[at]] يأتي الفعل بـ ing: [[working]].'],["\\bi'?ve worked\\b|\\bi have worked\\b",'اذكر خبرتك بالمضارع التام: [[I\'ve worked]].']]},

 {t:'chat',ctx:'الأسئلة الأخيرة في المقابلة. السيدة غرانت تبتسم وتنتظر.',q:'أكمل المقابلة',sub:'أخبرها منذ متى تدرس هنا، ثم اذكر تجربة مررت بها، ثم قل ما الذي تجيده.',
  bot:{who:'f',goal:'Answer interview questions with the present perfect (for/since, ever) and describe a strength.',
   start:['So, tell me. How long have you studied in this city?','إذن، أخبرني: منذ متى تدرس في هذه المدينة؟'],
   stages:[
    {id:'howlong',label:'قل منذ متى',accept:"^(?!.*\\bsince (?:about |almost |nearly |over |just )?(?:a few|a couple of|a|an|one|two|three|four|five|six|seven|eight|nine|ten|several|many|\\d+) (?:years?|months?|weeks?|days?)(?! ago)\\b)(?!(?!.*\\b(?:i'?ve|i have)\\b).*\\bi(?:'m)? (?:study|studying|live|living|work|working)\\b.*\\b(?:for|since)\\b).*(?:\\b(?:i'?ve|i have)\\b.*\\b(?:for|since)\\b|\\b(?:for|since) (?:about |almost |nearly |over |just )?(?:a|an|one|two|three|four|five|six|seven|eight|nine|ten|several|many|\\d+|last|the|january|february|march|april|may|june|july|august|september|october|november|december)\\b)",
     reply:'That\'s great. And have you ever worked on a real project with a client?',reply_ar:'رائع. وهل سبق أن عملت على مشروع حقيقي مع عميل؟',
     hint:'استخدم [[I have studied here for…]] مع مدة، أو [[since…]] مع نقطة بداية.',
     example:'I have studied here for two years.',after:'ممتاز! [[for]] مع المدة، و[[since]] مع نقطة البداية.'},
    {id:'ever',label:'اذكر تجربة',accept:"\\b(?:i'?ve|i have|i haven'?t|i have not)\\b|\\bnever\\b|\\bnot yet\\b",
     reply:'Interesting! And what are you good at?',reply_ar:'مثير للاهتمام! وما الذي تجيده؟',
     hint:'أجب بـ [[Yes, I have.]] أو [[No, I haven\'t.]] ثم أضف تفصيلاً.',
     example:'Yes, I have. I designed a menu for a café last year.'},
    {id:'strength',label:'اذكر نقطة قوة',accept:"\\b(?:good at|great at|my strength|skilled|i can|(?:i'?m|i am) (?:very |quite |really )?(?:creative|organised|organized|patient|hard working|hardworking|careful|reliable|friendly|fast|quick|calm|a good))\\b",
     reply:'Thank you. I think you\'ll fit in well here. We\'ll call you tomorrow!',reply_ar:'شكراً. أظن أنك ستنسجم معنا جيداً. سنتصل بك غداً!',
     hint:'اذكر شيئاً تجيده: [[I\'m good at…]] ثم دليلاً قصيراً.',
     example:"I'm good at working in a team.",after:'رائع! أنهيت مقابلة كاملة بالإنجليزية.'}]}}
 ]},

/* ===================== B1 · EPISODE 2 ===================== */
b1e2:{id:'b1e2',n:2,section:'adult',lvl:'B1',title:'أول يوم في العمل',
 blurb:'يومك الأول في الشركة: السيدة غرانت تشرح القواعد، وتتعلم الفرق بين must و have to و don\'t have to و mustn\'t.',
 hero:{left:'f',right:'c',lm:'wave',rm:'smile',b1:"Wear your badge.",b2:"Yes, of course!",label:'السيدة غرانت تشرح قواعد العمل، ولينا تبتسم'},
 skills:[['أن تفهم القواعد الإلزامية','You must wear your badge.'],['أن تقول ما هو غير ضروري',"You don't have to wear a suit."],['أن تميّز الممنوع',"You mustn't share client files."],['أن تسأل عن القواعد','Do I have to…?']],
 tease:'بعد أسبوع، يرنّ هاتف المكتب والسيدة غرانت في اجتماع. على الخط عميل غير راضٍ أبداً… ماذا ستقول له؟',
 steps:[
 {t:'reply',ctx:'الاثنين، التاسعة إلا عشر دقائق. السيدة غرانت تستقبلك عند الباب.',q:'كيف تردّ؟',who:'f',mood:'wave',
  en:"Welcome! You're early. That's a good start.",
  opts:["Thank you! I didn't want to be late on my first day.",'Thank you! I must to be early on my first day at work.',"You're welcome! I'm here since 8:30 this morning."],a:0,
  react:{mood:'smile',en:'Good attitude. Come in!',ar:'روح جميلة. تفضّل بالدخول!'},
  hint:'بعد [[must]] يأتي الفعل مباشرة بلا [[to]]. و[[You\'re welcome]] ردّ على الشكر لا على المديح، و[[I\'m here since]] تحتاج المضارع التام: [[I\'ve been here since]].',
  ok:'المديح نردّ عليه بـ [[Thank you!]] ثم جملة قصيرة لطيفة.'},

 {t:'pick',ctx:'السيدة غرانت تعطيك شيئاً صغيراً قبل أن تدخل.',q:'ماذا أعطتك؟',key:'p',label:'أول شيء',who:'f',
  en:'This is your badge. You must wear it in the building at all times.',
  opts:[{art:'b1:badge',label:'بطاقة الدخول'},{art:'b1:laptop',label:'حاسوب محمول'},{art:'b1:phone',label:'هاتف'}],a:0,
  hint:'[[badge]] شيء تلبسه في المبنى. أيّ هذه الأشياء يُلبس؟',
  ok:'[[must]] = يجب: قاعدة مهمة تضعها المديرة. [[at all times]] = في كل الأوقات.',listen:false},

 {t:'read',ctx:'على مكتبك رسالة ترحيب من السيدة غرانت. اقرأها جيداً.',key:'r',label:'دليل المكتب',
  title:'Welcome to Brightline Studio',
  passage:"Welcome to the team! Here are a few things you need to know before you start.\n\nWorking hours: Our day starts at 9:00 and finishes at 5:30. You don't have to arrive exactly at nine, but you must be at your desk by 9:30 for the morning meeting. On Fridays, you can work from home.\n\nSecurity: You must wear your badge in the building. You mustn't share client files with anyone outside the company, not even with friends who work in design.\n\nClothes: We are a relaxed office, so you don't have to wear a suit. Smart casual clothes are fine.\n\nBreaks: You have to take a one-hour lunch break. Please don't eat at your desk if you are using a company laptop.\n\nIf you have any questions, ask Lina. She has worked here for four years and knows everything!\n\nMs Grant",
  gloss:[['badge','بطاقة تعريف'],['smart casual','لباس أنيق غير رسمي'],['client','عميل'],['break','استراحة']],
  qs:[
   {q:'When must you be at your desk?',opts:['By 9:30.','At exactly 9:00.','At 5:30.'],a:0,
    why:"النص يقول: [[you must be at your desk by 9:30 for the morning meeting]]. أما الوصول في التاسعة تماماً فـ [[You don't have to]]: غير ضروري."},
   {q:"What does \"You don't have to wear a suit\" mean?",opts:['A suit is not necessary.','A suit is not allowed.','You must wear a suit on Fridays.'],a:0,
    why:"[[don't have to]] = ليس ضرورياً لكنه مسموح. أما المنع فهو [[mustn't]]. خطأ شائع لأن «لا يجب» في العربية تحتمل المعنيين."},
   {q:'Which of these is NOT allowed?',opts:['Sharing client files with a designer friend.','Working from home on a Friday morning.','Arriving at 9:15 instead of exactly at nine.'],a:0,
    why:"[[You mustn't share client files with anyone outside the company, not even with friends who work in design.]]"},
   {q:'Why should you ask Lina your questions?',opts:['She has worked there for a long time.','She is the manager.','She started on the same day as you.'],a:0,
    why:'[[She has worked here for four years and knows everything!]]'}]},

 {t:'match',ctx:'أربع عبارات صغيرة، لكن الفرق بينها كبير!',q:'طابق كل عبارة بمعناها',key:'m',label:'أفعال الالتزام',
  pairs:[['must','يجب (قاعدة أو أمر مهم)'],['have to','يلزم (التزام بسبب ظرف)'],["don't have to",'ليس ضرورياً'],["mustn't",'ممنوع']],
  ok:"احفظ هذا الفرق جيداً: [[don't have to]] = لك الخيار، [[mustn't]] = لا خيار، ممنوع."},

 {t:'guess',ctx:'لينا ترافقك إلى مكتبك وتهمس لك بنصيحة.',q:'ماذا قالت لينا؟',who:'c',mood:'smile',
  en:"You don't have to stay late, but Ms Grant notices when people help each other.",
  opts:['ليس عليك أن تبقى لوقت متأخر، لكن السيدة غرانت تلاحظ من يساعد الآخرين.','ممنوع أن تبقى لوقت متأخر، والسيدة غرانت تلاحظ من يبقى في المكتب بعد العمل.','يجب أن تبقى لوقت متأخر، لأن السيدة غرانت تلاحظ من يساعد الآخرين.'],a:0,
  hint:"[[don't have to]] لا تعني المنع، بل تعني أن الأمر اختياري.",
  ok:'[[notices]] = تلاحظ. و[[help each other]] = يساعد بعضهم بعضاً.'},

 {t:'reply',ctx:'لينا تنظر إليك: «هل عندك أسئلة؟»',q:'اسأل لينا سؤالاً صحيحاً',who:'c',mood:'',
  en:'Any questions about the rules?',
  opts:['Yes. Do I have to bring my own laptop?','Yes. Do I must bring my own laptop?','Yes. Must I to bring my own laptop?'],a:0,
  react:{mood:'smile',en:"No, you don't. The company gives you one.",ar:'لا، ليس ضرورياً. الشركة تعطيك حاسوباً.'},
  hint:'مع [[have to]] نسأل بـ [[Do I have to…?]]. أما [[must]] فلا يأتي معه [[do]] ولا [[to]].',
  ok:'[[Do I have to…?]] أكثر طبيعية في الكلام اليومي من [[Must I…?]].'},

 {t:'build',ctx:'السيدة غرانت تمرّ بمكتبك وتذكّرك بالقاعدة الأهم.',key:'b',label:'قاعدة المنع',who:'f',say:'Remember the most important rule!',
  words:['You',"mustn't",'share','client','files','outside','the','company',"don't",'to'],
  answer:"You mustn't share client files outside the company",show:"You mustn't share client files outside the company.",
  hint:'هذه قاعدة منع. أيّ الكلمتين تعني «ممنوع»؟ وبعدها الفعل مباشرة بلا [[to]].',
  ok:"[[mustn't]] + فعل = ممنوع. وتُنطق «مَسِنْت» بلا t في الوسط."},

 {t:'type',ctx:'في الاستراحة، عمر يرسل لك سؤالاً عن عملك الجديد. أجبه: البدلة ليست ضرورية.',key:'w',label:'ليس ضرورياً',who:'b',say:'So, do you have to wear a suit at your new job?',
  good:["no i don't","no i don't have to","no i don't have to wear a suit","no i do not have to wear a suit","no i don't have to wear one","no i don't need to wear a suit","no we don't have to wear a suit","no we don't have to","no i do not","no i don't have to wear a suit at work"],
  answer:"No, I don't have to wear a suit.",
  ok:'صحيح! البدلة مسموحة لكنها غير ضرورية، فنقول [[don\'t have to]].',
  hints:[
   ["\\bmustn'?t\\b|\\bmust not\\b","[[mustn't]] تعني «ممنوع»! البدلة ليست ممنوعة، بل غير ضرورية: [[don't have to]]."],
   ["\\b(?:don'?t|do not) must\\b","لا نقول [[don't must]]. استخدم [[don't have to]]."],
   ["\\bhaven'?t to\\b","قل [[don't have to]]، فهي الصيغة الطبيعية اليوم."],
   ["\\b(?:don'?t|do not) have wear\\b|\\bhave to wearing\\b","تذكّر الصيغة: [[don't have to + wear]]."],
   ['\\bdont\\b',"اكتب الفاصلة العليا: [[don't]]."]],
  hint0:'البدلة ليست ممنوعة، لكنها غير ضرورية. ابدأ بـ [[No, I…]]'},

 {t:'speak',ctx:'السيدة غرانت أعطتك مهمة. تريد أن تعرف إن كانت مستعجلة.',q:'اسأل بصوت واضح',key:'k',label:'اسأل مديرتك',
  model:'Excuse me, do I have to finish this today?',
  note:'في الكلام السريع تُنطق [[have to]] «هافْتَ» بصوت f، لا v. والضغط على [[today]] في آخرها: to-<b>day</b>.',
  need:[['\\bdo i have to\\b','اسأل بـ [[Do I have to…?]].'],['\\bfinish\\b','اذكر الفعل [[finish]].'],['\\btoday\\b','أنهِ السؤال بـ [[today]].']]},

 {t:'chat',ctx:'نهاية اليوم الأول. السيدة غرانت تسألك ماذا تعلمت.',q:'لخّص القواعد',sub:'اذكر شيئاً يجب أن تفعله، ثم شيئاً ليس ضرورياً، ثم شيئاً ممنوعاً.',
  bot:{who:'f',goal:"Tell Ms Grant one thing you must do, one thing you don't have to do, and one thing you mustn't do.",
   start:['So, what have you learned about our rules today?','إذن، ماذا تعلّمت عن قواعدنا اليوم؟'],
   stages:[
    {id:'must',label:'شيء إلزامي',accept:"^(?!.*\\b(?:don'?t|do not|mustn'?t|must not)\\b).*\\b(?:must|have to|has to|need to)\\b",
     reply:"Exactly. And is there anything you don't have to do?",reply_ar:'بالضبط. وهل هناك شيء ليس ضرورياً أن تفعله؟',
     hint:'اذكر قاعدة إلزامية بـ [[I must…]] أو [[I have to…]].',
     example:'I must wear my badge in the building.'},
    {id:'dont',label:'شيء غير ضروري',accept:"\\b(?:don'?t|do not|dont) (?:have|need) to\\b|\\bneedn'?t\\b",
     reply:"Right, we're quite relaxed here. And what mustn't you do?",reply_ar:'صحيح، نحن مرنون هنا. وما الممنوع؟',
     hint:"اذكر شيئاً غير ضروري: [[I don't have to…]].",
     example:"I don't have to wear a suit."},
    {id:'mustnt',label:'شيء ممنوع',accept:"\\b(?:mustn'?t|must not|not allowed|can'?t|cannot|shouldn'?t)\\b",
     reply:"Perfect. You've learned the most important rules. See you tomorrow!",reply_ar:'ممتاز. تعلّمت أهم القواعد. أراك غداً!',
     hint:"اذكر الشيء الممنوع: [[I mustn't…]].",
     example:"I mustn't share client files.",after:'أحسنت! استخدمت الصيغ الأربع بمعانيها الصحيحة.'}]}}
 ]},

/* ===================== B1 · EPISODE 3 ===================== */
b1e3:{id:'b1e3',n:3,section:'adult',lvl:'B1',title:'عميل غاضب',
 blurb:'عميل غير راضٍ على الهاتف: تعتذر بأدب، وتطلب المعلومات بلطف، وتعرض حلاً.',
 hero:{left:'c',right:'e',lm:'',rm:'tired',b1:"I'm so sorry!",b2:"Please fix it.",label:'لينا تعتذر لنور على الهاتف وتعدها بحل'},
 skills:[['أن تطلب بأدب','Could you send me a photo?'],['أن تستخدم Would you mind','Would you mind waiting?'],['أن تعتذر باحتراف',"I'm really sorry about that."],['أن تعرض حلاً فورياً',"I'll call the printer now."]],
 tease:'يوم الجمعة، سام يدخل المقهى مبتسماً جداً: «لن تصدّق ماذا قالت لي مديرتي اليوم!»… هل تستطيع أن تنقل أخباره لأصدقائك؟',
 steps:[
 {t:'reply',ctx:'الأربعاء صباحاً. لينا تجيب على الهاتف، ثم تضع يدها على السماعة وتهمس لك.',q:'كيف تردّ على لينا؟',who:'c',mood:'',
  en:"It's the university. They're not happy about the posters. Can you take notes?",
  opts:["Sure. I'll get a pen.",'Sure. I get a pen.',"Sure. I'm going to getting a pen."],a:0,
  react:{mood:'smile',en:'Thanks!',ar:'شكراً!'},
  hint:'للعرض أو القرار الفوري نستخدم [[I\'ll]]. المضارع البسيط [[I get]] لا يُستخدم لعرض المساعدة، وبعد [[going to]] يأتي الفعل المجرد.',
  ok:'[[I\'ll…]] للعرض الفوري. ولاحظ تلطيف لينا: [[not happy]] بدل [[angry]].'},

 {t:'listen',ctx:'تكتب الملاحظات وأنت تسمع مكالمة لينا. على الخط نور من مكتب الفعاليات في الجامعة، والجامعة عميل لشركتكم.',key:'l',label:'مكالمة نور',
  lines:[
   {who:'e',en:"Hello, this is Noor from the university events office. I'm calling about our posters."},
   {who:'c',en:'Hello, Noor. This is Lina. How can I help?'},
   {who:'e',en:'The posters arrived this morning, but the date is wrong. It says the twelfth, not the twentieth!'},
   {who:'c',en:"I'm really sorry about that. Could you send me a photo of one of the posters?"},
   {who:'e',en:'Sure. But we need the correct posters by Thursday. The event is on Saturday.'},
   {who:'c',en:"I understand. I'll talk to our printer today, and I'll call you back before two o'clock."},
   {who:'e',en:'Would you mind sending me an email to confirm?'},
   {who:'c',en:"Not at all. I'll send it right away."}],
  qs:[
   {q:'What is the problem with the posters?',opts:['The date is wrong.','They arrived late.','They are the wrong colour.'],a:0,
    why:'قالت نور: [[the date is wrong. It says the twelfth, not the twentieth!]]'},
   {q:'When does Noor need the new posters?',opts:['By Thursday.','On Saturday.',"Before two o'clock today."],a:0,
    why:'[[we need the correct posters by Thursday. The event is on Saturday.]] السبت موعد الحدث، لا موعد الملصقات.'},
   {q:'What will Lina do first?',opts:['Talk to the printer.','Send new posters by post.','Visit Noor at the university.'],a:0,
    why:"[[I'll talk to our printer today, and I'll call you back before two o'clock.]]"}]},

 {t:'guess',ctx:'نور سألت: [[Would you mind sending me an email?]] ولينا أجابت:',q:'ماذا تعني إجابة لينا؟',who:'c',mood:'smile',
  en:"Not at all. I'll send it right away.",
  opts:['لا أمانع إطلاقاً، سأرسله فوراً.','لا، لن أرسله الآن.','ليس الآن، سأرسله لاحقاً.'],a:0,
  hint:'[[Would you mind…?]] تعني «هل تمانع؟»، فالجواب [[Not at all]] يعني «لا أمانع».',
  ok:'انتبه: الجواب بـ [[Yes]] على [[Would you mind…?]] يعني «نعم، أمانع»! لذلك نقول [[Not at all]] أو [[No problem]].'},

 {t:'reply',ctx:'الساعة الثانية والنصف. نور تتصل مرة ثانية، ولينا في اجتماع. تجيب أنت.',q:'أيّ ردّ هو الأفضل؟',who:'e',mood:'tired',
  en:"Hi, it's Noor again. Lina promised to call me before two. It's half past two!",
  opts:["I'm so sorry, Noor. Lina's in a meeting, but I'll check what's happening now.","Sorry, Noor, but it's not my problem. Lina is in a meeting, so call her later.",'Calm down, please. Why are you so angry? Lina is only in a meeting now.'],a:0,
  react:{mood:'',en:'Thank you. I really need an answer today.',ar:'شكراً. أحتاج حقاً إلى جواب اليوم.'},
  hint:'[[Calm down]] تزيد غضب العميل غالباً، و«ليست مشكلتي» تُنهي الثقة. الردّ الناجح: اعتذار + حل بـ [[I\'ll…]].',
  ok:'اعتذار + سبب قصير + وعد واضح. هكذا يهدأ العميل.'},

 {t:'build',ctx:'تحتاج من نور رقم الطلب. اطلبه بأكثر صيغة مهذبة.',key:'b',label:'طلب مهذب جداً',who:'e',say:'What do you need from me?',
  words:['Would','you','mind','sending','me','the','order','number','to','send'],
  answer:'Would you mind sending me the order number',show:'Would you mind sending me the order number?',
  hint:'بعد [[Would you mind]] يأتي الفعل بـ ing، لا [[to]] + فعل. هناك كلمتان زائدتان.',
  ok:'[[Would you mind + ing]] من أكثر الطلبات أدباً. خطأ شائع: [[Would you mind to send]].'},

 {t:'type',ctx:'نور تقول إن الحدث يوم السبت. اعرض عليها حلاً فورياً: أن تتصل بالمطبعة الآن.',key:'w',label:'اعرض حلاً',who:'e',say:'So what are you going to do about it?',
  good:["i'll call the printer now","i will call the printer now","i'll call the printer right now","i will call the printer right now","i'll phone the printer now","i will phone the printer now","i'll call the printer","i will call the printer","i'll call the printer immediately","i will call the printer immediately","i'll call the printer straight away","i'm going to call the printer now","i am going to call the printer now","i'll ring the printer now","i'll contact the printer now"],
  answer:"I'll call the printer now.",
  ok:'[[I\'ll + فعل]] = وعد أو قرار في اللحظة نفسها. العميل يسمع فيها التزاماً.',
  hints:[
   ['\\bi call\\b','[[I call]] تعني عادةً «أتصل دائماً». لعرض حل فوري قل [[I\'ll call]].'],
   ["\\bi'?m call\\b|\\bi am call\\b",'لا نجمع [[am]] مع الفعل المجرد. قل [[I\'ll call]].'],
   ["\\bi will to\\b|\\bi'll to\\b",'بعد [[will]] الفعل مباشرة بلا [[to]].'],
   ["\\bi'?ll calling\\b|\\bi will calling\\b",'بعد [[will]] الفعل المجرد: [[call]].'],
   ["^(?!.*\\b(?:i'?ll|i will|going to)\\b).*\\bprinter\\b",'ابدأ بـ [[I\'ll]] لتعرض حلاً فورياً.']],
  hint0:'اعرض الحل بـ [[I\'ll…]]: سأتصل بالمطبعة الآن.'},

 {t:'reply',ctx:'نور هدأت قليلاً، ولديها طلب أخير.',q:'كيف تردّ؟',who:'e',mood:'',
  en:'Could you also send me the invoice again?',
  opts:["Of course. I'll email it to you this afternoon.",'Yes, I could.','Of course. I email it to you yesterday afternoon.'],a:0,
  react:{mood:'smile',en:'Great, thank you.',ar:'ممتاز، شكراً لك.'},
  hint:'[[Could you…?]] هنا طلب، لا سؤال عن القدرة، فالجواب [[Yes, I could]] غريب. ردّ بـ [[Of course]] + [[I\'ll…]].',
  ok:'[[Could you…?]] = «هل يمكنك…؟» بمعنى «من فضلك افعل». الردّ الطبيعي: [[Of course]] أو [[Sure]].'},

 {t:'speak',ctx:'المطبعة وافقت على طباعة ملصقات جديدة. قل لنور الخبر.',q:'قل الجملة بصوت واضح',key:'k',label:'اعتذر وعِد',
  model:"I'm really sorry about that. I'll send you the new posters by Thursday.",
  note:'اضغط على [[really]] لتبدو صادقاً: <b>ري</b>-لي. وانطق [[Thursday]] بصوت «ث» في أولها لا «ت».',
  need:[['\\bsorry\\b','ابدأ بالاعتذار.'],["\\bi'?ll send\\b|\\bi will send\\b",'اعرض الحل بـ [[I\'ll send]].'],['\\bthursday\\b','اذكر الموعد: [[Thursday]].']]},

 {t:'rush',ctx:'قبل أن تتصل بنور، تحمّي لسانك: عبارات العمل التي تعلّمتها.',label:'جولة السرعة',sec:6,
  items:[
   {who:'f',en:"You mustn't share client files.",opts:['Of course. I understand.',"Great, I'll share them now."],a:0},
   {who:'e',en:'Could you send me a photo?',opts:["Sure, I'll send it right away.","No, I've never been there."],a:0},
   {who:'d',en:'Have you ever used Photoshop?',opts:["Yes, I've used it for two years.","I'm going to the café."],a:0},
   {who:'e',en:'Would you mind waiting a minute?',opts:['Not at all.',"Yes, I'd love to come!"],a:0},
   {who:'c',en:'The client is angry about the date.',opts:["Oh no. I'll call her now.","That's great news!"],a:0},
   {who:'f',en:'Can you start on Monday?',opts:["Yes, that's fine.",'Since last year.'],a:0},
   {who:'a',en:'I have a terrible headache.',opts:['You should go home and rest.','Nice to meet you.'],a:0}],
  ok:'هذه عبارات تعرفها. حين تقولها بسرعة، يبقى انتباهك للعميل لا للقواعد.'},

 {t:'chat',ctx:'الآن أنت من يتصل بنور ليخبرها بالحل.',q:'اتصل بنور',sub:'اعتذر، ثم اطلب منها شيئاً بأدب، ثم اعرض الحل بـ I\'ll.',
  bot:{who:'e',goal:"Apologise, make a polite request, and offer a solution with I'll.",
   start:['Hello, this is Noor. Do you have any news?','مرحباً، معك نور. هل من أخبار؟'],
   stages:[
    {id:'sorry',label:'اعتذر',accept:'\\b(?:sorry|apologi[sz]e|apologies)\\b',
     reply:"Thank you for saying that. So, what's the plan?",reply_ar:'شكراً لأنك قلت ذلك. إذن، ما الخطة؟',
     hint:'ابدأ باعتذار: [[I\'m really sorry about…]]',
     example:"I'm really sorry about the mistake, Noor."},
    {id:'request',label:'اطلب بأدب',accept:'\\b(?:could you|can you|would you mind|would you|please)\\b',
     reply:"Yes, I can see the new date in your email. The twentieth. That's correct.",reply_ar:'نعم، أرى التاريخ الجديد في رسالتك. العشرون. هذا صحيح.',
     hint:'اطلب منها شيئاً بأدب، مثل التحقق من التاريخ: [[Could you…?]] أو [[Would you mind…?]]',
     example:'Could you check the new date in my email?'},
    {id:'offer',label:'اعرض الحل',accept:"\\b(?:i'?ll|i will|we'?ll|we will|i'?m going to|we'?re going to)\\b",
     reply:'That\'s perfect. Thank you for fixing it so quickly!',reply_ar:'هذا ممتاز. شكراً لأنك أصلحت الأمر بهذه السرعة!',
     hint:'قل ماذا ستفعل: [[I\'ll bring…]] أو [[We\'ll send…]].',
     example:"I'll bring the new posters to your office on Thursday morning.",after:'أحسنت! اعتذار + طلب مهذب + حل واضح: هذه خدمة عملاء احترافية.'}]}},

 {t:'write',ctx:'بعد أسبوع، تصل رسالة غاضبة من عميل آخر. لينا في إجازة، وعليك أنت أن تردّ.',key:'x',label:'ردّ على عميل',
  task:'اكتب ردّاً بالبريد الإلكتروني (50 إلى 90 كلمة). اعتذر، واطلب منه شيئاً تحتاجه بأدب، وقل ماذا ستفعل ومتى. اكتب بكلماتك، ولا تنسخ رسالته.',
  prompt:"Email from Karim Hassan, owner of Green Leaf Café:\n\n\"Hello, I received the 500 business cards today, but the phone number on them is wrong. The last two numbers are 47, not 74. I need the cards for an event next Monday.\"\n\nWrite a reply. In your email:\n- apologise for the mistake\n- politely ask him for one thing you need\n- say what you will do and when",
  min:50,max:90,
  rubric:['Apologises clearly and suitably for a client','Makes a polite request (Could you…? / Would you mind…?)','Offers a concrete solution with will and a time','Suitable greeting, closing and tone for a client email'],
  model:"Dear Mr Hassan,\n\nI'm really sorry about the mistake on your business cards. Could you send me a photo of one of the cards? I'd like to show it to our printer. I'll ask them to print 500 new cards today, and I'll bring them to your café on Friday afternoon, before your event.\n\nBest regards",
  checks:[['\\b(sorry|apologi[sz]e|apologies)\\b','ابدأ باعتذار واضح: [[I\'m really sorry about…]]'],["\\b(could you|would you mind|can you|would you)\\b",'اطلب منه شيئاً بأدب: [[Could you…?]] أو [[Would you mind…ing?]]'],["\\b(i'll|i will|we'll|we will)\\b",'قل ماذا ستفعل بـ [[I\'ll…]] أو [[We\'ll…]].'],['\\b(dear|hello|hi)\\b','ابدأ بتحية مناسبة: [[Dear Mr Hassan,]]']]}
 ]},

/* ===================== B1 · EPISODE 4 ===================== */
b1e4:{id:'b1e4',n:4,section:'adult',lvl:'B1',title:'أخبار سام',
 blurb:'سام يحكي ما حدث في عمله، وتنقل كلامه لأصدقائك بالكلام المنقول.',
 hero:{left:'d',right:'a',lm:'smile',rm:'smile',b1:"They loved me!",b2:"That's amazing!",label:'سام يحكي لسارة أخبار عمله بحماس'},
 skills:[['أن تنقل ما قاله شخص','He said that he was tired.'],['أن تستخدم told بشكل صحيح','She told me that…'],['أن تنقل سؤالاً','She asked if I wanted…'],['أن تغيّر الأزمنة عند النقل','is → was, will → would']],
 tease:'في المساء، سارة تتصل بك قلقة: «عندي خياران ولا أعرف ماذا أختار…» هل تستطيع أن تساعدها على اتخاذ القرار؟',
 steps:[
 {t:'reply',ctx:'الجمعة مساءً في المقهى. سام يدخل مبتسماً جداً. سام يعمل في مكتب استقبال مركز رياضي.',q:'كيف تردّ على سام؟',who:'d',mood:'smile',
  en:"You won't believe what happened at work today!",
  opts:['Really? What happened? Tell me!','Yes, I believe you. You never tell lies!',"I won't believe it."],a:0,
  react:{mood:'smile',en:"OK, sit down. It's a long story!",ar:'حسناً، اجلس. إنها قصة طويلة!'},
  hint:'[[You won\'t believe…]] تعبير حماسي يعني «لن تصدّق ما حدث!» ولا يحتاج جواباً حرفياً. الردّ الطبيعي: أن تسأل ماذا حدث.',
  ok:'[[Tell me!]] تُظهر اهتمامك وتشجّع المتكلم على الحكي.'},

 {t:'guess',ctx:'سام يبدأ القصة.',q:'ماذا قال سام؟',who:'d',mood:'smile',
  en:'My manager told me that she was really happy with my work.',
  opts:['مديرتي أخبرتني أنها سعيدة جداً بعملي.','مديرتي ستخبرني غداً إن كانت سعيدة بعملي.','أخبرتُ مديرتي أنني سعيد جداً بعملي.'],a:0,
  hint:'من الذي تكلم؟ [[My manager told me]]: المديرة هي المتكلمة، وسام هو السامع.',
  ok:'المديرة قالت: [[I am happy]]، وسام نقلها: [[she was happy]]. الزمن رجع خطوة إلى الماضي.'},

 {t:'listen',ctx:'سارة تصل، وسام يحكي القصة كاملة.',key:'l',label:'قصة سام',
  lines:[
   {who:'d',en:'So, at the end of my shift, my manager called me into her office.'},
   {who:'a',en:'Oh no! Were you worried?'},
   {who:'d',en:'A little! But she said that the customers loved me.'},
   {who:'a',en:"That's wonderful! What else did she say?"},
   {who:'d',en:'She told me that the weekend supervisor was leaving next month.'},
   {who:'a',en:'And?'},
   {who:'d',en:'She asked if I wanted the job. She said I would get a higher salary.'},
   {who:'a',en:'Did you say yes?'},
   {who:'d',en:'Not yet. I told her that I needed to think about my studies first.'}],
  qs:[
   {q:'Why did the manager call Sam into her office?',opts:['To give him good news.','Because a customer complained.','Because he was late.'],a:0,
    why:'قال سام: [[she said that the customers loved me]]، ثم عرضت عليه وظيفة.'},
   {q:'What did the manager offer Sam?',opts:["The weekend supervisor's job.",'A full-time job in another city.','A week off.'],a:0,
    why:'[[She told me that the weekend supervisor was leaving]] ثم [[She asked if I wanted the job.]]'},
   {q:'What did Sam answer?',opts:['He needed time to think about his studies.','He said yes immediately.','He said no because the salary was low.'],a:0,
    why:'[[I told her that I needed to think about my studies first.]]'}]},

 {t:'match',ctx:'كلمات من قصة سام.',q:'طابق كل عبارة بمعناها',key:'m',label:'كلمات العمل',
  pairs:[['shift','نوبة عمل'],['supervisor','مشرف'],['salary','راتب'],['customer','زبون']],
  ok:'[[customer]] زبون في متجر أو مركز، و[[client]] عميل لشركة خدمات، كما في الحلقة الماضية.'},

 {t:'reply',ctx:'في الطريق إلى البيت، تتصل بك لينا.',q:'انقل لها كلام سام',who:'c',mood:'',
  en:'So what did Sam say?',
  opts:['He told me that his manager offered him a new job.','He said me that his manager offered him a new job.','He told that his manager offered him a new job.'],a:0,
  react:{mood:'smile',en:'Wow! Good for him!',ar:'رائع! هنيئاً له!'},
  hint:'[[told]] يحتاج شخصاً بعده مباشرة: [[told me]]، [[told her]]. أما [[said]] فلا يأخذ شخصاً مباشرة، فلا نقول [[said me]]. خطأ شائع لأننا نقول بالعربية «قال لي».',
  ok:'القاعدة: [[say something]] لكن [[tell someone something]]. ويمكن أن تقول أيضاً: [[He said to me…]].'},

 {t:'build',ctx:'لينا تسأل: «وماذا سألته المديرة؟» السؤال الأصلي كان: [[Do you want the job?]]',key:'b',label:'سؤال منقول',who:'c',say:'What did his manager ask him?',
  words:['She','asked','him','if','he','wanted','the','job','does','want','do'],
  answer:'She asked him if he wanted the job',show:'She asked him if he wanted the job.',
  hint:'السؤال المنقول ليس سؤالاً: لا [[do/does]]، والترتيب عادي (فاعل ثم فعل)، والزمن يرجع إلى الماضي. هناك ثلاث كلمات زائدة.',
  ok:'[[Do you want the job?]] ← [[She asked him if he wanted the job.]] نستخدم [[if]] للأسئلة التي جوابها نعم أو لا.'},

 {t:'type',ctx:'سام قال لك: [[I will decide next week.]] سارة لم تسمع. اكتب لها ما قاله بالكلام المنقول، مع تغيير الزمن.',key:'w',label:'انقل الكلام',who:'a',say:'What did Sam say about his decision?',
  good:['he said that he would decide next week','he said he would decide next week','he said that he would decide the following week','he said he would decide the following week','he told me that he would decide next week','he told me he would decide next week','sam said that he would decide next week','sam said he would decide next week','sam told me that he would decide next week','sam told me he would decide next week','he told us that he would decide next week','he told us he would decide next week',"he said that he'd decide next week","he said he'd decide next week","he told me that he'd decide next week","he told me he'd decide next week","sam said that he'd decide next week","sam said he'd decide next week","sam told me that he'd decide next week","sam told me he'd decide next week",'he said that he would decide the next week','he said he would decide the next week','he told me that he would decide the following week','he told me he would decide the following week','sam said that he would decide the following week','sam said he would decide the following week',"he said that he'd decide the following week","he said he'd decide the following week"],
  answer:'He said that he would decide next week.',
  ok:'[[will]] ← [[would]]، و[[I]] ← [[he]]. هذان أهم تغييرين عند النقل.',
  hints:[
   ['\\bsaid (?:me|us)\\b','لا نقول [[said me]]. قل [[He said that…]] أو [[He told me that…]].'],
   ["\\bi will\\b|\\bi'll\\b|\\bi would\\b",'في الكلام المنقول يتغير الضمير: [[I]] تصبح [[he]].'],
   ["\\bhe will\\b|\\bhe'll\\b",'قريب! في الكلام المنقول ترجع [[will]] خطوة إلى الماضي فتصبح [[would]].'],
   ['\\bwould decided\\b|\\bwould to\\b','بعد [[would]] يأتي الفعل المجرد: [[would decide]].'],
   ['\\btold that\\b','[[told]] يحتاج شخصاً بعده: [[told me that…]].']],
  hint0:'ابدأ بـ [[He said that he…]] وغيّر [[will]] إلى صيغتها الماضية.'},

 {t:'dialog',ctx:'بعد أسبوع، سارة ولينا تتحدثان عن سام في المكتبة.',q:'ماذا قرر سام، ولماذا؟',key:'d',label:'قرار سام',
  lines:[
   {who:'a',en:'Have you heard from Sam?',ar:'هل سمعتِ أخباراً من سام؟'},
   {who:'c',en:'Yes, he called me yesterday. He said he had accepted the job!',ar:'نعم، اتصل بي أمس. قال إنه قبل الوظيفة!'},
   {who:'a',en:'Really? But he told us that he was worried about his studies.',ar:'حقاً؟ لكنه أخبرنا أنه قلق على دراسته.'},
   {who:'c',en:'His manager said that he could work only on Saturdays during the exams.',ar:'مديرته قالت إنه يستطيع العمل أيام السبت فقط خلال الامتحانات.'},
   {who:'a',en:"That's perfect. I'm so happy for him.",ar:'هذا ممتاز. أنا سعيدة جداً من أجله.'}],
  opts:[{label:'قبل الوظيفة لأن المديرة سمحت له بالعمل أيام السبت فقط وقت الامتحانات.'},{label:'رفض الوظيفة لأنه قلق على دراسته.'},{label:'قبل الوظيفة وترك الجامعة.'}],a:0,
  hint:'ركّز على ما قالته المديرة في السطر الرابع.',
  ok:'لاحظ: [[can]] ← [[could]]. و[[He said he had accepted]]: الحدث الماضي يرجع خطوة أخرى. ستتعمق فيه في المستوى القادم.',
  err:'ليس هذا بالضبط. اقرأ السطرين الثاني والرابع مرة أخرى.'},

 {t:'clarify',ctx:'لينا ترسل لك رسالة صوتية عن احتفال سام بالعمل الجديد.',key:'q',label:'اسأل عن الموعد',who:'c',mood:'smile',en:"Sam's having a small party at his flat on Saturday to celebrate. Are you coming?",miss:'وقت البداية',ask:"\\b(what time|when does it (?:start|begin)|when will it (?:start|begin)|when is it|when (?:should|shall|do|can) (?:i|we) (?:come|arrive|get there|be there)|when (?:does|will) the party (?:start|begin)|how late|until when)\\b",reply:"From seven. Bring something to drink if you can!",reply_ar:'من السابعة. أحضر شيئاً للشرب إن استطعت!',example:'Sounds great! What time does it start?',hint:'الرسالة فيها اليوم والمكان. اسأل عن الساعة: [[What time…?]]',ok:'لم تكتفِ بالموافقة، بل سألت عن المعلومة الناقصة قبل أن تخطط لمسائك.'},
{t:'speak',ctx:'نور تسأل عن سام. أخبرها بصوتك.',q:'قل الجملة بصوت واضح',key:'k',label:'انقل الخبر',
  model:'Sam told me that he was going to be a supervisor.',
  note:'انطق [[told]] بـ d خفيفة في آخرها، و[[supervisor]] بالضغط على أولها: <b>سو</b>-بر-ڤاي-زر.',
  need:[['\\btold me\\b','استخدم [[told me]].'],['\\bhe was\\b','انقل الزمن إلى الماضي: [[he was]].'],['\\bsupervisor\\b','اذكر الوظيفة: [[supervisor]].']]},

 {t:'chat',ctx:'عمر كان مشغولاً ولم يسمع الأخبار بعد. يرسل لك: «ما أخبار سام؟»',q:'انقل الأخبار لعمر',sub:'أخبره ماذا قالت مديرة سام، ثم ماذا سألته، ثم ماذا قال سام.',
  bot:{who:'b',goal:"Report what Sam's manager said and asked, and what Sam answered, using reported speech.",
   start:['Hey! I heard Sam had big news. What happened?','مرحباً! سمعت أن عند سام أخباراً كبيرة. ماذا حدث؟'],
   stages:[
    {id:'said',label:'ماذا قالت المديرة',accept:'^(?!.*\\bsaid (?:me|him|us)\\b).*\\b(?:said|told (?:him|me|us|her|them))\\b',
     reply:'Nice! So what did she ask him?',reply_ar:'جميل! وماذا سألته؟',
     hint:'انقل ما قالته المديرة: [[His manager said that…]] أو [[She told him that…]].',
     example:'His manager said that the customers loved him.'},
    {id:'asked',label:'ماذا سألته',accept:'\\basked (?:him |me |her |them )?(?:if|whether|what|when|where|why|how|to)\\b',
     reply:'Wow! And what did Sam say?',reply_ar:'واو! وماذا قال سام؟',
     hint:'انقل السؤال: [[She asked him if…]]، بلا [[do]] وبترتيب الجملة العادي.',
     example:'She asked him if he wanted to be the weekend supervisor.'},
    {id:'answer',label:'ماذا قال سام',accept:'^(?!.*\\bsaid (?:me|him|us)\\b).*\\b(?:said|told|explained|answered|replied)\\b',
     reply:"That sounds like Sam. I'm really happy for him!",reply_ar:'هذا يشبه سام. أنا سعيد جداً من أجله!',
     hint:'انقل جواب سام: [[He said that he needed…]].',
     example:'He said that he needed to think about his studies.',after:'رائع! نقلت كلاماً وسؤالاً وجواباً كاملاً.'}]}}
 ]},

/* ===================== B1 · EPISODE 5 ===================== */
b1e5:{id:'b1e5',n:5,section:'adult',lvl:'B1',title:'قرارات',
 blurb:'سارة محتارة بين دورتين. تزن الخيارات معها بالشرط الأول، وتميّز بين will و going to.',
 hero:{left:'a',right:'c',lm:'tired',rm:'smile',b1:"Which course?",b2:"What do you like?",label:'سارة محتارة بين ورقتين، ولينا تساعدها'},
 skills:[['أن تتحدث عن نتيجة محتملة',"If I take this course, I'll learn faster."],['أن تتخذ قراراً فورياً',"OK, I'll call them now."],['أن تتحدث عن خطة مقررة',"I'm going to apply tomorrow."],['أن توازن بين خيارين','It\'s cheaper, but it takes longer.']],
 tease:'عطلة نهاية الأسبوع تقترب، والمدينة كلها تستعد لمهرجانها السنوي… ماذا تعرف عن تاريخه؟',
 steps:[
 {t:'reply',ctx:'سارة تجلس في المكتبة وأمامها ورقتان. تبدو متعبة.',q:'كيف تردّ على سارة؟',who:'a',mood:'tired',
  en:"I have to choose a course by Friday, and I can't decide.",
  opts:["Let's look at both options together. I'll help you.",'If you will choose quickly, you will feel better.',"You don't have to choose by Friday."],a:0,
  react:{mood:'smile',en:'Thanks! That would really help.',ar:'شكراً! هذا سيساعدني حقاً.'},
  hint:'بعد [[if]] في الشرط الأول لا نستخدم [[will]]. والخيار الثالث يناقض كلامها، فهي قالت [[I have to]].',
  ok:'عرض مساعدة فوري = [[I\'ll help you.]] و[[Let\'s…]] لاقتراح شيء نفعله معاً.'},

 {t:'read',ctx:'سارة تعطيك الورقتين: إعلانا دورتين في التسويق الرقمي.',key:'r',label:'الدورتان',
  title:'Two Ways to Study Digital Marketing',
  passage:"Option A: Intensive Course (3 months)\nClasses run from Monday to Friday, 9:00 to 4:00. The course costs 3,200 dollars and includes a four-week internship with a local company. Students who finish the course receive an advanced certificate. Because the timetable is full, most students cannot keep a part-time job.\n\nOption B: Evening Course (9 months)\nClasses take place on Tuesday and Thursday evenings, from 6:00 to 9:00, and some lessons are online. The course costs 1,800 dollars. There is no internship, but students complete a real project for a company of their choice. If you study in the evening, you will be able to keep your day job.\n\nBoth courses start on the first of June. Places are limited, so we recommend applying early. If you apply before the fifteenth of May, you will get a ten percent discount.",
  gloss:[['intensive','مكثّف'],['timetable','جدول المواعيد'],['certificate','شهادة'],['discount','خصم']],
  qs:[
   {q:'Which course includes an internship?',opts:['Option A.','Option B.','Both courses.'],a:0,
    why:'الدورة المكثفة [[includes a four-week internship]]، أما المسائية فـ [[There is no internship]].'},
   {q:'Sara wants to keep her job at the café. Which course is better for her?',opts:['Option B, because classes are in the evening.','Option A, because it is shorter.','Neither, because both are during the day.'],a:0,
    why:'[[If you study in the evening, you will be able to keep your day job.]] وفي المكثفة [[most students cannot keep a part-time job]].'},
   {q:'What will happen if Sara applies on the 10th of May?',opts:['She will pay less.','She will start earlier.','She will get a free internship.'],a:0,
    why:'[[If you apply before the fifteenth of May, you will get a ten percent discount.]] لاحظ الشرط الأول: [[If + apply, will get]].'}]},

 {t:'guess',ctx:'سارة تفكر بصوت عالٍ.',q:'ماذا قالت سارة؟',who:'a',mood:'',
  en:"If I take the intensive course, I'll have to leave my job at the café.",
  opts:['إذا أخذت الدورة المكثفة فسأضطر إلى ترك عملي في المقهى.','لو أخذت الدورة المكثفة لتركت عملي في المقهى منذ زمن.','أخذت الدورة المكثفة، ولهذا تركت عملي في المقهى.'],a:0,
  hint:'الجملة عن المستقبل المحتمل، ولم يحدث شيء بعد.',
  ok:'الشرط الأول: [[If + مضارع بسيط، will + فعل]]. يتحدث عن نتيجة حقيقية ومحتملة.'},

 {t:'match',ctx:'كلمات تحتاجها عندما تزن قراراً.',q:'طابق كل عبارة بمعناها',key:'m',label:'كلمات القرار',
  pairs:[['option','خيار'],['to weigh up','يوازن بين'],['advantage','ميزة'],['disadvantage','عيب']],
  ok:'[[Let\'s weigh up the advantages and disadvantages.]] = لنوازن بين المزايا والعيوب.'},

 {t:'reply',ctx:'سارة تسأل رأيك في الدورة المسائية.',q:'أيّ جملة صحيحة؟',who:'a',mood:'',
  en:'What will happen if I choose the evening course?',
  opts:["If you choose the evening course, you'll keep your job.",'If you will choose the evening course, you keep your job.','If you chose the evening course, you will keep your job.'],a:0,
  react:{mood:'smile',en:"True. And I'll still have money for rent.",ar:'صحيح. وسيبقى معي مال للإيجار.'},
  hint:'بعد [[if]] نستخدم المضارع البسيط [[choose]] لا [[will choose]]، و[[will]] مكانها في النتيجة. والخيار الثالث يخلط الماضي [[chose]] مع [[will]].',
  ok:'لأن الحدث في المستقبل يظن كثيرون أن [[will]] لازمة بعد [[if]]، لكن الإنجليزية تكتفي بالمضارع البسيط.'},

 {t:'build',ctx:'أكمل نصيحتك لسارة عن الدورة المكثفة.',key:'b',label:'شرط ونتيجة',who:'a',say:'And if I choose the intensive course?',
  words:['If','you','finish','the','internship','you','will','get','real','experience','finished','gets'],
  answer:'If you finish the internship you will get real experience',show:'If you finish the internship, you will get real experience.',
  hint:'بعد [[If]] المضارع البسيط، ثم [[will]] في النتيجة. هناك كلمتان زائدتان.',
  ok:'عندما يبدأ الشرط بـ [[If]] نضع فاصلة قبل النتيجة.'},

 {t:'dialog',ctx:'في اليوم التالي، سارة ولينا في المقهى.',q:'لماذا قالت سارة [[I\'ll]] في آخر الحوار؟',key:'d',label:'will أم going to؟',
  lines:[
   {who:'a',en:"OK, I've decided. I'm going to take the evening course.",ar:'حسناً، قررت. سآخذ الدورة المسائية.'},
   {who:'c',en:'Good choice! When are you going to apply?',ar:'اختيار جيد! متى ستقدّمين الطلب؟'},
   {who:'a',en:"This weekend. I've already filled in half the form.",ar:'في عطلة نهاية الأسبوع. ملأت نصف الاستمارة بالفعل.'},
   {who:'c',en:'Wait, the discount ends tomorrow!',ar:'انتظري، الخصم ينتهي غداً!'},
   {who:'a',en:"Really? Then I'll finish it tonight and send it.",ar:'حقاً؟ إذن سأكملها الليلة وأرسلها.'}],
  opts:[{label:'لأنها قررت في تلك اللحظة بعد أن سمعت معلومة جديدة.'},{label:'لأنها خطّطت لذلك منذ أسبوع.'},{label:'لأنها تتحدث عن عادة يومية.'}],a:0,
  hint:'قارن: [[I\'m going to take the evening course]] قرار سابق، أما [[I\'ll finish it tonight]] فجاءت بعد خبر الخصم.',
  ok:'[[going to]] = خطة قررناها من قبل. [[will]] = قرار نتخذه لحظة الكلام.',
  err:'ليس هذا بالضبط. انظر ماذا قالت لينا قبل جملة سارة الأخيرة مباشرة.'},

 {t:'type',ctx:'عمر يسألك عن قرار سارة. هي قررت منذ أمس، فهذه خطة: أجب بـ [[going to]].',key:'w',label:'خطة سارة',who:'b',say:'Has Sara decided which course to take?',
  good:["yes she's going to take the evening course","yes she is going to take the evening course","she's going to take the evening course","she is going to take the evening course","yes she's going to do the evening course","yes she is going to do the evening course","yes she has she's going to take the evening course","yes she has she is going to take the evening course","yes she's going to study in the evening","yes she is going to study in the evening","yes she's taking the evening course","yes she is taking the evening course","yes she has she's taking the evening course","yes she has she is taking the evening course","yes she has she is going to do the evening course","yes she has she's going to do the evening course","she's going to do the evening course","she is going to do the evening course","yes she's decided she's going to take the evening course","yes she has decided she is going to take the evening course"],
  answer:"Yes, she's going to take the evening course.",
  ok:'[[She\'s going to…]] لأن القرار اتُّخذ من قبل. ولو كان القرار الآن لقلنا [[I\'ll…]].',
  hints:[
   ["\\bshe will take\\b|\\bshe'll take\\b",'[[will]] للقرار اللحظي. سارة قررت من قبل، فهذه خطة: [[She\'s going to…]].'],
   ['\\bshe going to\\b','ينقصك فعل الكينونة: [[she is going to]] أو [[she\'s going to]].'],
   ['\\bgoing to (?:taking|takes|took)\\b','بعد [[going to]] يأتي الفعل المجرد: [[take]].'],
   ['\\bshe takes\\b','المضارع البسيط للعادات. للخطة قل [[She\'s going to take…]].']],
  hint0:'سارة قررت أمس، فهذه خطة. استخدم [[She\'s going to…]]'},

 {t:'speak',ctx:'سارة تقرأ آخر سطر في الإعلان وتقلق.',q:'قل الجملة بصوت واضح',key:'k',label:'شرط بصوتك',
  model:"If I don't apply today, I'll lose my place.",
  note:'انطق [[lose]] «لووز» بصوت z في آخرها، وهي تختلف عن [[loose]] (واسع) التي تنتهي بـ s.',
  need:[['^if\\b|\\bif i\\b','ابدأ بـ [[If]].'],["\\b(?:don'?t|do not) apply\\b",'بعد [[if]] المضارع المنفي: [[don\'t apply]].'],["\\bi'?ll lose\\b|\\bi will lose\\b",'النتيجة بـ [[I\'ll lose]].']]},

 {t:'chat',ctx:'سارة أرسلت الطلب وهي سعيدة. الآن تسألك عن خطتك أنت.',q:'تحدث عن قراراتك',sub:'قل ماذا ستفعل إذا حدث شيء، ثم اذكر خطة قررتها، ثم اتخذ قراراً فورياً.',
  bot:{who:'a',goal:"Use a first conditional, then a plan with going to, then an instant decision with I'll.",
   start:['Your turn! What will you do if Ms Grant offers you more hours next term?','دورك! ماذا ستفعل إذا عرضت عليك السيدة غرانت ساعات أكثر في الفصل القادم؟'],
   stages:[
    {id:'if',label:'شرط ونتيجة',accept:"^(?!.*\\bif (?:i|you|he|she|it|we|they|ms grant|the manager|my manager) (?:will|won'?t)\\b)(?!.*\\bif (?:i|you|he|she|it|we|they)'ll\\b).*(?:\\bif\\b.*\\b(?:will|won'?t|i'?ll|we'?ll|it'?ll|she'?ll)\\b|\\b(?:i'?ll|i will|i won'?t)\\b.*\\bif\\b)",
     reply:'Smart! And what are your plans for the holidays?',reply_ar:'ذكي! وما خططك للعطلة؟',
     hint:'استخدم الشرط الأول: [[If she offers me more hours, I\'ll…]]',
     example:"If she offers me more hours, I'll accept them."},
    {id:'plan',label:'خطة مقررة',accept:"\\b(?:going to|gonna|planning to|plan to|i'?m (?:visiting|travelling|traveling|staying|working|studying|seeing|flying))\\b",
     reply:'That sounds lovely! Oh, the concert tickets go on sale in ten minutes!',reply_ar:'يبدو ذلك جميلاً! آه، تذاكر الحفل الموسيقي تُطرح للبيع بعد عشر دقائق!',
     hint:'اذكر خطة قررتها من قبل: [[I\'m going to…]]',
     example:"I'm going to visit my family."},
    {id:'now',label:'قرار فوري',accept:"\\b(?:i'?ll|i will|let'?s|let me)\\b",
     reply:'Great! Get one for me too!',reply_ar:'رائع! احجز لي تذكرة أيضاً!',
     hint:'قرّر الآن: [[I\'ll…]]',
     example:"Really? I'll buy two tickets now!",after:'ممتاز! استخدمت الشرط الأول، و[[going to]] للخطة، و[[will]] للقرار الفوري.'}]}}
 ]},

/* ===================== B1 · EPISODE 6 ===================== */
b1e6:{id:'b1e6',n:6,section:'adult',lvl:'B1',title:'مهرجان المدينة',
 blurb:'تقرأ مقالاً عن مهرجان المدينة وتاريخه، وتتعلم المبني للمجهول في المضارع والماضي.',
 hero:{left:'e',right:'d',lm:'smile',rm:'wave',b1:"Look, lanterns!",b2:"It's every May!",label:'نور وسام عند النهر في مهرجان الفوانيس'},
 skills:[['أن تصف ما يحدث عادةً بالمبني للمجهول','The festival is held every year.'],['أن تتحدث عن التاريخ','The bridge was built in 1890.'],['أن تذكر الفاعل بـ by','The lanterns are made by children.'],['أن تفهم مقالاً قصيراً','reading for detail']],
 tease:'في طريق العودة من المهرجان، عمر صامت على غير عادته. يقول أخيراً: «لم أنم جيداً منذ أسابيع…» ماذا يحدث معه؟',
 steps:[
 {t:'reply',ctx:'السبت صباحاً. نور ترسل لك صورة ملصق المهرجان (بالتاريخ الصحيح هذه المرة!).',q:'كيف تردّ على نور؟',who:'e',mood:'smile',
  en:'The festival starts tonight! Are you coming?',
  opts:["Of course! I wouldn't miss it.","Of course! I'm not going to miss it yesterday.",'Yes, I come every year since I arrived.'],a:0,
  react:{mood:'smile',en:'Great! Meet us at the Stone Bridge at seven.',ar:'رائع! قابِلنا عند الجسر الحجري في السابعة.'},
  hint:'الخيار الثاني يخلط المستقبل بـ [[yesterday]]، والثالث يحتاج المضارع التام: [[I\'ve come every year since…]].',
  ok:'[[I wouldn\'t miss it]] تعبير ودود يعني «لن أفوّته أبداً».'},

 {t:'pick',ctx:'عند النهر، نور تشرح لك وهي تشير إلى الأعلى.',q:'ماذا يُعلَّق على النهر؟',key:'p',label:'زينة المهرجان',who:'e',
  en:'Thousands of paper lanterns are hung along the river.',
  opts:[{art:'b1:lantern',label:'فوانيس ورقية'},{art:'b1:books',label:'كتب'},{art:'b1:chart',label:'لوحات عرض'}],a:0,
  hint:'[[paper lanterns]] شيء من الورق يضيء في الليل.',
  ok:'[[lanterns]] = فوانيس. و[[are hung]] = تُعلَّق، فعل مبني للمجهول: لا يهمنا من يعلّقها.',listen:false},

 {t:'read',ctx:'نور تعطيك مجلة المدينة، وفيها مقال عن المهرجان.',key:'r',label:'مقال المهرجان',
  title:'A Festival of Light by the River',
  passage:"Every May, the Riverside Lights Festival is held in the old part of the city. For three nights, thousands of paper lanterns are hung along the river, and the streets are filled with music, food stalls and families.\n\nThe festival was started in 1985 by a small group of neighbours who wanted to bring people together after a difficult winter. At first, only fifty lanterns were made, and they were all carried by hand across the Stone Bridge. The bridge itself was built in 1890 and is now one of the most photographed places in the city.\n\nToday, most of the lanterns are made by local schoolchildren, and each one is decorated with a wish for the coming year. Tickets are not sold for the main events, but visitors are asked to give a small donation. Last year, more than 40,000 dollars was raised for the city library.",
  gloss:[['is held','يُقام'],['lantern','فانوس'],['stall','كشك'],['donation','تبرّع'],['raised','جُمِع (مال)']],
  qs:[
   {q:'Who started the festival?',opts:['A group of neighbours.','The city library.','Local schoolchildren.'],a:0,
    why:'[[The festival was started in 1985 by a small group of neighbours]]. لاحظ [[by]] التي تذكر الفاعل.'},
   {q:'When was the Stone Bridge built?',opts:['In 1890.','In 1985.','Last year.'],a:0,
    why:'[[The bridge itself was built in 1890]]. أما 1985 فهي سنة بداية المهرجان.'},
   {q:'Who makes most of the lanterns today?',opts:['Local schoolchildren.','Visitors to the festival.','People who work at the library.'],a:0,
    why:'[[most of the lanterns are made by local schoolchildren]]'},
   {q:'How is the money raised?',opts:['Visitors give donations.','Tickets are sold for every event.','Lanterns are sold at food stalls.'],a:0,
    why:'[[Tickets are not sold for the main events, but visitors are asked to give a small donation.]]'}]},

 {t:'match',ctx:'أفعال مبنية للمجهول من المقال.',q:'طابق كل عبارة بمعناها',key:'m',label:'المبني للمجهول',
  pairs:[['is held','يُقام'],['was built','بُنِي'],['are made','تُصنَع'],['was raised','جُمِع']],
  ok:'المبني للمجهول = [[be]] + التصريف الثالث. [[is/are]] للمضارع، و[[was/were]] للماضي.'},

 {t:'reply',ctx:'سام ينضم إليكما ويسأل عن الجسر.',q:'أيّ جواب صحيح؟',who:'d',mood:'',
  en:'That bridge looks really old. When did they build it?',
  opts:['It was built in 1890.','It built in 1890.','It was build in 1890.'],a:0,
  react:{mood:'smile',en:"Wow, it's older than my grandfather's house!",ar:'واو، إنه أقدم من بيت جدي!'},
  hint:'الجسر لم يبنِ شيئاً، بل بناه الناس، فنحتاج [[was]] + التصريف الثالث [[built]]. حذف [[was]] خطأ شائع، وكذلك [[build]] بدل [[built]].',
  ok:'[[build – built – built]]. في المبني للمجهول نستخدم التصريف الثالث دائماً.'},

 {t:'build',ctx:'سام يسأل نور من يصنع كل هذه الفوانيس.',key:'b',label:'المجهول مع by',who:'d',say:'Who makes all these lanterns?',
  words:['They','are','made','by','local','schoolchildren','make','from'],
  answer:'They are made by local schoolchildren',show:'They are made by local schoolchildren.',
  hint:'المبني للمجهول في المضارع: [[are]] + التصريف الثالث، ثم [[by]] لذكر الفاعل. هناك كلمتان زائدتان.',
  ok:'نستخدم [[by]] عندما نريد أن نذكر من قام بالفعل: [[made by children]].'},

 {t:'type',ctx:'سام يسأل إن كانت هناك تذاكر. أجبه بالمبني للمجهول: التذاكر لا تُباع.',key:'w',label:'لا تُباع',who:'d',say:'Do they sell tickets for the main events?',
  good:['no tickets are not sold',"no tickets aren't sold",'no they are not sold',"no they aren't sold",'tickets are not sold',"tickets aren't sold",'no tickets are not sold for the main events',"no tickets aren't sold for the main events",'no they are not sold for the main events',"no they aren't sold for the main events","no tickets aren't sold here","no tickets aren't sold but you can give a donation","no they're not sold","they're not sold","no they're not sold for the main events",'they are not sold',"they aren't sold",'no tickets are not sold here',"no tickets arent sold",'tickets are not sold for the main events',"tickets aren't sold for the main events",'they are not sold for the main events',"they aren't sold for the main events","no tickets aren't sold but visitors are asked to give a donation",'no tickets are not sold but visitors are asked to give a donation',"no tickets aren't sold but visitors are asked to give a small donation",'no tickets are not sold but visitors are asked to give a small donation',"no they aren't sold but visitors are asked to give a donation","no they aren't sold but visitors are asked to give a small donation"],
  answer:"No, tickets aren't sold.",
  ok:'[[aren\'t sold]] = لا تُباع. يمكنك أن تضيف: [[but visitors are asked to give a donation]].',
  hints:[
   ['\\bnot (?:sell|sale|selled)\\b|\\baren\'?t (?:sell|sale|selled)\\b','بعد [[are not]] نحتاج التصريف الثالث: [[sold]].'],
   ['\\b(?:tickets|they) not sold\\b','ينقصك فعل الكينونة: [[tickets are not sold]].'],
   ["\\b(?:don'?t|do not) sell\\b",'جملتك صحيحة بالمبني للمعلوم، لكن تدرّب على المجهول: [[Tickets aren\'t sold.]]'],
   ["\\bis not sold\\b|\\bisn'?t sold\\b",'[[tickets]] جمع، فنستخدم [[are]] لا [[is]].']],
  hint0:'استخدم [[are not]] + التصريف الثالث للفعل [[sell]].'},

 {t:'guess',ctx:'عند الجسر، صندوق صغير ونور تقرأ اللافتة.',q:'ماذا قالت نور؟',who:'e',mood:'',
  en:'Visitors are asked to give a small donation.',
  opts:['يُطلب من الزوار أن يقدّموا تبرعاً صغيراً.','الزوار يسألون عن التبرعات الصغيرة.','يجب على الزوار أن يدفعوا ثمن التذكرة.'],a:0,
  hint:'[[are asked]] مبني للمجهول: أحد ما يطلب من الزوار. الزوار لا يسألون.',
  ok:'[[ask someone to do something]] = يطلب من شخص أن يفعل شيئاً.'},

 {t:'speak',ctx:'سام يصوّر فيديو لأصدقائه في كندا، ويطلب منك أن تصف المهرجان.',q:'قل الجملة بصوت واضح',key:'k',label:'صف المهرجان',
  model:'The festival is held every May, and the lanterns are made by children.',
  note:'في المبني للمجهول يُنطق [[is]] و[[are]] بخفة، والضغط على الفعل: is <b>held</b>، are <b>made</b>.',
  need:[['\\bis held\\b','قل [[is held]].'],['\\bare made\\b','قل [[are made]].'],['\\bby children\\b','اذكر الفاعل: [[by children]].']]},

 {t:'chat',ctx:'سام يكتب منشوراً عن المهرجان لأصدقائه في كندا، ويحتاج مساعدتك.',q:'ساعد سام في المنشور',sub:'قل متى وأين يُقام المهرجان، ثم كيف بدأ، ثم من يصنع الفوانيس.',
  bot:{who:'d',goal:'Describe the festival with present and past passive forms.',
   start:["I'm writing a post about the festival for my friends in Canada. First, when is it?",'أكتب منشوراً عن المهرجان لأصدقائي في كندا. أولاً، متى يكون؟'],
   stages:[
    {id:'when',label:'متى يُقام',accept:"\\b(?:is|are|it'?s) (?:\\w+ )?(?:held|organi[sz]ed|celebrated|hosted|run)\\b|\\btakes place\\b",
     reply:'Every May. Got it! And how did it start?',reply_ar:'كل شهر مايو. فهمت! وكيف بدأ؟',
     hint:'استخدم المضارع المجهول: [[It\'s held every…]]',
     example:"It's held every May in the old city."},
    {id:'history',label:'كيف بدأ',accept:'\\b(?:was|were) (?:\\w+ )?(?:started|founded|begun|created|built|organi[sz]ed|made|held|carried|hung)\\b',
     reply:'Interesting! And what about the lanterns?',reply_ar:'مثير للاهتمام! وماذا عن الفوانيس؟',
     hint:'استخدم الماضي المجهول: [[It was started in…]]',
     example:'It was started in 1985 by a group of neighbours.'},
    {id:'lanterns',label:'من يصنع الفوانيس',accept:"(?:\\b(?:are|were|is|was)|'re|'s) (?:\\w+ )?(?:made|decorated|hung|carried|created|painted)\\b",
     reply:'Perfect. My friends are going to love this post!',reply_ar:'ممتاز. أصدقائي سيحبون هذا المنشور!',
     hint:'استخدم المجهول مع [[by]]: [[They are made by…]]',
     example:'They are made by local schoolchildren.',after:'أحسنت! وصفت المهرجان بالمبني للمجهول في المضارع والماضي.'}]}}
 ]},

/* ===================== B1 · EPISODE 7 ===================== */
b1e7:{id:'b1e7',n:7,section:'adult',lvl:'B1',title:'مشكلة عمر',
 blurb:'عمر لا يستطيع التوفيق بين العمل والدراسة. تنصحه مع أصدقائك بالشرط الثاني و If I were you.',
 hero:{left:'b',right:'a',lm:'tired',rm:'',b1:"I'm so stressed.",b2:"I'd talk to her.",label:'عمر متعب أمام حاسوبه، وسارة تنصحه'},
 skills:[['أن تقدّم نصيحة',"If I were you, I'd talk to Ms Grant."],['أن تتخيّل موقفاً غير حقيقي',"If I had more time, I'd sleep more."],['أن تطلب رأياً','What do you think?'],['أن تعبّر عن رأيك','In my opinion… / I agree.']],
 tease:'السيدة غرانت تعلن: «بعد أسبوعين سيقدّم كل متدرب مشروعه أمام الفريق كله.» هل أنت مستعد لأول عرض تقديمي بالإنجليزية؟',
 steps:[
 {t:'reply',ctx:'الأحد ظهراً. عمر في المقهى، وأمامه حاسوب وثلاثة أكواب قهوة فارغة.',q:'كيف تردّ على عمر؟',who:'b',mood:'tired',
  en:"I've had three coffees and I still can't focus.",
  opts:["You look exhausted. What's going on?",'You look exhausted. Why you are so tired?','Good! Coffee is great for studying.'],a:0,
  react:{mood:'tired',en:"Everything. Work, exams… I can't do it all.",ar:'كل شيء. العمل، الامتحانات… لا أستطيع أن أفعل كل شيء.'},
  hint:'في السؤال يأتي الفعل المساعد قبل الفاعل: [[Why are you…?]] لا [[Why you are…?]]. والخيار الثالث لا يلاحظ أن عمر متعب.',
  ok:'[[What\'s going on?]] = ماذا يحدث؟ سؤال لطيف يفتح الباب للكلام.'},

 {t:'listen',ctx:'سارة ولينا تنضمان. عمر يشرح المشكلة.',key:'l',label:'مشكلة عمر',
  lines:[
   {who:'b',en:"I work at the studio three evenings a week, and I've got exams next month."},
   {who:'a',en:'When do you study?'},
   {who:'b',en:"Late at night, usually after midnight. I've been so tired that I missed a class on Thursday."},
   {who:'c',en:"If I were you, I'd ask Ms Grant for fewer hours until the exams finish."},
   {who:'b',en:"But if I worked less, I wouldn't have enough money for rent."},
   {who:'a',en:"What about the weekend? If you studied on Saturday mornings, you'd have more free evenings."},
   {who:'b',en:'Maybe. What do you think I should do first?'},
   {who:'c',en:"Talk to Ms Grant. She's strict, but she's fair."}],
  qs:[
   {q:'Why is Omar so tired?',opts:['He works in the evenings and studies late at night.','He has two jobs: one at the studio and one at a café.','He watches films until after midnight every night.'],a:0,
    why:'[[I work at the studio three evenings a week]] و[[Late at night, usually after midnight.]]'},
   {q:'What is Omar worried about if he works less?',opts:['Not having enough money for rent.','Losing his job at the studio.','Failing his exams.'],a:0,
    why:"[[if I worked less, I wouldn't have enough money for rent.]] هذا شرط ثانٍ: موقف يتخيله عمر."},
   {q:'What does Lina think Omar should do first?',opts:['Talk to Ms Grant.','Study on Saturday mornings.','Find a new job.'],a:0,
    why:'[[Talk to Ms Grant.]] أما الدراسة صباح السبت فكانت فكرة سارة.'}]},

 {t:'guess',ctx:'لينا تكرر نصيحتها لعمر.',q:'ماذا قالت لينا؟',who:'c',mood:'',
  en:"If I were you, I'd ask for fewer hours.",
  opts:['لو كنتُ مكانك لطلبتُ ساعات أقل.','عندما كنتُ مكانك طلبتُ ساعات أقل.','إذا طلبتُ ساعات أقل فسأكون مكانك.'],a:0,
  hint:'[[If I were you]] لا تتحدث عن الماضي رغم صيغة [[were]]. إنها موقف خيالي: «لو كنت مكانك».',
  ok:'[[I\'d]] هنا اختصار [[I would]]. الشرط الثاني: [[If + ماضٍ بسيط، would + فعل]].'},

 {t:'match',ctx:'كلمات من حديث الأصدقاء.',q:'طابق كل عبارة بمعناها',key:'m',label:'كلمات النصيحة',
  pairs:[['to balance','يوازن / يوفّق بين'],['exhausted','منهَك'],['rent','إيجار'],['fair','عادل']],
  ok:'[[It\'s hard to balance work and study.]] = من الصعب التوفيق بين العمل والدراسة.'},

 {t:'reply',ctx:'سارة تسألك عن رأيك.',q:'أيّ جملة صحيحة؟',who:'a',mood:'',
  en:'What would you do if you were Omar?',
  opts:["If I were Omar, I'd study on weekends.","If I would be Omar, I'd study on weekends.",'If I am Omar, I will study on weekends.'],a:0,
  react:{mood:'smile',en:'Good idea. Saturday mornings are quiet.',ar:'فكرة جيدة. صباح السبت هادئ.'},
  hint:'لا نضع [[would]] بعد [[if]]. والخيار الثالث شرط أول لموقف حقيقي، وأنت لست عمر! الموقف خيالي فنحتاج [[If I were…, I\'d…]].',
  ok:'في الشرط الثاني تأتي [[were]] مع كل الضمائر ([[If I were]]، [[If he were]]) في الإنجليزية الرسمية والمكتوبة. و[[If I was]] منتشرة في الكلام اليومي.'},

 {t:'build',ctx:'عمر يتخيّل حياته بلا عمل.',key:'b',label:'موقف خيالي',who:'b',say:'Sometimes I imagine life without my job…',
  words:['If','I','had','more','time','I','would','sleep','more','have','will'],
  answer:'If I had more time I would sleep more',show:'If I had more time, I would sleep more.',
  hint:'موقف خيالي: [[If]] + الماضي البسيط، ثم [[would]] + الفعل المجرد. هناك كلمتان زائدتان.',
  ok:'[[had]] هنا لا تعني الماضي، بل تعني أن الموقف غير حقيقي الآن.'},

 {t:'type',ctx:'عمر يسألك مباشرة. انصحه أن يتحدث مع السيدة غرانت، وابدأ بـ If I were you.',key:'w',label:'انصح عمر',who:'b',say:'What should I do?',
  good:["if i were you i would talk to ms grant","if i were you i'd talk to ms grant","if i were you i would speak to ms grant","if i were you i'd speak to ms grant","if i were you i would talk to ms grant first","if i were you i'd talk to ms grant first","if i were you i would talk to her","if i were you i'd talk to her","if i were you i'd speak to her","if i were you i would speak to her","if i was you i'd talk to ms grant","if i was you i would talk to ms grant","if i were you i would talk with ms grant","if i were you i'd talk with ms grant","if i were you i'd talk to your manager","if i were you i would talk to your manager","if i was you i'd speak to ms grant","if i was you i would speak to ms grant","if i were you i'd talk to ms grant about it","if i were you i would talk to ms grant about it","if i were you id talk to ms grant","if i were you i would speak with ms grant","if i were you i'd speak with ms grant","if i were you i would speak to ms grant first","if i were you i'd speak to ms grant first","if i was you i'd talk to her","if i was you i would talk to her"],
  answer:"If I were you, I'd talk to Ms Grant.",
  ok:'نصيحة واضحة ومهذبة. ويمكنك أيضاً أن تقول: [[Why don\'t you talk to Ms Grant?]]',
  hints:[
   ['\\bif i would\\b','لا نضع [[would]] بعد [[if]]. قل [[If I were you…]].'],
   ["\\bif i am you\\b|\\bif i'?m you\\b",'أنت لست عمر، فالموقف خيالي: [[If I were you]].'],
   ["\\bi will\\b|\\bi'?ll\\b",'النتيجة في الشرط الثاني بـ [[would]] أو [[I\'d]]، لا [[will]].'],
   ["\\bwould to\\b|\\bi'?d to\\b",'بعد [[would]] الفعل مباشرة بلا [[to]].'],
   ['\\bwould (?:talking|talked|speaking|spoke)\\b','بعد [[would]] الفعل المجرد: [[talk]].'],
   ['\\bmrs\\b|\\bmiss\\b|\\bmr\\b','اكتب اسمها كما هو: [[Ms Grant]].'],
   ['^(?!if)','ابدأ بـ [[If I were you, …]]']],
  hint0:'ابدأ بـ [[If I were you]] ثم [[I\'d talk to…]]'},

 {t:'dialog',ctx:'بعد يومين، عمر يعود إلى المقهى مرتاحاً.',q:'ما الحل الذي وصل إليه عمر؟',key:'d',label:'حل عمر',
  lines:[
   {who:'b',en:'So, I spoke to Ms Grant this morning.',ar:'إذن، تكلمت مع السيدة غرانت هذا الصباح.'},
   {who:'a',en:'And? What did she say?',ar:'وماذا؟ ماذا قالت؟'},
   {who:'b',en:'She said I could work only on Saturdays until the exams finish.',ar:'قالت إنني أستطيع العمل أيام السبت فقط حتى تنتهي الامتحانات.'},
   {who:'c',en:"That's great! What do you think about it?",ar:'هذا رائع! ما رأيك في ذلك؟'},
   {who:'b',en:"In my opinion, it's the best solution. I'll earn less, but I'll pass my exams.",ar:'في رأيي، إنه الحل الأفضل. سأكسب أقل، لكنني سأنجح في امتحاناتي.'},
   {who:'a',en:'I agree. Your health is more important.',ar:'أوافقك. صحتك أهم.'}],
  opts:[{label:'يعمل أيام السبت فقط حتى تنتهي الامتحانات.'},{label:'يترك العمل في الشركة نهائياً.'},{label:'يعمل كل المساءات ويدرس صباح السبت.'}],a:0,
  hint:'ركّز على ما قالته السيدة غرانت في السطر الثالث.',
  ok:'لاحظ: [[What do you think about it?]] لطلب الرأي، و[[In my opinion…]] و[[I agree]] للتعبير عنه.',
  err:'ليس هذا بالضبط. اقرأ السطر الثالث مرة أخرى.'},

 {t:'speak',ctx:'نور تقول إنها تنسى مواعيدها دائماً. انصحها بصوتك.',q:'قل الجملة بصوت واضح',key:'k',label:'نصيحة بصوتك',
  model:"If I were you, I'd make a weekly plan.",
  note:'اربط الكلمات: [[If I were you]] تُنطق تقريباً «إفاي وَر يو». و[[I\'d]] تُنطق «آيد» بسرعة.',
  need:[['\\bif i were you\\b','ابدأ بـ [[If I were you]].'],["\\bi'?d\\b|\\bi would\\b",'قل [[I\'d]] أو [[I would]].'],['\\bplan\\b','اذكر النصيحة: [[a weekly plan]].']]},

 {t:'chat',ctx:'الآن نور تحتاج نصيحتك: عندها امتحان ونوبة عمل في اليوم نفسه.',q:'انصح نور',sub:'انصحها، ثم عبّر عن رأيك، ثم قل ماذا كنت ستفعل لو كان عندك يوم حر.',
  bot:{who:'e',goal:"Give advice (If I were you…), give an opinion, and describe an imaginary situation with I'd.",
   start:['I have an exam and a work shift on the same day next week. What should I do?','عندي امتحان ونوبة عمل في اليوم نفسه الأسبوع القادم. ماذا أفعل؟'],
   stages:[
    {id:'advice',label:'انصحها',accept:"^(?!.*\\bif i would\\b).*(?:\\bif i (?:were|was) you\\b|\\byou should\\b|\\bwhy don'?t you\\b|\\byou could\\b|\\bi'?d\\b|\\bi would\\b)",
     reply:"That's a good idea. Do you think my manager will agree?",reply_ar:'فكرة جيدة. هل تظن أن مديري سيوافق؟',
     hint:'انصحها: [[If I were you, I\'d…]] أو [[You should…]]',
     example:"If I were you, I'd ask a colleague to change shifts."},
    {id:'opinion',label:'عبّر عن رأيك',accept:"\\b(?:i think|i don'?t think|in my opinion|i believe|i'?m sure|probably|maybe|perhaps|i guess|i hope|i agree|i expect)\\b",
     reply:"You're right. And honestly, what would you do with a free day?",reply_ar:'معك حق. وبصراحة، ماذا كنت ستفعل بيوم حر؟',
     hint:'عبّر عن رأيك: [[I think…]] أو [[In my opinion…]]',
     example:'I think she will agree if you ask early.'},
    {id:'imagine',label:'تخيّل',accept:"^(?!.*\\bif i would\\b).*(?:\\b(?:i'?d|i would|i wouldn'?t)\\b|\\bif i had\\b)",
     reply:'Ha! Me too. Thanks for the advice!',reply_ar:'ها! وأنا أيضاً. شكراً على النصيحة!',
     hint:'تخيّل: [[If I had a free day, I\'d…]]',
     example:"If I had a free day, I'd sleep all morning!",after:'أحسنت! نصحت، وعبّرت عن رأيك، وتخيّلت موقفاً بالشرط الثاني.'}]}}
 ]},

/* ===================== B1 · EPISODE 8 ===================== */
b1e8:{id:'b1e8',n:8,section:'adult',lvl:'B1',title:'العرض التقديمي',
 blurb:'تقدّم مشروعك أمام الفريق: جمل الوصل، وكلمات الترتيب، وملخص مكتوب لمشروعك.',
 hero:{left:'f',right:'c',lm:'smile',rm:'smile',b1:"Let's see it!",b2:"Good luck!",label:'تقدّم مشروعك أمام السيدة غرانت ولينا'},
 skills:[['أن تصف شيئاً بجملة وصل','This is the app that I designed.'],['أن تصف أشخاصاً وأماكن','students who are new / places where you can study'],['أن ترتّب أفكار العرض','First… Then… Finally…'],['أن تكتب ملخصاً لمشروع','80–120 words']],
 tease:'بعد العرض، السيدة غرانت تناديك إلى مكتبها وتغلق الباب: «عندي عرض عمل لك… لكنه في مدينة أخرى.» هل ستقبل؟ موسم «طموح أكبر» يبدأ قريباً.',
 steps:[
 {t:'reply',ctx:'صباح العرض. لينا تراك تتدرّب وحدك في غرفة الاجتماعات.',q:'كيف تردّ على لينا؟',who:'c',mood:'smile',
  en:"Nervous? You've practised this ten times!",
  opts:["A little, but I'm ready. Can I practise the beginning with you?","A little, but I'm ready. I've practised it since ten times.","No, I've never been nervous in my life."],a:0,
  react:{mood:'smile',en:'Of course! Go ahead.',ar:'طبعاً! تفضّل.'},
  hint:'[[since]] تأتي مع نقطة بداية، لا مع عدد المرات. والخيار الثالث مبالغ فيه وغير طبيعي.',
  ok:'الاعتراف بقليل من التوتر طبيعي جداً، وطلب التدرّب مع زميل فكرة ذكية.'},

 {t:'guess',ctx:'لينا تستمع إلى بدايتك ثم تعطيك نصيحة.',q:'ماذا قالت لينا؟',who:'c',mood:'',
  en:'Start with the problem that your app solves.',
  opts:['ابدأ بالمشكلة التي يحلّها تطبيقك.','ابدأ بالمشكلة، ثم احذف التطبيق.','تطبيقك فيه مشكلة يجب أن تحلّها.'],a:0,
  hint:'[[that]] هنا تعني «التي» وتصف المشكلة: [[the problem that your app solves]].',
  ok:'جملة الوصل تأتي بعد الاسم مباشرة وتصفه: [[the problem that…]].'},

 {t:'read',ctx:'هذا نص عرضك. اقرأه مرة أخيرة قبل أن تدخل.',key:'r',label:'نص العرض',
  title:'Campus Compass: A Guide for New Students',
  passage:"When I arrived in this city, I didn't know where to buy a bus ticket or which café had space to study. Many international students have the same problem, so I designed Campus Compass, an app that helps new students find their way.\n\nFirst, the app shows a map of the places that students use most: libraries, cafés, clinics and bus stops. Then it suggests quiet places where you can study, based on the time of day. The app also connects new students with volunteers who have lived here for at least a year. These volunteers answer questions in English and Arabic.\n\nWe tested the app with twenty students last month. Most of them said it saved them time in their first week. Finally, our next step is to add a page where students can find part-time jobs.",
  gloss:[['volunteer','متطوّع'],['based on','بناءً على'],['tested','جرّبنا / اختبرنا'],['find their way','يعرفون طريقهم']],
  qs:[
   {q:'Why did the writer design the app?',opts:['Because they had the same problem when they arrived.','Because Ms Grant asked for a map.','Because the university needed a new website.'],a:0,
    why:"[[When I arrived in this city, I didn't know where to buy a bus ticket…]] ثم [[Many international students have the same problem]]."},
   {q:'Who are the volunteers?',opts:['People who have lived here for at least a year.','Teachers who answer questions in Arabic.','New students who arrived in the city last month.'],a:0,
    why:'[[volunteers who have lived here for at least a year]]. لاحظ [[who]] التي تصف الأشخاص.'},
   {q:'What will be added next?',opts:['A page for part-time jobs.','A map of bus stops.','A list of quiet cafés.'],a:0,
    why:'[[our next step is to add a page where students can find part-time jobs.]] الخريطة موجودة من قبل.'}]},

 {t:'match',ctx:'كلمات الوصل في نص عرضك.',q:'طابق كل كلمة باستخدامها',key:'m',label:'كلمات الوصل',
  pairs:[['who','للأشخاص'],['which','للأشياء'],['where','للأماكن'],['that','للأشخاص والأشياء']],
  ok:'[[that]] تصلح للأشخاص والأشياء في الكلام اليومي، لكن [[where]] للأماكن فقط.'},

 {t:'reply',ctx:'السيدة غرانت تسألك سؤالاً سريعاً قبل أن تبدأ.',q:'أيّ جواب صحيح؟',who:'f',mood:'',
  en:'Who did you interview for the project?',
  opts:['Students who I met at the library.','Students who I met them at the library.','Students which I met at the library.'],a:0,
  react:{mood:'smile',en:'Good. Real users, real feedback.',ar:'جيد. مستخدمون حقيقيون وآراء حقيقية.'},
  hint:'في العربية نقول «الطلاب الذين قابلتُهم» فنكرر الضمير «هم»، لكن الإنجليزية لا تكرره: [[who I met]] لا [[who I met them]]. و[[which]] للأشياء لا للأشخاص.',
  ok:'كلمة الوصل [[who]] تحلّ محلّ الضمير، فلا نحتاج [[them]].'},

 {t:'build',ctx:'تصف الشاشة الثانية في التطبيق.',key:'b',label:'جملة وصل للمكان',who:'f',say:'What does the second screen show?',
  words:['It','shows','places','where','you','can','study','which','there'],
  answer:'It shows places where you can study',show:'It shows places where you can study.',
  hint:'تصف مكاناً، فأيّ كلمة وصل تناسب الأماكن؟ هناك كلمتان زائدتان.',
  ok:'[[where]] = «حيث / الذي فيه». و[[there]] زائدة لأن [[where]] تكفي، كما لا نكرر الضمير بعد [[who]].'},

 {t:'type',ctx:'اجمع الجملتين في جملة واحدة بكلمة وصل: [[I worked with volunteers. They speak Arabic.]]',key:'w',label:'اجمع الجملتين',who:'f',say:'Tell us about the volunteers.',
  good:['i worked with volunteers who speak arabic','i worked with volunteers that speak arabic','i worked with some volunteers who speak arabic','i worked with some volunteers that speak arabic','i worked with volunteers who can speak arabic','i worked with volunteers that can speak arabic','i worked with volunteers who speak arabic and english'],
  answer:'I worked with volunteers who speak Arabic.',
  ok:'[[who]] حلّت محلّ [[They]] وربطت الجملتين.',
  hints:[
   ['\\b(?:who|that) they\\b','لا تكرر الضمير: [[who speak]] لا [[who they speak]].'],
   ['\\bwhich\\b','[[which]] للأشياء. المتطوعون أشخاص، فاستخدم [[who]].'],
   ['\\b(?:who|that) speaks\\b','[[volunteers]] جمع، فالفعل [[speak]] بلا s.'],
   ['\\bthey speak\\b','اجمع الجملتين بكلمة وصل بدل [[They]].'],
   ['\\bwhere\\b','[[where]] للأماكن. المتطوعون أشخاص.']],
  hint0:'ابدأ بـ [[I worked with volunteers]] ثم ضع [[who]] بدل [[They]].'},

 {t:'dialog',ctx:'انتهى العرض. وأنت تجمع أوراقك، تسمع السيدة غرانت ولينا تتحدثان.',q:'ما الشيء الوحيد الذي يحتاج إلى تغيير؟',key:'d',label:'رأي الفريق',
  lines:[
   {who:'f',en:'What did you think of the presentation, Lina?',ar:'ما رأيك في العرض يا لينا؟'},
   {who:'c',en:'I loved it. The part where the volunteers answer questions was my favourite.',ar:'أحببته. الجزء الذي يجيب فيه المتطوعون عن الأسئلة كان المفضل عندي.'},
   {who:'f',en:'Me too. And the test with twenty students showed that the idea works.',ar:'وأنا أيضاً. والتجربة مع عشرين طالباً أظهرت أن الفكرة ناجحة.'},
   {who:'c',en:'Is there anything that we should change?',ar:'هل هناك شيء يجب أن نغيّره؟'},
   {who:'f',en:'Only one thing. The slide which showed the map was too small to read.',ar:'شيء واحد فقط. الشريحة التي عرضت الخريطة كانت صغيرة جداً لا تُقرأ.'}],
  opts:[{art:'b1:chart',label:'الشريحة التي عرضت الخريطة كانت صغيرة جداً.'},{art:'b1:phone',label:'التطبيق كان بطيئاً على الهاتف.'},{art:'b1:books',label:'النص كان طويلاً جداً.'}],a:0,
  hint:'ركّز على السطر الأخير: [[Only one thing…]]',
  ok:'لاحظ جمل الوصل في الحوار: [[the part where…]]، [[anything that…]]، [[the slide which…]].',
  err:'ليس هذا بالضبط. اقرأ السطر الأخير مرة أخرى.'},

 {t:'write',ctx:'السيدة غرانت تطلب ملخصاً مكتوباً لمشروع، لتنشره في نشرة الشركة الشهرية.',key:'x',label:'ملخص المشروع',
  task:'اكتب ملخصاً لمشروع قمت به أو تتمنى أن تقوم به في العمل أو الدراسة، من 80 إلى 120 كلمة. اشرح المشكلة، ثم ما صمّمته وكيف يعمل، ثم الخطوة القادمة. استخدم جملتي وصل على الأقل ([[who]] / [[which]] / [[that]] / [[where]]) وكلمات الترتيب ([[First]]، [[Then]]، [[Finally]]).',
  prompt:'Write a short project summary for the company newsletter. Explain the problem, describe what you made and how it works, and say what the next step is. (80–120 words)',
  min:80,max:120,
  rubric:['Explains the problem, the solution and the next step clearly.','Uses at least two relative clauses (who, which, that, where) correctly, without repeating the pronoun.','Uses sequencing words (first, then, finally) to organise the ideas.','Uses B1 grammar accurately (past simple, present perfect, will/going to) with few errors.'],
  model:"Many new employees at our company feel lost in their first week, so I designed a simple welcome guide that answers their most common questions. First, I interviewed six colleagues who joined the team last year. Then I collected their ideas and organised them into five short sections. The guide shows the rooms where meetings take place, explains the tools which we use every day, and lists the people who can help with each problem. Three new interns have already tried it, and they said it saved them a lot of time. Finally, I'm going to add a short video for the first morning.",
  checks:[
   ['\\b(?:who|which|that|where)\\b','استخدم جملة وصل واحدة على الأقل بـ [[who]] أو [[which]] أو [[that]] أو [[where]].'],
   ['\\b(?:first|firstly|then|next|after that|finally)\\b','رتّب أفكارك بكلمات مثل [[First]]، [[Then]]، [[Finally]].'],
   ["\\b(?:will|i'?ll|we'?ll|going to|next step|plan to|hope to)\\b",'اذكر الخطوة القادمة: [[I\'m going to…]] أو [[We will…]].']]},

 {t:'chat',ctx:'العرض انتهى، والفريق يطرح أسئلته. السيدة غرانت تبدأ.',q:'أجب عن أسئلة الفريق',sub:'صف لمن التطبيق، ثم صف ميزة أو مكاناً فيه، ثم رتّب خطواتك القادمة.',
  bot:{who:'f',goal:'Answer questions about your project using relative clauses and sequencing words.',
   start:['Great presentation! Who exactly is the app for?','عرض رائع! لمن التطبيق بالضبط؟'],
   stages:[
    {id:'who',topic:"\\b(?:app|students?|people|newcomers?|users?|anyone|everyone|those|volunteers?)\\b",label:'لمن التطبيق',accept:'\\b(?:who|that)\\b',
     reply:"I see. And what's your favourite feature?",reply_ar:'فهمت. وما الميزة المفضلة عندك؟',
     hint:'صف المستخدمين بـ [[who]]: [[It\'s for students who…]]',
     example:"It's for students who have just arrived in the city."},
    {id:'feature',topic:"\\b(?:feature|map|page|app|search|chat|list|section|part|tool|button|screen|notifications?|calendar|profile|shows?|helps?|lets?|find|places?)\\b",label:'صف ميزة',accept:'\\b(?:which|that|where)\\b',
     reply:'Very useful. So what are the next steps?',reply_ar:'مفيد جداً. إذن ما الخطوات القادمة؟',
     hint:'صف ميزة بـ [[which]] أو [[that]]، أو مكاناً بـ [[where]].',
     example:'I like the map which shows places where you can study.'},
    {id:'steps',topic:"\\b(?:test|add|launch|improve|fix|build|release|share|app|students|users|page|feature|version|design|feedback|team|update|present|translate|arabic)\\b",label:'رتّب خطواتك',accept:'\\b(?:first|firstly|then|next|after that|finally|later)\\b',
     reply:"Excellent work. Actually, could you come to my office after lunch? I'd like to talk to you about something.",reply_ar:'عمل ممتاز. في الحقيقة، هل يمكنك أن تأتي إلى مكتبي بعد الغداء؟ أريد أن أحدّثك في أمر ما.',
     hint:'رتّب خطواتك: [[First, we\'ll…, then…]]',
     example:"First, we'll test it with more students, and then we'll add a jobs page.",after:'أحسنت! أنهيت موسم B1: مقابلة، وقواعد عمل، وعميل غاضب، وأخبار، وقرارات، ومهرجان، ونصيحة، وعرض تقديمي كامل.'}]}}
 ]}

});
