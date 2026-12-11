/* Octostock hub technical overlays (Dave 12/11/2026). PAPER ONLY. Pure browser math over candles already in feed.json:
   EMA 9/21/50 ribbon, StochRSI (14,14,3,3) with cross markers, swing-pivot trendline + close-cross status, 20-session levels. */
(function(){
'use strict';
const EMA=(v,n)=>{ const out=new Array(v.length).fill(null), k=2/(n+1); let s=0,c=0,p=null;
  for(let i=0;i<v.length;i++){ const x=v[i]; if(x==null) continue;
    if(p==null){ s+=x; c++; if(c===n){ p=s/n; out[i]=p; } } else { p=x*k+p*(1-k); out[i]=p; } }
  return out; };
const SMA=(v,n)=>v.map((_,i)=>{ if(i<n-1) return null; let s=0; for(let j=i-n+1;j<=i;j++){ if(v[j]==null) return null; s+=v[j]; } return s/n; });
function rsi(c,n){ const out=new Array(c.length).fill(null); if(c.length<=n) return out; let g=0,l=0;
  for(let i=1;i<=n;i++){ const d=c[i]-c[i-1]; if(d>=0) g+=d; else l-=d; } g/=n; l/=n; out[n]=l===0?100:100-100/(1+g/l);
  for(let i=n+1;i<c.length;i++){ const d=c[i]-c[i-1]; g=(g*(n-1)+(d>0?d:0))/n; l=(l*(n-1)+(d<0?-d:0))/n; out[i]=l===0?100:100-100/(1+g/l); }
  return out; }
function stochRsi(c,len,sl,ks,ds){ len=len||14; sl=sl||14; ks=ks||3; ds=ds||3;
  const r=rsi(c,len), st=r.map((x,i)=>{ if(x==null||i<len+sl-1) return null; let hi=-1e9,lo=1e9; for(let j=i-sl+1;j<=i;j++){ if(r[j]==null) return null; hi=Math.max(hi,r[j]); lo=Math.min(lo,r[j]); } return hi===lo?50:(x-lo)/(hi-lo)*100; });
  const k=SMA(st,ks), d=SMA(k,ds); return {k,d}; }
// buy = K crosses above D while D<=30; sell = K crosses below D while D>=70
function crosses(k,d){ const out=[]; for(let i=1;i<k.length;i++){ if(k[i]==null||d[i]==null||k[i-1]==null||d[i-1]==null) continue;
  if(k[i-1]<=d[i-1]&&k[i]>d[i]&&d[i]<=30) out.push({i,t:'buy'}); else if(k[i-1]>=d[i-1]&&k[i]<d[i]&&d[i]>=70) out.push({i,t:'sell'}); } return out; }
function pivots(H,L,w){ const hi=[],lo=[]; for(let i=w;i<H.length-w;i++){ let ph=true,pl=true;
  for(let j=1;j<=w;j++){ if(H[i]<=H[i-j]||H[i]<H[i+j]) ph=false; if(L[i]>=L[i-j]||L[i]>L[i+j]) pl=false; }
  if(ph) hi.push(i); if(pl) lo.push(i); } return {hi,lo}; }
// trendline through the last two swing highs (falling) or swing lows (rising); major pivots (w=7) first, then 5, then 4
function trendline(rows){ const n=rows.length; if(n<25) return null; const H=rows.map(r=>r[2]),L=rows.map(r=>r[3]),C=rows.map(r=>r[4]), e50=EMA(C,50);
  for(const w of [7,5,4]){ const p=pivots(H,L,w), hi=p.hi.slice(-2), lo=p.lo.slice(-2);
    const dn=hi.length===2&&H[hi[1]]<H[hi[0]]&&hi[1]-hi[0]>=w?{kind:'down',i1:hi[0],i2:hi[1],y1:H[hi[0]],y2:H[hi[1]]}:null;
    const up=lo.length===2&&L[lo[1]]>L[lo[0]]&&lo[1]-lo[0]>=w?{kind:'up',i1:lo[0],i2:lo[1],y1:L[lo[0]],y2:L[lo[1]]}:null;
    let t=null; if(dn&&up) t=(e50[n-1]!=null?C[n-1]<e50[n-1]:dn.i2>=up.i2)?dn:up; else t=dn||up; if(!t) continue;
    const slope=(t.y2-t.y1)/(t.i2-t.i1), val=i=>t.y2+slope*(i-t.i2), last=C[n-1], line=val(n-1);
    let cross=null; for(let i=n-1;i>t.i2;i--){ const a=C[i]-val(i), b=C[i-1]-val(i-1); if((a>=0)!==(b>=0)){ cross={i,dir:a>=0?'up':'down',ago:n-1-i}; break; } }
    return Object.assign(t,{w,slope,val,line,last,dist:(last/line-1)*100,side:last>=line?'above':'below',cross,
      brk:cross?((t.kind==='down'&&cross.dir==='up')||(t.kind==='up'&&cross.dir==='down')):false,
      date1:rows[t.i1][0],date2:rows[t.i2][0],lastDate:rows[n-1][0]}); }
  return null; }
const last=a=>{ for(let i=a.length-1;i>=0;i--) if(a[i]!=null) return a[i]; return null; };
function analyze(rows){ if(!rows||rows.length<10) return null; const C=rows.map(r=>r[4]), n=rows.length;
  const e9=EMA(C,9),e21=EMA(C,21),e50=EMA(C,50), sr=stochRsi(C), cx=crosses(sr.k,sr.d), tl=trendline(rows), px=C[n-1];
  const a=last(e9),b=last(e21),c=last(e50); let stack='mixed'; if(a!=null&&b!=null&&c!=null) stack=a>b&&b>c?'bull':(a<b&&b<c?'bear':'mixed');
  const lastX=cx.length?cx[cx.length-1]:null, K=last(sr.k), Dd=last(sr.d);
  const win=rows.slice(-21,-1), hi20=win.length>=10?Math.max(...win.map(r=>r[2])):null, lo20=win.length>=10?Math.min(...win.map(r=>r[3])):null;
  return {n,px,e9:a,e21:b,e50:c,s9:e9,s21:e21,s50:e50,stack,k:K,d:Dd,zone:K==null?null:(K>=80?'overbought':(K<=20?'oversold':'neutral')),srsi:sr,crosses:cx,lastCross:lastX&&{t:lastX.t,ago:n-1-lastX.i,date:rows[lastX.i][0]},tl,hi20,lo20,
    vs:{e9:a!=null?(px/a-1)*100:null,e21:b!=null?(px/b-1)*100:null,e50:c!=null?(px/c-1)*100:null}}; }
// intraday: warm-up closes from prior sessions + today's 5m bars -> arrays aligned to today's bars
function intraday(warm,bars){ const wc=(warm||[]).map(w=>w[2]), tc=bars.map(b=>b[4]), all=wc.concat(tc), o=wc.length;
  const e9=EMA(all,9),e21=EMA(all,21),e50=EMA(all,50), sr=stochRsi(all), cx=crosses(sr.k,sr.d).filter(x=>x.i>=o).map(x=>({i:x.i-o,t:x.t}));
  return {e9:e9.slice(o),e21:e21.slice(o),e50:e50.slice(o),k:sr.k.slice(o),d:sr.d.slice(o),crosses:cx}; }
window.OctoTA={EMA,SMA,rsi,stochRsi,crosses,pivots,trendline,analyze,intraday,last};
})();
