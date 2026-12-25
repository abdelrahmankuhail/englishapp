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
// ---- audit fixes (Dec 2026): meals, books, turns, clock 8, number cards ----
// digits are drawn as strokes, not text; number cards may show the digit with that many dots
var DG={0:'M20 2 C8 2 3 14 3 30 C3 46 8 58 20 58 C32 58 37 46 37 30 C37 14 32 2 20 2 Z',
 1:'M9 14 L22 2 L22 58',
 2:'M4 16 C5 7 11 2 20 2 C30 2 36 9 36 17 C36 27 26 36 4 58 L37 58',
 3:'M5 8 C10 3 15 2 20 2 C30 2 35 8 35 15 C35 23 29 28 18 28 C30 28 37 34 37 43 C37 52 30 58 20 58 C13 58 8 56 4 51',
 4:'M28 58 L28 2 L3 42 L38 42',
 5:'M34 2 L9 2 L6 27 C10 24 15 23 20 23 C30 23 37 30 37 40 C37 51 30 58 19 58 C13 58 8 56 4 52',
 6:'M33 6 C29 3 25 2 21 2 C9 4 4 20 4 40 C4 51 11 58 20 58 C30 58 37 51 37 41 C37 31 30 24 20 24 C11 24 5 31 4 40',
 7:'M4 2 L37 2 L16 58',
 8:'M20 2 C11 2 6 8 6 15 C6 22 12 28 20 28 C28 28 34 22 34 15 C34 8 29 2 20 2 Z M20 28 C10 28 3 34 3 43 C3 52 10 58 20 58 C30 58 37 52 37 43 C37 34 30 28 20 28 Z'};
var digits=function(n,cx,cy,k){var s=String(n),step=50,tot=(s.length-1)*step+40,out='';
  for(var i=0;i<s.length;i++){var d=s.charAt(i),nine=d==='9',x=(cx-tot*k/2+i*step*k).toFixed(1),y=(cy-30*k).toFixed(1);
    out+='<path d="'+DG[nine?6:d]+'" transform="translate('+x+' '+y+') scale('+k+')'+(nine?' rotate(180 20 30)':'')+'" fill="none" stroke="#3D5A80" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>';}
  return out;};
var card='<rect x="3" y="3" width="94" height="94" rx="16" fill="#E8EEF5"/>';
var dotRow=function(n,y){var out='',x0=50-(n-1)*6.5;for(var i=0;i<n;i++)out+='<circle cx="'+(x0+i*13)+'" cy="'+y+'" r="5" fill="#C9627A"/>';return out;};
// digit on top, the same number of dots in two rows below
var numDots=function(n){return function(){return S(card+digits(n,50,33,0.72)+dotRow(Math.ceil(n/2),70)+dotRow(Math.floor(n/2),84));};};
var numOnly=function(n){return function(){return S(card+digits(n,50,50,n>99?0.56:0.8));};};
var star=function(cx,cy,r){var p=[];for(var i=0;i<10;i++){var a=(i*36-90)*Math.PI/180,q=i%2?r*0.45:r;p.push((cx+q*Math.cos(a)).toFixed(1)+','+(cy+q*Math.sin(a)).toFixed(1));}
  return '<polygon points="'+p.join(' ')+'" fill="#F2C230"/>';};
var kid=function(x,col,bun,dim){return '<g'+(dim?' opacity="0.35"':'')+'><rect x="'+(x-13)+'" y="58" width="26" height="32" rx="11" fill="'+col+'"/>'+head(x,46,bun)+'</g>';};
var turn=function(zaid){return S(card+kid(30,'#81B29A',false,!zaid)+kid(70,'#B8B3D9',true,zaid)+star(zaid?30:70,19,13));};
var meal=function(sky,lights,food){return S('<rect x="5" y="5" width="90" height="90" rx="16" fill="'+sky+'"/>'+lights+
  '<path d="M5 56 H95 V79 Q95 95 79 95 H21 Q5 95 5 79 Z" fill="#5E9C7F"/>'+
  '<ellipse cx="50" cy="75" rx="33" ry="13" fill="#FFFFFF"/><ellipse cx="50" cy="74" rx="24" ry="8.5" fill="#E8EEF5"/>'+food);};
var bookAt=function(x,y,w,h,col){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="4" fill="'+col+'"/>'+
  '<rect x="'+x+'" y="'+y+'" width="'+(w*0.16).toFixed(1)+'" height="'+h+'" rx="3" fill="#3D405B"/>'+
  '<rect x="'+(x+w*0.34).toFixed(1)+'" y="'+(y+h*0.18).toFixed(1)+'" width="'+(w*0.46).toFixed(1)+'" height="'+(h*0.16).toFixed(1)+'" rx="2" fill="#FFFFFF"/>';};
A['k9:breakfast']=function(){return meal('#B8B3D9',
  '<path d="M30 56 A20 20 0 0 1 70 56 Z" fill="#F2C230"/>'+line('M50 26 V18 M28 36 L22 30 M72 36 L78 30','#F2C230',5),
  '<ellipse cx="50" cy="73" rx="15" ry="7" fill="#FFFFFF"/><circle cx="50" cy="72" r="5.5" fill="#F2C230"/>');};
A['k9:lunch']=function(){return meal('#9CC3D5',
  '<circle cx="50" cy="27" r="13" fill="#F2C230"/>'+line('M50 8 V5 M26 27 H22 M74 27 H78 M33 12 L30 9 M67 12 L70 9 M33 42 L30 45 M67 42 L70 45','#F2C230',5),
  '<path d="M32 74 Q50 54 68 74 Z" fill="#FFFFFF"/><circle cx="42" cy="70" r="3" fill="#C9627A"/><circle cx="54" cy="66" r="3" fill="#81B29A"/><circle cx="58" cy="72" r="3" fill="#C9627A"/>');};
A['k9:dinner']=function(){return meal('#3D405B',
  '<circle cx="38" cy="27" r="15" fill="#F2C230"/><circle cx="45" cy="22" r="13" fill="#3D405B"/>'+star(70,20,7)+star(80,40,5),
  '<path d="M30 68 H70 Q70 82 50 82 Q30 82 30 68 Z" fill="#C9627A"/><ellipse cx="50" cy="68" rx="20" ry="5" fill="#B8B3D9"/>');};
A['k10:book']=function(){return S(bookAt(24,12,52,76,'#3D5A80'));};
A['k10:books2']=function(){return S(bookAt(8,22,40,58,'#3D5A80')+bookAt(54,22,40,58,'#C9627A'));};
A['k10:open']=function(){return S(
  '<path d="M6 30 Q28 20 50 30 Q72 20 94 30 V82 Q72 72 50 82 Q28 72 6 82 Z" fill="#3D5A80"/>'+
  '<path d="M11 28 Q30 19 50 28 V76 Q30 67 11 76 Z" fill="#FFFFFF"/><path d="M89 28 Q70 19 50 28 V76 Q70 67 89 76 Z" fill="#E8EEF5"/>'+
  line('M19 38 Q31 33 43 38 M19 48 Q31 43 43 48 M19 58 Q31 53 43 58 M57 38 Q69 33 81 38 M57 48 Q69 43 81 48 M57 58 Q69 53 81 58','#9CC3D5',3));};
