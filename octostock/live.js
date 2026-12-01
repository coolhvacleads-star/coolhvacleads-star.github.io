/* Octostock "Live trades" panel: Alpaca PAPER positions, spreads vs exit plans, orders, fills, account (Dave 12/1). */
(function(){
const {$,esc,fmt$,fmtN,pct,cls,t5,dshort,ago}=window.OCTO;
const OCC=/^([A-Z]+)(\d{2})(\d{2})(\d{2})([CP])(\d{8})$/;
const occ=s=>{ const m=OCC.exec(s||''); return m?{tk:m[1],exp:`${+m[3]}/${+m[4]}`,cp:m[5],k:+m[6]/1000}:null; };
const kfmt=k=>k%1?k.toFixed(1):String(k);
const sgn$=(v,d=2)=>v==null?'—':fmt$(v,d);
const legsName=c=>{ const L=(c.legs||[]).map(l=>({...occ(l.symbol),side:l.side})).filter(x=>x.tk); if(!L.length) return c.plan_id;
  const tk=L[0].tk, ex=L[0].exp, cp=L[0].cp, ks=L.map(x=>x.k);
  const lo=Math.min(...ks), hi=Math.max(...ks), lng=L.find(x=>x.side==='long');
  let nm=L.length===2&&L.every(x=>x.cp===cp)? (cp==='C'?(lng&&lng.k===lo?'bull call':'bear call'):(lng&&lng.k===hi?'bear put':'bull put'))+' '+c.kind : `${L.length}-leg ${c.kind}`;
  return {tk, title:`${ex} ${L.map(x=>kfmt(x.k)).sort((a,b)=>a-b).join('/')}${L.length===2&&L[0].cp===L[1].cp?cp:''}`, nm}; };
function left(min){ if(min==null) return ''; if(min<0) return 'due'; const d=Math.floor(min/1440), h=Math.floor(min%1440/60), m=min%60; return (d?d+'d ':'')+(h?h+'h ':'')+(d?'':m+'m'); }
function bar(c){
  if(c.stop==null||c.tp==null) return '';
  const lo=c.stop, hi=c.tp, P=v=>Math.max(0,Math.min(100,100*(v-lo)/(hi-lo)));
  const pe=c.entry!=null?P(c.entry):null, pm=c.mid!=null?P(c.mid):null, pn=c.natural!=null?P(c.natural):null;
  return `<div class="pbar"><div class="trk"><div class="fill" style="width:${pm??0}%"></div>
    ${pe!=null?`<div class="tick ent" style="left:${pe}%"><span>entry ${fmtN(c.entry)}</span></div>`:''}
    ${pn!=null?`<div class="tick nat" style="left:${pn}%"></div>`:''}
    ${pm!=null?`<div class="knob" style="left:${pm}%"><b>${fmtN(c.mid)}</b></div>`:''}</div>
    <div class="ends"><span class="neg">STOP ${fmtN(lo)} <em>${esc(c.stop_basis||'mid')}</em></span><span class="pos">TP ${fmtN(hi)} <em>mid</em></span></div></div>`;
}
function card(c){
  const n=legsName(c); const tk=n.tk||'';
  const pl=c.pl_mid;
  return `<article class="lcard ${pl>0?'up':pl<0?'dn':''}" data-tk="${esc(tk)}" role="button">
   <div class="lh"><div><div class="ltk">${esc(tk)} <span>${esc(n.title||'')}</span></div><div class="lsub">${esc(n.nm||'')} · qty ${fmtN(c.qty,0)} · ${esc(c.plan_id||'')}</div></div>
     <div class="lpl"><b class="num ${cls(pl)}">${sgn$(pl)}</b><span class="num ${cls(c.pl_pct)}">${c.pl_pct!=null?pct(c.pl_pct,1):''} on mid</span></div></div>
   <div class="lvals"><div><span>Entry</span><b class="num">${fmtN(c.entry)}</b><em>${esc(c.kind)}</em></div><div><span>Mid</span><b class="num">${fmtN(c.mid,3)}</b><em>${c.to_stop!=null?`${fmtN(c.to_stop)} over stop`:''}</em></div>
     <div><span>Natural</span><b class="num">${fmtN(c.natural,3)}</b><em>P&amp;L ${sgn$(c.pl_nat)}</em></div><div><span>Alpaca uP&amp;L</span><b class="num ${cls(c.pl_alpaca)}">${sgn$(c.pl_alpaca)}</b><em>last-trade marks</em></div>
     <div><span>Max risk</span><b class="num">${c.max_risk_usd!=null?fmt$(c.max_risk_usd,0).replace('+',''):'—'}</b><em>filled ${esc(t5(c.filled_at_ct))} CT</em></div></div>
   ${bar(c)}
   <div class="lx">
     ${c.stop!=null?`<div class="x s"><span>Stop</span><b>${fmtN(c.stop)}</b><em>${esc(c.stop_basis||'mid')} · ${c.to_stop!=null?fmtN(c.to_stop)+' away':''}</em></div>`:''}
     ${c.backstop!=null?`<div class="x s"><span>Backstop</span><b>${fmtN(c.backstop)}</b><em>natural · ${c.to_backstop!=null?fmtN(c.to_backstop)+' away':''}</em></div>`:''}
     ${c.tp!=null?`<div class="x t"><span>Take profit</span><b>${fmtN(c.tp)}</b><em>mid · ${c.to_tp!=null?fmtN(c.to_tp)+' to go':''}</em></div>`:''}
     ${c.time_exit_ct?`<div class="x"><span>Time exit</span><b>${esc(dshort(c.time_exit_ct))}</b><em>${esc(left(c.time_left_min))} left</em></div>`:''}
   </div>
   <div class="tablewrap"><table class="legs"><tr><th>leg</th><th class="n">qty</th><th class="n">avg</th><th class="n">bid</th><th class="n">ask</th><th class="n">Δ</th><th class="n">IV</th><th class="n">uP&amp;L</th></tr>
   ${(c.legs||[]).map(l=>{ const o=occ(l.symbol)||{}; return `<tr><td><span class="tag ${l.side==='long'?'up':'dn'}">${l.side==='long'?'+':'−'}</span> <b>${esc(o.exp||'')} ${esc(o.k!=null?kfmt(o.k):'')}${esc(o.cp||'')}</b></td><td class="n">${fmtN(l.qty,0)}</td><td class="n">${fmtN(l.avg_entry)}</td><td class="n">${fmtN(l.bid)}</td><td class="n">${fmtN(l.ask)}</td><td class="n">${l.delta!=null?l.delta.toFixed(2):'—'}</td><td class="n">${l.iv!=null?(l.iv*100).toFixed(0)+'%':'—'}</td><td class="n ${cls(l.unrealized_pl)}">${sgn$(l.unrealized_pl)}</td></tr>`; }).join('')}</table></div>
   <div class="lfoot">order ${esc(c.order||'')} · ${esc(c.client_id||'')} · quotes ${esc(t5((c.legs[0]||{}).quote_ct))} CT · tap for ${esc(tk)} charts</div>
  </article>`;
}
const stCls=s=>s==='filled'?'up':/cancel|expired|rejected/.test(s||'')?'':/new|accepted|pending|partially/.test(s||'')?'am':'';
function render(F){
  const el=$('#live'), meta=$('#liveMeta'); if(!el) return;
  const L=F.live;
  if(!L){ el.innerHTML='<div class="empty">Live trades feed not in this export yet.</div>'; meta.innerHTML=''; return; }
  const age=L.as_of?ageOf(L.as_of):null;
  const stale=!L.ok||age==null||age>300;
  meta.innerHTML = L.ok&&!stale ? `<span class="livedot"></span>Alpaca paper · ${esc(t5(L.as_of))} CT · ${ago(age)} old`
    : `<span class="pill bad">Alpaca unavailable</span> ${L.error?esc(L.error)+' · ':''}last good ${L.as_of?esc(dshort(L.as_of))+' CT':'never'}`;
  if(!L.account){ el.innerHTML=`<div class="empty"><b>Alpaca unavailable</b>${esc(L.error||'')} · last good ${L.as_of?esc(dshort(L.as_of)):'—'}</div>`; return; }
  const A=L.account, S=L.spreads||[], LO=L.loose||[];
  const unr=S.reduce((a,c)=>a+(c.pl_mid||0),0)+LO.reduce((a,p)=>a+(p.unrealized_pl||0),0);
  const strip=[['Equity',fmt$(A.equity,2).replace('+',''),''],['Day P&amp;L',`${fmt$(A.day_pl,2)} <em>${pct(A.day_pl_pct,2)}</em>`,cls(A.day_pl)],['Open P&amp;L (mid)',fmt$(unr,2),cls(unr)],
    ['Open',`${S.length} spread${S.length===1?'':'s'}${LO.length?` + ${LO.length} leg${LO.length===1?'':'s'}`:''}`,''],['Cash',fmt$(A.cash,0).replace('+',''),''],['Options BP',fmt$(A.options_buying_power,0).replace('+',''),''],
    ['Buying power',fmt$(A.buying_power,0).replace('+',''),''],['Long / short MV',`${fmt$(A.long_market_value,0)} / ${fmt$(A.short_market_value,0)}`,'']];
  const ords=(L.orders||[]), fills=(L.fills||[]);
  el.innerHTML = `<div class="astrip">${strip.map(([k,v,c])=>`<div><span>${k}</span><b class="num ${c}">${v}</b></div>`).join('')}</div>
   ${S.length?`<div class="lgrid">${S.map(card).join('')}</div>`:`<div class="empty"><span class="oct">🐙</span><b>No open paper spreads on Alpaca</b>${F.session==='open'?'Maverick is scanning.':''}</div>`}
   ${LO.length?`<h3>Positions without an open exit plan</h3><div class="tablewrap"><table><tr><th>symbol</th><th class="n">qty</th><th class="n">avg</th><th class="n">price</th><th class="n">mkt value</th><th class="n">uP&amp;L</th></tr>${LO.map(p=>`<tr><td class="mono">${esc(p.symbol)}</td><td class="n">${fmtN(p.qty,0)}</td><td class="n">${fmtN(p.avg_entry)}</td><td class="n">${fmtN(p.current_price)}</td><td class="n">${fmtN(p.market_value,0)}</td><td class="n ${cls(p.unrealized_pl)}">${sgn$(p.unrealized_pl)}</td></tr>`).join('')}</table></div>`:''}
   <div class="grid two lo">
    <div><h3>Today's orders <em>${ords.length}</em></h3>${ords.length?`<div class="tablewrap" style="max-height:340px"><table><tr><th>sent</th><th>order</th><th class="n">limit</th><th class="n">fill</th><th>status</th><th>filled</th></tr>${ords.map(o=>`<tr><td class="mono">${esc(t5(o.submitted_ct))}</td><td><div class="mono"><b>${esc((o.legs&&o.legs.length?o.legs.map(l=>{const x=occ(l.symbol)||{};return `${l.side==='buy'?'+':'−'}${x.tk||''} ${x.k!=null?kfmt(x.k):''}${x.cp||''}`;}).join(' '):o.symbol))}</b></div><div class="sub" style="margin:0">${esc(o.client_id||o.id)} · ${esc(o.type||'')} ${esc(o.tif||'')}</div></td><td class="n">${fmtN(o.limit)}</td><td class="n">${fmtN(o.filled_avg)}</td><td><span class="tag ${stCls(o.status)}">${esc(o.status)}</span></td><td class="mono">${esc(t5(o.filled_ct||o.canceled_ct))}</td></tr>`).join('')}</table></div>`:'<div class="sub">No orders today.</div>'}</div>
    <div><h3>Fills <em>last 5 days</em></h3>${fills.length?`<div class="tablewrap" style="max-height:340px"><table><tr><th>time CT</th><th>contract</th><th>side</th><th class="n">qty</th><th class="n">price</th><th>order</th></tr>${fills.map(x=>{const o=occ(x.symbol)||{};return `<tr><td class="mono">${esc(dshort(x.ct))}</td><td><b>${esc(o.tk||x.symbol)}</b> ${esc(o.exp||'')} ${esc(o.k!=null?kfmt(o.k):'')}${esc(o.cp||'')}</td><td><span class="tag ${x.side==='buy'?'up':'dn'}">${esc(x.side)}</span></td><td class="n">${fmtN(x.qty,0)}</td><td class="n">${fmtN(x.price)}</td><td class="mono">${esc(x.order)}</td></tr>`;}).join('')}</table></div>`:'<div class="sub">No fills.</div>'}</div>
   </div>`;
}
const ageOf=iso=>{ const t=Date.parse(iso); return isNaN(t)?null:(Date.now()-t)/1000; };
window.OctoLive={render, card};
})();
