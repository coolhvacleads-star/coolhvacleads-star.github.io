/* Octostock hub: Buyers vs Sellers panel (Dave 12/15/2026). PAPER ONLY. Renders feed.json -> flow (IEX trades classified by bid/ask; an estimate, not a headcount). */
(function(){
'use strict';
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const n0 = v => v==null||isNaN(v) ? '—' : Math.round(v).toLocaleString('en-US');
const sgn = v => v==null||isNaN(v) ? '—' : (v>0?'+':v<0?'−':'')+Math.abs(Math.round(v)).toLocaleString('en-US');
const kfmt = v => { if(v==null||isNaN(v)) return '—'; const a=Math.abs(v), s=v>0?'+':v<0?'−':''; return a>=1e6? s+(a/1e6).toFixed(2)+'M' : a>=1e4? s+Math.round(a/1e3)+'K' : a>=1e3? s+(a/1e3).toFixed(1)+'K' : s+Math.round(a); };
function mini(net5){
  if(!net5||!net5.length) return '';
  const w=3, g=1, h=26, mx=Math.max(1,...net5.map(Math.abs));
  const bars=net5.map((v,i)=>{ const bh=Math.max(1,Math.round(Math.abs(v)/mx*(h/2-1))); const y=v>=0?h/2-bh:h/2; return '<rect x="'+(i*(w+g))+'" y="'+y+'" width="'+w+'" height="'+bh+'" rx="1" fill="'+(v>=0?'#36e39b':'#ff5a6e')+'" opacity=".85"/>'; }).join('');
  const W=net5.length*(w+g);
  return '<svg class="fl-mini" viewBox="0 0 '+W+' '+h+'" preserveAspectRatio="none" aria-label="net volume, 5-minute bars, last 2 hours"><line x1="0" x2="'+W+'" y1="'+h/2+'" y2="'+h/2+'" stroke="#233547" stroke-width="1"/>'+bars+'</svg>';
}
function render(F){
  const sec=document.getElementById('s-flow'); if(!sec) return;
  const fl=F&&F.flow; const body=document.getElementById('flowBody'), meta=document.getElementById('flowMeta');
  if(!fl||!fl.tickers||!Object.keys(fl.tickers).length){ sec.style.display=''; body.innerHTML='<div class="fl-empty">No order-flow data yet. It starts after the 8:30 CT open and fills in within a few minutes.</div>'; meta.textContent=''; return; }
  sec.style.display='';
  const order=(F.allowlist&&F.allowlist.length?F.allowlist:Object.keys(fl.tickers)).filter(t=>fl.tickers[t]);
  Object.keys(fl.tickers).forEach(t=>{ if(order.indexOf(t)<0) order.push(t); });
  const asof=fl.as_of? fl.as_of.slice(11,16)+' CT' : '—'; const gen=F.generated_epoch? Math.max(0,Date.now()/1000-Date.parse(fl.as_of)/1000):null;
  const stale = F.session==='open' && gen!=null && gen>360;
  meta.innerHTML = 'IEX trades · as of '+esc(asof)+(stale?' <b class="amb">· delayed</b>':'');
  let rows='';
  for(const tk of order){
    const r=fl.tickers[tk]; const p=r.buy_pct, s30=r.last30||{}, p30=s30.buy_pct; const sellp=p==null?null:100-p;
    const n30=(s30.buy_trades||0)+(s30.sell_trades||0);
    let arrow='<span class="fl-ar flat">—</span>', tip='';
    if(p30!=null&&p!=null&&n30>=20){
      const d=p30-p;
      if(d>=5){ arrow='<span class="fl-ar pos" title="buying picking up vs session">▲</span>'; tip='buying picking up'; }
      else if(d<=-5){ arrow='<span class="fl-ar neg" title="selling picking up vs session">▼</span>'; tip='selling picking up'; }
      else arrow='<span class="fl-ar flat" title="in line with session">▶</span>';
    }
    const dv = (p30!=null&&p!=null&&n30>=20&&Math.abs(p30-p)>=5);
    const bar = p==null ? '<div class="fl-bar"><i class="fl-na">no trades</i></div>' :
      '<div class="fl-bar"><i class="fl-b" style="width:'+p+'%">'+(p>=14?p.toFixed(0)+'%':'')+'</i><i class="fl-s" style="width:'+sellp+'%">'+(sellp>=14?sellp.toFixed(0)+'%':'')+'</i></div>';
    rows+='<div class="fl-row" data-tk="'+esc(tk)+'">'+
      '<div class="fl-tk">'+esc(tk)+'</div>'+
      '<div class="fl-barc">'+bar+'</div>'+
      '<div class="fl-30'+(dv?' dv':'')+'"><span class="fl-l">30m buy</span><b>'+(p30==null?'—':p30.toFixed(0)+'%')+'</b> '+arrow+(tip?'<em>'+esc(tip)+'</em>':'')+'</div>'+
      '<div class="fl-tr"><span class="fl-l">trades</span><b class="pos">'+n0(r.buy_trades)+'</b> / <b class="neg">'+n0(r.sell_trades)+'</b></div>'+
      '<div class="fl-net"><span class="fl-l">net vol</span><b class="'+(r.net>0?'pos':r.net<0?'neg':'flat')+'">'+kfmt(r.net)+'</b></div>'+
      '<div class="fl-mc">'+mini(r.net5)+'</div></div>';
  }
  const head='<div class="fl-head" aria-hidden="true">'+
    '<span class="h-tk">Ticker</span>'+
    '<span class="h-bar">Buy vs Sell<span class="h-sub"> session</span></span>'+
    '<span class="h-30">30-min buy %<span class="h-sub"> \u25b2/\u25bc vs session</span></span>'+
    '<span class="h-tr"><i class="pos">Buy</i> / <i class="neg">Sell</i> trades</span>'+
    '<span class="h-net">Net vol</span>'+
    '<span class="h-mc">Last 2h<span class="h-sub"> 5-min</span></span></div>';
  body.innerHTML = '<div class="fl-legend"><span><i class="fl-b"></i>buyers (at/near ask)</span><span><i class="fl-s"></i>sellers (at/near bid)</span><span class="fl-dim">bar = session buy % since 8:30 CT · mini chart = net volume per 5 min, last 2 h</span></div>'+head+rows+
    '<div class="fl-foot">'+esc(fl.note||'')+' Source: '+esc(fl.source||'')+'. ▲/▼ = last 30 min buy % is 5+ points above/below the session.</div>';
}
window.OctoFlow={render};
})();
