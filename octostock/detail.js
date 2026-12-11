/* Octostock per-ticker detail sheet (Dave 11/30). Uses only data already in feed.json (F.tickers + book data). */
(function(){
const O=window.OCTO; const {$,esc,fmt$,fmtN,pct,cls,t5,dshort,ago,lineChart}=O;
const D = {open:null, exp:0, pushed:false};
const sgn = v => v==null||isNaN(v)?'':(v>0?'+':v<0?'−':'');
const num = (v,d=2)=> v==null||isNaN(v)?'—':sgn(v)+Math.abs(v).toFixed(d);
const big = v => v==null||isNaN(v)?'—':(Math.abs(v)>=1e9?(v/1e9).toFixed(2)+'B':Math.abs(v)>=1e6?(v/1e6).toFixed(1)+'M':Math.abs(v)>=1e3?(v/1e3).toFixed(1)+'K':String(Math.round(v)));
const slot = hm => { const [h,m]=hm.split(':').map(Number); return (h*60+m-510)/5; };   // 08:30 CT = 0
const ivp = v => v==null?'—':(v*100).toFixed(1)+'%';
function card(title, body, extra=''){ return body?`<section class="dcard ${extra}"><h3>${title}</h3>${body}</section>`:''; }
function kv(rows){ rows=rows.filter(r=>r[1]!=null&&r[1]!=='—'&&r[1]!==''); return rows.length?`<div class="kvg">${rows.map(([k,v,c])=>`<div class="kvc"><span>${esc(k)}</span><b class="num ${c||''}">${v}</b></div>`).join('')}</div>`:''; }

function intraday(T){
  if(window.klinecharts&&!D.kfail&&T.bars&&T.bars.bars&&T.bars.bars.length) return kIntraday(T);
  return intradaySvg(T);
}
function intradaySvg(T){
  const B=T.bars, S=T.stats; if(!B||!B.bars||!B.bars.length) return '';
  const bars=B.bars, vw=B.vwap||[], W=1000, H=460, P={l:62,r:16,t:16,b:26}, VH=70, PH=H-P.t-P.b-VH-10, N=78;
  const lv=[S.prev_close,S.or_high,S.or_low].filter(v=>v!=null);
  let mx=Math.max(...bars.map(b=>b[2]),...vw.filter(Boolean),...lv), mn=Math.min(...bars.map(b=>b[3]),...vw.filter(Boolean),...lv); const pad=(mx-mn)*.06||1; mx+=pad; mn-=pad;
  const X=i=>P.l+(i+.5)*(W-P.l-P.r)/N, Y=v=>P.t+(mx-v)/(mx-mn)*PH, bw=(W-P.l-P.r)/N*.62;
  let g=''; for(let k=0;k<=5;k++){ const v=mn+(mx-mn)*k/5,y=Y(v); g+=`<line x1="${P.l}" x2="${W-P.r}" y1="${y}" y2="${y}" class="gl"/><text class="ax" x="${P.l-8}" y="${y+4}" text-anchor="end">${v.toFixed(v>500?1:2)}</text>`; }
  ['08:30','09:30','10:30','11:30','12:30','13:30','14:30'].forEach(t=>{ const x=X(slot(t)); g+=`<line x1="${x}" x2="${x}" y1="${P.t}" y2="${H-P.b}" class="gl v"/><text class="ax" x="${x}" y="${H-8}" text-anchor="middle">${t}</text>`; });
  let o='';
  if(S.or_high!=null&&S.or_low!=null){ o+=`<rect x="${P.l}" width="${W-P.l-P.r}" y="${Y(S.or_high)}" height="${Math.max(1,Y(S.or_low)-Y(S.or_high))}" fill="#3ff5d0" opacity=".07"/><line x1="${P.l}" x2="${W-P.r}" y1="${Y(S.or_high)}" y2="${Y(S.or_high)}" stroke="#3ff5d0" stroke-opacity=".5" stroke-dasharray="6 5"/><line x1="${P.l}" x2="${W-P.r}" y1="${Y(S.or_low)}" y2="${Y(S.or_low)}" stroke="#3ff5d0" stroke-opacity=".5" stroke-dasharray="6 5"/><text class="lb" x="${W-P.r-4}" y="${Y(S.or_high)-5}" text-anchor="end" fill="#3ff5d0">OR high ${fmtN(S.or_high)}</text><text class="lb" x="${W-P.r-4}" y="${Y(S.or_low)+15}" text-anchor="end" fill="#3ff5d0">OR low ${fmtN(S.or_low)}</text>`; }
  if(S.prev_close!=null){ const y=Y(S.prev_close); o+=`<line x1="${P.l}" x2="${W-P.r}" y1="${y}" y2="${y}" stroke="#ffb547" stroke-dasharray="2 4"/><text class="lb" x="${P.l+6}" y="${y-5}" fill="#ffb547">prior close ${fmtN(S.prev_close)}${S.gap_pct!=null?` · gap ${pct(S.gap_pct,2)}`:''}</text>`; }
  const vmax=Math.max(...bars.map(b=>b[5]))||1; let c='', v='';
  bars.forEach((b,i0)=>{ const i=slot(b[0]), x=X(i), up=b[4]>=b[1], col=up?'#36e39b':'#ff5a6e';
    c+=`<line x1="${x}" x2="${x}" y1="${Y(b[2])}" y2="${Y(b[3])}" stroke="${col}" stroke-width="1.3"/><rect x="${x-bw/2}" y="${Y(Math.max(b[1],b[4]))}" width="${bw}" height="${Math.max(1.2,Math.abs(Y(b[1])-Y(b[4])))}" fill="${col}" ${up?'fill-opacity=".85"':''}/>`;
    const vh=Math.max(2,b[5]/vmax*VH); v+=`<rect x="${x-bw/2}" y="${H-P.b-vh}" width="${bw}" height="${vh}" fill="${b[6]?'#4cc3ff':(up?'#36e39b':'#ff5a6e')}" opacity="${b[6]?.6:.35}"/>`; });
  const nIex=bars.filter(b=>b[6]).length;
  let li=-1; const vp=bars.map((b,i)=>{ if(vw[i]==null) return ''; const s=`${li<0?'M':'L'}${X(slot(b[0])).toFixed(1)} ${Y(vw[i]).toFixed(1)}`; li=i; return s; }).join(' ');
  const vext=(li>=0&&li<bars.length-1&&S.vwap!=null)?`<path d="M${X(slot(bars[li][0])).toFixed(1)} ${Y(vw[li]).toFixed(1)} L${X(slot(bars[bars.length-1][0])).toFixed(1)} ${Y(S.vwap).toFixed(1)}" fill="none" stroke="#8b6cff" stroke-width="2" stroke-dasharray="4 4"/>`:'';
  const fl=(T.flags||[]).map(f=>{ const hm=(f.bar||f.ts||'').slice(11,16); if(!hm) return ''; const i=slot(hm); const up=/UP|RECLAIM|ABOVE/.test(f.flag); const y=up?Y(f.price||mn)+16:Y(f.price||mx)-16; const x=X(i);
    return `<path d="M${x-6} ${up?y+7:y-7} L${x+6} ${up?y+7:y-7} L${x} ${up?y-4:y+4} Z" fill="${up?'#36e39b':'#ff5a6e'}" stroke="#05080c"/>`; }).join('');
  const last=bars[bars.length-1]; const ly=Y(last[4]);
  return `<div class="chartbox" data-n="${bars.length}"><svg class="ichart" viewBox="0 0 ${W} ${H}" data-pl="${P.l}" data-pr="${P.r}">${g}${o}${v}${c}<path d="${vp}" fill="none" stroke="#8b6cff" stroke-width="2.2"/>${vext}${fl}<line x1="${P.l}" x2="${W-P.r}" y1="${ly}" y2="${ly}" stroke="#e6f0f7" stroke-opacity=".25"/><rect x="${W-P.r-74}" y="${ly-11}" width="72" height="22" rx="5" fill="#e6f0f7"/><text x="${W-P.r-38}" y="${ly+5}" text-anchor="middle" class="lbk">${fmtN(last[4])}</text><g class="xh" style="display:none"><line class="xv" y1="${P.t}" y2="${H-P.b}" stroke="#e6f0f7" stroke-opacity=".4"/></g></svg>
    <div class="readout" id="dReadout">Touch the chart for OHLC · ${bars.length} bars to ${esc(last[0])} CT</div></div>
    <div class="legend"><span><i style="background:#8b6cff"></i>VWAP ${fmtN(S.vwap)}</span><span><i style="background:#3ff5d0"></i>opening range</span><span><i style="background:#ffb547"></i>prior close</span><span><i class="tri"></i>tape flags</span>${nIex?`<span><i style="background:#4cc3ff"></i>last ${nIex} bars IEX-only volume (SIP is 15-min delayed); VWAP dashed to Tape Reader's live VWAP</span>`:''}<span class="sub" style="margin:0">5m RTH bars · ${esc(B.day)}</span></div>`;
}

/* ---- KLineChart 10.1.1 (vendored, Apache-2.0) intraday view. Display only; falls back to intradaySvg on any error. ---- */
function ctTs(day,hm){ // CT wall time -> epoch ms (handles CST/CDT)
  const g=Date.parse(`${day}T${hm}:00Z`); const p=new Intl.DateTimeFormat('en-US',{timeZone:'America/Chicago',hour12:false,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'}).formatToParts(new Date(g));
  const o={}; p.forEach(x=>o[x.type]=x.value); const asCt=Date.UTC(+o.year,+o.month-1,+o.day,+o.hour%24,+o.minute); return g+(g-asCt); }
function isoTs(s){ if(!s) return null; if(/[zZ]|[+-]\d\d:?\d\d$/.test(s)) return Date.parse(s); const m=String(s).match(/^(\d{4}-\d\d-\d\d)[T ](\d\d:\d\d)/); return m?ctTs(m[1],m[2]):null; }
function staleBars(S){ return S&&S.bar_age_s!=null&&S.bar_age_s>420; }
function kMarks(T){ // entry / stop / target / time-exit for plans touching today's session
  const B=T.bars, d0=ctTs(B.day,'08:30'), d1=ctTs(B.day,'15:00'), out=[];
  (T.plans||[]).forEach(p=>{ const fe=isoTs(p.filled_at), te=isoTs(p.time_exit);
    if(fe&&fe>=d0&&fe<=d1) out.push({ts:fe,kind:'entry',text:`entry ${p.entry_kind||''} ${p.entry_px!=null?fmtN(p.entry_px):''}${p.tp!=null?` · TP ${fmtN(p.tp)}`:''}${p.stop!=null?` · stop ${fmtN(p.stop)}`:''}`});
    if(te&&te>=d0&&te<=d1) out.push({ts:te,kind:'texit',text:`time exit ${esc(String(p.time_exit).slice(11,16))} CT`}); });
  return out; }
function kIntraday(T){
  const S=T.stats||{}, B=T.bars, bars=B.bars, last=bars[bars.length-1], nIex=bars.filter(b=>b[6]).length, st=staleBars(S), mk=kMarks(T);
  const stops=(T.plans||[]).filter(p=>p.status!=='closed'&&(p.stop!=null||p.tp!=null||p.stop_note));
  return `<div class="chartbox kbox${st?' stale':''}" data-n="${bars.length}">${st?`<div class="kstale">Stale bars · last bar ${ago(S.bar_age_s)} old</div>`:''}<div id="kChart" class="kchart"></div>
    <div class="readout" id="dReadout">Pinch to zoom · drag to pan · touch for OHLC · ${bars.length} bars to ${esc(last[0])} CT · ${esc(String(B.feed||'IEX').toUpperCase())}</div></div>
    <div class="legend"><span><i style="background:#8b6cff"></i>VWAP ${fmtN(S.vwap)}</span><span><i style="background:#3ff5d0"></i>opening range</span><span><i style="background:#ffb547"></i>prior close</span>${window.OctoTAUI?OctoTAUI.taLegend(T):''}<span><i class="tri"></i>tape flags</span>${mk.map(m=>`<span><i style="background:${m.kind==='entry'?'#e6f0f7':'#ffb547'}"></i>${m.text}</span>`).join('')}${stops.map(p=>`<span class="sub" style="margin:0">${esc(p.plan_id)}: ${p.stop!=null?`stop ${fmtN(p.stop)} `:''}${p.tp!=null?`target ${fmtN(p.tp)} `:''}(option premium)</span>`).join('')}${nIex?`<span><i style="background:#4cc3ff"></i>last ${nIex} bars IEX-only volume (SIP is 15-min delayed)</span>`:''}<span class="sub" style="margin:0">5m RTH bars · ${esc(B.day)} · data: ${esc(String(B.feed||'IEX').toUpperCase())} · KLineChart</span></div>`;
}
let VWAP_REG=false;
function kInit(T){
  const K=window.klinecharts, el=document.getElementById('kChart'); if(!K||!el) return null;
  const S=T.stats||{}, B=T.bars, vw=B.vwap||[];
  const data=B.bars.map((b,i)=>({timestamp:ctTs(B.day,b[0]),open:b[1],high:b[2],low:b[3],close:b[4],volume:b[5],vwap:vw[i]!=null?vw[i]:(i===B.bars.length-1&&S.vwap!=null?S.vwap:null),iex:!!b[6]}));
  try{ if(window.OctoTAUI) OctoTAUI.decorate(T,data); }catch(e){ console.warn('ta decorate',e); }
  if(!VWAP_REG){ K.registerIndicator({name:'OCTO_VWAP',shortName:'VWAP',series:'price',precision:2,figures:[{key:'v',title:'VWAP: ',type:'line'}],calc:dl=>dl.map(d=>d.vwap!=null?{v:d.vwap}:{})}); VWAP_REG=true; }
  const up='#36e39b', dn='#ff5a6e', grid='rgba(230,240,247,.07)', tx='#8aa0b2';
  const ch=K.init(el,{timezone:'America/Chicago',styles:{
    grid:{horizontal:{color:grid},vertical:{color:grid}},
    candle:{bar:{upColor:up,downColor:dn,noChangeColor:'#8aa0b2',upBorderColor:up,downBorderColor:dn,upWickColor:up,downWickColor:dn},
      priceMark:{last:{upColor:up,downColor:dn,text:{color:'#05080c'}},high:{color:tx},low:{color:tx}},tooltip:{text:{color:tx}}},
    indicator:{lines:[{color:'#8b6cff',size:2}],tooltip:{text:{color:tx}},bars:[{upColor:'rgba(54,227,155,.35)',downColor:'rgba(255,90,110,.35)',noChangeColor:'rgba(138,160,178,.35)'}]},
    xAxis:{axisLine:{color:grid},tickText:{color:tx},tickLine:{color:grid}},yAxis:{axisLine:{color:grid},tickText:{color:tx},tickLine:{color:grid}},
    separator:{color:'rgba(230,240,247,.12)'},crosshair:{horizontal:{line:{color:'rgba(230,240,247,.4)'},text:{backgroundColor:'#1b2633'}},vertical:{line:{color:'rgba(230,240,247,.4)'},text:{backgroundColor:'#1b2633'}}}}});
  if(!ch) throw new Error('klinecharts init returned null');
  ch.setSymbol({ticker:D.open||'TK',pricePrecision:2,volumePrecision:0}); ch.setPeriod({type:'minute',span:5});
  ch.setDataLoader({getBars:({type,callback})=>{ callback(type==='init'?data:[],false); }});
  ch.createIndicator({name:'OCTO_VWAP',paneId:'candle_pane'},true); ch.createIndicator({name:'VOL',calcParams:[]});
  const t0=data[0].timestamp, t1=data[data.length-1].timestamp, H=(v,c,lbl,dash)=>v!=null&&ch.createOverlay({name:'horizontalStraightLine',lock:true,points:[{timestamp:t0,value:v}],styles:{line:{color:c,style:dash?'dashed':'solid',dashedValue:[6,5]}}});
  H(S.prev_close,'#ffb547','prior close',true); H(S.or_high,'rgba(63,245,208,.6)','OR high',true); H(S.or_low,'rgba(63,245,208,.6)','OR low',true);
  try{ if(window.OctoTAUI) OctoTAUI.attach(ch,K,T,data,H); }catch(e){ console.warn('ta attach',e); }
  (T.flags||[]).forEach(f=>{ const ts=isoTs(f.bar||f.ts); if(!ts||f.price==null) return; const u=/UP|RECLAIM|ABOVE/.test(f.flag);
    ch.createOverlay({name:'simpleAnnotation',lock:true,extendData:String(f.flag).slice(0,18),points:[{timestamp:Math.min(Math.max(ts,t0),t1),value:f.price}],styles:{text:{backgroundColor:u?up:dn,color:'#05080c'},line:{color:u?up:dn}}}); });
  kMarks(T).forEach(m=>{ if(m.ts>t1+300000) return; const near=data.reduce((a,d)=>Math.abs(d.timestamp-m.ts)<Math.abs(a.timestamp-m.ts)?d:a,data[0]); ch.createOverlay({name:'verticalStraightLine',lock:true,points:[{timestamp:near.timestamp,dataIndex:data.indexOf(near),value:S.last||0}],styles:{line:{color:m.kind==='entry'?'#e6f0f7':'#ffb547',style:'dashed',dashedValue:[4,4]}}}); });
  const ro=document.getElementById('dReadout');
  ch.subscribeAction('onCrosshairChange',c=>{ const k=c&&c.kLineData; if(!k||!ro) return; const hm=new Date(k.timestamp).toLocaleTimeString('en-US',{timeZone:'America/Chicago',hour:'2-digit',minute:'2-digit',hour12:false});
    ro.innerHTML=`<b>${hm}</b> O ${fmtN(k.open)} H ${fmtN(k.high)} L ${fmtN(k.low)} C <b class="${k.close>=k.open?'pos':'neg'}">${fmtN(k.close)}</b> · vol ${big(k.volume)}${k.vwap!=null?` · vwap ${fmtN(k.vwap)}`:''}${k.iex?' · IEX':''}`; });
  const rs=()=>{ try{ ch.resize(); }catch(e){} }; const ob=window.ResizeObserver?new ResizeObserver(rs):null; if(ob) ob.observe(el);
  window.addEventListener('orientationchange',()=>setTimeout(rs,250)); window.addEventListener('resize',rs);
  D.kc={el,ob}; return ch;
}
function kDispose(){ if(D.kd){ try{ D.kd.ob&&D.kd.ob.disconnect(); window.klinecharts.dispose(D.kd.el); }catch(e){} D.kd=null; } if(D.kc){ try{ D.kc.ob&&D.kc.ob.disconnect(); window.klinecharts.dispose(D.kc.el); }catch(e){} D.kc=null; } }
function daily(T){
  const B=T.bars; if(!B||!B.daily||B.daily.length<3) return '';
  const d=B.daily, W=1000, H=300, P={l:62,r:16,t:14,b:26}, VH=46, PH=H-P.t-P.b-VH-8;
  let mx=Math.max(...d.map(x=>x[2])), mn=Math.min(...d.map(x=>x[3])); const pad=(mx-mn)*.05; mx+=pad; mn-=pad;
  const n=d.length, X=i=>P.l+(i+.5)*(W-P.l-P.r)/n, Y=v=>P.t+(mx-v)/(mx-mn)*PH, bw=(W-P.l-P.r)/n*.6, vmax=Math.max(...d.map(x=>x[5]))||1;
  let g=''; for(let k=0;k<=4;k++){ const v=mn+(mx-mn)*k/4,y=Y(v); g+=`<line x1="${P.l}" x2="${W-P.r}" y1="${y}" y2="${y}" class="gl"/><text class="ax" x="${P.l-8}" y="${y+4}" text-anchor="end">${v.toFixed(v>500?0:2)}</text>`; }
  let c=''; d.forEach((x,i)=>{ const up=x[4]>=x[1], col=up?'#36e39b':'#ff5a6e', X0=X(i);
    c+=`<line x1="${X0}" x2="${X0}" y1="${Y(x[2])}" y2="${Y(x[3])}" stroke="${col}" stroke-width="1.4"/><rect x="${X0-bw/2}" y="${Y(Math.max(x[1],x[4]))}" width="${bw}" height="${Math.max(1.2,Math.abs(Y(x[1])-Y(x[4])))}" fill="${col}"/><rect x="${X0-bw/2}" y="${H-P.b-x[5]/vmax*VH}" width="${bw}" height="${x[5]/vmax*VH}" fill="${col}" opacity=".3"/>`;
    if(i%5===0||i===n-1) c+=`<text class="ax" x="${X0}" y="${H-8}" text-anchor="middle">${dshort(x[0])}</text>`; });
  // 20-session SMA of closes where computable
  const sm=d.map((x,i)=>i>=9?d.slice(Math.max(0,i-19),i+1).reduce((a,y)=>a+y[4],0)/Math.min(20,i+1):null);
  const sp=sm.map((v,i)=>v==null?'':`${sm[i-1]==null?'M':'L'}${X(i).toFixed(1)} ${Y(v).toFixed(1)}`).join(' ');
  return `<svg class="dchart" viewBox="0 0 ${W} ${H}">${g}${c}<path d="${sp}" fill="none" stroke="#4cc3ff" stroke-width="1.8" stroke-dasharray="5 4"/></svg><div class="legend"><span><i style="background:#4cc3ff"></i>SMA (up to 20 sessions)</span><span class="sub" style="margin:0">${n} sessions built from 5m RTH bars (IEX volume) · ATR14 ${fmtN(T.stats.atr14)}</span></div>`;
}
function stats(T){
  const S=T.stats||{}, ch=T.chain||{};
  return kv([['Last',fmtN(S.last)],['Change',`${num(S.chg)} (${pct(S.chg_pct)})`,cls(S.chg_pct)],['Prior close',fmtN(S.prev_close)],['Open',fmtN(S.open)],['Day high',fmtN(S.day_high)],['Day low',fmtN(S.day_low)],
    ['Day range',S.range_pct!=null?S.range_pct.toFixed(2)+'%':null],['Gap',S.gap_pct!=null?pct(S.gap_pct):null,cls(S.gap_pct)],['VWAP',fmtN(S.vwap)],['vs VWAP',S.vwap_dist_pct!=null?pct(S.vwap_dist_pct):null,cls(S.vwap_dist_pct)],
    ['ATR14',fmtN(S.atr14)],['Move / ATR',S.move_atr!=null?num(S.move_atr)+'×':null,cls(S.move_atr)],['OR high',fmtN(S.or_high)],['OR low',fmtN(S.or_low)],['ORB state',S.orb_state?esc(S.orb_state):null],
    ['Fractal high',fmtN(S.fractal_high)],['Fractal low',fmtN(S.fractal_low)],['Pre-mkt high',fmtN(S.pre_high)],['Pre-mkt low',fmtN(S.pre_low)],
    ['Volume (5m bars)',S.vol_iex?big(S.vol_iex):null],['Volume (CBOE)',S.vol_cboe?big(S.vol_cboe):null],['IV30',S.iv30!=null?S.iv30.toFixed(1)+'%':null],['IV30 Δ',S.iv30_change!=null?num(S.iv30_change)+' pts':null,cls(-(S.iv30_change||0))],['Bar age',S.bar_age_s!=null?ago(S.bar_age_s):null]])
    + `<div class="sub" style="margin-top:8px">Prior close source: ${esc(S.prev_close_src||'—')}. ATR14 from daily ranges built out of 5m bars.</div>`;
}
function chain(T){
  const C=T.chain; if(!C||!C.expiries||!C.expiries.length) return '';
  const E=C.expiries[Math.min(D.exp,C.expiries.length-1)];
  const seg=`<div class="seg" id="dExp">${C.expiries.map((e,i)=>`<button data-i="${i}" class="${i===Math.min(D.exp,C.expiries.length-1)?'on':''}">${dshort(e.exp)} · ${e.dte}d</button>`).join('')}</div>`;
  const leg=(n,x)=>x?`<div class="atm"><div class="h"><b>${n}</b> ${fmtN(E.atm,E.atm%1?1:0)}</div>${kv([['Bid',fmtN(x.bid)],['Ask',fmtN(x.ask)],['Mid',fmtN(x.mid,3)],['IV',x.iv?ivp(x.iv):null],['Delta',x.delta!=null?x.delta.toFixed(2):null],['OI',x.oi!=null?big(x.oi):null],['Vol',x.vol!=null?big(x.vol):null]])}</div>`:'';
  const top=kv([['Spot',fmtN(C.spot)],['ATM strike',fmtN(E.atm,E.atm%1?1:0)],['Straddle',fmtN(E.straddle)],['Implied move',E.implied_move_pct!=null?`±${E.implied_move_pct.toFixed(2)}% (±${fmtN(E.straddle)})`:null],
    ['Call OI',E.call_oi?big(E.call_oi):null],['Put OI',E.put_oi?big(E.put_oi):null],['P/C OI',E.pc_oi!=null?E.pc_oi.toFixed(2):null,E.pc_oi>1?'neg':'pos'],['P/C volume',E.pc_vol!=null?E.pc_vol.toFixed(2):null,E.pc_vol>1?'neg':'pos'],
    ['Call vol',E.call_vol?big(E.call_vol):null],['Put vol',E.put_vol?big(E.put_vol):null],['IV30',C.iv30!=null?C.iv30.toFixed(1)+'%':null]]);
  const L=E.ladder||[], omax=Math.max(1,...L.flatMap(r=>[r[1]&&r[1].oi||0,r[2]&&r[2].oi||0]));
  const cell=(x,side)=>x?`<td class="n">${fmtN(x.bid)}</td><td class="n">${fmtN(x.ask)}</td><td class="n">${x.iv?ivp(x.iv):'—'}</td><td class="n oi ${side}"><i style="width:${(x.oi||0)/omax*100}%"></i><span>${x.oi!=null?big(x.oi):'—'}</span></td>`:'<td></td><td></td><td></td><td></td>';
  const lad=L.length?`<div class="tablewrap ladder"><table><tr><th class="n">C bid</th><th class="n">C ask</th><th class="n">C IV</th><th class="n">C OI</th><th class="c">strike</th><th class="n">P bid</th><th class="n">P ask</th><th class="n">P IV</th><th class="n">P OI</th></tr>${L.map(r=>`<tr class="${r[0]===E.atm?'atmrow':''}">${cell(r[1],'c')}<td class="c k ${r[0]<C.spot?'itmc':'itmp'}"><b>${fmtN(r[0],r[0]%1?1:0)}</b></td>${cell(r[2],'p')}</tr>`).join('')}</table></div>`:'';
  return `${seg}${top}<div class="atms">${leg('ATM call',E.call)}${leg('ATM put',E.put)}</div><h4>Strike ladder · ${dshort(E.exp)} (${E.dte}d)</h4>${lad}<div class="sub" style="margin-top:8px">${esc(C.source)} · slot ${esc(C.slot)} CT ${esc(dshort(C.slot_day.replace(/(\d{4})(\d\d)(\d\d)/,'$1-$2-$3')))} · captured ${esc(t5(C.captured_ct))}. Snapshot, not live.</div>`;
}
const flagCls=f=>/UP|RECLAIM|ABOVE/.test(f)?'pos':/DOWN|LOSS|FAIL|BELOW/.test(f)?'neg':'';
function trades(T){
  const tr=T.trades||{}; let h='';
  [['mav','Maverick paper book'],['ledger','Closed ledger (all classes)']].forEach(([k,name])=>{ const b=tr[k]; if(!b) return; const s=b.stats||{};
    h+=`<div class="book"><div class="h"><b>${name}</b><span class="num ${cls(s.total)}">${fmt$(s.total,2)}</span></div>${kv([['Trades',s.n],['Win rate',s.win_rate!=null?s.win_rate.toFixed(0)+'%':null],['Profit factor',s.pf!=null?s.pf.toFixed(2):null],['Expectancy',fmt$(s.expectancy,2),cls(s.expectancy)],['Best',fmt$(s.best,0),'pos'],['Worst',fmt$(s.worst,0),'neg'],['Max DD',fmt$(s.max_dd,0),'neg']])}
      <div class="mini" id="dCurve_${k}"></div>
      <div class="tablewrap" style="max-height:260px"><table><tr><th>exit CT</th><th>${k==='mav'?'strategy':'class'}</th><th>${k==='mav'?'entry → exit':'structure'}</th><th class="n">P&amp;L</th><th class="n">%</th><th>reason</th></tr>${(b.rows||[]).map(r=>`<tr><td class="mono">${esc(dshort(r.exit_ts))}</td><td>${esc(k==='mav'?r.strategy:r.class)}</td><td class="mono">${k==='mav'?`${fmtN(r.entry_px)} → ${fmtN(r.exit_px)}`:esc(r.structure||r.occ||'')}</td><td class="n ${cls(r.pnl)}"><b>${fmt$(r.pnl,2)}</b></td><td class="n ${cls(k==='mav'?r.pct_of_risk:r.pnl_pct)}">${(k==='mav'?r.pct_of_risk:r.pnl_pct)!=null?pct(k==='mav'?r.pct_of_risk:r.pnl_pct,0):'—'}</td><td class="w">${esc(r.reason)}</td></tr>`).join('')}</table></div></div>`; });
  return h;
}
function build(tk){
  const F=O.FEED, T=F.tickers&&F.tickers[tk]; const m=(F.market||[]).find(x=>x.ticker===tk)||{};
  if(!T) return `<div class="dhead"><div class="dt"><b>${esc(tk)}</b></div><button class="dx" aria-label="Close">✕</button></div><div class="dbody"><div class="empty">No detail for ${esc(tk)} in this feed yet.</div></div>`;
  const S=T.stats||{}, i=(F.allowlist||[]).indexOf(tk), A=F.allowlist||[], prev=A[(i-1+A.length)%A.length], next=A[(i+1)%A.length];
  const chips=[S.vwap_state?`<span class="tag ${S.vwap_state==='above'?'up':'dn'}">vwap ${esc(S.vwap_state)}</span>`:'', S.orb_state?`<span class="tag ${S.orb_state==='INSIDE'?'':/UP|ABOVE/.test(S.orb_state)?'up':'dn'}">orb ${esc(S.orb_state)}</span>`:'', T.earnings?`<span class="tag am">earnings ${esc(dshort(T.earnings.date))}${T.earnings.estimated?' est':''}</span>`:'', T.universe?`<span class="tag ${T.universe.pass?'up':'dn'}">universe ${T.universe.pass?'PASS':'fail'}</span>`:'', (T.positions||[]).length?`<span class="tag vi">${T.positions.length} open</span>`:'', m.stale?'<span class="tag am">stale</span>':''].join('');
  const flags=(T.flags||[]).length?`<div class="tl">${T.flags.map(f=>`<div class="tli"><span class="mono t">${esc(t5(f.ts))}</span><span class="dot ${flagCls(f.flag)}"></span><b class="${flagCls(f.flag)}">${esc(f.flag)}</b><span class="num">@ ${fmtN(f.price)}</span>${f.vwap!=null?`<span class="sub" style="margin:0">vwap ${fmtN(f.vwap)}</span>`:''}${f.ref!=null?`<span class="sub" style="margin:0">ref ${fmtN(f.ref)}</span>`:''}</div>`).join('')}</div>`:'';
  const steve=(T.setup_note?`<div class="note"><span class="tag vi">Steve tape note</span> ${esc(T.setup_note)}</div>`:'')+((T.setups||[]).map(s=>`<pre class="pj">${esc(JSON.stringify(s,null,1)).slice(0,900)}</pre>`).join(''))
    +((T.data_checks||[]).length?`<h4>data_check</h4>${T.data_checks.map(d=>`<div class="dc"><div class="h"><span class="mono">${esc(d.record_id)}</span><span class="verdict v-${esc(String(d.verdict||'').toUpperCase())}">${esc(d.verdict)}</span></div><div class="sub" style="margin:2px 0">${esc(dshort(d.checked_ct))} · spot ${fmtN(d.spot)}${d.net_mid!=null?` · net mid ${fmtN(d.net_mid,3)}`:''}${d.iv!=null?` · IV ${ivp(d.iv)}`:''} · ${esc((d.legs||[]).join(' / '))}</div>${(d.fails||[]).map(x=>`<div class="neg small">✗ ${esc(x)}</div>`).join('')}${(d.flags||[]).map(x=>`<div class="amb small">⚑ ${esc(x)}</div>`).join('')}</div>`).join('')}`:'');
  const U=T.universe; const uni=U?kv([['Status',U.pass?'PASS':'not passing',U.pass?'pos':'neg'],['In final 9',U.in_final?'yes':'no'],['Price',fmtN(U.underlying_price)],['ATM spread',U.spread_pct!=null?(U.spread_pct*100).toFixed(2)+'%':null,U.spread_ok?'pos':'neg'],['Total OI',U.oi!=null?big(U.oi):null],['Min-leg OI',U.oi_min_leg!=null?big(U.oi_min_leg):null,U.oi_ok?'pos':'neg'],['ADV20',U.adv20?big(U.adv20):null,U.adv_ok?'pos':'neg'],['Option vol',U.volume!=null?big(U.volume):null],['Measured expiry',U.measured_expiry?`${dshort(U.measured_expiry)} (${U.measured_dte}d)`:null],['Liquidity score',U.liq_rank_score!=null?U.liq_rank_score.toFixed(2):null]])
    +((U.reasons||[]).length?`<div class="small neg" style="margin-top:8px">Fails: ${esc(U.reasons.join(' · '))}</div>`:'')+((U.legs||[]).length?`<div class="sub" style="margin-top:6px">${U.legs.map(l=>`${esc(l.symbol)} OI ${big(l.oi)} ${fmtN(l.bid)}/${fmtN(l.ask)}`).join(' · ')}</div>`:''):'';
  const earn=T.earnings?kv([['Date',esc(T.earnings.date)],['Timing',esc(T.earnings.timing||'—')],['Estimated',T.earnings.estimated?'yes (estimate)':'confirmed',T.earnings.estimated?'amb':''],['Source',esc(T.earnings.source||'—')]]):'';
  const W_=T.william; const will=W_?`<div class="sub">${W_.n} forecasts · ${W_.scored} scored · ${W_.hits} hits${W_.scored?` (${Math.round(100*W_.hits/W_.scored)}%)`:''}</div>${W_.rows.map(w=>`<div class="fc"><div class="h"><span class="mono">${esc(dshort(w.made_at_ct.replace(' ','T')))} → ${esc(dshort(w.target_date))}</span><span class="tag ${w.predicted_direction==='up'?'up':w.predicted_direction==='down'?'dn':''}">${esc(w.predicted_direction)} ${w.confidence_pct?esc(w.confidence_pct)+'%':''}</span>${w.hit===''?'<span class="tag">open</span>':w.hit.trim()==='1'?'<span class="tag up">HIT</span>':'<span class="tag dn">MISS</span>'}</div><div class="small">${esc(w.predicted_close_range)}${w.ref_price?` · ref ${esc(w.ref_price)}`:''}${w.actual_close?` · actual ${esc(w.actual_close)}`:''}</div><div class="sub" style="margin:2px 0 0">${esc(w.trade_thesis)}</div></div>`).join('')}`:'';
  const sl=T.slate||[]; const WINL={day:'8:15 day',am:'10:30 am',noon:'12:30 noon',power:'2:00 power',alert:'alert'};
  const slToday=(F.generated_at||'').slice(0,10);
  const slWhen=r=>{ const lab=WINL[String(r.window||'').toLowerCase()]||r.window||''; return (r.date&&r.date!==slToday)?`${dshort(r.date)} ${lab}`:lab; };
  const slDirTag=d=>{ const u=String(d||'').toUpperCase(); return u==='UP'?'up':u==='DOWN'?'dn':''; };
  const slHitTag=r=>{ const res=String(r.result||''); if(/^HIT/i.test(res)) return '<span class="tag up">HIT</span>'; if(/^MISS/i.test(res)) return '<span class="tag dn">MISS</span>'; return '<span class="tag">open</span>'; };
  const slate=sl.length?sl.map(r=>`<div class="fc"><div class="h"><span class="mono">${esc(slWhen(r))}${r.qualifies==='true'?' ★':''}</span><span class="tag ${slDirTag(r.direction)}">${esc(String(r.direction||'').toUpperCase())} ${r.confidence?esc(r.confidence)+'%':''}</span>${slHitTag(r)}</div><div class="small">${esc(r.ticker)} · ref ${esc(r.ref||'—')} → ${esc(r.target||'—')}${r.invalidation?` · invalid ${esc(r.invalidation)}`:''}</div><div class="sub" style="margin:2px 0 0">${esc(r.reason||'')}</div></div>`).join(''):'';
  const pos=(T.positions||[]).map(p=>`<div class="fl"><span class="mono">${esc(p.pos)}</span><span class="num ${cls(p.upl)}">${p.upl!=null?fmt$(p.upl,2):''}</span></div>`).join('');
  const plans=(T.plans||[]).map(p=>`<div class="plan"><div class="h"><span class="mono">${esc(p.plan_id)}</span><span class="tag ${p.status==='active'?'vi':''}">${esc(p.status)}</span>${p.pnl_usd!=null?`<span class="num ${cls(p.pnl_usd)}">${fmt$(p.pnl_usd,2)}</span>`:''}</div><div class="sub" style="margin:2px 0">${esc(p.entry_kind||'')} ${fmtN(p.entry_px)} · qty ${esc(p.qty)}${p.tp!=null?` · TP ${fmtN(p.tp)}`:''}${p.stop!=null?` · stop ${fmtN(p.stop)}`:''}${p.max_risk_usd!=null?` · risk ${fmt$(p.max_risk_usd,0)}`:''} · ${esc((p.legs||[]).join(' / '))}</div>${p.thesis?`<div class="small">${esc(String(p.thesis).slice(0,320))}</div>`:''}${p.stop_note?`<div class="sub" style="margin:2px 0 0">${esc(p.stop_note)}</div>`:''}</div>`).join('');
  const decs=(T.decisions||[]).map(d=>`<div class="fl"><span class="mono">${esc(d.record_id)}</span><span><span class="verdict v-${esc(String(d.verdict||'').toUpperCase())}">${esc(d.verdict||'—')}</span> <span class="sub" style="margin:0">${esc(d.decision||'')} · ${esc(dshort(d.last_ts))}</span></span></div>`).join('');
  const learn=(T.learning||[]).map(l=>`<div class="lg"><span class="mono t">${esc(dshort(l.ts))}</span><span class="tag">${esc(l.event)}</span><span class="small">${esc(l.note)}</span></div>`).join('');
  const al=(T.alerts||[]).map(a=>`<div class="it ${esc(a.level)}"><span class="mono">${esc(dshort(a.ts))}</span> <span class="tag">${esc(a.src)}</span> ${esc(a.text)}${a.repeats>1?` <span class="sub" style="margin:0">×${a.repeats}</span>`:''}</div>`).join('');
  return `<div class="dhead" id="dHead"><div class="grab"></div><button class="dnav" data-go="${esc(prev)}" aria-label="Previous">‹</button><div class="dt"><b>${esc(tk)}</b><span class="dpx num">${fmtN(S.last)}</span><span class="num ${cls(S.chg_pct)}">${num(S.chg)} · ${pct(S.chg_pct)}</span><div class="chips">${chips}</div></div><button class="dnav" data-go="${esc(next)}" aria-label="Next">›</button><button class="dx" aria-label="Close">✕</button></div>
  <div class="dbody" id="dBody"><div class="dgrid">
   ${(T.live||[]).length&&window.OctoLive?card('Live paper trade · Alpaca', T.live.map(OctoLive.card).join(''), 'wide'):''}
   ${card('Intraday · 5m', intraday(T), 'wide')}
   ${card('Key stats', stats(T), 'wide')}
   ${card('Daily · EMA ribbon, trendline, StochRSI', (window.OctoTAUI&&OctoTAUI.dailyCard(T))||daily(T), 'wide')}
   ${card('Options chain', chain(T), 'wide')}
   ${card(`Tape Reader flags today · ${(T.flags||[]).length}`, flags)}
   ${card('Open positions', pos)}
   ${card('Exit plans', plans, 'tall')}
   ${card('Steve · setups and data checks', steve, 'tall')}
   ${card('Universe screen', uni)}
   ${card('Earnings', earn)}
   ${card('William forecasts', will, 'tall')}
   ${sl.length?card('Intraday slate', slate, 'tall'):''}
   ${card('Closed trades', trades(T), 'wide')}
   ${card('Decision records', decs)}
   ${card('Learning log', learn, 'tall')}
   ${card('Alerts mentioning '+esc(tk), al, 'tall')}
  </div><div class="sub" style="text-align:center;margin:18px 0 30px">Paper trading only · feed ${esc(t5(F.generated_at))} CT · swipe down or ✕ to close, ‹ › for next ticker</div></div>`;
}
function wire(tk){
  const sh=$('#sheet'), T=O.FEED.tickers&&O.FEED.tickers[tk];
  sh.querySelector('.dx').onclick=close;
  sh.querySelectorAll('.dnav').forEach(b=>b.onclick=()=>go(b.dataset.go,true));
  const ex=sh.querySelector('#dExp'); if(ex) ex.querySelectorAll('button').forEach(b=>b.onclick=()=>{ D.exp=+b.dataset.i; paint(true); });
  if(T&&T.trades) ['mav','ledger'].forEach(k=>{ const el=sh.querySelector('#dCurve_'+k); const b=T.trades[k]; if(el&&b&&b.curve&&b.curve.length>1) lineChart(el, b.curve); else if(el) el.remove(); });
  if(sh.querySelector('#kChart')&&T){ try{ kInit(T); }catch(err){ console.warn('KLineChart failed, using SVG chart',err); D.kfail=true; kDispose(); const cb=sh.querySelector('.kbox'); const card=cb&&cb.closest('.dcard'); if(card){ card.innerHTML='<h3>Intraday · 5m</h3>'+intradaySvg(T); } } }
  if(sh.querySelector('#kDaily')&&T){ try{ OctoTAUI.dailyInit(T,D); }catch(err){ console.warn('daily KLine failed, SVG fallback',err); try{ if(D.kd){ window.klinecharts.dispose(D.kd.el); D.kd=null; } }catch(e2){} const cb=sh.querySelector('#kDaily'); const card=cb&&cb.closest('.dcard'); if(card){ card.innerHTML='<h3>Daily</h3>'+daily(T); } } }
  // chart touch readout (SVG fallback)
  const svg=sh.querySelector('.ichart'); if(svg&&T&&T.bars){ const bars=T.bars.bars, vw=T.bars.vwap||[], ro=sh.querySelector('#dReadout'), xh=svg.querySelector('.xh'), xv=svg.querySelector('.xv');
    const pl=+svg.dataset.pl, pr=+svg.dataset.pr;
    const mv=e=>{ const pt=(e.touches?e.touches[0]:e), r=svg.getBoundingClientRect(); const x=(pt.clientX-r.left)/r.width*1000; const s=Math.floor((x-pl)/((1000-pl-pr)/78));
      let best=null; bars.forEach((b,i)=>{ const d=Math.abs(slot(b[0])-s); if(best==null||d<best.d) best={d,b,i}; }); if(!best) return;
      const b=best.b, X=pl+(slot(b[0])+.5)*(1000-pl-pr)/78; xh.style.display=''; xv.setAttribute('x1',X); xv.setAttribute('x2',X);
      ro.innerHTML=`<b>${esc(b[0])}</b> O ${fmtN(b[1])} H ${fmtN(b[2])} L ${fmtN(b[3])} C <b class="${b[4]>=b[1]?'pos':'neg'}">${fmtN(b[4])}</b> · vol ${big(b[5])}${vw[best.i]!=null?` · vwap ${fmtN(vw[best.i])}`:''}`; };
    svg.addEventListener('touchstart',mv,{passive:true}); svg.addEventListener('touchmove',mv,{passive:true}); svg.addEventListener('mousemove',mv); }
  // swipe down on header to close
  const hd=sh.querySelector('#dHead'); let y0=null, x0=null;
  hd.addEventListener('touchstart',e=>{ y0=e.touches[0].clientY; x0=e.touches[0].clientX; },{passive:true});
  hd.addEventListener('touchmove',e=>{ if(y0==null) return; const dy=e.touches[0].clientY-y0; if(dy>0) sh.style.transform=`translateY(${dy}px)`; },{passive:true});
  hd.addEventListener('touchend',e=>{ if(y0==null) return; const t=e.changedTouches[0], dy=t.clientY-y0, dx=t.clientX-x0; sh.style.transform=''; y0=null;
    if(dy>90) close(); else if(Math.abs(dx)>80&&Math.abs(dy)<40){ const A=O.FEED.allowlist||[], i=A.indexOf(D.open); go(A[(i+(dx<0?1:-1)+A.length)%A.length],true); } });
}
function paint(keep){ kDispose(); const sh=$('#sheet'), body=sh.querySelector('#dBody'), st=keep&&body?body.scrollTop:0; sh.innerHTML=build(D.open); wire(D.open); const nb=sh.querySelector('#dBody'); if(nb&&keep) nb.scrollTop=st; }
function show(tk){ if(!O.FEED) return; const first=D.open==null; if(D.open!==tk) D.exp=0; D.open=tk; paint(!first&&false); document.body.classList.add('sheet-open'); $('#scrim').classList.add('on'); $('#sheet').classList.add('on'); document.title=`${tk} · Octostock`; }
function hide(){ kDispose(); D.open=null; document.body.classList.remove('sheet-open'); $('#scrim').classList.remove('on'); $('#sheet').classList.remove('on'); document.title='Octostock'; }
function fromHash(){ const m=location.hash.match(/ticker=([A-Z.]{1,6})/i); if(m) show(m[1].toUpperCase()); else hide(); }
function go(tk, replace){ if(!tk) return; const h='#ticker='+tk; if(replace&&D.open){ history.replaceState(null,'',h); fromHash(); } else { D.pushed=true; location.hash=h; } }
function close(){ if(D.pushed&&history.state!=='x'){ D.pushed=false; history.back(); setTimeout(()=>{ if(D.open) { history.replaceState(null,'',location.pathname+location.search); hide(); } },350); } else { history.replaceState(null,'',location.pathname+location.search); hide(); } }
window.addEventListener('hashchange', fromHash);
document.addEventListener('keydown', e=>{ if(e.key==='Escape'&&D.open) close(); });
document.addEventListener('click', e=>{ const el=e.target.closest('[data-tk]'); if(el){ e.preventDefault(); go(el.dataset.tk); } if(e.target.id==='scrim') close(); });
window.OctoDetail = { onFeed(){ if(D.open) paint(true); else if(/ticker=/.test(location.hash)) fromHash(); } };
})();
