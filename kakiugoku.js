(function(){
"use strict";
var stage=document.getElementById('stage'),canvas=document.getElementById('drawCanvas'),ctx=canvas.getContext('2d');
var video=document.getElementById('cam'),demoBg=document.getElementById('demoScene');
var hud=document.getElementById('detectHud'),verdict=document.getElementById('kakiVerdict');
var creatureEl=document.getElementById('creature'),ring=document.getElementById('fingerRing');
var mainBtn=document.getElementById('scanBtn'),camBtn=document.getElementById('camBtn');
var undoBtn=document.getElementById('kakiUndoBtn'),clearBtn=document.getElementById('kakiClearBtn');
var changeBtn=document.getElementById('kakiChangeBtn'),shareBtn=document.getElementById('kakiShareBtn');
var widthRange=document.getElementById('kakiWidth'),swatchesEl=document.getElementById('kakiSwatches');
var COLORS=['#e4572e','#173f5f','#1b998b','#f2b705','#7b4ba8','#e5488c','#222222'];
var color=COLORS[0],strokes=[],current=null,born=null,camStream=null,facing='environment',hands=null,handsBusy=false,fingerStroke=null;
var stopAnim=null;
/* 描画範囲ゲイン: 中央80%（1.25）既定。手が画面端まではみ出さなくても端まで描ける */
var fingerGain=1.25;
try{var savedGain=parseFloat(localStorage.getItem('kakiGain'));
  if([1,1.25,1.45].indexOf(savedGain)>=0)fingerGain=savedGain;}catch(e){}
/* 指フォーカス本数: スマホ既定1本（人差し指のみ）。2本/4本に切替可 */
var fingerCount=1;
try{var savedFingers=parseInt(localStorage.getItem('kakiFingers'),10);
  if([1,2,4].indexOf(savedFingers)>=0)fingerCount=savedFingers;}catch(e){}
function setFingerGain(v,announce){
  if([1,1.25,1.45].indexOf(v)<0)v=1.25;
  fingerGain=v;
  try{localStorage.setItem('kakiGain',String(v));}catch(e){}
  [].forEach.call(document.querySelectorAll('.gain-btn[data-gain]'),function(b){
    b.classList.toggle('sel',parseFloat(b.getAttribute('data-gain'))===v);
    b.setAttribute('aria-pressed',parseFloat(b.getAttribute('data-gain'))===v?'true':'false');});
  if(announce)toast(v===1?'描画範囲：ふつう':v===1.25?'描画範囲：広い（端まで描けます）':'描画範囲：もっと広い');
}
[].forEach.call(document.querySelectorAll('.gain-btn[data-gain]'),function(b){
  b.addEventListener('click',function(){setFingerGain(parseFloat(b.getAttribute('data-gain')),true);});
});
setFingerGain(fingerGain,false);
function setFingerCount(v,announce){
  v=parseInt(v,10);if([1,2,4].indexOf(v)<0)v=1; /* FT定数初期化前にも呼ばれるため直接判定 */
  var changed=v!==fingerCount;
  fingerCount=v;
  try{localStorage.setItem('kakiFingers',String(v));}catch(e){}
  [].forEach.call(document.querySelectorAll('.finger-btn[data-fingers]'),function(b){
    var on=parseInt(b.getAttribute('data-fingers'),10)===v;
    b.classList.toggle('sel',on);b.setAttribute('aria-pressed',on?'true':'false');});
  if(changed&&typeof ftState!=='undefined'&&ftState&&ftState.fingers){
    ftState.fingers.forEach(function(fs,idx){
      if(!ftFingerEnabled(idx,v)){finishFingerStroke(fs);fs.seg=ftSegMake();fs.ringEl.hidden=true;}
    });
    redraw();notifyState();
  }
  if(announce)toast(v===1?'指フォーカス：1本（人差し指だけ）'
    :v===2?'指フォーカス：2本（人差し指＋中指）'
    :'指フォーカス：4本（複数指で一気に描けます）');
}
[].forEach.call(document.querySelectorAll('.finger-btn[data-fingers]'),function(b){
  b.addEventListener('click',function(){setFingerCount(parseInt(b.getAttribute('data-fingers'),10),true);});
});
setFingerCount(fingerCount,false);

COLORS.forEach(function(c,i){
  var b=document.createElement('button');b.type='button';b.className='swatch'+(i===0?' sel':'');
  b.style.background=c;b.setAttribute('aria-label','色 '+c);
  b.addEventListener('click',function(){color=c;[].forEach.call(swatchesEl.children,function(x){x.classList.remove('sel')});b.classList.add('sel');toast('色を変えました');if(born)showLife(born.seed);});
  swatchesEl.appendChild(b);
});
function toast(msg){var t=document.getElementById('toast');if(t)t.textContent=msg;}
function notifyState(){if(window.updateMainAction)window.updateMainAction();}
/* 太さ選択（ドット表示）→ 隠しrangeへ反映。描画開始時にrange値を読む既存配線を維持 */
[].forEach.call(document.querySelectorAll('.width-opt'),function(b){
  b.addEventListener('click',function(){
    widthRange.value=b.getAttribute('data-w');
    [].forEach.call(document.querySelectorAll('.width-opt'),function(x){x.classList.remove('sel');x.setAttribute('aria-pressed','false');});
    b.classList.add('sel');b.setAttribute('aria-pressed','true');
  });
});
function resize(){var r=stage.getBoundingClientRect(),d=window.devicePixelRatio||1;canvas.width=Math.round(r.width*d);canvas.height=Math.round(r.height*d);redraw();}
window.addEventListener('resize',resize);
function redraw(){
  ctx.clearRect(0,0,canvas.width,canvas.height);ctx.lineCap='round';ctx.lineJoin='round';
  var activeFinger=(typeof ftState!=='undefined'&&ftState&&ftState.fingers)
    ?ftState.fingers.map(function(fs){return fs.stroke;}).filter(function(s){return s&&s!==current;})
    :(fingerStroke&&fingerStroke!==current?[fingerStroke]:[]);
  strokes.concat(activeFinger).concat(current?[current]:[]).forEach(function(s){
    if(s.pts.length<2)return;ctx.strokeStyle=s.color;ctx.lineWidth=s.width*(canvas.width/stage.clientWidth);
    ctx.beginPath();
    if(s.pts.length>2){
      ctx.moveTo(s.pts[0].x*canvas.width,s.pts[0].y*canvas.height);
      for(var i=1;i<s.pts.length-1;i++){var mx=(s.pts[i].x+s.pts[i+1].x)/2*canvas.width,my=(s.pts[i].y+s.pts[i+1].y)/2*canvas.height;ctx.quadraticCurveTo(s.pts[i].x*canvas.width,s.pts[i].y*canvas.height,mx,my);}
      var lp=s.pts[s.pts.length-1];ctx.lineTo(lp.x*canvas.width,lp.y*canvas.height);
    }else s.pts.forEach(function(p,i){var x=p.x*canvas.width,y=p.y*canvas.height;i?ctx.lineTo(x,y):ctx.moveTo(x,y);});
    ctx.stroke();
  });
  if(typeof ftLineFit==='function'){
    activeFinger.concat(current&&current.finger?[current]:[]).forEach(function(fs2){
      if(!fs2||fs2.pts.length<=6)return;
      var fit=ftLineFit(fs2.pts,stage.clientWidth/Math.max(1,stage.clientHeight));
      if(fit&&fit.linearity>.88&&fit.len>.1&&fit.maxDev<.05){
        ctx.save();ctx.strokeStyle='rgba(20,22,31,.55)';ctx.lineWidth=Math.max(2,canvas.width/300);
        ctx.setLineDash([canvas.width/60,canvas.width/90]);ctx.beginPath();
        ctx.moveTo(fit.p1.x*canvas.width,fit.p1.y*canvas.height);
        ctx.lineTo(fit.p2.x*canvas.width,fit.p2.y*canvas.height);ctx.stroke();ctx.restore();
      }
    });
  }
}
function strokeLength(pts){var L=0;for(var i=1;i<pts.length;i++)L+=Math.hypot(pts[i].x-pts[i-1].x,pts[i].y-pts[i-1].y);return L;}
function finishFingerStroke(fs){
  fs=fs||(typeof ftState!=='undefined'&&ftState?ftState.fingers[0]:null);
  var s=fs?fs.stroke:fingerStroke;
  if(fs)fs.stroke=null;
  if(current===s)current=null;
  if(typeof syncFingerAlias==='function')syncFingerAlias();
  /* 手のひらを見せただけの微小ストロークは捨てる（複数指の誤描画対策） */
  if(!s||s.pts.length<2||strokeLength(s.pts)<.015)return false;
  var asp=stage.clientWidth/Math.max(1,stage.clientHeight);
  var straight=ftStraighten(s.pts,asp);
  if(straight)s.pts=straight;else s.pts=ftSmoothPts(s.pts);
  strokes.push(s);return true;
}
function finishAllFingerStrokes(){
  var done=false;
  if(typeof ftState!=='undefined'&&ftState)
    ftState.fingers.forEach(function(fs){if(finishFingerStroke(fs))done=true;});
  return done;
}
function posFromEvent(e){var r=stage.getBoundingClientRect();return{x:Math.min(1,Math.max(0,(e.clientX-r.left)/r.width)),y:Math.min(1,Math.max(0,(e.clientY-r.top)/r.height))};}
canvas.addEventListener('pointerdown',function(e){canvas.setPointerCapture(e.pointerId);current={color:color,width:+widthRange.value,pts:[posFromEvent(e)]};});
canvas.addEventListener('pointermove',function(e){if(!current)return;current.pts.push(posFromEvent(e));if(current.pts.length===2)notifyState();redraw();});
function endPointer(){if(current&&current.pts.length>1){strokes.push(current);hud.textContent='描けました。なぞると描き足せます（別の線になります）。終わったら「✨ キャラ誕生！」を押してみよう。';}current=null;redraw();notifyState();}
canvas.addEventListener('pointerup',endPointer);canvas.addEventListener('pointercancel',endPointer);
undoBtn.addEventListener('click',function(){strokes.pop();redraw();toast('ひとつ戻しました');notifyState();});
clearBtn.addEventListener('click',function(){if(typeof resetFingerStates==='function')resetFingerStates(true);strokes=[];current=null;born=null;if(stopAnim)stopAnim();creatureEl.style.transform='';creatureEl.className='creature';creatureEl.innerHTML='';verdict.hidden=true;changeBtn.hidden=true;shareBtn.hidden=true;document.body.classList.remove('born-state');if(window.__kakiOnClear)window.__kakiOnClear();redraw();hud.textContent='消しました。もう一度描いてみよう。';notifyState();});

/* ---- 形状解析と命の判定（マトリクス） ---- */
function analyze(){
  var pts=[];strokes.forEach(function(s){pts=pts.concat(s.pts);});
  if(pts.length<8)return null;
  var xs=pts.map(function(p){return p.x}),ys=pts.map(function(p){return p.y});
  var minX=Math.min.apply(null,xs),maxX=Math.max.apply(null,xs),minY=Math.min.apply(null,ys),maxY=Math.max.apply(null,ys);
  var w=Math.max(.01,maxX-minX),h=Math.max(.01,maxY-minY),aspect=w/h;
  var length=0,closedCount=0,topPts=0,bottomFlat=0;
  strokes.forEach(function(s){
    var L=0;for(var i=1;i<s.pts.length;i++){L+=Math.hypot(s.pts[i].x-s.pts[i-1].x,s.pts[i].y-s.pts[i-1].y);}
    length+=L;
    var a=s.pts[0],b=s.pts[s.pts.length-1];
    if(L>.08&&Math.hypot(a.x-b.x,a.y-b.y)<.09)closedCount++;
  });
  pts.forEach(function(p){if(p.y<minY+h*.3)topPts++;if(p.y>maxY-h*.12)bottomFlat++;});
  var topRatio=topPts/pts.length,bottomRatio=bottomFlat/pts.length;
  var roundness=Math.min(1,(w*h)/Math.max(.01,length*length/12));
  var closedRatio=strokes.length?closedCount/strokes.length:0;
  return{aspect:aspect,w:w,h:h,minX:minX,minY:minY,maxX:maxX,maxY:maxY,length:length,nStrokes:strokes.length,closedRatio:closedRatio,topRatio:topRatio,bottomRatio:bottomRatio,roundness:roundness,area:w*h};
}
function showLife(seed){
  born=window.KakiLife.generate(strokes,analyze(),color,seed);
  creatureEl.innerHTML=born.svg;
  creatureEl.className='creature born';
  if(stopAnim)stopAnim();
  stopAnim=window.KakiLife.animate(creatureEl,born);
  return born;
}
function verdictHTML(l,again){
  return '<button type="button" class="card-close" aria-label="閉じる" title="閉じる">×</button><b>'+(again?'生まれ変わりました！':'生まれました！')+'「'+l.title+' '+l.name+'」</b> '+l.species+'が'+l.verb+'。<details class="verdict-more"><summary>生成理由・シード</summary>'+l.reasons.join('／')+'<br>キャラの種（シード）#'+l.seed.toString(16)+'</details>';
}
if(verdict)verdict.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('.card-close'))verdict.hidden=true;});
function blow(){
  var f=analyze();
  if(!f){toast('まず線を描いてみよう');hud.textContent='まだ線がありません。画面をなぞるか、指で描いてください。';return;}
  var life=showLife();
  verdict.hidden=false;
  verdict.innerHTML=verdictHTML(life,false);
  changeBtn.hidden=false;shareBtn.hidden=false;document.body.classList.add('born-state');
  hud.textContent='キャラが生まれました。別のキャラにも変えられます。';
  if(window.__kakiOnBorn)window.__kakiOnBorn(born.species,born.name,born.reasons,f);
  if(window.updateMainAction)window.updateMainAction();
}
changeBtn.addEventListener('click',function(){
  if(!born)return;var life=showLife();
  verdict.hidden=false;verdict.innerHTML=verdictHTML(life,true);
  toast('「'+life.name+'」に生まれ変わりました');
});

