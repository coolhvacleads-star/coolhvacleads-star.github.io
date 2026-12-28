/* Octostock Hub v2 panels (Dave 12/28/2026): Robot Pickers, Shadow Learner, Data Collected. Read-only render of feed.json. */
(()=>{
'use strict';
const $ = s => document.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const n0 = v => v==null||isNaN(v) ? '—' : Number(v).toLocaleString('en-US');
const n1 = (v,d=1) => v==null||isNaN(v) ? '—' : Number(v).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});
const usd = v => v==null||isNaN(v) ? '—' : (v<0?'−':(v>0?'+':''))+'$'+Math.abs(v).toLocaleString('en-US',{minimumFractionDigits:0,maximumFractionDigits:2});
const pc = (v,d=1) => v==null||isNaN(v) ? '—' : (v>0?'+':v<0?'−':'')+(Math.abs(v)*100).toFixed(d)+'%';
const cls = v => v==null||isNaN(v)||v===0 ? 'flat' : (v>0?'pos':'neg');
const ago = s => { if(s==null||isNaN(s)) return '—'; s=Math.max(0,Math.round(s)); if(s<90) return s+'s ago'; if(s<5400) return Math.round(s/60)+'m ago'; if(s<172800) return (s/3600).toFixed(1)+'h ago'; return Math.round(s/86400)+'d ago'; };
const hm = s => { if(!s) return '—'; const m=String(s).match(/^(\d{4})-(\d\d)-(\d\d)T(\d\d:\d\d)/); return m? `${+m[2]}/${+m[3]} ${m[4]} CT` : String(s); };
const tag = (t, c='') => `<span class="tag ${c}">${esc(t)}</span>`;
const kpi = (l, v, s='', c='') => `<div class="kpi h2k"><div class="l">${esc(l)}</div><div class="v ${c}">${v}</div><div class="s">${s}</div></div>`;
const bars = (rows, key, label, color='') => {
  if(!rows || !rows.length) return '<div class="h2-none">none yet</div>';
  const max = Math.max(...rows.map(r=>Number(r[key])||0), 1);
  return `<div class="h2-bars">${rows.map(r=>`<div class="h2-bar"><span class="bl" title="${esc(r[label])}">${esc(r[label])}</span><span class="bt"><i class="${color}" style="width:${Math.max(2,100*(Number(r[key])||0)/max)}%"></i></span><span class="bn num">${n0(r[key])}</span></div>`).join('')}</div>`;
};
const dot = st => `<i class="h2-dot ${esc(st||'')}"></i>`;

