window.CONTENT=window.CONTENT||{eps:{},art:{},cast:{},tests:{}};
(function(){
var C=window.CONTENT;
var S=function(b){return '<svg viewBox="0 0 100 100" aria-hidden="true">'+b+'</svg>';};
var SKIN='#8C5A3C',HAIR='#3D405B';
var line=function(d,col,w){return '<path d="'+d+'" fill="none" stroke="'+col+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';};

// ---- body parts ----
var handShape=function(){return ''+
  '<rect x="31" y="20" width="10" height="40" rx="5" fill="'+SKIN+'"/>'+
  '<rect x="43" y="12" width="10" height="46" rx="5" fill="'+SKIN+'"/>'+
  '<rect x="55" y="14" width="10" height="44" rx="5" fill="'+SKIN+'"/>'+
  '<rect x="67" y="22" width="9" height="38" rx="4.5" fill="'+SKIN+'"/>'+
  '<rect x="22" y="42" width="11" height="32" rx="5.5" fill="'+SKIN+'" transform="rotate(-35 30 72)"/>'+
  '<rect x="30" y="44" width="46" height="38" rx="15" fill="'+SKIN+'"/>'+
  '<rect x="32" y="80" width="42" height="14" rx="3" fill="#81B29A"/>';};
var footShape=function(){return ''+
  '<ellipse cx="50" cy="64" rx="15" ry="27" fill="'+SKIN+'"/>'+
  '<circle cx="40" cy="31" r="6.5" fill="'+SKIN+'"/><circle cx="51" cy="28" r="5" fill="'+SKIN+'"/><circle cx="60" cy="30" r="4.4" fill="'+SKIN+'"/>'+
  '<circle cx="66.5" cy="35" r="3.8" fill="'+SKIN+'"/><circle cx="71" cy="41" r="3.2" fill="'+SKIN+'"/>';};
var eye=function(cx){return '<path d="M'+(cx-17)+' 54 Q'+cx+' 36 '+(cx+17)+' 54 Q'+cx+' 70 '+(cx-17)+' 54 Z" fill="#FFFFFF"/>'+
  '<circle cx="'+cx+'" cy="54" r="8" fill="#3D5A80"/><circle cx="'+cx+'" cy="54" r="4" fill="#1C2430"/><circle cx="'+(cx+2.5)+'" cy="51" r="2" fill="#FFFFFF"/>'+
  line('M'+(cx-15)+' 34 Q'+cx+' 26 '+(cx+15)+' 34',HAIR,4.5);};

// ---- weather & clothes ----
var sun=function(cx,cy,r,ray){var out='';for(var i=0;i<8;i++){out+='<rect x="'+(cx-ray*0.22)+'" y="'+(cy-r-ray*1.15)+'" width="'+(ray*0.44)+'" height="'+ray+'" rx="'+(ray*0.22)+'" fill="#F2C230" transform="rotate('+(i*45)+' '+cx+' '+cy+')"/>';}
  return out+'<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="#F2C230"/>';};
var cloud=function(x,y,k,col){return '<g transform="translate('+x+' '+y+') scale('+k+')"><circle cx="-14" cy="4" r="12" fill="'+col+'"/><circle cx="2" cy="-6" r="16" fill="'+col+'"/><circle cx="18" cy="4" r="11" fill="'+col+'"/><rect x="-26" y="2" width="56" height="14" rx="7" fill="'+col+'"/></g>';};
var thermo=function(x,level,col){ // x = centre, level 0..1
  var top=14,bot=70,h=(bot-top)*level;
  return '<rect x="'+(x-8)+'" y="'+(top-4)+'" width="16" height="'+(bot-top+12)+'" rx="8" fill="#E8EEF5"/>'+
   '<circle cx="'+x+'" cy="80" r="14" fill="#E8EEF5"/>'+
   '<rect x="'+(x-4)+'" y="'+(bot-h)+'" width="8" height="'+(h+4)+'" rx="4" fill="'+col+'"/>'+
   '<circle cx="'+x+'" cy="80" r="9" fill="'+col+'"/>';};

// ---- house ----
var bed=function(blanket,legH){legH=legH||8;return ''+
  '<rect x="8" y="'+(36)+'" width="9" height="'+(40+legH)+'" rx="3" fill="#8C5A3C"/>'+
  '<rect x="14" y="56" width="76" height="12" rx="4" fill="#E8EEF5"/>'+
  '<rect x="18" y="47" width="20" height="11" rx="5.5" fill="#FFFFFF"/>'+
  '<path d="M36 54 Q36 50 42 50 H86 Q92 50 92 56 V68 H36 Z" fill="'+blanket+'"/>'+
  '<rect x="12" y="68" width="80" height="7" rx="2" fill="#8C5A3C"/>'+
  '<rect x="84" y="74" width="7" height="'+legH+'" rx="2" fill="#8C5A3C"/>';};
var catHead=function(x,y,k){return '<g transform="translate('+x+' '+y+') scale('+k+')">'+
  '<polygon points="-15,-6 -12,-22 -2,-12" fill="#B8B3D9"/><polygon points="15,-6 12,-22 2,-12" fill="#B8B3D9"/>'+
  '<circle cx="0" cy="0" r="15" fill="#B8B3D9"/>'+
  '<circle cx="-6" cy="-2" r="2.6" fill="#1C2430"/><circle cx="6" cy="-2" r="2.6" fill="#1C2430"/>'+
  '<polygon points="-3,4 3,4 0,7.5" fill="#C9627A"/></g>';};

// ---- kids in action (faceless) ----
var head=function(x,y,bun){return (bun?'<circle cx="'+(x+7)+'" cy="'+(y-9)+'" r="6" fill="'+HAIR+'"/>':'')+
  '<circle cx="'+x+'" cy="'+y+'" r="10" fill="'+SKIN+'"/>'+
  '<path d="M'+(x-10.5)+' '+(y-1)+' A10.5 10.5 0 0 1 '+(x+10.5)+' '+(y-1)+' Q'+x+' '+(y-5)+' '+(x-10.5)+' '+(y-1)+' Z" fill="'+HAIR+'"/>';};
var note=function(x,y,col){return '<ellipse cx="'+x+'" cy="'+y+'" rx="5" ry="4" fill="'+col+'" transform="rotate(-20 '+x+' '+y+')"/>'+
  '<rect x="'+(x+3)+'" y="'+(y-18)+'" width="2.6" height="18" fill="'+col+'"/>'+
  '<path d="M'+(x+5)+' '+(y-18)+' Q'+(x+13)+' '+(y-14)+' '+(x+11)+' '+(y-6)+'" fill="none" stroke="'+col+'" stroke-width="2.6" stroke-linecap="round"/>';};

var A={
 'k5:head':function(){return S(
  '<path d="M16 100 C16 80 32 70 50 70 C68 70 84 80 84 100 Z" fill="#81B29A"/>'+
  '<rect x="43" y="58" width="14" height="16" fill="'+SKIN+'"/>'+
  '<circle cx="24" cy="44" r="6" fill="'+SKIN+'"/><circle cx="76" cy="44" r="6" fill="'+SKIN+'"/>'+
  '<circle cx="50" cy="40" r="26" fill="'+SKIN+'"/>'+
  '<path d="M23 38 A27 27 0 0 1 77 38 Q50 26 23 38 Z" fill="'+HAIR+'"/>'+
  '<path d="M44 74 L50 82 L56 74 Z" fill="#E8EEF5"/>');},
 'k5:eyes':function(){return S(
  '<rect x="4" y="22" width="92" height="56" rx="20" fill="'+SKIN+'"/>'+eye(29)+eye(71));},
 'k5:nose':function(){return S(
  '<circle cx="50" cy="50" r="46" fill="#E8EEF5"/>'+
  '<path d="M30 92 V74 H52 V92 Z" fill="'+SKIN+'"/>'+
  '<path d="M18 46 C18 22 34 12 50 12 C64 12 70 22 70 32 L70 36 L90 60 Q93 67 86 68 L71 68 L70 72 Q68 80 58 80 H40 C26 80 18 66 18 46 Z" fill="'+SKIN+'"/>'+
  '<path d="M17 44 C15 20 32 9 50 10 C64 11 72 20 70 30 Q52 24 40 30 Q32 40 26 50 Z" fill="'+HAIR+'"/>'+
  '<ellipse cx="34" cy="50" rx="5" ry="8" fill="#1C2430" opacity="0.2"/>'+
  '<circle cx="80" cy="58" r="17" fill="none" stroke="#C9627A" stroke-width="3.5"/>');},
 'k5:hand':function(){return S(handShape());},
 'k5:hands':function(){return S(
  '<g transform="translate(-4 12) scale(0.62)">'+handShape()+'</g>'+
  '<g transform="translate(104 12) scale(-0.62 0.62)">'+handShape()+'</g>');},
 'k5:feet':function(){return S(
  '<g transform="translate(-14 2)">'+footShape()+'</g>'+
  '<g transform="translate(114 6) scale(-1 1)">'+footShape()+'</g>');},

 'k6:sunny':function(){return S(
  '<circle cx="50" cy="50" r="46" fill="#9CC3D5"/>'+sun(46,46,17,11)+cloud(68,70,0.75,'#FFFFFF'));},
 'k6:rainy':function(){
  var d='',pts=[[24,66],[42,74],[60,66],[78,74],[32,86],[52,90],[70,86]];
  pts.forEach(function(p){d+='<path d="M'+p[0]+' '+(p[1]-8)+' Q'+(p[0]+5)+' '+p[1]+' '+p[0]+' '+(p[1]+3)+' Q'+(p[0]-5)+' '+p[1]+' '+p[0]+' '+(p[1]-8)+' Z" fill="#3D5A80"/>';});
  return S(cloud(50,34,1.35,'#9CC3D5')+d);},
 'k6:cold':function(){
  var arms='';
  for(var i=0;i<3;i++){arms+='<g transform="rotate('+(i*60)+' 40 50)">'+line('M40 16 V84',"#3D5A80",5)+line('M32 24 L40 31 L48 24 M32 76 L40 69 L48 76','#3D5A80',4)+'</g>';}
  return S(arms+'<circle cx="40" cy="50" r="5" fill="#3D5A80"/>'+thermo(82,0.18,'#9CC3D5'));},
 'k6:hot':function(){return S(
  sun(68,30,14,9)+thermo(32,0.92,'#C9627A')+
  line('M56 62 Q60 56 56 50 Q52 44 56 38','#C9627A',3)+line('M68 72 Q72 66 68 60 Q64 54 68 48','#C9627A',3)+line('M80 82 Q84 76 80 70 Q76 64 80 58','#C9627A',3));},
 'k6:hat':function(){return S(
  '<ellipse cx="50" cy="64" rx="46" ry="14" fill="#3D5A80"/>'+
  '<path d="M26 64 Q24 30 50 28 Q76 30 74 64 Z" fill="#3D5A80"/>'+
  '<path d="M25.5 54 Q50 60 74.5 54 L74 64 Q50 70 26 64 Z" fill="#C9627A"/>'+
  '<ellipse cx="38" cy="40" rx="4" ry="8" fill="#FFFFFF" opacity="0.25"/>');},
 'k6:coat':function(){return S(
  '<path d="M34 10 L18 16 L8 60 L20 64 L26 40 V94 H74 V40 L80 64 L92 60 L82 16 L66 10 Q50 20 34 10 Z" fill="#81B29A"/>'+
  '<path d="M34 10 L50 40 L40 46 L30 18 Z M66 10 L50 40 L60 46 L70 18 Z" fill="#5E9C7F"/>'+
  '<rect x="49" y="40" width="2" height="54" fill="#3D405B" opacity="0.4"/>'+
  '<circle cx="44" cy="52" r="2.6" fill="#3D405B"/><circle cx="44" cy="66" r="2.6" fill="#3D405B"/><circle cx="44" cy="80" r="2.6" fill="#3D405B"/>'+
  '<rect x="30" y="70" width="12" height="3" rx="1.5" fill="#3D405B" opacity="0.5"/><rect x="58" y="70" width="12" height="3" rx="1.5" fill="#3D405B" opacity="0.5"/>'+
  '<rect x="8" y="56" width="12" height="7" rx="2" fill="#5E9C7F" transform="rotate(10 14 60)"/><rect x="80" y="56" width="12" height="7" rx="2" fill="#5E9C7F" transform="rotate(-10 86 60)"/>');},

 'k7:kitchen':function(){return S(
  '<rect x="8" y="50" width="84" height="42" rx="3" fill="#81B29A"/>'+
  '<rect x="6" y="46" width="88" height="7" rx="2" fill="#3D405B"/>'+
  '<rect x="14" y="58" width="32" height="28" rx="2" fill="#5E9C7F"/><rect x="54" y="58" width="32" height="28" rx="2" fill="#5E9C7F"/>'+
  '<rect x="38" y="66" width="3" height="10" rx="1.5" fill="#E8EEF5"/><rect x="59" y="66" width="3" height="10" rx="1.5" fill="#E8EEF5"/>'+
  '<rect x="26" y="26" width="40" height="20" rx="4" fill="#C9627A"/><rect x="20" y="24" width="52" height="6" rx="3" fill="#C9627A"/>'+
  '<rect x="10" y="28" width="12" height="4" rx="2" fill="#3D405B"/><rect x="70" y="28" width="12" height="4" rx="2" fill="#3D405B"/>'+
  '<rect x="42" y="18" width="8" height="6" rx="2" fill="#3D405B"/>'+
  line('M34 14 Q30 9 34 4','#9CC3D5',3)+line('M58 14 Q54 9 58 4','#9CC3D5',3)+
  '<rect x="78" y="10" width="3" height="18" fill="#3D405B"/><circle cx="79.5" cy="32" r="7" fill="#3D405B"/>');},
 'k7:bedroom':function(){return S(
  '<rect x="50" y="8" width="40" height="32" rx="3" fill="#3D405B"/><rect x="54" y="12" width="32" height="24" fill="#9CC3D5"/>'+
  '<rect x="69" y="12" width="2" height="24" fill="#3D405B"/><circle cx="62" cy="20" r="4" fill="#F2C230"/>'+
  '<rect x="18" y="16" width="16" height="12" rx="2" fill="#F2C230"/><rect x="25" y="28" width="2" height="12" fill="#3D405B"/>'+
  '<g transform="translate(0 14)">'+bed('#B8B3D9')+'</g>');},
 'k7:bathroom':function(){return S(
  line('M86 92 V20 Q86 10 76 10 H62','#3D405B',4)+
  '<path d="M52 10 H72 Q72 20 62 20 Q52 20 52 10 Z" fill="#3D5A80"/>'+
  '<ellipse cx="56" cy="28" rx="1.8" ry="3" fill="#9CC3D5"/><ellipse cx="64" cy="30" rx="1.8" ry="3" fill="#9CC3D5"/><ellipse cx="60" cy="38" rx="1.8" ry="3" fill="#9CC3D5"/>'+
  '<circle cx="24" cy="50" r="8" fill="#E8EEF5"/><circle cx="36" cy="46" r="10" fill="#E8EEF5"/><circle cx="50" cy="48" r="9" fill="#E8EEF5"/><circle cx="64" cy="50" r="8" fill="#E8EEF5"/>'+
  '<circle cx="30" cy="36" r="4" fill="#E8EEF5"/><circle cx="46" cy="34" r="3" fill="#E8EEF5"/>'+
  '<path d="M6 52 H82 V64 Q82 82 64 82 H24 Q6 82 6 64 Z" fill="#9CC3D5"/>'+
  '<rect x="4" y="50" width="80" height="6" rx="3" fill="#3D5A80"/>'+
  '<rect x="16" y="82" width="6" height="8" rx="2" fill="#3D5A80"/><rect x="66" y="82" width="6" height="8" rx="2" fill="#3D5A80"/>'+
  '<circle cx="62" cy="44" r="5" fill="#F2C230"/><ellipse cx="58" cy="49" rx="9" ry="5" fill="#F2C230"/><polygon points="66,43 71,45 66,47" fill="#C9627A"/>');},
 'k7:garden':function(){
  var fl=function(x,y,col){var p='';for(var i=0;i<5;i++){p+='<circle cx="'+(x+7*Math.cos(i*1.2566))+'" cy="'+(y+7*Math.sin(i*1.2566))+'" r="5" fill="'+col+'"/>';}
   return '<rect x="'+(x-1.5)+'" y="'+y+'" width="3" height="'+(90-y)+'" fill="#5E9C7F"/>'+p+'<circle cx="'+x+'" cy="'+y+'" r="3.5" fill="#F2C230"/>';};
  var fence='';for(var i=0;i<7;i++){fence+='<path d="M'+(6+i*13)+' 72 V52 L'+(11+i*13)+' 46 L'+(16+i*13)+' 52 V72 Z" fill="#8C5A3C"/>';}
  return S('<circle cx="80" cy="16" r="8" fill="#F2C230"/>'+
   fence+'<rect x="4" y="56" width="92" height="4" fill="#8C5A3C"/>'+
   '<rect x="64" y="40" width="8" height="40" fill="#8C5A3C"/><circle cx="68" cy="32" r="18" fill="#81B29A"/><circle cx="56" cy="42" r="10" fill="#81B29A"/><circle cx="80" cy="42" r="10" fill="#81B29A"/>'+
   '<rect x="0" y="78" width="100" height="22" fill="#81B29A"/>'+
   fl(18,62,'#C9627A')+fl(38,68,'#B8B3D9')+fl(88,66,'#C9627A'));},
 'k7:under':function(){return S(
  bed('#3D5A80',22)+catHead(50,85,0.85));},
 'k7:on':function(){return S(
  bed('#3D5A80',22)+
  '<path d="M64 46 C76 46 78 34 72 30" fill="none" stroke="#B8B3D9" stroke-width="4" stroke-linecap="round"/>'+
  '<ellipse cx="56" cy="44" rx="12" ry="9" fill="#B8B3D9"/>'+catHead(52,28,0.8));},

 'k8:run':function(){return S(
  line('M6 40 H22 M2 52 H18 M8 64 H22','#9CC3D5',3.5)+
  line('M54 36 L44 60','#81B29A',13)+
  line('M52 40 L66 50 L74 44','#81B29A',7)+line('M50 40 L36 48 L30 40','#81B29A',7)+
  '<circle cx="75" cy="43" r="4" fill="'+SKIN+'"/><circle cx="29" cy="39" r="4" fill="'+SKIN+'"/>'+
  line('M44 60 L60 72 L58 88','#3D5A80',8)+line('M44 60 L34 76 L20 74','#3D5A80',8)+
  '<ellipse cx="62" cy="90" rx="7" ry="3.5" fill="#1C2430"/><ellipse cx="16" cy="74" rx="3.5" ry="6" fill="#1C2430" transform="rotate(20 16 74)"/>'+
  head(58,22,false));},
 'k8:jump':function(){return S(
  '<ellipse cx="50" cy="93" rx="20" ry="4" fill="#B8B3D9" opacity="0.6"/>'+
  line('M36 84 V90 M50 82 V90 M64 84 V90','#9CC3D5',3)+
  line('M50 34 V56','#B8B3D9',14)+
  line('M49 38 L36 26 L30 12','#B8B3D9',7)+line('M51 38 L64 26 L70 12','#B8B3D9',7)+
  '<circle cx="30" cy="10" r="4" fill="'+SKIN+'"/><circle cx="70" cy="10" r="4" fill="'+SKIN+'"/>'+
  line('M46 56 L36 66 L42 76','#3D5A80',8)+line('M54 56 L64 66 L58 76','#3D5A80',8)+
  '<ellipse cx="44" cy="78" rx="6" ry="3.5" fill="#1C2430"/><ellipse cx="56" cy="78" rx="6" ry="3.5" fill="#1C2430"/>'+
  head(50,22,true));},
 'k8:swim':function(){return S(
  line('M46 60 Q54 34 74 36',SKIN,7)+'<circle cx="76" cy="36" r="4.5" fill="'+SKIN+'"/>'+
  '<circle cx="80" cy="30" r="2.5" fill="#9CC3D5"/><circle cx="86" cy="38" r="2" fill="#9CC3D5"/>'+
  head(36,52,false)+
  '<path d="M0 60 Q12 54 25 60 T50 60 T75 60 T100 60 V100 H0 Z" fill="#9CC3D5"/>'+
  '<path d="M0 78 Q12 72 25 78 T50 78 T75 78 T100 78 V100 H0 Z" fill="#3D5A80"/>'+
  '<path d="M14 66 Q20 63 26 66 M60 68 Q66 65 72 68" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>');},
 'k8:sing':function(){return S(
  line('M40 40 V68','#B8B3D9',15)+
  line('M38 70 L34 92 M42 70 L46 92','#3D5A80',8)+
  line('M41 44 L52 54 L54 42','#B8B3D9',7)+
  '<circle cx="54" cy="40" r="4" fill="'+SKIN+'"/>'+
  '<rect x="52" y="30" width="4" height="12" rx="2" fill="#3D405B"/><circle cx="54" cy="28" r="5" fill="#1C2430"/>'+
  line('M39 44 L30 58','#B8B3D9',7)+'<circle cx="29" cy="60" r="4" fill="'+SKIN+'"/>'+
  head(40,26,true)+
  note(68,36,'#C9627A')+note(82,58,'#3D5A80')+note(70,78,'#81B29A'));}
};
Object.assign(C.art,A);

Object.assign(C.eps,{
k5:{id:'k5',n:5,section:'kids',lvl:'A1',title:'جسمي',blurb:'رأس وعينان وأنف ويدان وقدمان!',
 hero:{left:'k',right:'m',lm:'wave',rm:'smile',b1:'Touch your nose!',b2:'Touch your head!',label:'زيد ومنى يلعبان لعبة أجزاء الجسم'},
 skills:[['أن تعرف أجزاء الجسم','Head, eyes, nose'],['أن تختار الصورة حين تسمع الكلمة','Hands, feet'],['أن تفهم أمراً بسيطاً','Touch your nose!']],
 tease:'في الحلقة القادمة: هل الجو مشمس أم ماطر؟',
 steps:[
  {t:'pick',ctx:'زيد يلعب لعبة الجسم.',q:'استمع، ثم اختر الصورة.',key:'p',label:'استمع واختر',who:'k',en:'Head',
   opts:[{art:'k5:head',label:'رأس'},{art:'k5:hand',label:'يد'},{art:'k5:feet',label:'قدمان'}],a:0,listen:true,
   hint:'[[Head]] يعني رأس.',ok:'ضع يدك على رأسك وقل: [[head]]!'},
  {t:'pick',ctx:'منى تنظر حولها.',q:'استمع، ثم اختر الصورة.',key:'p2',label:'استمع واختر',who:'m',en:'Eyes',
   opts:[{art:'k5:eyes',label:'عينان'},{art:'k5:nose',label:'أنف'},{art:'k5:hands',label:'يدان'},{art:'k5:feet',label:'قدمان'}],a:0,listen:true,
   hint:'[[Eyes]] يعني عينان. نرى بهما.',ok:'لك عينان اثنتان، لذلك نقول [[eyes]] بحرف [[s]].'},
  {t:'guess',ctx:'زيد يشير إلى وسط وجهه ويضحك.',q:'ماذا قال زيد؟',who:'k',mood:'smile',en:'My nose!',
   opts:['أنفي!','عيني!','يدي!'],a:0,hint:'ماذا يوجد في وسط الوجه؟',ok:'نشمّ الزهور بالأنف: [[nose]]!'},
  {t:'pick',ctx:'منى تمشي بلا حذاء على العشب.',q:'استمع، ثم اختر الصورة.',key:'p3',label:'استمع واختر',who:'m',en:'Feet',
   opts:[{art:'k5:feet',label:'قدمان'},{art:'k5:hands',label:'يدان'},{art:'k5:head',label:'رأس'},{art:'k5:eyes',label:'عينان'}],a:0,listen:true,
   hint:'[[Feet]] يعني قدمان. نمشي بهما.',ok:'قدم واحدة [[foot]]، وقدمان [[feet]]!'},
  {t:'pair',ctx:'زيد يقول كلمة بسرعة.',q:'استمع جيداً. أيّ كلمة سمعت؟',key:'s',label:'استمع وميّز',
   words:[{en:'head',ar:'رأس',art:'k5:head'},{en:'hand',ar:'يد',art:'k5:hand'}],
   tip:'[[head]] فيها صوت «إِ» قصير: هِد. و[[hand]] فيها «آ» مفتوحة كأنك تبتسم: هاند.'},
  {t:'match',ctx:'لنراجع أجزاء الجسم!',q:'اسمع الكلمة، ثم صِلها بصورتها',key:'m',label:'طابق',
   pairs:[['Eyes','عينان','k5:eyes'],['Nose','أنف','k5:nose'],['Hands','يدان','k5:hands'],['Feet','قدمان','k5:feet']],ok:'رائع! تعرف الآن أجزاء جسمك بالإنجليزية.'},
  {t:'build',ctx:'منى تلعب لعبة الأوامر.',key:'b',label:'رتّب الكلمات',who:'m',say:'المس أنفك!',art:'k5:nose',
   words:['Touch','your','nose','eyes'],answer:'Touch your nose',show:'Touch your nose!',
   hint:'ابدأ بالفعل [[Touch]]، ثم [[your]]، ثم جزء الجسم.',ok:'العب مع أصدقائك: [[Touch your head!]] [[Touch your feet!]]'},
  {t:'speak',ctx:'دورك في لعبة الأوامر!',q:'قل الأمر بصوت عالٍ.',key:'k',label:'تكلّم',model:'Touch your nose!',
   note:'المس أنفك وأنت تقولها: [[touch your nose]].',
   need:[['\\b(touch|tach|tatch|tuch|tutch|dutch|touched)\\b','ابدأ بـ [[touch]]'],['\\b(nose|knows|nos|noes|noise|nouse|nows)\\b','ثم قل: [[nose]]']]}
 ]},

k6:{id:'k6',n:6,section:'kids',lvl:'A1',title:'الطقس والملابس',blurb:'مشمس أم ماطر؟ بارد أم حار؟ ماذا نلبس؟',
 hero:{left:'k',right:'m',lm:'smile',rm:'wave',b1:'It\'s sunny!',b2:'Wear a hat!',label:'زيد ومنى في يوم مشمس'},
 skills:[['أن تصف الطقس','It\'s sunny!'],['أن تقول إنك تشعر بالبرد أو الحر','I\'m cold.'],['أن تعرف ملابس الطقس','A hat, a coat']],
 tease:'في الحلقة القادمة نزور بيت زيد… أين القطة؟',
 steps:[
  {t:'pick',ctx:'زيد ينظر من النافذة.',q:'استمع، ثم اختر الصورة.',key:'p',label:'استمع واختر',who:'k',en:'Sunny',
   opts:[{art:'k6:sunny',label:'مشمس'},{art:'k6:rainy',label:'ماطر'},{art:'k6:cold',label:'بارد'}],a:0,listen:true,
   hint:'[[Sunny]] يعني مشمس.',ok:'حين نرى الشمس نقول: [[It\'s sunny!]]'},
  {t:'pick',ctx:'منى تسمع صوت الماء على النافذة.',q:'استمع، ثم اختر الصورة.',key:'p2',label:'استمع واختر',who:'m',en:'Rainy',
   opts:[{art:'k6:rainy',label:'ماطر'},{art:'k6:sunny',label:'مشمس'},{art:'k6:hot',label:'حار'},{art:'k6:cold',label:'بارد'}],a:0,listen:true,
   hint:'[[Rainy]] يعني ماطر.',ok:'خذ مظلّتك! [[It\'s rainy!]]'},
  {t:'guess',ctx:'زيد يرتجف ويضمّ يديه.',q:'ماذا قال زيد؟',who:'k',mood:'',en:'I\'m cold!',
   opts:['أشعر بالبرد!','أشعر بالحر!','أنا جائع!'],a:0,hint:'زيد يرتجف. هل الجو بارد أم حار؟',ok:'[[cold]] بارد، و[[hot]] حار.'},
  {t:'pick',ctx:'منى تساعد زيد.',q:'استمع، ثم اختر الصورة.',key:'p3',label:'استمع واختر',who:'m',en:'A coat',
   opts:[{art:'k6:coat',label:'معطف'},{art:'k6:hat',label:'قبعة'},{art:'shirt:blue',label:'قميص'}],a:0,listen:true,
   hint:'[[A coat]] يعني معطف.',ok:'نلبس [[a coat]] حين يكون الجو باردًا.'},
  {t:'pair',ctx:'الشمس قوية اليوم!',q:'استمع جيداً. أيّ كلمة سمعت؟',key:'s',label:'استمع وميّز',
   words:[{en:'hat',ar:'قبعة',art:'k6:hat'},{en:'hot',ar:'حار',art:'k6:hot'}],
   tip:'[[hat]] فيها «آ» مفتوحة كأنك تبتسم: هات. و[[hot]] فيها «أو» قصيرة والفم مستدير: هوت.'},
  {t:'match',ctx:'لنراجع الطقس والملابس!',q:'اسمع الكلمة، ثم صِلها بصورتها',key:'m',label:'طابق',
   pairs:[['Sunny','مشمس','k6:sunny'],['Rainy','ماطر','k6:rainy'],['Cold','بارد','k6:cold'],['Hat','قبعة','k6:hat']],ok:'أحسنت! تعرف الآن كيف تصف الطقس.'},
  {t:'build',ctx:'زيد يفتح الباب ويرى الشمس.',key:'b',label:'رتّب الكلمات',who:'k',say:'الجو مشمس اليوم!',art:'k6:sunny',
   words:['It\'s','sunny','today','rainy'],answer:'It\'s sunny today',show:'It\'s sunny today!',
   hint:'ابدأ بـ [[It\'s]]، ثم الطقس، ثم [[today]].',ok:'ونقول أيضاً: [[It\'s rainy today!]] و[[It\'s cold today!]]'},
  {t:'speak',ctx:'منى تسألك: كيف الجو اليوم؟',q:'قل إن الجو مشمس.',key:'k',label:'تكلّم',model:'It\'s sunny!',
   note:'قلها بابتسامة: [[It\'s sunny!]]',
   need:[['\\b(sunny|sunni|suny|sonny|sunnie|sun|sunday)\\b','قل: [[sunny]]']]}
 ]},

k7:{id:'k7',n:7,section:'kids',lvl:'A1',title:'بيتي',blurb:'المطبخ وغرفة النوم والحمّام والحديقة… وأين القطة؟',
 hero:{left:'k',right:'m',lm:'',rm:'smile',b1:'Where\'s the cat?',b2:'Under the bed!',label:'زيد يبحث عن القطة ومنى تشير إلى السرير'},
 skills:[['أن تعرف غرف البيت','Kitchen, bedroom'],['أن تقول أين أنت','I\'m in the garden.'],['أن تقول أين الشيء','The cat is under the bed.']],
 tease:'في الحلقة القادمة: ماذا تستطيع أن تفعل؟ هل تقفز؟ هل تسبح؟',
 steps:[
  {t:'pick',ctx:'زيد جائع ويبحث عن الطعام.',q:'استمع، ثم اختر الصورة.',key:'p',label:'استمع واختر',who:'k',en:'Kitchen',
   opts:[{art:'k7:kitchen',label:'مطبخ'},{art:'k7:bedroom',label:'غرفة نوم'},{art:'k7:garden',label:'حديقة'}],a:0,listen:true,
   hint:'[[Kitchen]] يعني مطبخ.',ok:'في المطبخ نطبخ الطعام: [[kitchen]].'},
  {t:'pick',ctx:'منى متعبة وتريد أن تنام.',q:'استمع، ثم اختر الصورة.',key:'p2',label:'استمع واختر',who:'m',en:'Bedroom',
   opts:[{art:'k7:bedroom',label:'غرفة نوم'},{art:'k7:bathroom',label:'حمّام'},{art:'k7:kitchen',label:'مطبخ'},{art:'k7:garden',label:'حديقة'}],a:0,listen:true,
   hint:'[[Bedroom]] يعني غرفة النوم.',ok:'[[bed]] سرير، و[[bedroom]] غرفة النوم!'},
  {t:'guess',ctx:'زيد يلعب بين الأزهار والأشجار.',q:'ماذا قال زيد؟',who:'k',mood:'wave',en:'I\'m in the garden!',
   opts:['أنا في الحديقة!','أنا في المطبخ!','أنا في الحمّام!'],a:0,hint:'أين نجد الأزهار والأشجار؟',ok:'نلعب بالكرة في [[the garden]].'},
  {t:'pick',ctx:'زيد يسأل: أين القطة؟ منى تجيب.',q:'استمع، ثم اختر الصورة.',key:'p3',label:'استمع واختر',who:'m',en:'Under the bed!',
   opts:[{art:'k7:under',label:'تحت السرير'},{art:'k7:on',label:'على السرير'}],a:0,listen:true,
   hint:'[[Under]] يعني تحت.',ok:'[[under]] تحت، و[[on]] على.'},
  {t:'pair',ctx:'منى تقول اسم غرفة.',q:'استمع جيداً. أيّ كلمة سمعت؟',key:'s',label:'استمع وميّز',
   words:[{en:'bedroom',ar:'غرفة نوم',art:'k7:bedroom'},{en:'bathroom',ar:'حمّام',art:'k7:bathroom'}],
   tip:'[[bedroom]] تبدأ بـ «بِد» مثل [[bed]]. و[[bathroom]] تبدأ بـ «باث» واللسان بين الأسنان.'},
  {t:'match',ctx:'لنتجوّل في البيت!',q:'اسمع الكلمة، ثم صِلها بصورتها',key:'m',label:'طابق',
   pairs:[['Kitchen','مطبخ','k7:kitchen'],['Bedroom','غرفة نوم','k7:bedroom'],['Bathroom','حمّام','k7:bathroom'],['Garden','حديقة','k7:garden']],ok:'رائع! تعرف الآن غرف البيت.'},
  {t:'build',ctx:'وجدتَ القطة!',key:'b',label:'رتّب الكلمات',who:'k',say:'القطة تحت السرير.',art:'k7:under',
   words:['The','cat','is','under','the','bed','on'],answer:'The cat is under the bed',show:'The cat is under the bed.',
   hint:'ابدأ بـ [[The cat]]، ثم [[is]]، ثم المكان: [[under the bed]].',ok:'وإذا قفزت القطة إلى الأعلى نقول: [[The cat is on the bed.]]'},
  {t:'speak',ctx:'زيد يسألك: أين القطة؟',q:'قل له أين القطة.',key:'k',label:'تكلّم',model:'Under the bed!',
   note:'قلها ببطء: [[un-der the bed]].',
   need:[['\\b(under|onder|ander|undr|anda|wonder|hunter)\\b','قل: [[under]]'],['\\b(bed|bad|bet|bid|bread|bett)\\b','ثم قل: [[the bed]]']]}
 ]},

k8:{id:'k8',n:8,section:'kids',lvl:'A1',title:'أستطيع!',blurb:'أركض وأقفز وأسبح وأغنّي!',
 hero:{left:'k',right:'m',lm:'wave',rm:'smile',b1:'I can jump!',b2:'Can you swim?',label:'زيد يقفز ومنى تسأله'},
 skills:[['أن تعرف أفعال الحركة','Run, jump, swim, sing'],['أن تقول ما تستطيع','I can jump!'],['أن تجيب عن سؤال','Can you swim? Yes, I can!']],
 tease:'في المغامرة القادمة: الفطور والغداء والعشاء… ماذا تحب أن تأكل؟',
 steps:[
  {t:'pick',ctx:'زيد في الملعب.',q:'استمع، ثم اختر الصورة.',key:'p',label:'استمع واختر',who:'k',en:'Run',
   opts:[{art:'k8:run',label:'يركض'},{art:'k8:jump',label:'يقفز'},{art:'k8:swim',label:'يسبح'}],a:0,listen:true,
   hint:'[[Run]] يعني يركض.',ok:'اركض بسرعة! [[Run, run, run!]]'},
  {t:'pick',ctx:'منى ترفع يديها عالياً.',q:'استمع، ثم اختر الصورة.',key:'p2',label:'استمع واختر',who:'m',en:'Jump',
   opts:[{art:'k8:jump',label:'يقفز'},{art:'k8:run',label:'يركض'},{art:'k8:sing',label:'يغنّي'},{art:'k8:swim',label:'يسبح'}],a:0,listen:true,
   hint:'[[Jump]] يعني يقفز.',ok:'اقفز إلى الأعلى! [[Jump!]]'},
  {t:'guess',ctx:'زيد في الماء ويضحك.',q:'ماذا قال زيد؟',who:'k',mood:'smile',en:'I can swim!',
   opts:['أستطيع أن أسبح!','أستطيع أن أركض!','لا أستطيع أن أسبح!'],a:0,
   hint:'زيد في الماء. وهل سمعت [[can]] أم [[can\'t]]؟',ok:'[[I can]] = أستطيع. [[I can swim!]]'},
  {t:'pick',ctx:'منى تحمل الميكروفون.',q:'استمع، ثم اختر الصورة.',key:'p3',label:'استمع واختر',who:'m',en:'Sing',
   opts:[{art:'k8:sing',label:'يغنّي'},{art:'k8:run',label:'يركض'},{art:'k8:jump',label:'يقفز'}],a:0,listen:true,
   hint:'[[Sing]] يعني يغنّي.',ok:'منى تغنّي: لا لا لا! [[I can sing!]]'},
  {t:'pair',ctx:'زيد يقول فعلاً يحبّه.',q:'استمع جيداً. أيّ كلمة سمعت؟',key:'s',label:'استمع وميّز',
   words:[{en:'sing',ar:'يغنّي',art:'k8:sing'},{en:'swim',ar:'يسبح',art:'k8:swim'}],
   tip:'[[sing]] تنتهي بصوت من الأنف: «سِنغ». و[[swim]] فيها «و» بعد s، وتنتهي بـ «م»: «سْوِم».'},
  {t:'match',ctx:'لنراجع ما نستطيع أن نفعله!',q:'اسمع الكلمة، ثم صِلها بصورتها',key:'m',label:'طابق',
   pairs:[['Run','يركض','k8:run'],['Jump','يقفز','k8:jump'],['Swim','يسبح','k8:swim'],['Sing','يغنّي','k8:sing']],ok:'رائع! أنت تستطيع أشياء كثيرة!'},
  {t:'build',ctx:'منى تقفز عالياً.',key:'b',label:'رتّب الكلمات',who:'m',say:'أستطيع أن أقفز!',art:'k8:jump',
   words:['I','can','jump','swim'],answer:'I can jump',show:'I can jump!',
   hint:'ابدأ بـ [[I]]، ثم [[can]]، ثم الفعل.',ok:'بعد [[can]] يأتي الفعل مباشرةً: [[I can run]]، [[I can sing]].'},
  {t:'speak',ctx:'منى تسألك: «[[Can you swim?]]»',q:'أجب منى بصوت عالٍ.',key:'k',label:'تكلّم',model:'Yes, I can!',
   note:'قلها بفخر: [[Yes, I can!]]',
   need:[['\\b(yes|yeah|yep|yess|yah|yas)\\b','ابدأ بـ [[yes]]'],['\\b(can|kan|ken|cun|con|cam)\\b','ثم قل: [[I can]]']]}
 ]}
});
})();