/* ---- 証拠写真とX共有 ---- */
function makeEvidence(cb){
  var W=1200,H=900,c=document.createElement('canvas');c.width=W;c.height=H;var x=c.getContext('2d');
  function finish(){
    // 線画
    x.lineCap='round';x.lineJoin='round';
    strokes.forEach(function(s){if(s.pts.length<2)return;x.strokeStyle=s.color;x.lineWidth=s.width*2.2;x.beginPath();s.pts.forEach(function(p,i){i?x.lineTo(p.x*W,p.y*(H-110)):x.moveTo(p.x*W,p.y*(H-110));});x.stroke();});
    var img=new Image();
    img.onload=function(){x.drawImage(img,W*.30,H*.34,W*.46,W*.46*190/300);banner();};
    img.onerror=banner;
    img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(born?born.svg:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 190"></svg>');
    function banner(){
      x.fillStyle='#173f5f';x.fillRect(0,H-110,W,110);
      x.fillStyle='#fff';x.font='bold 44px sans-serif';
      x.fillText('描いた線から「'+(born?born.name:'命')+'」が生まれて動き出した！',36,H-58);
      x.font='30px sans-serif';x.fillStyle='#f2b705';
      x.fillText('カザシテル×カキウゴク yomei-checker.pages.dev',36,H-18);
      c.toBlob(function(b){cb(b);},'image/png');
    }
  }
  if(window.__kakiStream&&window.__kakiStream()&&video.videoWidth){
    var vw=video.videoWidth,vh=video.videoHeight,scale=Math.max(W/vw,(H-110)/vh);
    if(window.__kakiFacing==='user'){x.save();x.translate(W,0);x.scale(-1,1);}
    x.drawImage(video,(W-vw*scale)/2,((H-110)-vh*scale)/2,vw*scale,vh*scale);
    if(window.__kakiFacing==='user')x.restore();
    finish();
  }else{
    var g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#2b3350');g.addColorStop(1,'#14161f');
    x.fillStyle=g;x.fillRect(0,0,W,H);finish();
  }
}
shareBtn.addEventListener('click',function(){
  if(!born)return;
  makeEvidence(function(blob){
    var file=new File([blob],'kakiugoku.png',{type:'image/png'});
    var text='指で描いた線から「'+born.title+' '+born.name+'」（'+born.species+'）が生まれて動き出した！ #カザシテル #カキウゴク https://yomei-checker.pages.dev/';
    if(navigator.canShare&&navigator.canShare({files:[file]})){
      navigator.share({files:[file],text:text}).catch(function(){});
    }else{
      var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='kakiugoku.png';a.click();
      setTimeout(function(){window.open('https://twitter.com/intent/tweet?text='+encodeURIComponent(text),'_blank');},400);
      toast('証拠写真を保存しました。Xに添付して投稿しよう');
    }
  });
});

/* ---- カメラ指先追跡（ホスト側カメラを共有） ---- */
var active=false,handsLoopOn=false;
function loadScript2(src2){return new Promise(function(res,rej){var s=document.createElement('script');s.src=src2;s.onload=res;s.onerror=rej;document.head.appendChild(s);});}
async function startHands(){
  try{
    if(!window.Hands)await loadScript2('https://cdn.jsdelivr.net/npm/@mediapipe/hands/hands.js');
    if(!hands){
      hands=new window.Hands({locateFile:function(f){return 'https://cdn.jsdelivr.net/npm/@mediapipe/hands/'+f;}});
      hands.setOptions({maxNumHands:1,modelComplexity:1,minDetectionConfidence:.35,minTrackingConfidence:.45});
      hands.onResults(onHands);
    }
    hud.innerHTML='✋ <b>手のひらをカメラに向けて指を伸ばしてね</b>';
    if(handsLoopOn)return;handsLoopOn=true;
    (function loop(){
      if(!active||!(window.__kakiStream&&window.__kakiStream())){handsLoopOn=false;ring.hidden=true;return;}
      var step=async function(){
        if(!active||!(window.__kakiStream&&window.__kakiStream())){handsLoopOn=false;ring.hidden=true;return;}
        if(!handsBusy&&video.readyState>=2){handsBusy=true;try{await hands.send({image:video});}catch(e){}handsBusy=false;}
        loop();
      };
      if(video.requestVideoFrameCallback)video.requestVideoFrameCallback(step);
      else requestAnimationFrame(step);
    })();
  }catch(e){hud.innerHTML='指先追跡を読み込めませんでした。<b>画面をなぞって描いてください</b>';}
}

/*FT-START*/
/* 指描画v2: 速度適応平滑化(One Euro)再調整＋coverクロップ座標補正＋点列平滑化＋直線判定。
   旧: minCutoff2.5で震えが残り、object-fit:coverのクロップ未補正で映像と線がズレていた。 */
function ftAlpha(cutoff,dt){var tau=1/(2*Math.PI*cutoff);return 1/(1+tau/dt);}
function ftMake(){return{x:null,y:null,dx:0,dy:0,px:0,py:0,t:0};}
function ftFilter(f,rawX,rawY,now){
  if(f.x===null||now-f.t>400){f.x=rawX;f.y=rawY;f.px=rawX;f.py=rawY;f.dx=0;f.dy=0;f.t=now;return{x:ftClamp01(rawX),y:ftClamp01(rawY)};}
  var dt=Math.min(.1,Math.max(1/240,(now-f.t)/1000));f.t=now;
  var aD=ftAlpha(1.0,dt);
  f.dx+=((rawX-f.px)/dt-f.dx)*aD;
  f.dy+=((rawY-f.py)/dt-f.dy)*aD;
  f.px=rawX;f.py=rawY;
  var sp=Math.hypot(f.dx,f.dy);
  var ax=ftAlpha(1.3+18*Math.abs(f.dx),dt),ay=ftAlpha(1.3+18*Math.abs(f.dy),dt);
  f.x+=(rawX-f.x)*ax;f.y+=(rawY-f.y)*ay;
  /* 静止〜低速では先読みなし(震え増幅防止)、高速時のみ16ms先読み */
  var lead=sp>.12?.03:0;
  return{x:ftClamp01(f.x+f.dx*lead),y:ftClamp01(f.y+f.dy*lead)};
}
/* object-fit:coverでクロップされた映像座標→ステージ座標へ変換 */
function ftMapCover(x,y,va,sa){
  if(!va||!sa||Math.abs(va-sa)<.01)return{x:x,y:y};
  if(va>sa){var f=sa/va;return{x:(x-(1-f)/2)/f,y:y};}
  var g=va/sa;return{x:x,y:(y-(1-g)/2)/g};
}
function ftDist(a,b){return Math.hypot(a.x-b.x,a.y-b.y);}
/* 画面端まで描くための座標ゲイン（2026-12-30実機指摘「ある程度画面に指が
   映らないと判定されないから端っこの方には描けなくなる」）:
   手全体が映らないとMediaPipeが検出しないため、指先を画面端まで持って
   いく前に検出が切れる。そこで映像中央部（既定ゲイン1.25＝中央80%）を
   描画エリア全体にマップし、手を中央寄りで動かしても端まで届くように
   する。端を超えた分はクランプ＝カーソルが端に張り付く。設定で調整可。 */
var FT_GAIN_DEFAULT=1.25,FT_LOST_GRACE_MS=600,FT_PREDICT_MS=450;
function ftClamp01(v){return Math.min(1,Math.max(0,v));}
function ftGainMap(x,y,gain){
  var g=Math.min(1.6,Math.max(1,gain||FT_GAIN_DEFAULT));
  return{x:ftClamp01(.5+(x-.5)*g),y:ftClamp01(.5+(y-.5)*g)};
}
function ftMapStage(x,y,va,sa,gain){var m=ftMapCover(x,y,va,sa);return ftGainMap(m.x,m.y,gain);}
/* 理想距離（2026-12-30実機指摘「カメラから何センチ離すのが理想？明記して」）:
   スマホから40〜60cmが目安。近すぎるとピントが合わず手も画面からはみ出して検出が切れ、
   遠すぎると指先ランドマークが小さくなってブレる。手首(0)→中指付け根(9)の
   見かけの大きさ（約9cm）から距離を推定する（手の大きさ・画角で前後する目安）。 */
function ftHandSpan(lm,va){
  if(!lm||!lm[0]||!lm[9])return 0;
  var a=va>0?va:4/3;
  return Math.hypot((lm[9].x-lm[0].x)*a,lm[9].y-lm[0].y);
}
function ftDistanceHint(lm,va){
  var span=ftHandSpan(lm,va);
  if(!span)return null;
  var cm=Math.round(8.65/span);
  return{state:span>.24?'near':span<.145?'far':'ok',cm:cm,span:span};
}
/* 複数指同時描画（2026-12-30「複数指判定で一気に描けるとかはいれてもいい」）:
   人差し指・中指・薬指・小指の指先がそれぞれ独立した線になる。
   親指は手のひらを向けると自然に開いて誤描画しやすいため対象外。 */
var FT_FINGERS=[{key:'index',label:'人差し指',base:5,tip:8},
  {key:'middle',label:'中指',base:9,tip:12},
  {key:'ring',label:'薬指',base:13,tip:16},
  {key:'pinky',label:'小指',base:17,tip:20}];
/* 指フォーカス本数（2026-12-30実機指摘「スマホでは複数フォーカスがあることで
   当たってほしい指にフォーカスがいかない。切り替えや本数など選べれば」）:
   1本=人差し指のみ（スマホ既定）／2本=人差し指＋中指／4本=全指（サイネージ向け）。
   本数外の指は判定・描画・カーソルとも無視する。 */
var FT_FINGER_COUNTS=[1,2,4];
function ftFingerCount(v,fallback){
  v=parseInt(v,10);
  return FT_FINGER_COUNTS.indexOf(v)>=0?v:(FT_FINGER_COUNTS.indexOf(fallback)>=0?fallback:1);
}
function ftFingerEnabled(idx,count){return idx<ftFingerCount(count,1);}
/* 検出ロス中の予測継続: 速度を減衰させながら最大FT_PREDICT_MSだけ
   線を伸ばす（端へ向かう途中で検出が切れても端に届く）。累計移動量に
   上限があり、手を下ろした時に線が暴走しない。 */
function ftPredictStep(fs,elapsedMs,dtMs){
  if(!fs||!fs.stroke||!fs.seg||!fs.seg.drawing||elapsedMs>FT_PREDICT_MS)return null;
  var last=fs.stroke.pts[fs.stroke.pts.length-1];if(!last)return null;
  var decay=Math.exp(-elapsedMs/170),dt=Math.min(.05,Math.max(0,dtMs/1000));
  var mx=(fs.f?fs.f.dx:0)*dt*decay,my=(fs.f?fs.f.dy:0)*dt*decay;
  var moved=fs.predMoved||0,stepLen=Math.hypot(mx,my);
  if(stepLen<.0004||moved>=.10)return null;
  if(moved+stepLen>.10){var k=(.10-moved)/stepLen;mx*=k;my*=k;stepLen*=.10-moved>0?k:0;}
  var pt={x:ftClamp01(last.x+mx),y:ftClamp01(last.y+my)};
  fs.predMoved=moved+Math.hypot(pt.x-last.x,pt.y-last.y);
  return pt;
}

/* 指先吸着対策（2026-12-30実機指摘「途中で指の関節にフォーカスがいって描く場所が変わる」）:
   MediaPipeの指先ランドマーク8は不安定で、伸ばしたままでも関節7（時に6）へ
   吸着して末節長 L78 が急に縮む。旧実装は生の lm[8] をそのまま描画点にし、
   伸び判定も lm[8] 依存だったため、吸着＝描画点が関節へ飛ぶ＋曲げ誤判定で
   線が切れる、の二重故障になっていた。
   対策: (1)21点全てOne Euro平滑化で骨格のブレを抑える。
   (2)指の伸びは基節〜中節（5→6→7）の直線性で判定し、伸びているのに
   L78/L67 が学習済み比率より急縮したら吸着とみなし、指軸（6→7）の延長へ
   外挿した真の指先位置に置き換える。比率は正常フレームで個人別に学習。
   (3)手全体が動いていないのに指先だけ跳ぶフレームは外れ値として棄却し
   速度予測位置を使う。曲げた時は補正しない（止める合図を潰さない）。
   補正済み lm[8] を描画判定・描画点・カーソルの全てで使う。 */
function ftLmMake(){var a=[];for(var i=0;i<21;i++)a.push(ftMake());return a;}
function ftLmSmooth(st,lm,now){
  var out=[];
  for(var i=0;i<21;i++){
    var p=lm[i]||{x:0,y:0},f=st[i];
    if(f.x===null||now-f.t>400){f.x=p.x;f.y=p.y;f.px=p.x;f.py=p.y;f.dx=0;f.dy=0;f.t=now;out.push({x:p.x,y:p.y});continue;}
    var dt=Math.min(.1,Math.max(1/240,(now-f.t)/1000));f.t=now;
    var aD=ftAlpha(1.0,dt);
    f.dx+=((p.x-f.px)/dt-f.dx)*aD;f.dy+=((p.y-f.py)/dt-f.dy)*aD;
    f.px=p.x;f.py=p.y;
    /* 指先(8)は吸着を平滑化で引きずらないよう追従を速く、他は震え抑制寄り */
    var isTip=i>=8&&i%4===0,base=isTip?3.2:2.0,beta=isTip?26:14;
    f.x+=(p.x-f.x)*ftAlpha(base+beta*Math.abs(f.dx),dt);
    f.y+=(p.y-f.y)*ftAlpha(base+beta*Math.abs(f.dy),dt);
    out.push({x:f.x,y:f.y});
  }
  return out;
}
function ftTipMake(){return{ratio:.8,prev:null,vx:0,vy:0,t:0,outCnt:0,anchor:null};}
function ftTipReset(st){st.prev=null;st.vx=0;st.vy=0;st.t=0;st.outCnt=0;st.anchor=null;}
function ftTipFix(st,lm,now,base){
  base=base||5;
  var p5=lm[base],p6=lm[base+1],p7=lm[base+2],p8=lm[base+3];
  var ax=p6.x-p5.x,ay=p6.y-p5.y,bx=p7.x-p6.x,by=p7.y-p6.y;
  var la=Math.hypot(ax,ay),lb=Math.hypot(bx,by);
  var cos=(la>1e-6&&lb>1e-6)?(ax*bx+ay*by)/(la*lb):0;
  var straight=cos>.86&&lb>.012; /* 5→6→7がほぼ一直線＝指は伸びている */
  var l78=ftDist(p8,p7),r=lb>1e-6?l78/lb:0;
  var tip={x:p8.x,y:p8.y},snapped=false;
  if(straight){
    var ux=bx/lb,uy=by/lb;
    var expected={x:p7.x+ux*lb*st.ratio,y:p7.y+uy*lb*st.ratio};
    if(r>=.45&&r<=1.2){
      /* 正常フレーム: 末節/中節の比率を個人別に学習し、軸へ軽く寄せて横ブレ除去 */
      st.ratio=Math.min(1,Math.max(.55,st.ratio+(r-st.ratio)*.08));
      tip={x:p8.x*.72+expected.x*.28,y:p8.y*.72+expected.y*.28};
    }else if(r<.62*st.ratio){
      /* 吸着: 指先が関節へ縮んだ。軸延長へ外挿した位置を真の指先とする */
      snapped=true;tip=expected;
    }
  }
  /* 時間的一貫性: 手の付け根(9)がほぼ静止なのに指先だけ跳ぶ＝外れ値 */
  var anchor=lm[base===5?9:0],outlier=false;
  if(st.prev&&now-st.t<120&&now>st.t){
    var dt=(now-st.t)/1000;
    var jump=Math.hypot(tip.x-st.prev.x,tip.y-st.prev.y);
    var anchorMove=st.anchor?Math.hypot(anchor.x-st.anchor.x,anchor.y-st.anchor.y):0;
    if(jump>.10&&anchorMove<.03&&st.outCnt<6){
      outlier=true;st.outCnt++;
      tip={x:st.prev.x+st.vx*dt,y:st.prev.y+st.vy*dt};
    }else st.outCnt=0;
    if(!outlier){
      st.vx+=((tip.x-st.prev.x)/dt-st.vx)*.35;
      st.vy+=((tip.y-st.prev.y)/dt-st.vy)*.35;
    }
  }else{st.vx=0;st.vy=0;st.outCnt=0;}
  st.prev={x:tip.x,y:tip.y};st.t=now;st.anchor={x:anchor.x,y:anchor.y};
  var out=lm.slice();out[base+3]=tip;
  return{lm:out,tip:tip,snapped:snapped,outlier:outlier,straight:straight,ratio:r};
}

/* 描画判定（2026-12-30実機指摘「描画判定が難しい」黄↔赤が行き来し赤に入りにくい）:
   開始と維持で閾値を分けるヒステリシス判定。
   - 開始（drawing）: 人差し指が少しでも伸びていればOK（PIP角度112°超）。
     中指の曲げ条件は廃止（自然に手を広げると描けなかった主因）。
   - 維持（keep）: 多少曲がっても継続（角度92°超）。明確に曲げた時
     （bent: 角度92°以下 or 指先が付け根近くまで縮む）だけ終了候補。
   - ピンチは補助開始。しっかり曲げたらピンチでも継続しない
     （曲げて移動する間の誤接続＝一筆書き化を防ぐ）。 */
function ftDrawing(lm,pinchOn,base){
  base=base||5;
  var primary=base===5;
  var v1x=lm[base].x-lm[base+1].x,v1y=lm[base].y-lm[base+1].y,
      v2x=lm[base+3].x-lm[base+1].x,v2y=lm[base+3].y-lm[base+1].y;
  var cos=(v1x*v2x+v1y*v2y)/Math.max(1e-6,Math.hypot(v1x,v1y)*Math.hypot(v2x,v2y));
  var angle=Math.acos(Math.min(1,Math.max(-1,cos)))*180/Math.PI;
  var ratio=ftDist(lm[base+3],lm[base])/Math.max(.001,ftDist(lm[base+1],lm[base]));
  /* 人差し指は入りやすく（112°開始/92°維持）。他の指は手のひらを見せた
     だけの誤描画を避けるため、しっかり伸ばした時だけ開始（128°/100°）。 */
  var startAngle=primary?112:128,bentAngle=primary?92:100;
  var bent=angle<=bentAngle||ratio<=(primary?.92:1.0);
  var hand=Math.max(.01,ftDist(lm[0],lm[9]));
  var spread=primary?ftDist(lm[8],lm[4])/hand:1;
  var pinch=primary&&!bent&&angle>100&&(pinchOn?spread<.52:spread<.38);
  var start=(angle>startAngle&&ratio>(primary?1.02:1.12))||pinch;
  var keep=!bent||pinch;
  return{drawing:start,keep:keep,pinch:pinch,spread:spread,
    indexExt:angle>startAngle,bent:bent,folded:bent,angle:angle,ratio:ratio};
}
/* ストローク分割の状態機械（DOM非依存・合成入力テスト対象）。
   開始は1フレームで即確定（赤に入りやすく）。終了は「しっかり曲げた」
   状態が6フレーム（約200ms）続いた時だけ確定し、その間は点を追加しない
   ので尾を引かない。カーソル色は状態（drawing）で決まるため、終了猶予中も
   赤のまま＝黄↔赤の行き来（フリッカー）が起きない。
   ジャンプ／検出ロス中の大移動／線末端から遠い再開は接続せず新規（cut）。 */
var FT_ON_FRAMES=1,FT_OFF_FRAMES=6,FT_JUMP=.16,FT_LOST_CONNECT=.08;
function ftSegMake(){return{drawing:false,onCnt:0,offCnt:0,pinchOn:false,lastRaw:null,needCut:false};}
function ftSegStep(seg,lm,pt,opts){
  opts=opts||{};
  var judge=ftDrawing(lm,seg.pinchOn,opts.base);
  seg.pinchOn=judge.pinch;
  var wasDrawing=seg.drawing;
  if(!seg.drawing){
    if(judge.drawing){seg.drawing=true;seg.offCnt=0;}
  }else if(judge.keep){
    seg.offCnt=0;
  }else{
    seg.offCnt++;
    if(seg.offCnt>=FT_OFF_FRAMES){seg.drawing=false;seg.offCnt=0;}
  }
  seg.onCnt=judge.drawing?seg.onCnt+1:0;
  var hasStroke=!!opts.hasStroke,lastPt=opts.lastStrokePt||null;
  var jump=hasStroke&&seg.lastRaw&&ftDist(pt,seg.lastRaw)>FT_JUMP;
  var lostFar=hasStroke&&opts.wasLost&&lastPt&&ftDist(pt,lastPt)>=FT_LOST_CONNECT;
  if(jump||lostFar)seg.needCut=true;
  var out={drawing:seg.drawing,judge:judge,append:false,finish:false,startNew:false,cut:false,resetFilter:false};
  if(seg.drawing&&judge.keep){
    out.append=true;
    var farFromEnd=hasStroke&&lastPt&&ftDist(pt,lastPt)>FT_JUMP;
    if(hasStroke&&(seg.needCut||farFromEnd)){
      out.finish=true;out.startNew=true;out.cut=true;out.resetFilter=true;seg.needCut=false;
    }else if(!hasStroke){
      out.startNew=true;out.resetFilter=true;seg.needCut=false;
    }
  }else if(!seg.drawing&&wasDrawing&&hasStroke){
    out.finish=true;seg.needCut=false;
  }
  seg.lastRaw={x:pt.x,y:pt.y};
  return out;
}
/* 点列平滑化: 間引き→Chaikin2回。端点保持。曲線のガタつき除去 */
function ftSmoothPts(pts){
  if(!pts||pts.length<3)return pts?pts.slice():pts;
  var dec=[pts[0]];
  for(var i=1;i<pts.length-1;i++){if(ftDist(pts[i],dec[dec.length-1])>.0035)dec.push(pts[i]);}
  dec.push(pts[pts.length-1]);
  var cur=dec;
  for(var k=0;k<2;k++){
    var out=[cur[0]];
    for(var j=0;j<cur.length-1;j++){
      var a=cur[j],b=cur[j+1];
      out.push({x:a.x*.75+b.x*.25,y:a.y*.75+b.y*.25});
      out.push({x:a.x*.25+b.x*.75,y:a.y*.25+b.y*.75});
    }
    out.push(cur[cur.length-1]);cur=out;
  }
  return cur;
}
/* 直線らしさ(PCA)と直線化: 震えた直線を始点-終点の直線へ。角度は15°刻みに寄せる */
function ftLineFit(pts,aspect){
  if(!pts||pts.length<4)return null;
  aspect=aspect||1;
  var cx=0,cy=0;pts.forEach(function(p){cx+=p.x*aspect;cy+=p.y;});cx/=pts.length;cy/=pts.length;
  var sxx=0,syy=0,sxy=0;
  pts.forEach(function(p){var dx=p.x*aspect-cx,dy=p.y-cy;sxx+=dx*dx;syy+=dy*dy;sxy+=dx*dy;});
  var theta=.5*Math.atan2(2*sxy,sxx-syy);
  var l1=(sxx+syy)/2+Math.hypot((sxx-syy)/2,sxy),l2=(sxx+syy)/2-Math.hypot((sxx-syy)/2,sxy);
  var linearity=l1>0?1-Math.max(0,l2)/l1:0;
  var ux=Math.cos(theta),uy=Math.sin(theta),mn=1e9,mx=-1e9,maxDev=0;
  pts.forEach(function(p){var dx=p.x*aspect-cx,dy=p.y-cy;var t=dx*ux+dy*uy;if(t<mn)mn=t;if(t>mx)mx=t;
    var dev=Math.abs(-dx*uy+dy*ux);if(dev>maxDev)maxDev=dev;});
  return{linearity:linearity,theta:theta,len:mx-mn,maxDev:maxDev,
    p1:{x:(cx+ux*mn)/aspect,y:cy+uy*mn},p2:{x:(cx+ux*mx)/aspect,y:cy+uy*mx}};
}
function ftStraighten(pts,aspect){
  var fit=ftLineFit(pts,aspect);
  if(!fit||fit.linearity<.86||fit.len<.12||fit.maxDev>.05)return null;
  var step=Math.PI/12,snapped=Math.round(fit.theta/step)*step;
  if(Math.abs(snapped-fit.theta)>.1)return[p1p(fit.p1),p1p(fit.p2)];
  var cx=(fit.p1.x+fit.p2.x)/2* (aspect||1),cy=(fit.p1.y+fit.p2.y)/2;
  var half=fit.len/2,ux=Math.cos(snapped),uy=Math.sin(snapped);
  return[p1p({x:(cx-ux*half)/(aspect||1),y:cy-uy*half}),p1p({x:(cx+ux*half)/(aspect||1),y:cy+uy*half})];
  function p1p(p){return{x:Math.min(1,Math.max(0,p.x)),y:Math.min(1,Math.max(0,p.y))};}
}
/*FT-END*/

var ftState={lostSince:0,lastPredAt:0,lmSm:ftLmMake(),fingers:[]};
/* 指ごとの状態（複数指同時描画）: 人差し指は既存リング、他は小リングを生成 */
FT_FINGERS.forEach(function(def,idx){
  var ringEl=ring;
  if(idx>0){
    ringEl=document.createElement('div');
    ringEl.className='finger-ring finger-ring-sub';ringEl.hidden=true;
    ringEl.setAttribute('aria-hidden','true');stage.appendChild(ringEl);
  }
  ftState.fingers.push({key:def.key,label:def.label,base:def.base,tipIdx:def.tip,
    seg:ftSegMake(),f:ftMake(),tip:ftTipMake(),stroke:null,lastPt:null,ringEl:ringEl,predMoved:0});
});
ftState.f=ftState.fingers[0].f;ftState.seg=ftState.fingers[0].seg;ftState.tip=ftState.fingers[0].tip;
function syncFingerAlias(){fingerStroke=ftState.fingers[0].stroke;
  ftState.f=ftState.fingers[0].f;ftState.seg=ftState.fingers[0].seg;ftState.tip=ftState.fingers[0].tip;}
function hideFingerRings(){ftState.fingers.forEach(function(fs){fs.ringEl.hidden=true;fs.ringEl.style.opacity='';});}
function resetFingerStates(dropStrokes){
  ftState.fingers.forEach(function(fs){
    fs.seg=ftSegMake();fs.f=ftMake();ftTipReset(fs.tip);fs.lastPt=null;fs.predMoved=0;
    if(dropStrokes)fs.stroke=null;
  });
  ftState.lostSince=0;ftState.lmSm=ftLmMake();syncFingerAlias();
}
/* 描き終わりHUD: 描き足しできることと誕生ボタンの両方を明示 */
function hudAfterStroke(){
  hud.innerHTML='描けました。<b>指を伸ばすと描き足せます</b>（別の線になります）。終わったら<b>「✨ キャラ誕生！」</b>';
}
/* 距離バッジ: 手の大きさから推定し、近すぎ/遠すぎの時だけ出す（EMA＋ヒステリシスでチラつき防止） */
var distHintEl=document.getElementById('distHint'),distSpanEma=0,distState='ok';
function updateDistHint(lm,va){
  if(!distHintEl)return;
  if(!lm){distHintEl.hidden=true;distSpanEma=0;distState='ok';return;}
  var d=ftDistanceHint(lm,va);if(!d)return;
  distSpanEma=distSpanEma?distSpanEma*.8+d.span*.2:d.span;
  var span=distSpanEma,cm=Math.round(8.65/span);
  if(distState==='near'&&span<.225)distState='ok';
  else if(distState==='far'&&span>.155)distState='ok';
  else if(span>.24)distState='near';
  else if(span<.14)distState='far';
  if(distState==='ok'){distHintEl.hidden=true;return;}
  distHintEl.hidden=false;
  distHintEl.textContent=distState==='near'
    ?'📏 近すぎかも（約'+cm+'cm）。ピントが合う40〜60cmまで離してね'
    :'📏 遠すぎかも（約'+cm+'cm）。スマホから40〜60cmまで近づけてね';
}
function onHands(res){
  if(!active)return;
  var lm=res.multiHandLandmarks&&res.multiHandLandmarks[0];
  var now=performance.now();
  if(!lm){
    /* 検出ロス: 600ms猶予＋速度減衰の予測継続（最大450ms・累計0.10まで） */
    var anyStroke=ftState.fingers.some(function(fs,idx){return ftFingerEnabled(idx,fingerCount)&&!!fs.stroke;});
    if(anyStroke&&!ftState.lostSince){ftState.lostSince=now;ftState.lastPredAt=now;
      ftState.fingers.forEach(function(fs){fs.predMoved=0;});}
    if(anyStroke&&now-ftState.lostSince<FT_LOST_GRACE_MS){
      var elapsed=now-ftState.lostSince,dtMs=now-ftState.lastPredAt;ftState.lastPredAt=now;
      var appended=false;
      ftState.fingers.forEach(function(fs,idx){
        if(!ftFingerEnabled(idx,fingerCount)){fs.ringEl.hidden=true;return;}
        fs.ringEl.style.opacity='.35';
        var pt=ftPredictStep(fs,elapsed,dtMs);
        if(pt){fs.stroke.pts.push(pt);fs.lastPt=pt;appended=true;
          fs.ringEl.hidden=false;fs.ringEl.style.left=(pt.x*100)+'%';fs.ringEl.style.top=(pt.y*100)+'%';}
      });
      if(appended)redraw();
      return;
    }
    hideFingerRings();updateDistHint(null);
    var kept=finishAllFingerStrokes();
    resetFingerStates(true);
    current=null;redraw();notifyState();
    if(kept)hudAfterStroke();
    else if(!strokes.length&&hud.textContent.indexOf('手のひらをカメラに向けて')<0)
      hud.innerHTML='✋ <b>手のひらをカメラに向けて指を伸ばしてね</b>';
    return;
  }
  if(hud.textContent.indexOf('手のひらをカメラに向けて')>=0)
    hud.innerHTML='☝️ <b>なぞると描けます。端まで描けるので中央で動かしてOK。'+(fingerCount>1?'複数指でも一気に描けます':'人差し指だけにフォーカスしています')+'</b>';
  var wasLost=ftState.lostSince>0;
  ftState.lostSince=0;
  /* 骨格平滑化→指先吸着補正（全指） */
  lm=ftLmSmooth(ftState.lmSm,lm,now);
  var fix=ftTipFix(ftState.tip,lm,now);lm=fix.lm;
  for(var fi=1;fi<Math.min(fingerCount,ftState.fingers.length);fi++){
    var fsx=ftState.fingers[fi];
    lm=ftTipFix(fsx.tip,lm,now,fsx.base).lm;
  }
  var mirror=window.__kakiFacing==='user';
  var asp=stage.clientWidth/Math.max(1,stage.clientHeight);
  var va=video.videoWidth/Math.max(1,video.videoHeight);
  updateDistHint(lm,va);
  ftState.fingers.forEach(function(fs,idx){
    if(!ftFingerEnabled(idx,fingerCount)){fs.ringEl.hidden=true;return;}
    var tip=lm[fs.tipIdx];
    var rawX=mirror?1-tip.x:tip.x,rawY=tip.y;
    /* cover補正＋ゲイン: 中央80%の動きで端まで届く。端ではクランプして張り付く */
    var mapped=ftMapStage(rawX,rawY,va,asp,fingerGain);
    var lastStrokePt=fs.stroke&&fs.stroke.pts.length?fs.stroke.pts[fs.stroke.pts.length-1]:null;
    var step=ftSegStep(fs.seg,lm,mapped,
      {hasStroke:!!fs.stroke,lastStrokePt:lastStrokePt,wasLost:wasLost,base:fs.base});
    if(step.resetFilter)fs.f=ftMake();
    var pt=ftFilter(fs.f,mapped.x,mapped.y,now);
    var x=ftClamp01(pt.x),y=ftClamp01(pt.y);
    fs.ringEl.hidden=false;fs.ringEl.style.opacity='';
    fs.ringEl.style.left=(x*100)+'%';fs.ringEl.style.top=(y*100)+'%';
    fs.ringEl.classList.toggle('drawing',step.drawing);
    if(idx===0){ring.style.left=(x*100)+'%';ring.classList.toggle('drawing',step.drawing);}
    if(step.finish&&fs.stroke){
      if(finishFingerStroke(fs)){hudAfterStroke();notifyState();}
      redraw();
    }
    if(step.append){
      if(!fs.stroke){fs.stroke={color:color,width:+widthRange.value,pts:[],finger:true,fingerKey:fs.key};}
      var pts=fs.stroke.pts,last=pts[pts.length-1];
      if(wasLost&&!step.cut&&last&&Math.hypot(x-last.x,y-last.y)<FT_LOST_CONNECT)
        pts.push({x:(last.x+x)/2,y:(last.y+y)/2});
      if(!last||Math.hypot(x-last.x,y-last.y)>.0018){
        pts.push({x:x,y:y});if(idx===0)current=fs.stroke;
        if(pts.length===2)notifyState();redraw();
      }
    }
    fs.lastPt={x:x,y:y};
  });
  syncFingerAlias();
}
window.Kakiugoku={
  activate:function(){active=true;resize();canvas.style.pointerEvents='auto';
    hud.innerHTML=strokes.length?'描いた線が残っています。<b>「✨ キャラ誕生！」</b>か、描き足そう':'✋ <b>手のひらをカメラに向けて指を伸ばしてね</b>';notifyState();
    if(window.__kakiStream&&window.__kakiStream())startHands();},
  deactivate:function(){active=false;canvas.style.pointerEvents='none';hideFingerRings();updateDistHint(null);},
  onCameraStart:function(){if(active)startHands();},
  onCameraStop:function(){hideFingerRings();updateDistHint(null);if(active)hud.innerHTML='✋ <b>手のひらをカメラに向けて指を伸ばしてね</b>';},
  blow:blow,
  hasDrawing:function(){return strokes.length>0||!!(current&&current.pts.length>1)||ftState.fingers.some(function(fs){return !!(fs.stroke&&fs.stroke.pts.length>1);});},
  born:function(){return born;},
  setFingerCount:setFingerCount,getFingerCount:function(){return fingerCount;},
  makeEvidence:function(cb){makeEvidence(cb);}
};
resize();
})();