function robot(R){
  const el = $('#robotBody'); if(!el) return;
  if(!R || R.error){ el.innerHTML = `<div class="empty">Robot picker telemetry unavailable${R&&R.error?' · '+esc(R.error):''}</div>`; return; }
  const T = R.today || {}, dv = R.debit_verticals || {}, rg = R.risk_gate || {}, ex = R.exits || {}, ros = R.roster || {}, ls = R.lock_shadow || {}, h = R.history || {};
  const meta = $('#robotMeta'); if(meta) meta.textContent = `today ${T.date||''} · positions file ${hm(R.positions_updated_ct)}`;
  const health = (R.health||[]).map(x=>`<div class="h2-hp ${esc(x.status)}">${dot(x.status)}<div><b>${esc(x.name)}</b><small>${x.pids&&x.pids.length?'running':'not running'} · heartbeat ${ago(x.age_s)}</small></div></div>`).join('');
  const stages = (ex.profit_lock||[]).map((s,i)=>`<div class="h2-stage"><span class="sn">${i+1}</span><b>${esc(s.at)}</b><small>stop → ${esc(s.stop_moves_to)}</small></div>`).join('');
  const open = (R.open_positions||[]);
  const openHtml = open.length ? `<div class="tablewrap"><table class="h2-table"><thead><tr><th>Ticker</th><th>Structure</th><th>Fill</th><th>Stop</th><th>Peak</th><th>Lock stage</th><th>Entered</th></tr></thead><tbody>${open.map(p=>`<tr><td><b>${esc(p.ticker)}</b> ${esc(p.direction||'')}</td><td>${esc(p.structure)}</td><td class="num">${n1(p.fill,2)}</td><td class="num">${n1(p.stop,2)}</td><td class="num">${n1(p.high_water,2)}</td><td>${tag(({initial:'initial −30% stop',be_lock:'breakeven lock',profit_lock:'profit lock +25%',trail:'2x trail'})[p.lock_stage]||p.lock_stage, p.lock_stage==='initial'?'':'up')}</td><td class="num">${esc(hm(p.entry_ct))}</td></tr>`).join('')}</tbody></table></div>` : '<div class="h2-none">No open robot positions</div>';
  const sigs = (T.signals_list||[]);
  const sigHtml = sigs.length ? `<div class="tablewrap"><table class="h2-table"><thead><tr><th>Time</th><th>Ticker</th><th>Structure</th><th>Dir</th><th>Strategy</th><th>Delta</th></tr></thead><tbody>${sigs.slice().reverse().map(s=>`<tr><td class="num">${esc(s.time_ct)}</td><td><b>${esc(s.ticker)}</b></td><td>${esc(s.structure)}</td><td>${esc(s.direction||'')}</td><td>${esc(s.strategy||'')}</td><td class="num">${s.delta==null?'—':Number(s.delta).toFixed(2)}</td></tr>`).join('')}</tbody></table></div>` : `<div class="h2-none">No signals yet today · last signal ${esc(hm(T.last_signal_ct))}</div>`;
  const fills = (T.fills_list||[]), exits = (T.exits_list||[]);
  const fillHtml = (fills.length||exits.length) ? `<div class="tablewrap"><table class="h2-table"><thead><tr><th>Time</th><th>Event</th><th>Ticker</th><th>Structure</th><th>Price</th><th>Result</th></tr></thead><tbody>${fills.map(f=>`<tr><td class="num">${esc(f.time_ct)}</td><td>${tag('entry fill','up')}</td><td><b>${esc(f.ticker)}</b></td><td>${esc(f.structure)}</td><td class="num">${n1(f.fill,2)}</td><td></td></tr>`).join('')}${exits.map(f=>`<tr><td class="num">${esc(f.time_ct)}</td><td>${tag('exit · '+(f.reason||''),'dn')}</td><td><b>${esc(f.ticker)}</b></td><td>${esc(f.structure)}</td><td class="num">${n1(f.exit,2)}</td><td class="num ${cls(f.pnl_usd)}">${usd(f.pnl_usd)}</td></tr>`).join('')}</tbody></table></div>` : '<div class="h2-none">No robot fills yet today</div>';
  const sc = R.signal_cycle || {};
  el.innerHTML = `
  <div class="eng-status h2-badges">
    ${tag('PAPER ONLY · forever','up')}
    ${tag('Debit verticals ' + (dv.on?'ON':'OFF'), dv.on?'up':'am')}
    ${tag(R.kill_switch_engaged?'Kill switch ENGAGED':'Kill switch armed (not engaged)', R.kill_switch_engaged?'dn':'')}
    ${tag('Limit orders only · 1 lot max')}
    ${tag('Legacy Greg parked · shut down, step_greg off','vi')}
  </div>
  <div class="h2-health">${health}</div>
  <div class="grid h2-kpis">
    ${kpi('Signals today', n0(T.signals), Object.keys(T.signals_by_structure||{}).length?esc(Object.entries(T.signals_by_structure).map(([k,v])=>k+' '+v).join(' · ')):'single / vertical')}
    ${kpi('Entry fills today', n0(T.entry_fills), `${n0(T.exits)} exits`)}
    ${kpi('Open positions', n0(R.n_open), 'robot book')}
    ${kpi('Realized today', usd(T.realized_pnl_usd), 'robot exits today', cls(T.realized_pnl_usd))}
    ${kpi('Runner rejections', n0(T.runner_rejections), `${n0(T.runner_debit_vertical_rejections)} debit-vertical`)}
    ${kpi('Signal-engine rejects', n0(T.signal_engine_rejects), T.reject_log_present?`${n0(T.debit_vertical_reject_rows)} with vertical diagnostics`:'reject log starts at first reject')}
  </div>
  <div class="grid h2-three">
    <div><h3>Day-1 roster</h3><ul class="eng-list">
      <li>${tag('Tier 1 · Semis','vi')} <b>${esc((ros.tier1||[]).join(', '))}</b> + <b>AVGO</b> ${esc((ros.tier1_conditional||{}).AVGO||'')}</li>
      <li>${tag('Tier 2','am')} <b>${esc((ros.tier2||[]).join(', '))}</b> — ${esc(ros.tier2_rule||'')}</li>
      <li>${tag('Big mover')} ${esc(ros.big_mover||'')}</li>
      <li class="h2-mut">Signal cycle ${esc(hm(sc.cycle_ct))} · ${sc.in_entry_window?'in entry window':'outside entry window'} · AVGO ATM spread ${sc.avgo_atm_spread_pct==null?'—':n1(sc.avgo_atm_spread_pct,1)+'%'} ${sc.avgo_ok?'(ok)':'(gated)'}</li>
    </ul></div>
    <div><h3>Risk gate <em class="sub">locked</em></h3><div class="eng-guards">
      <span>Max risk $${esc((rg.max_risk_usd||{}).intraday)} intraday / $${esc((rg.max_risk_usd||{}).big_mover)} big mover</span>
      <span>Single leg |delta| ≥ ${esc(rg.single_leg_min_abs_delta)}</span><span>Vertical long leg |delta| ≥ ${esc(rg.vertical_long_leg_min_abs_delta)}</span>
      <span>Missing delta → ${esc(rg.missing_delta)}</span><span>Per-leg spread ≤ ${Math.round((rg.per_leg_max_rel_spread||0)*100)}% of mid</span>
      <span>Vertical package spread ${esc(rg.vertical_package_spread)}</span><span>Width ≤ $${n1((rg.vertical_max_width||{}).intraday,2)} intraday / $${n1((rg.vertical_max_width||{}).big_mover,2)} big mover</span>
      <span>${esc(rg.max_concurrent)} concurrent · ${esc(rg.max_entries_per_day)} entries/day · ${esc(rg.max_open_per_ticker)} open per ticker</span>
      <span>Entries ${esc(rg.entry_window_ct)} CT · 0DTE cutoff ${esc(rg.zero_dte_cutoff_ct)} CT</span>
    </div></div>
    <div><h3>Exits · profit-lock trail</h3>
      <div class="h2-stages">${stages}</div>
      <div class="eng-guards" style="margin-top:8px"><span class="stop">${esc(ex.hard_stop)}</span><span>${esc(ex.confirm_polls)}-poll confirm on lock exits</span><span>${esc(ex.applies_to)}</span><span>Flatten ${esc(rg.flatten_ct)} CT</span></div>
      <div class="h2-mut" style="margin-top:8px">Lock-shadow: <b>${n0(ls.would_have_reached_2x)}</b> lock exits would have reached 2× · ${n0(ls.tracked)} tracked${ls.file_present?'':' · no lock exits yet'}</div>
    </div>
  </div>
  <div class="grid h2-three">
    <div><h3>Today's signals</h3>${sigHtml}</div>
    <div><h3>Today's fills &amp; exits</h3>${fillHtml}</div>
    <div><h3>Open positions · profit-lock stage</h3>${openHtml}</div>
  </div>
  <div class="grid h2-three">
    <div><h3>Runner rejections today · by reason</h3>${bars(T.runner_rejections_by_reason,'n','reason','coral')}</div>
    <div><h3>Signal-engine rejects today · by reason</h3>${bars(T.signal_engine_rejects_by_reason,'n','reason','amber')}${T.reject_log_present?'':'<div class="h2-mut">The signal engine writes this log when it first rejects a candidate.</div>'}</div>
    <div><h3>Debit-vertical drops today <em class="sub">dv_diag</em></h3>${bars(T.dv_drops,'n','drop','violet')}
      <div class="h2-mut" style="margin-top:8px">Robot history ${esc(h.first_day||'')} → ${esc(h.last_day||'')}: ${n0(h.closed_total)} closed · ${n0(h.wins)} win · <span class="${cls(h.pnl_usd)}">${usd(h.pnl_usd)}</span> · exits ${esc(Object.entries(h.by_exit||{}).map(([k,v])=>k+' '+v).join(', '))}</div></div>
  </div>`;
}

