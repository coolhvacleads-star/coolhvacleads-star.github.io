(()=>{
'use strict';
const CFG = window.OCTO_CFG || {};
const $ = s => document.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt$ = (v, d=0) => v==null||isNaN(v) ? '—' : (v<0?'−':(v>0?'+':''))+'$'+Math.abs(v).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});
const fmtN = (v, d=2) => v==null||isNaN(v) ? '—' : Number(v).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});
const pct = (v, d=2) => v==null||isNaN(v) ? '—' : (v>0?'+':v<0?'−':'')+Math.abs(v).toFixed(d)+'%';
const cls = v => v==null||isNaN(v)||v===0 ? 'flat' : (v>0?'pos':'neg');
const t5 = s => { if(!s) return '—'; const m=String(s).match(/T(\d\d:\d\d)/); return m?m[1]:String(s).slice(0,16); };
const dshort = s => { if(!s) return '—'; const m=String(s).match(/(\d{4})-(\d\d)-(\d\d)(?:T(\d\d:\d\d))?/); return m? `${+m[2]}/${+m[3]}${m[4]?' '+m[4]:''}`:String(s); };
const ago = s => { if(s==null) return '—'; s=Math.max(0,Math.round(s)); if(s<90) return s+'s'; if(s<5400) return Math.round(s/60)+'m'; if(s<172800) return (s/3600).toFixed(1)+'h'; return Math.round(s/86400)+'d'; };
const ageOf = iso => { const t=Date.parse(iso); return isNaN(t)?null:(Date.now()-t)/1000; };
let FEED=null, lastOk=0, book='mav_book', trv='mav', timer=null;
const LOCALISH = /^localhost$|^127\.0\.0\.1$/.test(location.hostname) || location.protocol==='file:';
let SRC='—';
function toast(m){ const t=$('#toast'); t.textContent=m; t.classList.add('on'); clearTimeout(t._h); t._h=setTimeout(()=>t.classList.remove('on'),2600); }
function b64(s){ const b=atob(s); const u=new Uint8Array(b.length); for(let i=0;i<b.length;i++) u[i]=b.charCodeAt(i); return u; }
const hex = buf => [...new Uint8Array(buf)].map(x=>x.toString(16).padStart(2,'0')).join('');
let KEY=null, ED_OK=null;
async function verifySig(msg, sig){
  if(ED_OK===false) return 'unsupported';
  try{
    if(!KEY) KEY = await crypto.subtle.importKey('raw', b64(CFG.pubkey), {name:'Ed25519'}, false, ['verify']);
    ED_OK=true; return await crypto.subtle.verify({name:'Ed25519'}, KEY, b64(sig), new TextEncoder().encode(msg));
  }catch(e){ ED_OK=false; return 'unsupported'; }
}
let lastId=null;
async function viaNtfy(){
  const r = await fetch(`https://ntfy.sh/${encodeURIComponent(CFG.topic)}/json?poll=1&since=3h`, {cache:'no-store'});
  if(!r.ok) throw new Error('relay HTTP '+r.status);
  const msgs=(await r.text()).trim().split('\n').filter(Boolean).map(l=>{try{return JSON.parse(l)}catch(e){return null}}).filter(m=>m&&m.event==='message'&&m.attachment&&m.attachment.url);
  for(let i=msgs.length-1;i>=0;i--){
    const m=msgs[i]; let meta; try{ meta=JSON.parse(m.message); }catch(e){ continue; }
    if(!meta||meta.k!=='octofeed'||!meta.sha256||!meta.sig) continue;
    if(!/^https:\/\/ntfy\.sh\/file\//.test(m.attachment.url)) continue;
    const ok = await verifySig(meta.sha256+'|'+meta.ts, meta.sig);
    if(ok===false) continue;
    if(m.id===lastId && FEED) return FEED;          // nothing new yet
    const fr = await fetch(m.attachment.url, {cache:'no-store'});
    if(!fr.ok) continue;
    const buf = await fr.arrayBuffer();
    if(crypto.subtle && hex(await crypto.subtle.digest('SHA-256', buf))!==meta.sha256) continue;
    lastId=m.id; SRC = 'relay'+(ok===true?' · signed ✓':' · signature not checkable on this browser');
    if(meta.z){ if(typeof DecompressionStream==='undefined') continue; const ds=new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))); return JSON.parse(await ds.text()); }
    return JSON.parse(new TextDecoder().decode(buf));
  }
  throw new Error('no signed feed on the relay in the last 3h');
}
async function viaGithub(){
  const r = await fetch(CFG.gh_raw+'?t='+Date.now(), {cache:'no-store'}); if(!r.ok) throw new Error('github HTTP '+r.status);
  const j = await r.json(); SRC='github'; return j;
}
async function viaDirect(){ const r=await fetch('feed.json?t='+Date.now(),{cache:'no-store'}); if(!r.ok) throw new Error('feed HTTP '+r.status); SRC='direct'; return r.json(); }
async function getFeed(){
  if(LOCALISH) return viaDirect();
  const tries = [viaNtfy()]; if(CFG.gh_raw) tries.push(viaGithub());
  const res = await Promise.allSettled(tries);
  const ok = res.filter(x=>x.status==='fulfilled'&&x.value&&x.value.schema==='octostock.feed.v1').map(x=>x.value);
  if(!ok.length) throw new Error(res.map(x=>x.reason&&x.reason.message).filter(Boolean).join('; ')||'no source');
  ok.sort((a,b)=>b.generated_epoch-a.generated_epoch); return ok[0];
}
async function refresh(manual){
  try{
    let j;
    j = await getFeed();
    FEED=j; lastOk=Date.now(); render(); if(window.OctoDetail) OctoDetail.onFeed(); if(manual) toast('Feed refreshed');
  }catch(e){
    console.warn(e); setFresh(); if(manual) toast('Feed unreachable: '+e.message);
    if(!FEED) $('#s-pnl').innerHTML = `<div class="offline-banner" style="grid-column:1/-1"><b>Can't reach the box feed yet.</b> ${esc(e.message)}. The page keeps retrying every minute. If it stays red, the box may be restarting or the feed is switched off.</div>`;
  }
  schedule();
}
function schedule(){ clearTimeout(timer); const hint = FEED&&FEED.refresh_hint_s||60; timer=setTimeout(()=>refresh(), (LOCALISH?30:(hint<=60?60:300))*1000); }
function setFresh(){
  const el=$('#fresh'), tx=$('#freshTxt');
  if(!FEED){ el.className='fresh bad'; tx.textContent='no feed'; return; }
  const a = (Date.now()/1000) - FEED.generated_epoch, lim = FEED.session==='open' ? 300 : (/pre|post/.test(FEED.session)?660:4500);
  el.className = 'fresh ' + (a<=lim?'ok':(a<=lim*3?'warn':'bad'));
  tx.textContent = 'updated ' + ago(a) + ' ago';
}
function clock(){
  const s = new Date().toLocaleTimeString('en-US',{timeZone:'America/Chicago',hour12:false});
  $('#clock').textContent = s + ' CT'; if(FEED) setFresh();
}
setInterval(clock, 1000); clock();
$('#fresh').addEventListener('click', ()=>refresh(true));
document.addEventListener('visibilitychange', ()=>{ if(!document.hidden) refresh(); });
$('#bookSeg').addEventListener('click', e=>{ const b=e.target.closest('button'); if(!b) return; book=b.dataset.b; [...$('#bookSeg').children].forEach(x=>x.classList.toggle('on',x===b)); render(); });
$('#trSeg').addEventListener('click', e=>{ const b=e.target.closest('button'); if(!b) return; trv=b.dataset.t; [...$('#trSeg').children].forEach(x=>x.classList.toggle('on',x===b)); renderTrades(); });