A['k11:zaid']=function(){return turn(true);};
A['k11:mona']=function(){return turn(false);};
A['k12:clock8']=function(){return clock(8,0);};
[20,30,40,50,60,100].forEach(function(n){A['k15:n'+n]=numOnly(n);});
[6,7,8,9,10,11,12].forEach(function(n){A['k17:n'+n]=numDots(n);});
A['k17:apples7']=function(){var out='',P=[[20,30],[40,30],[60,30],[80,30],[30,66],[50,66],[70,66]];
  for(var i=0;i<7;i++){var x=P[i][0],y=P[i][1];out+='<rect x="'+(x-1.2)+'" y="'+(y-17)+'" width="2.4" height="7" rx="1" fill="#8C5A3C"/>'+
    '<ellipse cx="'+(x+5)+'" cy="'+(y-14)+'" rx="5" ry="2.6" fill="#5E9C7F" transform="rotate(-25 '+(x+5)+' '+(y-14)+')"/>'+
    '<circle cx="'+x+'" cy="'+y+'" r="11" fill="#D64545"/>';}
  return S(out);};
// TV drawing kept as SVG: the 3D 'k12:watch' icon is a wristwatch, but the pair teaches the verb watch (يشاهد)
A['k12:tv']=A['k12:watch'];
Object.assign(C.art,A);
// shared short Arabic prompts (kids 6–9: little text, pictures and sound)
var Q='اسمع واختر الصورة.',QM='اسمع الكلمة، ثم صِلها بصورتها',QS='اسمع، ثم قل.',QP='أيّ كلمة سمعت؟',TAP='اضغط الصورة واسمع.',AGAIN='اسمع مرة ثانية.';
Object.assign(C.eps,{
k9:{id:'k9',n:10,section:'kids',lvl:'A2',title:'الطعام والوجبات',blurb:'الفطور والغداء والعشاء… ماذا تحب أن تأكل؟',
 hero:{left:'k',right:'m',lm:'',rm:'smile',b1:"I'm hungry!",b2:"Let's eat!",label:'زيد جائع ومنى تدعوه إلى الطعام'},
 skills:[['أن تعرف وجبات اليوم','Breakfast, lunch, dinner'],['أن تطلب شيئاً بأدب','I\'d like some juice, please.'],['أن تطلب ما تريد','Can I have some milk, please?']],
 tease:'في المغامرة القادمة نذهب إلى المدرسة… ماذا يوجد في الصف؟',
 steps:[
  {t:'present',ctx:TAP,title:'طعام وشراب',ex:[
   {art:'k9:milk',en:'Milk',ar:'حليب',who:'k'},{art:'k9:eggs',en:'Eggs',ar:'بيض',who:'m'},
   {art:'k9:juice',en:'Juice',ar:'عصير',who:'m'},{art:'k9:soup',en:'Soup',ar:'حساء',who:'m'}]},
  {t:'pick',ctx:'زيد يفتح الثلاجة.',q:Q,key:'p',label:'استمع واختر',who:'k',en:'Milk',
   opts:[{art:'k9:milk',label:'حليب'},{art:'k9:juice',label:'عصير'},{art:'water',label:'ماء'}],a:0,listen:true,
   hint:'[[Milk]] = حليب',ok:'الحليب لذيذ!'},
  {t:'pick',ctx:'منى تحضّر الطعام.',q:Q,key:'p2',label:'استمع واختر',who:'m',en:'Eggs',
   opts:[{art:'k9:eggs',label:'بيض'},{art:'sandwich',label:'شطيرة'},{art:'cake',label:'كعكة'},{art:'banana',label:'موزة'}],a:0,listen:true,
   hint:'[[Eggs]] = بيض',ok:'بيض طازج!'},
  {t:'speak',ctx:'ماذا يشرب زيد؟',q:QS,key:'k2',label:'تكلّم',model:'Milk',
   need:[['\\b(milk|milks|melk|mill|silk|mlk)\\b','قل: [[milk]]']]},
  {t:'present',ctx:TAP,title:'وجبات اليوم',ex:[
   {art:'k9:breakfast',en:'Breakfast',ar:'الفطور',who:'m'},{art:'k9:lunch',en:'Lunch',ar:'الغداء',who:'m'},{art:'k9:dinner',en:'Dinner',ar:'العشاء',who:'m'}]},
  {t:'pick',ctx:'منى تجلس إلى الطاولة.',q:Q,key:'p3',label:'استمع واختر',who:'m',en:'Breakfast',
   opts:[{art:'k9:breakfast',label:'الفطور'},{art:'k9:lunch',label:'الغداء'},{art:'k9:dinner',label:'العشاء'}],a:0,listen:true,
   hint:'[[Breakfast]] = الفطور',ok:'صباح الخير!'},
  {t:'pick',ctx:'منى تنادي زيداً.',q:Q,key:'p5',label:'استمع واختر',who:'m',en:'Dinner is ready!',
   opts:[{art:'k9:dinner',label:'العشاء'},{art:'k9:breakfast',label:'الفطور'},{art:'k9:lunch',label:'الغداء'}],a:0,listen:true,
   hint:'[[Dinner]] = العشاء',ok:'هيّا إلى الطعام!'},
  {t:'pick',ctx:'لعبة المطعم: منى تطلب.',q:Q,key:'p4',label:'استمع واختر',who:'m',en:"I'd like some juice, please.",
   opts:[{art:'k9:juice',label:'عصير'},{art:'k9:milk',label:'حليب'},{art:'water',label:'ماء'}],a:0,listen:true,
   hint:'[[juice]] = عصير',ok:'تفضّلي العصير!'},
  {t:'pair',ctx:'واحد نأكله، وواحد لا!',q:QP,key:'s',label:'استمع وميّز',
   words:[{en:'soup',ar:'حساء',art:'k9:soup'},{en:'soap',ar:'صابون',art:'k9:soap'}],
   tip:'الحساء نأكله، والصابون لا!'},
  {t:'match',ctx:'لعبة الطعام!',q:QM,key:'m',label:'طابق',
   pairs:[['Milk','حليب','k9:milk'],['Juice','عصير','k9:juice'],['Eggs','بيض','k9:eggs'],['Soup','حساء','k9:soup']],ok:'المائدة جاهزة!'},
  {t:'build',ctx:'زيد عطشان.',key:'b',label:'رتّب الكلمات',who:'k',say:'هل لي ببعض الحليب، من فضلك؟',art:'k9:milk',
   words:['Can','I','have','some','milk','please','juice'],answer:'Can I have some milk please',show:'Can I have some milk, please?',
   hint:'ابدأ بـ [[Can I]]',ok:'تفضّل الحليب!'},
  {t:'speak',ctx:'لعبة المطعم: اطلب عصيراً.',q:QS,key:'k',label:'تكلّم',model:"I'd like some juice, please.",
   note:'قلها بابتسامة.',need:[['\\b(juice|juices|jus|joos|deuce|use)\\b','قل: [[juice]]'],['\\b(please|pleas|plees|plz|police)\\b','ولا تنسَ: [[please]]']]}
 ]},

k10:{id:'k10',n:11,section:'kids',lvl:'A2',title:'في المدرسة',blurb:'قلم وممحاة ومسطرة… ماذا يوجد في الصف؟',
 hero:{left:'k',right:'m',lm:'',rm:'smile',b1:"Where's my bag?",b2:'On your desk!',label:'زيد يبحث عن حقيبته ومنى تشير إلى طاولته'},
 skills:[['أن تسمّي أدوات المدرسة','A pencil, a ruler, an eraser'],['أن تقول ماذا يوجد في مكان','There is a ruler on the desk.'],['أن تتكلم عن أكثر من شيء','There are three pencils.']],
 tease:'في المغامرة القادمة: هيّا نلعب! دور مَن الآن؟',
 steps:[
  {t:'present',ctx:TAP,title:'في حقيبتي',ex:[
   {art:'k10:pencil',en:'Pencil',ar:'قلم رصاص',who:'k'},{art:'k10:ruler',en:'Ruler',ar:'مسطرة',who:'m'},
   {art:'k10:eraser',en:'Eraser',ar:'ممحاة',who:'m'},{art:'b1:books',en:'Books',ar:'كتب',who:'m'}]},
  {t:'pick',ctx:'زيد يفتح حقيبته.',q:Q,key:'p',label:'استمع واختر',who:'k',en:'Pencil',
   opts:[{art:'k10:pencil',label:'قلم رصاص'},{art:'k10:ruler',label:'مسطرة'},{art:'bag',label:'حقيبة'}],a:0,listen:true,
   hint:'[[Pencil]] = قلم رصاص',ok:'نرسم بالقلم!'},
  {t:'pick',ctx:'منى تبحث في حقيبتها.',q:Q,key:'p2',label:'استمع واختر',who:'m',en:'Eraser',
   opts:[{art:'k10:eraser',label:'ممحاة'},{art:'k10:pencil',label:'قلم رصاص'},{art:'k10:ruler',label:'مسطرة'},{art:'b1:books',label:'كتب'}],a:0,listen:true,
   hint:'[[Eraser]] = ممحاة',ok:'نمحو بالممحاة!'},
  {t:'speak',ctx:'بماذا نرسم؟',q:QS,key:'k2',label:'تكلّم',model:'Pencil',
   need:[['\\b(pencil|pencils|pensil|pencel|stencil|pen)\\b','قل: [[pencil]]']]},
  {t:'pick',ctx:'منى تلعب دور المعلّمة.',q:Q,key:'p5',label:'استمع واختر',who:'m',en:'Open your books, please.',
   opts:[{art:'k10:open',label:'كتاب مفتوح'},{art:'k10:book',label:'كتاب مغلق'},{art:'k10:eraser',label:'ممحاة'}],a:0,listen:true,
   hint:'[[Open]] = افتح',ok:'افتح كتابك!'},
  {t:'pick',ctx:'زيد ينظر إلى طاولة منى.',q:Q,key:'p3',label:'استمع واختر',who:'k',en:'There are three pencils.',
   opts:[{art:'k10:pencils',label:'ثلاثة أقلام'},{art:'k10:pencil',label:'قلم واحد'},{art:'k10:books2',label:'كتابان'}],a:0,listen:true,
   hint:'[[three pencils]] = ثلاثة أقلام',ok:'عُدّ الأقلام: واحد، اثنان، ثلاثة!'},
  {t:'pick',ctx:'منى تنظر إلى طاولة زيد.',q:Q,key:'p4',label:'استمع واختر',who:'m',en:'There are two books.',
   opts:[{art:'k10:books2',label:'كتابان'},{art:'k10:book',label:'كتاب واحد'},{art:'k10:pencils',label:'ثلاثة أقلام'}],a:0,listen:true,
   hint:'[[two books]] = كتابان',ok:'كتابان على الطاولة!'},
  {t:'pair',ctx:'المعلّمة تعلّق ورقة.',q:QP,key:'s',label:'استمع وميّز',
   words:[{en:'pin',ar:'دبّوس',art:'k10:pin'},{en:'bin',ar:'سلّة مهملات',art:'k10:bin'}],
   tip:'ضع يدك أمام فمك: مع [[p]] تخرج نفخة هواء.'},
  {t:'match',ctx:'جهّز حقيبتك!',q:QM,key:'m',label:'طابق',
   pairs:[['Pencil','قلم رصاص','k10:pencil'],['Ruler','مسطرة','k10:ruler'],['Eraser','ممحاة','k10:eraser'],['Books','كتب','b1:books']],ok:'حقيبتك جاهزة!'},
  {t:'build',ctx:'زيد يصف طاولته.',key:'b',label:'رتّب الكلمات',who:'k',say:'توجد مسطرة على الطاولة.',art:'k10:ruler',
   words:['There','is','a','ruler','on','the','desk','pencil'],answer:'There is a ruler on the desk',show:'There is a ruler on the desk.',
   hint:'ابدأ بـ [[There is]]',ok:'مسطرة زيد على الطاولة!'},
  {t:'build',ctx:'منى تعدّ أقلامها.',key:'b2',label:'رتّب الكلمات',who:'m',say:'في حقيبتي ثلاثة أقلام.',art:'k10:pencils',
   words:['There','are','three','pencils','in','my','bag','two'],answer:'There are three pencils in my bag',show:'There are three pencils in my bag.',
   hint:'ابدأ بـ [[There are]]',ok:'ثلاثة أقلام ملوّنة!'},
  {t:'speak',ctx:'زيد يسألك: ماذا في حقيبتك؟',q:QS,key:'k',label:'تكلّم',model:'There are two books.',
   need:[['\\b(there|their|they|dare|zere|der)\\b','ابدأ بـ [[There are]]'],['\\b(books|book|boks|box|bucks)\\b','ثم قل: [[two books]]']]}
 ]},

k11:{id:'k11',n:12,section:'kids',lvl:'A2',title:'هيّا نلعب!',blurb:'طائرة ورقية ودراجة وكرة… دور مَن الآن؟',
 hero:{left:'k',right:'m',lm:'wave',rm:'smile',b1:"It's my turn!",b2:'OK, go Zaid!',label:'زيد ومنى يلعبان، وزيد يأخذ دوره'},
 skills:[['أن تدعو صديقاً إلى اللعب','Let\'s play football!'],['أن تقول إن الدور دورك','It\'s my turn!'],['أن تقول ما تستطيع وما لا تستطيع','I can ride a bike. I can\'t fly a kite.']],
 tease:'في المغامرة القادمة: يوم كامل مع زيد، من الصباح إلى المساء.',
 steps:[
  {t:'present',ctx:TAP,title:'ألعابنا',ex:[
   {art:'k11:kite',en:'Kite',ar:'طائرة ورقية',who:'k'},{art:'k11:bike',en:'Bike',ar:'دراجة',who:'m'},
   {art:'k11:puzzle',en:'Puzzle',ar:'أحجية',who:'m'},{art:'k11:football',en:'Football',ar:'كرة القدم',who:'m'}]},
  {t:'pick',ctx:'زيد يختار لعبة.',q:Q,key:'p',label:'استمع واختر',who:'k',en:'Kite',
   opts:[{art:'k11:kite',label:'طائرة ورقية'},{art:'k11:bike',label:'دراجة'},{art:'k11:puzzle',label:'أحجية'}],a:0,listen:true,
   hint:'[[Kite]] = طائرة ورقية',ok:'الطائرة تطير عالياً!'},
  {t:'pick',ctx:'منى عندها فكرة.',q:Q,key:'p2',label:'استمع واختر',who:'m',en:"Let's play football!",
   opts:[{art:'k11:football',label:'كرة القدم'},{art:'k11:puzzle',label:'أحجية'},{art:'k11:kite',label:'طائرة ورقية'},{art:'k8:swim',label:'سباحة'}],a:0,listen:true,
   hint:'[[football]] = كرة القدم',ok:'هدف!'},
  {t:'speak',ctx:'ماذا تلعب منى؟',q:QS,key:'k2',label:'تكلّم',model:'Football',
   need:[['\\b(football|footballs|footbal|futbol|foot)\\b','قل: [[football]]']]},
  {t:'pick',ctx:'زيد ومنى يلعبان بالنرد.',q:'اسمع. دور مَن الآن؟',key:'p5',label:'استمع واختر',who:'k',en:"It's my turn!",
   opts:[{art:'k11:zaid',label:'دور زيد'},{art:'k11:mona',label:'دور منى'}],a:0,listen:true,
   hint:'زيد يقول: دوري أنا!',ok:'ارمِ النرد يا زيد!'},
  {t:'pair',ctx:'مَن يقفز عالياً؟',q:'ماذا سمعت؟',key:'s',label:'استمع وميّز',
   words:[{en:'I can',ar:'أستطيع',art:'k11:can'},{en:'I can\'t',ar:'لا أستطيع',art:'k11:cant'}],
   tip:'في آخر [[can\'t]] صوت [[t]].'},
  {t:'pick',ctx:'زيد فخور بنفسه.',q:Q,key:'p3',label:'استمع واختر',who:'k',en:'I can ride a bike.',
   opts:[{art:'k11:bike',label:'دراجة'},{art:'k11:kite',label:'طائرة ورقية'},{art:'k11:football',label:'كرة القدم'}],a:0,listen:true,
   hint:'[[bike]] = دراجة',ok:'زيد يركب الدراجة!'},
  {t:'pick',ctx:'زيد يمسك الطائرة الورقية.',q:'اسمع. هل يستطيع زيد؟',key:'p4',label:'استمع واختر',who:'k',en:"I can't fly a kite.",
   opts:[{art:'k11:cant',label:'لا يستطيع'},{art:'k11:can',label:'يستطيع'}],a:0,listen:true,
   hint:'[[I can\'t]] = لا أستطيع',ok:'لا بأس يا زيد، حاول مرة أخرى!'},
  {t:'match',ctx:'لعبة الألعاب!',q:QM,key:'m',label:'طابق',
   pairs:[['Kite','طائرة ورقية','k11:kite'],['Bike','دراجة','k11:bike'],['Puzzle','أحجية','k11:puzzle'],['Football','كرة القدم','k11:football']],ok:'أيّ لعبة تحبّ أكثر؟'},
  {t:'build',ctx:'منى تدعو زيداً.',key:'b',label:'رتّب الكلمات',who:'m',say:'هيّا نلعب كرة القدم!',art:'k11:football',
   words:["Let's",'play','football','kite','bike'],answer:"Let's play football",show:"Let's play football!",
   hint:"ابدأ بـ [[Let's]]",ok:'هيّا إلى الملعب!'},
  {t:'build',ctx:'زيد يركب دراجته.',key:'b2',label:'رتّب الكلمات',who:'k',say:'أستطيع أن أركب الدراجة.',art:'k11:bike',
   words:['I','can','ride','a','bike','kite','jump'],answer:'I can ride a bike',show:'I can ride a bike.',
   hint:'ابدأ بـ [[I can]]',ok:'أحسنت يا زيد!'},
  {t:'speak',ctx:'الآن جاء دورك!',q:QS,key:'k',label:'تكلّم',model:"It's my turn!",
   note:'قلها بحماس!',need:[['\\b(my|mai|mi)\\b','قل: [[my]]'],['\\b(turn|turns|tern|torn|ton|tarn|town)\\b','ثم قل: [[turn]]']]}
 ]},

k12:{id:'k12',n:13,section:'kids',lvl:'A2',title:'يومي',blurb:'أستيقظ، أنظّف أسناني، أذهب إلى المدرسة…',
 hero:{left:'k',right:'m',lm:'smile',rm:'wave',b1:'I get up at 7!',b2:'I get up at 6!',label:'زيد ومنى يتكلمان عن وقت الاستيقاظ'},
 skills:[['أن تتكلم عن يومك','I get up at seven.'],['أن تقول متى تفعل شيئاً','I go to school at eight.'],['أن تتكلم عن غيرك','Zaid gets up at seven.']],
 tease:'في المغامرة القادمة: ماذا فعل زيد أمس؟ مفاجأة كبيرة!',
 steps:[
  {t:'present',ctx:TAP,title:'يوم زيد',ex:[
   {art:'k12:getup',en:'Get up',ar:'يستيقظ',who:'m'},{art:'k12:teeth',en:'Brush teeth',ar:'ينظّف أسنانه',who:'m'},
   {art:'l8:breakfast',en:'Have breakfast',ar:'يتناول الفطور',who:'m'},{art:'l8:bed',en:'Go to bed',ar:'يذهب إلى النوم',who:'m'}]},
  {t:'pick',ctx:'المنبّه يرنّ في غرفة زيد.',q:'اسمع واختر الساعة.',key:'p',label:'استمع واختر',who:'k',en:'I get up at seven.',
   opts:[{art:'k12:clock7',label:'الساعة السابعة'},{art:'clock:9',label:'الساعة التاسعة'},{art:'clock:3',label:'الساعة الثالثة'}],a:0,listen:true,
   hint:'[[seven]] = سبعة',ok:'صباح الخير يا زيد!'},
  {t:'pick',ctx:'منى في الحمّام.',q:Q,key:'p2',label:'استمع واختر',who:'m',en:'I brush my teeth.',
   opts:[{art:'k12:teeth',label:'تنظيف الأسنان'},{art:'l8:shower',label:'الاستحمام'},{art:'l8:breakfast',label:'الفطور'}],a:0,listen:true,
   hint:'[[teeth]] = أسنان',ok:'أسنان نظيفة ولامعة!'},
  {t:'speak',ctx:'وأنت؟ قل مثل منى.',q:QS,key:'k2',label:'تكلّم',model:'I brush my teeth.',
   need:[['\\b(brush|brushed|brushes|bruch|brash|rush|crush)\\b','قل: [[I brush]]'],['\\b(teeth|teeths|tooth|teach|tees|thief|keith)\\b','ثم قل: [[my teeth]]']]},
  {t:'pick',ctx:'زيد يحمل حقيبته.',q:'اسمع واختر الساعة.',key:'p5',label:'استمع واختر',who:'k',en:'I go to school at eight.',
   opts:[{art:'k12:clock8',label:'الساعة الثامنة'},{art:'k12:clock7',label:'الساعة السابعة'},{art:'clock:9',label:'الساعة التاسعة'}],a:0,listen:true,
   hint:'[[eight]] = ثمانية',ok:'إلى المدرسة!'},
  {t:'pick',ctx:'منى تحكي عن زيد.',q:'اسمع واختر الساعة.',key:'p3',label:'استمع واختر',who:'m',en:'Zaid gets up at seven.',
   opts:[{art:'k12:clock7',label:'الساعة السابعة'},{art:'k12:clock8',label:'الساعة الثامنة'},{art:'clock:3',label:'الساعة الثالثة'}],a:0,listen:true,
   hint:'[[seven]] = سبعة',ok:'زيد نشيط!'},
  {t:'pick',ctx:'زيد يحكي عن منى.',q:Q,key:'p4',label:'استمع واختر',who:'k',en:'Mona goes to school by bus.',
   opts:[{art:'l7:bus',label:'حافلة'},{art:'car',label:'سيارة'},{art:'k11:bike',label:'دراجة'}],a:0,listen:true,
   hint:'[[bus]] = حافلة',ok:'بيب بيب!'},
  {t:'pair',ctx:'زيد في المساء.',q:QP,key:'s',label:'استمع وميّز',
   words:[{en:'wash',ar:'يغسل',art:'k12:wash'},{en:'watch',ar:'يشاهد',art:'k12:tv'}],
   tip:'[[wash]] آخرها «ش»، و[[watch]] آخرها «تش».'},
  {t:'match',ctx:'رتّب يوم زيد!',q:QM,key:'m',label:'طابق',
   pairs:[['Get up','يستيقظ','k12:getup'],['Brush teeth','ينظّف أسنانه','k12:teeth'],['Have breakfast','يتناول الفطور','l8:breakfast'],['Go to bed','يذهب إلى النوم','l8:bed']],ok:'هذا يوم كامل!'},
  {t:'build',ctx:'منى تحكي عن زيد.',key:'b',label:'رتّب الكلمات',who:'m',say:'زيد يستيقظ الساعة السابعة.',art:'k12:clock7',
   words:['Zaid','gets','up','at','seven','eight'],answer:'Zaid gets up at seven',show:'Zaid gets up at seven.',
   hint:'ابدأ بـ [[Zaid]]',ok:'زيد يستيقظ مبكراً!'},
  {t:'build',ctx:'زيد يحكي عن منى.',key:'b2',label:'رتّب الكلمات',who:'k',say:'منى تذهب إلى المدرسة بالحافلة.',art:'l7:bus',
   words:['Mona','goes','to','school','by','bus','teeth'],answer:'Mona goes to school by bus',show:'Mona goes to school by bus.',
   hint:'ابدأ بـ [[Mona]]',ok:'منى في الحافلة!'},
  {t:'speak',ctx:'منى تسألك: متى يستيقظ زيد؟',q:QS,key:'k',label:'تكلّم',model:'Zaid gets up at seven.',
   need:[['\\b(gets|get|git|got|gate|good)\\b','قل: [[gets up]]'],['\\b(seven|7|sevan|saven|heaven)\\b','ثم قل: [[at seven]]']]}
 ]},

k13:{id:'k13',n:14,section:'kids',lvl:'A2',title:'ماذا فعلنا أمس؟',blurb:'لعبنا وذهبنا ورأينا أسداً حقيقياً!',
 hero:{left:'k',right:'m',lm:'wave',rm:'smile',b1:'I saw a lion!',b2:'Wow! Was it big?',label:'زيد يحكي لمنى عن زيارة حديقة الحيوان'},
 skills:[['أن تحكي ما حدث أمس','I played football yesterday.'],['أن تحكي ما رأيت','I saw a lion!'],['أن تفهم قصة قصيرة عن الأمس','We went to the zoo.']],
 tease:'في المغامرة القادمة: مَن الأكبر؟ ومَن الأسرع؟',
 steps:[
  {t:'present',ctx:TAP,title:'رحلة الأمس',ex:[
   {art:'k11:football',en:'I played football yesterday.',ar:'لعبت كرة القدم أمس',who:'k'},{art:'k13:zoo',en:'We went to the zoo.',ar:'ذهبنا إلى حديقة الحيوان',who:'k'},
   {art:'k13:lion',en:'I saw a lion!',ar:'رأيت أسداً',who:'k'},{art:'k14:elephant',en:'I saw a big elephant!',ar:'رأيت فيلاً كبيراً',who:'k'}]},
  {t:'pick',ctx:'زيد يحكي عن يوم أمس.',q:Q,key:'p5',label:'استمع واختر',who:'k',en:'I played football yesterday.',
   opts:[{art:'k11:football',label:'كرة القدم'},{art:'k11:kite',label:'طائرة ورقية'},{art:'k11:bike',label:'دراجة'}],a:0,listen:true,
   hint:'[[football]] = كرة القدم',ok:'زيد يحب كرة القدم!'},
  {t:'pick',ctx:'ثم ذهب زيد مع صفّه.',q:Q,key:'p',label:'استمع واختر',who:'k',en:'We went to the zoo.',
   opts:[{art:'k13:zoo',label:'حديقة الحيوان'},{art:'k7:garden',label:'حديقة البيت'},{art:'l7:station',label:'المحطة'}],a:0,listen:true,
   hint:'[[zoo]] = حديقة الحيوان',ok:'رحلة ممتعة!'},
  {t:'pick',ctx:'ماذا رأى زيد هناك؟',q:Q,key:'p2',label:'استمع واختر',who:'k',en:'I saw a lion!',
   opts:[{art:'k13:lion',label:'أسد'},{art:'cat',label:'قطة'},{art:'dog',label:'كلب'},{art:'k14:elephant',label:'فيل'}],a:0,listen:true,
   hint:'[[lion]] = أسد',ok:'الأسد يزأر: رووور!'},
  {t:'speak',ctx:'ازأر مثل الأسد، ثم قل.',q:QS,key:'k2',label:'تكلّم',model:'I saw a lion!',
   need:[['\\b(saw|so|sore|sow|soul|sa|sought)\\b','قل: [[I saw]]'],['\\b(lion|lions|line|lying|lyon|iron|lian)\\b','ثم قل: [[a lion]]']]},
  {t:'pick',ctx:'ورأى زيد حيواناً آخر.',q:Q,key:'p3',label:'استمع واختر',who:'k',en:'I saw a big elephant!',
   opts:[{art:'k14:elephant',label:'فيل'},{art:'k13:lion',label:'أسد'},{art:'k14:mouse',label:'فأر'}],a:0,listen:true,
   hint:'[[elephant]] = فيل',ok:'افتح ذراعيك: فيل كبير!'},
  {t:'pick',ctx:'منى تسأل: ماذا أكلت هناك؟',q:Q,key:'p4',label:'استمع واختر',who:'k',en:'I ate a sandwich.',
   opts:[{art:'sandwich',label:'شطيرة'},{art:'cake',label:'كعكة'},{art:'banana',label:'موزة'}],a:0,listen:true,
   hint:'[[sandwich]] = شطيرة',ok:'شطيرة لذيذة!'},
  {t:'pair',ctx:'الصحن ممتلئ أم فارغ؟',q:QP,key:'s',label:'استمع وميّز',
   words:[{en:'eat',ar:'يأكل',art:'k13:eat'},{en:'ate',ar:'أكلَ',art:'k13:ate'}],
   tip:'[[ate]] تُنطق مثل الرقم [[eight]].'},
  {t:'match',ctx:'لعبة الرحلة!',q:QM,key:'m',label:'طابق',
   pairs:[['Zoo','حديقة الحيوان','k13:zoo'],['Lion','أسد','k13:lion'],['Elephant','فيل','k14:elephant'],['Football','كرة القدم','k11:football']],ok:'يا لها من رحلة!'},
  {t:'build',ctx:'زيد يحكي القصة من أولها.',key:'b',label:'رتّب الكلمات',who:'k',say:'ذهبنا إلى حديقة الحيوان أمس.',art:'k13:zoo',
   words:['We','went','to','the','zoo','yesterday','lion'],answer:'We went to the zoo yesterday',show:'We went to the zoo yesterday.',
   hint:'ابدأ بـ [[We went]]',ok:'قصة جميلة!'},
  {t:'build',ctx:'زيد يفتح ذراعيه.',key:'b2',label:'رتّب الكلمات',who:'k',say:'رأيت فيلاً كبيراً!',art:'k14:elephant',
   words:['I','saw','a','big','elephant','football'],answer:'I saw a big elephant',show:'I saw a big elephant!',
   hint:'ابدأ بـ [[I saw]]',ok:'فيل كبير جداً!'},
  {t:'speak',ctx:'منى تسألك: ماذا فعلت أمس؟',q:QS,key:'k',label:'تكلّم',model:'I played football yesterday.',
   need:[['\\b(played|play|playd|plays|blade|plate)\\b','قل: [[I played]]'],['\\b(football|footbal|futball|futbol|foot)\\b','ثم قل: [[football]]']]}
 ]},

k14:{id:'k14',n:15,section:'kids',lvl:'A2',title:'مَن الأكبر؟',blurb:'الفيل أكبر من الفأر، والأرنب أسرع من السلحفاة!',
 hero:{left:'k',right:'m',lm:'smile',rm:'wave',b1:"I'm taller!",b2:"No, I'm taller!",label:'زيد ومنى يقارنان طولهما ويضحكان'},
 skills:[['أن تقارن بين شيئين','The elephant is bigger than the mouse.'],['أن تعرف الأكبر','the biggest'],['أن تسمّي حيوانات جديدة','Elephant, mouse, rabbit, turtle']],
 tease:'في المغامرة القادمة نذهب إلى السوق… بكم هذا؟',
 steps:[
  {t:'present',ctx:TAP,title:'حيوانات جديدة',ex:[
   {art:'k14:elephant',en:'Elephant',ar:'فيل',who:'k'},{art:'k14:mouse',en:'Mouse',ar:'فأر',who:'m'},
   {art:'k14:rabbit',en:'Rabbit',ar:'أرنب',who:'m'},{art:'k14:turtle',en:'Turtle',ar:'سلحفاة',who:'m'}]},
  {t:'pick',ctx:'زيد ومنى في حديقة الحيوان.',q:Q,key:'p',label:'استمع واختر',who:'k',en:'Elephant',
   opts:[{art:'k14:elephant',label:'فيل'},{art:'k14:mouse',label:'فأر'},{art:'k13:lion',label:'أسد'}],a:0,listen:true,
   hint:'[[Elephant]] = فيل',ok:'للفيل خرطوم طويل!'},
  {t:'pick',ctx:'منى ترى حيواناً آخر.',q:Q,key:'p2',label:'استمع واختر',who:'m',en:'Turtle',
   opts:[{art:'k14:turtle',label:'سلحفاة'},{art:'k14:rabbit',label:'أرنب'},{art:'k14:mouse',label:'فأر'},{art:'fish',label:'سمكة'}],a:0,listen:true,
   hint:'[[Turtle]] = سلحفاة',ok:'امشِ ببطء مثل السلحفاة!'},
  {t:'speak',ctx:'مَن له خرطوم طويل؟',q:QS,key:'k2',label:'تكلّم',model:'Elephant',
   need:[['\\b(elephant|elephants|elefant|alephant|elephan|element)\\b','قل: [[elephant]]']]},
  {t:'pick',ctx:'منى تنظر إلى حيوانين.',q:'اسمع. مَن الأكبر؟',key:'p6',label:'استمع واختر',who:'m',en:'The elephant is bigger than the mouse.',
   opts:[{art:'k14:elephant',label:'الفيل'},{art:'k13:lion',label:'الأسد'},{art:'k14:mouse',label:'الفأر'}],a:0,listen:true,
   hint:'[[bigger]] = أكبر',ok:'الفيل كبير جداً!'},
  {t:'pick',ctx:'سباق بين الحيوانات!',q:'اسمع. مَن الأسرع؟',key:'p3',label:'استمع واختر',who:'k',en:'The rabbit is faster.',
   opts:[{art:'k14:rabbit',label:'الأرنب'},{art:'k14:turtle',label:'السلحفاة'},{art:'k14:mouse',label:'الفأر'}],a:0,listen:true,
   hint:'[[faster]] = أسرع',ok:'اقفز مثل الأرنب!'},
  {t:'pick',ctx:'منى تصف حيواناً.',q:Q,key:'p4',label:'استمع واختر',who:'m',en:'Small',
   opts:[{art:'k14:mouse',label:'الفأر'},{art:'k14:elephant',label:'الفيل'},{art:'k13:lion',label:'الأسد'}],a:0,listen:true,
   hint:'[[Small]] = صغير',ok:'الفأر صغير جداً!'},
  {t:'pick',ctx:'زيد يسأل سؤالاً.',q:'اسمع السؤال واختر.',key:'p5',label:'استمع واختر',who:'k',en:'Which animal is the biggest?',
   opts:[{art:'k14:elephant',label:'الفيل'},{art:'k14:rabbit',label:'الأرنب'},{art:'k14:turtle',label:'السلحفاة'},{art:'k14:mouse',label:'الفأر'}],a:0,listen:true,
   hint:'[[the biggest]] = الأكبر',ok:'الفيل هو الأكبر!'},
  {t:'pair',ctx:'الفأر يأكل الجبن.',q:QP,key:'s',label:'استمع وميّز',
   words:[{en:'mouse',ar:'فأر',art:'k14:mouse'},{en:'mouth',ar:'فم',art:'k14:mouth'}],
   tip:'في [[mouth]] أخرج طرف لسانك قليلاً.'},
  {t:'match',ctx:'لعبة الحيوانات!',q:QM,key:'m',label:'طابق',
   pairs:[['Elephant','فيل','k14:elephant'],['Mouse','فأر','k14:mouse'],['Rabbit','أرنب','k14:rabbit'],['Turtle','سلحفاة','k14:turtle']],ok:'أربعة حيوانات جديدة!'},
  {t:'build',ctx:'زيد يحكي عن السباق.',key:'b',label:'رتّب الكلمات',who:'k',say:'الأرنب أسرع من السلحفاة.',art:'k14:rabbit',
   words:['The','rabbit','is','faster','than','the','turtle','slow'],answer:'The rabbit is faster than the turtle',show:'The rabbit is faster than the turtle.',
   hint:'ابدأ بـ [[The rabbit]]',ok:'فاز الأرنب!'},
  {t:'speak',ctx:'منى تسألك: الفيل أم الفأر؟',q:QS,key:'k',label:'تكلّم',model:'The elephant is bigger!',
   need:[['\\b(elephant|elephants|elefant|alephant|elephan)\\b','قل: [[The elephant]]'],['\\b(bigger|biger|bigga|beginner|digger)\\b','ثم قل: [[is bigger]]']]}
 ]},

k15:{id:'k15',n:16,section:'kids',lvl:'A2',title:'في السوق',blurb:'بكم هذا؟ أرقام كبيرة في متجر الألعاب!',
 hero:{left:'k',right:'m',lm:'',rm:'smile',b1:'How much is it?',b2:"It's twenty.",label:'زيد يسأل عن السعر ومنى البائعة تجيب'},
 skills:[['أن تعرف أرقاماً كبيرة','twenty, thirty, forty, fifty'],['أن تسأل عن السعر','How much is it?'],['أن تفهم السعر','It\'s fifty.']],
 tease:'في المغامرة الأخيرة: زيد ومنى يستعدّان لرحلة! إلى أين؟',
 steps:[
  {t:'present',ctx:TAP,title:'أرقام كبيرة',ex:[
   {art:'k15:n20',en:'Twenty',ar:'عشرون',who:'k'},{art:'k15:n30',en:'Thirty',ar:'ثلاثون',who:'m'},{art:'k15:n40',en:'Forty',ar:'أربعون',who:'m'},
   {art:'k15:n50',en:"It's fifty.",ar:'خمسون',who:'m'},{art:'k15:n100',en:'One hundred',ar:'مئة',who:'m'}]},
  {t:'pick',ctx:'زيد يعدّ نقوده.',q:'اسمع واختر الرقم.',key:'p',label:'استمع واختر',who:'k',en:'Twenty',
   opts:[{label:'20'},{label:'12'},{label:'2'}],a:0,listen:true,
   hint:'[[twenty]] = 20',ok:'عشرون!'},
  {t:'pick',ctx:'منى تعدّ النقود في الصندوق.',q:'اسمع واختر الرقم.',key:'p2',label:'استمع واختر',who:'m',en:'Thirty',
   opts:[{label:'30'},{label:'3'},{label:'20'},{label:'40'}],a:0,listen:true,
   hint:'[[thirty]] = 30',ok:'ثلاثون!'},
  {t:'speak',ctx:'كم مع زيد؟',q:QS,key:'k2',label:'تكلّم',model:'Twenty',
   need:[['\\b(twenty|twenties|tweny|twenny|plenty|20)\\b','قل: [[twenty]]']]},
  {t:'pick',ctx:'زيد في متجر الألعاب.',q:'اسمع. عن أيّ لعبة يسأل؟',key:'p5',label:'استمع واختر',who:'k',en:'How much is the robot?',
   opts:[{art:'k15:robot',label:'روبوت'},{art:'bear',label:'دبّ'},{art:'ball_blue',label:'كرة'}],a:0,listen:true,
   hint:'[[robot]] = روبوت',ok:'روبوت رائع!'},
  {t:'pick',ctx:'منى البائعة تجيب.',q:'اسمع واختر السعر.',key:'p3',label:'استمع واختر',who:'m',en:"It's fifty.",
   opts:[{label:'50'},{label:'5'},{label:'20'},{label:'60'}],a:0,listen:true,
   hint:'[[fifty]] = 50',ok:'خمسون!'},
  {t:'pick',ctx:'زيد يرى لعبة أخرى.',q:'اسمع. عن أيّ لعبة يسأل؟',key:'p4',label:'استمع واختر',who:'k',en:'How much is the kite?',
   opts:[{art:'k11:kite',label:'طائرة ورقية'},{art:'k15:robot',label:'روبوت'},{art:'bear',label:'دبّ'}],a:0,listen:true,
   hint:'[[kite]] = طائرة ورقية',ok:'طائرة ورقية جميلة!'},
  {t:'pair',ctx:'فاكهة أم لعبة؟',q:QP,key:'s',label:'استمع وميّز',
   words:[{en:'pear',ar:'كمّثرى',art:'pear'},{en:'bear',ar:'دبّ',art:'bear'}],
   tip:'ضع يدك أمام فمك: مع [[p]] تخرج نفخة هواء.'},
  {t:'match',ctx:'لعبة الأرقام الكبيرة!',q:QM,key:'m',label:'طابق',
   pairs:[['Twenty','20','k15:n20'],['Forty','40','k15:n40'],['Sixty','60','k15:n60'],['One hundred','100','k15:n100']],ok:'تعرف الآن أرقاماً كبيرة!'},
  {t:'build',ctx:'زيد يسأل عن السعر.',key:'b',label:'رتّب الكلمات',who:'k',say:'بكم الطائرة الورقية؟',art:'k11:kite',
   words:['How','much','is','the','kite','robot'],answer:'How much is the kite',show:'How much is the kite?',
   hint:'ابدأ بـ [[How much]]',ok:'سؤال ممتاز!'},
  {t:'build',ctx:'منى البائعة تجيب.',key:'b2',label:'رتّب الكلمات',who:'m',say:'الروبوت بسبعين.',art:'k15:robot',
   words:['The','robot','is','seventy','seventeen','kite'],answer:'The robot is seventy',show:'The robot is seventy.',
   hint:'[[seventy]] = 70',ok:'سبعون!'},
  {t:'speak',ctx:'أنت في المتجر وتريد كرة.',q:QS,key:'k',label:'تكلّم',model:'How much is it?',
   need:[['\\b(how|hao|haw|who)\\b','ابدأ بـ [[How]]'],['\\b(much|mach|mutch|match|mush)\\b','ثم قل: [[much]]']]}
 ]},

k16:{id:'k16',n:17,section:'kids',lvl:'A2',title:'رحلة!',blurb:'زيد ومنى سيسافران… ماذا سيفعلان هناك؟',
 hero:{left:'k',right:'m',lm:'wave',rm:'smile',b1:'Ready, Mona?',b2:"Yes! Let's go!",label:'زيد ومنى يستعدّان للرحلة بفرح'},
 skills:[['أن تتكلم عن خططك','We\'re going to take a plane.'],['أن تسمّي أشياء السفر','a suitcase, a camera, a plane'],['أن تقول ما ستفعله','I\'m going to swim!']],
 tease:'أحسنت يا بطل! أنهيت كل مغامرات زيد ومنى. زيد ومنى فخوران بك!',
 steps:[
  {t:'present',ctx:TAP,title:'أغراض الرحلة',ex:[
   {art:'k16:suitcase',en:'Suitcase',ar:'حقيبة سفر',who:'k'},{art:'k16:plane',en:'Plane',ar:'طائرة',who:'m'},
   {art:'k16:beach',en:'Beach',ar:'شاطئ',who:'m'},{art:'k16:camera',en:'Camera',ar:'كاميرا',who:'m'}]},
  {t:'pick',ctx:'زيد يستعدّ للرحلة.',q:Q,key:'p',label:'استمع واختر',who:'k',en:'Suitcase',
   opts:[{art:'k16:suitcase',label:'حقيبة سفر'},{art:'bag',label:'حقيبة يد'},{art:'k16:camera',label:'كاميرا'}],a:0,listen:true,
   hint:'[[Suitcase]] = حقيبة سفر',ok:'الحقيبة جاهزة!'},
  {t:'pick',ctx:'منى تنظر إلى السماء.',q:Q,key:'p2',label:'استمع واختر',who:'m',en:'Plane',
   opts:[{art:'k16:plane',label:'طائرة'},{art:'l7:bus',label:'حافلة'},{art:'car',label:'سيارة'},{art:'k11:kite',label:'طائرة ورقية'}],a:0,listen:true,
   hint:'[[Plane]] = طائرة',ok:'افتح ذراعيك وطِر!'},
  {t:'speak',ctx:'ماذا يطير في السماء؟',q:QS,key:'k2',label:'تكلّم',model:'Plane',
   need:[['\\b(plane|planes|plain|plan|play|blame|plate|plaine)\\b','قل: [[plane]]']]},
  {t:'pick',ctx:'زيد يخبر منى بالمفاجأة.',q:'اسمع. إلى أين الرحلة؟',key:'p3',label:'استمع واختر',who:'k',en:"We're going to the beach!",
   opts:[{art:'k16:beach',label:'الشاطئ'},{art:'k13:zoo',label:'حديقة الحيوان'},{art:'k7:garden',label:'الحديقة'}],a:0,listen:true,
   hint:'[[beach]] = شاطئ',ok:'إلى البحر!'},
  {t:'pick',ctx:'ماذا ستفعل منى هناك؟',q:Q,key:'p6',label:'استمع واختر',who:'m',en:"I'm going to swim in the sea!",
   opts:[{art:'k8:swim',label:'تسبح'},{art:'k8:run',label:'تركض'},{art:'k8:sing',label:'تغنّي'}],a:0,listen:true,
   hint:'[[swim]] = يسبح',ok:'حرّك يديك كأنك تسبح!'},
  {t:'pick',ctx:'كيف سيسافران؟',q:Q,key:'p4',label:'استمع واختر',who:'m',en:"We're going to take a plane!",
   opts:[{art:'k16:plane',label:'طائرة'},{art:'l7:bus',label:'حافلة'},{art:'car',label:'سيارة'}],a:0,listen:true,
   hint:'[[plane]] = طائرة',ok:'رحلة سعيدة!'},
  {t:'pick',ctx:'وماذا سيفعل زيد هناك؟',q:Q,key:'p5',label:'استمع واختر',who:'k',en:"I'm going to take photos.",
   opts:[{art:'k16:camera',label:'كاميرا'},{art:'k16:suitcase',label:'حقيبة سفر'},{art:'k11:kite',label:'طائرة ورقية'}],a:0,listen:true,
   hint:'[[photos]] = صور',ok:'ابتسم للصورة!'},
  {t:'pair',ctx:'مكان أم فاكهة؟',q:QP,key:'s',label:'استمع وميّز',
   words:[{en:'beach',ar:'شاطئ',art:'k16:beach'},{en:'peach',ar:'خوخة',art:'k16:peach'}],
   tip:'تذكّر النفخة: مع [[p]] يخرج هواء.'},
  {t:'match',ctx:'جهّز أغراض الرحلة!',q:QM,key:'m',label:'طابق',
   pairs:[['Suitcase','حقيبة سفر','k16:suitcase'],['Plane','طائرة','k16:plane'],['Beach','شاطئ','k16:beach'],['Camera','كاميرا','k16:camera']],ok:'كل شيء جاهز للرحلة!'},
  {t:'build',ctx:'منى تشرح كيف سيسافران.',key:'b',label:'رتّب الكلمات',who:'m',say:'سنركب الطائرة!',art:'k16:plane',
   words:["We're",'going','to','take','a','plane','bus','beach'],answer:"We're going to take a plane",show:"We're going to take a plane!",
   hint:"ابدأ بـ [[We're going]]",ok:'هيّا نطير!'},
  {t:'speak',ctx:'وأنت؟ ماذا ستفعل في البحر؟',q:QS,key:'k',label:'تكلّم',model:"I'm going to swim!",
   need:[['\\b(going|goin|gonna|go)\\b','قل: [[I\'m going to]]'],['\\b(swim|swims|swimming|swam|sweam|slim)\\b','ثم قل: [[swim]]']]}
 ]},

// k17 sits at the end of level 1 (n 9): numbers six to twelve, with words from k1–k2, before the clock adventure k12
k17:{id:'k17',n:9,section:'kids',lvl:'A1',title:'الأرقام من 6 إلى 12',blurb:'عُدّ مع زيد ومنى حتى اثني عشر!',
 hero:{left:'k',right:'m',lm:'smile',rm:'wave',b1:'Six, seven!',b2:'Eight, nine, ten!',label:'زيد ومنى يعدّان معاً'},
 skills:[['أن تعدّ من 6 إلى 12','Six, seven, eight… twelve'],['أن تعرف الرقم حين تسمعه','Eleven'],['أن تعدّ الأشياء','Seven red apples']],
 tease:'في المغامرة القادمة: الفطور والغداء والعشاء… ماذا تحب أن تأكل؟',
 steps:[
  {t:'present',ctx:TAP,title:'أرقام جديدة',ex:[
   {art:'k17:n6',en:'Six',ar:'ستة',who:'k'},{art:'k17:n7',en:'Seven',ar:'سبعة',who:'m'},{art:'k17:n8',en:'Eight',ar:'ثمانية',who:'k'},
   {art:'k17:n9',en:'Nine',ar:'تسعة',who:'m'},{art:'k17:n10',en:'Ten',ar:'عشرة',who:'k'}]},
  {t:'pick',ctx:'زيد يعدّ النقاط.',q:Q,key:'p',label:'استمع واختر',who:'k',en:'Six',
   opts:[{art:'k17:n6',label:'ستة'},{art:'k17:n7',label:'سبعة'},{art:'k17:n9',label:'تسعة'}],a:0,listen:true,
   hint:'[[Six]] = ستة',ok:'عُدّ النقاط بإصبعك!'},
  {t:'pick',ctx:'الآن دور منى.',q:Q,key:'p2',label:'استمع واختر',who:'m',en:'Seven',
   opts:[{art:'k17:n7',label:'سبعة'},{art:'k17:n6',label:'ستة'},{art:'k17:n8',label:'ثمانية'},{art:'k17:n10',label:'عشرة'}],a:0,listen:true,
   hint:'[[Seven]] = سبعة',ok:'في الأسبوع سبعة أيام!'},
  {t:'speak',ctx:'عُدّ وصفّق مع كل رقم.',q:QS,key:'k2',label:'تكلّم',model:'Six, seven, eight!',
   need:[['\\b(six|sex|sick|sics|sticks|6)\\b|^678$','ابدأ بـ [[six]]'],['\\b(seven|sevan|saven|heaven|7)\\b|^678$','ثم [[seven]]'],['\\b(eight|ate|ait|eat|8)\\b|^678$','ثم [[eight]]']]},
  {t:'pick',ctx:'زيد يختار رقماً.',q:Q,key:'p3',label:'استمع واختر',who:'k',en:'Nine',
   opts:[{art:'k17:n9',label:'تسعة'},{art:'k17:n6',label:'ستة'},{art:'k17:n10',label:'عشرة'}],a:0,listen:true,
   hint:'[[Nine]] = تسعة',ok:'تسع نقاط!'},
  {t:'present',ctx:TAP,title:'حتى اثني عشر',ex:[
   {art:'k17:n10',en:'Ten',ar:'عشرة',who:'k'},{art:'k17:n11',en:'Eleven',ar:'أحد عشر',who:'m'},{art:'k17:n12',en:'Twelve',ar:'اثنا عشر',who:'k'}]},
  {t:'pick',ctx:'منى تختار رقماً كبيراً.',q:Q,key:'p4',label:'استمع واختر',who:'m',en:'Eleven',
   opts:[{art:'k17:n11',label:'أحد عشر'},{art:'k17:n12',label:'اثنا عشر'},{art:'k17:n7',label:'سبعة'}],a:0,listen:true,
   hint:'[[Eleven]] = أحد عشر',ok:'في فريق الكرة أحد عشر لاعباً!'},
  {t:'pick',ctx:'زيد يختار أكبر رقم.',q:Q,key:'p5',label:'استمع واختر',who:'k',en:'Twelve',
   opts:[{art:'k17:n12',label:'اثنا عشر'},{art:'k17:n11',label:'أحد عشر'},{art:'k17:n10',label:'عشرة'},{art:'k17:n8',label:'ثمانية'}],a:0,listen:true,
   hint:'[[Twelve]] = اثنا عشر',ok:'في السنة اثنا عشر شهراً!'},
  {t:'pair',ctx:'رقمان متشابهان!',q:QP,key:'s',label:'استمع وميّز',
   words:[{en:'seven',ar:'سبعة',art:'k17:n7'},{en:'eleven',ar:'أحد عشر',art:'k17:n11'}],
   tip:'[[eleven]] أطول: إ-لِ-فِن.'},
  {t:'match',ctx:'لعبة الأرقام!',q:QM,key:'m',label:'طابق',
   pairs:[['Eight','ثمانية','k17:n8'],['Nine','تسعة','k17:n9'],['Ten','عشرة','k17:n10'],['Twelve','اثنا عشر','k17:n12']],ok:'أحسنت العدّ!'},
  {t:'build',ctx:'منى تعدّ تفاحها.',key:'b',label:'رتّب الكلمات',who:'m',say:'سبع تفاحات حمراء',art:'k17:apples7',
   words:['seven','red','apples','six'],answer:'seven red apples',show:'Seven red apples.',
   hint:'العدد أولاً: [[seven]]',ok:'سبع تفاحات!'},
  {t:'speak',ctx:'عُدّ مع زيد ومنى.',q:QS,key:'k',label:'تكلّم',model:'Ten, eleven, twelve!',
   need:[['\\b(ten|tan|then|tin|10)\\b|^101112$','ابدأ بـ [[ten]]'],['\\b(eleven|elevan|leaven|11)\\b|^101112$','ثم [[eleven]]'],['\\b(twelve|twelfth|twelv|12)\\b|^101112$','ثم [[twelve]]']]}
 ]}
});
})();