function learner(L){
  const el = $('#learnerBody'); if(!el) return;
  if(!L || L.error){ el.innerHTML = `<div class="empty">Shadow learner telemetry unavailable${L&&L.error?' · '+esc(L.error):''}</div>`; return; }
  const meta = $('#learnerMeta'); if(meta) meta.textContent = `status ${hm(L.status_updated_ct)} (${ago(L.status_age_s)})`;
  const P = L.promotion || {}, D = L.dev || {}, G = L.disk_guard || {};
  const stCls = L.state==='running' ? 'up' : 'am';
  const hz = L.horizons || [];
  const sh = L.shadow_by_horizon || [], ph = L.policy_by_horizon || [];
  const hzTable = (rows) => rows.length ? `<div class="tablewrap"><table class="h2-table"><thead><tr><th>Horizon</th><th>Distinct</th><th>Raw rows</th><th>Avg return</th><th>Full bid/ask</th><th>Win</th></tr></thead><tbody>${rows.map(r=>`<tr><td><b>${esc(r.horizon)}</b></td><td class="num">${n0(r.distinct_positions)}</td><td class="num">${n0(r.raw_rows)}</td><td class="num ${cls(r.mean_primary)}">${pc(r.mean_primary)}</td><td class="num ${cls(r.mean_stress)}">${pc(r.mean_stress)}</td><td class="num">${pc(r.win,0)}</td></tr>`).join('')}</tbody></table></div>` : '';
  const liveHz = hz.map(x=>{ const r = sh.find(y=>y.horizon===x); return `<div class="h2-hz"><b>${esc(x)}</b><span class="num">${r?n0(r.distinct_positions):'0'}</span><small>${r?'distinct scored · avg '+pc(r.mean_primary):'no closed shadows yet'}</small></div>`; }).join('');
  const rej = Object.entries(L.tick_rejects||{}).map(([k,v])=>({reason:k,n:v}));
  const hyg = Object.entries(L.tick_hygiene||{}).map(([k,v])=>({reason:k,n:v}));
  el.innerHTML = `
  <div class="eng-status h2-badges">
    ${tag('SHADOW ONLY · places no orders','vi')}
    ${tag('Learner ' + (L.state||'unknown'), stCls)}
    ${tag('Existing paper robot trades separately')}
    ${tag(G.active?'Disk guard ACTIVE · writes paused':'Disk guard idle · 5 GiB floor', G.active?'dn':'')}
    ${tag('Promotion: ' + n0(P.promoted) + ' promoted', P.promoted?'up':'am')}
  </div>
  <div class="h2-note">${esc(L.note||'')} Schedule: ${esc(L.schedule_ct||'')}.</div>
  <div class="grid h2-kpis">
    ${kpi('Live records seen', n0(L.records_seen), `${n0(L.connects)} connect · ${n0(L.reconnects)} reconnects`)}
    ${kpi('Shadow trades closed', n0(L.tick_shadows_closed), 'tick learner, all horizons')}
    ${kpi('Labels trained', n0(L.tick_labels_trained), 'trained only after shadow exit')}
    ${kpi('Policy trades', n0(L.tick_policy_trades), L.tick_policy_mean_primary==null?'learner policy picks':('avg '+pc(L.tick_policy_mean_primary)))}
    ${kpi('Bar champion', esc(L.bar_champion||'—'), `${n0(L.bar_labels_trained)} bar labels trained`)}
    ${kpi('Warm-up ready', `${n0(L.warmup_ready)}/${n0(L.warmup_total)}`, 'tickers with volatility warm-up')}
  </div>
  <div class="grid h2-three">
    <div><h3>How it learns</h3><ol class="h2-steps">${(L.learns_how||[]).map(s=>`<li>${esc(s)}</li>`).join('')}</ol>
      <div class="h2-mut">Scoring: ${esc(L.scoring||'')}. Prediction horizons: ${hz.map(x=>tag(x,'vi')).join(' ')}</div></div>
    <div><h3>Live learning by horizon</h3><div class="h2-hzs">${liveHz}</div>${hzTable(ph)}
      <div class="h2-mut" style="margin-top:6px">Live session started fresh today; counts grow as shadows close during market hours.</div></div>
    <div><h3>Promotion gate</h3><ul class="eng-list">
      <li>${tag(n0(P.promoted)+' promoted', P.promoted?'up':'am')} champion stays <b>${esc(P.champion||'cash')}</b> · tick promotion allowed: <b>${P.tick_promotion_allowed?'yes':'no'}</b></li>
      <li>${tag(P.holdout_sealed?'Holdout sealed':'Holdout open', P.holdout_sealed?'vi':'am')} <b>${n0(P.holdout_sessions)} sessions</b> <br>${esc(P.holdout_start||'')} → ${esc(P.holdout_end||'')}</li>
      <li class="h2-mut">${esc(P.rule||'')}</li>
      <li class="h2-mut">${esc(L.earnings_rule||'')}</li>
    </ul></div>
  </div>
  <div class="grid h2-three">
    <div><h3>Development scores · distinct positions</h3>
      <div class="tablewrap"><table class="h2-table"><thead><tr><th>Structure</th><th>Distinct</th><th>Raw rows</th><th>Avg</th><th>Full bid/ask</th><th>Win</th><th>Days</th></tr></thead><tbody>${(D.rows||[]).map(r=>`<tr><td><b>${esc(r.structure==='single'?'single legs':'verticals')}</b></td><td class="num">${n0(r.distinct_positions)}</td><td class="num">${n0(r.raw_rows)}</td><td class="num ${cls(r.mean_primary)}">${pc(r.mean_primary,2)}</td><td class="num ${cls(r.mean_stress)}">${pc(r.mean_stress,2)}</td><td class="num">${pc(r.win,1)}</td><td class="num">${n0(r.days)}</td></tr>`).join('')}</tbody></table></div>
      <div class="h2-mut" style="margin-top:6px">${n0(D.raw_rows)} raw rows = ${n0(D.distinct_positions)} distinct positions · all avg ${pc(D.all_mean_primary,2)}. Single legs stay shadow-only (small, concentrated sample).</div></div>
    <div><h3>Learner rejections · live</h3>${bars(rej,'n','reason','amber')}</div>
    <div><h3>Hygiene checks · live</h3>${bars(hyg,'n','reason','violet')}
      <div class="h2-mut" style="margin-top:8px">Disk: ${n1(G.free_gib,2)} GiB free · writes skipped ${n0(G.writes_skipped)} · write errors ${n0(G.write_errors)} · ${esc(G.start_rule||'')}</div></div>
  </div>`;
}