/* ---------- charts ---------- */
function lineChart(el, pts, opts={}){
  const W=el.clientWidth||600, H=el.clientHeight||240, P={l:52,r:12,t:12,b:22};
  if(!pts.length){ el.innerHTML='<div class="empty">No closed trades yet</div>'; return; }
  const ys=pts.map(p=>p[1]); let mn=Math.min(0,...ys), mx=Math.max(0,...ys); if(mx===mn){mx+=1;mn-=1}
  const pad=(mx-mn)*.08; mn-=pad; mx+=pad;
  const X=i=>P.l+(W-P.l-P.r)*(pts.length===1?1:i/(pts.length-1)), Y=v=>P.t+(H-P.t-P.b)*(1-(v-mn)/(mx-mn));
  const d=pts.map((p,i)=>(i?'L':'M')+X(i).toFixed(1)+' '+Y(p[1]).toFixed(1)).join(' ');
  const last=ys[ys.length-1], col=last>=0?'#36e39b':'#ff5a6e';
  let grid=''; for(let k=0;k<=4;k++){ const v=mn+(mx-mn)*k/4, y=Y(v); grid+=`<line x1="${P.l}" x2="${W-P.r}" y1="${y}" y2="${y}" stroke="#1a2836" stroke-dasharray="2 4"/><text class="axis" x="${P.l-8}" y="${y+3}" text-anchor="end">${fmt$(v)}</text>`; }
  const z=Y(0); let peak=-1e9, ddx=null, ddv=0; ys.forEach((v,i)=>{ peak=Math.max(peak,v); if(v-peak<ddv){ddv=v-peak;ddx=i;} });
  const labs=[0,Math.floor(pts.length/2),pts.length-1].map(i=>`<text class="axis" x="${X(i)}" y="${H-4}" text-anchor="${i===0?'start':i===pts.length-1?'end':'middle'}">${esc(dshort(pts[i][0]).split(' ')[0])}</text>`).join('');
  el.innerHTML=`<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><defs><linearGradient id="eq" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${col}" stop-opacity=".28"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></linearGradient></defs>
   ${grid}<line x1="${P.l}" x2="${W-P.r}" y1="${z}" y2="${z}" stroke="#4d6175"/>
   <path d="${d} L${X(pts.length-1)} ${z} L${X(0)} ${z} Z" fill="url(#eq)"/><path d="${d}" fill="none" stroke="${col}" stroke-width="2.2" stroke-linejoin="round"/>
   ${ddx!=null?`<circle cx="${X(ddx)}" cy="${Y(ys[ddx])}" r="4" fill="#05080c" stroke="#ff5a6e" stroke-width="2"/><text class="axis" x="${X(ddx)}" y="${Y(ys[ddx])+16}" text-anchor="middle" fill="#ff5a6e">max DD</text>`:''}
   <circle cx="${X(pts.length-1)}" cy="${Y(last)}" r="5" fill="${col}"><animate attributeName="r" values="4;7;4" dur="2s" repeatCount="indefinite"/></circle>${labs}</svg>`;
}
function barChart(el, rows){
  const W=el.clientWidth||600, H=el.clientHeight||90; if(!rows.length){el.innerHTML='';return;}
  const mx=Math.max(1,...rows.map(r=>Math.abs(r[1]))), bw=(W-52)/rows.length, z=H/2;
  el.innerHTML=`<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><text class="axis" x="0" y="10">daily P&amp;L</text><line x1="52" x2="${W}" y1="${z}" y2="${z}" stroke="#233547"/>`+
   rows.map((r,i)=>{ const h=Math.max(1,Math.abs(r[1])/mx*(H/2-6)); return `<rect x="${52+i*bw+1}" width="${Math.max(1,bw-2)}" y="${r[1]>=0?z-h:z}" height="${h}" rx="1.5" fill="${r[1]>=0?'#36e39b':'#ff5a6e'}" opacity=".85"><title>${esc(r[0])}: ${fmt$(r[1])}</title></rect>`; }).join('')+'</svg>';
}
function spark(vals, prev){
  vals=(vals||[]).filter(v=>v!=null); if(vals.length<2) return '<svg></svg>';
  const W=160,H=38; let mn=Math.min(...vals), mx=Math.max(...vals); if(prev!=null){mn=Math.min(mn,prev);mx=Math.max(mx,prev);} if(mx===mn){mx+=1;mn-=1}
  const X=i=>i/(vals.length-1)*W, Y=v=>2+(H-4)*(1-(v-mn)/(mx-mn));
  const d=vals.map((v,i)=>(i?'L':'M')+X(i).toFixed(1)+' '+Y(v).toFixed(1)).join(' ');
  const up = prev!=null ? vals[vals.length-1]>=prev : vals[vals.length-1]>=vals[0], c=up?'#36e39b':'#ff5a6e';
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">${prev!=null?`<line x1="0" x2="${W}" y1="${Y(prev)}" y2="${Y(prev)}" stroke="#4d6175" stroke-dasharray="2 3"/>`:''}<path d="${d} L${W} ${H} L0 ${H} Z" fill="${c}" opacity=".10"/><path d="${d}" fill="none" stroke="${c}" stroke-width="1.6"/></svg>`;
}
function hbars(rows, keyLabel){
  if(!rows||!rows.length) return '<div class="empty">No data</div>';
  const mx=Math.max(1,...rows.map(r=>Math.abs(r.total||0)));
  return rows.slice(0,14).map(r=>{ const w=Math.abs(r.total||0)/mx*50; const pos=(r.total||0)>=0;
    return `<div class="hbar"><span class="k" title="${esc(r.name)}">${esc(r.name)}</span><div class="tr"><i style="left:${pos?50:50-w}%;width:${w}%;background:${pos?'#36e39b':'#ff5a6e'}"></i><i style="left:50%;width:1px;background:#4d6175"></i></div><span class="${cls(r.total)}" style="text-align:right">${fmt$(r.total)}</span><span></span><span class="m">n ${r.n} · win ${r.win_rate??'—'}% · PF ${r.pf??'—'} · exp ${fmt$(r.expectancy,0)}</span><span></span></div>`; }).join('');
}

