/* Octostock hub technical overlays - UI (Dave 12/11/2026). PAPER ONLY, read-only. Needs ta.js, KLineChart, OCTO.
   Intraday: EMA 9/21/50 ribbon, StochRSI pane w/ cross markers + 20/80 lines, prior-day H/L and 20-session swing H/L lines.
   Daily: KLine chart with the same + auto swing trendline. Market-trend card: NQ=F daily (QQQ fallback). */
(function(){
'use strict';
var O=window.OCTO, TA=window.OctoTA, esc=O.esc, fmtN=O.fmtN, pct=O.pct, cls=O.cls, dshort=O.dshort;
var COL={e9:'#36e39b',e21:'#ff5a6e',e50:'#ffd24a',k:'#4cc3ff',d:'#ffb547',up:'#36e39b',dn:'#ff5a6e',tx:'#8aa0b2',grid:'rgba(230,240,247,.07)'};
function ctTs(day,hm){ var g=Date.parse(day+'T'+hm+':00Z'); var p=new Intl.DateTimeFormat('en-US',{timeZone:'America/Chicago',hour12:false,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'}).formatToParts(new Date(g));
  var o={}; p.forEach(function(x){o[x.type]=x.value;}); var asCt=Date.UTC(+o.year,+o.month-1,+o.day,+o.hour%24,+o.minute); return g+(g-asCt); }
var sg=function(v,d){ return v==null||isNaN(v)?'—':(v>0?'+':v<0?'−':'')+Math.abs(v).toFixed(d==null?2:d)+'%'; };
var px=function(v){ return v==null?'—':fmtN(v,v>=1000?0:2); };
function kv(rows){ return '<div class="kvg wide">'+rows.filter(function(r){return r[1]!=null&&r[1]!=='';}).map(function(r){ return '<div class="kvc"><span>'+esc(r[0])+'</span><b class="num '+(r[2]||'')+'">'+r[1]+'</b></div>'; }).join('')+'</div>'; }
var REG=false;
function register(K){ if(REG) return; REG=true;
  K.registerIndicator({name:'OCTO_EMA',shortName:'EMA',series:'price',precision:2,figures:[{key:'e9',title:'EMA9: ',type:'line'},{key:'e21',title:'21: ',type:'line'},{key:'e50',title:'50: ',type:'line'}],
    calc:function(dl){ return dl.map(function(d){ var o={}; if(d.e9!=null)o.e9=d.e9; if(d.e21!=null)o.e21=d.e21; if(d.e50!=null)o.e50=d.e50; return o; }); }});
  K.registerIndicator({name:'OCTO_SRSI',shortName:'StochRSI 14·14·3·3',series:'normal',precision:1,minValue:0,maxValue:100,
    figures:[{key:'k',title:'K: ',type:'line'},{key:'d',title:'D: ',type:'line'},{key:'r80',title:'',type:'line'},{key:'r50',title:'',type:'line'},{key:'r20',title:'',type:'line'}],
    calc:function(dl){ return dl.map(function(d){ var o={}; if(d.k!=null){ o.k=d.k; o.r80=80; o.r50=50; o.r20=20; } if(d.dd!=null) o.d=d.dd; if(d.mk) o.mk=d.mk; return o; }); },
    draw:function(p){ var ctx=p.ctx, res=p.indicator.result||[], xa=p.xAxis, ya=p.yAxis, bw=(p.bounding&&p.bounding.width)||2000;
      for(var i=0;i<res.length;i++){ var r=res[i]; if(!r||!r.mk||r.k==null) continue; var x=xa.convertToPixel(i); if(x<-10||x>bw+10) continue; var y=ya.convertToPixel(r.k), up=r.mk==='buy';
        ctx.fillStyle=up?COL.up:COL.dn; ctx.beginPath(); if(up){ ctx.moveTo(x,y+4); ctx.lineTo(x-6,y+14); ctx.lineTo(x+6,y+14); } else { ctx.moveTo(x,y-4); ctx.lineTo(x-6,y-14); ctx.lineTo(x+6,y-14); } ctx.closePath(); ctx.fill(); }
      return false; }});
}
function styles(){ var up=COL.up, dn=COL.dn, tx=COL.tx, grid=COL.grid;
  return {grid:{horizontal:{color:grid},vertical:{color:grid}},
    candle:{bar:{upColor:up,downColor:dn,noChangeColor:'#8aa0b2',upBorderColor:up,downBorderColor:dn,upWickColor:up,downWickColor:dn},priceMark:{last:{upColor:up,downColor:dn,text:{color:'#05080c'}},high:{color:tx},low:{color:tx}},tooltip:{text:{color:tx}}},
    indicator:{lines:[{color:'#8b6cff',size:2}],tooltip:{text:{color:tx}},bars:[{upColor:'rgba(54,227,155,.35)',downColor:'rgba(255,90,110,.35)',noChangeColor:'rgba(138,160,178,.35)'}]},
    xAxis:{axisLine:{color:grid},tickText:{color:tx},tickLine:{color:grid}},yAxis:{axisLine:{color:grid},tickText:{color:tx},tickLine:{color:grid}},separator:{color:'rgba(230,240,247,.12)'},
    crosshair:{horizontal:{line:{color:'rgba(230,240,247,.4)'},text:{backgroundColor:'#1b2633'}},vertical:{line:{color:'rgba(230,240,247,.4)'},text:{backgroundColor:'#1b2633'}}}}; }
function emaStyles(){ return {lines:[{color:COL.e9,size:1.6},{color:COL.e21,size:1.6},{color:COL.e50,size:1.8}]}; }
function srsiStyles(){ return {lines:[{color:COL.k,size:1.6},{color:COL.d,size:1.6},{color:'rgba(255,90,110,.65)',size:1,style:'dashed',dashedValue:[4,4]},{color:'rgba(138,160,178,.4)',size:1,style:'dashed',dashedValue:[2,4]},{color:'rgba(54,227,155,.65)',size:1,style:'dashed',dashedValue:[4,4]}]}; }
function lineAt(ch,v,color,t0,dash){ if(v==null) return; ch.createOverlay({name:'horizontalStraightLine',lock:true,points:[{timestamp:t0,value:v}],styles:{line:{color:color,style:dash===false?'solid':'dashed',dashedValue:[3,6]}}}); }
function priorDay(T){ var d=(T.ta&&T.ta.daily)||[], day=T.bars&&T.bars.day; for(var i=d.length-1;i>=0;i--) if(d[i][0]<day) return d[i]; return null; }
// ---- intraday hooks (called from detail.js kInit) ----
function decorate(T,data){ if(!TA||!T.ta||!T.bars) return; var ti=TA.intraday(T.ta.warm,T.bars.bars); if(!ti||ti.e9.length!==data.length) return;
  var mk={}; ti.crosses.forEach(function(c){ mk[c.i]=c.t; });
  data.forEach(function(x,i){ x.e9=ti.e9[i]; x.e21=ti.e21[i]; x.e50=ti.e50[i]; x.k=ti.k[i]; x.dd=ti.d[i]; if(mk[i]) x.mk=mk[i]; }); T.__ti=ti; }
function attach(ch,K,T,data,H){ if(!TA||!T.ta||!data.length||data[0].e9===undefined) return; register(K);
  var t0=data[0].timestamp;
  ch.createIndicator({name:'OCTO_EMA',paneId:'candle_pane',styles:emaStyles()},true);
  ch.createIndicator({name:'OCTO_SRSI',styles:srsiStyles()},false,{height:96});
  var pd=priorDay(T); if(pd){ lineAt(ch,pd[2],'#4cc3ff',t0); lineAt(ch,pd[3],'#ff7fb2',t0); }
  var a=T.ta.daily&&T.ta.daily.length>=25?TA.analyze(T.ta.daily):null; if(a){ lineAt(ch,a.hi20,'rgba(139,108,255,.75)',t0); lineAt(ch,a.lo20,'rgba(139,108,255,.75)',t0); } }
function legendChip(c,t){ return '<span><i style="background:'+c+'"></i>'+t+'</span>'; }
function taLegend(T){ if(!T.ta) return ''; var pd=priorDay(T), a=T.ta.daily&&T.ta.daily.length>=25?TA.analyze(T.ta.daily):null, h='';
  h+=legendChip(COL.e9,'EMA 9')+legendChip(COL.e21,'EMA 21')+legendChip(COL.e50,'EMA 50');
  if(pd) h+=legendChip('#4cc3ff','prior high '+px(pd[2]))+legendChip('#ff7fb2','prior low '+px(pd[3]));
  if(a&&a.hi20!=null) h+=legendChip('#8b6cff','20-session high / low '+px(a.hi20)+' / '+px(a.lo20));
  h+='<span class="sub" style="margin:0">StochRSI 14·14·3·3: <b style="color:'+COL.up+'">▲ buy</b> = K crosses above D under 30 · <b style="color:'+COL.dn+'">▼ sell</b> = K crosses below D over 70 · lines at 20 / 50 / 80 · EMAs warm up on prior sessions</span>'; return h; }
// ---- daily card ----
function stateOf(a){ var tl=a.tl; if(a.stack==='bear'&&(!tl||tl.side==='below'||tl.kind==='up'&&a.px<(a.e50||0))) return ['Downtrend','dn']; if(a.stack==='bull'&&(!tl||tl.side==='above')) return ['Uptrend','up']; return ['Transition','am']; }
function trendRows(a){ var tl=a.tl, r=[];
  r.push(['EMA ribbon',a.stack==='bull'?'bullish stack 9>21>50':a.stack==='bear'?'bearish stack 9<21<50':'mixed',a.stack==='bull'?'pos':a.stack==='bear'?'neg':'amb']);
  r.push(['EMA 9 / 21 / 50',px(a.e9)+' / '+px(a.e21)+' / '+(a.e50!=null?px(a.e50):'n/a ('+a.n+' sessions)')]);
  r.push(['Price vs EMA 9 / 21 / 50',sg(a.vs.e9,1)+' · '+sg(a.vs.e21,1)+' · '+sg(a.vs.e50,1),a.vs.e21>0?'pos':'neg']);
  if(tl){ r.push(['Trendline',(tl.kind==='down'?'falling':'rising')+' · '+tl.side+' by '+Math.abs(tl.dist).toFixed(2)+'%',tl.side==='above'?'pos':'neg']);
    r.push(['Line today / anchors',px(tl.line)+' · '+dshort(tl.date1)+' → '+dshort(tl.date2)]);
    r.push(['Last close across line',tl.cross?('closed '+tl.cross.dir+' '+(tl.cross.ago===0?'today':tl.cross.ago+' session'+(tl.cross.ago>1?'s':'')+' ago')+(tl.brk?' · '+(tl.cross.dir==='up'?'breakout':'breakdown'):'')):'no close across it since the 2nd anchor',tl.brk?(tl.cross.dir==='up'?'pos':'neg'):'']); }
  else r.push(['Trendline','no clean swing line yet']);
  r.push(['StochRSI K / D',(a.k!=null?a.k.toFixed(1):'—')+' / '+(a.d!=null?a.d.toFixed(1):'—')+' · '+(a.zone||'—'),a.zone==='overbought'?'neg':a.zone==='oversold'?'pos':'']);
  r.push(['Last StochRSI cross',a.lastCross?(a.lastCross.t+' '+(a.lastCross.ago===0?'today':a.lastCross.ago+' sessions ago')):'none in window',a.lastCross?(a.lastCross.t==='buy'?'pos':'neg'):'']);
  r.push(['20-session high / low',px(a.hi20)+' / '+px(a.lo20)]); return r; }
function dailyCard(T){ var ta=T.ta; if(!ta||!ta.daily||ta.daily.length<25||!window.klinecharts||!TA) return ''; var a=TA.analyze(ta.daily); if(!a) return ''; var st=stateOf(a);
  return '<div class="trendhead"><span class="tag '+st[1]+'">'+st[0]+'</span><span class="sub" style="margin:0">'+esc(ta.src||'')+' · '+ta.n+' sessions</span></div>'+kv(trendRows(a))
   +'<div class="chartbox kbox" style="margin-top:10px"><div id="kDaily" class="kchart kdaily"></div><div class="readout">Pinch to zoom · drag to pan · touch for OHLC and indicator values</div></div>'
   +'<div class="legend">'+legendChip(COL.e9,'EMA 9')+legendChip(COL.e21,'EMA 21')+legendChip(COL.e50,'EMA 50')+legendChip(a.tl&&a.tl.kind==='up'?COL.up:COL.dn,'auto trendline (last two swing '+(a.tl&&a.tl.kind==='up'?'lows':'highs')+')')+legendChip('#8b6cff','20-session high / low')+'<span class="sub" style="margin:0">StochRSI markers: ▲ buy under 30, ▼ sell over 70 · daily candles are 5m-built for today</span></div>'; }
function dailyInit(T,D){ var K=window.klinecharts, el=document.getElementById('kDaily'); if(!K||!el||!TA) return null; register(K);
  var rows=T.ta.daily, a=TA.analyze(rows), sr=a.srsi, mk={}; a.crosses.forEach(function(c){ mk[c.i]=c.t; });
  var e9=a.s9, e21=a.s21, e50=a.s50;
  var data=rows.map(function(r,i){ return {timestamp:ctTs(r[0],'15:00'),open:r[1],high:r[2],low:r[3],close:r[4],e9:e9[i],e21:e21[i],e50:e50[i],k:sr.k[i],dd:sr.d[i],mk:mk[i]}; });
  var ch=K.init(el,{timezone:'America/Chicago',styles:styles()}); if(!ch) throw new Error('klinecharts init returned null');
  ch.setSymbol({ticker:(D.open||'TK')+'-D',pricePrecision:2,volumePrecision:0}); ch.setPeriod({type:'day',span:1});
  ch.setDataLoader({getBars:function(o){ o.callback(o.type==='init'?data:[],false); }});
  ch.createIndicator({name:'OCTO_EMA',paneId:'candle_pane',styles:emaStyles()},true);
  ch.createIndicator({name:'OCTO_SRSI',styles:srsiStyles()},false,{height:110});
  var t0=data[0].timestamp, tl=a.tl;
  lineAt(ch,a.hi20,'rgba(139,108,255,.8)',t0); lineAt(ch,a.lo20,'rgba(139,108,255,.8)',t0);
  if(tl){ var tc=tl.kind==='up'?COL.up:COL.dn;
    ch.createOverlay({name:'rayLine',lock:true,points:[{timestamp:ctTs(tl.date1,'15:00'),value:tl.y1},{timestamp:ctTs(tl.date2,'15:00'),value:tl.y2}],styles:{line:{color:tc,size:2,style:'dashed',dashedValue:[8,5]}}});
    if(tl.cross&&tl.cross.ago<=10){ var u=tl.cross.dir==='up'; ch.createOverlay({name:'simpleAnnotation',lock:true,extendData:(u?'CLOSE ABOVE LINE':'CLOSE BELOW LINE'),points:[{timestamp:data[tl.cross.i].timestamp,value:rows[tl.cross.i][4]}],styles:{text:{backgroundColor:u?COL.up:COL.dn,color:'#05080c'},line:{color:u?COL.up:COL.dn}}}); } }
  var rs=function(){ try{ ch.resize(); }catch(e){} }; var ob=window.ResizeObserver?new ResizeObserver(rs):null; if(ob) ob.observe(el);
  D.kd={el:el,ob:ob}; return ch; }
// ---- market trend card (main page) ----
function svgTrend(rows,a){ var N=Math.min(90,rows.length), off=rows.length-N, W=1000, H=300, P={l:58,r:14,t:10,b:20}, PH=H-P.t-P.b, OH=76, ph=PH-OH-8;
  var sl=function(arr){ return arr.slice(off); }, C=sl(rows.map(function(r){return r[4];})), hi=sl(rows.map(function(r){return r[2];})), lo=sl(rows.map(function(r){return r[3];}));
  var s9=sl(a.s9),s21=sl(a.s21),s50=sl(a.s50), tl=a.tl, vals=hi.concat(lo); [s9,s21,s50].forEach(function(s){ s.forEach(function(v){ if(v!=null) vals.push(v); }); });
  var tlv=function(i){ return tl?tl.val(i+off):null; }; if(tl){ vals.push(tlv(0),tlv(N-1)); }
  var mx=Math.max.apply(null,vals), mn=Math.min.apply(null,vals), pad=(mx-mn)*.04; mx+=pad; mn-=pad;
  var X=function(i){ return P.l+(i+.5)*(W-P.l-P.r)/N; }, Y=function(v){ return P.t+(mx-v)/(mx-mn)*ph; }, YO=function(v){ return P.t+ph+8+(100-v)/100*OH; };
  var g=''; for(var q=0;q<=3;q++){ var v=mn+(mx-mn)*q/3, y=Y(v); g+='<line x1="'+P.l+'" x2="'+(W-P.r)+'" y1="'+y+'" y2="'+y+'" class="gl"/><text class="ax" x="'+(P.l-6)+'" y="'+(y+4)+'" text-anchor="end">'+px(v)+'</text>'; }
  var path=function(arr,col,w,dash){ var d='',on=false; arr.forEach(function(v,i){ if(v==null){ on=false; return; } d+=(on?'L':'M')+X(i).toFixed(1)+' '+Y(v).toFixed(1); on=true; }); return d?'<path d="'+d+'" fill="none" stroke="'+col+'" stroke-width="'+w+'"'+(dash?' stroke-dasharray="'+dash+'"':'')+' stroke-linejoin="round"/>':''; };
  var cs=''; C.forEach(function(c,i){ var o=rows[i+off][1], up=c>=o, col=up?COL.up:COL.dn; cs+='<line x1="'+X(i)+'" x2="'+X(i)+'" y1="'+Y(hi[i])+'" y2="'+Y(lo[i])+'" stroke="'+col+'" stroke-width="1.2" opacity=".75"/><rect x="'+(X(i)-2.4)+'" y="'+Y(Math.max(o,c))+'" width="4.8" height="'+Math.max(1,Math.abs(Y(o)-Y(c)))+'" fill="'+col+'"/>'; });
  var t=''; if(tl){ var a0=Math.max(0,tl.i1-off), x0=a0, tcol=tl.kind==='up'?COL.up:COL.dn; t='<line x1="'+X(tl.i1-off)+'" y1="'+Y(tl.y1)+'" x2="'+X(N-1)+'" y2="'+Y(tl.val(N-1+off))+'" stroke="'+tcol+'" stroke-width="2" stroke-dasharray="8 5"/>'; if(tl.i1-off<0) t='<line x1="'+X(0)+'" y1="'+Y(tl.val(off))+'" x2="'+X(N-1)+'" y2="'+Y(tl.val(N-1+off))+'" stroke="'+tcol+'" stroke-width="2" stroke-dasharray="8 5"/>'; }
  var K=sl(a.srsi.k), Dd=sl(a.srsi.d), osc='<rect x="'+P.l+'" y="'+YO(100)+'" width="'+(W-P.l-P.r)+'" height="'+OH+'" fill="rgba(230,240,247,.02)"/>';
  [80,50,20].forEach(function(v){ osc+='<line x1="'+P.l+'" x2="'+(W-P.r)+'" y1="'+YO(v)+'" y2="'+YO(v)+'" stroke="'+(v===80?'rgba(255,90,110,.55)':v===20?'rgba(54,227,155,.55)':'rgba(138,160,178,.3)')+'" stroke-dasharray="4 4"/><text class="ax" x="'+(P.l-6)+'" y="'+(YO(v)+4)+'" text-anchor="end">'+v+'</text>'; });
  var op=function(arr,col){ var d='',on=false; arr.forEach(function(v,i){ if(v==null){ on=false; return; } d+=(on?'L':'M')+X(i).toFixed(1)+' '+YO(v).toFixed(1); on=true; }); return d?'<path d="'+d+'" fill="none" stroke="'+col+'" stroke-width="1.6"/>':''; };
  osc+=op(K,COL.k)+op(Dd,COL.d); a.crosses.forEach(function(c){ var i=c.i-off; if(i<0||K[i]==null) return; var x=X(i), y=YO(K[i]); osc+=c.t==='buy'?'<path d="M'+x+' '+(y+3)+'L'+(x-6)+' '+(y+12)+'L'+(x+6)+' '+(y+12)+'Z" fill="'+COL.up+'"/>':'<path d="M'+x+' '+(y-3)+'L'+(x-6)+' '+(y-12)+'L'+(x+6)+' '+(y-12)+'Z" fill="'+COL.dn+'"/>'; });
  var lbl='<text class="ax" x="'+X(0)+'" y="'+(H-4)+'" text-anchor="start">'+dshort(rows[off][0])+'</text><text class="ax" x="'+X(N-1)+'" y="'+(H-4)+'" text-anchor="end">'+dshort(rows[rows.length-1][0])+'</text>';
  return '<svg class="dchart" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Market trend chart">'+g+cs+path(s50,COL.e50,1.8)+path(s21,COL.e21,1.8)+path(s9,COL.e9,1.8)+t+osc+lbl+'</svg>'; }
function trend(F){ var el=document.getElementById('trendBody'); if(!el||!TA) return; var mt=F.market_trend, q=F.tickers&&F.tickers.QQQ, rows=mt&&mt.daily||(q&&q.ta&&q.ta.daily), sec=document.getElementById('s-trend');
  if(!rows||rows.length<25){ if(sec) sec.style.display='none'; return; } if(sec) sec.style.display='';
  var a=TA.analyze(rows); if(!a){ if(sec) sec.style.display='none'; return; } var st=stateOf(a), sym=mt?mt.symbol:'QQQ', prev=rows.length>1?rows[rows.length-2][4]:null, chg=prev?(a.px/prev-1)*100:null;
  document.getElementById('trendTitle').innerHTML='Market trend <em>'+esc(mt?mt.name+' · '+sym:'Nasdaq-100 (QQQ proxy)')+' · daily</em>';
  document.getElementById('trendMeta').textContent=(mt?mt.src:'QQQ daily')+(mt&&mt.asof?' · '+String(mt.asof).slice(11,16)+' CT':'');
  el.innerHTML='<div class="trendgrid"><div class="trendchart">'+svgTrend(rows,a)+'<div class="legend">'+legendChip(COL.e9,'EMA 9')+legendChip(COL.e21,'EMA 21')+legendChip(COL.e50,'EMA 50')+(a.tl?legendChip(a.tl.kind==='up'?COL.up:COL.dn,(a.tl.kind==='up'?'rising':'falling')+' trendline'):'')+legendChip(COL.k,'StochRSI K')+legendChip(COL.d,'D')+'<span class="sub" style="margin:0">last 90 sessions</span></div></div>'
   +'<div class="trendside"><div class="trendhead"><span class="tag '+st[1]+'" style="font-size:13px">'+st[0]+'</span><span class="num" style="font:600 20px var(--mono)">'+px(a.px)+'</span><span class="num '+cls(chg)+'">'+sg(chg)+'</span></div>'+kv(trendRows(a))+'</div></div>'; }
window.OctoTAUI={decorate:decorate,attach:attach,taLegend:taLegend,dailyCard:dailyCard,dailyInit:dailyInit,trend:trend};
})();
