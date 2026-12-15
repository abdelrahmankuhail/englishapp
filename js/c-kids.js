window.CONTENT=window.CONTENT||{eps:{},art:{},cast:{},tests:{}};
(function(){
var C=window.CONTENT;
var S=function(b){return '<svg viewBox="0 0 100 100" aria-hidden="true">'+b+'</svg>';};
// apple shape centred at (x,y), radius r
var apple=function(x,y,r,col){
  return '<rect x="'+(x-r*0.07)+'" y="'+(y-r*1.05)+'" width="'+(r*0.14)+'" height="'+(r*0.4)+'" rx="'+(r*0.05)+'" fill="#8C5A3C"/>'+
  '<ellipse cx="'+(x+r*0.3)+'" cy="'+(y-r*0.88)+'" rx="'+(r*0.32)+'" ry="'+(r*0.14)+'" transform="rotate(-25 '+(x+r*0.3)+' '+(y-r*0.88)+')" fill="#81B29A"/>'+
  '<circle cx="'+(x-r*0.36)+'" cy="'+y+'" r="'+(r*0.68)+'" fill="'+col+'"/>'+
  '<circle cx="'+(x+r*0.36)+'" cy="'+y+'" r="'+(r*0.68)+'" fill="'+col+'"/>'+
  '<ellipse cx="'+x+'" cy="'+(y+r*0.25)+'" rx="'+(r*0.8)+'" ry="'+(r*0.6)+'" fill="'+col+'"/>'+
  '<ellipse cx="'+(x-r*0.42)+'" cy="'+(y-r*0.22)+'" rx="'+(r*0.12)+'" ry="'+(r*0.2)+'" fill="#FFFFFF" opacity="0.6"/>';
};
// ball centred at (x,y), radius r
var ball=function(x,y,r,col){
  return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+col+'"/>'+
  '<path d="M'+(x-r*0.98)+' '+(y-r*0.15)+' Q'+x+' '+(y+r*0.55)+' '+(x+r*0.98)+' '+(y-r*0.15)+'" fill="none" stroke="#FFFFFF" stroke-width="'+(r*0.18)+'"/>'+
  '<circle cx="'+(x-r*0.4)+'" cy="'+(y-r*0.45)+'" r="'+(r*0.14)+'" fill="#FFFFFF" opacity="0.6"/>';
};
var POS={
  1:[[50,54]],
  2:[[29,54],[71,54]],
  3:[[28,38],[72,38],[50,74]],
  4:[[29,33],[71,33],[29,73],[71,73]],
  5:[[24,27],[76,27],[50,53],[24,79],[76,79]]
};
var SIZE={1:26,2:18,3:15,4:15,5:13};
var group=function(n,fn,col){
  var r=SIZE[n],out='';
  POS[n].forEach(function(p){out+=fn(p[0],p[1],r,col);});
  return S(out);
};
var A={};
// ---- colour lesson art (pure hues allowed for colour teaching) ----
A.apple_red=function(){return S(apple(50,56,34,'#D64545'));};
A.ball_blue=function(){return S(ball(50,52,34,'#3D7DD8'));};
A.sun_yellow=function(){
  var rays='';
  for(var i=0;i<8;i++){rays+='<rect x="47" y="8" width="6" height="16" rx="3" fill="#F2C230" transform="rotate('+(i*45)+' 50 50)"/>';}
  return S(rays+'<circle cx="50" cy="50" r="23" fill="#F2C230"/>');
};
A.leaf_green=function(){return S(
  '<path d="M50 90 L50 78" stroke="#8C5A3C" stroke-width="4" stroke-linecap="round"/>'+
  '<path d="M50 80 C20 70 18 35 50 10 C82 35 80 70 50 80 Z" fill="#4CAF6A"/>'+
  '<path d="M50 76 L50 22" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity="0.7"/>'+
  '<path d="M50 60 L36 48 M50 46 L38 36 M50 60 L64 48 M50 46 L62 36" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" opacity="0.7"/>');};
// ---- counting art ----
[1,2,3,4,5].forEach(function(n){
  A['apples'+n]=function(){return group(n,apple,'#C9627A');};
  A['balls'+n]=function(){return group(n,ball,'#3D5A80');};
});
// ---- animals ----
A.cat=function(){return S(
  '<path d="M68 82 C88 80 90 60 80 52" fill="none" stroke="#B8B3D9" stroke-width="6" stroke-linecap="round"/>'+
  '<ellipse cx="50" cy="70" rx="22" ry="20" fill="#B8B3D9"/>'+
  '<polygon points="30,30 34,10 46,24" fill="#B8B3D9"/><polygon points="70,30 66,10 54,24" fill="#B8B3D9"/>'+
  '<polygon points="33,26 35,16 41,23" fill="#C9627A"/><polygon points="67,26 65,16 59,23" fill="#C9627A"/>'+
  '<circle cx="50" cy="38" r="20" fill="#B8B3D9"/>'+
  '<circle cx="42" cy="35" r="2.8" fill="#1C2430"/><circle cx="58" cy="35" r="2.8" fill="#1C2430"/>'+
  '<polygon points="47,42 53,42 50,46" fill="#C9627A"/>'+
  '<path d="M44 45 L28 42 M44 47 L28 49 M56 45 L72 42 M56 47 L72 49" stroke="#1C2430" stroke-width="1" stroke-linecap="round"/>'+
  '<ellipse cx="42" cy="88" rx="7" ry="4" fill="#B8B3D9"/><ellipse cx="58" cy="88" rx="7" ry="4" fill="#B8B3D9"/>');};
A.dog=function(){return S(
  '<ellipse cx="50" cy="74" rx="22" ry="18" fill="#8C5A3C"/>'+
  '<circle cx="50" cy="40" r="22" fill="#8C5A3C"/>'+
  '<ellipse cx="27" cy="44" rx="8" ry="17" fill="#3D405B" transform="rotate(15 27 44)"/>'+
  '<ellipse cx="73" cy="44" rx="8" ry="17" fill="#3D405B" transform="rotate(-15 73 44)"/>'+
  '<ellipse cx="50" cy="50" rx="11" ry="8" fill="#E8EEF5"/>'+
  '<ellipse cx="50" cy="46" rx="4.5" ry="3.2" fill="#1C2430"/>'+
  '<ellipse cx="50" cy="57" rx="3" ry="4" fill="#C9627A"/>'+
  '<circle cx="42" cy="36" r="2.8" fill="#1C2430"/><circle cx="58" cy="36" r="2.8" fill="#1C2430"/>'+
  '<circle cx="60" cy="72" r="7" fill="#3D405B" opacity="0.4"/>'+
  '<ellipse cx="41" cy="91" rx="7" ry="4" fill="#8C5A3C"/><ellipse cx="59" cy="91" rx="7" ry="4" fill="#8C5A3C"/>');};
A.bird=function(){return S(
  '<rect x="10" y="74" width="80" height="6" rx="3" fill="#8C5A3C"/>'+
  '<path d="M46 68 L44 76 M54 68 L56 76" stroke="#C9627A" stroke-width="2.5" stroke-linecap="round"/>'+
  '<polygon points="22,52 8,44 10,62" fill="#3D5A80"/>'+
  '<ellipse cx="46" cy="54" rx="26" ry="17" fill="#9CC3D5"/>'+
  '<circle cx="68" cy="38" r="14" fill="#9CC3D5"/>'+
  '<polygon points="80,34 94,39 80,43" fill="#F2C230"/>'+
  '<circle cx="71" cy="35" r="2.6" fill="#1C2430"/>'+
  '<ellipse cx="42" cy="52" rx="15" ry="9" fill="#3D5A80" transform="rotate(-12 42 52)"/>');};
A.fish=function(){return S(
  '<circle cx="84" cy="22" r="4" fill="#9CC3D5"/><circle cx="76" cy="12" r="2.5" fill="#9CC3D5"/>'+
  '<polygon points="22,50 4,32 4,68" fill="#C9627A"/>'+
  '<polygon points="46,34 60,22 64,36" fill="#C9627A"/>'+
  '<ellipse cx="52" cy="50" rx="34" ry="20" fill="#3D5A80"/>'+
  '<path d="M44 34 Q50 50 44 66" fill="none" stroke="#9CC3D5" stroke-width="2.5"/>'+
  '<polygon points="52,60 62,72 64,60" fill="#C9627A"/>'+
  '<circle cx="72" cy="45" r="5" fill="#FFFFFF"/><circle cx="73" cy="45" r="2.5" fill="#1C2430"/>');};
A.cow=function(){return S(
  '<circle cx="50" cy="50" r="46" fill="#9CC3D5"/>'+
  '<path d="M84 46 L90 66" stroke="#3D405B" stroke-width="2" stroke-linecap="round"/>'+
  '<rect x="34" y="62" width="7" height="22" rx="2" fill="#E8EEF5"/><rect x="74" y="62" width="7" height="22" rx="2" fill="#E8EEF5"/>'+
  '<rect x="34" y="80" width="7" height="5" fill="#1C2430"/><rect x="74" y="80" width="7" height="5" fill="#1C2430"/>'+
  '<rect x="30" y="38" width="56" height="30" rx="12" fill="#E8EEF5"/>'+
  '<ellipse cx="50" cy="48" rx="8" ry="6" fill="#3D405B"/><ellipse cx="72" cy="56" rx="7" ry="5" fill="#3D405B"/><ellipse cx="60" cy="42" rx="4" ry="3" fill="#3D405B"/>'+
  '<ellipse cx="62" cy="67" rx="6" ry="3.5" fill="#C9627A"/>'+
  '<polygon points="16,24 12,14 20,20" fill="#E8EEF5"/><polygon points="32,24 36,14 28,20" fill="#E8EEF5"/>'+
  '<ellipse cx="9" cy="30" rx="6" ry="3" fill="#E8EEF5"/><ellipse cx="39" cy="30" rx="6" ry="3" fill="#E8EEF5"/>'+
  '<rect x="13" y="22" width="22" height="30" rx="10" fill="#E8EEF5"/>'+
  '<ellipse cx="24" cy="50" rx="13" ry="8" fill="#C9627A"/>'+
  '<circle cx="19" cy="50" r="1.8" fill="#1C2430"/><circle cx="29" cy="50" r="1.8" fill="#1C2430"/>'+
  '<circle cx="19" cy="33" r="2.4" fill="#1C2430"/><circle cx="29" cy="33" r="2.4" fill="#1C2430"/>');};
// ---- fruit ----
A.apple=function(){return S(apple(50,56,34,'#C9627A'));};
A.banana=function(){return S(
  '<path d="M14 36 Q44 100 86 34 Q48 62 14 36 Z" fill="#F2C230"/>'+
  '<path d="M84 36 L88 24" stroke="#8C5A3C" stroke-width="4" stroke-linecap="round"/>'+
  '<circle cx="15" cy="37" r="2.6" fill="#8C5A3C"/>'+
  '<path d="M26 50 Q48 74 74 50" fill="none" stroke="#8C5A3C" stroke-width="1.5" opacity="0.35"/>');};
A.strawberry=function(){
  var seeds='';
  [[40,46],[54,44],[66,50],[34,58],[48,58],[62,62],[42,70],[54,74],[50,84]].forEach(function(p){seeds+='<ellipse cx="'+p[0]+'" cy="'+p[1]+'" rx="1.6" ry="2.4" fill="#F2C230"/>';});
  return S('<path d="M50 92 C22 74 16 44 28 34 Q50 26 72 34 C84 44 78 74 50 92 Z" fill="#D64545"/>'+seeds+
  '<polygon points="50,22 40,38 50,32 60,38" fill="#4CAF6A"/><polygon points="30,32 50,26 44,38" fill="#4CAF6A"/><polygon points="70,32 50,26 56,38" fill="#4CAF6A"/>'+
  '<rect x="48" y="12" width="4" height="14" rx="2" fill="#4CAF6A"/>');
};
A.grapes=function(){
  var rows=[[4,34],[3,48],[2,62],[1,76]],out='';
  rows.forEach(function(row){var n=row[0],y=row[1];for(var i=0;i<n;i++){var x=50+(i-(n-1)/2)*15;out+='<circle cx="'+x+'" cy="'+y+'" r="8.5" fill="#B8B3D9" stroke="#FFFFFF" stroke-width="1.5"/>';}});
  return S('<path d="M50 26 L54 12" stroke="#8C5A3C" stroke-width="4" stroke-linecap="round"/>'+
  '<ellipse cx="66" cy="16" rx="12" ry="6" transform="rotate(-15 66 16)" fill="#81B29A"/>'+out);
};
// flat blue bird kept as SVG: the 3D 'bird' icon is pink, and the k3 build step says "a blue bird"
A['k3:bluebird']=A.bird;
Object.assign(C.art,A);

Object.assign(C.cast,{
  k:{name:'زيد',en:'Zaid',body:'#81B29A',hair:'#3D405B',skin:'#B9845E',style:'short',voice:'rounded'},
  m:{name:'منى',en:'Mona',body:'#B8B3D9',hair:'#3D405B',skin:'#E8B894',style:'bun',voice:'airy'}
});

Object.assign(C.eps,{
k1:{id:'k1',n:1,section:'kids',lvl:'A1',title:'الألوان',blurb:'تعلّم أربعة ألوان مع زيد ومنى.',
 hero:{left:'k',right:'m',lm:'wave',rm:'smile',b1:"Hi! I'm Zaid.",b2:"Hi! I'm Mona.",label:'زيد ومنى يلوّحان ويبتسمان'},
 skills:[['أن تعرف اسم اللون','Red'],['أن تختار الصورة بلون صحيح','Blue'],['أن تصف شيئاً بلونه','A red apple']],
 tease:'في الحلقة القادمة نعدّ معاً من واحد إلى خمسة!',
 steps:[
  {t:'pick',ctx:'زيد يحمل صندوق ألوان.',q:'استمع، ثم اختر الصورة.',key:'p',label:'استمع واختر',who:'k',en:'Red',
   opts:[{art:'apple_red',label:'تفاحة حمراء'},{art:'ball_blue',label:'كرة زرقاء'},{art:'sun_yellow',label:'شمس صفراء'},{art:'leaf_green',label:'ورقة خضراء'}],a:0,listen:true,
   hint:'[[Red]] يعني أحمر، مثل التفاحة.',ok:'الفراولة والطماطم لونهما [[red]] أيضاً!'},
  {t:'pick',ctx:'منى تلعب بالكرة.',q:'استمع، ثم اختر الصورة.',key:'p2',label:'استمع واختر',who:'m',en:'Blue',
   opts:[{art:'ball_blue',label:'كرة زرقاء'},{art:'apple_red',label:'تفاحة حمراء'},{art:'leaf_green',label:'ورقة خضراء'}],a:0,listen:true,
   hint:'[[Blue]] يعني أزرق، مثل الكرة.',ok:'السماء والبحر لونهما [[blue]]!'},
  {t:'guess',ctx:'زيد يشير إلى الشمس.',q:'ماذا قال زيد؟',who:'k',mood:'smile',en:'Yellow!',
   opts:['أصفر','أخضر','أزرق'],a:0,hint:'انظر إلى الشمس. ما لونها؟',ok:'الشمس والموز لونهما [[yellow]]!'},
  {t:'pick',ctx:'منى في الحديقة.',q:'استمع، ثم اختر الصورة.',key:'p3',label:'استمع واختر',who:'m',en:'Green',
   opts:[{art:'leaf_green',label:'ورقة خضراء'},{art:'sun_yellow',label:'شمس صفراء'},{art:'ball_blue',label:'كرة زرقاء'},{art:'apple_red',label:'تفاحة حمراء'}],a:0,listen:true,
   hint:'[[Green]] يعني أخضر، مثل ورقة الشجر.',ok:'الشجر والعشب لونهما [[green]]!'},
  {t:'pair',ctx:'زيد يقول لوناً بصوت عالٍ.',q:'استمع جيداً. أيّ كلمة سمعت؟',key:'s',label:'استمع وميّز',
   words:[{en:'red',ar:'أحمر',art:'apple_red'},{en:'green',ar:'أخضر',art:'leaf_green'}],
   tip:'[[red]] قصيرة، و[[green]] فيها صوت «إيـي» طويل.'},
  {t:'match',ctx:'لنراجع كل الألوان!',q:'اسمع الكلمة، ثم صِلها بصورتها',key:'m',label:'طابق',
   pairs:[['Red','أحمر','apple_red'],['Blue','أزرق','ball_blue'],['Yellow','أصفر','sun_yellow'],['Green','أخضر','leaf_green']],ok:'رائع! تعرف الآن أربعة ألوان.'},
  {t:'build',ctx:'منى تريد تفاحة.',key:'b',label:'رتّب الكلمات',who:'m',say:'تفاحة حمراء',art:'apple_red',
   words:['a','red','apple','blue'],answer:'a red apple',show:'A red apple.',
   hint:'في الإنجليزية يأتي اللون قبل الشيء: [[red]] ثم [[apple]].',ok:'تذكّر: اللون أولاً، ثم الشيء!'},
  {t:'speak',ctx:'زيد يريد أن يسمع صوتك.',q:'قل اللون بصوت عالٍ.',key:'k',label:'تكلّم',model:'Blue',
   note:'افتح فمك كأنك تنفخ: [[blue]].',need:[['\\b(blue|blew|blu|bloo|bleu|boo)\\b','قل: [[blue]]']]}
 ]},

k2:{id:'k2',n:2,section:'kids',lvl:'A1',title:'الأرقام من 1 إلى 5',blurb:'عُدّ التفاح والكرات من واحد إلى خمسة.',
 hero:{left:'k',right:'m',lm:'smile',rm:'wave',b1:"Let's count!",b2:'One, two, three!',label:'زيد ومنى يعدّان معاً'},
 skills:[['أن تقول الأرقام من 1 إلى 5','One, two, three, four, five'],['أن تعدّ الأشياء','Three apples'],['أن تعرف الرقم حين تسمعه','Five']],
 tease:'في الحلقة القادمة نتعرّف إلى الحيوانات!',
 steps:[
  {t:'pick',ctx:'زيد عنده سلة تفاح.',q:'استمع، ثم اختر الصورة.',key:'p',label:'استمع واختر',who:'k',en:'One',
   opts:[{art:'apples1',label:'تفاحة واحدة'},{art:'apples2',label:'تفاحتان'},{art:'apples3',label:'ثلاث تفاحات'}],a:0,listen:true,
   hint:'[[One]] يعني واحد.',ok:'ارفع إصبعاً واحداً وقل: [[one]]!'},
  {t:'pick',ctx:'منى تلعب بالكرات.',q:'استمع، ثم اختر الصورة.',key:'p2',label:'استمع واختر',who:'m',en:'Two',
   opts:[{art:'balls2',label:'كرتان'},{art:'balls4',label:'أربع كرات'},{art:'balls1',label:'كرة واحدة'}],a:0,listen:true,
   hint:'[[Two]] يعني اثنان.',ok:'لك عينان اثنتان: [[two eyes]]!'},
  {t:'pick',ctx:'زيد يضع التفاح على الطاولة.',q:'استمع، ثم اختر الصورة.',key:'p3',label:'استمع واختر',who:'k',en:'Three',
   opts:[{art:'apples3',label:'ثلاث تفاحات'},{art:'apples5',label:'خمس تفاحات'},{art:'apples2',label:'تفاحتان'}],a:0,listen:true,
   hint:'[[Three]] يعني ثلاثة. عُدّ التفاح بإصبعك.',ok:'ضع لسانك بين أسنانك لتقول [[three]]!'},
  {t:'guess',ctx:'منى ترفع أصابعها.',q:'ماذا قالت منى؟',who:'m',mood:'smile',en:'Four!',
   opts:['أربعة','خمسة','اثنان'],a:0,hint:'عُدّ: [[one, two, three…]] ثم الرقم التالي.',ok:'للقطة أربع أرجل: [[four]]!'},
  {t:'pick',ctx:'زيد يرمي الكرات.',q:'استمع، ثم اختر الصورة.',key:'p4',label:'استمع واختر',who:'k',en:'Five',
   opts:[{art:'balls5',label:'خمس كرات'},{art:'balls3',label:'ثلاث كرات'},{art:'balls4',label:'أربع كرات'},{art:'balls2',label:'كرتان'}],a:0,listen:true,
   hint:'[[Five]] يعني خمسة. عُدّ الكرات واحدة واحدة.',ok:'في يدك خمس أصابع: [[five]]!'},
  {t:'match',ctx:'لنراجع الأرقام!',q:'اسمع الكلمة، ثم صِلها بصورتها',key:'m',label:'طابق',
   pairs:[['One','واحد','apples1'],['Three','ثلاثة','apples3'],['Four','أربعة','apples4'],['Five','خمسة','apples5']],ok:'أحسنت العدّ!'},
  {t:'build',ctx:'منى تعدّ تفاحها.',key:'b',label:'رتّب الكلمات',who:'m',say:'تفاحتان حمراوان',art:'apples2',
   words:['two','red','apples','one'],answer:'two red apples',show:'Two red apples.',
   hint:'ابدأ بالرقم، ثم اللون، ثم [[apples]].',ok:'حين نعدّ أكثر من واحد نضيف [[s]]: [[apple]] ← [[apples]].'},
  {t:'speak',ctx:'زيد ومنى يعدّان معاً.',q:'عُدّ بصوت عالٍ.',key:'k',label:'تكلّم',model:'One, two, three!',
   note:'عُدّ على أصابعك وأنت تتكلّم.',need:[['\\b(one|won|wan|1)\\b','ابدأ بـ [[one]]'],['\\b(two|to|too|tu|2)\\b','لا تنسَ [[two]]'],['\\b(three|tree|free|sree|tri|3)\\b','وأخيراً [[three]]']]}
 ]},

k3:{id:'k3',n:3,section:'kids',lvl:'A1',title:'الحيوانات',blurb:'قطة وكلب وطائر وسمكة وبقرة!',
 hero:{left:'k',right:'m',lm:'wave',rm:'smile',b1:'Look, a cat!',b2:'And a dog!',label:'زيد ومنى يشيران إلى الحيوانات'},
 skills:[['أن تعرف أسماء الحيوانات','Cat, dog, bird'],['أن تختار الحيوان حين تسمع اسمه','Fish'],['أن تصف حيواناً بلونه','A blue bird']],
 tease:'في الحلقة القادمة نأكل الفواكه اللذيذة!',
 steps:[
  {t:'pick',ctx:'زيد يسمع صوتاً في الحديقة.',q:'استمع، ثم اختر الصورة.',key:'p',label:'استمع واختر',who:'k',en:'Cat',
   opts:[{art:'cat',label:'قطة'},{art:'dog',label:'كلب'},{art:'fish',label:'سمكة'}],a:0,listen:true,
   hint:'[[Cat]] يعني قطة.',ok:'القطة تقول: [[meow]]!'},
  {t:'pick',ctx:'منى ترى حيواناً يهزّ ذيله.',q:'استمع، ثم اختر الصورة.',key:'p2',label:'استمع واختر',who:'m',en:'Dog',
   opts:[{art:'dog',label:'كلب'},{art:'cat',label:'قطة'},{art:'bird',label:'طائر'},{art:'cow',label:'بقرة'}],a:0,listen:true,
   hint:'[[Dog]] يعني كلب.',ok:'الكلب يقول: [[woof]]!'},
  {t:'guess',ctx:'زيد ينظر إلى الشجرة.',q:'ماذا قال زيد؟',who:'k',mood:'smile',en:'A bird!',
   opts:['طائر','سمكة','قطة'],a:0,hint:'ما الحيوان الذي يقف على الشجرة؟',ok:'الطائر يقول: [[tweet]]!'},
  {t:'pick',ctx:'منى تنظر في الماء.',q:'استمع، ثم اختر الصورة.',key:'p3',label:'استمع واختر',who:'m',en:'Fish',
   opts:[{art:'fish',label:'سمكة'},{art:'bird',label:'طائر'},{art:'cat',label:'قطة'}],a:0,listen:true,
   hint:'[[Fish]] يعني سمكة.',ok:'السمكة تسبح في الماء ولا تتكلّم!'},
  {t:'pick',ctx:'زيد في المزرعة.',q:'استمع، ثم اختر الصورة.',key:'p4',label:'استمع واختر',who:'k',en:'Cow',
   opts:[{art:'cow',label:'بقرة'},{art:'dog',label:'كلب'},{art:'cat',label:'قطة'},{art:'fish',label:'سمكة'}],a:0,listen:true,
   hint:'[[Cow]] يعني بقرة.',ok:'البقرة تقول: [[moo]] وتعطينا الحليب!'},
  {t:'match',ctx:'لنراجع الحيوانات!',q:'اسمع الكلمة، ثم صِلها بصورتها',key:'m',label:'طابق',
   pairs:[['Cat','قطة','cat'],['Dog','كلب','dog'],['Bird','طائر','bird'],['Fish','سمكة','fish']],ok:'تعرف الآن خمسة حيوانات!'},
  {t:'build',ctx:'منى ترى طائراً جميلاً.',key:'b',label:'رتّب الكلمات',who:'m',say:'طائر أزرق',art:'k3:bluebird',
   words:['a','blue','bird','fish'],answer:'a blue bird',show:'A blue bird.',
   hint:'اللون أولاً: [[blue]] ثم [[bird]].',ok:'تذكّر من حلقة الألوان: اللون قبل الشيء!'},
  {t:'speak',ctx:'القطة تنتظر أن تناديها.',q:'نادِ القطة بالإنجليزية.',key:'k',label:'تكلّم',model:'Cat',
   note:'صوت قصير وسريع: [[cat]].',need:[['\\b(cat|cats|kat|katt|cut|cad|kit)\\b','قل: [[cat]]']]}
 ]},

k4:{id:'k4',n:4,section:'kids',lvl:'A1',title:'الفواكه',blurb:'تفاحة وموزة وفراولة وعنب!',
 hero:{left:'k',right:'m',lm:'smile',rm:'smile',b1:'I like apples!',b2:'I like bananas!',label:'زيد ومنى يحملان الفواكه'},
 skills:[['أن تعرف أسماء الفواكه','Apple, banana'],['أن تختار الفاكهة حين تسمع اسمها','Grapes'],['أن تصف فاكهة بلونها','A yellow banana']],
 tease:'في الحلقة القادمة نتعرّف إلى أجزاء الجسم!',
 steps:[
  {t:'guess',ctx:'زيد يفتح سلة الفواكه.',q:'ماذا قال زيد؟',who:'k',mood:'smile',en:'An apple!',
   opts:['تفاحة','موزة','فراولة'],a:0,hint:'تذكّر: [[a red apple]].',ok:'نقول [[an apple]] لأن الكلمة تبدأ بصوت «آ».'},
  {t:'pick',ctx:'منى جائعة.',q:'استمع، ثم اختر الصورة.',key:'p',label:'استمع واختر',who:'m',en:'Banana',
   opts:[{art:'banana',label:'موزة'},{art:'apple',label:'تفاحة'},{art:'grapes',label:'عنب'}],a:0,listen:true,
   hint:'[[Banana]] يعني موزة.',ok:'قلها كأنها أغنية: با-نا-نا!'},
  {t:'pick',ctx:'زيد يختار فاكهة.',q:'استمع، ثم اختر الصورة.',key:'p2',label:'استمع واختر',who:'k',en:'Strawberry',
   opts:[{art:'strawberry',label:'فراولة'},{art:'banana',label:'موزة'},{art:'apple',label:'تفاحة'},{art:'grapes',label:'عنب'}],a:0,listen:true,
   hint:'[[Strawberry]] يعني فراولة.',ok:'الفراولة حمراء [[red]] وعليها بذور صغيرة كثيرة!'},
  {t:'pick',ctx:'منى تحب الحبّات الصغيرة.',q:'استمع، ثم اختر الصورة.',key:'p3',label:'استمع واختر',who:'m',en:'Grapes',
   opts:[{art:'grapes',label:'عنب'},{art:'strawberry',label:'فراولة'},{art:'banana',label:'موزة'}],a:0,listen:true,
   hint:'[[Grapes]] يعني عنب.',ok:'العنب حبّات كثيرة، لذلك نقول [[grapes]] بحرف [[s]].'},
  {t:'pair',ctx:'زيد يقول اسم فاكهة.',q:'استمع جيداً. أيّ كلمة سمعت؟',key:'s',label:'استمع وميّز',
   words:[{en:'banana',ar:'موزة',art:'banana'},{en:'grapes',ar:'عنب',art:'grapes'}],
   tip:'[[banana]] طويلة: با-نا-نا. و[[grapes]] قصيرة.'},
  {t:'match',ctx:'لنراجع الفواكه!',q:'اسمع الكلمة، ثم صِلها بصورتها',key:'m',label:'طابق',
   pairs:[['Apple','تفاحة','apple'],['Banana','موزة','banana'],['Strawberry','فراولة','strawberry'],['Grapes','عنب','grapes']],ok:'سلة الفواكه ممتلئة الآن!'},
  {t:'build',ctx:'منى تمسك موزة.',key:'b',label:'رتّب الكلمات',who:'m',say:'موزة صفراء',art:'banana',
   words:['a','yellow','banana','green'],answer:'a yellow banana',show:'A yellow banana.',
   hint:'اللون أولاً: [[yellow]] ثم [[banana]].',ok:'الموز الأخضر لم ينضج بعد، والأصفر جاهز للأكل!'},
  {t:'speak',ctx:'زيد يريد موزة.',q:'قل اسم الفاكهة.',key:'k',label:'تكلّم',model:'Banana',
   note:'قلها ببطء: با-نا-نا.',need:[['\\b(banana|bananas|bannana|banan|nana|banane)\\b','قل: [[banana]]']]}
 ]}
});
})();
