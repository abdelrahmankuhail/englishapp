window.CONTENT=window.CONTENT||{eps:{},art:{},cast:{},tests:{}};
(function(){
var C=window.CONTENT;
var S=function(b){return '<svg viewBox="0 0 100 100" aria-hidden="true">'+b+'</svg>';};
var SKIN='#8C5A3C',HAIR='#3D405B';
var line=function(d,col,w){return '<path d="'+d+'" fill="none" stroke="'+col+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';};

// ---- helpers ----
var head=function(x,y,bun){return (bun?'<circle cx="'+(x+7)+'" cy="'+(y-9)+'" r="6" fill="'+HAIR+'"/>':'')+
  '<circle cx="'+x+'" cy="'+y+'" r="10" fill="'+SKIN+'"/>'+
  '<path d="M'+(x-10.5)+' '+(y-1)+' A10.5 10.5 0 0 1 '+(x+10.5)+' '+(y-1)+' Q'+x+' '+(y-5)+' '+(x-10.5)+' '+(y-1)+' Z" fill="'+HAIR+'"/>';};
var bed=function(blanket){return ''+
  '<rect x="8" y="36" width="9" height="48" rx="3" fill="#8C5A3C"/>'+
  '<rect x="14" y="56" width="76" height="12" rx="4" fill="#E8EEF5"/>'+
  '<rect x="18" y="47" width="20" height="11" rx="5.5" fill="#FFFFFF"/>'+
  '<path d="M36 54 Q36 50 42 50 H86 Q92 50 92 56 V68 H36 Z" fill="'+blanket+'"/>'+
  '<rect x="12" y="68" width="80" height="7" rx="2" fill="#8C5A3C"/>'+
  '<rect x="84" y="74" width="7" height="10" rx="2" fill="#8C5A3C"/>';};
// vertical pencil: centre x, top y, body length, half width, colour
var pencil=function(x,y,len,w,col){var b=y+w*1.6+w;return ''+
  '<rect x="'+(x-w)+'" y="'+y+'" width="'+(2*w)+'" height="'+(w*1.8)+'" rx="'+(w*0.6)+'" fill="#B8B3D9"/>'+
  '<rect x="'+(x-w)+'" y="'+(y+w*1.6)+'" width="'+(2*w)+'" height="'+w+'" fill="#9CC3D5"/>'+
  '<rect x="'+(x-w)+'" y="'+b+'" width="'+(2*w)+'" height="'+len+'" fill="'+col+'"/>'+
  '<rect x="'+(x-w*0.25)+'" y="'+b+'" width="'+(w*0.5)+'" height="'+len+'" fill="#FFFFFF" opacity="0.25"/>'+
  '<polygon points="'+(x-w)+','+(b+len)+' '+(x+w)+','+(b+len)+' '+x+','+(b+len+w*2.4)+'" fill="#8C5A3C"/>'+
  '<polygon points="'+(x-w*0.38)+','+(b+len+w*1.5)+' '+(x+w*0.38)+','+(b+len+w*1.5)+' '+x+','+(b+len+w*2.4)+'" fill="#1C2430"/>';};
var hand=function(){return ''+
  '<rect x="31" y="20" width="10" height="40" rx="5" fill="'+SKIN+'"/>'+
  '<rect x="43" y="12" width="10" height="46" rx="5" fill="'+SKIN+'"/>'+
  '<rect x="55" y="14" width="10" height="44" rx="5" fill="'+SKIN+'"/>'+
  '<rect x="67" y="22" width="9" height="38" rx="4.5" fill="'+SKIN+'"/>'+
  '<rect x="22" y="42" width="11" height="32" rx="5.5" fill="'+SKIN+'" transform="rotate(-35 30 72)"/>'+
  '<rect x="30" y="44" width="46" height="38" rx="15" fill="'+SKIN+'"/>';};
var clockHand=function(deg,len){var r=deg*Math.PI/180;return [(50+len*Math.sin(r)).toFixed(1),(50-len*Math.cos(r)).toFixed(1)];};
var clock=function(h,m){var hp=clockHand(((h%12)+m/60)*30,20),mp=clockHand(m*6,31);return S(
  '<circle cx="50" cy="50" r="44" fill="#3D5A80"/><circle cx="50" cy="50" r="38" fill="#E8EEF5"/>'+
  '<rect x="48" y="15" width="4" height="8" fill="#3D405B"/><rect x="48" y="77" width="4" height="8" fill="#3D405B"/>'+
  '<rect x="15" y="48" width="8" height="4" fill="#3D405B"/><rect x="77" y="48" width="8" height="4" fill="#3D405B"/>'+
  '<line x1="50" y1="50" x2="'+hp[0]+'" y2="'+hp[1]+'" stroke="#1C2430" stroke-width="6" stroke-linecap="round"/>'+
  '<line x1="50" y1="50" x2="'+mp[0]+'" y2="'+mp[1]+'" stroke="#C9627A" stroke-width="3.5" stroke-linecap="round"/>'+
  '<circle cx="50" cy="50" r="4" fill="#1C2430"/>');};
var pent=function(cx,cy,r,rot,col){var p=[];for(var i=0;i<5;i++){var a=(rot+i*72-90)*Math.PI/180;p.push((cx+r*Math.cos(a)).toFixed(1)+','+(cy+r*Math.sin(a)).toFixed(1));}
  return '<polygon points="'+p.join(' ')+'" fill="'+col+'"/>';};
var elephant=function(){return ''+
  '<rect x="32" y="62" width="11" height="28" rx="4" fill="#9CC3D5"/><rect x="66" y="62" width="11" height="28" rx="4" fill="#9CC3D5"/>'+
  line('M84 52 Q92 58 90 68','#9CC3D5',3)+
  '<ellipse cx="58" cy="54" rx="30" ry="22" fill="#9CC3D5"/>'+
  '<rect x="44" y="64" width="11" height="26" rx="4" fill="#9CC3D5"/><rect x="76" y="62" width="10" height="26" rx="4" fill="#9CC3D5"/>'+
  line('M18 50 Q8 64 12 80 Q13 86 18 84','#9CC3D5',10)+
  '<circle cx="26" cy="42" r="17" fill="#9CC3D5"/>'+
  '<ellipse cx="40" cy="42" rx="12" ry="16" fill="#3D5A80"/>'+
  '<circle cx="20" cy="38" r="2.6" fill="#1C2430"/>'+
  '<path d="M16 54 Q12 62 18 64 Q16 58 20 55 Z" fill="#FFFFFF"/>';};
var lionHead=function(){var m='';for(var i=0;i<14;i++){var a=i*Math.PI*2/14;m+='<circle cx="'+(50+30*Math.cos(a)).toFixed(1)+'" cy="'+(52+30*Math.sin(a)).toFixed(1)+'" r="11" fill="#8C5A3C"/>';}
  return m+'<circle cx="50" cy="52" r="31" fill="#8C5A3C"/>'+
  '<circle cx="32" cy="32" r="7" fill="#F2C230"/><circle cx="68" cy="32" r="7" fill="#F2C230"/>'+
  '<circle cx="50" cy="54" r="21" fill="#F2C230"/>'+
  '<ellipse cx="50" cy="64" rx="11" ry="8" fill="#FFFFFF"/>'+
  '<circle cx="42" cy="50" r="2.8" fill="#1C2430"/><circle cx="58" cy="50" r="2.8" fill="#1C2430"/>'+
  '<polygon points="45,58 55,58 50,64" fill="#3D405B"/>';};
var plate=function(){return '<circle cx="50" cy="56" r="36" fill="#9CC3D5"/><circle cx="50" cy="56" r="26" fill="#FFFFFF"/>';};
var fork=function(x){return '<rect x="'+(x-2)+'" y="40" width="4" height="50" rx="2" fill="#3D405B"/>'+
  '<rect x="'+(x-6)+'" y="22" width="2.4" height="16" rx="1.2" fill="#3D405B"/><rect x="'+(x-1.2)+'" y="22" width="2.4" height="16" rx="1.2" fill="#3D405B"/><rect x="'+(x+3.6)+'" y="22" width="2.4" height="16" rx="1.2" fill="#3D405B"/>'+
  '<path d="M'+(x-6)+' 36 H'+(x+6)+' Q'+(x+6)+' 44 '+x+' 44 Q'+(x-6)+' 44 '+(x-6)+' 36 Z" fill="#3D405B"/>';};

var A={
 // ---- k9 food ----
 'k9:milk':function(){return S(
  '<circle cx="50" cy="50" r="46" fill="#9CC3D5"/>'+
  '<polygon points="18,36 34,20 50,36" fill="#3D5A80"/><rect x="27" y="13" width="14" height="8" rx="1.5" fill="#3D5A80"/>'+
  '<rect x="18" y="36" width="32" height="50" rx="2" fill="#FFFFFF"/>'+
  '<rect x="18" y="54" width="32" height="13" fill="#3D5A80"/><circle cx="34" cy="60.5" r="3.5" fill="#FFFFFF"/>'+
  '<path d="M56 46 H86 L82 88 H60 Z" fill="#E8EEF5"/>'+
  '<path d="M57 56 H85 L82 88 H60 Z" fill="#FFFFFF"/>');},
 'k9:juice':function(){return S(
  '<circle cx="50" cy="50" r="46" fill="#B8B3D9"/>'+
  line('M58 40 L66 10 L78 8','#3D5A80',4.5)+
  '<path d="M28 28 H72 L66 90 H34 Z" fill="#FFFFFF" opacity="0.75"/>'+
  '<path d="M30 40 H70 L66 90 H34 Z" fill="#C9627A"/>'+
  '<circle cx="42" cy="56" r="3" fill="#FFFFFF" opacity="0.6"/><circle cx="56" cy="70" r="2.4" fill="#FFFFFF" opacity="0.6"/><circle cx="46" cy="80" r="2" fill="#FFFFFF" opacity="0.6"/>'+
  '<circle cx="28" cy="32" r="9" fill="#81B29A"/><circle cx="28" cy="32" r="6" fill="#FFFFFF" opacity="0.5"/>');},
 'k9:eggs':function(){return S(
  '<circle cx="50" cy="50" r="46" fill="#81B29A"/>'+
  '<ellipse cx="32" cy="50" rx="13" ry="17" fill="#FFFFFF"/>'+
  '<ellipse cx="68" cy="50" rx="13" ry="17" fill="#E8EEF5"/>'+
  '<ellipse cx="50" cy="42" rx="14" ry="18" fill="#FFFFFF"/>'+
  '<path d="M12 60 H88 Q86 88 50 88 Q14 88 12 60 Z" fill="#3D5A80"/>'+
  '<ellipse cx="45" cy="36" rx="3" ry="5" fill="#E8EEF5"/>');},
 'k9:soup':function(){return S(
  line('M36 30 Q31 24 36 18 Q41 12 36 6','#9CC3D5',3.5)+line('M52 30 Q47 24 52 18 Q57 12 52 6','#9CC3D5',3.5)+
  line('M64 50 L86 18','#3D405B',5)+
  '<path d="M8 50 A42 36 0 0 0 92 50 Z" fill="#C9627A"/>'+
  '<rect x="34" y="84" width="32" height="6" rx="3" fill="#C9627A"/>'+
  '<ellipse cx="50" cy="50" rx="42" ry="9" fill="#C9627A"/>'+
  '<ellipse cx="50" cy="50" rx="36" ry="6.5" fill="#81B29A"/>'+
  '<circle cx="36" cy="50" r="2" fill="#5E9C7F"/><circle cx="48" cy="48" r="1.8" fill="#5E9C7F"/><circle cx="58" cy="52" r="2" fill="#5E9C7F"/><circle cx="70" cy="49" r="1.6" fill="#5E9C7F"/>'+
  '<ellipse cx="62" cy="50" rx="6" ry="2.5" fill="#3D405B"/>');},
 'k9:soap':function(){return S(
  '<circle cx="24" cy="30" r="8" fill="#9CC3D5"/><circle cx="21.5" cy="27.5" r="2" fill="#FFFFFF"/>'+
  '<circle cx="44" cy="18" r="5.5" fill="#9CC3D5"/><circle cx="68" cy="26" r="10" fill="#9CC3D5"/><circle cx="65" cy="23" r="2.4" fill="#FFFFFF"/>'+
  '<circle cx="84" cy="12" r="4" fill="#9CC3D5"/>'+
  '<ellipse cx="50" cy="78" rx="42" ry="11" fill="#3D5A80"/>'+
  '<rect x="20" y="44" width="60" height="32" rx="13" fill="#B8B3D9"/>'+
  '<rect x="28" y="49" width="44" height="9" rx="4.5" fill="#FFFFFF" opacity="0.45"/>'+
  '<circle cx="36" cy="44" r="6" fill="#E8EEF5"/><circle cx="46" cy="42" r="7" fill="#FFFFFF"/><circle cx="56" cy="44" r="5" fill="#E8EEF5"/>');},

 // ---- k10 school ----
 'k10:pencil':function(){return S('<g transform="rotate(40 50 50)">'+pencil(50,4,58,9,'#3D5A80')+'</g>');},
 'k10:pencils':function(){return S(pencil(24,8,50,8,'#3D5A80')+pencil(50,8,50,8,'#81B29A')+pencil(76,8,50,8,'#C9627A'));},
 'k10:ruler':function(){var t='';for(var i=0;i<12;i++){t+='<rect x="'+(11+i*7)+'" y="38" width="2" height="'+(i%5===0?13:i%5===2?9:7)+'" fill="#3D405B"/>';}
  return S('<g transform="rotate(-30 50 50)"><rect x="4" y="38" width="92" height="26" rx="3" fill="#81B29A"/>'+t+'</g>');},
 'k10:eraser':function(){return S(
  '<circle cx="20" cy="80" r="2.5" fill="#C9627A"/><circle cx="28" cy="86" r="2" fill="#C9627A"/><circle cx="14" cy="88" r="1.8" fill="#C9627A"/>'+
  '<g transform="rotate(-18 50 50)"><rect x="10" y="34" width="80" height="32" rx="7" fill="#C9627A"/>'+
  '<rect x="46" y="32" width="46" height="36" rx="3" fill="#3D5A80"/>'+
  '<rect x="54" y="44" width="30" height="4" rx="2" fill="#9CC3D5"/><rect x="54" y="52" width="20" height="4" rx="2" fill="#9CC3D5"/></g>');},
 'k10:pin':function(){return S(
  '<rect x="6" y="10" width="88" height="84" rx="6" fill="#81B29A"/>'+
  '<rect x="22" y="34" width="56" height="52" rx="2" fill="#FFFFFF"/>'+
  '<rect x="30" y="50" width="40" height="3.5" rx="1.7" fill="#E8EEF5"/><rect x="30" y="60" width="40" height="3.5" rx="1.7" fill="#E8EEF5"/><rect x="30" y="70" width="28" height="3.5" rx="1.7" fill="#E8EEF5"/>'+
  '<g transform="rotate(25 50 40)">'+line('M50 26 V44','#3D405B',2.5)+
  '<rect x="36" y="4" width="28" height="8" rx="4" fill="#C9627A"/><rect x="43" y="11" width="14" height="10" fill="#C9627A"/><rect x="39" y="20" width="22" height="7" rx="3" fill="#C9627A"/>'+
  '<rect x="40" y="6" width="8" height="3" rx="1.5" fill="#FFFFFF" opacity="0.5"/></g>');},
 'k10:bin':function(){return S(
  '<circle cx="42" cy="24" r="10" fill="#E8EEF5"/>'+line('M36 20 L44 26 L40 30 M46 18 L48 24','#B8B3D9',2)+
  '<circle cx="60" cy="26" r="8" fill="#FFFFFF"/>'+line('M56 24 L62 28 M60 21 L64 25','#B8B3D9',2)+
  '<path d="M22 36 H78 L71 92 H29 Z" fill="#3D5A80"/>'+
  '<rect x="18" y="30" width="64" height="9" rx="3" fill="#3D405B"/>'+
  line('M38 48 L39.5 82 M50 48 V82 M62 48 L60.5 82','#9CC3D5',3));},

 // ---- k11 games ----
 'k11:kite':function(){return S(
  '<circle cx="50" cy="50" r="46" fill="#9CC3D5"/>'+
  line('M50 34 L84 90','#FFFFFF',1.6)+
  line('M50 66 Q42 74 50 82 Q58 90 50 96','#3D405B',2)+
  '<polygon points="44,72 50,76 44,80" fill="#F2C230"/><polygon points="56,84 50,88 56,92" fill="#F2C230"/>'+
  '<polygon points="50,8 26,34 50,34" fill="#C9627A"/><polygon points="50,8 74,34 50,34" fill="#FFFFFF"/>'+
  '<polygon points="26,34 50,66 50,34" fill="#FFFFFF"/><polygon points="74,34 50,66 50,34" fill="#C9627A"/>');},
 'k11:bike':function(){return S(
  '<circle cx="24" cy="66" r="18" fill="none" stroke="#3D405B" stroke-width="5"/><circle cx="24" cy="66" r="3" fill="#3D405B"/>'+
  '<circle cx="76" cy="66" r="18" fill="none" stroke="#3D405B" stroke-width="5"/><circle cx="76" cy="66" r="3" fill="#3D405B"/>'+
  line('M24 66 L48 66 L40 38 Z M40 38 H68 M48 66 L68 38 M68 38 L76 66','#C9627A',5)+
  line('M66 40 L62 26 L72 24','#3D405B',4)+
  '<rect x="31" y="31" width="17" height="6" rx="3" fill="#3D405B"/>'+
  '<circle cx="48" cy="66" r="5" fill="#3D5A80"/>'+line('M48 66 L54 74','#3D405B',3)+'<rect x="51" y="73" width="8" height="3.5" rx="1.5" fill="#3D405B"/>');},
 'k11:puzzle':function(){var pc=function(x,y,col,r,b){return '<g fill="'+col+'"><rect x="'+x+'" y="'+y+'" width="30" height="30" rx="3"/>'+(r?'<circle cx="'+(x+30)+'" cy="'+(y+15)+'" r="6.5"/>':'')+(b?'<circle cx="'+(x+15)+'" cy="'+(y+30)+'" r="6.5"/>':'')+'</g>';};
  return S(pc(16,16,'#3D5A80',1,1)+pc(48,16,'#81B29A',0,1)+pc(16,48,'#C9627A',1,0)+
  '<g transform="rotate(14 72 72)">'+pc(58,58,'#B8B3D9',0,0)+'</g>');},
 'k11:football':function(){var p='';for(var i=0;i<5;i++){var a=(i*72-90)*Math.PI/180,x=50+29*Math.cos(a),y=48+29*Math.sin(a);
   p+=line('M'+(50+11*Math.cos(a)).toFixed(1)+' '+(48+11*Math.sin(a)).toFixed(1)+' L'+x.toFixed(1)+' '+y.toFixed(1),'#3D405B',2.2)+pent(x,y,8,i*72+180,'#3D405B');}
  return S('<ellipse cx="50" cy="90" rx="40" ry="7" fill="#81B29A"/>'+
  '<circle cx="50" cy="48" r="40" fill="#E8EEF5"/><circle cx="50" cy="48" r="37" fill="#FFFFFF"/>'+p+pent(50,48,11,0,'#3D405B'));},
 'k11:can':function(){return S('<circle cx="50" cy="50" r="42" fill="#81B29A"/>'+line('M28 52 L44 68 L74 34','#FFFFFF',11));},
 'k11:cant':function(){return S('<circle cx="50" cy="50" r="42" fill="#C9627A"/>'+line('M33 33 L67 67 M67 33 L33 67','#FFFFFF',11));},

 // ---- k12 daily routine ----
 'k12:clock7':function(){return clock(7,0);},
 'k12:teeth':function(){return S(
  '<circle cx="50" cy="50" r="46" fill="#9CC3D5"/>'+
  '<g transform="rotate(-30 50 50)">'+
  '<rect x="4" y="50" width="58" height="11" rx="5.5" fill="#3D5A80"/><rect x="58" y="52" width="14" height="7" fill="#3D5A80"/>'+
  '<rect x="68" y="49" width="26" height="12" rx="4" fill="#3D5A80"/>'+
  '<rect x="70" y="35" width="22" height="15" rx="2" fill="#FFFFFF"/>'+
  '<rect x="75" y="35" width="2" height="15" fill="#E8EEF5"/><rect x="81" y="35" width="2" height="15" fill="#E8EEF5"/><rect x="87" y="35" width="2" height="15" fill="#E8EEF5"/>'+
  '<path d="M70 35 Q72 24 78 30 Q82 22 86 30 Q90 24 92 35 Z" fill="#81B29A"/>'+
  '<rect x="12" y="53" width="30" height="4" rx="2" fill="#FFFFFF" opacity="0.3"/></g>');},
 'k12:getup':function(){return S(
  '<rect x="60" y="6" width="34" height="26" rx="3" fill="#3D405B"/><rect x="64" y="10" width="26" height="18" fill="#9CC3D5"/>'+
  '<circle cx="77" cy="22" r="6" fill="#F2C230"/>'+
  '<g transform="translate(0 14)">'+
  line('M40 60 V40','#81B29A',14)+
  line('M38 44 L26 30 L24 16','#81B29A',6)+line('M42 44 L54 30 L56 16','#81B29A',6)+
  '<circle cx="24" cy="13" r="4" fill="'+SKIN+'"/><circle cx="56" cy="13" r="4" fill="'+SKIN+'"/>'+
  head(40,26,false)+bed('#3D5A80')+'</g>');},
 'k12:wash':function(){return S(
  line('M14 14 H54 Q64 14 64 24 V28','#3D405B',8)+'<rect x="26" y="4" width="14" height="7" rx="3" fill="#3D405B"/>'+
  '<rect x="60" y="30" width="8" height="16" rx="4" fill="#9CC3D5"/>'+
  '<g transform="translate(-6 30) scale(0.6)">'+hand()+'</g>'+
  '<g transform="translate(106 30) scale(-0.6 0.6)">'+hand()+'</g>'+
  '<circle cx="50" cy="44" r="5" fill="#FFFFFF"/><circle cx="58" cy="52" r="3.5" fill="#E8EEF5"/><circle cx="76" cy="48" r="4" fill="#FFFFFF"/><circle cx="30" cy="48" r="3.5" fill="#FFFFFF"/>'+
  '<path d="M6 80 H94 Q92 98 50 98 Q8 98 6 80 Z" fill="#B8B3D9"/>');},
 'k12:watch':function(){return S(
  line('M50 22 L34 6 M50 22 L66 6','#3D405B',3)+
  '<rect x="8" y="22" width="84" height="58" rx="7" fill="#3D405B"/>'+
  '<rect x="14" y="28" width="72" height="46" rx="3" fill="#9CC3D5"/>'+
  '<circle cx="68" cy="40" r="6" fill="#F2C230"/>'+
  '<path d="M14 74 V60 Q32 46 50 60 Q66 50 86 62 V74 Z" fill="#81B29A"/>'+
  '<rect x="26" y="80" width="7" height="10" rx="2" fill="#3D405B"/><rect x="67" y="80" width="7" height="10" rx="2" fill="#3D405B"/>');},

 // ---- k13 yesterday ----
 'k13:lion':function(){return S(lionHead());},
 'k13:zoo':function(){var bars='';for(var i=0;i<6;i++){bars+='<rect x="'+(25+i*10)+'" y="38" width="3" height="54" fill="#3D405B"/>';}
  return S('<rect x="4" y="88" width="92" height="8" rx="3" fill="#81B29A"/>'+
  '<g transform="translate(18 34) scale(0.62)">'+elephant()+'</g>'+
  bars+'<rect x="20" y="38" width="62" height="4" fill="#3D405B"/>'+
  '<rect x="8" y="30" width="12" height="62" rx="2" fill="#3D5A80"/><rect x="80" y="30" width="12" height="62" rx="2" fill="#3D5A80"/>'+
  line('M14 32 Q50 2 86 32','#C9627A',9)+
  '<circle cx="14" cy="28" r="6" fill="#3D5A80"/><circle cx="86" cy="28" r="6" fill="#3D5A80"/>');},
 'k13:eat':function(){return S(plate()+
  '<ellipse cx="44" cy="60" rx="17" ry="11" fill="#E8EEF5"/><circle cx="38" cy="56" r="3" fill="#FFFFFF"/><circle cx="48" cy="54" r="3" fill="#FFFFFF"/>'+
  '<ellipse cx="60" cy="50" rx="10" ry="7" fill="#8C5A3C" transform="rotate(-25 60 50)"/><rect x="66" y="38" width="4" height="10" rx="2" fill="#FFFFFF" transform="rotate(35 68 43)"/>'+
  '<circle cx="58" cy="68" r="4" fill="#81B29A"/><circle cx="64" cy="64" r="4" fill="#81B29A"/><circle cx="66" cy="71" r="4" fill="#81B29A"/>'+
  '<circle cx="36" cy="44" r="5" fill="#C9627A"/>'+
  '<g transform="rotate(20 88 50)">'+fork(88)+'</g>');},
 'k13:ate':function(){return S(plate()+
  '<circle cx="42" cy="50" r="1.6" fill="#8C5A3C"/><circle cx="56" cy="64" r="1.4" fill="#81B29A"/><circle cx="48" cy="66" r="1.3" fill="#E8EEF5"/>'+
  '<g transform="rotate(-50 54 56)">'+fork(54)+'</g>');},

 // ---- k14 animals ----
 'k14:elephant':function(){return S(elephant());},
 'k14:mouse':function(){return S(
  line('M76 70 Q96 66 92 46 Q90 38 84 40','#C9627A',3)+
  '<path d="M14 64 Q24 44 50 44 Q80 44 80 68 Q80 80 66 80 H34 Q18 80 14 64 Z" fill="#B8B3D9"/>'+
  '<circle cx="34" cy="40" r="11" fill="#B8B3D9"/><circle cx="34" cy="40" r="6.5" fill="#C9627A"/>'+
  '<circle cx="50" cy="38" r="9" fill="#B8B3D9"/><circle cx="50" cy="38" r="5" fill="#C9627A"/>'+
  '<circle cx="26" cy="58" r="2.6" fill="#1C2430"/><circle cx="14" cy="64" r="3" fill="#C9627A"/>'+
  line('M18 62 L6 58 M18 66 L6 68','#3D405B',1.2)+
  '<ellipse cx="36" cy="80" rx="6" ry="3" fill="#C9627A"/><ellipse cx="62" cy="80" rx="6" ry="3" fill="#C9627A"/>');},
 'k14:rabbit':function(){return S(
  '<circle cx="50" cy="50" r="46" fill="#81B29A"/>'+
  line('M8 50 H20 M6 62 H18 M10 74 H22','#FFFFFF',3)+
  '<ellipse cx="64" cy="24" rx="5.5" ry="16" fill="#FFFFFF" transform="rotate(-20 64 24)"/><ellipse cx="64" cy="24" rx="2.5" ry="11" fill="#C9627A" transform="rotate(-20 64 24)"/>'+
  '<ellipse cx="76" cy="24" rx="5.5" ry="16" fill="#FFFFFF" transform="rotate(10 76 24)"/><ellipse cx="76" cy="24" rx="2.5" ry="11" fill="#C9627A" transform="rotate(10 76 24)"/>'+
  '<ellipse cx="48" cy="62" rx="24" ry="15" fill="#FFFFFF"/>'+
  '<circle cx="72" cy="46" r="13" fill="#FFFFFF"/>'+
  '<circle cx="26" cy="56" r="6" fill="#E8EEF5"/>'+
  '<ellipse cx="34" cy="76" rx="11" ry="4.5" fill="#FFFFFF" transform="rotate(-15 34 76)"/><ellipse cx="66" cy="76" rx="8" ry="4" fill="#FFFFFF" transform="rotate(20 66 76)"/>'+
  '<circle cx="76" cy="43" r="2.4" fill="#1C2430"/><circle cx="84" cy="49" r="2" fill="#C9627A"/>');},
 'k14:turtle':function(){return S(
  '<ellipse cx="82" cy="58" rx="11" ry="9" fill="#81B29A"/><circle cx="85" cy="56" r="2.2" fill="#1C2430"/>'+
  '<ellipse cx="26" cy="74" rx="7" ry="9" fill="#81B29A"/><ellipse cx="62" cy="74" rx="7" ry="9" fill="#81B29A"/>'+
  '<polygon points="10,66 4,70 12,70" fill="#81B29A"/>'+
  '<path d="M12 68 Q14 26 44 26 Q74 26 76 68 Z" fill="#5E9C7F"/>'+
  '<polygon points="36,34 52,34 58,48 52,60 36,60 30,48" fill="#81B29A"/>'+
  '<polygon points="20,50 26,42 28,58 20,64" fill="#81B29A"/><polygon points="68,50 62,42 60,58 68,64" fill="#81B29A"/>'+
  '<rect x="8" y="64" width="72" height="7" rx="3.5" fill="#3D5A80"/>');},
 'k14:mouth':function(){return S(
  '<rect x="4" y="18" width="92" height="64" rx="22" fill="'+SKIN+'"/>'+
  '<path d="M18 42 Q50 34 82 42 Q76 76 50 76 Q24 76 18 42 Z" fill="#C9627A"/>'+
  '<path d="M24 45 Q50 40 76 45 Q70 70 50 70 Q30 70 24 45 Z" fill="#3D405B"/>'+
  '<path d="M26 45 Q50 40 74 45 L72 52 Q50 48 28 52 Z" fill="#FFFFFF"/>'+
  '<ellipse cx="50" cy="64" rx="13" ry="6" fill="#C9627A"/>');},

 // ---- k15 shopping ----
 'k15:robot':function(){return S(
  line('M50 18 V8','#3D405B',3)+'<circle cx="50" cy="7" r="4.5" fill="#C9627A"/>'+
  '<rect x="30" y="18" width="40" height="28" rx="6" fill="#9CC3D5"/>'+
  '<circle cx="41" cy="31" r="5" fill="#3D405B"/><circle cx="59" cy="31" r="5" fill="#3D405B"/>'+
  '<circle cx="42" cy="30" r="1.6" fill="#FFFFFF"/><circle cx="60" cy="30" r="1.6" fill="#FFFFFF"/>'+
  '<rect x="44" y="46" width="12" height="5" fill="#3D405B"/>'+
  '<rect x="14" y="54" width="10" height="26" rx="5" fill="#9CC3D5"/><rect x="76" y="54" width="10" height="26" rx="5" fill="#9CC3D5"/>'+
  '<rect x="26" y="50" width="48" height="34" rx="6" fill="#3D5A80"/>'+
  '<rect x="34" y="58" width="32" height="12" rx="3" fill="#E8EEF5"/>'+
  '<circle cx="40" cy="64" r="3" fill="#C9627A"/><circle cx="50" cy="64" r="3" fill="#F2C230"/><circle cx="60" cy="64" r="3" fill="#81B29A"/>'+
  '<rect x="32" y="84" width="12" height="8" rx="2" fill="#3D405B"/><rect x="56" y="84" width="12" height="8" rx="2" fill="#3D405B"/>');},

 // ---- k16 trip ----
 'k16:suitcase':function(){return S(
  '<path d="M38 30 V20 Q38 14 44 14 H56 Q62 14 62 20 V30" fill="none" stroke="#3D405B" stroke-width="6"/>'+
  '<rect x="16" y="28" width="68" height="58" rx="9" fill="#3D5A80"/>'+
  '<rect x="32" y="28" width="6" height="58" fill="#9CC3D5"/><rect x="62" y="28" width="6" height="58" fill="#9CC3D5"/>'+
  '<circle cx="50" cy="48" r="6" fill="#C9627A"/><rect x="44" y="64" width="12" height="8" rx="2" fill="#F2C230"/>'+
  '<circle cx="28" cy="90" r="5" fill="#1C2430"/><circle cx="72" cy="90" r="5" fill="#1C2430"/>');},
 'k16:camera':function(){return S(
  '<rect x="24" y="22" width="24" height="14" rx="3" fill="#3D405B"/>'+
  '<rect x="14" y="26" width="10" height="6" rx="2" fill="#C9627A"/>'+
  '<rect x="8" y="32" width="84" height="54" rx="9" fill="#3D405B"/>'+
  '<rect x="8" y="48" width="84" height="22" fill="#3D5A80"/>'+
  '<rect x="72" y="38" width="12" height="7" rx="2" fill="#F2C230"/>'+
  '<circle cx="50" cy="59" r="21" fill="#E8EEF5"/><circle cx="50" cy="59" r="15" fill="#3D405B"/><circle cx="50" cy="59" r="9" fill="#9CC3D5"/>'+
  '<circle cx="46" cy="55" r="3" fill="#FFFFFF"/>');},
 'k16:beach':function(){return S(
  '<rect x="4" y="4" width="92" height="92" rx="14" fill="#9CC3D5"/>'+
  '<circle cx="76" cy="22" r="9" fill="#F2C230"/>'+
  '<rect x="4" y="48" width="92" height="22" fill="#3D5A80"/>'+
  line('M14 56 Q19 53 24 56 M56 60 Q61 57 66 60 M80 54 Q85 51 90 54','#9CC3D5',2.5)+
  '<path d="M4 68 Q50 60 96 68 V82 Q96 96 82 96 H18 Q4 96 4 82 Z" fill="#E8EEF5"/>'+
  line('M34 40 L40 86','#3D405B',3)+
  '<path d="M12 42 Q30 14 56 36 Z" fill="#C9627A"/><path d="M26 32 Q31 24 36 22 L40 38 Z" fill="#FFFFFF"/>'+
  '<circle cx="66" cy="82" r="7" fill="#C9627A"/><path d="M59 82 Q66 78 73 82" fill="none" stroke="#FFFFFF" stroke-width="2"/>');},
 'k16:plane':function(){return S(
  '<circle cx="50" cy="50" r="46" fill="#9CC3D5"/>'+
  '<g transform="rotate(-18 50 50)">'+
  '<polygon points="44,50 60,50 44,80 34,80" fill="#E8EEF5"/>'+
  '<polygon points="14,44 22,44 30,50 12,50" fill="#C9627A"/><polygon points="12,50 6,24 16,24 28,46" fill="#C9627A"/>'+
  '<rect x="10" y="42" width="78" height="16" rx="8" fill="#FFFFFF"/>'+
  '<path d="M80 42 Q92 46 92 50 Q92 54 80 58 Z" fill="#FFFFFF"/>'+
  '<circle cx="36" cy="49" r="2.4" fill="#3D5A80"/><circle cx="44" cy="49" r="2.4" fill="#3D5A80"/><circle cx="52" cy="49" r="2.4" fill="#3D5A80"/><circle cx="60" cy="49" r="2.4" fill="#3D5A80"/><circle cx="68" cy="49" r="2.4" fill="#3D5A80"/>'+
  '<path d="M80 45 Q86 46 88 49 H80 Z" fill="#3D5A80"/>'+
  '<polygon points="46,48 60,48 44,24 36,24" fill="#E8EEF5"/></g>');},
 'k16:peach':function(){return S(
  line('M50 24 Q50 16 54 12','#8C5A3C',4)+
  '<ellipse cx="64" cy="16" rx="12" ry="6" fill="#81B29A" transform="rotate(-20 64 16)"/>'+
  '<circle cx="50" cy="58" r="34" fill="#C9627A"/>'+
  '<path d="M50 26 Q38 56 50 90" fill="none" stroke="#1C2430" stroke-width="2.5" opacity="0.18"/>'+
  '<ellipse cx="34" cy="46" rx="6" ry="10" fill="#FFFFFF" opacity="0.35"/>');}
};
// TV drawing kept as SVG: the 3D 'k12:watch' icon is a wristwatch, but the pair teaches the verb watch (يشاهد)
A['k12:tv']=A['k12:watch'];
Object.assign(C.art,A);
Object.assign(C.eps,{
k9:{id:'k9',n:9,section:'kids',lvl:'A2',title:'الطعام والوجبات',blurb:'الفطور والغداء والعشاء… ماذا تحب أن تأكل؟',
 hero:{left:'k',right:'m',lm:'',rm:'smile',b1:'I\'m hungry!',b2:'Let\'s eat!',label:'زيد جائع ومنى تدعوه إلى الطعام'},
 skills:[['أن تسمّي الوجبات الثلاث','Breakfast, lunch, dinner'],['أن تطلب شيئاً بأدب','I\'d like some juice, please.'],['أن تسأل عن شيء تريده','Can I have some milk?']],
 tease:'في المغامرة القادمة نذهب إلى المدرسة… ماذا يوجد في الصف؟',
 steps:[
  {t:'pick',ctx:'زيد يفتح الثلاجة صباحاً.',q:'استمع، ثم اختر الصورة.',key:'p',label:'استمع واختر',who:'k',en:'Milk',
   opts:[{art:'k9:milk',label:'حليب'},{art:'k9:juice',label:'عصير'},{art:'water',label:'ماء'}],a:0,listen:true,
   hint:'[[Milk]] يعني حليب.',ok:'نشرب [[milk]] مع الفطور.'},
  {t:'pick',ctx:'منى تساعد في تحضير الفطور.',q:'استمع، ثم اختر الصورة.',key:'p2',label:'استمع واختر',who:'m',en:'Eggs',
   opts:[{art:'k9:eggs',label:'بيض'},{art:'sandwich',label:'شطيرة'},{art:'cake',label:'كعكة'},{art:'a2:rice',label:'أرز'}],a:0,listen:true,
   hint:'[[Eggs]] يعني بيض.',ok:'بيضة واحدة [[an egg]]، وبيض كثير [[eggs]].'},
  {t:'guess',ctx:'زيد يضع يده على بطنه.',q:'ماذا قال زيد؟',who:'k',mood:'',en:'I\'m hungry!',
   opts:['أنا جائع!','أنا متعب!','أنا عطشان!'],a:0,hint:'زيد يضع يده على بطنه. ماذا يريد؟',ok:'[[hungry]] جائع، و[[thirsty]] عطشان.'},
  {t:'pick',ctx:'الشمس تشرق، ومنى تجلس إلى الطاولة.',q:'استمع، ثم اختر المعنى.',key:'p3',label:'استمع واختر',who:'m',en:'Breakfast',
   opts:[{label:'الفطور'},{label:'الغداء'},{label:'العشاء'}],a:0,listen:true,
   hint:'نأكل [[breakfast]] في الصباح.',ok:'[[breakfast]] في الصباح، و[[lunch]] في الظهر، و[[dinner]] في المساء.'},
  {t:'guess',ctx:'الوقت مساءً، ومنى تنادي زيد.',q:'ماذا قالت منى؟',who:'m',mood:'wave',en:'Dinner is ready!',
   opts:['العشاء جاهز!','الفطور جاهز!','الغداء جاهز!'],a:0,hint:'الوقت مساء. ماذا نأكل في المساء؟',ok:'[[dinner]] هو العشاء، وجبة المساء.'},
  {t:'pick',ctx:'منى تلعب دور النادلة وتسأل زيد.',q:'كيف يجيب زيد بأدب؟',key:'p4',label:'اختر الجملة',who:'m',en:'What would you like?',
   opts:[{label:'[[I\'d like a sandwich, please.]]'},{label:'[[I like a sandwich, please.]]'},{label:'[[I want sandwich.]]'}],a:0,
   hint:'[[I\'d like]] تعني «أريد» بأدب، أما [[I like]] فتعني «أحبّ».',ok:'[[I\'d like]] = أريد من فضلك. ولا تنسَ [[a]] قبل [[sandwich]].'},
  {t:'pair',ctx:'منى في المطبخ، وزيد في الحمّام.',q:'استمع جيداً. أيّ كلمة سمعت؟',key:'s',label:'استمع وميّز',
   words:[{en:'soup',ar:'حساء',art:'k9:soup'},{en:'soap',ar:'صابون',art:'k9:soap'}],
   tip:'[[soup]] فيها «و» طويلة والشفتان مستديرتان: «سووب». و[[soap]] تبدأ بفتحة ثم «و»: «سَوْب». الحساء نأكله، والصابون لا!'},
  {t:'match',ctx:'لنراجع الطعام والشراب!',q:'اسمع الكلمة، ثم صِلها بصورتها',key:'m',label:'طابق',
   pairs:[['Milk','حليب','k9:milk'],['Juice','عصير','k9:juice'],['Eggs','بيض','k9:eggs'],['Soup','حساء','k9:soup']],ok:'أحسنت! قائمة الطعام صارت سهلة عليك.'},
  {t:'build',ctx:'زيد عطشان ويريد حليباً.',key:'b',label:'رتّب الكلمات',who:'k',say:'هل يمكنني أن آخذ بعض الحليب، من فضلك؟',art:'k9:milk',
   words:['Can','I','have','some','milk','please','has'],answer:'Can I have some milk please',show:'Can I have some milk, please?',
   hint:'ابدأ بـ [[Can I]]، ثم [[have]]. بعد [[I]] نقول [[have]] وليس [[has]].',ok:'وبطريقة أخرى مهذّبة: [[I\'d like some milk, please.]]'},
  {t:'speak',ctx:'منى النادلة تسألك: «[[What would you like?]]»',q:'اطلب عصيراً بأدب.',key:'k',label:'تكلّم',model:'I\'d like some juice, please.',
   note:'قلها بابتسامة، ولا تنسَ [[please]].',
   need:[['\\b(like|lyke|lik|liked|light|have|can)\\b','ابدأ بـ [[I\'d like]]'],['\\b(juice|juices|jus|joos|deuce|use)\\b','ثم قل: [[some juice]]'],['\\b(please|pleas|plees|plz|police)\\b','ولا تنسَ: [[please]]']]}
 ]},

k10:{id:'k10',n:10,section:'kids',lvl:'A2',title:'في المدرسة',blurb:'قلم وممحاة ومسطرة… ماذا يوجد في الصف؟',
 hero:{left:'k',right:'m',lm:'',rm:'smile',b1:'Where\'s my bag?',b2:'On your desk!',label:'زيد يبحث عن حقيبته ومنى تشير إلى طاولته'},
 skills:[['أن تسمّي أدوات المدرسة','A pencil, a ruler, an eraser'],['أن تقول ماذا يوجد في مكان','There is a book on the desk.'],['أن تتكلم عن أكثر من شيء','There are three pencils.']],
 tease:'في المغامرة القادمة: هيّا نلعب! دوري أم دورك؟',
 steps:[
  {t:'pick',ctx:'زيد يفتح حقيبته المدرسية.',q:'استمع، ثم اختر الصورة.',key:'p',label:'استمع واختر',who:'k',en:'Pencil',
   opts:[{art:'k10:pencil',label:'قلم رصاص'},{art:'k10:ruler',label:'مسطرة'},{art:'bag',label:'حقيبة'}],a:0,listen:true,
   hint:'[[Pencil]] يعني قلم رصاص.',ok:'نكتب ونرسم بـ [[a pencil]].'},
  {t:'pick',ctx:'منى كتبت كلمة خطأ.',q:'استمع، ثم اختر الصورة.',key:'p2',label:'استمع واختر',who:'m',en:'Eraser',
   opts:[{art:'k10:eraser',label:'ممحاة'},{art:'k10:pencil',label:'قلم رصاص'},{art:'k10:ruler',label:'مسطرة'},{art:'b1:books',label:'كتب'}],a:0,listen:true,
   hint:'[[Eraser]] يعني ممحاة، نمحو بها الخطأ.',ok:'نقول [[an eraser]] وليس [[a eraser]]، لأنها تبدأ بصوت «إ».'},
  {t:'guess',ctx:'منى تلعب دور المعلّمة.',q:'ماذا قالت منى؟',who:'m',mood:'smile',en:'Open your books, please.',
   opts:['افتحوا كتبكم من فضلكم.','أغلقوا كتبكم من فضلكم.','اكتبوا أسماءكم من فضلكم.'],a:0,hint:'[[Open]] عكس [[close]].',ok:'[[Open your books]] افتحوا كتبكم، و[[Close your books]] أغلقوها.'},
  {t:'pick',ctx:'زيد ينظر إلى طاولة منى.',q:'استمع. ماذا يوجد على الطاولة؟',key:'p3',label:'استمع واختر',who:'k',en:'There are three pencils.',
   opts:[{art:'k10:pencils',label:'ثلاثة أقلام'},{art:'k10:pencil',label:'قلم واحد'}],a:0,listen:true,
   hint:'هل سمعت [[three]]؟ وهل سمعت [[s]] في آخر [[pencils]]؟',ok:'[[There are]] لأكثر من شيء: [[There are three pencils.]]'},
  {t:'pick',ctx:'منى تسأل زيد عن طاولته.',q:'اختر الجواب الصحيح.',key:'p4',label:'اختر الجملة',who:'m',en:'What\'s on your desk?',
   opts:[{label:'[[There are two books.]]'},{label:'[[There is two books.]]'},{label:'[[There are two book.]]'}],a:0,
   hint:'كتابان أكثر من واحد، إذن [[There are]]، ونضيف [[s]] إلى [[book]].',ok:'[[There is]] لشيء واحد، و[[There are]] لأكثر من واحد: [[There is a book. There are two books.]]'},
  {t:'pair',ctx:'المعلّمة تعلّق ورقة على اللوح.',q:'استمع جيداً. أيّ كلمة سمعت؟',key:'s',label:'استمع وميّز',
   words:[{en:'pin',ar:'دبّوس',art:'k10:pin'},{en:'bin',ar:'سلّة مهملات',art:'k10:bin'}],
   tip:'ضع يدك أمام فمك: في [[pin]] تخرج نفخة هواء مع [[p]]. وفي [[bin]] لا نفخة، مثل الباء العربية.'},
  {t:'match',ctx:'لنجهّز الحقيبة المدرسية!',q:'اسمع الكلمة، ثم صِلها بصورتها',key:'m',label:'طابق',
   pairs:[['Pencil','قلم رصاص','k10:pencil'],['Ruler','مسطرة','k10:ruler'],['Eraser','ممحاة','k10:eraser'],['Books','كتب','b1:books']],ok:'رائع! حقيبتك المدرسية جاهزة.'},
  {t:'build',ctx:'زيد يصف طاولته.',key:'b',label:'رتّب الكلمات',who:'k',say:'توجد مسطرة على الطاولة.',art:'k10:ruler',
   words:['There','is','a','ruler','on','the','desk','are'],answer:'There is a ruler on the desk',show:'There is a ruler on the desk.',
   hint:'مسطرة واحدة، إذن [[There is]]. ثم [[a ruler]]، ثم المكان [[on the desk]].',ok:'شيء واحد: [[There is]]. أكثر من واحد: [[There are]].'},
  {t:'build',ctx:'منى تعدّ أقلامها.',key:'b2',label:'رتّب الكلمات',who:'m',say:'توجد ثلاثة أقلام في حقيبتي.',art:'k10:pencils',
   words:['There','are','three','pencils','in','my','bag','is'],answer:'There are three pencils in my bag',show:'There are three pencils in my bag.',
   hint:'ثلاثة أقلام، إذن [[There are]]. والمكان في الآخر: [[in my bag]].',ok:'[[in]] = في داخل، و[[on]] = على.'},
  {t:'speak',ctx:'زيد يسألك: «[[What\'s in your bag?]]»',q:'قل إن في حقيبتك كتابين.',key:'k',label:'تكلّم',model:'There are two books.',
   note:'قلها ببطء: [[There are… two books.]]',
   need:[['\\b(there|their|they|dare|zere|der)\\b','ابدأ بـ [[There are]]'],['\\b(books|book|boks|box|bucks)\\b','ثم قل: [[two books]]']]}
 ]},

k11:{id:'k11',n:11,section:'kids',lvl:'A2',title:'هيّا نلعب!',blurb:'طائرة ورقية ودراجة وكرة… دوري أم دورك؟',
 hero:{left:'k',right:'m',lm:'wave',rm:'smile',b1:'It\'s my turn!',b2:'OK, go Zaid!',label:'زيد ومنى يلعبان، وزيد يأخذ دوره'},
 skills:[['أن تدعو صديقاً إلى اللعب','Let\'s play football!'],['أن تقول دور من الآن','My turn! Your turn!'],['أن تقول ما تستطيع وما لا تستطيع','I can ride a bike. I can\'t fly a kite.']],
 tease:'في المغامرة القادمة: يوم كامل مع زيد، من الصباح إلى المساء.',
 steps:[
  {t:'pick',ctx:'الريح قوية اليوم.',q:'استمع، ثم اختر الصورة.',key:'p',label:'استمع واختر',who:'k',en:'Kite',
   opts:[{art:'k11:kite',label:'طائرة ورقية'},{art:'k11:bike',label:'دراجة'},{art:'k11:puzzle',label:'أحجية'}],a:0,listen:true,
   hint:'[[Kite]] طائرة ورقية تطير مع الريح.',ok:'هيّا نطيّرها: [[Let\'s fly a kite!]]'},
  {t:'pick',ctx:'منى تحمل كرة وتركض إلى الملعب.',q:'استمع، ثم اختر الصورة.',key:'p2',label:'استمع واختر',who:'m',en:'Let\'s play football!',
   opts:[{art:'k11:football',label:'كرة القدم'},{art:'k11:puzzle',label:'أحجية'},{art:'k11:kite',label:'طائرة ورقية'},{art:'k8:swim',label:'سباحة'}],a:0,listen:true,
   hint:'[[football]] كرة القدم.',ok:'[[Let\'s]] تعني «هيّا بنا»: [[Let\'s play!]]'},
  {t:'guess',ctx:'زيد يمسك النرد ويبتسم.',q:'ماذا قال زيد؟',who:'k',mood:'wave',en:'It\'s my turn!',
   opts:['إنه دوري!','إنه دورك!','لقد فزت!'],a:0,hint:'[[my]] تعني لي، و[[your]] تعني لك.',ok:'[[my turn]] دوري، و[[your turn]] دورك.'},
  {t:'pair',ctx:'منى تسأل: من يستطيع أن يقفز عالياً؟',q:'استمع جيداً. ماذا سمعت؟',key:'s',label:'استمع وميّز',
   words:[{en:'I can',ar:'أستطيع',art:'k11:can'},{en:'I can\'t',ar:'لا أستطيع',art:'k11:cant'}],
   tip:'[[can\'t]] أطول وأقوى، وفي آخرها [[t]] خفيفة: «كانْت». أما [[can]] فقصيرة وسريعة: «كَن».'},
  {t:'pick',ctx:'منى تسأل زيد عن الدراجة.',q:'اختر الجواب الصحيح.',key:'p3',label:'اختر الجملة',who:'m',en:'Can you ride a bike?',
   opts:[{label:'[[Yes, I can ride a bike.]]'},{label:'[[Yes, I can rides a bike.]]'},{label:'[[Yes, I can to ride a bike.]]'}],a:0,
   hint:'بعد [[can]] يأتي الفعل كما هو، بلا [[s]] وبلا [[to]].',ok:'[[I can ride]]، [[she can ride]]، [[he can ride]]: الفعل لا يتغيّر بعد [[can]].'},
  {t:'pick',ctx:'زيد يحاول أن يطيّر الطائرة الورقية، لكنها تسقط.',q:'استمع. هل يستطيع زيد؟',key:'p4',label:'استمع واختر',who:'k',en:'I can\'t fly a kite.',
   opts:[{art:'k11:cant',label:'لا يستطيع'},{art:'k11:can',label:'يستطيع'}],a:0,listen:true,
   hint:'هل سمعت [[t]] في آخر [[can\'t]]؟',ok:'[[I can\'t]] = لا أستطيع. لا بأس يا زيد، حاول مرة أخرى!'},
  {t:'match',ctx:'لنراجع الألعاب!',q:'اسمع الكلمة، ثم صِلها بصورتها',key:'m',label:'طابق',
   pairs:[['Kite','طائرة ورقية','k11:kite'],['Bike','دراجة','k11:bike'],['Puzzle','أحجية','k11:puzzle'],['Football','كرة القدم','k11:football']],ok:'رائع! أيّ لعبة تحبّ أكثر؟'},
  {t:'build',ctx:'منى تريد أن تلعب مع زيد.',key:'b',label:'رتّب الكلمات',who:'m',say:'هيّا نلعب كرة القدم!',art:'k11:football',
   words:['Let\'s','play','football','plays','the'],answer:'Let\'s play football',show:'Let\'s play football!',
   hint:'بعد [[Let\'s]] يأتي الفعل كما هو: [[play]]. ولا نضع [[the]] قبل أسماء الألعاب.',ok:'ونقول أيضاً: [[Let\'s fly a kite!]] و[[Let\'s ride our bikes!]]'},
  {t:'build',ctx:'زيد فخور بنفسه.',key:'b2',label:'رتّب الكلمات',who:'k',say:'أستطيع أن أركب الدراجة.',art:'k11:bike',
   words:['I','can','ride','a','bike','rides','to'],answer:'I can ride a bike',show:'I can ride a bike.',
   hint:'[[I can]] ثم الفعل كما هو: [[ride]]، ثم [[a bike]].',ok:'وللنفي نقول: [[I can\'t ride a bike.]]'},
  {t:'speak',ctx:'زيد رمى النرد، والآن جاء دورك.',q:'قل إن هذا دورك.',key:'k',label:'تكلّم',model:'It\'s my turn!',
   note:'قلها بحماس: [[It\'s my turn!]]',
   need:[['\\b(my|mai|mi)\\b','قل: [[my]]'],['\\b(turn|turns|tern|torn|ton|tarn|town)\\b','ثم قل: [[turn]]']]}
 ]},

k12:{id:'k12',n:12,section:'kids',lvl:'A2',title:'يومي',blurb:'أستيقظ، أنظّف أسناني، أذهب إلى المدرسة…',
 hero:{left:'k',right:'m',lm:'smile',rm:'wave',b1:'I get up at 7!',b2:'I get up at 6!',label:'زيد ومنى يتكلمان عن وقت الاستيقاظ'},
 skills:[['أن تتكلم عن يومك','I get up at seven.'],['أن تقول متى تفعل شيئاً','I go to school at eight.'],['أن تتكلم عن غيرك','She brushes her teeth.']],
 tease:'في المغامرة القادمة: ماذا فعل زيد أمس؟ مفاجأة كبيرة!',
 steps:[
  {t:'pick',ctx:'المنبّه يرنّ في غرفة زيد.',q:'استمع، ثم اختر الساعة.',key:'p',label:'استمع واختر',who:'k',en:'I get up at seven.',
   opts:[{art:'k12:clock7',label:'الساعة السابعة'},{art:'clock:9',label:'الساعة التاسعة'},{art:'clock:3',label:'الساعة الثالثة'}],a:0,listen:true,
   hint:'[[seven]] = سبعة. انظر إلى العقرب القصير.',ok:'[[I get up at seven.]] أستيقظ الساعة السابعة.'},
  {t:'pick',ctx:'منى في الحمّام بعد الفطور.',q:'استمع، ثم اختر الصورة.',key:'p2',label:'استمع واختر',who:'m',en:'I brush my teeth.',
   opts:[{art:'k12:teeth',label:'تنظيف الأسنان'},{art:'l8:shower',label:'الاستحمام'},{art:'l8:breakfast',label:'الفطور'}],a:0,listen:true,
   hint:'[[teeth]] أسنان، و[[brush]] ينظّف بالفرشاة.',ok:'ننظّف أسناننا صباحاً ومساءً: [[I brush my teeth.]]'},
  {t:'guess',ctx:'زيد يحمل حقيبته ويقف عند الباب.',q:'ماذا قال زيد؟',who:'k',mood:'wave',en:'I go to school at eight.',
   opts:['أذهب إلى المدرسة الساعة الثامنة.','أعود من المدرسة الساعة الثامنة.','أنام الساعة الثامنة.'],a:0,
   hint:'[[go to school]] أذهب إلى المدرسة.',ok:'[[eight]] = ثمانية. [[I go to school at eight.]]'},
  {t:'pick',ctx:'منى تتكلم عن زيد.',q:'اختر الجواب الصحيح.',key:'p3',label:'اختر الجملة',who:'m',en:'What time does Zaid get up?',
   opts:[{label:'[[He gets up at seven.]]'},{label:'[[He get up at seven.]]'},{label:'[[He getting up at seven.]]'}],a:0,
   hint:'مع [[he]] و[[she]] نضيف [[s]] إلى الفعل.',ok:'[[I get up]]، لكن [[He gets up]]. تذكّر حرف [[s]]!'},
  {t:'pick',ctx:'زيد يتكلم عن منى.',q:'اختر الجواب الصحيح.',key:'p4',label:'اختر الجملة',who:'k',en:'What does Mona do after breakfast?',
   opts:[{label:'[[She brushes her teeth.]]'},{label:'[[She brush her teeth.]]'},{label:'[[She brushs her teeth.]]'}],a:0,
   hint:'الفعل [[brush]] ينتهي بـ [[sh]]، لذلك نضيف [[es]].',ok:'[[brush]] ← [[brushes]]، و[[watch]] ← [[watches]]، و[[go]] ← [[goes]].'},
  {t:'pair',ctx:'زيد في المساء بعد المدرسة.',q:'استمع جيداً. أيّ كلمة سمعت؟',key:'s',label:'استمع وميّز',
   words:[{en:'wash',ar:'يغسل',art:'k12:wash'},{en:'watch',ar:'يشاهد',art:'k12:tv'}],
   tip:'[[wash]] تنتهي بـ «ش» فقط. و[[watch]] تنتهي بـ «تْش»: يلمس اللسان أعلى الفم أولاً ثم «ش».'},
  {t:'match',ctx:'لنرتّب يوم زيد!',q:'اسمع الكلمة، ثم صِلها بصورتها',key:'m',label:'طابق',
   pairs:[['Get up','يستيقظ','k12:getup'],['Brush teeth','ينظّف أسنانه','k12:teeth'],['Have breakfast','يتناول الفطور','l8:breakfast'],['Go to bed','يذهب إلى النوم','l8:bed']],ok:'أحسنت! هذا يوم كامل بالإنجليزية.'},
  {t:'build',ctx:'منى تحكي عن زيد.',key:'b',label:'رتّب الكلمات',who:'m',say:'زيد يستيقظ الساعة السابعة.',art:'k12:clock7',
   words:['Zaid','gets','up','at','seven','get'],answer:'Zaid gets up at seven',show:'Zaid gets up at seven.',
   hint:'زيد = [[he]]، إذن [[gets]] بحرف [[s]].',ok:'[[I get up]]، لكن [[Zaid gets up]].'},
  {t:'build',ctx:'زيد يحكي عن منى.',key:'b2',label:'رتّب الكلمات',who:'k',say:'منى تذهب إلى المدرسة بالحافلة.',art:'l7:bus',
   words:['Mona','goes','to','school','by','bus','go'],answer:'Mona goes to school by bus',show:'Mona goes to school by bus.',
   hint:'[[go]] مع [[she]] تصبح [[goes]].',ok:'[[by bus]] بالحافلة، و[[by car]] بالسيارة.'},
  {t:'speak',ctx:'منى تسألك: «[[What time do you get up?]]»',q:'قل إنك تستيقظ الساعة السابعة.',key:'k',label:'تكلّم',model:'I get up at seven.',
   note:'قلها ببطء: [[I get up… at seven.]]',
   need:[['\\b(get|gets|git|got|gate|good)\\b','قل: [[I get up]]'],['\\b(seven|7|sevan|saven|heaven)\\b','ثم قل: [[at seven]]']]}
 ]},

k13:{id:'k13',n:13,section:'kids',lvl:'A2',title:'ماذا فعلنا أمس؟',blurb:'لعبنا وذهبنا ورأينا أسداً حقيقياً!',
 hero:{left:'k',right:'m',lm:'wave',rm:'smile',b1:'I saw a lion!',b2:'Wow! Was it big?',label:'زيد يحكي لمنى عن زيارة حديقة الحيوان'},
 skills:[['أن تحكي ما حدث أمس','I played football yesterday.'],['أن تستعمل أفعالاً شاذّة شائعة','went, ate, saw'],['أن تفهم قصة قصيرة عن الماضي','We went to the zoo.']],
 tease:'في المغامرة القادمة: من الأكبر؟ ومن الأسرع؟',
 steps:[
  {t:'guess',ctx:'زيد يحكي لمنى عن يوم أمس.',q:'ماذا قال زيد؟',who:'k',mood:'smile',en:'I played football yesterday.',
   opts:['لعبت كرة القدم أمس.','ألعب كرة القدم كل يوم.','سألعب كرة القدم غداً.'],a:0,
   hint:'[[yesterday]] تعني أمس، و[[ed]] في آخر الفعل تعني الماضي.',ok:'[[play]] ← [[played]]: نضيف [[ed]] للماضي.'},
  {t:'pick',ctx:'زيد ذهب مع صفّه في رحلة أمس.',q:'استمع. إلى أين ذهبوا؟',key:'p',label:'استمع واختر',who:'k',en:'We went to the zoo.',
   opts:[{art:'k13:zoo',label:'حديقة الحيوان'},{art:'k7:garden',label:'حديقة البيت'},{art:'l7:station',label:'المحطة'}],a:0,listen:true,
   hint:'[[zoo]] = حديقة الحيوان.',ok:'[[went]] هو ماضي [[go]]: [[We went to the zoo.]]'},
  {t:'pick',ctx:'زيد يتذكّر أجمل حيوان رآه.',q:'استمع، ثم اختر الصورة.',key:'p2',label:'استمع واختر',who:'k',en:'I saw a lion!',
   opts:[{art:'k13:lion',label:'أسد'},{art:'cat',label:'قطة'},{art:'dog',label:'كلب'},{art:'k14:elephant',label:'فيل'}],a:0,listen:true,
   hint:'[[lion]] = أسد.',ok:'[[saw]] هو ماضي [[see]]: [[I saw a lion.]] رأيت أسداً.'},
  {t:'pick',ctx:'منى تسأل زيد عن الرحلة.',q:'كيف يجيب زيد؟',key:'p3',label:'اختر الجملة',who:'m',en:'Where did you go yesterday?',
   opts:[{label:'[[I went to the zoo.]]'},{label:'[[I goed to the zoo.]]'},{label:'[[I go to the zoo.]]'}],a:0,
   hint:'الفعل [[go]] شاذّ: لا نضيف إليه [[ed]]، وماضيه كلمة مختلفة.',ok:'[[go]] ← [[went]]. لا نقول [[goed]].'},
  {t:'pick',ctx:'منى تسأل عن الغداء في الرحلة.',q:'كيف يجيب زيد؟',key:'p4',label:'اختر الجملة',who:'m',en:'What did you eat for lunch?',
   opts:[{label:'[[I ate a sandwich.]]'},{label:'[[I eated a sandwich.]]'},{label:'[[I eat a sandwich.]]'}],a:0,
   hint:'[[eat]] فعل شاذّ أيضاً، والسؤال عن الماضي.',ok:'[[eat]] ← [[ate]]، و[[see]] ← [[saw]]، و[[go]] ← [[went]].'},
  {t:'pair',ctx:'منى تسأل زيد عن طعامه.',q:'استمع جيداً. أيّ كلمة سمعت؟',key:'s',label:'استمع وميّز',
   words:[{en:'eat',ar:'يأكل',art:'k13:eat'},{en:'ate',ar:'أكلَ',art:'k13:ate'}],
   tip:'[[eat]] فيها «ي» طويلة والشفتان تبتسمان: «إييت». و[[ate]] تُنطق مثل الرقم [[eight]]: «إيْت» تبدأ بفتحة ثم «ي».'},
  {t:'match',ctx:'لنراجع أفعال الماضي!',q:'طابق كل فعل بمعناه',key:'m',label:'طابق',
   pairs:[['went','ذهبَ'],['ate','أكلَ'],['saw','رأى'],['played','لعبَ']],ok:'هذه أفعال الماضي: [[went, ate, saw, played]].'},
  {t:'build',ctx:'زيد يحكي القصة من البداية.',key:'b',label:'رتّب الكلمات',who:'k',say:'ذهبنا إلى حديقة الحيوان أمس.',art:'k13:zoo',
   words:['We','went','to','the','zoo','yesterday','goed'],answer:'We went to the zoo yesterday',show:'We went to the zoo yesterday.',
   hint:'ماضي [[go]] هو [[went]]. وكلمة [[yesterday]] في آخر الجملة.',ok:'[[yesterday]] تأتي عادة في آخر الجملة.'},
  {t:'build',ctx:'زيد يفتح ذراعيه ليُري منى حجم الفيل.',key:'b2',label:'رتّب الكلمات',who:'k',say:'رأيت فيلاً كبيراً!',art:'k14:elephant',
   words:['I','saw','a','big','elephant','see'],answer:'I saw a big elephant',show:'I saw a big elephant!',
   hint:'نتكلم عن أمس، إذن [[saw]] وليس [[see]].',ok:'[[see]] الآن، و[[saw]] في الماضي.'},
  {t:'speak',ctx:'منى تسألك: «[[What did you do yesterday?]]»',q:'قل إنك لعبت كرة القدم أمس.',key:'k',label:'تكلّم',model:'I played football yesterday.',
   note:'لاحظ صوت [[d]] الخفيف في آخر [[played]].',
   need:[['\\b(played|play|playd|plays|blade)\\b','قل: [[I played]]'],['\\b(football|footbal|futball|foot)\\b','ثم: [[football]]'],['\\b(yesterday|yesterdays|yestarday|yesterdey)\\b','وفي الآخر: [[yesterday]]']]}
 ]},

k14:{id:'k14',n:14,section:'kids',lvl:'A2',title:'من الأكبر؟',blurb:'الفيل أكبر من الفأر، والأرنب أسرع من السلحفاة!',
 hero:{left:'k',right:'m',lm:'smile',rm:'wave',b1:'I\'m taller!',b2:'No, I\'m taller!',label:'زيد ومنى يقارنان طولهما ويضحكان'},
 skills:[['أن تقارن بين شيئين','The elephant is bigger than the mouse.'],['أن تقول الأكبر والأسرع','the biggest, the fastest'],['أن تصف الحيوانات','big, small, fast, slow']],
 tease:'في المغامرة القادمة نذهب إلى السوق… بكم هذا؟',
 steps:[
  {t:'pick',ctx:'زيد ومنى في حديقة الحيوان.',q:'استمع، ثم اختر الصورة.',key:'p',label:'استمع واختر',who:'k',en:'Elephant',
   opts:[{art:'k14:elephant',label:'فيل'},{art:'k14:mouse',label:'فأر'},{art:'k13:lion',label:'أسد'}],a:0,listen:true,
   hint:'[[Elephant]] = فيل، له خرطوم طويل.',ok:'نقول [[an elephant]] لأنها تبدأ بصوت «إ».'},
  {t:'pick',ctx:'منى ترى حيواناً يمشي ببطء شديد.',q:'استمع، ثم اختر الصورة.',key:'p2',label:'استمع واختر',who:'m',en:'Turtle',
   opts:[{art:'k14:turtle',label:'سلحفاة'},{art:'k14:rabbit',label:'أرنب'},{art:'k14:mouse',label:'فأر'},{art:'fish',label:'سمكة'}],a:0,listen:true,
   hint:'[[Turtle]] = سلحفاة.',ok:'السلحفاة بطيئة: [[The turtle is slow.]]'},
  {t:'guess',ctx:'منى تنظر إلى الفيل ثم إلى الفأر.',q:'ماذا قالت منى؟',who:'m',mood:'smile',en:'The elephant is bigger than the mouse.',
   opts:['الفيل أكبر من الفأر.','الفأر أكبر من الفيل.','الفيل أصغر من الفأر.'],a:0,
   hint:'[[bigger]] = أكبر، و[[than]] = مِن.',ok:'للمقارنة نضيف [[er]]: [[big]] ← [[bigger]]، [[small]] ← [[smaller]].'},
  {t:'pick',ctx:'الأرنب والسلحفاة في سباق!',q:'استمع. من الأسرع؟',key:'p3',label:'استمع واختر',who:'k',en:'The rabbit is faster.',
   opts:[{art:'k14:rabbit',label:'الأرنب'},{art:'k14:turtle',label:'السلحفاة'}],a:0,listen:true,
   hint:'[[faster]] = أسرع. أيّ حيوان سمعت؟',ok:'[[The rabbit is faster than the turtle.]] الأرنب أسرع من السلحفاة.'},
  {t:'pick',ctx:'منى تقارن بين الفيل والقطة.',q:'اختر الجملة الصحيحة.',key:'p4',label:'اختر الجملة',who:'m',en:'Look at the elephant and the cat!',
   opts:[{label:'[[The elephant is bigger than the cat.]]'},{label:'[[The elephant is more big than the cat.]]'},{label:'[[The elephant is big than the cat.]]'}],a:0,
   hint:'الصفات القصيرة نضيف إليها [[er]]، ولا نقول [[more big]].',ok:'[[big]] ← [[bigger]] (نكرّر حرف [[g]])، و[[fast]] ← [[faster]].'},
  {t:'pick',ctx:'زيد يسأل عن أكبر حيوان في الحديقة.',q:'اختر الجواب الصحيح.',key:'p5',label:'اختر الجملة',who:'k',en:'Which animal is the biggest?',
   opts:[{label:'[[The elephant is the biggest.]]'},{label:'[[The elephant is the most big.]]'},{label:'[[The elephant is the bigest.]]'}],a:0,
   hint:'[[the biggest]] = الأكبر. لا نقول [[the most big]]، ونكرّر حرف [[g]].',ok:'[[big]] ← [[bigger]] ← [[the biggest]].'},
  {t:'pair',ctx:'الفأر يأكل الجبن.',q:'استمع جيداً. أيّ كلمة سمعت؟',key:'s',label:'استمع وميّز',
   words:[{en:'mouse',ar:'فأر',art:'k14:mouse'},{en:'mouth',ar:'فم',art:'k14:mouth'}],
   tip:'[[mouse]] تنتهي بـ «س». و[[mouth]] تنتهي بـ «ث»: أخرج طرف لسانك قليلاً بين أسنانك.'},
  {t:'match',ctx:'لنراجع الحيوانات!',q:'اسمع الكلمة، ثم صِلها بصورتها',key:'m',label:'طابق',
   pairs:[['Elephant','فيل','k14:elephant'],['Mouse','فأر','k14:mouse'],['Rabbit','أرنب','k14:rabbit'],['Turtle','سلحفاة','k14:turtle']],ok:'رائع! أيّها الأصغر؟ [[The mouse is the smallest!]]'},
  {t:'build',ctx:'زيد يحكي عن السباق.',key:'b',label:'رتّب الكلمات',who:'k',say:'الأرنب أسرع من السلحفاة.',art:'k14:rabbit',
   words:['The','rabbit','is','faster','than','the','turtle','more'],answer:'The rabbit is faster than the turtle',show:'The rabbit is faster than the turtle.',
   hint:'[[faster]] تكفي وحدها، لا نحتاج [[more]]. ثم [[than]] = مِن.',ok:'وبالعكس: [[The turtle is slower than the rabbit.]]'},
  {t:'speak',ctx:'منى تسألك: «[[Which is bigger, the elephant or the mouse?]]»',q:'أجب منى.',key:'k',label:'تكلّم',model:'The elephant is bigger!',
   note:'اضغط على أول الكلمة: [[BIG-ger]].',
   need:[['\\b(elephant|elephants|elefant|alephant|elephan)\\b','قل: [[The elephant]]'],['\\b(bigger|biger|bigga|beginner|digger)\\b','ثم قل: [[is bigger]]']]}
 ]},

k15:{id:'k15',n:15,section:'kids',lvl:'A2',title:'في السوق',blurb:'بكم هذا؟ الأرقام حتى المئة!',
 hero:{left:'k',right:'m',lm:'',rm:'smile',b1:'How much is it?',b2:'It\'s twenty.',label:'زيد يسأل عن السعر ومنى البائعة تجيب'},
 skills:[['أن تعدّ بالعشرات حتى المئة','twenty, thirty… one hundred'],['أن تسأل عن السعر','How much is it?'],['أن تفهم السعر','It\'s fifty.']],
 tease:'في المغامرة الأخيرة: زيد ومنى يستعدّان لرحلة! إلى أين؟',
 steps:[
  {t:'pick',ctx:'زيد يعدّ نقوده قبل الذهاب إلى السوق.',q:'استمع، ثم اختر الرقم.',key:'p',label:'استمع واختر',who:'k',en:'Twenty',
   opts:[{label:'20'},{label:'12'},{label:'2'}],a:0,listen:true,
   hint:'[[twenty]] تنتهي بـ [[ty]]، وكل رقم ينتهي بـ [[ty]] فيه صفر.',ok:'[[twelve]] = 12، و[[twenty]] = 20.'},
  {t:'pick',ctx:'منى تعدّ النقود في الصندوق.',q:'استمع، ثم اختر الرقم.',key:'p2',label:'استمع واختر',who:'m',en:'Thirty',
   opts:[{label:'30'},{label:'13'},{label:'3'},{label:'40'}],a:0,listen:true,
   hint:'[[thirty]] الضغط في أولها: [[THIR-ty]].',ok:'[[thirteen]] = 13 والضغط في آخرها: [[thir-TEEN]]. و[[thirty]] = 30.'},
  {t:'guess',ctx:'زيد في متجر الألعاب ويشير إلى روبوت.',q:'ماذا قال زيد؟',who:'k',mood:'',en:'How much is the robot?',
   opts:['بكم الروبوت؟','أين الروبوت؟','هل الروبوت كبير؟'],a:0,hint:'[[How much]] نسأل بها عن السعر.',ok:'[[How much is it?]] = بكم هذا؟'},
  {t:'pick',ctx:'زيد يسأل عن دبّ صغير، ومنى البائعة تجيب.',q:'استمع، ثم اختر السعر.',key:'p3',label:'استمع واختر',who:'m',en:'It\'s fifty.',
   opts:[{label:'50'},{label:'15'},{label:'5'},{label:'60'}],a:0,listen:true,
   hint:'[[fifty]] = 50.',ok:'[[fifteen]] = 15، و[[fifty]] = 50. استمع إلى آخر الكلمة: [[teen]] أم [[ty]]؟'},
  {t:'pick',ctx:'زيد يريد أن يعرف سعر الكرة.',q:'ماذا يقول زيد؟',key:'p4',label:'اختر الجملة',who:'m',en:'Can I help you?',
   opts:[{label:'[[How much is the ball?]]'},{label:'[[How many is the ball?]]'},{label:'[[How much the ball?]]'}],a:0,
   hint:'للسعر نقول [[How much]]، ولا ننسى [[is]].',ok:'[[How much]] للسعر، و[[How many]] للعدّ: [[How many balls?]]'},
  {t:'pair',ctx:'في السوق فواكه، وفي متجر الألعاب دُمى.',q:'استمع جيداً. أيّ كلمة سمعت؟',key:'s',label:'استمع وميّز',
   words:[{en:'pear',ar:'كمّثرى',art:'pear'},{en:'bear',ar:'دبّ',art:'bear'}],
   tip:'ضع يدك أمام فمك: مع [[p]] في [[pear]] تشعر بنفخة هواء. ومع [[b]] في [[bear]] لا نفخة.'},
  {t:'match',ctx:'لنراجع الأرقام الكبيرة!',q:'طابق كل كلمة برقمها',key:'m',label:'طابق',
   pairs:[['Twenty','20'],['Forty','40'],['Sixty','60'],['One hundred','100']],ok:'رائع! تستطيع الآن أن تعدّ حتى [[one hundred]].'},
  {t:'build',ctx:'زيد يرى طائرة ورقية جميلة.',key:'b',label:'رتّب الكلمات',who:'k',say:'بكم الطائرة الورقية؟',art:'k11:kite',
   words:['How','much','is','the','kite','many'],answer:'How much is the kite',show:'How much is the kite?',
   hint:'للسعر: [[How much]]، ثم [[is]]، ثم الشيء.',ok:'[[How much is the kite?]] بكم الطائرة الورقية؟'},
  {t:'build',ctx:'منى البائعة تخبر زيد بالسعر.',key:'b2',label:'رتّب الكلمات',who:'m',say:'الروبوت بسبعين.',art:'k15:robot',
   words:['The','robot','is','seventy','seventeen','are'],answer:'The robot is seventy',show:'The robot is seventy.',
   hint:'سبعون تنتهي بـ [[ty]]: [[seventy]]. و[[seventeen]] = 17.',ok:'[[seventeen]] = 17، و[[seventy]] = 70.'},
  {t:'speak',ctx:'أنت في متجر الألعاب وتريد كرة.',q:'اسأل عن السعر.',key:'k',label:'تكلّم',model:'How much is it?',
   note:'ارفع صوتك في آخر السؤال: [[How much is it?]]',
   need:[['\\b(how|hao|haw|who)\\b','ابدأ بـ [[How]]'],['\\b(much|mach|mutch|match|mush)\\b','ثم قل: [[much]]']]}
 ]},

k16:{id:'k16',n:16,section:'kids',lvl:'A2',title:'رحلة!',blurb:'زيد ومنى سيسافران… ماذا سيفعلان هناك؟',
 hero:{left:'k',right:'m',lm:'wave',rm:'smile',b1:'Ready, Mona?',b2:'Yes! Let\'s go!',label:'زيد ومنى يستعدّان للرحلة بفرح'},
 skills:[['أن تتكلم عن خططك','We\'re going to take a plane.'],['أن تسمّي أشياء السفر','a suitcase, a camera, a plane'],['أن تقول ما ستفعله','I\'m going to swim.']],
 tease:'أحسنت يا بطل! أنهيت كل مغامرات زيد ومنى، وصرت تسمع وتقرأ وتتكلم بالإنجليزية. زيد ومنى فخوران بك!',
 steps:[
  {t:'pick',ctx:'زيد يجهّز ملابسه للرحلة.',q:'استمع، ثم اختر الصورة.',key:'p',label:'استمع واختر',who:'k',en:'Suitcase',
   opts:[{art:'k16:suitcase',label:'حقيبة سفر'},{art:'bag',label:'حقيبة يد'},{art:'k16:camera',label:'كاميرا'}],a:0,listen:true,
   hint:'[[Suitcase]] حقيبة كبيرة للسفر.',ok:'نضع ملابسنا في [[a suitcase]].'},
  {t:'pick',ctx:'منى تنظر إلى السماء.',q:'استمع، ثم اختر الصورة.',key:'p2',label:'استمع واختر',who:'m',en:'Plane',
   opts:[{art:'k16:plane',label:'طائرة'},{art:'l7:bus',label:'حافلة'},{art:'car',label:'سيارة'},{art:'k11:kite',label:'طائرة ورقية'}],a:0,listen:true,
   hint:'[[Plane]] طائرة كبيرة نسافر بها.',ok:'[[plane]] نسافر بها، و[[kite]] نلعب بها!'},
  {t:'pick',ctx:'زيد يخبر منى إلى أين سيذهبان.',q:'استمع. إلى أين سيذهبان؟',key:'p3',label:'استمع واختر',who:'k',en:'We\'re going to the beach!',
   opts:[{art:'k16:beach',label:'الشاطئ'},{art:'k13:zoo',label:'حديقة الحيوان'},{art:'k7:garden',label:'الحديقة'}],a:0,listen:true,
   hint:'[[beach]] = شاطئ البحر.',ok:'[[We\'re going to the beach!]] سنذهب إلى الشاطئ!'},
  {t:'guess',ctx:'منى تحمل ملابس السباحة وتضحك.',q:'ماذا قالت منى؟',who:'m',mood:'smile',en:'I\'m going to swim in the sea!',
   opts:['سأسبح في البحر!','سبحتُ في البحر!','أنا أسبح في البحر الآن!'],a:0,
   hint:'[[going to]] نتكلم بها عن شيء سنفعله بعد قليل أو غداً.',ok:'[[I\'m going to swim]] = سأسبح.'},
  {t:'pick',ctx:'منى تسأل زيد عن خطة الغد.',q:'اختر الجواب الصحيح.',key:'p4',label:'اختر الجملة',who:'m',en:'What are we going to do tomorrow?',
   opts:[{label:'[[We\'re going to play on the beach.]]'},{label:'[[We going to play on the beach.]]'},{label:'[[We\'re going to playing on the beach.]]'}],a:0,
   hint:'نحتاج [[are]]: [[We\'re]] = [[We are]]. وبعد [[going to]] يأتي الفعل كما هو.',ok:'[[I\'m going to]]، [[We\'re going to]]، [[She\'s going to]]، ثم الفعل كما هو.'},
  {t:'pick',ctx:'زيد يحمل الكاميرا.',q:'كيف يجيب زيد؟',key:'p5',label:'اختر الجملة',who:'m',en:'What are you going to do with the camera?',
   opts:[{label:'[[I\'m going to take photos.]]'},{label:'[[I\'m going to takes photos.]]'},{label:'[[I going to take photos.]]'}],a:0,
   hint:'بعد [[going to]] الفعل بلا [[s]]، ولا ننسى [[I\'m]].',ok:'[[take photos]] = يلتقط صوراً. [[I\'m going to take photos.]]'},
  {t:'pair',ctx:'على الشاطئ، منى تأكل فاكهة.',q:'استمع جيداً. أيّ كلمة سمعت؟',key:'s',label:'استمع وميّز',
   words:[{en:'beach',ar:'شاطئ',art:'k16:beach'},{en:'peach',ar:'خوخة',art:'k16:peach'}],
   tip:'تذكّر النفخة: [[peach]] تبدأ بـ [[p]] مع هواء. و[[beach]] تبدأ بـ [[b]] مثل الباء العربية.'},
  {t:'match',ctx:'لنجهّز أغراض الرحلة!',q:'اسمع الكلمة، ثم صِلها بصورتها',key:'m',label:'طابق',
   pairs:[['Suitcase','حقيبة سفر','k16:suitcase'],['Plane','طائرة','k16:plane'],['Beach','شاطئ','k16:beach'],['Camera','كاميرا','k16:camera']],ok:'كل شيء جاهز للرحلة!'},
  {t:'build',ctx:'منى تشرح كيف سيسافران.',key:'b',label:'رتّب الكلمات',who:'m',say:'سنركب الطائرة!',art:'k16:plane',
   words:['We\'re','going','to','take','a','plane','takes','goes'],answer:'We\'re going to take a plane',show:'We\'re going to take a plane!',
   hint:'ابدأ بـ [[We\'re going to]]، ثم الفعل كما هو: [[take]].',ok:'[[going to]] + الفعل = ما سنفعله قريباً.'},
  {t:'speak',ctx:'زيد يسألك: «[[Where are you going?]]»',q:'قل إنك ذاهب إلى الشاطئ.',key:'k',label:'تكلّم',model:'I\'m going to the beach!',
   note:'تذكّر: [[beach]] بالباء، بلا نفخة.',
   need:[['\\b(going|goin|gone|go)\\b','قل: [[I\'m going]]'],['\\b(beach|beech|beaches|bech|bich)\\b','ثم قل: [[to the beach]]']]}
 ]}
});
})();