/* ---------- render ---------- */
function render(){
  const F=FEED; setFresh();
  try{ if(window.OctoTAUI) OctoTAUI.trend(F); }catch(e){ console.warn('trend',e); }
  try{ if(window.OctoLive) OctoLive.render(F); }catch(e){ console.warn('live',e); }
  try{ if(window.OctoFlow) OctoFlow.render(F); }catch(e){ console.warn('flow',e); }
  try{ if(window.OctoHub2) OctoHub2.render(F); }catch(e){ console.warn('hub2',e); }
  $('#session').textContent = ({open:'market open',pre:'pre-market',post:'after close',closed:'closed',weekend:'weekend'})[F.session]||F.session;
  $('#session').className = 'chip session ' + (F.session==='open'?'open':'');
  // ticker
  const tk = F.market.map(m=>`<span data-tk="${esc(m.ticker)}" role="button"><b>${esc(m.ticker)}</b><span class="num">${fmtN(m.price)}</span> <span class="${cls(m.chg_pct)} num">${pct(m.chg_pct)}</span></span>`).join('')
    + (F.alerts||[]).filter(a=>a.level==='red'||a.level==='amber').slice(0,6).map(a=>`<span class="al"><b>⚑ ${esc(a.src)}</b>${esc(a.text)}</span>`).join('');
  $('#ticker').innerHTML = tk + tk;
  // KPIs
  const P=F.pnl[book], S=P.stats||{};
  const k=(l,v,s,c,hero)=>`<div class="kpi${hero?' hero':''}"><div class="l">${l}</div><div class="v ${c||''}">${v}</div><div class="s">${s||''}</div></div>`;
  $('#s-pnl').innerHTML =
    k('Today realized', fmt$(P.today,2), `${book==='mav_book'?'Maverick book':'Full ledger'} · ${dshort(F.generated_at)}`, cls(P.today), true) +
    (()=>{ const LV=F.live; if(LV&&LV.account){ const S=LV.spreads||[], LO=LV.loose||[]; const u=S.reduce((a,c)=>a+(c.pl_mid||0),0)+LO.reduce((a,p)=>a+(p.unrealized_pl||0),0); return k('Open P&amp;L', fmt$(u,2), `${S.length+LO.length} open · Alpaca ${t5(LV.as_of)} CT`, cls(u)); } return k('Open P&amp;L', fmt$(F.pnl.open_pl,2), `${F.book.n_open} open · marks ${ago(F.book.file_age_s)} old`, cls(F.pnl.open_pl)); })() +
    k('Week', fmt$(P.wtd,0), 'week to date', cls(P.wtd)) +
    k('Month', fmt$(P.mtd,0), 'month to date', cls(P.mtd)) +
    k('All-time', fmt$(S.total,0), `${S.n||0} closed trades`, cls(S.total)) +
    k('Win rate', S.win_rate!=null?S.win_rate+'%':'—', `${S.wins||0}W · ${S.losses||0}L`, S.win_rate>=50?'pos':'amb') +
    k('Profit factor', S.pf??'—', `avg win ${fmt$(S.avg_win,0)} / loss ${fmt$(S.avg_loss,0)}`, S.pf>=1?'pos':'neg') +
    k('Expectancy', fmt$(S.expectancy,2), 'per trade', cls(S.expectancy)) +
    k('Max drawdown', fmt$(S.max_dd,0), `best ${fmt$(S.best,0)} · worst ${fmt$(S.worst,0)}`, 'neg') +
    k('Closed today', String(P.today_n??0), `${F.decisions&&F.decisions.filter(d=>(d.last_ts||'').slice(0,10)===(F.generated_at||'').slice(0,10)).length||0} decision records today`, 'flat') +
    k('Streak', S.streak? (S.streak>0?'W'+S.streak:'L'+(-S.streak)) : '—', 'current run', S.streak>0?'pos':'neg');
  lineChart($('#curve'), P.curve||[]); barChart($('#daily'), P.daily||[]);
  // positions
  const ps=F.book.positions||[];
  $('#bookMeta').textContent = `marks ${ago(F.book.file_age_s)} old · ${F.book.ts?t5(F.book.ts):'—'} CT`;
  $('#positions').innerHTML = ps.length ? ps.map(p=>{ const used=p.pct_of_max_loss; return `<div class="poscard"><div class="t"><span>${esc(p.pos)}</span><span class="num ${cls(p.pl)}">${fmt$(p.pl,2)}</span></div>
     <div class="sub num" style="margin:4px 0 0">${p.mid!=null?`mid ${fmtN(p.mid)} · bid ${fmtN(p.bid)} / ask ${fmtN(p.ask)}`:''}${p.close_debit_mid!=null?`close mid ${fmtN(p.close_debit_mid)} · nat ${fmtN(p.close_debit_nat)}`:''}${p.spot!=null?` · spot ${fmtN(p.spot)}`:''}${p.pl_pct!=null?` · ${pct(p.pl_pct,1)}`:''}${p.mark_source?` · ${esc(p.mark_source)} ${ago(p.mark_age_s)}`:''}</div>
     ${used!=null?`<div class="bar"><i style="width:${Math.min(100,Math.max(0,used))}%"></i></div><div class="sub num">${fmtN(used,1)}% of max loss ${fmt$(p.max_loss,0)}</div>`:''}
     ${p.stop_signal&&p.stop_signal.fire?`<div class="tag dn" style="margin-top:6px">STOP SIGNAL · ${esc(p.stop_signal.why)}</div>`:''}</div>`; }).join('')
    : (F.live&&(F.live.spreads||[]).length) ? `<div class="empty"><span class="oct">🐙</span><b>${F.live.spreads.length} open on Alpaca paper</b>Live marks, exits and P&amp;L are in <a href="#s-live" style="color:var(--teal)">Live trades ↑</a>. This board reads pos_monitor's positions.json, which is behind today.</div>`
    : `<div class="empty"><span class="oct">🐙</span><b>Book is flat</b>No open paper positions right now. ${F.session==='open'?'Maverick is scanning.':''}</div>`;
  const ap=F.exit_plans.active||[];
  $('#plans').innerHTML = ap.length ? ap.map(p=>`<div class="plan"><b class="mono">${esc(p.plan_id)}</b> <span class="tag vi">${esc(p.status)}</span><div class="sub num">${esc((p.legs||[]).join(' / '))}</div><div class="sub num">entry ${fmtN(p.entry_px)} ${esc(p.entry_kind||'')} · TP ${fmtN(p.tp)} · stop ${fmtN(p.stop)} · time exit ${esc(dshort(p.time_exit))}</div><div style="margin-top:4px">${esc(p.thesis)}</div></div>`).join('')
    : `<div class="sub">No active exit plans.</div><h3>Recent exits</h3>${(F.recent_closed||[]).slice(0,7).map(r=>`<div class="fl" style="margin-bottom:4px"><span><b>${esc(r.ticker)}</b> <span class="sub" style="margin:0">${esc(dshort(r.exit_ts))} · ${esc(r.reason||'')}</span></span><span class="${cls(r.pnl)}">${fmt$(r.pnl,0)}</span></div>`).join('')}<div class="sub" style="display:none"> ${(F.exit_plans.recent_closed||[]).slice(0,3).map(p=>`${esc(p.plan_id)} <span class="${cls(p.pnl_usd)}">${fmt$(p.pnl_usd)}</span>`).join(' · ')||'—'}</div>`;
  // market tiles
  $('#mktMeta').textContent = `tape ${F.tape.status||'—'} · ${F.tape.source||''} · ${ago(F.tape.file_age_s)} old · Δ vs official prior close · tap a ticker for charts, chain and history`;
  $('#market').innerHTML = F.market.map(m=>{ const lf=m.last_flag||{};
    return `<div class="tile" data-tk="${esc(m.ticker)}" role="button" tabindex="0"><div class="h"><span class="tk">${esc(m.ticker)}</span><span class="ch num ${cls(m.chg_pct)}">${pct(m.chg_pct)}</span></div>
      <div class="px num">${fmtN(m.price)}</div>${spark(m.spark&&m.spark.closes, m.prior_close)}
      <div class="tags">${m.vwap_state?`<span class="tag ${m.vwap_state==='above'?'up':'dn'}">vwap ${esc(m.vwap_state)}</span>`:''}${m.orb_state?`<span class="tag ${m.orb_state==='INSIDE'?'':(/UP|ABOVE/.test(m.orb_state)?'up':'dn')}">orb ${esc(m.orb_state)}</span>`:''}${m.gap_pct!=null?`<span class="tag">gap ${pct(m.gap_pct,1)}</span>`:''}${m.stale?'<span class="tag am">stale</span>':''}</div>
      <div class="lf">${lf.flag?`${esc(lf.flag)} ${esc(t5(lf.ts_ct))} @ ${fmtN(lf.price)}`:'no flags'} · vwap ${fmtN(m.vwap)}</div></div>`; }).join('');
  // loops
  const L=(F.loops||[]).slice(); if(F.relay){ const ra=ageOf(F.relay.ntfy_last); L.push({name:'feed_relay',owner:'Dave',alive:!!F.relay.ntfy_ok,pid:'ntfy',activity_age_s:ra,status:F.relay.ntfy_ok===false?'warn':(F.relay.ntfy_ok?'ok':'idle')}); } const nd=L.filter(l=>l.status==='down').length, nw=L.filter(l=>l.status==='warn').length;
  $('#healthMeta').innerHTML = `<span class="${nd?'neg':nw?'amb':'pos'}">${L.length-nd-nw}/${L.length} healthy</span>${F.start_all_locked?' · <span class="amb">start_all reruns blocked by held lock</span>':''}`;
  $('#loops').innerHTML = L.map(l=>`<div class="lp ${l.status}" title="${esc(l.name)}"><i></i><div style="min-width:0"><b>${esc(l.name)}</b><small>${esc(l.owner)} · ${l.alive?(String(l.pid)==='ntfy'?'relay ntfy':'pid '+l.pid):'not running'} · ${l.activity_age_s!=null?'out '+ago(l.activity_age_s):'no output'}</small></div></div>`).join('');
  // agents
  const AC={teal:'linear-gradient(135deg,#3ff5d0,#1bb89a)',amber:'linear-gradient(135deg,#ffcf7a,#ff9f1c)',violet:'linear-gradient(135deg,#b3a0ff,#7552ff)',rose:'linear-gradient(135deg,#ffb3d1,#ff5a9a)',sky:'linear-gradient(135deg,#9adfff,#2a9df4)'};
  $('#agents').innerHTML = (F.agents||[]).map(a=>`<div class="ag"><div class="av" style="background:${AC[a.color]||AC.sky}">${esc(a.name[0])}</div><div><div class="n"><span>${esc(a.name)}</span><small>${a.last_ts?esc(dshort(a.last_ts))+' · '+ago(ageOf(a.last_ts))+' ago':''}</small></div><div class="r">${esc(a.role)}</div><p>${esc(a.text)}</p></div></div>`).join('');
  // alerts
  const AL=F.alerts||[]; $('#alertMeta').textContent = `${AL.filter(a=>a.level==='red').length} red · ${AL.filter(a=>a.level==='amber').length} amber · ${AL.length} total`;
  $('#alerts').innerHTML = AL.map(a=>`<div class="it ${esc(a.level)}"><time>${esc(dshort(a.ts))}</time><div><span class="src">${esc(a.src)}</span>${esc(a.text)}${a.repeats>1?` <span class="sub">×${a.repeats}</span>`:''}</div></div>`).join('') || '<div class="empty">No alerts</div>';
  // decisions
  $('#decisions').innerHTML = (F.decisions||[]).slice(0,8).map(d=>`<div class="dec"><div class="t"><span>${esc(d.record_id)}</span><span>${d.verdict?`<span class="verdict v-${esc(d.verdict)}">${esc(d.verdict)}</span>`:''} ${d.decision?`<span class="verdict v-${esc(String(d.decision).toUpperCase())}">${esc(String(d.decision).toUpperCase())}</span>`:''}</span></div><div class="sub">${esc(dshort(d.first_ts))} → ${esc(t5(d.last_ts))}</div><div class="stages">${(d.stages||[]).map(s=>`<span class="stg">${esc(s)}</span>`).join('')}</div></div>`).join('') || '<div class="empty">No decision records</div>';
  $('#learning').innerHTML = (F.learning||[]).slice(0,30).map(l=>`<div class="it ${l.event==='pass'?'grey':(/loss|stop|fail/i.test(l.event||'')?'red':(/win|tp|profit/i.test(l.event||'')?'green':'blue'))}"><time>${esc(dshort(l.ts))}</time><div><span class="src">${esc(l.event)}</span>${l.plan_id?`<span class="mono sub" style="margin:0 6px 0 0">${esc(l.plan_id)}</span>`:''}${esc(l.note)}</div></div>`).join('');
  renderTrades();
  const g = F.pnl[book];
  $('#bystrat').innerHTML = hbars(book==='mav_book'?g.by_strategy:g.by_class);
  $('#byticker').innerHTML = hbars(g.by_ticker);
  // universe
  const U=F.universe||{};
  $('#uniMeta').textContent = `${U.status||'—'} · ${dshort(U.as_of)} · pass ${U.pass_count??'—'}/${U.count??'—'} of ${U.candidates??'—'}`;
  const ph=(U.pass_history||[]); const phm=Math.max(1,...ph.map(p=>p[1]||0));
  $('#universe').innerHTML = `<div class="sub num" style="margin-bottom:6px">Final-pass history · ${esc(ph.map(p=>p[1]).join(' · '))}</div><div style="display:flex;gap:4px;align-items:flex-end;height:64px;margin-bottom:4px">${ph.map(p=>{ const hh=56, ph2=Math.max(2,(p[1]||0)/phm*56); return `<div title="${esc(p[0])}: ${p[1]}/${p[2]}" style="flex:1;height:${hh}px;background:#1a2836;border-radius:3px;position:relative"><div style="position:absolute;left:0;right:0;bottom:0;height:${ph2}px;background:#3ff5d0;border-radius:3px"></div></div>`; }).join('')}</div><div class="sub" style="display:flex;justify-content:space-between;margin:0 0 10px"><span>${esc(ph.length?ph[0][0].slice(4,6)+'/'+ph[0][0].slice(6):'')}</span><span>names passing the final filter, of ${esc(ph.length?ph[ph.length-1][2]:'—')} scored</span><span>${esc(ph.length?ph[ph.length-1][0].slice(4,6)+'/'+ph[ph.length-1][0].slice(6):'')}</span></div>
    <div class="tablewrap" style="max-height:300px"><table><tr><th>ticker</th><th class="n">px</th><th class="n">spread</th><th class="n">min-leg OI</th><th class="n">ADV20</th><th>OI</th><th>spr</th><th>ADV</th><th>pass</th></tr>${(U.rows||[]).map(r=>`<tr><td><b>${esc(r.ticker)}</b></td><td class="n">${fmtN(r.underlying_price)}</td><td class="n">${r.spread_pct!=null?(r.spread_pct*100).toFixed(1)+'%':'—'}</td><td class="n">${fmtN(r.oi_min_leg,0)}</td><td class="n">${r.adv20?(r.adv20/1e6).toFixed(1)+'M':'—'}</td><td>${r.oi_ok?'✓':'<span class="neg">✗</span>'}</td><td>${r.spread_ok?'✓':'<span class="neg">✗</span>'}</td><td>${r.adv_ok?'✓':'<span class="neg">✗</span>'}</td><td>${r.pass?'<span class="pos">PASS</span>':'<span class="neg">—</span>'}</td></tr>`).join('')}</table></div>`;
  $('#dcs').innerHTML = (F.data_checks||[]).map(d=>`<div class="it ${d.verdict==='PASS'?'green':d.verdict==='FLAG'?'amber':'red'}"><time>${esc(dshort(d.checked_ct))}</time><div><span class="verdict v-${esc(d.verdict)}">${esc(d.verdict)}</span> <b class="mono">${esc(d.record_id)}</b><div class="sub" style="margin:3px 0">net mid ${fmtN(d.net_mid,3)} · spot ${fmtN(d.spot)} · ${esc(d.quote_source||'')} · xcheck ${esc(d.xcheck||'—')}</div>${(d.fails||[]).map(f=>`<div class="neg" style="font-size:12px">✗ ${esc(typeof f==='string'?f:JSON.stringify(f))}</div>`).join('')}${(d.flags||[]).slice(0,3).map(f=>`<div class="amb" style="font-size:12px">⚑ ${esc(f)}</div>`).join('')}</div></div>`).join('') || '<div class="empty">No data checks</div>';
  // setups
  const SU=F.setups||{};
  $('#setMeta').textContent = SU.date?`${SU.date} · written ${t5(SU.written_at)}${SU.vix?` · VIX ${SU.vix.vix}`:''}`:'—';
  $('#setups').innerHTML = ((SU.setups||[]).length?(SU.setups||[]).map(s=>`<div class="plan">${esc(typeof s==='string'?s:JSON.stringify(s))}</div>`).join(''):`<div class="empty" style="text-align:left"><b>No qualified setups today</b>${esc(SU.no_setups_reason||'')}</div>`)
    + `<h3>Tape notes</h3>` + (SU.tape_notes||[]).map(n=>{ const m=String(n).match(/^(\w+): (up|down)/); return `<div class="fl" style="margin-bottom:4px"><span><b>${esc(m?m[1]:'')}</b> ${esc(String(n).replace(/^\w+: /,''))}</span>${m?`<span class="tag ${m[2]==='up'?'up':'dn'}">${m[2]}</span>`:''}</div>`; }).join('');
  const E=F.earnings||{};
  $('#earnMeta').textContent = `${E.source||''} · ${dshort(E.generated_at)}`;
  $('#earnings').innerHTML = `<div class="tablewrap" style="max-height:330px"><table><tr><th>date</th><th>ticker</th><th>timing</th><th>in</th></tr>${(E.upcoming_30d||[]).map(e=>`<tr><td class="mono">${esc(dshort(e.date))}</td><td><b class="${e.allowlist?'amb':''}">${esc(e.ticker)}</b></td><td>${esc(e.timing||'')}${e.estimated?' (est)':''}</td><td>${e.allowlist?'<span class="tag am">allowlist</span>':''}</td></tr>`).join('')}</table></div>${(E.allowlist_unknown||[]).length?`<div class="sub" style="margin-top:8px">Unverified dates for allowlist: ${esc(E.allowlist_unknown.join(', '))}</div>`:''}`;
  // william
  const WI=F.william||{}, HR=WI.hit_rate||{};
  $('#willMeta').textContent = `${HR.total||0} forecasts`;
  const p=HR.pct||0, C=2*Math.PI*28;
  $('#forecasts').innerHTML = `<div class="ring"><svg viewBox="0 0 70 70"><circle cx="35" cy="35" r="28" fill="none" stroke="#1a2836" stroke-width="7"/><circle cx="35" cy="35" r="28" fill="none" stroke="#8b6cff" stroke-width="7" stroke-linecap="round" stroke-dasharray="${C*p/100} ${C}" transform="rotate(-90 35 35)"/><text x="35" y="39" text-anchor="middle" font-family="JetBrains Mono" font-size="13" font-weight="700" fill="#e6f0f7">${HR.pct!=null?Math.round(p)+'%':'—'}</text></svg><div><b>Hit rate</b><div class="sub" style="margin:0">${HR.hits||0} hits of ${HR.scored||0} scored</div></div></div>
    <div class="tablewrap" style="max-height:300px"><table><tr><th>target</th><th>und</th><th>call</th><th class="n">conf</th><th class="n">ref</th><th class="n">actual</th><th>hit</th></tr>${(WI.forecasts||[]).map(f=>`<tr><td class="mono">${esc(dshort(f.target_date))}</td><td><b>${esc(f.underlying)}</b></td><td class="${/up/.test(f.predicted_direction)?'pos':/down/.test(f.predicted_direction)?'neg':''}">${esc(f.predicted_direction)}</td><td class="n">${esc(f.confidence_pct)}%</td><td class="n">${esc(f.ref_price)}</td><td class="n">${esc(f.actual_close||'…')}</td><td>${f.hit==='1'?'<span class="pos">HIT</span>':f.hit==='0'?'<span class="neg">MISS</span>':'<span class="flat">open</span>'}</td></tr>`).join('')}</table></div>`;
  const BR=WI.briefing;
  $('#briefMeta').textContent = BR?BR.date:'—';
  $('#briefing').innerHTML = BR? BR.text.split('\n').filter(Boolean).map(l=> l.startsWith('#')?`<h1>${esc(l.replace(/^#+\s*/,''))}</h1>`:`<p>${esc(l).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>')}</p>`).join('') : '<div class="empty">No briefing</div>';
  // intraday slate (William)
  const SL=WI.slate||[], SHR=WI.slate_hit_rate||{};
  const slToday=(F.generated_at||'').slice(0,10);
  const WINL={day:'8:15 day',am:'10:30 am',noon:'12:30 noon',power:'2:00 power',alert:'alert'};
  const slWhen=r=>{ const lab=WINL[String(r.window||'').toLowerCase()]||r.window||''; return (r.date&&r.date!==slToday)?`${dshort(r.date)} ${lab}`:lab; };
  const slDir=d=>{ const u=String(d||'').toUpperCase(); return u==='UP'?'pos':u==='DOWN'?'neg':'flat'; };
  const slHit=r=>{ const res=String(r.result||''); if(/^HIT/i.test(res)) return '<span class="pos">HIT</span>'; if(/^MISS/i.test(res)) return '<span class="neg">MISS</span>'; return '<span class="flat">open</span>'; };
  const nToday=SL.filter(r=>r.date===slToday).length;
  $('#slateMeta').textContent = SHR.scored
    ? `${nToday} today · slate hit rate ${SHR.hits}/${SHR.scored}${SHR.pct!=null?` (${Math.round(SHR.pct)}%)`:''}`
    : `${nToday||SL.length} today`;
  $('#slate').innerHTML = SL.length
    ? `<div class="tablewrap slatewrap"><table><tr><th>slate</th><th>ticker</th><th>call</th><th class="n">conf</th><th class="n">ref</th><th class="n">target</th><th class="n">invalid</th><th>hit</th><th>reason</th></tr>${SL.map(r=>`<tr><td class="mono">${esc(slWhen(r))}</td><td><b>${esc(r.ticker)}</b>${r.qualifies==='true'?' <span class="slate-star" title="qualifies">★</span>':''}</td><td class="${slDir(r.direction)}">${esc(String(r.direction||'').toUpperCase())}</td><td class="n">${r.confidence!==''&&r.confidence!=null?esc(r.confidence)+'%':'—'}</td><td class="n">${esc(r.ref||'—')}</td><td class="n">${esc(r.target||'—')}</td><td class="n mono">${esc(r.invalidation||'—')}</td><td>${slHit(r)}</td><td class="slate-rsn" title="${esc(r.reason||'')}">${esc(r.reason||'')}</td></tr>`).join('')}</table></div>`
    : '<div class="empty">No intraday slate yet</div>';
  // tape flags
  const TF=F.tape_flags||[]; $('#tapeMeta').textContent = `${TF.length} today · newest ${TF[0]?t5(TF[0].ts_ct):'—'}`;
  $('#tapeflags').innerHTML = TF.map(f=>`<div class="fl"><span><b>${esc(f.ticker)}</b> <span class="${/UP|RECLAIM/.test(f.flag)?'pos':/DOWN|LOSS|FAIL/.test(f.flag)?'neg':''}">${esc(f.flag)}</span></span><span class="sub" style="margin:0">${esc(t5(f.ts_ct))} @ ${fmtN(f.price)}</span></div>`).join('') || '<div class="empty">No tape flags yet today</div>';
  $('#missing').innerHTML = `<div class="miss">${(F.missing||[]).map(m=>`<div><b>${esc(m.source)}</b>${esc(m.why)}</div>`).join('')}</div>`;
  $('#srcTxt').textContent = `Feed ${F.generated_at} · source: ${SRC}.`;
}
function renderTrades(){
  if(!FEED) return;
  if(trv==='mav'){
    const R=FEED.recent_closed||[];
    $('#trades').innerHTML = `<table><tr><th>exit CT</th><th>trade</th><th>ticker</th><th>strategy</th><th class="n">entry</th><th class="n">exit</th><th class="n">P&amp;L</th><th class="n">% risk</th><th>reason</th></tr>${R.map(r=>`<tr><td class="mono">${esc(dshort(r.exit_ts))}</td><td class="mono">${esc(r.id)}</td><td><b>${esc(r.ticker)}</b></td><td>${esc(r.strategy)}</td><td class="n">${fmtN(r.entry_px)} ${r.entry_kind==='debit'?'DR':r.entry_kind==='credit'?'CR':''}</td><td class="n">${fmtN(r.exit_px)}</td><td class="n ${cls(r.pnl)}"><b>${fmt$(r.pnl,2)}</b></td><td class="n ${cls(r.pct_of_risk)}">${r.pct_of_risk!=null?pct(r.pct_of_risk,0):'—'}</td><td class="w">${esc(r.reason)}</td></tr>`).join('')}</table>`;
  } else {
    const R=FEED.ledger_recent||[];
    $('#trades').innerHTML = `<table><tr><th>exit CT</th><th>contract</th><th>ticker</th><th>class</th><th>structure</th><th class="n">P&amp;L</th><th class="n">%</th><th class="n">hold</th><th>reason</th></tr>${R.map(r=>`<tr><td class="mono">${esc(dshort(r.exit_ts))}</td><td class="mono">${esc(r.occ||r.id)}</td><td><b>${esc(r.ticker)}</b></td><td>${esc(r.class)}</td><td>${esc(r.structure)}</td><td class="n ${cls(r.pnl)}"><b>${fmt$(r.pnl,2)}</b></td><td class="n ${cls(r.pnl_pct)}">${r.pnl_pct!=null?pct(r.pnl_pct,0):'—'}</td><td class="n">${r.hold_min!=null?Math.round(r.hold_min)+'m':'—'}</td><td class="w">${esc(r.reason)}</td></tr>`).join('')}</table>`;
  }
}
window.addEventListener('resize', ()=>{ if(FEED){ clearTimeout(window._rz); window._rz=setTimeout(render,150);} });
window.OCTO={get FEED(){return FEED}, $, esc, fmt$, fmtN, pct, cls, t5, dshort, ago, lineChart};
refresh();
})();