function data(D){
  const el = $('#dataBody'); if(!el) return;
  if(!D || D.error){ el.innerHTML = `<div class="empty">Data collection telemetry unavailable${D&&D.error?' · '+esc(D.error):''}</div>`; return; }
  const R = D.recorder || {}, S = D.stream || {}, J = D.reject_logs || {}, E = D.earnings || {}, K = D.disk || {}, HB = D.history_bars || {}, AL = D.auto_runner_logs || {};
  const meta = $('#dataMeta'); if(meta) meta.textContent = `stream status ${hm(S.status_ct)}`;
  const sum = o => Object.values(o||{}).reduce((a,b)=>a+(Number(b)||0),0);
  const rowsAll = sum(R.rows_by_table), rowsToday = sum(R.today_rows_by_table);
  const st = S.streams || {};
  const streamRows = Object.entries(st).map(([k,v])=>`<tr><td><b>${esc(k)}</b></td><td>${v.connected?tag('connected','up'):tag('disconnected','dn')} <span class="h2-mut">${esc(v.state||'')}</span></td><td class="num">${v.last_data_age_s==null?'—':n1(v.last_data_age_s,1)+'s'}</td><td class="num">${n0(v.subscribed)}</td><td class="num">${n0(v.reconnects)}</td></tr>`).join('');
  const tapeDays = Object.entries(S.tape_by_day||{}).map(([d,v])=>`<tr><td class="num">${esc(d.slice(4,6)+'/'+d.slice(6,8))}</td><td class="num">${n0(v.files)}</td><td class="num">${n1(v.size_mb,2)} MB</td></tr>`).join('');
  const freePct = K.total_gib ? Math.max(0, Math.min(100, 100*K.free_gib/K.total_gib)) : 0;
  el.innerHTML = `
  <div class="grid h2-kpis">
    ${kpi('Disk free', n1(K.free_gib,2)+' GiB', `auto-pause floor ${n1(K.floor_gib,0)} GiB · ${n1(K.used_pct,0)}% used`, K.below_floor?'neg':'pos')}
    ${kpi('Chain recorder', esc(R.state||'—'), `${n0(R.files)} files · ${n1(R.size_mb,1)} MB`, R.pids&&R.pids.length?'':'neg')}
    ${kpi('Stream feed', S.running?'running':'not running', `${n0(S.records_written)} records taped · ${n1(S.tape_mb,1)} MB`, S.running?'pos':'neg')}
    ${kpi('Earnings calendar', `${n0(E.with_date)} dated`, `${n0(E.estimated)} estimated · ${n0(E.confirmed)} confirmed`)}
  </div>
  <div class="h2-disk"><div class="h2-diskbar"><i style="width:${freePct}%" class="${K.below_floor?'low':''}"></i><b style="left:${Math.min(100,100*K.floor_gib/(K.total_gib||1))}%" title="5 GiB floor"></b></div><span class="h2-mut">${n1(K.free_gib,2)} GiB free of ${n1(K.total_gib,0)} GiB · marker = 5 GiB auto-pause floor (learner, recorder)</span></div>
  <div class="grid h2-three">
    <div class="h2-src"><h3>1-minute options chain recorder <em class="sub">Steve</em></h3>
      <div class="h2-line">${R.pids&&R.pids.length?tag('daemon running','up'):tag('daemon not running','dn')} ${tag(R.state||'', /recording/.test(R.state||'')?'up':'am')}</div>
      <div class="h2-mut">${esc(R.cadence||'')}</div>
      <dl class="h2-dl"><dt>Files</dt><dd class="num">${n0(R.files)} (${n0(R.days_recorded)} days)</dd><dt>Rows</dt><dd class="num">${n0(rowsAll)}</dd><dt>Size</dt><dd class="num">${n1(R.size_mb,2)} MB</dd>
      <dt>Today</dt><dd class="num">${n0(R.today_files)} files · ${n0(rowsToday)} rows</dd><dt>Latest file</dt><dd class="num">${esc(hm(R.latest_file_ct))}</dd></dl>
      ${Object.keys(R.rows_by_table||{}).length?`<div class="h2-mut">Rows by table: ${esc(Object.entries(R.rows_by_table).map(([k,v])=>k+' '+n0(v)).join(' · '))}</div>`:''}
      ${R.log_tail&&R.log_tail.length?`<div class="h2-log">${esc(R.log_tail[R.log_tail.length-1])}</div>`:''}</div>
    <div class="h2-src"><h3>Streaming feed <em class="sub">Steve · streamd</em></h3>
      <div class="h2-line">${S.running?tag('running','up'):tag('not running','dn')} ${tag(S.recording?'tape recording':'tape not recording', S.recording?'up':'am')} ${tag('up '+n1(S.uptime_h,1)+'h')} ${S.in_session?tag('in session','up'):tag('outside session')}</div>
      <div class="tablewrap"><table class="h2-table"><thead><tr><th>Stream</th><th>State</th><th>Last data</th><th>Subs</th><th>Reconnects</th></tr></thead><tbody>${streamRows}</tbody></table></div>
      <dl class="h2-dl"><dt>Option quotes</dt><dd class="num">${n0((S.counts||{}).option_quote)}</dd><dt>Option trades</dt><dd class="num">${n0((S.counts||{}).option_trade)}</dd><dt>Stock quotes</dt><dd class="num">${n0((S.counts||{}).stock_quote)}</dd>
      <dt>Quote latency</dt><dd class="num">p50 ${n1(S.option_quote_latency_ms_p50,1)} ms · p90 ${n1(S.option_quote_latency_ms_p90,1)} ms</dd><dt>Clients</dt><dd class="num">${n0(S.clients)}</dd></dl>
      <div class="tablewrap"><table class="h2-table"><thead><tr><th>Tape day</th><th>Files</th><th>Size</th></tr></thead><tbody>${tapeDays}</tbody></table></div></div>
    <div class="h2-src"><h3>Signal-engine reject logs</h3>
      <div class="h2-line">${J.dir_present?tag('logging','up'):tag('not created yet','am')}</div>
      <dl class="h2-dl"><dt>Rows today</dt><dd class="num">${n0(J.rows_today)}</dd><dt>Rows total</dt><dd class="num">${n0(J.rows_total)}</dd><dt>Files</dt><dd class="num">${n0(J.files)} rejected · ${n0(J.cycle_files)} cycle summaries</dd>
      <dt>Latest</dt><dd class="num">${esc(J.latest_file||'—')} ${J.latest_ct?'· '+esc(hm(J.latest_ct)):''}</dd><dt>Size</dt><dd class="num">${n1(J.size_kb,1)} KB</dd></dl>
      ${J.note?`<div class="h2-mut">${esc(J.note)}</div>`:''}
      <h3>Robot logs</h3><dl class="h2-dl">${Object.entries(AL).map(([k,v])=>`<dt>${esc(k)}</dt><dd class="num">${n0(v.rows)} rows · last write ${esc(hm(v.latest_ct))}</dd>`).join('')}<dt>live signals</dt><dd class="num">${n0(D.live_signals_total)} total</dd></dl></div>
  </div>
  <div class="grid h2-three">
    <div class="h2-src"><h3>Earnings calendar</h3>
      <dl class="h2-dl"><dt>Refreshed</dt><dd class="num">${esc(hm(E.generated_ct))} (${ago(E.age_s)})</dd><dt>Tickers checked</dt><dd class="num">${n0(E.tickers_checked)}</dd><dt>With a date</dt><dd class="num">${n0(E.with_date)}</dd>
      <dt>Estimated</dt><dd class="num">${n0(E.estimated)}</dd><dt>Confirmed</dt><dd class="num">${n0(E.confirmed)}</dd><dt>ETFs (no earnings)</dt><dd class="num">${n0(E.no_earnings_etfs)}</dd></dl>
      <div class="h2-mut">${esc(E.refresh||'')} · ${esc(E.buffer_rule||'')}</div></div>
    <div class="h2-src"><h3>Roster earnings dates</h3><div class="h2-earn">${(E.roster_dates||[]).map(e=>`<span>${dot(e.confirmed?'ok':'warn')}<b>${esc(e.ticker)}</b> ${esc(e.date||'—')} <small>${e.confirmed?'confirmed':'estimate'}</small></span>`).join('')}</div></div>
    <div class="h2-src"><h3>Historical bars <em class="sub">12 months</em></h3><dl class="h2-dl">${Object.entries(HB).map(([k,v])=>`<dt>${esc(k)}</dt><dd class="num">${n0(v.files)} files · ${n1(v.size_mb,0)} MB</dd>`).join('')}</dl>
      <div class="h2-mut">Used for Picker v2 development replay and learner warm-up.</div></div>
  </div>`;
}

function render(F){
  try{ robot(F && F.robot_pickers); }catch(e){ console.warn('robot panel', e); }
  try{ learner(F && F.shadow_learner); }catch(e){ console.warn('learner panel', e); }
  try{ data(F && F.data_collection); }catch(e){ console.warn('data panel', e); }
}
window.OctoHub2 = {render};
})();
