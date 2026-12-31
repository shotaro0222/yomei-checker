/* カキウゴク 無限生成エンジン
   線画そのものを体にし、色・模様・パーツ・名前・動きを
   形状特徴 × 乱数シードでプロシージャル生成する。外部API不使用・端末内処理。
   同じ線でもシードが違えば毎回別の命になる。シード表示で再現可能。 */
(function(){
"use strict";
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function hexToHsl(hex){
  var n=parseInt(hex.slice(1),16),r=(n>>16&255)/255,g=(n>>8&255)/255,b=(n&255)/255;
  var mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,h=0,s=0,d=mx-mn;
  if(d){s=l>.5?d/(2-mx-mn):d/(mx+mn);
    if(mx===r)h=((g-b)/d+(g<b?6:0));else if(mx===g)h=(b-r)/d+2;else h=(r-g)/d+4;h*=60;}
  return[h,s*100,l*100];
}
function hsl(h,s,l){return 'hsl('+(((h%360)+360)%360).toFixed(0)+','+Math.max(0,Math.min(100,s)).toFixed(0)+'%,'+Math.max(0,Math.min(100,l)).toFixed(0)+'%)';}

var SYL=['ポ','ル','タ','ミ','ク','ラ','ノ','セ','リ','ユ','カ','モ','チ','ワ','ソ','ヒ','ヌ','ケ','ロ','ア','イ','ウ','エ','オ','サ','シ','ス','テ','ト','ナ','ニ','ネ','ハ','フ','ヘ','マ','ム','メ','ヤ','ヨ','レ','ロン','ピ','プ','ペ','ボ','ド','ゴ','ズ','バ','ビ','ブ','ガ','ギ','グ','ザ','ジ','ダ','ヂ','ヅ','パ','パイ','モコ','フワ','キラ','ポヨ','グル','バタ','ピコ','モチ','ユラ','コロ','サラ','トル','ミル','ノル','ハル','ユキ','ソラ','ウミ','ホシ','ツキ','カゼ','アメ','ユメ','モリ'];
var TITLES=['疾走する','漂う','跳ねる','回る','泳ぐ','舞う','うたう','光る','眠らない','笑う','駆ける','揺れる','瞬く','転がる','浮かぶ','踊る','叫ぶ','囁く','跳ぶ','流れる'];
var SUFFIX=['','・2世','・3世','・7世','・Jr.','・改','・零式','・最終形態','・未完成','・初号機','・極','・mini','・MAX','・Z','・Ω'];
var MOVE_WORD={run:'疾走種',fly:'飛行種',swim:'遊泳種',hop:'跳躍種',spin:'回転種',drift:'漂流種',bounce:'反発種',wave:'波動種'};
var SHAPE_WORD=function(f){
  if(f.aspect>1.7)return'横長';if(f.aspect>1.25)return'やや横長';
  if(f.aspect<.62)return'縦長';if(f.aspect<.85)return'やや縦長';
  return f.roundness>.5?'丸型':'四角型';
};
var PART_WORD={wheel:'車輪型',leg:'脚型',fin:'ひれ型',wing:'翼型',propeller:'回転翼型',tail:'尾型',antenna:'触角型',horn:'角型',ear:'耳型',arm:'腕型',spike:'棘型',leaf:'葉型'};

function analyzeFeatures(strokes){
  var pts=[];strokes.forEach(function(s){pts=pts.concat(s.pts);});
  var xs=pts.map(function(p){return p.x}),ys=pts.map(function(p){return p.y});
  var minX=Math.min.apply(null,xs),maxX=Math.max.apply(null,xs),minY=Math.min.apply(null,ys),maxY=Math.max.apply(null,ys);
  var w=Math.max(.01,maxX-minX),h=Math.max(.01,maxY-minY);
  var length=0,closed=0;
  strokes.forEach(function(s){
    var L=0;for(var i=1;i<s.pts.length;i++)L+=Math.hypot(s.pts[i].x-s.pts[i-1].x,s.pts[i].y-s.pts[i-1].y);
    length+=L;var a=s.pts[0],b=s.pts[s.pts.length-1];
    if(L>.08&&Math.hypot(a.x-b.x,a.y-b.y)<.09)closed++;
  });
  var top=0,bottom=0;
  pts.forEach(function(p){if(p.y<minY+h*.3)top++;if(p.y>maxY-h*.12)bottom++;});
  return{aspect:w/h,w:w,h:h,minX:minX,minY:minY,maxX:maxX,maxY:maxY,length:length,
    nStrokes:strokes.length,closedRatio:strokes.length?closed/strokes.length:0,
    topRatio:top/pts.length,bottomRatio:bottom/pts.length,
    roundness:Math.min(1,(w*h)/Math.max(.01,length*length/12))};
}

function generate(strokes,features,baseColor,seed){
  var f=features||analyzeFeatures(strokes);
  if(f.minX==null||f.minY==null){var af=analyzeFeatures(strokes);f.minX=af.minX;f.minY=af.minY;f.maxX=af.maxX;f.maxY=af.maxY;}
  if(seed==null)seed=(Math.random()*0xFFFFFF)|0;
  var rnd=mulberry32(seed);
  function pick(arr){return arr[Math.floor(rnd()*arr.length)];}
  function range(a,b){return a+rnd()*(b-a);}
  function chance(p){return rnd()<p;}

  /* --- 色：基準色から色相を回して無限配色 --- */
  var base=hexToHsl(baseColor||'#e4572e');
  var hueShift=pick([0,0,30,-30,60,-60,120,180,range(-180,180)]);
  var h0=base[0]+hueShift;
  var scheme=pick(['analogous','complementary','triad','pastel','vivid','sunset','ocean','candy']);
  var palettes={
    analogous:[h0,h0+35,h0-35],complementary:[h0,h0+180,h0+20],triad:[h0,h0+120,h0+240],
    pastel:[h0,h0+60,h0+150],vivid:[h0,h0+90,h0+200],sunset:[18,42,340],ocean:[195,165,220],candy:[330,275,190]
  };
  var hues=palettes[scheme];
  var sat=scheme==='pastel'?range(55,75):range(68,92);
  var cMain=hsl(hues[0],sat,range(48,62)),cSub=hsl(hues[1],sat,range(50,66)),cAcc=hsl(hues[2],Math.min(95,sat+8),range(55,70));
  var cDark='#173f5f',cLight=hsl(hues[0],60,90);

  /* --- 体：線画を 300x190 に正規化 --- */
  var pad=34,W=300,H=190;
  var sc=Math.min((W-pad*2)/f.w,(H-pad*2)/f.h);
  var ox=(W-f.w*sc)/2,oy=(H-f.h*sc)/2;
  function X(p){return(ox+(p.x-f.minX)*sc).toFixed(1);}
  function Y(p){return(oy+(p.y-f.minY)*sc).toFixed(1);}
  var bodyW=f.w*sc,bodyH=f.h*sc,bx=ox,by=oy,bx2=ox+bodyW,by2=oy+bodyH,cx=W/2,cy=H/2;
  var paths=strokes.map(function(s){
    return 'M'+s.pts.map(function(p){return X(p)+' '+Y(p);}).join(' L');
  });

  /* --- パーツ選定：形状特徴で重み付け＋乱数 --- */
  var weights={
    wheel:(f.bottomRatio>.2?5:1)+(f.aspect>1.2?4:0),
    leg:(f.aspect<1.4?3:1)+(f.bottomRatio<=.2?2:0),
    fin:(f.closedRatio>=.4?3:0)+(f.aspect>1.1?2:0)+1,
    wing:(f.topRatio>.35?4:1)+(f.aspect>1?2:0),
    propeller:2, tail:3, antenna:2, horn:2, ear:2, arm:2, spike:1.5, leaf:(f.nStrokes>=4?3:1)
  };
  var partKeys=Object.keys(weights);
  var loco=pickWeighted(['wheel','leg','fin','wing','propeller'],weights,rnd);
  var extras=partKeys.filter(function(k){return k!==loco;});
  var nExtra=1+Math.floor(rnd()*3),parts=[loco];
  for(var i=0;i<nExtra&&extras.length;i++){
    var k=pickWeighted(extras,weights,rnd);parts.push(k);extras.splice(extras.indexOf(k),1);
  }
  function pickWeighted(keys,w,r){
    var total=0;keys.forEach(function(k){total+=w[k]||1;});
    var v=r()*total;
    for(var j=0;j<keys.length;j++){v-=w[keys[j]]||1;if(v<=0)return keys[j];}
    return keys[keys.length-1];
  }

  /* --- 動き：形状×乱数で合成 --- */
  var movePool=f.aspect>1.4?['run','swim','fly','wave']:f.aspect<.7?['hop','spin','drift','bounce']:['hop','drift','wave','spin','bounce','fly'];
  var move=pick(movePool);
  var motion={
    type:move,word:MOVE_WORD[move],
    ax:range(.10,.30),ay:range(.03,.16),wx:range(.5,1.6),wy:range(.7,2.2),
    phx:range(0,6.28),phy:range(0,6.28),rot:range(2,14)*(chance(.5)?1:-1),
    squash:range(.03,.13),speed:range(.7,1.8),spin:move==='spin'?range(.6,1.6)*(chance(.5)?1:-1):0
  };

  /* --- 名前・称号・種別 --- */
  var name=pick(SYL)+pick(SYL)+(chance(.45)?pick(SYL):'')+(chance(.3)?pick(SUFFIX):'');
  var title=pick(TITLES);
  var species=SHAPE_WORD(f)+'・'+PART_WORD[loco]+'の'+MOVE_WORD[move];

  /* --- 模様 --- */
  var pattern=pick(['dots','stripes','stars','spots','rings','none','dots','stripes']);
  var patId='klpat'+seed.toString(36),gradId='klgrad'+seed.toString(36);
  var patDef='';
  if(pattern==='dots')patDef='<pattern id="'+patId+'" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="7" cy="7" r="'+range(3,6).toFixed(1)+'" fill="'+cAcc+'" opacity=".55"/><circle cx="20" cy="20" r="'+range(2,4).toFixed(1)+'" fill="#ffffff" opacity=".5"/></pattern>';
  else if(pattern==='stripes')patDef='<pattern id="'+patId+'" width="24" height="24" patternUnits="userSpaceOnUse" patternTransform="rotate('+range(-40,40).toFixed(0)+')"><rect width="11" height="24" fill="'+cAcc+'" opacity=".45"/></pattern>';
  else if(pattern==='stars')patDef='<pattern id="'+patId+'" width="34" height="34" patternUnits="userSpaceOnUse"><path d="M17 4 L20 13 L29 13 L22 19 L24 28 L17 22 L10 28 L12 19 L5 13 L14 13Z" fill="'+cAcc+'" opacity=".6"/></pattern>';
  else if(pattern==='spots')patDef='<pattern id="'+patId+'" width="44" height="38" patternUnits="userSpaceOnUse"><ellipse cx="12" cy="12" rx="'+range(6,11).toFixed(0)+'" ry="'+range(4,8).toFixed(0)+'" fill="'+cSub+'" opacity=".5"/><ellipse cx="34" cy="29" rx="'+range(5,9).toFixed(0)+'" ry="'+range(4,7).toFixed(0)+'" fill="'+cAcc+'" opacity=".45"/></pattern>';
  else if(pattern==='rings')patDef='<pattern id="'+patId+'" width="36" height="36" patternUnits="userSpaceOnUse"><circle cx="18" cy="18" r="12" fill="none" stroke="'+cAcc+'" stroke-width="4" opacity=".5"/></pattern>';

  /* --- パーツSVG --- */
  function partSVG(k){
    var s='';
    if(k==='wheel'){
      var n=chance(.5)?2:3;
      for(var j=0;j<n;j++){var wx=bx+bodyW*(n===2?(j?.78:.22):(.18+.32*j)),wr=range(13,20);
        s+='<g class="kl-spin"><circle cx="'+wx.toFixed(0)+'" cy="'+(by2+4).toFixed(0)+'" r="'+wr.toFixed(0)+'" fill="'+cDark+'"/><circle cx="'+wx.toFixed(0)+'" cy="'+(by2+4).toFixed(0)+'" r="'+(wr*.45).toFixed(0)+'" fill="#fff"/><path d="M'+(wx-wr).toFixed(0)+' '+(by2+4).toFixed(0)+' H'+(wx+wr).toFixed(0)+' M'+wx.toFixed(0)+' '+(by2+4-wr).toFixed(0)+' V'+(by2+4+wr).toFixed(0)+'" stroke="'+cAcc+'" stroke-width="3"/></g>';}
    }else if(k==='leg'){
      var n2=2+Math.floor(rnd()*3);
      for(var j2=0;j2<n2;j2++){var lx=bx+bodyW*(.2+.6*(n2===1?.5:j2/(n2-1)));
        s+='<path class="kl-leg" style="animation-delay:'+(j2*.18).toFixed(2)+'s" d="M'+lx.toFixed(0)+' '+by2.toFixed(0)+' l'+range(-8,8).toFixed(0)+' 26 l14 0" stroke="'+cDark+'" stroke-width="7" fill="none" stroke-linecap="round"/>';}
    }else if(k==='fin'){
      s+='<path class="kl-flap" d="M'+(bx2-6).toFixed(0)+' '+cy.toFixed(0)+' L'+(bx2+34).toFixed(0)+' '+(cy-30).toFixed(0)+' Q'+(bx2+22).toFixed(0)+' '+cy.toFixed(0)+' '+(bx2+34).toFixed(0)+' '+(cy+30).toFixed(0)+' Z" fill="'+cSub+'" stroke="'+cDark+'" stroke-width="3"/>';
      s+='<path class="kl-flap" d="M'+cx.toFixed(0)+' '+(by2-8).toFixed(0)+' Q'+(cx-26).toFixed(0)+' '+(by2+22).toFixed(0)+' '+(cx+16).toFixed(0)+' '+(by2+14).toFixed(0)+' Q'+(cx+8).toFixed(0)+' '+(by2-2).toFixed(0)+' '+cx.toFixed(0)+' '+(by2-8).toFixed(0)+'Z" fill="'+cAcc+'" opacity=".9"/>';
    }else if(k==='wing'){
      s+='<path class="kl-flap" d="M'+cx.toFixed(0)+' '+(by+bodyH*.35).toFixed(0)+' Q'+(cx-bodyW*.55).toFixed(0)+' '+(by-34).toFixed(0)+' '+(bx-16).toFixed(0)+' '+(by+6).toFixed(0)+' Q'+(cx-bodyW*.25).toFixed(0)+' '+(by+bodyH*.3).toFixed(0)+' '+cx.toFixed(0)+' '+(by+bodyH*.35).toFixed(0)+'Z" fill="'+cSub+'" stroke="'+cDark+'" stroke-width="3" opacity=".95"/>';
    }else if(k==='propeller'){
      s+='<g class="kl-spin"><ellipse cx="'+cx.toFixed(0)+'" cy="'+(by-20).toFixed(0)+'" rx="46" ry="8" fill="'+cAcc+'" opacity=".85"/><ellipse cx="'+cx.toFixed(0)+'" cy="'+(by-20).toFixed(0)+'" rx="8" ry="20" fill="'+cSub+'" opacity=".7"/></g><path d="M'+cx.toFixed(0)+' '+(by-16).toFixed(0)+' V'+(by+8).toFixed(0)+'" stroke="'+cDark+'" stroke-width="6" stroke-linecap="round"/>';
    }else if(k==='tail'){
      s+='<path class="kl-wag" d="M'+bx.toFixed(0)+' '+(cy+6).toFixed(0)+' Q'+(bx-40).toFixed(0)+' '+(cy-16).toFixed(0)+' '+(bx-30).toFixed(0)+' '+(cy-42).toFixed(0)+'" stroke="'+cSub+'" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="'+(bx-30).toFixed(0)+'" cy="'+(cy-44).toFixed(0)+'" r="9" fill="'+cAcc+'"/>';
    }else if(k==='antenna'){
      var ax2=cx+range(-bodyW*.2,bodyW*.2);
      s+='<path class="kl-wag" d="M'+ax2.toFixed(0)+' '+by.toFixed(0)+' Q'+(ax2+14).toFixed(0)+' '+(by-30).toFixed(0)+' '+(ax2+30).toFixed(0)+' '+(by-34).toFixed(0)+'" stroke="'+cDark+'" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="'+(ax2+32).toFixed(0)+'" cy="'+(by-34).toFixed(0)+'" r="8" fill="'+cAcc+'"/>';
    }else if(k==='horn'){
      s+='<path d="M'+(bx+bodyW*.3).toFixed(0)+' '+by.toFixed(0)+' Q'+(bx+bodyW*.22).toFixed(0)+' '+(by-34).toFixed(0)+' '+(bx+bodyW*.42).toFixed(0)+' '+(by-30).toFixed(0)+' Q'+(bx+bodyW*.4).toFixed(0)+' '+(by-12).toFixed(0)+' '+(bx+bodyW*.46).toFixed(0)+' '+by.toFixed(0)+'Z" fill="'+cLight+'" stroke="'+cDark+'" stroke-width="3"/>';
      if(chance(.6))s+='<path d="M'+(bx+bodyW*.62).toFixed(0)+' '+by.toFixed(0)+' Q'+(bx+bodyW*.7).toFixed(0)+' '+(by-34).toFixed(0)+' '+(bx+bodyW*.82).toFixed(0)+' '+(by-28).toFixed(0)+' Q'+(bx+bodyW*.78).toFixed(0)+' '+(by-10).toFixed(0)+' '+(bx+bodyW*.8).toFixed(0)+' '+by.toFixed(0)+'Z" fill="'+cLight+'" stroke="'+cDark+'" stroke-width="3"/>';
    }else if(k==='ear'){
      s+='<path d="M'+(bx+bodyW*.22).toFixed(0)+' '+(by+6).toFixed(0)+' L'+(bx+bodyW*.16).toFixed(0)+' '+(by-28).toFixed(0)+' L'+(bx+bodyW*.42).toFixed(0)+' '+(by-2).toFixed(0)+'Z" fill="'+cSub+'" stroke="'+cDark+'" stroke-width="3"/><path d="M'+(bx+bodyW*.62).toFixed(0)+' '+(by-2).toFixed(0)+' L'+(bx+bodyW*.8).toFixed(0)+' '+(by-28).toFixed(0)+' L'+(bx+bodyW*.84).toFixed(0)+' '+(by+8).toFixed(0)+'Z" fill="'+cSub+'" stroke="'+cDark+'" stroke-width="3"/>';
    }else if(k==='arm'){
      s+='<path class="kl-wag" d="M'+(bx2-4).toFixed(0)+' '+(cy+4).toFixed(0)+' Q'+(bx2+30).toFixed(0)+' '+(cy-14).toFixed(0)+' '+(bx2+34).toFixed(0)+' '+(cy-38).toFixed(0)+'" stroke="'+cDark+'" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="'+(bx2+34).toFixed(0)+'" cy="'+(cy-40).toFixed(0)+'" r="8" fill="'+cMain+'"/>';
    }else if(k==='spike'){
      for(var j3=0;j3<4;j3++){var sx2=bx+bodyW*(.2+.2*j3);
        s+='<path d="M'+sx2.toFixed(0)+' '+by.toFixed(0)+' L'+(sx2+10).toFixed(0)+' '+(by-24).toFixed(0)+' L'+(sx2+22).toFixed(0)+' '+by.toFixed(0)+'Z" fill="'+cAcc+'" stroke="'+cDark+'" stroke-width="2.5"/>';}
    }else if(k==='leaf'){
      s+='<path class="kl-wag" d="M'+cx.toFixed(0)+' '+by.toFixed(0)+' Q'+(cx-4).toFixed(0)+' '+(by-26).toFixed(0)+' '+(cx+22).toFixed(0)+' '+(by-34).toFixed(0)+' Q'+(cx+26).toFixed(0)+' '+(by-10).toFixed(0)+' '+cx.toFixed(0)+' '+by.toFixed(0)+'Z" fill="#1b998b" stroke="'+cDark+'" stroke-width="3"/>';
    }
    return s;
  }

  /* --- 顔 --- */
  var eyeN=pick([1,2,2,2,3]);
  var faceX=bx+bodyW*range(.55,.78),faceY=by+bodyH*range(.3,.48),eyeR=Math.max(5,Math.min(11,bodyW*.045));
  var face='';
  for(var e=0;e<eyeN;e++){
    var ex=faceX+(e-(eyeN-1)/2)*eyeR*2.6,ey=faceY+(eyeN===3&&e===1?-eyeR*1.6:0);
    face+='<circle cx="'+ex.toFixed(0)+'" cy="'+ey.toFixed(0)+'" r="'+eyeR.toFixed(0)+'" fill="#fff" stroke="'+cDark+'" stroke-width="2.5"/><circle cx="'+(ex+eyeR*.25).toFixed(0)+'" cy="'+ey.toFixed(0)+'" r="'+(eyeR*.45).toFixed(1)+'" fill="'+cDark+'"/>';
  }
  var mouth=pick(['smile','open','cat','flat','fang']);
  var mx=faceX,my=faceY+eyeR*2.1;
  if(mouth==='smile')face+='<path d="M'+(mx-12).toFixed(0)+' '+my.toFixed(0)+' Q'+mx.toFixed(0)+' '+(my+13).toFixed(0)+' '+(mx+12).toFixed(0)+' '+my.toFixed(0)+'" stroke="'+cDark+'" stroke-width="4" fill="none" stroke-linecap="round"/>';
  else if(mouth==='open')face+='<ellipse cx="'+mx.toFixed(0)+'" cy="'+(my+4).toFixed(0)+'" rx="9" ry="11" fill="'+cDark+'"/><ellipse cx="'+mx.toFixed(0)+'" cy="'+(my+9).toFixed(0)+'" rx="5" ry="4" fill="#e5488c"/>';
  else if(mouth==='cat')face+='<path d="M'+(mx-13).toFixed(0)+' '+my.toFixed(0)+' Q'+(mx-6).toFixed(0)+' '+(my+9).toFixed(0)+' '+mx.toFixed(0)+' '+my.toFixed(0)+' Q'+(mx+6).toFixed(0)+' '+(my+9).toFixed(0)+' '+(mx+13).toFixed(0)+' '+my.toFixed(0)+'" stroke="'+cDark+'" stroke-width="4" fill="none" stroke-linecap="round"/>';
  else if(mouth==='fang')face+='<path d="M'+(mx-13).toFixed(0)+' '+my.toFixed(0)+' Q'+mx.toFixed(0)+' '+(my+12).toFixed(0)+' '+(mx+13).toFixed(0)+' '+my.toFixed(0)+'" stroke="'+cDark+'" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M'+(mx-8).toFixed(0)+' '+(my+5).toFixed(0)+' l4 9 l4 -8Z" fill="#fff" stroke="'+cDark+'" stroke-width="1.5"/>';
  else face+='<path d="M'+(mx-10).toFixed(0)+' '+my.toFixed(0)+' H'+(mx+10).toFixed(0)+'" stroke="'+cDark+'" stroke-width="4" stroke-linecap="round"/>';
  if(chance(.65))face+='<circle cx="'+(faceX-eyeR*2.6).toFixed(0)+'" cy="'+(faceY+eyeR*1.7).toFixed(0)+'" r="'+(eyeR*.85).toFixed(0)+'" fill="#e5488c" opacity=".45"/><circle cx="'+(faceX+eyeR*2.6).toFixed(0)+'" cy="'+(faceY+eyeR*1.7).toFixed(0)+'" r="'+(eyeR*.85).toFixed(0)+'" fill="#e5488c" opacity=".45"/>';

  /* --- SVG組み立て：線画が体 --- */
  var defs='<defs><linearGradient id="'+gradId+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+cMain+'"/><stop offset="1" stop-color="'+cSub+'"/></linearGradient>'+patDef+'</defs>';
  var under=paths.map(function(d){return '<path d="'+d+' Z" fill="url(#'+gradId+')" opacity=".88"/>';}).join('');
  var pat=pattern==='none'?'':paths.map(function(d){return '<path d="'+d+' Z" fill="url(#'+patId+')"/>';}).join('');
  var thick=paths.map(function(d){return '<path d="'+d+'" fill="none" stroke="url(#'+gradId+')" stroke-width="'+range(13,20).toFixed(0)+'" stroke-linecap="round" stroke-linejoin="round" opacity=".9"/>';}).join('');
  var outline=paths.map(function(d){return '<path d="'+d+'" fill="none" stroke="'+cDark+'" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>';}).join('');
  var behind=parts.filter(function(k){return k==='wing'||k==='tail'||k==='fin';}).map(partSVG).join('');
  var front=parts.filter(function(k){return k!=='wing'&&k!=='tail'&&k!=='fin';}).map(partSVG).join('');
  var svg='<svg viewBox="0 0 300 190" xmlns="http://www.w3.org/2000/svg">'+defs+behind+under+pat+thick+outline+front+face+'</svg>';

  /* --- 理由：形状特徴→生成パラメータ --- */
  var reasons=[];
  reasons.push('縦横比'+f.aspect.toFixed(2)+'（'+SHAPE_WORD(f)+'）→'+PART_WORD[loco]+'・'+MOVE_WORD[move]);
  reasons.push('線'+f.nStrokes+'本・閉じ具合'+Math.round(f.closedRatio*100)+'%→模様「'+({dots:'水玉',stripes:'縞',stars:'星',spots:'まだら',rings:'輪',none:'無地'})[pattern]+'」');
  reasons.push('下辺の平らさ'+Math.round(f.bottomRatio*100)+'%・上部張り出し'+Math.round(f.topRatio*100)+'%→パーツ'+parts.map(function(k){return PART_WORD[k];}).join('＋'));
  reasons.push('配色「'+scheme+'」・目'+eyeN+'個・速度×'+motion.speed.toFixed(1));

  return{seed:seed,name:name,title:title,species:species,svg:svg,motion:motion,
    parts:parts,pattern:pattern,scheme:scheme,reasons:reasons,features:f,
    verb:MOVE_WORD[move].replace('種','')+'し始めました'};
}

/* --- プロシージャルアニメーション（transformのみ・60fps） --- */
function animate(el,life){
  var m=life.motion,start=performance.now(),raf=0,stopped=false;
  function frame(now){
    if(stopped)return;
    var t=(now-start)/1000*m.speed;
    var parent=el.parentElement,pw=parent?parent.clientWidth:300,ph=parent?parent.clientHeight:225;
    var ew=el.clientWidth||pw*.46;
    var baseX=(pw-ew)/2,baseY=ph*.30;
    var x=baseX+Math.sin(t*m.wx+m.phx)*pw*m.ax;
    var y=baseY+Math.sin(t*m.wy+m.phy)*ph*m.ay+(m.type==='hop'?-Math.abs(Math.sin(t*2.4))*ph*.14:0);
    x=Math.max(0,Math.min(pw-ew,x));y=Math.max(0,Math.min(ph*.72,y));
    var rot=m.spin?((t*m.spin*57.3)%360):Math.sin(t*m.wx+m.phx)*m.rot;
    var sq=1+Math.sin(t*m.wy*1.7+m.phy)*m.squash;
    el.style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px) rotate('+rot.toFixed(1)+'deg) scale('+(2-sq).toFixed(3)+','+sq.toFixed(3)+')';
    raf=requestAnimationFrame(frame);
  }
  raf=requestAnimationFrame(frame);
  return function(){stopped=true;cancelAnimationFrame(raf);};
}

window.KakiLife={generate:generate,animate:animate,analyze:analyzeFeatures};
})();
