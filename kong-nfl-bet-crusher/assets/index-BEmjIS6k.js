(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();function e(e,t,n){return Math.max(t,Math.min(n,e))}function t(e){let t=Number(e);return!Number.isFinite(t)||t===0?1.9091:t>0?1+t/100:1+100/Math.abs(t)}function n(e){let t=Number(e);return!Number.isFinite(t)||t===0?.5238:t>0?100/(t+100):Math.abs(t)/(Math.abs(t)+100)}function r(e){let t=Number(e);return!Number.isFinite(t)||t<=1.0001?-1e4:Math.round(t>=2?(t-1)*100:-100/(t-1))}function i(t){return r(1/e(Number(t)||.5,.005,.995))}function a(e){let t=Number(e);if(!Number.isFinite(t)||t===0)return`—`;let n=Math.round(t);return n>0?`+${n}`:`${n}`}function o(e,t=1){return Number.isFinite(Number(e))?`${(Number(e)*100).toFixed(t)}%`:`—`}function s(e){if(!Number.isFinite(Number(e)))return`—`;let t=Number(e)*100;return`${t>=0?`+`:``}${t.toFixed(1)}%`}function c(n,r){return e(Number(n)||0,0,1)*t(r)-1}function l(n,r,i=.25){let a=e(Number(n)||0,0,1),o=t(r)-1;if(o<=0)return 0;let s=(o*a-(1-a))/o;return Math.max(0,s*i)}function u(t,n){if(!t)return null;let r=Number(n);if(!Number.isFinite(r))return null;if(r===.5&&Array.isArray(t.q)&&t.q.every(e=>e===0||e===1))return e(Number(t.mean??0),.01,.99);let i=t.q;if(!Array.isArray(i)||i.length<5){let n=Number(t.mean);if(!Number.isFinite(n))return null;let i=Math.max(1,Number(t.sd)||Math.abs(n)*.35),a=(r-n)/i;return e(1/(1+Math.exp(1.702*a)),.01,.99)}let a=i.length-1;if(r<i[0])return .99;if(r>=i[a])return .01;let o=0;for(;o<=a&&i[o]<=r;)o++;if(o===0)return .99;if(o>a)return .01;let s=i[o-1],c=i[o],l=0;return c>s&&(l=(r-s)/(c-s)),e(1-e((o-1+l)/a,.01,.99),.01,.99)}function d(t,n,r=`over`){let i=u(t,n);return i==null?null:r===`under`?e(1-i,.01,.99):i}function f(e,t=Math.random){if(!Array.isArray(e)||e.length<2)return 0;let n=t()*(e.length-1),r=Math.floor(n),i=Math.min(e.length-1,r+1);return e[r]+(e[i]-e[r])*(n-r)}function p(){let e=0,t=0;for(;e===0;)e=Math.random();for(;t===0;)t=Math.random();return Math.sqrt(-2*Math.log(e))*Math.cos(2*Math.PI*t)}function m({game:t,players:n=[],teamStats:r={},nSims:i=3e3,paceAdjust:a=0,weatherDrag:o=0}){let s=e(Math.round(Number(i)||3e3),500,1e4),c=r[t.away]||{},l=r[t.home]||{},u=c.off?.ppg??22.5,d=l.off?.ppg??22.8,m=c.def?.ppg??22.5,h=(u+(l.def?.ppg??22.5))/2,g=(d+m)/2+1.4,_=Number.isFinite(t.total)?t.total:h+g,v=Number.isFinite(t.kong_spread)?t.kong_spread:Number.isFinite(t.home_spread)?t.home_spread:h-g,y=1+a/100,b=1-Math.abs(o)/100,x=e(y*b,.72,1.25);_*=x;let S=-v,ee=e((_+S)/2,7,45),C=e((_-S)/2,7,45),w=Number.isFinite(t.home_spread)?t.home_spread:v,T=Number.isFinite(t.total)?t.total:Math.round(_*2)/2,te=0,ne=0,re=0,E=0,ie=0,D=0;for(let e=0;e<s;e++){let e=p(),t=.22*e+Math.sqrt(.9516)*p(),n=.22*e+Math.sqrt(.9516)*p(),r=Math.max(0,Math.round(ee+t*9.4)),i=Math.max(0,Math.round(C+n*9.4));ie+=r,D+=i,r>i?te++:i>r?ne++:(te+=.5,ne+=.5),r+w>i?re++:r+w===i&&(re+=.5),r+i>T?E++:r+i===T&&(E+=.5)}let ae=n.filter(e=>e.stats&&Object.keys(e.stats).length>0).map(t=>{let n=t.pos===`QB`?`pass_yds`:t.pos===`RB`?`rush_yds`:`rec_yds`,r=t.stats[n]||Object.values(t.stats)[0];if(!r)return null;let i=n===`pass_yds`||n===`rec_yds`?e(y*b,.72,1.25):e(y*(1-Math.abs(o)/260),.8,1.22),a=0,c=new Float32Array(Math.min(s,1e3));for(let e=0;e<c.length;e++){let t=f(r.q)*i;c[e]=t,a+=t}c.sort();let l=e=>c[Math.min(c.length-1,Math.floor(e*c.length))];return{name:t.name,team:t.team,pos:t.pos,statKey:n,mean:a/c.length,p10:l(.1),p25:l(.25),p50:l(.5),p75:l(.75),p90:l(.9),tdProb:t.stats.anytime_td?.mean??null}}).filter(Boolean).sort((e,t)=>t.mean-e.mean).slice(0,10);return{sims:s,projHome:ie/s,projAway:D/s,projTotal:(ie+D)/s,homeWinPct:te/s,awayWinPct:ne/s,homeCoverPct:re/s,awayCoverPct:1-re/s,overPct:E/s,underPct:1-E/s,spreadLine:w,totalLine:T,topPlayers:ae}}function h({startingBankroll:n=1e3,unitSize:r=25,winRate:i=.55,avgOdds:a=-110,numBets:o=100,trials:s=1e3}){let l=Math.max(10,Number(n)||1e3),u=Math.max(1,Number(r)||25),d=e(Number(i)||.54,.05,.95),f=t(a),p=u*(f-1),m=e(Math.round(Number(o)||100),10,500),h=e(Math.round(Number(s)||1e3),200,2e3),g=new Float64Array(h),_=0,v=0;for(let e=0;e<h;e++){let t=l,n=!1;for(let e=0;e<m;e++){if(t<u*.5){n=!0;break}let e=Math.min(t,u);Math.random()<d?t+=e*(f-1):t-=e}(n||t<=0)&&_++,t>l&&v++,g[e]=Math.max(0,t)}g.sort();let y=e=>g[Math.min(h-1,Math.floor(e*h))],b=d*p-(1-d)*u;return{trials:h,bets:m,p10:y(.1),p25:y(.25),median:y(.5),p75:y(.75),p90:y(.9),profitProb:v/h,riskOfRuin:_/h,expectedEnding:l+b*m,evPct:c(d,a)}}var g=`kong_nfl_bet_crusher_state_v1`,_=[{id:`draftkings`,name:`DraftKings`,short:`DK`,apiKey:`draftkings`,active:!0,custom:!1},{id:`fanduel`,name:`FanDuel`,short:`FD`,apiKey:`fanduel`,active:!0,custom:!1},{id:`betmgm`,name:`BetMGM`,short:`MGM`,apiKey:`betmgm`,active:!0,custom:!1},{id:`caesars`,name:`Caesars Sportsbook`,short:`CZR`,apiKey:`williamhill_us`,active:!0,custom:!1},{id:`espnbet`,name:`ESPN Bet`,short:`ESPN`,apiKey:`espnbet`,active:!0,custom:!1},{id:`fanatics`,name:`Fanatics`,short:`FAN`,apiKey:`fanatics`,active:!1,custom:!1},{id:`bet365`,name:`bet365`,short:`365`,apiKey:`bet365`,active:!1,custom:!1},{id:`betrivers`,name:`BetRivers`,short:`BR`,apiKey:`betrivers`,active:!1,custom:!1},{id:`hardrockbet`,name:`Hard Rock Bet`,short:`HR`,apiKey:`hardrockbet`,active:!1,custom:!1}],v=[{id:`pass_yds`,label:`Pass Yds`,short:`Pass Yds`},{id:`rush_yds`,label:`Rush Yds`,short:`Rush Yds`},{id:`rec_yds`,label:`Rec Yds`,short:`Rec Yds`},{id:`receptions`,label:`Receptions`,short:`Rec`},{id:`anytime_td`,label:`Anytime TD`,short:`ATD`}],y=Object.fromEntries(v.map(e=>[e.id,e.label])),b=[{id:`bot_quant`,name:`The Quant`,avatar:`🧮`,tagline:`Pure quantile EV hunter focused on mathematical edge over posted lines.`,sidePref:`both`,markets:[`pass_yds`,`rush_yds`,`rec_yds`,`receptions`],weights:{edge:95,matchup:40,form:35,volume:45},minEdge:3},{id:`bot_trench`,name:`Trench Dog`,avatar:`🦍`,tagline:`Attacks OL/DL mismatches, pocket clock gaps, and soft DvP fronts.`,sidePref:`over`,markets:[`rush_yds`,`pass_yds`,`rec_yds`,`anytime_td`],weights:{edge:50,matchup:95,form:40,volume:65},minEdge:1},{id:`bot_volume`,name:`Volume Hunter`,avatar:`🎯`,tagline:`Targets high-snap, high-opportunity workhorses riding hot L3 streaks.`,sidePref:`over`,markets:[`receptions`,`rec_yds`,`rush_yds`,`anytime_td`],weights:{edge:45,matchup:50,form:85,volume:95},minEdge:0}];function x(){return{version:1,warRoomName:`My War Room`,bots:structuredClone(b),sportsbooks:structuredClone(_),userLines:[],oddsApiKey:``,slip:[],bankroll:{starting:1e3,unitSize:25,picks:[]},notes:[],wallOfShame:[]}}var S=function(){let e=x();try{let t=localStorage.getItem(g);if(!t)return e;let n=JSON.parse(t);return!n||typeof n!=`object`?e:{...e,...n,bots:Array.isArray(n.bots)?n.bots:e.bots,sportsbooks:Array.isArray(n.sportsbooks)&&n.sportsbooks.length>0?n.sportsbooks:e.sportsbooks,userLines:Array.isArray(n.userLines)?n.userLines:[],slip:Array.isArray(n.slip)?n.slip:[],bankroll:{starting:Number(n.bankroll?.starting)>0?Number(n.bankroll.starting):1e3,unitSize:Number(n.bankroll?.unitSize)>0?Number(n.bankroll.unitSize):25,picks:Array.isArray(n.bankroll?.picks)?n.bankroll.picks:[]},notes:Array.isArray(n.notes)?n.notes:[],wallOfShame:Array.isArray(n.wallOfShame)?n.wallOfShame:[]}}catch{return e}}(),ee=new Set;function C(){try{localStorage.setItem(g,JSON.stringify(S))}catch{}ee.forEach(e=>{try{e(S)}catch{}})}function w(){return S}function T(e=`id`){return`${e}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,7)}`}function te(e){S.sportsbooks=S.sportsbooks.map(t=>t.id===e?{...t,active:!t.active}:t),C()}function ne(e,t){let n=String(e||``).trim();if(!n)return null;let r={id:n.toLowerCase().replace(/[^a-z0-9]+/g,`_`)+`_`+Math.random().toString(36).slice(2,5),name:n,short:(String(t||``).trim()||n.slice(0,4)).toUpperCase(),apiKey:``,active:!0,custom:!0};return S.sportsbooks=[...S.sportsbooks,r],C(),r}function re(e){S.sportsbooks=S.sportsbooks.filter(t=>!(t.id===e&&t.custom)),C()}function E(e){let t=String(e||``).trim();if(!t)return`Manual Book`;let n=t.toLowerCase();for(let e of S.sportsbooks)if(e.name.toLowerCase()===n||e.short.toLowerCase()===n||e.id.toLowerCase()===n||e.apiKey&&e.apiKey.toLowerCase()===n)return e.name;return n===`dk`?`DraftKings`:n===`fd`?`FanDuel`:n===`mgm`?`BetMGM`:n===`czr`||n===`caesars`?`Caesars Sportsbook`:n===`espn`?`ESPN Bet`:n===`br`?`BetRivers`:n===`hr`||n===`hardrock`?`Hard Rock Bet`:t}function ie(e){let t=E(e).toLowerCase(),n=S.sportsbooks.find(e=>e.name.toLowerCase()===t||e.short.toLowerCase()===t);return!n||!!n.active}function D(e){let t=String(e.player||``).trim(),n=String(e.market||``).trim(),r=E(e.book),i=Number(e.line),a=Number(e.overOdds),o=e.underOdds!==``&&e.underOdds!=null?Number(e.underOdds):null;if(!t||!n||!Number.isFinite(i)||!Number.isFinite(a))return null;let s=e=>e.player.toLowerCase()===t.toLowerCase()&&e.market===n&&e.book.toLowerCase()===r.toLowerCase(),c={id:T(`line`),player:t,market:n,book:r,line:i,overOdds:a,underOdds:Number.isFinite(o)?o:null,source:e.source||`Manual`,updatedAt:new Date().toISOString()},l=S.userLines.findIndex(s);return l>=0?S.userLines=S.userLines.map((e,t)=>t===l?{...c,id:e.id}:e):S.userLines=[c,...S.userLines],C(),c}function ae(e){let t=0,n=[...S.userLines];for(let r of e){let e=String(r.player||``).trim(),i=String(r.market||``).trim(),a=E(r.book),o=Number(r.line),s=Number(r.overOdds),c=r.underOdds!==``&&r.underOdds!=null?Number(r.underOdds):null;if(!e||!i||!Number.isFinite(o)||!Number.isFinite(s))continue;let l={id:T(`line`),player:e,market:i,book:a,line:o,overOdds:s,underOdds:Number.isFinite(c)?c:null,source:r.source||`CSV`,updatedAt:new Date().toISOString()},u=n.findIndex(t=>t.player.toLowerCase()===e.toLowerCase()&&t.market===i&&t.book.toLowerCase()===a.toLowerCase());u>=0?n[u]={...l,id:n[u].id}:n.unshift(l),t++}return S.userLines=n,C(),t}function oe(e){S.userLines=S.userLines.filter(t=>t.id!==e),C()}function se(e){S.oddsApiKey=String(e||``).trim(),C()}function ce(e){let t=`${e.player}|${e.market}|${e.side}|${e.line}`.toLowerCase();return!S.slip.find(e=>`${e.player}|${e.market}|${e.side}|${e.line}`.toLowerCase()===t)&&(S.slip=[...S.slip,{...e,id:T(`leg`)}],C(),!0)}function le(e){S.slip=S.slip.filter(t=>t.id!==e),C()}function ue(){S.slip=[],C()}function de(e){S.slip=e.map(e=>({...e,id:T(`leg`)})),C()}function et(e){let t=String(e||``).trim();S.warRoomName=t||`My War Room`,C()}function tt(e){e.id?S.bots=S.bots.map(t=>t.id===e.id?{...t,...e}:t):S.bots=[...S.bots,{...e,id:T(`bot`)}],C()}function nt(e){S.bots=S.bots.filter(t=>t.id!==e),C()}function rt({starting:e,unitSize:t}){Number(e)>0&&(S.bankroll.starting=Number(e)),Number(t)>0&&(S.bankroll.unitSize=Number(t)),C()}function it(e){let t={id:T(`pick`),date:e.date||new Date().toISOString().slice(0,10),label:String(e.label||`Custom Pick`).trim(),book:String(e.book||`Model Only`).trim(),source:String(e.source||`Manual`).trim(),odds:Number(e.odds)||-110,stake:Math.max(.01,Number(e.stake)||S.bankroll.unitSize),result:e.result||`pending`,notes:String(e.notes||``).trim()};return S.bankroll.picks=[t,...S.bankroll.picks],C(),t}function at(e,t){S.bankroll.picks=S.bankroll.picks.map(n=>n.id===e?{...n,result:t}:n),C()}function ot(e){S.bankroll.picks=S.bankroll.picks.filter(t=>t.id!==e),C()}function st(e){let t=new Date().toISOString();e.id?S.notes=S.notes.map(n=>n.id===e.id?{...n,...e,updatedAt:t}:n):S.notes=[{id:T(`note`),title:String(e.title||`Untitled Note`).trim(),tag:e.tag||`General`,body:String(e.body||``).trim(),createdAt:t,updatedAt:t},...S.notes],C()}function ct(e){S.notes=S.notes.filter(t=>t.id!==e),C()}function lt(e){let t=new Date().toISOString();e.id?S.wallOfShame=S.wallOfShame.map(n=>n.id===e.id?{...n,...e,updatedAt:t}:n):S.wallOfShame=[{id:T(`shame`),player:String(e.player||`Unknown Player`).trim(),teamPos:String(e.teamPos||``).trim(),caption:String(e.caption||``).trim(),date:e.date||t.slice(0,10),photo:e.photo||null,createdAt:t},...S.wallOfShame],C()}function ut(){return JSON.stringify(S,null,2)}function dt(e){let t=JSON.parse(e);if(!t||typeof t!=`object`)throw Error(`Invalid backup file.`);let n=x();return S={...n,...t,bots:Array.isArray(t.bots)?t.bots:n.bots,sportsbooks:Array.isArray(t.sportsbooks)&&t.sportsbooks.length?t.sportsbooks:n.sportsbooks,userLines:Array.isArray(t.userLines)?t.userLines:[],slip:Array.isArray(t.slip)?t.slip:[],bankroll:{starting:Number(t.bankroll?.starting)>0?Number(t.bankroll.starting):1e3,unitSize:Number(t.bankroll?.unitSize)>0?Number(t.bankroll.unitSize):25,picks:Array.isArray(t.bankroll?.picks)?t.bankroll.picks:[]},notes:Array.isArray(t.notes)?t.notes:[],wallOfShame:Array.isArray(t.wallOfShame)?t.wallOfShame:[]},C(),!0}function en(){S=x();try{localStorage.removeItem(g)}catch{}C()}var tn={slate:`./data/slate.json`,matchups:`./data/matchups.json`,pocketclock:`./data/pocketclock.json`,linematchup:`./data/linematchup.json`,lastmeeting:`./data/lastmeeting.json`,lockerRoom:`./data/locker-room.json`,referees:`./data/referees.json`,streaks:`./data/streaks.json`,teamStats:`./data/team-stats.json`,dvp:`./data/dvp.json`,coaches:`./data/coaches.json`,beatWriters:`./data/beat-writers.json`,practiceLog:`./data/practice-log.json`,rosterMoves:`./data/roster-moves.json`,playerLogs:`./data/player-logs.json`},nn=null;async function rn(e){try{let t=await fetch(e);return t.ok?await t.json():null}catch{return null}}function O(e){return String(e||``).toLowerCase().replace(/[.\'’\-]/g,``).replace(/\s+(jr|sr|ii|iii|iv|v)$/i,``).replace(/\s+/g,` `).trim()}async function an(){if(nn)return nn;let e=Object.entries(tn),t=await Promise.all(e.map(([,e])=>rn(e))),n={};e.forEach(([e],r)=>{n[e]=t[r]||{}});let r=Array.isArray(n.slate?.games)?n.slate.games:[],i=Array.isArray(n.slate?.players)?n.slate.players:[],a=new Map,o=new Map;r.forEach(e=>{a.set(e.id,e),e.away&&o.set(e.away,e),e.home&&o.set(e.home,e)});let s=new Map,c=new Map;i.forEach(e=>{e?.name&&(s.set(e.name.toLowerCase(),e),c.has(e.game)||c.set(e.game,[]),c.get(e.game).push(e))});let l=[],u=Array.isArray(n.matchups?.edges)?n.matchups.edges:[];for(let e of u){let t=e?.prop;if(!t||!e.player||!t.stat||t.line==null)continue;let n=t.stat,r=E(t.book||`Snapshot`),i=t.side===`over`?t.price:t.under_price??-110,a=t.side===`under`?t.price:t.under_price??null;if(l.push({id:`snap_${e.player}_${n}_${r}`,player:e.player,team:e.team,opp:e.opp,game:e.game,market:n,book:r,line:Number(t.line),overOdds:Number(i)||-110,underOdds:a==null?null:Number(a),source:`Snapshot`,edgeFactors:Array.isArray(e.factors)?e.factors:[],edgeScore:e.score??null}),Array.isArray(t.other))for(let r of t.other){if(!r||r.line==null)continue;let t=E(r.book||`Snapshot`);l.push({id:`snap_${e.player}_${n}_${t}`,player:e.player,team:e.team,opp:e.opp,game:e.game,market:n,book:t,line:Number(r.line),overOdds:Number(r.price)||-110,underOdds:null,source:`Snapshot`,edgeFactors:Array.isArray(e.factors)?e.factors:[],edgeScore:e.score??null})}}let d=new Map,f=new Map,p=Array.isArray(n.streaks?.rows)?n.streaks.rows:[];for(let e of p){if(!e?.player||!e?.market)continue;let t=`${e.player.toLowerCase()}|${e.market}`;(!d.has(t)||e.streak>d.get(t).streak)&&d.set(t,e);let n=O(e.player);n&&(f.has(n)||f.set(n,[]),f.get(n).push(e))}let m=new Map,h=n.lockerRoom?.teams||{};for(let[e,t]of Object.entries(h)){let n=Array.isArray(t?.items)?t.items:[];for(let t of n){let n={...t,team:t.team||e},r=new Set;t.player&&r.add(O(t.player)),Array.isArray(t.players)&&t.players.forEach(e=>{let t=O(e);t&&r.add(t)});for(let e of r)e&&(m.has(e)||m.set(e,[]),m.get(e).push(n))}}for(let e of m.values())e.sort((e,t)=>String(t.published_at||``).localeCompare(String(e.published_at||``)));let g=new Map,_=n.practiceLog?.days||{};for(let e of[`Wed`,`Thu`,`Fri`]){let t=_[e]||{};for(let[n,r]of Object.entries(t)){let[t,i]=n.split(`|`),a=O(t);a&&(g.has(a)||g.set(a,{player:t,team:i||``,Wed:`—`,Thu:`—`,Fri:`—`}),g.get(a)[e]=r)}}let v=function(e,t,n,r){let i={byName:new Map,logsByName:new Map,logCols:Array.isArray(t?.cols)?t.cols:[]},a=(e,t,n,r)=>{if(!e)return;let a=O(e);if(!a)return;i.byName.has(a)||i.byName.set(a,[]);let o=i.byName.get(a),s=o.find(e=>!t||!e.team||e.team===t);s?(!s.team&&t&&(s.team=t),!s.pos&&n&&(s.pos=n),r&&!s.slate&&(s.slate=r)):o.push({name:e,team:t||``,pos:n||``,slate:r||null})};e.forEach(e=>a(e.name,e.team,e.pos,e));let o=t?.players&&typeof t.players==`object`?t.players:{};for(let[e,t]of Object.entries(o)){if(!t?.name)continue;let n=O(t.name);i.logsByName.has(n)||i.logsByName.set(n,[]),i.logsByName.get(n).push({id:e,...t}),(t.teams||[]).forEach(e=>a(t.name,e,t.pos,null))}let s=n?.games&&typeof n.games==`object`?Object.values(n.games):[];for(let e of s){let t=e?.meeting?.players;if(t)for(let[e,n]of Object.entries(t)){for(let t of Object.values(n||{}))Array.isArray(t)&&t.forEach(t=>t?.name&&a(t.name,e,t.pos,null));let t=n?.did_not_play||n?.dnp;Array.isArray(t)&&t.forEach(t=>a(typeof t==`string`?t:t?.name,e,t?.pos,null))}}return(Array.isArray(r?.rows)?r.rows:[]).forEach(e=>e?.player&&a(e.player,e.team,e.pos,null)),i}(i,n.playerLogs,n.lastmeeting,n.streaks);return nn={...n,week:n.slate?.week||16,season:n.slate?.season||2026,games:r,players:i,gamesById:a,gameByTeam:o,playersByName:s,playersByGame:c,snapshotLines:l,streaksByPlayerMarket:d,streaksByPlayer:f,lockerItemsByPlayer:m,practiceByPlayer:g,playerIndex:v}}function on(e){switch(e){case`Manual`:return`Manual`;case`CSV`:return`CSV`;case`Odds API`:return`Odds API`;case`Snapshot`:return`Week 16 Snapshot`;default:return`Model Only (No Book Line)`}}function sn(e){switch(e){case`Manual`:case`CSV`:return`badge-cyan`;case`Odds API`:return`badge-emerald`;case`Snapshot`:return`badge-gold`;default:return`badge-dim`}}function cn(e,t,n,{activeOnly:r=!1}={}){let i=w(),a=String(t||``).toLowerCase(),o=new Map;for(let t of e.snapshotLines)t.player.toLowerCase()===a&&t.market===n&&o.set(t.book.toLowerCase(),t);for(let e of i.userLines)e.player.toLowerCase()===a&&e.market===n&&o.set(e.book.toLowerCase(),e);let s=[...o.values()];return r&&(s=s.filter(e=>ie(e.book))),s}function ln(e,t,r){let i=t?.stats?.[r];if(!i)return null;let a=cn(e,t.name,r,{activeOnly:!0}),o=cn(e,t.name,r,{activeOnly:!1}),s=null,l=null;for(let e of a){let t=u(i,e.line);if(t!=null&&Number.isFinite(e.overOdds)){let r=c(t,e.overOdds);(!s||r>s.ev)&&(s={side:`over`,line:e.line,odds:e.overOdds,book:e.book,source:e.source,trueProb:t,impliedProb:n(e.overOdds),ev:r})}if(e.underOdds!=null&&Number.isFinite(e.underOdds)&&r!==`anytime_td`){let t=d(i,e.line,`under`);if(t!=null){let r=c(t,e.underOdds);(!l||r>l.ev)&&(l={side:`under`,line:e.line,odds:e.underOdds,book:e.book,source:e.source,trueProb:t,impliedProb:n(e.underOdds),ev:r})}}}let f=null;f=s&&l?s.ev>=l.ev?s:l:s||l;let p=Number(i.mean??0),m=Number(i.p50??p);if(!f){let e=r===`anytime_td`?.5:Math.max(.5,Math.floor(m)+.5);return{player:t,market:r,statObj:i,mean:p,median:m,hasBookLine:!1,allLines:o,activeLines:a,best:{side:`over`,line:e,odds:null,book:`Model Only`,source:`Model Only`,trueProb:u(i,e)??.5,impliedProb:null,ev:null},bestOver:null,bestUnder:null}}return{player:t,market:r,statObj:i,mean:p,median:m,hasBookLine:!0,allLines:o,activeLines:a,best:f,bestOver:s,bestUnder:l}}function un(e,{marketFilter:t=`all`,bookFilter:n=`all`,evOnly:r=!1,query:i=``,limit:a=60}={}){let o=t===`all`?[`pass_yds`,`rush_yds`,`rec_yds`,`receptions`,`anytime_td`]:[t],s=String(i||``).trim().toLowerCase(),c=[];for(let t of e.players)if(!s||t.name.toLowerCase().includes(s)||t.team.toLowerCase().includes(s)||t.opp.toLowerCase().includes(s)||t.game.toLowerCase().includes(s))for(let i of o){let a=ln(e,t,i);if(a&&!(i===`pass_yds`&&a.mean<120)&&!(i===`rush_yds`&&a.mean<18)&&!(i===`rec_yds`&&a.mean<22)&&!(i===`receptions`&&a.mean<2.2)&&!(i===`anytime_td`&&a.mean<.22)){if(n&&n!==`all`){if(n===`model_only`){if(a.hasBookLine)continue}else if(!a.allLines.find(e=>e.book.toLowerCase()===n.toLowerCase()))continue}r&&(!a.hasBookLine||(a.best.ev??-1)<=0)||c.push(a)}}return c.sort((e,t)=>e.hasBookLine===t.hasBookLine?e.hasBookLine&&t.hasBookLine?(t.best.ev??-9)-(e.best.ev??-9):t.mean-e.mean:e.hasBookLine?-1:1),c.slice(0,a)}function dn(e,t=[]){if(!e)return[];if(Array.isArray(e.logs))return e.logs.map(e=>{let t=Number(e.py)||0,n=Number(e.ptd)||0,r=Number(e.int)||0,i=Number(e.ry)||0,a=Number(e.rtd)||0,o=Number(e.rec)||0,s=Number(e.recy)||0,c=Number(e.rectd)||0,l=t*.04+n*4-r*2+i*.1+a*6+o*1+s*.1+c*6;return{w:Number(e.w)||0,t:e.t||``,opp:e.opp||``,cmp:Number(e.cmp)||0,att:Number(e.att)||0,py:t,ptd:n,int:r,sacks:Number(e.sacks)||0,car:Number(e.car)||0,ry:i,rtd:a,tgt:Number(e.tgt)||0,rec:o,recy:s,rectd:c,ppr:e.ppr==null?Number(l.toFixed(2)):Number(e.ppr)}}).sort((e,t)=>t.w-e.w);if(Array.isArray(e.log)&&t.length>0){let n=Object.fromEntries(t.map((e,t)=>[e,t])),r=(e,t)=>e[n[t]];return e.log.map(e=>{let t=Number(r(e,`pass_yds`))||0,n=Number(r(e,`pass_td`))||0,i=Number(r(e,`int`))||0,a=Number(r(e,`rush_yds`))||0,o=Number(r(e,`rush_td`))||0,s=Number(r(e,`rec`))||0,c=Number(r(e,`rec_yds`))||0,l=Number(r(e,`rec_td`))||0,u=t*.04+n*4-i*2+a*.1+o*6+s*1+c*.1+l*6;return{w:Number(r(e,`week`))||0,t:String(r(e,`team`)||``),opp:String(r(e,`opp`)||``),cmp:Number(r(e,`cmp`))||0,att:Number(r(e,`att`))||0,py:t,ptd:n,int:i,sacks:Number(r(e,`sacks`))||0,car:Number(r(e,`car`))||0,ry:a,rtd:o,tgt:Number(r(e,`tgt`))||0,rec:s,recy:c,rectd:l,ppr:Number(u.toFixed(2))}}).sort((e,t)=>t.w-e.w)}return[]}function er(e,t,r=``){let i=function(e,t,n){let r=O(t),i=e?.playerIndex?.byName.get(r)||[];if(!i.length)return null;if(n){let e=i.find(e=>e.team===n);if(e)return e}return i.find(e=>e.slate)||i[0]}(e,t,r),a=i?.slate||null,o=a?.name||i?.name||String(t||``).trim(),s=O(o),c=a?.team||i?.team||r||``,l=function(e,t,n){let r=O(t),i=e?.playerIndex?.logsByName.get(r)||[];if(!i.length)return null;if(n){let e=i.find(e=>(e.teams||[]).includes(n));if(e)return e}return i[0]}(e,o,c),u=a?.pos||i?.pos||l?.pos||``,d=c||l?.teams?.[l.teams.length-1]||l?.team||``,f=a?.game&&e.gamesById?.get(a.game)||null;!f&&d&&(f=e.gameByTeam?.get(d)||null);let p=a?.opp||(f?f.away===d?f.home:f.home===d?f.away:``:``),m=dn(l,e.playerIndex?.logCols||[]),h=function(e){if(!e.length)return null;let t=e=>{let t=e.length||1,n=t=>e.reduce((e,n)=>e+(Number(n[t])||0),0),r=n(`cmp`),i=n(`att`),a=n(`py`),o=n(`ptd`),s=n(`int`),c=n(`car`),l=n(`ry`),u=n(`rtd`),d=n(`tgt`),f=n(`rec`),p=n(`recy`),m=n(`rectd`),h=n(`ppr`);return{games:e.length,cmpPg:r/t,attPg:i/t,cmpPct:i>0?r/i:0,pyPg:a/t,ptdTotal:o,ptdPg:o/t,intTotal:s,carPg:c/t,ryPg:l/t,rtdTotal:u,tgtPg:d/t,recPg:f/t,recyPg:p/t,rectdTotal:m,skillTd:u+m,pprPg:h/t}};return{season:t(e),l3:t(e.slice(0,3))}}(m),g=(e.streaksByPlayer?.get(s)||[]).filter(e=>!d||!e.team||e.team===d).slice().sort((e,t)=>(t.streak??0)-(e.streak??0)),_=e.lockerItemsByPlayer?.get(s)||[],v=e.practiceByPlayer?.get(s)||null,y=[];if(a){let t=u===`QB`?[`pass_yds`,`rush_yds`,`anytime_td`]:u===`RB`?[`rush_yds`,`rec_yds`,`receptions`,`anytime_td`]:[`rec_yds`,`receptions`,`rush_yds`,`anytime_td`];for(let n of t){let t=ln(e,a,n);t&&(n===`pass_yds`&&t.mean<25||n===`rush_yds`&&t.mean<6||n===`rec_yds`&&t.mean<8||n===`receptions`&&t.mean<.8||n===`anytime_td`&&t.mean<.05||y.push(t))}}else for(let t of[`pass_yds`,`rush_yds`,`rec_yds`,`receptions`,`anytime_td`]){let r=cn(e,o,t,{activeOnly:!1});r.length>0&&y.push({player:{name:o,team:d,opp:p,pos:u,game:f?.id||``},market:t,statObj:null,mean:null,median:null,hasBookLine:!0,allLines:r,activeLines:r.filter(e=>ie(e.book)),best:{side:`over`,line:r[0].line,odds:r[0].overOdds,book:r[0].book,source:r[0].source,trueProb:null,impliedProb:n(r[0].overOdds),ev:null}})}return{name:o,team:d,opp:p,pos:u,gameId:f?.id||a?.game||``,game:f,headshot:l?.headshot||null,slate:a,logs:m,logSummary:h,streaks:g,lockerItems:_,practice:v,marketEvals:y}}function tr(e,t,n=10){let r=String(t||``).trim().toLowerCase();if(!r)return[];let i=new Set,a=[];for(let t of e.players||[])if(t.name.toLowerCase().includes(r)||(t.team||``).toLowerCase().includes(r)||(t.pos||``).toLowerCase()===r){let e=O(t.name);if(i.has(e))continue;if(i.add(e),a.push({name:t.name,team:t.team,pos:t.pos,game:t.game,opp:t.opp,injury:t.injury_status||null}),a.length>=n)return a}for(let t of e.playerIndex?.byName?.values()||[]){let o=t.find(e=>e.slate)||t[0];if(o?.name&&(o.name.toLowerCase().includes(r)||(o.team||``).toLowerCase().includes(r))){let t=O(o.name);if(i.has(t))continue;i.add(t);let r=o.team?e.gameByTeam?.get(o.team):null;if(a.push({name:o.name,team:o.team||``,pos:o.pos||``,game:r?.id||``,opp:r?r.away===o.team?r.home:r.away:``,injury:null}),a.length>=n)return a}}return a}function nr(e){let t={pass_yds:`pass_yds`,"pass yds":`pass_yds`,passing_yards:`pass_yds`,"passing yards":`pass_yds`,rush_yds:`rush_yds`,"rush yds":`rush_yds`,rushing_yards:`rush_yds`,"rushing yards":`rush_yds`,rec_yds:`rec_yds`,"rec yds":`rec_yds`,receiving_yards:`rec_yds`,"receiving yards":`rec_yds`,receptions:`receptions`,rec:`receptions`,anytime_td:`anytime_td`,"anytime td":`anytime_td`,atd:`anytime_td`,td:`anytime_td`},n=[],r=String(e||``).split(/\r?\n/).map(e=>e.trim()).filter(Boolean);for(let e of r){if(/^player\s*,/i.test(e))continue;let r=e.split(`,`).map(e=>e.trim().replace(/^"|"$/g,``));if(r.length<5)continue;let[i,a,o,s,c,l]=r,u=t[a.toLowerCase()]||a.toLowerCase(),d=Number(s),f=Number(c),p=l!==void 0&&l!==``?Number(l):null;i&&Number.isFinite(d)&&Number.isFinite(f)&&n.push({player:i,market:u,book:E(o),line:d,overOdds:f,underOdds:Number.isFinite(p)?p:null,source:`CSV`})}return n}var rr=`player,market,book,line,over_odds,under_odds
C.J. Stroud,pass_yds,DraftKings,229.5,-112,-112
Jakobi Meyers,rec_yds,FanDuel,46.5,-110,-114
Christian McCaffrey,rush_yds,BetMGM,68.5,-115,-105
Jordan Love,pass_yds,Caesars Sportsbook,236.5,-110,-110
Ja'Marr Chase,receptions,ESPN Bet,6.5,-118,-108`;async function ir(e,t=[]){let n=String(e||``).trim();if(!n)throw Error(`Enter your own The Odds API v4 key first.`);let r=t.map(e=>e.apiKey).filter(Boolean).join(`,`),i=new URLSearchParams({apiKey:n,regions:`us`,markets:`h2h,spreads,totals`,oddsFormat:`american`});r&&i.set(`bookmakers`,r);let a=`https://api.the-odds-api.com/v4/sports/americanfootball_nfl/odds/?${i.toString()}`,o=await fetch(a);if(!o.ok){let e=`Odds API returned HTTP ${o.status}`;try{let t=await o.json();t?.message&&(e=t.message)}catch{}throw Error(e)}let s=await o.json();if(!Array.isArray(s))throw Error(`Unexpected response from The Odds API.`);let c=[],l=o.headers.get(`x-requests-remaining`);for(let e of s.slice(0,4))try{let t=new URLSearchParams({apiKey:n,regions:`us`,markets:`player_pass_yds,player_rush_yds,player_reception_yds,player_receptions,player_anytime_td`,oddsFormat:`american`});r&&t.set(`bookmakers`,r);let i=await fetch(`https://api.the-odds-api.com/v4/sports/americanfootball_nfl/events/${e.id}/odds?${t.toString()}`);if(i.ok){let e=await i.json(),t={player_pass_yds:`pass_yds`,player_rush_yds:`rush_yds`,player_reception_yds:`rec_yds`,player_receptions:`receptions`,player_anytime_td:`anytime_td`};for(let n of e.bookmakers||[]){let e=E(n.title||n.key);for(let r of n.markets||[]){let n=t[r.key];if(!n)continue;let i=new Map;for(let e of r.outcomes||[]){let t=e.description||e.name;if(!t)continue;i.has(t)||i.set(t,{line:e.point??.5,overOdds:null,underOdds:null});let r=i.get(t);n===`anytime_td`||String(e.name).toLowerCase()===`over`||String(e.name).toLowerCase()===`yes`?(r.overOdds=e.price,e.point!=null&&(r.line=e.point)):String(e.name).toLowerCase()===`under`&&(r.underOdds=e.price)}for(let[t,r]of i.entries())r.overOdds!=null&&c.push({player:t,market:n,book:e,line:r.line,overOdds:r.overOdds,underOdds:r.underOdds,source:`Odds API`})}}}}catch{}return{eventsCount:s.length,importedLines:c,remaining:l}}var ar={data:null,re:null,lookup:null};function or(e){return e.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`)}var sr=new Set([`A`,`BUTTON`,`INPUT`,`SELECT`,`TEXTAREA`,`SCRIPT`,`STYLE`,`OPTION`,`DATALIST`,`LABEL`]);function cr(e,t){if(t.length<2)return t[0]?.team||``;let n=e.parentElement;for(let e=0;n&&e<4;e++,n=n.parentElement){let e=n.textContent||``;for(let n of t)if(n.team&&RegExp(`(^|[^A-Z])`+n.team+`([^A-Z]|$)`).test(e))return n.team}return``}function lr(e,t,n){if(!e||!t?.playerIndex)return;let{re:r,lookup:i}=function(e){if(ar.data===e&&ar.re)return ar;let t=new Map;for(let[n,r]of e.playerIndex?.byName||[]){let e=r.find(e=>e.slate)?.name||r[0]?.name;!e||e.length<5||!/\s/.test(e)||t.set(n,r)}let n=new Set;for(let e of t.values())e.forEach(e=>e.name&&n.add(e.name));let r=[...n].sort((e,t)=>t.length-e.length);return ar={data:e,re:r.length?RegExp(`(^|[^\\p{L}\\p{N}])(`+r.map(or).join(`|`)+`)(?![\\p{L}\\p{N}])`,`gu`):null,lookup:t}}(t);if(!r)return;let a=document.createTreeWalker(e,NodeFilter.SHOW_TEXT,{acceptNode(t){let n=t.nodeValue;if(!n||n.trim().length<5)return NodeFilter.FILTER_REJECT;let r=t.parentElement;for(;r&&r!==e.parentElement;){if(sr.has(r.tagName)||r.classList.contains(`player-link`)||r.hasAttribute(`data-no-link`)||r.isContentEditable)return NodeFilter.FILTER_REJECT;r=r.parentElement}return NodeFilter.FILTER_ACCEPT}}),o=[],s;for(;s=a.nextNode();)o.push(s);for(let e of o){let t=e.nodeValue;if(r.lastIndex=0,!r.test(t))continue;r.lastIndex=0;let n=document.createDocumentFragment(),a=0,o;for(;(o=r.exec(t))!==null;){let r=o.index+o[1].length,s=i.get(O(o[2]));if(!s)continue;r>a&&n.append(document.createTextNode(t.slice(a,r)));let c=document.createElement(`span`);c.className=`player-link`,c.setAttribute(`role`,`link`),c.setAttribute(`tabindex`,`0`),c.dataset.player=o[2];let l=cr(e,s);l&&(c.dataset.playerTeam=l),c.textContent=o[2],n.append(c),a=r+o[2].length}a<t.length&&n.append(document.createTextNode(t.slice(a))),e.parentNode&&e.parentNode.replaceChild(n,e)}e.querySelectorAll(`.player-link`).forEach(e=>{if(e.dataset.bound)return;e.dataset.bound=`1`;let t=t=>{t.preventDefault(),t.stopPropagation();let r=e.dataset.player||e.getAttribute(`data-open-player`)||e.textContent?.trim()||``;r&&n(r,e.dataset.playerTeam||``)};e.addEventListener(`click`,t),e.addEventListener(`keydown`,e=>{(e.key===`Enter`||e.key===` `)&&t(e)})})}var ur=`kong_audio_muted_v1`,dr={dino:`./audio/dino-dna.m4a`,warroom:`./audio/warroom-shout.m4a`,locker:`./audio/locker-room.m4a`};typeof window<`u`&&(window.__soundPlays=window.__soundPlays||{dino:0,warroom:0,locker:0});var ei=!1;try{ei=localStorage.getItem(ur)===`1`}catch{ei=!1}var ti={};function ni(e){if(typeof Audio>`u`)return null;if(!ti[e]){let t=new Audio(dr[e]);t.preload=`auto`,ti[e]=t}return ti[e]}function ri(e){if(ei)return!1;typeof window<`u`&&(window.__soundPlays=window.__soundPlays||{dino:0,warroom:0,locker:0},window.__soundPlays[e]=(window.__soundPlays[e]||0)+1);try{let t=ni(e);if(!t)return!0;t.currentTime=0;let n=t.play();return n&&typeof n.catch==`function`&&n.catch(()=>{}),!0}catch{return!1}}function ii(){return ri(`dino`)}function ai(){return ri(`warroom`)}function oi(){return ri(`locker`)}function si(){return ei}function ci(e){ei=!!e;try{localStorage.setItem(ur,ei?`1`:`0`)}catch{}return ei&&Object.values(ti).forEach(e=>{try{e.pause(),e.currentTime=0}catch{}}),ei}function k(e){return String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`)}function A(e){let t=document.getElementById(`toast-container`);t||(t=document.createElement(`div`),t.id=`toast-container`,t.className=`toast-container`,document.body.appendChild(t));let n=document.createElement(`div`);n.className=`toast`,n.textContent=e,t.appendChild(n),setTimeout(()=>{n.style.opacity=`0`,n.style.transition=`opacity 0.25s`,setTimeout(()=>n.remove(),260)},2400)}function li(e){let n=Number(e?.starting)||1e3,r=Number(e?.unitSize)||25,i=Array.isArray(e?.picks)?e.picks:[],a=0,o=0,s=0,c=0,l=0,u=0;for(let e of i){let n=Number(e.stake)||0,r=t(e.odds);e.result===`win`?(a++,l+=n,u+=n*(r-1)):e.result===`loss`?(o++,l+=n,u-=n):e.result===`push`?s++:c++}let d=n+u,f=r>0?u/r:0,p=l>0?u/l:0,m=a+o,h=m>0?a/m:0;return{starting:n,unitSize:r,balance:d,netProfit:u,netUnits:f,roi:p,winRate:h,wins:a,losses:o,pushes:s,pending:c,totalPicks:i.length}}function ui(e,t=480,n=.78){return new Promise((r,i)=>{if(!e||!e.type.startsWith(`image/`)){i(Error(`Please choose an image file.`));return}let a=new FileReader;a.onerror=()=>i(Error(`Failed to read image.`)),a.onload=()=>{let e=new Image;e.onerror=()=>i(Error(`Invalid image format.`)),e.onload=()=>{let{width:a,height:o}=e;(a>t||o>t)&&(a>=o?(o=Math.round(o*t/a),a=t):(a=Math.round(a*t/o),o=t));let s=document.createElement(`canvas`);s.width=a,s.height=o,s.getContext(`2d`).drawImage(e,0,0,a,o);try{r(s.toDataURL(`image/jpeg`,n))}catch(e){i(e)}},e.src=a.result},a.readAsDataURL(e)})}function j(e){let t=Number(e)||0;return`${t<0?`-`:``}$${Math.abs(t).toLocaleString(`en-US`,{minimumFractionDigits:2,maximumFractionDigits:2})}`}function M(e,t=``){let n=String(e||``).trim();return n?`<button type="button" class="${k(t?`player-link ${t}`:`player-link`)}" data-open-player="${k(n)}">${k(n)}</button>`:``}var N={player:``,market:``,line:null,odds:-110},di={...y,pass_td:`Pass TD`,completions:`Completions`,pass_att:`Pass Att`,interceptions:`INT`,rush_att:`Rush Att`,rush_rec_yds:`Rush+Rec Yds`,rec_td:`Rec TD`};function ea(e,t){let{data:n}=t,r=n.players.slice().sort((e,t)=>e.name.localeCompare(t.name));N.player&&r.some(e=>e.name===N.player)||(N.player=r[0]?.name||``);let l=r.find(e=>e.name===N.player),d=l?Object.keys(l.stats||{}):[];d.includes(N.market)||(N.market=d[0]||``);let f=l?.stats?.[N.market];N.line==null&&f&&(N.line=N.market===`anytime_td`?.5:Math.floor(Number(f.p50??f.mean??0))+.5);let p=f?u(f,N.line):null,m=p==null?null:1-p,h=Number(N.odds);e.innerHTML=`
    <div class="stack-lg">
      <div class="row-between nav-row"><button class="btn btn-ghost btn-sm back-btn" data-nav-back>← Back</button></div>
      <section class="card stack">
        <div class="section-head"><div><h2 class="section-title">Calculator</h2><div class="section-sub">Hit odds and fair price for any line</div></div></div>
        <div class="field"><label>Player</label>
          <select class="select" id="calc-player">${r.map(e=>`<option value="${k(e.name)}" ${e.name===N.player?`selected`:``}>${k(e.name)} · ${k(e.pos)} ${k(e.team)}</option>`).join(``)}</select>
        </div>
        <div class="form-row">
          <div class="field"><label>Market</label>
            <select class="select" id="calc-market">${d.map(e=>`<option value="${k(e)}" ${e===N.market?`selected`:``}>${k(di[e]||e)}</option>`).join(``)}</select>
          </div>
          <div class="field"><label>Line</label><input class="input" id="calc-line" type="number" step="0.5" value="${N.line??``}" /></div>
          <div class="field"><label>Odds</label><input class="input" id="calc-odds" type="number" value="${k(N.odds)}" /></div>
        </div>
      </section>
      <section class="kpi-grid">
        <div class="kpi-tile"><div class="kpi-label">Over ${k(N.line??``)} hits</div><div class="kpi-value text-emerald">${p==null?`—`:o(p)}</div><div class="kpi-sub">Fair ${p==null?`—`:a(i(p))}</div></div>
        <div class="kpi-tile"><div class="kpi-label">Under ${k(N.line??``)} hits</div><div class="kpi-value text-cyan">${m==null?`—`:o(m)}</div><div class="kpi-sub">Fair ${m==null?`—`:a(i(m))}</div></div>
        <div class="kpi-tile"><div class="kpi-label">Over EV at ${a(h)}</div><div class="kpi-value ${p!=null&&c(p,h)>=0?`text-emerald`:`text-crimson`}">${p==null?`—`:s(c(p,h))}</div><div class="kpi-sub">Model mean ${f?.mean==null?`—`:Number(f.mean).toFixed(1)}</div></div>
        <div class="kpi-tile"><div class="kpi-label">Under EV at ${a(h)}</div><div class="kpi-value ${m!=null&&c(m,h)>=0?`text-emerald`:`text-crimson`}">${m==null?`—`:s(c(m,h))}</div><div class="kpi-sub">Median ${f?.p50==null?`—`:Number(f.p50).toFixed(1)}</div></div>
      </section>
      ${l?`<div class="row"><button class="btn btn-sm" data-calc-stats="${k(l.name)}" data-calc-team="${k(l.team)}">${k(l.name)} stats &amp; game log →</button></div>`:``}
    </div>
  `;let g=()=>ea(e,t);e.querySelector(`#calc-player`)?.addEventListener(`change`,e=>{N.player=e.target.value,N.market=``,N.line=null,g()}),e.querySelector(`#calc-market`)?.addEventListener(`change`,e=>{N.market=e.target.value,N.line=null,g()}),e.querySelector(`#calc-line`)?.addEventListener(`change`,e=>{N.line=Number(e.target.value),g()}),e.querySelector(`#calc-odds`)?.addEventListener(`change`,e=>{N.odds=Number(e.target.value)||-110,g()}),e.querySelector(`[data-calc-stats]`)?.addEventListener(`click`,e=>t.openPlayer(e.currentTarget.dataset.calcStats,e.currentTarget.dataset.calcTeam))}var ta=``,na=`all`,ra=`all`,ia=!1;function aa(e={}){e.searchQuery!==void 0&&(ta=e.searchQuery),e.marketFilter!==void 0&&(na=e.marketFilter),e.bookFilter!==void 0&&(ra=e.bookFilter),e.evOnly!==void 0&&(ia=!!e.evOnly)}function oa(e,t){let{data:n,navigate:r}=t,i=w(),c=i.sportsbooks.filter(e=>e.active),l=un(n,{marketFilter:na,bookFilter:ra,evOnly:ia,query:ta,limit:60}),u=ta.trim().toLowerCase(),d=u?n.games.filter(e=>e.id.toLowerCase().includes(u)||e.away.toLowerCase().includes(u)||e.home.toLowerCase().includes(u)):[];e.innerHTML=`
    <div class="stack-lg">
      <div class="section-head" style="margin-bottom:0;">
        <div>
          <h2 class="section-title">🃏 The Card · Prop Board</h2>
          <div class="section-sub">Best lines across ${c.length} active books + Week ${k(n.week)} Snapshot · tap any player for stats &amp; logs</div>
        </div>
        <button class="btn btn-ghost btn-xs" data-nav-books>📚 Books (${c.length})</button>
      </div>

      <section class="stack" style="gap:10px;">
        <input
          id="board-search-input"
          class="input"
          type="search"
          placeholder="Search player or game"
          value="${k(ta)}"
        />

        <div class="pill-row">
          <button class="pill-btn ${na===`all`?`active`:``}" data-mfilter="all">All Markets</button>
          ${v.map(e=>`<button class="pill-btn ${na===e.id?`active`:``}" data-mfilter="${e.id}">${k(e.label)}</button>`).join(``)}
        </div>

        <div class="row" style="flex-wrap:wrap;">
          <select id="board-book-filter" class="select" style="flex:1;min-width:170px;">
            <option value="all" ${ra===`all`?`selected`:``}>All Active Sportsbooks</option>
            ${i.sportsbooks.map(e=>`<option value="${k(e.name)}" ${ra===e.name?`selected`:``}>${k(e.name)}${e.active?``:` (inactive)`}</option>`).join(``)}
            <option value="model_only" ${ra===`model_only`?`selected`:``}>Model Projection Only</option>
          </select>
          <button type="button" class="toggle-chip ${ia?`active`:``}" id="board-ev-toggle">
            ${ia?`✓`:`+`} +EV Only
          </button>
        </div>
      </section>

      ${d.length>0?`
        <section class="stack">
          <div class="section-head">
            <h3 class="section-title">Matching Games (${d.length})</h3>
          </div>
          <div class="grid-2">
            ${d.map(e=>`
              <div class="card row-between" style="cursor:pointer;" data-open-game="${k(e.id)}">
                <div>
                  <div class="row">
                    <span class="team-pill">${k(e.away)}</span>
                    <span class="dim">@</span>
                    <span class="team-pill">${k(e.home)}</span>
                  </div>
                  <div class="muted" style="font-size:12px;margin-top:6px;">${k(e.kickoff_ct||e.date||``)}</div>
                </div>
                <div style="text-align:right;">
                  <div class="badge badge-gold">${k(e.spread_label||(e.kong_spread==null?`Model`:`Kong ${e.kong_spread>0?`+`:``}${e.kong_spread}`))}</div>
                  <div class="muted" style="font-size:11.5px;margin-top:4px;">O/U ${e.total==null?`—`:e.total}</div>
                </div>
              </div>
            `).join(``)}
          </div>
        </section>
      `:``}

      <section class="stack">
        <div class="row-between">
          <span class="dim" style="font-size:12px;">Showing ${l.length} prop${l.length===1?``:`s`}</span>
          ${ta||na!==`all`||ra!==`all`||ia?`<button class="btn btn-ghost btn-xs" id="board-clear-filters">Reset Filters</button>`:``}
        </div>

        ${l.length===0?`<div class="empty-state"><div class="empty-ico">🔍</div><div>No matching props found with your current filters.</div></div>`:`
          <div class="grid-2">
            ${l.map((e,t)=>{let n=e.best.ev,r=n==null?`dim`:n>=0?`text-emerald`:`text-crimson`;return`
                <article class="card stack" style="gap:9px;">
                  <div class="row-between">
                    <div>
                      <div style="font-weight:800;font-size:15px;">
                        ${M(e.player.name)}
                        <span class="muted" style="font-size:12px;font-weight:600;">${k(e.player.pos)} · ${k(e.player.team)}</span>
                      </div>
                      <div class="dim" style="font-size:11.5px;">${k(e.player.game)} · ${k(y[e.market]||e.market)}</div>
                    </div>
                    <span class="badge ${sn(e.best.source)}">${k(on(e.best.source))}</span>
                  </div>

                  <div class="card-inner row-between">
                    <div>
                      <div style="font-size:14px;font-weight:800;color:var(--gold);">
                        ${e.best.side===`under`?`U`:`O`} ${e.best.line}
                        <span class="mono" style="color:var(--text);font-size:13px;">${e.best.odds==null?`No Book Odds`:a(e.best.odds)}</span>
                      </div>
                      <div class="muted" style="font-size:11.5px;">
                        ${e.hasBookLine?`Best: ${k(e.best.book)}`:`Model Projection Only`}
                        · Mean ${e.mean.toFixed(1)}
                      </div>
                    </div>
                    <div style="text-align:right;">
                      <div class="mono ${r}" style="font-weight:900;font-size:15px;">
                        ${n==null?`${o(e.best.trueProb)}`:`${s(n)} EV`}
                      </div>
                      <div class="dim mono" style="font-size:11px;">
                        True ${o(e.best.trueProb)}${e.best.impliedProb==null?``:` · Imp ${o(e.best.impliedProb)}`}
                      </div>
                    </div>
                  </div>

                  <div class="row-between">
                    <button class="btn btn-ghost btn-xs" data-open-game="${k(e.player.game)}">Matchup Detail →</button>
                    <button class="btn btn-primary btn-xs" data-add-prop="${t}">+ Slip</button>
                  </div>
                </article>
              `}).join(``)}
          </div>
        `}
      </section>
    </div>
  `,e.querySelector(`#board-search-input`)?.addEventListener(`input`,n=>{ta=n.target.value;let r=n.target.selectionStart;oa(e,t);let i=e.querySelector(`#board-search-input`);i&&(i.focus(),r!=null&&i.setSelectionRange(r,r))}),e.querySelectorAll(`[data-mfilter]`).forEach(n=>{n.addEventListener(`click`,()=>{na=n.dataset.mfilter,oa(e,t)})}),e.querySelector(`#board-book-filter`)?.addEventListener(`change`,n=>{ra=n.target.value,oa(e,t)}),e.querySelector(`#board-ev-toggle`)?.addEventListener(`click`,()=>{ia=!ia,oa(e,t)}),e.querySelector(`#board-clear-filters`)?.addEventListener(`click`,()=>{ta=``,ra=na=`all`,ia=!1,oa(e,t)}),e.querySelector(`[data-nav-books]`)?.addEventListener(`click`,()=>{r(`lines`,{sub:`books`})}),e.querySelectorAll(`[data-open-game]`).forEach(e=>{e.addEventListener(`click`,()=>{r(`matchups`,{gameId:e.dataset.openGame,gameSubTab:`props`})})}),e.querySelectorAll(`[data-add-prop]`).forEach(e=>{e.addEventListener(`click`,()=>{let n=l[Number(e.dataset.addProp)];n&&(A(ce({player:n.player.name,team:n.player.team,game:n.player.game,market:n.market,side:n.best.side,line:n.best.line,odds:n.best.odds??-110,book:n.best.book,source:n.best.source,trueProb:n.best.trueProb,impliedProb:n.best.impliedProb,ev:n.best.ev})?`Added ${n.player.name} to Slip`:`Already in your Slip`),t.updateChrome())})})}var sa=`ALL`;function ca(e,t){let{data:n}=t,r={QB:`pass_yds`,RB:`rush_yds`,WR:`rec_yds`,TE:`rec_yds`},i=[];for(let e of n.players){let t=r[e.pos];if(!t)continue;let a=ln(n,e,t);if(!a||t===`pass_yds`&&a.mean<120||t===`rush_yds`&&a.mean<25||t===`rec_yds`&&a.mean<25)continue;let o=Number(e.dvp?.rank),s=Number.isFinite(o)?(33-o)/32:.5,c=Math.min(1,Number(e.snap_pct_l3??e.snap_pct_szn??.5));i.push({p:e,m:t,ev:a,rank:o,score:s*.6+c*.4})}i.sort((e,t)=>t.score-e.score);let c=i.filter(e=>sa===`ALL`||e.p.pos===sa).slice(0,30);e.innerHTML=`
    <div class="stack-lg">
      <div class="row-between nav-row"><button class="btn btn-ghost btn-sm back-btn" data-nav-back>← Back</button></div>
      <div class="section-head"><div><h2 class="section-title">🔥 Juicy Matchup · Week ${k(n.week)}</h2><div class="section-sub">Soft defenses, big roles · tap any player for stats and game logs</div></div></div>
      <div class="pill-row">
        ${[`ALL`,`QB`,`RB`,`WR`,`TE`].map(e=>`<button class="pill-btn ${sa===e?`active`:``}" data-jpos="${e}">${e===`ALL`?`All`:e}</button>`).join(``)}
      </div>
      <div class="grid-2">
        ${c.map((e,t)=>{let n=e.ev.best.ev;return`
          <article class="card stack" style="gap:8px;">
            <div class="row-between">
              <div><strong>${k(e.p.name)}</strong> <span class="muted" style="font-size:12px;">${k(e.p.pos)} · ${k(e.p.team)} vs ${k(e.p.opp)}</span></div>
              <span class="badge ${sn(e.ev.best.source)}">${k(on(e.ev.best.source))}</span>
            </div>
            <div class="muted" style="font-size:12.5px;">${k(e.p.dvp?.note||`Defense vs position data unavailable`)}</div>
            <div class="card-inner row-between">
              <div style="font-weight:800;color:var(--gold);">${e.ev.best.side===`under`?`Under`:`Over`} ${e.ev.best.line} ${k(y[e.m]||e.m)} <span class="mono" style="color:var(--text);">${e.ev.best.odds==null?``:a(e.ev.best.odds)}</span></div>
              <div class="mono ${n==null?``:n>=0?`text-emerald`:`text-crimson`}" style="font-weight:900;">${n==null?o(e.ev.best.trueProb):s(n)+` EV`}</div>
            </div>
            <div class="row-between">
              <span class="dim" style="font-size:11.5px;">Snap % L3 ${e.p.snap_pct_l3==null?`—`:Math.round(e.p.snap_pct_l3*100)+`%`} · Mean ${e.ev.mean.toFixed(1)}</span>
              <button class="btn btn-primary btn-xs" data-jslip="${t}">+ Slip</button>
            </div>
          </article>`}).join(``)}
      </div>
    </div>
  `,e.querySelectorAll(`[data-jpos]`).forEach(n=>n.addEventListener(`click`,()=>{sa=n.dataset.jpos,ca(e,t)})),e.querySelectorAll(`[data-jslip]`).forEach(e=>e.addEventListener(`click`,()=>{let n=c[Number(e.dataset.jslip)];n&&(A(ce({player:n.p.name,team:n.p.team,game:n.p.game,market:n.m,side:n.ev.best.side,line:n.ev.best.line,odds:n.ev.best.odds??-110,book:n.ev.best.book,source:n.ev.best.source,trueProb:n.ev.best.trueProb,impliedProb:n.ev.best.impliedProb,ev:n.ev.best.ev})?`Added ${n.p.name} to Slip`:`Already in your Slip`),t.updateChrome())}))}var la=`books`,ua=``,da=``,eo=`kelly`,to=``,no=!1,ro=``;function io(){return la}function ao(e){(e===`books`||e===`slip`)&&(la=e)}function P(e,t){let n=w();e.innerHTML=`
    <div class="stack-lg">
      <div class="segmented">
        <button class="seg-btn ${la===`books`?`active`:``}" data-lines-sub="books">
          📚 Sportsbooks &amp; Lines
        </button>
        <button class="seg-btn ${la===`slip`?`active`:``}" data-lines-sub="slip">
          🎟 Parlay &amp; Bet Slip (${n.slip.length})
        </button>
      </div>
      <div id="lines-sub-content"></div>
    </div>
  `,e.querySelectorAll(`[data-lines-sub]`).forEach(n=>{n.addEventListener(`click`,()=>{la=n.dataset.linesSub,P(e,t)})});let r=e.querySelector(`#lines-sub-content`);la===`books`?oo(r,e,t):so(r,e,t)}function oo(e,n,r){let{data:i}=r,l=w(),d=nr(ua),f=function(e){let n=w(),r=new Map,i=t=>{let n=`${t.player.toLowerCase()}|${t.market}`;if(!r.has(n)){let i=e.playersByName.get(t.player.toLowerCase())||null;r.set(n,{key:n,player:i?.name||t.player,team:i?.team||t.team||``,game:i?.game||t.game||``,market:t.market,playerObj:i,linesByBook:new Map})}r.get(n).linesByBook.set(t.book.toLowerCase(),t)};for(let t of e.snapshotLines)i(t);for(let e of n.userLines)i(e);let a=[];for(let e of r.values()){let n=[...e.linesByBook.values()],r=n.filter(e=>ie(e.book)),i=e.playerObj?.stats?.[e.market]||null,o=null;for(let e of r){let n=i?u(i,e.line):null,r=n==null?null:c(n,e.overOdds),a=r??t(e.overOdds)-e.line*.01;(!o||a>o._score)&&(o={...e,trueProb:n,ev:r,_score:a})}a.push({...e,lines:n,activeLines:r,mean:i?.mean??null,bestOver:o,hasUserLine:n.some(e=>e.source!==`Snapshot`)})}return a.sort((e,t)=>{if(e.hasUserLine!==t.hasUserLine)return e.hasUserLine?-1:1;let n=e.bestOver?.ev??-99;return(t.bestOver?.ev??-99)-n}),a}(i),p=da.trim().toLowerCase(),m=p?f.filter(e=>e.player.toLowerCase().includes(p)||e.team.toLowerCase().includes(p)||(y[e.market]||e.market).toLowerCase().includes(p)):f,h=[...new Set(i.players.map(e=>e.name))].sort();e.innerHTML=`
    <div class="stack-lg">
      <section class="card stack">
        <div class="section-head">
          <div>
            <h3 class="section-title">Your Sportsbooks (${l.sportsbooks.filter(e=>e.active).length} active)</h3>
            <div class="section-sub">Toggle the books you use. Best-line shopping filters to active books.</div>
          </div>
        </div>
        <div class="row-wrap">
          ${l.sportsbooks.map(e=>`
            <div class="row" style="gap:4px;">
              <button class="toggle-chip ${e.active?`active`:``}" data-toggle-book="${k(e.id)}">
                <span>${e.active?`✓`:`+`}</span>
                <span>${k(e.name)}</span>
              </button>
              ${e.custom?`<button class="btn btn-danger btn-xs" data-del-book="${k(e.id)}" title="Remove custom book">✕</button>`:``}
            </div>
          `).join(``)}
        </div>
        <form id="custom-book-form" class="row" style="margin-top:4px;">
          <input class="input" name="bookName" placeholder="Add Custom Sportsbook (e.g. Fliff, PrizePicks, Local)" required />
          <button class="btn btn-primary btn-sm" type="submit" style="flex-shrink:0;">+ Add Book</button>
        </form>
      </section>

      <div class="grid-2">
        <section class="card stack">
          <div class="section-head">
            <div>
              <h3 class="section-title">Manual Line Entry</h3>
              <div class="section-sub">Saves locally as <span class="badge badge-cyan">Manual</span> &amp; recalculates EV% immediately</div>
            </div>
          </div>
          <form id="manual-line-form" class="stack">
            <div class="field">
              <label>Player (searchable from Week ${k(i.week)} slate)</label>
              <input class="input" name="player" list="slate-players-datalist" placeholder="Type player name..." required />
              <datalist id="slate-players-datalist">
                ${h.map(e=>`<option value="${k(e)}"></option>`).join(``)}
              </datalist>
            </div>
            <div class="form-row">
              <div class="field">
                <label>Market</label>
                <select class="select" name="market">
                  ${v.map(e=>`<option value="${e.id}">${k(e.label)}</option>`).join(``)}
                </select>
              </div>
              <div class="field">
                <label>Sportsbook</label>
                <select class="select" name="book">
                  ${l.sportsbooks.map(e=>`<option value="${k(e.name)}">${k(e.name)}</option>`).join(``)}
                </select>
              </div>
            </div>
            <div class="form-row-3">
              <div class="field"><label>Line</label><input class="input" name="line" type="number" step="0.5" placeholder="62.5" required /></div>
              <div class="field"><label>Over Odds</label><input class="input" name="overOdds" type="number" value="-110" required /></div>
              <div class="field"><label>Under Odds</label><input class="input" name="underOdds" type="number" value="-110" /></div>
            </div>
            <button class="btn btn-primary btn-block" type="submit">Save Manual Line</button>
          </form>
        </section>

        <section class="card stack">
          <div class="section-head">
            <div>
              <h3 class="section-title">Paste / CSV Line Importer</h3>
              <div class="section-sub">Format: <code>player,market,book,line,over_odds,under_odds</code></div>
            </div>
            <button class="btn btn-ghost btn-xs" id="btn-load-sample-csv">Load Sample CSV</button>
          </div>
          <textarea
            id="csv-import-text"
            class="textarea mono"
            style="font-size:12px;"
            placeholder="player,market,book,line,over_odds,under_odds&#10;C.J. Stroud,pass_yds,DraftKings,229.5,-112,-112"
          >${k(ua)}</textarea>
          <div class="row-between" style="flex-wrap:wrap;gap:8px;">
            <label class="btn btn-ghost btn-sm" style="cursor:pointer;">
              📄 Upload CSV File
              <input id="csv-file-input" type="file" accept=".csv,.txt" style="display:none;" />
            </label>
            <span class="badge ${d.length>0?`badge-emerald`:`badge-dim`}" id="csv-preview-count">
              ${d.length} valid line${d.length===1?``:`s`} ready
            </span>
            <button class="btn btn-emerald btn-sm" id="btn-import-csv" ${d.length===0?`disabled`:``}>
              Import CSV
            </button>
          </div>
        </section>
      </div>

      <section class="card stack">
        <div class="section-head">
          <div>
            <h3 class="section-title">Own Odds API Key (The Odds API v4)</h3>
            <div class="section-sub">Saved strictly on-device in localStorage. Lines imported are honestly labeled <span class="badge badge-emerald">Odds API</span>.</div>
          </div>
        </div>
        <div class="row" style="flex-wrap:wrap;">
          <input
            id="odds-api-key-input"
            class="input"
            type="password"
            style="flex:1;min-width:220px;"
            placeholder="Enter your own The Odds API v4 key..."
            value="${k(l.oddsApiKey)}"
          />
          <button class="btn btn-ghost btn-sm" id="btn-save-apikey">Save Key</button>
          <button class="btn btn-primary btn-sm" id="btn-fetch-oddsapi" ${no?`disabled`:``}>
            ${no?`Fetching...`:`⚡ Fetch NFL Odds`}
          </button>
        </div>
        ${ro?`<div class="muted" style="font-size:12.5px;">${k(ro)}</div>`:``}
      </section>

      <section class="card stack">
        <div class="row-between" style="flex-wrap:wrap;gap:8px;">
          <div>
            <h3 class="section-title">Best Line Comparison Table (${m.length})</h3>
            <div class="section-sub">User-imported lines (Manual / CSV / Odds API) + Week 16 Snapshot lines</div>
          </div>
          <input
            id="line-table-search"
            class="input"
            style="max-width:250px;"
            type="search"
            placeholder="Filter player or market..."
            value="${k(da)}"
          />
        </div>

        ${l.userLines.length>0?`<div class="card-inner stack" style="gap:6px;">
                <div class="kpi-label">Your Saved Custom Lines (${l.userLines.length})</div>
                <div class="row-wrap">
                  ${l.userLines.slice(0,12).map(e=>`
                    <span class="badge badge-cyan">
                      ${k(e.player)} · ${k(y[e.market]||e.market)} ${e.line} (${a(e.overOdds)} ${k(e.book)} · ${k(e.source)})
                      <button type="button" data-del-uline="${k(e.id)}" style="border:none;background:none;color:#FCA5A5;font-weight:900;padding:0 2px;">✕</button>
                    </span>
                  `).join(``)}
                </div>
              </div>`:``}

        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Player / Market</th>
                <th>Kong Mean</th>
                <th>Best Active Line</th>
                <th>True / EV%</th>
                <th>Source</th>
                <th>All Books</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              ${m.slice(0,60).map((e,t)=>{let n=e.bestOver,r=n?.ev==null?`dim`:n.ev>=0?`text-emerald`:`text-crimson`;return`
                  <tr>
                    <td>
                      ${M(e.player)} <span class="dim">${k(e.team)}</span>
                      <div class="dim" style="font-size:11px;">${k(y[e.market]||e.market)}</div>
                    </td>
                    <td class="mono">${e.mean==null?`—`:e.mean.toFixed(1)}</td>
                    <td class="mono">
                      ${n?`<strong class="text-gold">O ${n.line}</strong> ${a(n.overOdds)} <span class="dim">(${k(n.book)})</span>`:`<span class="dim">No Active Book</span>`}
                    </td>
                    <td class="mono ${r}" style="font-weight:800;">
                      ${n?.ev==null?`—`:`${o(n.trueProb)} · ${s(n.ev)}`}
                    </td>
                    <td>
                      <span class="badge ${sn(n?.source)}">${k(on(n?.source))}</span>
                    </td>
                    <td class="dim" style="font-size:11.5px;">
                      ${e.lines.map(e=>`${k(e.book)}: ${e.line} (${a(e.overOdds)})`).join(` · `)}
                    </td>
                    <td>
                      ${n?`<button class="btn btn-primary btn-xs" data-comp-slip="${t}">+ Slip</button>`:``}
                    </td>
                  </tr>
                `}).join(``)}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  `,e.querySelectorAll(`[data-toggle-book]`).forEach(e=>{e.addEventListener(`click`,()=>{te(e.dataset.toggleBook),P(n,r)})}),e.querySelectorAll(`[data-del-book]`).forEach(e=>{e.addEventListener(`click`,()=>{re(e.dataset.delBook),A(`Custom sportsbook removed`),P(n,r)})}),e.querySelector(`#custom-book-form`)?.addEventListener(`submit`,e=>{e.preventDefault();let t=ne(new FormData(e.target).get(`bookName`));t&&(A(`Added ${t.name}`),P(n,r))}),e.querySelector(`#manual-line-form`)?.addEventListener(`submit`,e=>{e.preventDefault();let t=new FormData(e.target),a=D({player:t.get(`player`),market:t.get(`market`),book:t.get(`book`),line:t.get(`line`),overOdds:t.get(`overOdds`),underOdds:t.get(`underOdds`),source:`Manual`});if(a){let e=i.playersByName.get(a.player.toLowerCase())?.stats?.[a.market],t=e?c(u(e,a.line),a.overOdds):null;A(t==null?`Saved Manual line for ${a.player}`:`Saved ${a.player} (${s(t)} EV at ${a.book})`),P(n,r)}});let g=e.querySelector(`#csv-import-text`);g?.addEventListener(`input`,()=>{ua=g.value;let t=nr(ua).length,n=e.querySelector(`#csv-preview-count`),r=e.querySelector(`#btn-import-csv`);n&&(n.textContent=`${t} valid line${t===1?``:`s`} ready`,n.className=`badge ${t>0?`badge-emerald`:`badge-dim`}`),r&&(r.disabled=t===0)}),e.querySelector(`#btn-load-sample-csv`)?.addEventListener(`click`,()=>{ua=rr,oo(e,n,r)}),e.querySelector(`#csv-file-input`)?.addEventListener(`change`,t=>{let i=t.target.files?.[0];if(!i)return;let a=new FileReader;a.onload=()=>{ua=String(a.result||``),oo(e,n,r)},a.readAsText(i)}),e.querySelector(`#btn-import-csv`)?.addEventListener(`click`,()=>{let e=ae(nr(ua));ua=``,A(`Imported ${e} CSV lines`),P(n,r)}),e.querySelector(`#btn-save-apikey`)?.addEventListener(`click`,()=>{se(e.querySelector(`#odds-api-key-input`)?.value||``),A(`Odds API key saved locally on this device`)}),e.querySelector(`#btn-fetch-oddsapi`)?.addEventListener(`click`,async()=>{let t=e.querySelector(`#odds-api-key-input`)?.value||``;se(t),no=!0,ro=`Contacting The Odds API v4...`,oo(e,n,r);try{let e=await ir(t,w().sportsbooks.filter(e=>e.active)),n=ae(e.importedLines);ro=`Found ${e.eventsCount} NFL events; imported ${n} player prop lines labeled "Odds API"${e.remaining?` (${e.remaining} API requests left)`:``}.`,A(`Imported ${n} Odds API lines`)}catch(e){ro=`Error: ${e.message}`,A(e.message)}finally{no=!1,oo(e,n,r)}}),e.querySelectorAll(`[data-del-uline]`).forEach(t=>{t.addEventListener(`click`,()=>{oe(t.dataset.delUline),A(`Line deleted`),oo(e,n,r)})}),e.querySelector(`#line-table-search`)?.addEventListener(`input`,t=>{da=t.target.value;let i=t.target.selectionStart;oo(e,n,r);let a=e.querySelector(`#line-table-search`);a&&(a.focus(),i!=null&&a.setSelectionRange(i,i))}),e.querySelectorAll(`[data-comp-slip]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=m[Number(e.dataset.compSlip)],i=t?.bestOver;t&&i&&(A(ce({player:t.player,team:t.team,game:t.game,market:t.market,side:`over`,line:i.line,odds:i.overOdds,book:i.book,source:i.source,trueProb:i.trueProb??.52,impliedProb:null,ev:i.ev})?`Added ${t.player} to Slip`:`Already in your Slip`),r.updateChrome(),P(n,r))})})}function so(e,n,i){let c=w(),u=c.slip,d=li(c.bankroll);if(u.length===0){e.innerHTML=`
      <div class="empty-state stack" style="align-items:center;">
        <div class="empty-ico">🎟</div>
        <div style="font-weight:800;font-size:16px;">Your Bet Slip is Empty</div>
        <div class="muted" style="max-width:340px;font-size:13px;">
          Tap <strong>+ Slip</strong> on any prop from Home, Matchups, War Room, or Best Line Comparison to calculate parlay odds, combined model EV%, and Quarter-Kelly stake sizing.
        </div>
        <button class="btn btn-primary btn-sm" id="btn-slip-goto-home">Browse Top Props</button>
      </div>
    `,e.querySelector(`#btn-slip-goto-home`)?.addEventListener(`click`,()=>i.navigate(`home`));return}let f=1,p=1;for(let e of u)f*=t(e.odds??-110),p*=Math.max(.01,Math.min(.99,Number(e.trueProb)||.52));let m=r(f),h=1/f,g=p*f-1,_=l(p,m,.25),v=Math.max(0,d.balance*_),b=d.unitSize,x=to!==``&&Number(to)>0?Number(to):eo===`kelly`?Math.max(5,Math.round(v*100)/100):b,S=x*(f-1);e.innerHTML=`
    <div class="stack-lg">
      <section class="card stack">
        <div class="row-between">
          <div>
            <h3 class="section-title">${u.length===1?`Single Prop Slip`:`${u.length}-Leg Parlay Slip`}</h3>
            <div class="section-sub">Analysis only — Kong never places real-money wagers</div>
          </div>
          <button class="btn btn-danger btn-xs" id="btn-clear-slip">Clear All</button>
        </div>

        <div class="stack">
          ${u.map(e=>`
            <div class="card-inner row-between">
              <div>
                <div style="font-weight:800;">
                  ${M(e.player)} <span class="dim" style="font-size:12px;">${k(e.team||``)}</span>
                </div>
                <div style="font-size:13px;color:var(--gold);font-weight:700;">
                  ${e.side===`under`?`Under`:`Over`} ${e.line} ${k(y[e.market]||e.market)}
                  <span class="mono" style="color:var(--text);">(${a(e.odds)})</span>
                </div>
                <div class="row-wrap" style="margin-top:4px;">
                  <span class="badge ${sn(e.source)}">${k(on(e.source))}</span>
                  <span class="dim mono" style="font-size:11.5px;">${k(e.book)} · True ${o(e.trueProb)}</span>
                </div>
              </div>
              <button class="btn btn-ghost btn-xs" data-rm-leg="${k(e.id)}">✕</button>
            </div>
          `).join(``)}
        </div>
      </section>

      <section class="kpi-grid">
        <div class="kpi-tile">
          <div class="kpi-label">Combined Odds</div>
          <div class="kpi-value text-gold">${a(m)}</div>
          <div class="kpi-sub">Implied ${o(h)}</div>
        </div>
        <div class="kpi-tile">
          <div class="kpi-label">Model True Prob</div>
          <div class="kpi-value text-cyan">${o(p)}</div>
          <div class="kpi-sub">Assumes independence</div>
        </div>
        <div class="kpi-tile">
          <div class="kpi-label">Expected Value</div>
          <div class="kpi-value ${g>=0?`text-emerald`:`text-crimson`}">${s(g)}</div>
          <div class="kpi-sub">${g>=0?`+EV Edge`:`-EV Price`}</div>
        </div>
        <div class="kpi-tile">
          <div class="kpi-label">Projected Payout</div>
          <div class="kpi-value text-emerald">${j(x+S)}</div>
          <div class="kpi-sub">Profit ${j(S)}</div>
        </div>
      </section>

      <section class="card stack">
        <div class="section-head">
          <h3 class="section-title">Stake Sizing &amp; Bankroll Log</h3>
          <span class="dim" style="font-size:12px;">Balance ${j(d.balance)} · 1u = $${d.unitSize}</span>
        </div>

        <div class="segmented">
          <button class="seg-btn ${eo===`kelly`?`active`:``}" data-stake-mode="kelly">
            Quarter-Kelly (${(_*100).toFixed(2)}% = ${j(v)})
          </button>
          <button class="seg-btn ${eo===`flat`?`active`:``}" data-stake-mode="flat">
            Flat 1 Unit (${j(b)})
          </button>
        </div>

        <div class="field">
          <label>Custom Log Stake ($)</label>
          <input
            id="slip-stake-input"
            class="input mono"
            type="number"
            min="1"
            step="1"
            value="${x.toFixed(2)}"
          />
        </div>

        <button class="btn btn-emerald btn-block" id="btn-log-bankroll">
          📒 Log to Bankroll Tracker (Analysis Only — Does Not Place Bets)
        </button>
      </section>
    </div>
  `,e.querySelector(`#btn-clear-slip`)?.addEventListener(`click`,()=>{ue(),A(`Slip cleared`),i.updateChrome(),P(n,i)}),e.querySelectorAll(`[data-rm-leg]`).forEach(e=>{e.addEventListener(`click`,()=>{le(e.dataset.rmLeg),i.updateChrome(),P(n,i)})}),e.querySelectorAll(`[data-stake-mode]`).forEach(t=>{t.addEventListener(`click`,()=>{eo=t.dataset.stakeMode,to=``,so(e,n,i)})}),e.querySelector(`#slip-stake-input`)?.addEventListener(`change`,t=>{to=t.target.value,so(e,n,i)}),e.querySelector(`#btn-log-bankroll`)?.addEventListener(`click`,()=>{let t=Number(e.querySelector(`#slip-stake-input`)?.value)||x,n=u.map(e=>`${e.player} ${e.side===`under`?`U`:`O`}${e.line} ${y[e.market]||e.market}`).join(` + `),r=[...new Set(u.map(e=>e.source||`Model Only`))].join(`/`);it({label:n,book:[...new Set(u.map(e=>e.book||`Model Only`))].join(`/`),source:r,odds:m,stake:t,result:`pending`,notes:`Logged from Bet Slip (${u.length} leg${u.length===1?``:`s`}, ${s(g)} EV)`}),ue(),to=``,A(`Slip logged to Bankroll Tracker (analysis only)`),i.updateChrome(),i.navigate(`more`,{sub:`bankroll`})})}var F=null,I=`sim`,L={nSims:5e3,paceAdjust:0,weatherDrag:0},co=new Map,R=null,z=`all`;function lo(){return{selectedGameId:F,activeSubTab:I,listMode:z}}function uo(e={}){F=e.selectedGameId??null,e.activeSubTab&&(I=e.activeSubTab),e.listMode&&(z=e.listMode)}function es({gameId:e=null,gameSubTab:t=null,listMode:n=null}={}){e!==void 0&&(F=e),t&&(I=t),n&&(z=n)}function B(e,t){let{data:n}=t;F&&n.gamesById.has(F)?function(e,t,n){let{data:r}=t,i=[{id:`sim`,label:`🦖 Sim`},{id:`script`,label:`📋 Game Script`},{id:`props`,label:`📊 Props & Lines`},{id:`stats`,label:`📈 Team & Player Stats`},{id:`coaches`,label:`🎧 Coaches`},{id:`lastmeeting`,label:`📜 Last Meeting`},{id:`pocketclock`,label:`⏱ Pocket Clock`},{id:`linematchup`,label:`⚔️ Line Matchup`}],c=``;I===`sim`?c=function(e,t){let n=e.playersByGame.get(t.id)||[],r=co.get(t.id);return r||(r=m({game:t,players:n,teamStats:e.teamStats?.teams||{},...L}),co.set(t.id,r)),`
    <div class="stack-lg">
      <div class="card stack">
        <div class="section-head">
          <div>
            <h3 class="section-title">Monte Carlo Game Simulator</h3>
            <div class="section-sub">Adjust iterations, pace &amp; weather drag, then tap Run Sim</div>
          </div>
          <button class="btn btn-primary" id="btn-run-sim">🦖 Run Sim</button>
        </div>

        <div class="grid-3">
          <div class="range-wrap">
            <div class="range-head">
              <span class="muted">Simulations</span>
              <span class="mono text-gold" id="sim-n-val">${L.nSims.toLocaleString()}</span>
            </div>
            <input type="range" id="sim-n-slider" min="1000" max="10000" step="1000" value="${L.nSims}" />
          </div>
          <div class="range-wrap">
            <div class="range-head">
              <span class="muted">Pace Adjustment</span>
              <span class="mono text-cyan" id="sim-pace-val">${L.paceAdjust>=0?`+`:``}${L.paceAdjust}%</span>
            </div>
            <input type="range" id="sim-pace-slider" min="-15" max="15" step="1" value="${L.paceAdjust}" />
          </div>
          <div class="range-wrap">
            <div class="range-head">
              <span class="muted">Weather / Wind Drag</span>
              <span class="mono text-crimson" id="sim-weather-val">-${L.weatherDrag}%</span>
            </div>
            <input type="range" id="sim-weather-slider" min="0" max="20" step="1" value="${L.weatherDrag}" />
          </div>
        </div>
      </div>

      <div class="kpi-grid">
        <div class="kpi-tile">
          <div class="kpi-label">${k(t.away)} Projected</div>
          <div class="kpi-value text-gold">${r.projAway.toFixed(1)}</div>
          <div class="kpi-sub">Win ${o(r.awayWinPct)}</div>
        </div>
        <div class="kpi-tile">
          <div class="kpi-label">${k(t.home)} Projected</div>
          <div class="kpi-value text-gold">${r.projHome.toFixed(1)}</div>
          <div class="kpi-sub">Win ${o(r.homeWinPct)}</div>
        </div>
        <div class="kpi-tile">
          <div class="kpi-label">Spread Cover (${r.spreadLine>=0?`${k(t.away)} -${r.spreadLine}`:`${k(t.home)} ${r.spreadLine}`})</div>
          <div class="kpi-value text-emerald">${o(Math.max(r.homeCoverPct,r.awayCoverPct))}</div>
          <div class="kpi-sub">${r.homeCoverPct>=r.awayCoverPct?k(t.home):k(t.away)} cover (${r.sims.toLocaleString()} sims)</div>
        </div>
        <div class="kpi-tile">
          <div class="kpi-label">Total (${r.totalLine})</div>
          <div class="kpi-value text-cyan">${r.projTotal.toFixed(1)}</div>
          <div class="kpi-sub">Over ${o(r.overPct)} · Under ${o(r.underPct)}</div>
        </div>
      </div>

      <div class="card stack">
        <div class="section-head">
          <h3 class="section-title">Top Player Quantile Distributions</h3>
          <span class="dim" style="font-size:12px;">p10 · p25–p75 IQR · Median · p90</span>
        </div>
        ${r.topPlayers.length===0?`<div class="muted">No player quantile data for this game.</div>`:`
          <div class="grid-2">
            ${r.topPlayers.map(e=>{let t=Math.max(1,e.p90*1.15),n=Math.min(95,e.p25/t*100),r=Math.max(4,(e.p75-e.p25)/t*100),i=Math.min(98,e.p50/t*100);return`
                <div class="card-inner">
                  <div class="row-between">
                    <div>
                      ${M(e.name)}
                      <span class="muted" style="font-size:12px;">${k(e.pos)} · ${k(e.team)}</span>
                    </div>
                    <span class="badge badge-gold">${e.mean.toFixed(1)} ${k(y[e.statKey]||e.statKey)}</span>
                  </div>
                  <div class="q-bar-track">
                    <div class="q-bar-iqr" style="left:${n}%;width:${r}%;"></div>
                    <div class="q-bar-med" style="left:${i}%;"></div>
                  </div>
                  <div class="row-between dim mono" style="font-size:11px;margin-top:5px;">
                    <span>p10: ${e.p10.toFixed(0)}</span>
                    <span>p25: ${e.p25.toFixed(0)}</span>
                    <span style="color:var(--text);">p50: ${e.p50.toFixed(0)}</span>
                    <span>p75: ${e.p75.toFixed(0)}</span>
                    <span>p90: ${e.p90.toFixed(0)}</span>
                  </div>
                  ${e.tdProb==null?``:`<div class="dim" style="font-size:11px;margin-top:3px;">Anytime TD Model Prob: <strong class="text-emerald">${o(e.tdProb)}</strong></div>`}
                </div>
              `}).join(``)}
          </div>
        `}
      </div>
    </div>
  `}(r,n):I===`script`?c=function(e,t){let n=e.playersByGame.get(t.id)||[],r=co.get(t.id);r||(r=m({game:t,players:n,teamStats:e.teamStats?.teams||{},...L}),co.set(t.id,r));let i=e.teamStats?.teams||{},a=e=>{let n=i[e]||{},a=n.pace||{},o=n.split||{};return`
      <div class="card stack">
        <div class="row-between"><span class="team-pill">${k(e)}</span><span class="badge badge-gold">Proj ${(e===t.away?r.projAway:r.projHome).toFixed(1)} pts</span></div>
        <div class="card-inner row-between"><span class="muted">Plays / game</span><strong>${a.plays_pg??`—`} <span class="dim">${a.plays_pg_rank?`#`+a.plays_pg_rank:``}</span></strong></div>
        <div class="card-inner row-between"><span class="muted">Sec / play (neutral)</span><strong>${a.neutral_sec_per_play??a.sec_per_play??`—`}</strong></div>
        <div class="card-inner row-between"><span class="muted">Pass / Run split</span><strong>${o.pass_pct??`—`}% pass · ${o.run_pct??`—`}% run</strong></div>
        <div class="card-inner row-between"><span class="muted">Neutral pass rate</span><strong>${o.neutral_pass_pct??`—`}%</strong></div>
        <div class="card-inner row-between"><span class="muted">Time of possession</span><strong>${k(a.top??`—`)}</strong></div>
      </div>`},s=r.projTotal,c=s>=48?`Shootout script: passing volume up for both sides.`:s<=40?`Low-scoring script: clock-draining runs gain value.`:`Balanced script: follow each team's neutral pass/run lean.`;return`
    <div class="stack-lg">
      <div class="card stack">
        <div class="section-head">
          <div><h3 class="section-title">📋 Game Script</h3><div class="section-sub">Set the pace, then read the projected score and pass/run lean</div></div>
          <button class="btn btn-primary" id="btn-run-sim">🦖 Run Sim</button>
        </div>
        <div class="range-wrap">
          <div class="range-head"><span class="muted">Pace Adjustment</span><span class="mono text-cyan" id="sim-pace-val">${L.paceAdjust>=0?`+`:``}${L.paceAdjust}%</span></div>
          <input type="range" id="sim-pace-slider" min="-15" max="15" step="1" value="${L.paceAdjust}" />
        </div>
      </div>
      <div class="kpi-grid">
        <div class="kpi-tile"><div class="kpi-label">Projected Score</div><div class="kpi-value text-gold" style="font-size:18px;">${k(t.away)} ${r.projAway.toFixed(1)} · ${k(t.home)} ${r.projHome.toFixed(1)}</div><div class="kpi-sub">${r.sims.toLocaleString()} sims</div></div>
        <div class="kpi-tile"><div class="kpi-label">Projected Total</div><div class="kpi-value text-cyan">${s.toFixed(1)}</div><div class="kpi-sub">Line ${r.totalLine??`—`} · Over ${o(r.overPct)}</div></div>
      </div>
      <div class="card"><div class="kpi-label">Script Read</div><div style="margin-top:4px;font-weight:700;">${k(c)}</div></div>
      <div class="grid-2">${a(t.away)}${a(t.home)}</div>
    </div>`}(r,n):I===`stats`?c=function(e,t){let n=e.teamStats?.teams||{},r=e=>{let t=n[e];if(!t)return`<div class="card muted">No team stats for ${k(e)}.</div>`;let r=t.off||{},i=t.def||{},a=t.pace||{},s=e=>e?` <span class="dim">#${e}</span>`:``,c=t.to_diff;return`
      <div class="card stack">
        <div class="row-between">
          <div class="row">
            <span class="team-pill">${k(e)}</span>
            ${c==null?``:`<span class="badge ${c>=0?`badge-emerald`:`badge-crimson`}">TO Diff ${c>=0?`+`:``}${c}</span>`}
          </div>
          <span class="dim" style="font-size:12px;">${t.games??`—`} games · ${a.plays_pg??`—`} plays/g</span>
        </div>
        <div class="table-wrap"><table class="data-table">
          <thead><tr><th>Stat</th><th>Offense</th><th>Defense</th></tr></thead>
          <tbody>
            <tr><td>Points / g</td><td class="mono">${r.ppg??`—`}${s(r.pts_rank)}</td><td class="mono">${i.ppg??`—`}${s(i.pts_rank)}</td></tr>
            <tr><td>Total Yds / g</td><td class="mono">${r.ypg??`—`}${s(r.yds_rank)}</td><td class="mono">${i.ypg??`—`}${s(i.yds_rank)}</td></tr>
            <tr><td>Pass Yds / g</td><td class="mono">${r.pass_ypg??`—`}${s(r.pass_ypg_rank)}</td><td class="mono">${i.pass_ypg??`—`}${s(i.pass_ypg_rank)}</td></tr>
            <tr><td>Rush Yds / g</td><td class="mono">${r.rush_ypg??`—`}${s(r.rush_ypg_rank)}</td><td class="mono">${i.rush_ypg??`—`}${s(i.rush_ypg_rank)}</td></tr>
            <tr><td>3rd Down %</td><td class="mono">${r.third_down_pct==null?`—`:o(r.third_down_pct)}</td><td class="mono">${i.third_down_pct==null?`—`:o(i.third_down_pct)}</td></tr>
            <tr><td>Turnovers</td><td class="mono">${r.giveaways??`—`} given</td><td class="mono">${i.takeaways??`—`} taken</td></tr>
            <tr><td>Pace / Sacks</td><td class="mono">${a.sec_per_play??`—`}s/play${s(a.sec_per_play_rank)}</td><td class="mono">${i.sacks??`—`} sacks</td></tr>
          </tbody>
        </table></div>
      </div>`},i={QB:0,RB:1,WR:2,TE:3},a=(e.playersByGame.get(t.id)||[]).slice().sort((e,n)=>(e.team===n.team?0:e.team===t.away?-1:1)||(i[e.pos]??9)-(i[n.pos]??9)||(n.snap_pct_l3??0)-(e.snap_pct_l3??0)),s=e=>{let t=e.pos===`QB`?`pass_yds`:e.pos===`RB`?`rush_yds`:`rec_yds`,n=e.stats?.[t]?.mean;return n==null?`—`:`${Number(n).toFixed(1)} ${y[t]||t}`},c=e=>{let t=a.filter(t=>t.team===e),n=t.map(e=>`<tr>
          <td>${M(e.name)}${e.injury_status&&!/active/i.test(e.injury_status)?` <span class="badge badge-crimson" style="font-size:10px;padding:1px 5px;">${k(e.injury_status)}</span>`:``}</td>
          <td><strong>${k(e.pos)}</strong></td>
          <td class="mono">${e.snap_pct_l3==null?`—`:Math.round(e.snap_pct_l3*100)+`%`} <span class="dim">/ ${e.snap_pct_szn==null?`—`:Math.round(e.snap_pct_szn*100)+`%`}</span></td>
          <td class="mono">${e.proj_carries?Number(e.proj_carries).toFixed(1):`—`} / ${e.proj_targets?Number(e.proj_targets).toFixed(1):`—`}</td>
          <td class="mono text-gold" style="font-weight:700;">${k(s(e))}</td>
          <td class="mono">${e.stats?.anytime_td?.mean==null?`—`:o(e.stats.anytime_td.mean,0)}</td>
          <td class="mono">${e.dvp?.rank?`#${e.dvp.rank}`:`—`}</td>
        </tr>`).join(``);return`
      <div class="card stack">
        <div class="row-between">
          <h3 class="section-title">${k(e)} Roster Usage &amp; Projections (${t.length})</h3>
          <span class="dim" style="font-size:11.5px;">Tap any player for 2026 logs</span>
        </div>
        <div class="table-wrap"><table class="data-table">
          <thead><tr><th>Player</th><th>Pos</th><th>Snap L3 / Szn</th><th>Car / Tgt</th><th>Primary Proj</th><th>ATD %</th><th>DvP</th></tr></thead>
          <tbody>${n||`<tr><td colspan="7" class="muted">No projected players for ${k(e)}.</td></tr>`}</tbody>
        </table></div>
      </div>`};return`
    <div class="stack-lg">
      <div class="section-head"><div><h3 class="section-title">📈 Team &amp; Player Stats</h3><div class="section-sub">Offense/defense ranks, PPG, YPG, 3rd down %, turnovers, pace &amp; full roster projections · tap any player</div></div></div>
      <div class="grid-2">${r(t.away)}${r(t.home)}</div>
      ${c(t.away)}
      ${c(t.home)}
    </div>`}(r,n):I===`props`?c=function(e,t){let n=(e.playersByGame.get(t.id)||[]).slice().sort((e,t)=>{let n={QB:0,RB:1,WR:2,TE:3};return(n[e.pos]??9)-(n[t.pos]??9)||(t.snap_pct_l3??0)-(e.snap_pct_l3??0)}),r=[];for(let t of n){let n=t.pos===`QB`?[`pass_yds`,`rush_yds`,`anytime_td`]:t.pos===`RB`?[`rush_yds`,`rec_yds`,`receptions`,`anytime_td`]:[`rec_yds`,`receptions`,`anytime_td`];for(let i of n){let n=ln(e,t,i);n&&(i===`pass_yds`&&n.mean<40||i===`rush_yds`&&n.mean<10||i===`rec_yds`&&n.mean<12||i===`receptions`&&n.mean<1.2||i===`anytime_td`&&n.mean<.12||r.push(n))}}return`
    <div class="stack">
      <div class="section-head">
        <div>
          <h3 class="section-title">Player Props &amp; Active Book Lines (${r.length})</h3>
          <div class="section-sub">True Hit % interpolated directly from player quantile curves (q[0..100])</div>
        </div>
      </div>

      ${r.length===0?`<div class="empty-state">No player prop projections available for this game.</div>`:`
        <div class="grid-2">
          ${r.map((e,t)=>{let n=e.best.ev,r=n==null?`dim`:n>=0?`text-emerald`:`text-crimson`;return`
              <div class="card stack" style="gap:8px;">
                <div class="row-between">
                  <div>
                    ${M(e.player.name)}
                    <span class="muted" style="font-size:12px;">${k(e.player.pos)} · ${k(e.player.team)}</span>
                    <div class="dim" style="font-size:11.5px;">${k(y[e.market]||e.market)} · Mean ${e.mean.toFixed(1)} · Med ${e.median.toFixed(1)}</div>
                  </div>
                  <span class="badge ${sn(e.best.source)}">${k(on(e.best.source))}</span>
                </div>

                <div class="card-inner row-between">
                  <div>
                    <div style="font-weight:800;color:var(--gold);">
                      ${e.best.side===`under`?`Under`:`Over`} ${e.best.line}
                      <span class="mono" style="color:var(--text);">${e.best.odds==null?`No Line`:a(e.best.odds)}</span>
                    </div>
                    <div class="dim" style="font-size:11.5px;">${e.hasBookLine?k(e.best.book):`Add your book's line for exact EV%`}</div>
                  </div>
                  <div style="text-align:right;">
                    <div class="mono ${r}" style="font-weight:900;">${n==null?`${o(e.best.trueProb)} Hit`:`${s(n)} EV`}</div>
                    <div class="dim mono" style="font-size:11px;">True ${o(e.best.trueProb)}${e.best.impliedProb==null?``:` · Imp ${o(e.best.impliedProb)}`}</div>
                  </div>
                </div>

                <div class="row-between">
                  <button class="btn btn-ghost btn-xs" data-open-addline="${k(e.player.name)}|${k(e.market)}">+ Add Line</button>
                  <button class="btn btn-primary btn-xs" data-game-slip="${t}">+ Slip</button>
                </div>
              </div>
            `}).join(``)}
        </div>
      `}
    </div>
  `}(r,n):I===`pocketclock`?c=function(e,t){let n=e.pocketclock?.games?.[t.id];return!n||!Array.isArray(n.sides)||n.sides.length===0?`<div class="empty-state"><div class="empty-ico">⏱</div><div>No Pocket Clock data available for ${k(t.id)}.</div></div>`:`
    <div class="grid-2">
      ${n.sides.map(e=>{let t=e.qb||{},n=e.def||{},r=Number(e.gap??0),i=r<=-.15?`badge-emerald`:r>=.15?`badge-crimson`:`badge-gold`;return`
          <div class="card stack">
            <div class="row-between">
              <div class="row">
                <span class="team-pill">${k(e.offense)}</span>
                <span class="dim">QB vs</span>
                <span class="team-pill">${k(e.defense)}</span>
              </div>
              <span class="badge ${i}">${k(e.label||`NEUTRAL`)} (${r>=0?`+`:``}${r.toFixed(2)}s)</span>
            </div>

            <div style="font-weight:800;font-size:15px;">${M(t.name||`Starting QB`)} <span class="muted" style="font-size:12px;">(${k(e.qb_status||`Active`)})</span></div>
            ${e.headline?`<div class="card-inner" style="font-size:13px;color:var(--gold);font-weight:600;">${k(e.headline)}</div>`:``}

            <div class="form-row">
              <div class="card-inner">
                <div class="kpi-label">QB TTT (Szn / L2)</div>
                <div class="mono" style="font-size:17px;font-weight:800;">${t.ttt_season==null?`—`:`${t.ttt_season.toFixed(2)}s`} / ${t.ttt_l2==null?`—`:`${t.ttt_l2.toFixed(2)}s`}</div>
                <div class="dim" style="font-size:11px;">Blend: ${e.ttt_blend==null?`—`:`${e.ttt_blend.toFixed(2)}s`}</div>
              </div>
              <div class="card-inner">
                <div class="kpi-label">${k(e.defense)} Def Clock</div>
                <div class="mono" style="font-size:17px;font-weight:800;">${e.def_clock==null?`—`:`${e.def_clock.toFixed(2)}s`}</div>
                <div class="dim" style="font-size:11px;">Rank #${e.def_clock_rank??`—`} · Press ${o(n.rate_season)}</div>
              </div>
            </div>

            ${e.means?.line?`<div class="card-inner">
                    <div class="kpi-label" style="margin-bottom:4px;">Play-Calling Impact</div>
                    <div style="font-size:12.5px;color:var(--text-muted);">${k(e.means.line)}</div>
                  </div>`:``}

            ${Array.isArray(e.ol?.starters)&&e.ol.starters.length?`<div>
                    <div class="kpi-label" style="margin-bottom:5px;">Projected OL (${k(e.offense)})</div>
                    <div class="row-wrap">
                      ${e.ol.starters.map(e=>`<span class="badge ${e.status===`Active`?``:`badge-crimson`}">${k(e.slot)}: ${M(e.name,`player-link-sm`)}</span>`).join(``)}
                    </div>
                  </div>`:``}

            ${Array.isArray(n.rushers)&&n.rushers.length?`<div>
                    <div class="kpi-label" style="margin-bottom:5px;">Top ${k(e.defense)} Pass Rushers</div>
                    <div class="stack" style="gap:5px;">
                      ${n.rushers.slice(0,4).map(e=>`<div class="row-between" style="font-size:12.5px;">
                            <span>${M(e.name)} <span class="dim">${k(e.grp||``)}</span></span>
                            <span class="mono muted">${e.pressures??0} press · ${e.sacks??0} sk (L2: ${e.pressures_l2??0})</span>
                          </div>`).join(``)}
                    </div>
                  </div>`:``}

            ${Array.isArray(n.missing)&&n.missing.length?`<div class="dim" style="font-size:12px;">Missing Rushers: ${n.missing.map(e=>`${k(e.name)} (${k(e.status)})`).join(`, `)}</div>`:``}
            ${Array.isArray(e.ol_notes)&&e.ol_notes.length?`<div class="dim" style="font-size:12px;">OL Notes: ${e.ol_notes.map(k).join(` · `)}</div>`:``}
          </div>
        `}).join(``)}
    </div>
  `}(r,n):I===`linematchup`?c=function(e,t){let n=e.linematchup?.games?.[t.id];return!n||!Array.isArray(n.sides)||n.sides.length===0?`<div class="empty-state"><div class="empty-ico">🛡</div><div>No Line Matchup data available for ${k(t.id)}.</div></div>`:`
    <div class="stack-lg">
      ${Array.isArray(n.meetings)&&n.meetings.length?`<div class="card">
              <div class="kpi-label" style="margin-bottom:6px;">Recent H2H Meetings (${n.meetings_count??n.meetings.length})</div>
              <div class="row-wrap">
                ${n.meetings.map(e=>`<span class="badge">${k(e.label)}: ${k(e.score)}</span>`).join(``)}
              </div>
            </div>`:``}

      <div class="grid-2">
        ${n.sides.map(e=>`
          <div class="card stack">
            <div class="row-between">
              <div class="row">
                <span class="team-pill">${k(e.offense)} OL</span>
                <span class="dim">vs</span>
                <span class="team-pill">${k(e.defense)} DL</span>
              </div>
              <span class="badge badge-cyan">${k(e.dl_scheme||`Front`)}</span>
            </div>

            ${e.ol_context?`<div class="muted" style="font-size:12px;">
                    ${k(e.offense)} OL: ${e.ol_context.sacks_allowed??0} sacks allowed (${e.ol_context.sacks_allowed_pg??`—`}/g), ${o(e.ol_context.pressure_allowed_rate)} pressure rate
                  </div>`:``}

            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr><th>Slot</th><th>OL Starter</th><th>OVR / PB / RB</th><th>Health</th></tr>
                </thead>
                <tbody>
                  ${(e.ol||[]).map(e=>`
                    <tr>
                      <td><strong>${k(e.slot)}</strong></td>
                      <td>${M(e.name)}</td>
                      <td class="mono">${e.rating??`—`} / ${e.pass_block??`—`} / ${e.run_block??`—`}</td>
                      <td><span class="badge ${e.health?.flag?`badge-crimson`:`badge-emerald`}">${k(e.health?.status||`Active`)}</span></td>
                    </tr>
                  `).join(``)}
                </tbody>
              </table>
            </div>

            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr><th>Pos</th><th>${k(e.defense)} DL / EDGE</th><th>OVR / PR</th><th>Sk / Press</th></tr>
                </thead>
                <tbody>
                  ${(e.dl||[]).slice(0,6).map(e=>`
                    <tr>
                      <td><strong>${k(e.slot||e.pos)}</strong></td>
                      <td>${M(e.name)}</td>
                      <td class="mono">${e.rating??`—`} / ${e.pass_rush??`—`}</td>
                      <td class="mono">${e.sacks??0} / ${e.pressures??0}</td>
                    </tr>
                  `).join(``)}
                </tbody>
              </table>
            </div>

            ${Array.isArray(e.dl_missing)&&e.dl_missing.length?`<div class="dim" style="font-size:12px;">Missing DL: ${e.dl_missing.map(e=>`${k(e.name)} (${k(e.status)})`).join(`, `)}</div>`:``}
            ${e.h2h_offense?`<div class="card-inner" style="font-size:12px;">
                    <strong>H2H Trench History:</strong> ${k(e.offense)} allowed ${e.h2h_offense.sacks_allowed??0} sacks, ${e.h2h_offense.holding??0} holds, ${e.h2h_offense.false_starts??0} false starts in recent meetings.
                  </div>`:``}
          </div>
        `).join(``)}
      </div>
    </div>
  `}(r,n):I===`lastmeeting`?c=function(e,t){let n=e.lastmeeting?.games?.[t.id],r=n?.meeting;if(!n||!n.found||!r)return`<div class="empty-state"><div class="empty-ico">📼</div><div>No completed meeting between ${k(t.away)} and ${k(t.home)} in the past 12 months.</div></div>`;let i=Array.isArray(r.periods)?r.periods:[`1`,`2`,`3`,`4`],a=r.linescore?.away||[],o=r.linescore?.home||[],s=e=>{let t=r.players?.[e]||{},n=r.did_not_play?.[e]||[];return`
      <div class="card stack">
        <div class="row-between">
          <span class="team-pill">${k(e)} Box Score</span>
          ${r.team_stats?.[e]?`<span class="dim mono" style="font-size:12px;">${r.team_stats[e].total_yards} yds · ${r.team_stats[e].yards_per_play} ypp · ${r.team_stats[e].turnovers} TO</span>`:``}
        </div>
        ${(t.passing||[]).length?`<div><div class="kpi-label" style="margin-bottom:4px;">Passing</div>
                ${t.passing.map(e=>`<div class="row-between" style="font-size:12.5px;"><span>${M(e.name)}</span><span class="mono muted">${k(e.c_att)} · ${e.yds} yds · ${e.td} TD · ${e.int} INT</span></div>`).join(``)}</div>`:``}
        ${(t.rushing||[]).length?`<div><div class="kpi-label" style="margin-bottom:4px;">Rushing</div>
                ${t.rushing.slice(0,4).map(e=>`<div class="row-between" style="font-size:12.5px;"><span>${M(e.name)}</span><span class="mono muted">${e.car} car · ${e.yds} yds · ${e.td} TD</span></div>`).join(``)}</div>`:``}
        ${(t.receiving||[]).length?`<div><div class="kpi-label" style="margin-bottom:4px;">Receiving</div>
                ${t.receiving.slice(0,5).map(e=>`<div class="row-between" style="font-size:12.5px;"><span>${M(e.name)}</span><span class="mono muted">${e.rec??e.receptions??0} rec · ${e.yds} yds · ${e.td} TD</span></div>`).join(``)}</div>`:``}
        ${n.length?`<div><div class="kpi-label" style="margin-bottom:4px;">Didn't Play in Last Meeting</div>
                <div class="row-wrap">
                  ${n.map(e=>`<span class="badge badge-crimson">${M(e.name,`player-link-sm`)} (${k(e.pos)})${e.sub?` → sub: ${M(e.sub,`player-link-sm`)}`:``}</span>`).join(``)}
                </div></div>`:``}
      </div>
    `};return`
    <div class="stack-lg">
      <div class="card stack">
        <div class="row-between">
          <span class="badge badge-gold">${k(r.round||`Previous Meeting`)}</span>
          <span class="dim" style="font-size:12px;">${k(r.venue||``)}${r.venue_city?` · ${k(r.venue_city)}`:``}</span>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Team</th>
                ${i.map(e=>`<th>Q${k(e)}</th>`).join(``)}
                <th>Final</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>${k(r.away)}</strong></td>
                ${i.map((e,t)=>`<td class="mono">${a[t]??0}</td>`).join(``)}
                <td class="mono" style="font-weight:900;color:var(--gold);">${r.away_score??0}</td>
              </tr>
              <tr>
                <td><strong>${k(r.home)}</strong></td>
                ${i.map((e,t)=>`<td class="mono">${o[t]??0}</td>`).join(``)}
                <td class="mono" style="font-weight:900;color:var(--gold);">${r.home_score??0}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="grid-2">
        ${s(r.away)}
        ${s(r.home)}
      </div>
    </div>
  `}(r,n):I===`coaches`&&(c=function(e,t){let n=t=>{let n=e.coaches?.teams?.[t];if(!n)return`<div class="card muted">No coaching data for ${k(t)}.</div>`;let r=n.oc?.stats?.season||n.hc?.offense?.season||{},i=n.dc?.stats?.season||n.hc?.defense?.season||{};return`
      <div class="card stack">
        <div class="row-between">
          <span class="team-pill">${k(t)} Staff</span>
          <span class="dim" style="font-size:12px;">${r.games??`—`} games sampled</span>
        </div>
        <div class="stack" style="gap:6px;">
          <div class="card-inner row-between"><span class="muted">Head Coach</span><strong>${k(n.hc?.name||`—`)}</strong></div>
          <div class="card-inner row-between"><span class="muted">Offensive Coord</span><strong>${k(n.oc?.name||`—`)}</strong></div>
          <div class="card-inner row-between"><span class="muted">Defensive Coord</span><strong>${k(n.dc?.name||`—`)}</strong></div>
        </div>
        <div class="kpi-label">Offensive Tendencies</div>
        <div class="form-row">
          <div class="card-inner"><div class="dim" style="font-size:11px;">Pass Rate / PROE</div><div class="mono" style="font-weight:800;">${o(r.pass_rate)} / ${r.proe==null?`—`:`${r.proe>=0?`+`:``}${r.proe.toFixed(1)}%`}</div></div>
          <div class="card-inner"><div class="dim" style="font-size:11px;">4th Down Agg</div><div class="mono" style="font-weight:800;">${o(r.fourth_agg)} (${r.fourth_go??0}/${r.fourth_n??0})</div></div>
          <div class="card-inner"><div class="dim" style="font-size:11px;">Play Action / Motion</div><div class="mono" style="font-weight:800;">${o(r.play_action)} / ${o(r.motion)}</div></div>
          <div class="card-inner"><div class="dim" style="font-size:11px;">Plays/G · EPA/Play</div><div class="mono" style="font-weight:800;">${r.plays_pg??`—`} · ${r.epa_play==null?`—`:(r.epa_play>=0?`+`:``)+r.epa_play.toFixed(3)}</div></div>
        </div>
        <div class="kpi-label">Defensive Tendencies</div>
        <div class="form-row">
          <div class="card-inner"><div class="dim" style="font-size:11px;">Blitz Rate</div><div class="mono" style="font-weight:800;">${o(i.blitz)}</div></div>
          <div class="card-inner"><div class="dim" style="font-size:11px;">Avg Rushers / Sack%</div><div class="mono" style="font-weight:800;">${i.rushers==null?`—`:i.rushers.toFixed(2)} / ${o(i.sack_rate)}</div></div>
          <div class="card-inner"><div class="dim" style="font-size:11px;">Opp Pass% / EPA</div><div class="mono" style="font-weight:800;">${o(i.pass_rate)} / ${i.epa_play==null?`—`:(i.epa_play>=0?`+`:``)+i.epa_play.toFixed(3)}</div></div>
          <div class="card-inner"><div class="dim" style="font-size:11px;">Pts Allowed / G</div><div class="mono" style="font-weight:800;">${i.pts_against==null?`—`:i.pts_against.toFixed(1)}</div></div>
        </div>
      </div>
    `};return`<div class="grid-2">${n(t.away)}${n(t.home)}</div>`}(r,n)),e.innerHTML=`
    <div class="stack-lg">
      <div class="card stack" style="gap:10px;">
        <div class="row-between" style="flex-wrap:wrap;gap:10px;">
          <div class="row">
            <span class="team-pill" style="font-size:15px;padding:6px 12px;">${k(n.away)}</span>
            <span class="muted" style="font-weight:800;">@</span>
            <span class="team-pill" style="font-size:15px;padding:6px 12px;">${k(n.home)}</span>
          </div>
          <span class="dim" style="font-size:12px;">${k(n.kickoff_ct||n.date||``)}</span>
        </div>
        <div class="row-wrap">
          <span class="badge">Line: ${k(ts(n))}</span>
          <span class="badge">O/U: ${n.total==null?`—`:n.total}</span>
          <span class="badge badge-gold">Kong: ${k(ns(n))}</span>
          ${rs(n)}
        </div>
      </div>

      <div class="pill-row">
        ${i.map(e=>`<button class="pill-btn ${I===e.id?`active`:``}" data-subtab="${e.id}">${e.label}</button>`).join(``)}
      </div>

      <div id="matchup-sub-body">${c}</div>
      ${R?function(e){let t=w().sportsbooks;return`
    <div class="modal-backdrop" id="addline-backdrop">
      <div class="modal-sheet stack">
        <div class="row-between">
          <h3 class="section-title">Add Manual Book Line</h3>
          <button class="btn btn-ghost btn-xs" id="btn-close-addline">✕</button>
        </div>
        <div class="muted" style="font-size:13px;">
          ${k(e.playerName)} · <strong>${k(y[e.market]||e.market)}</strong>
        </div>
        <form id="game-addline-form" class="stack">
          <div class="field">
            <label>Sportsbook</label>
            <select class="select" name="book">
              ${t.map(e=>`<option value="${k(e.name)}">${k(e.name)}</option>`).join(``)}
            </select>
          </div>
          <div class="form-row-3">
            <div class="field"><label>Line</label><input class="input" name="line" type="number" step="0.5" required placeholder="64.5" /></div>
            <div class="field"><label>Over Odds</label><input class="input" name="overOdds" type="number" required value="-110" /></div>
            <div class="field"><label>Under Odds</label><input class="input" name="underOdds" type="number" value="-110" /></div>
          </div>
          <button class="btn btn-primary btn-block" type="submit">Save Manual Line &amp; Recalculate EV%</button>
        </form>
      </div>
    </div>
  `}(R):``}
    </div>
  `,e.querySelector(`#btn-back-matchups`)?.addEventListener(`click`,()=>{R=null,t.goBack?t.goBack():(F=null,B(e,t))}),e.querySelectorAll(`[data-subtab]`).forEach(n=>{n.addEventListener(`click`,()=>{I=n.dataset.subtab,B(e,t)})}),function(e,t,n){let{data:r}=t,i=e.querySelector(`#sim-n-slider`),a=e.querySelector(`#sim-pace-slider`),o=e.querySelector(`#sim-weather-slider`);if(i?.addEventListener(`input`,()=>{L.nSims=Number(i.value);let t=e.querySelector(`#sim-n-val`);t&&(t.textContent=L.nSims.toLocaleString())}),a?.addEventListener(`input`,()=>{L.paceAdjust=Number(a.value);let t=e.querySelector(`#sim-pace-val`);t&&(t.textContent=`${L.paceAdjust>=0?`+`:``}${L.paceAdjust}%`)}),o?.addEventListener(`input`,()=>{L.weatherDrag=Number(o.value);let t=e.querySelector(`#sim-weather-val`);t&&(t.textContent=`-${L.weatherDrag}%`)}),e.querySelector(`#btn-run-sim`)?.addEventListener(`click`,()=>{ii();let i=m({game:n,players:r.playersByGame.get(n.id)||[],teamStats:r.teamStats?.teams||{},...L});co.set(n.id,i),A(`Dino DNA Sim complete (${L.nSims.toLocaleString()} runs)`),B(e,t)}),I===`props`){let i=(r.playersByGame.get(n.id)||[]).slice().sort((e,t)=>{let n={QB:0,RB:1,WR:2,TE:3};return(n[e.pos]??9)-(n[t.pos]??9)||(t.snap_pct_l3??0)-(e.snap_pct_l3??0)}),a=[];for(let e of i){let t=e.pos===`QB`?[`pass_yds`,`rush_yds`,`anytime_td`]:e.pos===`RB`?[`rush_yds`,`rec_yds`,`receptions`,`anytime_td`]:[`rec_yds`,`receptions`,`anytime_td`];for(let n of t){let t=ln(r,e,n);t&&(n===`pass_yds`&&t.mean<40||n===`rush_yds`&&t.mean<10||n===`rec_yds`&&t.mean<12||n===`receptions`&&t.mean<1.2||n===`anytime_td`&&t.mean<.12||a.push(t))}}e.querySelectorAll(`[data-game-slip]`).forEach(e=>{e.addEventListener(`click`,()=>{let n=a[Number(e.dataset.gameSlip)];n&&(A(ce({player:n.player.name,team:n.player.team,game:n.player.game,market:n.market,side:n.best.side,line:n.best.line,odds:n.best.odds??-110,book:n.best.book,source:n.best.source,trueProb:n.best.trueProb,impliedProb:n.best.impliedProb,ev:n.best.ev})?`Added ${n.player.name} to Slip`:`Already in your Slip`),t.updateChrome())})}),e.querySelectorAll(`[data-open-addline]`).forEach(n=>{n.addEventListener(`click`,()=>{let[r,i]=n.dataset.openAddline.split(`|`);R={playerName:r,market:i},B(e,t)})})}e.querySelector(`#btn-close-addline`)?.addEventListener(`click`,()=>{R=null,B(e,t)}),e.querySelector(`#addline-backdrop`)?.addEventListener(`click`,n=>{n.target.id===`addline-backdrop`&&(R=null,B(e,t))}),e.querySelector(`#game-addline-form`)?.addEventListener(`submit`,n=>{n.preventDefault();let r=new FormData(n.target);D({player:R.playerName,market:R.market,book:r.get(`book`),line:r.get(`line`),overOdds:r.get(`overOdds`),underOdds:r.get(`underOdds`),source:`Manual`}),A(`Saved Manual line for ${R.playerName}`),R=null,B(e,t)})}(e,t,n)}(e,t,n.gamesById.get(F)):(F=null,function(e,t){let{data:n}=t;e.innerHTML=`
    <div class="stack-lg">
      <div class="section-head">
        <div>
          <h2 class="section-title">${z===`script`?`📋 Game Script · Pick a Game`:z===`stats`?`📈 Team &amp; Player Stats · Pick a Game`:z===`props`?`📊 Props &amp; Lines · Pick a Game`:`Week ${k(n.week)} NFL Matchups (${n.games.length})`}</h2>
          <div class="section-sub">${z===`script`?`Tap a game to set pace and see the projected score & pass/run lean`:z===`stats`?`Tap any game to jump straight into its Team & Player Stats tab`:z===`props`?`Tap any game to jump straight into its Props & Lines tab`:`Tap any game for Sim, Props, Team & Player Stats, Coaches, Last Meeting, Pocket Clock & Trenches`}</div>
        </div>
      </div>

      <div class="grid-2">
        ${n.games.map(e=>`
          <article class="card stack" style="gap:10px;">
            <div class="row-between">
              <div class="row">
                <span class="team-pill">${k(e.away)}</span>
                <span class="dim" style="font-weight:700;">@</span>
                <span class="team-pill">${k(e.home)}</span>
              </div>
              <span class="dim" style="font-size:11.5px;font-weight:600;">${k(e.kickoff_ct||e.date||``)}</span>
            </div>

            <div class="row-wrap">
              <span class="badge">Line: ${k(ts(e))}</span>
              <span class="badge">O/U: ${e.total==null?`—`:e.total}</span>
              <span class="badge badge-gold">Kong: ${k(ns(e))}</span>
              ${rs(e)}
            </div>

            ${e.weather?.label?`<div class="dim" style="font-size:11.5px;">${k(e.weather.label)}</div>`:``}

            <div class="row-between" style="margin-top:2px;">
              <button class="btn btn-sm" data-open-detail="${k(e.id)}">${z===`script`?`Open Game Script →`:z===`stats`?`Team &amp; Player Stats →`:z===`props`?`Props &amp; Lines →`:`Open Matchup Hub`}</button>
              <button class="btn btn-primary btn-sm" data-quick-sim="${k(e.id)}">🦖 Run Sim</button>
            </div>
          </article>
        `).join(``)}
      </div>
    </div>
  `,e.querySelectorAll(`[data-open-detail]`).forEach(n=>{n.addEventListener(`click`,()=>{t.pushHistory?.(),F=n.dataset.openDetail,I=z===`script`?`script`:z===`stats`?`stats`:z===`props`?`props`:`sim`,B(e,t),t.updateChrome?.(),window.scrollTo(0,0)})}),e.querySelectorAll(`[data-quick-sim]`).forEach(r=>{r.addEventListener(`click`,()=>{let i=r.dataset.quickSim;ii();let a=n.gamesById.get(i);if(a){let e=m({game:a,players:n.playersByGame.get(a.id)||[],teamStats:n.teamStats?.teams||{},...L});co.set(a.id,e)}t.pushHistory?.(),F=i,I=`sim`,A(`Simulated ${i} (${L.nSims.toLocaleString()} runs)`),B(e,t),t.updateChrome?.(),window.scrollTo(0,0)})})}(e,t))}function ts(e){return e.spread_label?e.spread_label:Number.isFinite(e.home_spread)?e.home_spread<0?`${e.home} ${e.home_spread}`:e.home_spread>0?`${e.away} -${e.home_spread}`:`PK`:`No Line`}function ns(e){return Number.isFinite(e.kong_spread)?e.kong_spread<0?`${e.home} ${e.kong_spread.toFixed(1)}`:e.kong_spread>0?`${e.away} -${e.kong_spread.toFixed(1)}`:`PK`:`—`}function rs(e){if(e.roof===`indoor`||e.roof===`dome`||e.roof===`closed`)return`<span class="badge badge-dim">🏟 Dome</span>`;let t=e.weather;if(t){let e=t.wet?`🌧`:(t.wind_mph||0)>=14?`💨`:`🌤`;return`<span class="badge ${t.wet||(t.wind_mph||0)>=14?`badge-cyan`:`badge-dim`}">${e} ${t.temp_f??`—`}°F · ${t.wind_mph??0} mph</span>`}return`<span class="badge badge-dim">🌤 Outdoor</span>`}function is(t,n,r){let i=t.pocketclock?.games?.[r];if(!i||!Array.isArray(i.sides))return 0;let a=i.sides.find(e=>e.offense===n);return!a||!Number.isFinite(a.gap)?0:e(-a.gap*25,-18,18)}function as(t,n,r){let i=r===`pass_yds`?`QB_PASS`:r===`rush_yds`?`RB_RUSH`:n.pos===`TE`?`TE_REC`:n.pos===`RB`?`RB_REC`:`WR_REC`,a=t.dvp?.teams?.[n.opp]?.[i];return a&&Number.isFinite(a.rank)?{overScore:e((33-a.rank)/32*100,5,100),rank:a.rank,note:a.note||`${n.opp} ranks #${a.rank} in ${i} allowed`}:n.dvp&&Number.isFinite(n.dvp.rank)?{overScore:e((33-n.dvp.rank)/32*100,5,100),rank:n.dvp.rank,note:n.dvp.note||`${n.opp} DvP rank #${n.dvp.rank}`}:{overScore:50,rank:16,note:`Neutral matchup vs ${n.opp}`}}function os(t,n,r){let i=50,a=[],o=`${n.name.toLowerCase()}|${r}`,s=t.streaksByPlayerMarket?.get(o);if(s){let t=e((s.streak||0)*4,0,32),n=s.l10_n?s.l10/s.l10_n:.5;i=e(35+t+n*35,10,100),a.push(`${s.streak}-gm streak (${s.l10}/${s.l10_n} L10)`)}if(n.trend?.snap?.delta!=null){let t=n.trend.snap.delta;t>.05?(i=e(i+10,0,100),a.push(`snap% up +${(t*100).toFixed(0)}% L3`)):t<-.05&&(i=e(i-12,0,100),a.push(`snap% down ${(t*100).toFixed(0)}% L3`))}return n.trend?.cpoe?.dir===`up`?(i=e(i+8,0,100),a.push(`CPOE trending up L3`)):n.trend?.cpoe?.dir===`down`&&(i=e(i-6,0,100)),{overScore:i,note:a.length?a.join(`, `):`steady recent form`}}function ss(t,n){let r=Number(t.snap_pct_l3??t.snap_pct_szn??.5),i=Number(t.proj_targets??0),a=Number(t.proj_carries??0),o=r*55,s=`${Math.round(r*100)}% L3 snaps`;if(n===`pass_yds`)o=t.qb1?88:45,s=t.qb1?`QB1 (${Math.round(r*100)}% snaps)`:`${Math.round(r*100)}% snaps`;else if(n===`rush_yds`)o=e(r*40+a*3.4,15,100),s=`${a.toFixed(1)} proj carries, ${Math.round(r*100)}% snaps`;else if(n===`rec_yds`||n===`receptions`)o=e(r*42+i*6.5,15,100),s=`${i.toFixed(1)} proj targets, ${Math.round(r*100)}% snaps`;else if(n===`anytime_td`){let n=Number(t.rz_car_share??0)+Number(t.gl_car_share??0);o=e(r*45+(i+a)*2.5+n*60,15,100),s=`${(i+a).toFixed(1)} proj opps, ${Math.round(r*100)}% snaps`}return{overScore:o,note:s}}function cs(t,n,r=6){let i=Array.isArray(n.markets)&&n.markets.length?n.markets:[`pass_yds`,`rush_yds`,`rec_yds`,`receptions`],c=Number(n.weights?.edge??50),l=Number(n.weights?.matchup??50),u=Number(n.weights?.form??50),d=Number(n.weights?.volume??50),f=Math.max(1,c+l+u+d),p=Number(n.minEdge??0)/100,m=n.sidePref||`both`,h=[];for(let r of t.players)if(!(r.injury_status&&/out|ir|inactive/i.test(r.injury_status)))for(let g of i){let i=ln(t,r,g);if(!i||g===`pass_yds`&&i.mean<150||g===`rush_yds`&&i.mean<25||g===`rec_yds`&&i.mean<28||g===`receptions`&&i.mean<2.8||g===`anytime_td`&&i.mean<.28)continue;let _=[];if(i.hasBookLine?((m===`over`||m===`both`)&&i.bestOver&&_.push(i.bestOver),(m===`under`||m===`both`)&&i.bestUnder&&_.push(i.bestUnder)):p<=.01&&_.push(i.best),!_.length)continue;let v=as(t,r,g),b=is(t,r.team,r.game),x=os(t,r,g),S=ss(r,g);for(let t of _){let m=t.side===`under`,_=t.ev??0;if(t.ev!=null&&_<p||t.ev==null&&p>.01)continue;let ee=t.ev==null?e((t.trueProb-.45)*180,15,72):e(45+_*320,0,100),C=e(m?100-v.overScore-b*.6:v.overScore+b*.6,5,100),w=m?e(100-x.overScore,5,100):x.overScore,T=m?e(100-S.overScore,10,100):S.overScore,te=t.ev==null?-8:5,ne=e((ee*c+C*l+w*u+T*d)/f+te,1,99.5),re=m?`Under`:`Over`,E=y[g]||g,ie=t.ev==null?`Model median ${i.median.toFixed(1)} (${o(t.trueProb)} hit rate, no book line)`:`${s(t.ev)} EV (${o(t.trueProb)} true vs ${a(t.odds)} at ${t.book})`,D=[`Model projects ${i.mean.toFixed(1)} ${E} vs ${re} ${t.line} — ${ie}.`];l>=40&&D.push(v.note+`.`),d>=40&&D.push(`Volume: ${S.note}.`),u>=40&&x.note!==`steady recent form`&&D.push(`Form: ${x.note}.`),h.push({botId:n.id,botName:n.name,botAvatar:n.avatar,player:r.name,team:r.team,opp:r.opp,pos:r.pos,game:r.game,market:g,marketLabel:E,side:t.side,line:t.line,odds:t.odds,book:t.book,source:t.source,trueProb:t.trueProb,impliedProb:t.impliedProb,ev:t.ev,mean:i.mean,score:Number(ne.toFixed(1)),rationale:D.join(` `)})}}h.sort((e,t)=>t.score-e.score);let g=new Set,_=[];for(let e of h)if(!g.has(e.player)&&(g.add(e.player),_.push(e),_.length>=r))break;return _}function ls(e,t=[]){let n=t.map(t=>({bot:t,picks:cs(e,t,8)})),r=new Map;for(let{bot:e,picks:t}of n)for(let n of t){let t=`${n.player.toLowerCase()}|${n.market}|${n.side}`;r.has(t)||r.set(t,{...n,bots:[],scores:[]});let i=r.get(t);i.bots.push({id:e.id,name:e.name,avatar:e.avatar,score:n.score}),i.scores.push(n.score)}let i=[...r.values()].filter(e=>e.bots.length>=2).map(e=>({...e,avgScore:Number((e.scores.reduce((e,t)=>e+t,0)/e.scores.length).toFixed(1)),botCount:e.bots.length})).sort((e,t)=>t.botCount-e.botCount||t.avgScore-e.avgScore);return{byBot:n.map(e=>({bot:e.bot,picks:e.picks.slice(0,5)})),consensus:i}}var us=``,ds={star:`<path d='M12 3l2.8 5.8 6.2.9-4.5 4.4 1.1 6.2L12 17.4l-5.6 2.9 1.1-6.2L3 9.7l6.2-.9z'/>`,board:`<rect x='3' y='3' width='7' height='7' rx='1.5'/><rect x='14' y='3' width='7' height='7' rx='1.5'/><rect x='3' y='14' width='7' height='7' rx='1.5'/><rect x='14' y='14' width='7' height='7' rx='1.5'/>`,war:`<path d='M4 18V6h4l4 5 4-5h4v12h-4v-6l-4 5-4-5v6z'/>`,games:`<path d='M4 7h6l2 3h8v9H4z'/><path d='M8 7V5h8v2'/>`,stats:`<path d='M4 20V10M10 20V4M16 20v-7M22 20H2'/>`,props:`<path d='M4 6h16M4 12h10M4 18h14'/><circle cx='18' cy='12' r='2.5'/>`,juicy:`<path d='M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3-1-3 0-6 1-9.5z'/>`,script:`<rect x='5' y='3' width='14' height='18' rx='2'/><path d='M9 8h6M9 12h6M9 16h3'/><path d='M15 15l2 2 3-4'/>`,calc:`<rect x='4' y='3' width='16' height='18' rx='2'/><path d='M8 8h8M8 12h3M13 12h3M8 16h3M13 16h3'/>`,streaks:`<path d='M3 17l5-6 4 3 8-9'/><path d='M14 5h6v6'/>`,books:`<path d='M4 5h16v14H4z'/><path d='M4 9h16M8 13h3M8 16h6'/>`,bank:`<path d='M4 18V6'/><path d='M4 18h16'/><path d='M7 14l3-4 3 2 5-7'/>`,locker:`<path d='M5 4h14v16H5z'/><path d='M9 4v16M5 9h4M5 14h4'/><path d='M13 9h5M13 13h5'/>`,refs:`<rect x='6' y='3' width='12' height='18' rx='2'/><path d='M6 8h12M6 12h12M6 16h12'/>`,shame:`<circle cx='12' cy='12' r='9'/><path d='M5.6 5.6l12.8 12.8'/>`,notes:`<path d='M6 3h9l5 5v13H6z'/><path d='M15 3v5h5'/><path d='M8 12h8M8 16h6'/>`,slip:`<path d='M7 3h10a2 2 0 0 1 2 2v16l-3-2-3 2-3-2-3 2V5a2 2 0 0 1 2-2z'/>`,settings:`<circle cx='12' cy='12' r='3'/><path d='M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z'/>`};function ec(e){return`
    <button type="button" class="kh-pill" style="--a:${e.a};--b:${e.b}" data-home-go="${e.key}">
      <span class="kh-ico"><svg viewBox="0 0 24 24" aria-hidden="true">${ds[e.icon]||``}</svg></span>
      <span class="kh-txt">
        <strong>${e.title}</strong>
        <em>${e.sub||``}</em>
        ${e.badge?`<span class="kh-badge">${k(e.badge)}</span>`:``}
      </span>
      <span class="kh-go" aria-hidden="true">›</span>
    </button>`}function tc(e,t){let{data:n,navigate:r}=t,i=w(),c=li(i.bankroll),l=n.games.filter(e=>!e.completed).slice().sort((e,t)=>String(e.kickoff||e.date||``).localeCompare(String(t.kickoff||t.date||``)))[0],u=ls(n,i.bots),d=u.consensus[0]||null,f=un(n,{marketFilter:`all`,query:``,limit:15}),p=f.find(e=>e.hasBookLine)||f[0]||null,m=null;d?m={player:d.player,team:d.team,opp:d.opp,pos:d.pos,game:d.game,market:d.market,marketLabel:d.marketLabel,side:d.side,line:d.line,odds:d.odds,book:d.book,source:d.source,trueProb:d.trueProb,impliedProb:d.impliedProb,ev:d.ev,badge:`${d.botCount}-Bot Consensus · ${String(d.game||``).replace(`@`,` @ `)}`}:p&&(m={player:p.player.name,team:p.player.team,opp:p.player.opp,pos:p.player.pos,game:p.player.game,market:p.market,marketLabel:y[p.market]||p.market,side:p.best.side,line:p.best.line,odds:p.best.odds,book:p.best.book,source:p.best.source,trueProb:p.best.trueProb,impliedProb:p.best.impliedProb,ev:p.best.ev,badge:String(p.player.game||``).replace(`@`,` @ `)});let h=i.sportsbooks.filter(e=>e.active).length,g=i.slip.length,_=(n.streaks?.rows||[]).length,v=us.trim(),b=v.toLowerCase(),x=v?tr(n,v,8):[],S=v?n.games.filter(e=>e.id.toLowerCase().includes(b)||e.away.toLowerCase().includes(b)||e.home.toLowerCase().includes(b)):[],ee=[{key:`board`,icon:`board`,title:`The Card · Prop Board`,sub:`Props, best lines, EV% & slip`,badge:`${h} Active Books`,a:`#06B6D4`,b:`#3B82F6`},{key:`warroom`,icon:`war`,title:k(i.warRoomName||`War Room`),sub:`Your bots & consensus picks`,badge:`${i.bots.length} Bot${i.bots.length===1?``:`s`}${u.consensus.length?` · ${u.consensus.length} Consensus`:``}`,a:`#8B5CF6`,b:`#EC4899`},{key:`juicy`,icon:`juicy`,title:`Juicy Matchup`,sub:`Soft defenses, big roles`,a:`#EF4444`,b:`#F59E0B`},{key:`scriptpick`,icon:`script`,title:`Game Script`,sub:`Score, pace &amp; pass/run lean`,a:`#10B981`,b:`#06B6D4`},{key:`games`,icon:`games`,title:`Matchups`,sub:`Sim, weather, coaches, Pocket Clock`,badge:`${n.games.length} Games`,a:`#F97316`,b:`#F59E0B`},{key:`statspick`,icon:`stats`,title:`Team &amp; Player Stats`,sub:`Ranks, pace & roster usage`,a:`#3B82F6`,b:`#6366F1`},{key:`propspick`,icon:`props`,title:`Props &amp; Lines by Game`,sub:`Every prop & book line by game`,a:`#10B981`,b:`#06B6D4`},{key:`streaks`,icon:`streaks`,title:`Alt Line Streaks`,sub:`L10 hit rates & breakeven prices`,badge:`${_} Active`,a:`#14B8A6`,b:`#22C55E`},{key:`calc`,icon:`calc`,title:`Calculator`,sub:`Hit odds and fair price for any line`,a:`#0EA5E9`,b:`#2563EB`},{key:`books`,icon:`books`,title:`Sportsbooks &amp; Lines`,sub:`9+ books · import your own lines`,badge:i.userLines.length?`${i.userLines.length} Imported`:`${h} Active`,a:`#0EA5E9`,b:`#6366F1`},{key:`bankroll`,icon:`bank`,title:`Bankroll`,sub:`Units, pick grader & simulator`,badge:`${j(c.balance)} · 1u=$${c.unitSize}`,a:`#22C55E`,b:`#84CC16`},{key:`locker`,icon:`locker`,title:`Locker Room Chatter`,sub:`Beat notes, practice & roster moves`,a:`#A855F7`,b:`#6366F1`},{key:`refs`,icon:`refs`,title:`Refs`,sub:`Crew tendencies & over/ATS rates`,a:`#EAB308`,b:`#F97316`},{key:`shame`,icon:`shame`,title:`Wall of Shame`,sub:i.wallOfShame.length?`${i.wallOfShame.length} player${i.wallOfShame.length===1?``:`s`} on your do-not-bet list`:`Your do-not-bet list · starts empty`,a:`#EF4444`,b:`#991B1B`},{key:`notes`,icon:`notes`,title:`Private Notes`,sub:i.notes.length?`${i.notes.length} local note${i.notes.length===1?``:`s`} saved on this device`:`Your own local notes, tags & search`,a:`#F43F5E`,b:`#A855F7`},{key:`slip`,icon:`slip`,title:`Bet Slip &amp; Parlay`,sub:`Parlay odds, EV% & sizing`,badge:g?`${g} Leg${g===1?``:`s`}`:`0 Legs`,a:`#06B6D4`,b:`#10B981`},{key:`settings`,icon:`settings`,title:`Settings &amp; Sound`,sub:`Sound ${si()?`Muted`:`On`} · tests, backup & info`,a:`#64748B`,b:`#3B82F6`}];e.innerHTML=`
    <section class="kh-home stack">
      <div class="kh-hero">
        <span class="kh-kicker">WEEK ${k(n.week)} · PICK YOUR SPOT</span>
        <h2>Kong: NFL Bet Crusher</h2>
        ${l?`<p>Next up: <strong>${k(l.away)} @ ${k(l.home)}</strong>${l.kickoff_ct?` · ${k(l.kickoff_ct)}`:``}</p>`:``}
      </div>

      <div class="kh-search-wrap">
        <div class="kh-search-box">
          <span class="kh-search-ico" aria-hidden="true">🔍</span>
          <input
            id="home-quick-search"
            class="input kh-search-input"
            type="search"
            placeholder="Search player or game"
            value="${k(us)}"
            autocomplete="off"
          />
          ${v?`<button type="button" class="btn btn-ghost btn-xs" id="home-search-clear">✕</button>`:``}
        </div>

        ${v?`
          <div class="kh-search-results card stack" style="gap:10px;">
            ${x.length===0&&S.length===0?`<div class="muted" style="font-size:13px;">No players or games matching "${k(v)}".</div>`:``}
            ${x.length>0?`<div class="stack" style="gap:6px;">
                    <div class="kpi-label">Players (${x.length}) — Tap for Stats &amp; 2026 Game Logs</div>
                    <div class="grid-2" style="gap:6px;">
                      ${x.map(e=>`
                        <button type="button" class="card-inner row-between kh-search-hit" data-open-player="${k(e.name)}" data-player-team="${k(e.team)}">
                          <div style="text-align:left;min-width:0;">
                            <strong style="color:var(--gold);">${k(e.name)}</strong>
                            <div class="dim" style="font-size:11.5px;">${k([e.pos,e.team,e.opp?`vs `+e.opp:``].filter(Boolean).join(` · `))}</div>
                          </div>
                          <span class="badge badge-cyan">Stats ›</span>
                        </button>
                      `).join(``)}
                    </div>
                  </div>`:``}
            ${S.length>0?`<div class="stack" style="gap:6px;">
                    <div class="kpi-label">Games (${S.length}) — Tap for Matchup Hub</div>
                    <div class="grid-2" style="gap:6px;">
                      ${S.map(e=>`
                        <button type="button" class="card-inner row-between kh-search-hit" data-search-game="${k(e.id)}">
                          <div class="row">
                            <span class="team-pill">${k(e.away)}</span>
                            <span class="dim">@</span>
                            <span class="team-pill">${k(e.home)}</span>
                          </div>
                          <span class="dim" style="font-size:11.5px;">${k(e.kickoff_ct||``)} ›</span>
                        </button>
                      `).join(``)}
                    </div>
                  </div>`:``}
          </div>
        `:``}
      </div>

      <div class="kh-pills">
        ${m?`
          <div class="kh-pill hero" style="--a:#F59E0B;--b:#F43F5E" data-hero-card role="button" tabindex="0">
            <span class="kh-ico"><svg viewBox="0 0 24 24" aria-hidden="true">${ds.star}</svg></span>
            <span class="kh-txt">
              <strong>Bet of the Slate</strong>
              <span class="kh-hero-body">
              <em class="kh-hero-line">
                ${M(m.player,`kh-hero-player`)}
                <span>${m.side===`under`?`Under`:`Over`} ${m.line} ${k(m.marketLabel)}${m.odds==null?``:` (${a(m.odds)} · ${k(m.book)})`}</span>
              </em>
              <span class="row-wrap">
                <span class="kh-badge">${k(m.badge)}</span>
                ${m.ev==null?`<span class="kh-badge">${o(m.trueProb)} True Hit</span>`:`<span class="kh-badge" style="color:#6EE7B7;border-color:rgba(16,185,129,0.5);">${s(m.ev)} EV · ${o(m.trueProb)}</span>`}
              </span>
              <span class="kh-hero-actions">
                <button type="button" class="btn btn-primary btn-xs" id="btn-hero-add-slip">+ Slip</button>
                <button type="button" class="btn btn-ghost btn-xs" data-home-go="board">Prop Board ›</button>
                <button type="button" class="btn btn-ghost btn-xs" data-home-go="warroom">War Room ›</button>
              </span>
              </span>
            </span>
            <span class="kh-go" aria-hidden="true">›</span>
          </div>
        `:``}
        ${ee.map(ec).join(``)}
      </div>
    </section>
  `,e.querySelector(`#home-quick-search`)?.addEventListener(`input`,n=>{us=n.target.value;let r=n.target.selectionStart;tc(e,t);let i=e.querySelector(`#home-quick-search`);i&&(i.focus(),r!=null&&i.setSelectionRange(r,r))}),e.querySelector(`#home-search-clear`)?.addEventListener(`click`,()=>{us=``,tc(e,t),e.querySelector(`#home-quick-search`)?.focus()}),e.querySelectorAll(`[data-search-game]`).forEach(e=>{e.addEventListener(`click`,()=>{r(`matchups`,{gameId:e.dataset.searchGame,gameSubTab:`sim`})})}),e.querySelector(`#btn-hero-add-slip`)?.addEventListener(`click`,e=>{e.stopPropagation(),m&&(A(ce({player:m.player,team:m.team,game:m.game,market:m.market,side:m.side,line:m.line,odds:m.odds??-110,book:m.book,source:m.source,trueProb:m.trueProb,impliedProb:m.impliedProb,ev:m.ev})?`Added ${m.player} to Slip`:`Already in your Slip`),t.updateChrome())}),e.querySelector(`[data-hero-card]`)?.addEventListener(`click`,e=>{e.target.closest(`button`)||r(d?`warroom`:`board`)});let C={board:()=>r(`board`),warroom:()=>r(`warroom`),games:()=>r(`matchups`,{gameId:null,listMode:`all`}),juicy:()=>r(`juicy`),scriptpick:()=>r(`matchups`,{gameId:null,listMode:`script`}),calc:()=>r(`calc`),statspick:()=>r(`matchups`,{gameId:null,listMode:`stats`}),propspick:()=>r(`matchups`,{gameId:null,listMode:`props`}),streaks:()=>r(`more`,{sub:`streaks`}),books:()=>r(`lines`,{sub:`books`}),bankroll:()=>r(`more`,{sub:`bankroll`}),locker:()=>r(`more`,{sub:`locker`}),refs:()=>r(`more`,{sub:`refs`}),shame:()=>r(`more`,{sub:`shame`}),notes:()=>r(`more`,{sub:`notes`}),slip:()=>r(`lines`,{sub:`slip`}),settings:()=>r(`more`,{sub:`settings`})};e.querySelectorAll(`[data-home-go]`).forEach(e=>{e.addEventListener(`click`,t=>{t.stopPropagation(),C[e.dataset.homeGo]?.()})})}var V=`hub`,nc=!1,H={winRate:55,avgOdds:-110,numBets:100},U=null,rc=`All`,ic=``,W=null,G=null,ac=null,K=`ALL`,oc=``,sc=`chatter`,cc=`refs`,lc=``,uc=`all`;function dc(){return{activeSub:V,lockerTeam:K,lockerTab:sc,refsSubTab:cc}}function el(e={}){e.activeSub&&(V=e.activeSub),e.lockerTeam&&(K=e.lockerTeam),e.lockerTab&&(sc=e.lockerTab),e.refsSubTab&&(cc=e.refsSubTab)}function tl(e){let t=V;(V=e||`hub`)===`streaks`?(V=`refs`,cc=`streaks`):e===`refs`&&(cc=`refs`),V===`locker`&&t!==`locker`&&(nc=!1),V!==`locker`&&(nc=!1)}function nl(){nc=!1}function rl(e,t){V===`locker`&&!nc&&(nc=!0,oi()),V===`hub`?ol(e,t):V===`bankroll`?sl(e,t):V===`notes`?cl(e,t):V===`shame`?ll(e,t):V===`locker`?ul(e,t):V===`refs`?dl(e,t):V===`settings`?eu(e,t):ol(e,t)}function il(e,t){return`
    <div class="section-head" style="margin-bottom:0;">
      <div>
        <h2 class="section-title">${e}</h2>
        ${t?`<div class="section-sub">${t}</div>`:``}
      </div>
    </div>
  `}function al(e,t){e.querySelector(`#btn-more-back`)?.addEventListener(`click`,()=>{t.goBack?t.goBack():(tl(`hub`),rl(e,t))})}function ol(e,t){let{data:n}=t,r=w(),i=li(r.bankroll);e.innerHTML=`
    <div class="stack-lg">
      <div class="section-head">
        <div>
          <h2 class="section-title">More Tools &amp; Research</h2>
          <div class="section-sub">Bankroll analytics, private workspace, beat intel, refs &amp; settings</div>
        </div>
      </div>

      <div class="grid-2">
        ${[{id:`bankroll`,ico:`💰`,title:`Bankroll & Simulator`,sub:`${j(i.balance)} balance · 1u = $${i.unitSize} · ${i.totalPicks} picks`},{id:`notes`,ico:`📝`,title:`Private Notes`,sub:r.notes.length?`${r.notes.length} saved note${r.notes.length===1?``:`s`}`:`Empty — capture game & player research`},{id:`shame`,ico:`🧱`,title:`Wall of Shame`,sub:r.wallOfShame.length?`${r.wallOfShame.length} player${r.wallOfShame.length===1?``:`s`} shamed`:`Empty — add players who burned your tickets`},{id:`locker`,ico:`🎙`,title:`Locker Room Chatter`,sub:`Beat updates, Wed–Fri practice log & roster moves (${n.week?`Wk ${n.week}`:`Live`})`},{id:`refs`,ico:`🦓`,title:`Referees & Streaks`,sub:`${(n.referees?.refs||[]).length} ref crews & ${(n.streaks?.rows||[]).length} active player streaks`},{id:`settings`,ico:`⚙️`,title:`Settings, Audio & Backup`,sub:`Sound: ${si()?`Muted`:`On`} · Export/Import JSON · Responsible Gaming`}].map(e=>`
          <button class="hub-tile" data-more-open="${e.id}">
            <div class="hub-ico">${e.ico}</div>
            <div style="flex:1;min-width:0;">
              <div style="font-weight:800;font-size:15px;">${k(e.title)}</div>
              <div class="muted" style="font-size:12px;margin-top:2px;">${k(e.sub)}</div>
            </div>
            <span class="dim" style="font-size:18px;">›</span>
          </button>
        `).join(``)}
      </div>
    </div>
  `,e.querySelectorAll(`[data-more-open]`).forEach(n=>{n.addEventListener(`click`,()=>{t.pushHistory?.(),tl(n.dataset.moreOpen),rl(e,t),t.updateChrome?.(),window.scrollTo(0,0)})})}function sl(e,t){let n=w(),r=li(n.bankroll);U||=h({startingBankroll:r.balance,unitSize:r.unitSize,winRate:H.winRate/100,avgOdds:H.avgOdds,numBets:H.numBets,trials:1e3}),e.innerHTML=`
    <div class="stack-lg">
      ${il(`💰 Bankroll Tracker`,`Customizable bankroll, pick log & 1,000-trial Monte Carlo`)}

      <div class="kpi-grid">
        <div class="kpi-tile">
          <div class="kpi-label">Current Balance</div>
          <div class="kpi-value text-emerald">${j(r.balance)}</div>
          <div class="kpi-sub">Start: ${j(r.starting)}</div>
        </div>
        <div class="kpi-tile">
          <div class="kpi-label">Net Units</div>
          <div class="kpi-value ${r.netUnits>=0?`text-gold`:`text-crimson`}">${r.netUnits>=0?`+`:``}${r.netUnits.toFixed(2)}u</div>
          <div class="kpi-sub">${j(r.netProfit)} net</div>
        </div>
        <div class="kpi-tile">
          <div class="kpi-label">ROI</div>
          <div class="kpi-value ${r.roi>=0?`text-cyan`:`text-crimson`}">${o(r.roi)}</div>
          <div class="kpi-sub">${r.pending} pending</div>
        </div>
        <div class="kpi-tile">
          <div class="kpi-label">Win Rate</div>
          <div class="kpi-value">${o(r.winRate)}</div>
          <div class="kpi-sub">${r.wins}W-${r.losses}L-${r.pushes}P</div>
        </div>
      </div>

      <div class="grid-2">
        <section class="card stack">
          <h3 class="section-title">Bankroll Configuration</h3>
          <form id="br-config-form" class="stack">
            <div class="form-row">
              <div class="field"><label>Starting Bankroll ($)</label><input class="input mono" name="starting" type="number" min="10" step="10" value="${r.starting}" required /></div>
              <div class="field"><label>Unit Size (1u $)</label><input class="input mono" name="unitSize" type="number" min="1" step="1" value="${r.unitSize}" required /></div>
            </div>
            <button class="btn btn-primary btn-sm" type="submit">Update Bankroll Settings</button>
          </form>
        </section>

        <section class="card stack">
          <h3 class="section-title">Log Analysis Pick</h3>
          <form id="br-log-form" class="stack">
            <div class="field"><label>Pick Description</label><input class="input" name="label" placeholder="e.g. Jordan Love Over 235.5 Pass Yds" required /></div>
            <div class="form-row-3">
              <div class="field"><label>Odds</label><input class="input mono" name="odds" type="number" value="-110" required /></div>
              <div class="field"><label>Stake ($)</label><input class="input mono" name="stake" type="number" min="1" step="1" value="${r.unitSize}" required /></div>
              <div class="field">
                <label>Book</label>
                <select class="select" name="book">
                  ${n.sportsbooks.map(e=>`<option value="${k(e.name)}">${k(e.name)}</option>`).join(``)}
                </select>
              </div>
            </div>
            <button class="btn btn-emerald btn-sm" type="submit">+ Log Pick (Analysis Only)</button>
          </form>
        </section>
      </div>

      <section class="card stack">
        <div class="row-between" style="flex-wrap:wrap;gap:8px;">
          <div>
            <h3 class="section-title">📈 Bankroll Monte Carlo Simulator (1,000 Trials)</h3>
            <div class="section-sub">Projects bankroll trajectory and risk of ruin from current balance (${j(r.balance)})</div>
          </div>
          <button class="btn btn-primary btn-sm" id="btn-run-brsim">🦖 Run 1,000 Trials</button>
        </div>

        <div class="grid-3">
          <div class="range-wrap">
            <div class="range-head"><span class="muted">Assumed Win Rate</span><span class="mono text-emerald" id="br-wr-lbl">${H.winRate}%</span></div>
            <input id="br-wr-slider" type="range" min="40" max="68" step="1" value="${H.winRate}" />
          </div>
          <div class="range-wrap">
            <div class="range-head"><span class="muted">Average Odds</span><span class="mono text-gold" id="br-odds-lbl">${a(H.avgOdds)}</span></div>
            <input id="br-odds-slider" type="range" min="-150" max="150" step="5" value="${H.avgOdds}" />
          </div>
          <div class="range-wrap">
            <div class="range-head"><span class="muted">Number of Bets</span><span class="mono text-cyan" id="br-bets-lbl">${H.numBets}</span></div>
            <input id="br-bets-slider" type="range" min="25" max="300" step="25" value="${H.numBets}" />
          </div>
        </div>

        <div class="kpi-grid">
          <div class="kpi-tile"><div class="kpi-label">Median Ending</div><div class="kpi-value text-gold">${j(U.median)}</div><div class="kpi-sub">EV/Bet: ${s(U.evPct)}</div></div>
          <div class="kpi-tile"><div class="kpi-label">10th / 90th Pct</div><div class="kpi-value" style="font-size:15px;">${j(U.p10)} / ${j(U.p90)}</div><div class="kpi-sub">Downside / Upside</div></div>
          <div class="kpi-tile"><div class="kpi-label">Profit Probability</div><div class="kpi-value text-emerald">${o(U.profitProb)}</div><div class="kpi-sub">Ending &gt; Start</div></div>
          <div class="kpi-tile"><div class="kpi-label">Risk of Ruin</div><div class="kpi-value ${U.riskOfRuin>.1?`text-crimson`:`text-cyan`}">${o(U.riskOfRuin)}</div><div class="kpi-sub">1,000 trials</div></div>
        </div>
      </section>

      <section class="card stack">
        <h3 class="section-title">Pick History (${n.bankroll.picks.length})</h3>
        ${n.bankroll.picks.length===0?`<div class="empty-state" style="padding:20px;">No picks logged yet. Log a slip from Lines &amp; Slip or use the form above.</div>`:`
          <div class="stack">
            ${n.bankroll.picks.map(e=>{let n=e.result===`win`?`badge-emerald`:e.result===`loss`?`badge-crimson`:e.result===`push`?`badge-cyan`:`badge-gold`;return`
                <div class="card-inner stack" style="gap:8px;">
                  <div class="row-between" style="flex-wrap:wrap;gap:6px;">
                    <div>
                      <strong>${k(e.label)}</strong>
                      ${(()=>{let n=function(e,t){let n=String(t||``).toLowerCase();if(!n||!e)return null;for(let t of e.players||[])if(t?.name&&t.name.length>=4&&n.includes(t.name.toLowerCase()))return t.name;for(let t of e.playerLogsByNormName?.values()||[])if(t?.name&&t.name.length>=4&&n.includes(t.name.toLowerCase()))return t.name;return null}(t.data,e.label);return n?` <span class="dim">·</span> ${M(n,`player-link-sm`)}`:``})()}
                      <div class="dim" style="font-size:11.5px;">${k(e.date)} · ${k(e.book)} · ${a(e.odds)} · Stake ${j(e.stake)}</div>
                    </div>
                    <span class="badge ${n}">${k(e.result.toUpperCase())}</span>
                  </div>
                  <div class="row-wrap">
                    <button class="btn btn-xs ${e.result===`win`?`btn-emerald`:`btn-ghost`}" data-grade="${k(e.id)}:win">Win</button>
                    <button class="btn btn-xs ${e.result===`loss`?`btn-danger`:`btn-ghost`}" data-grade="${k(e.id)}:loss">Loss</button>
                    <button class="btn btn-xs ${e.result===`push`?`btn-primary`:`btn-ghost`}" data-grade="${k(e.id)}:push">Push</button>
                    <button class="btn btn-xs btn-ghost" data-grade="${k(e.id)}:pending">Pending</button>
                    <button class="btn btn-xs btn-danger" data-del-pick="${k(e.id)}" style="margin-left:auto;">Delete</button>
                  </div>
                </div>
              `}).join(``)}
          </div>
        `}
      </section>
    </div>
  `,al(e,t),e.querySelector(`#br-config-form`)?.addEventListener(`submit`,n=>{n.preventDefault();let r=new FormData(n.target);rt({starting:r.get(`starting`),unitSize:r.get(`unitSize`)}),U=null,A(`Bankroll settings saved`),sl(e,t)}),e.querySelector(`#br-log-form`)?.addEventListener(`submit`,n=>{n.preventDefault();let r=new FormData(n.target);it({label:r.get(`label`),odds:r.get(`odds`),stake:r.get(`stake`),book:r.get(`book`),source:`Manual`}),A(`Pick logged to bankroll`),sl(e,t)}),e.querySelector(`#br-wr-slider`)?.addEventListener(`input`,t=>{H.winRate=Number(t.target.value),e.querySelector(`#br-wr-lbl`).textContent=`${H.winRate}%`}),e.querySelector(`#br-odds-slider`)?.addEventListener(`input`,t=>{let n=Number(t.target.value);n>-100&&n<100&&(n=n>=0?100:-100),H.avgOdds=n,e.querySelector(`#br-odds-lbl`).textContent=a(n)}),e.querySelector(`#br-bets-slider`)?.addEventListener(`input`,t=>{H.numBets=Number(t.target.value),e.querySelector(`#br-bets-lbl`).textContent=`${H.numBets}`}),e.querySelector(`#btn-run-brsim`)?.addEventListener(`click`,()=>{ii(),U=h({startingBankroll:r.balance,unitSize:r.unitSize,winRate:H.winRate/100,avgOdds:H.avgOdds,numBets:H.numBets,trials:1e3}),A(`1,000-trial bankroll simulation complete`),sl(e,t)}),e.querySelectorAll(`[data-grade]`).forEach(n=>{n.addEventListener(`click`,()=>{let[r,i]=n.dataset.grade.split(`:`);at(r,i),U=null,sl(e,t)})}),e.querySelectorAll(`[data-del-pick]`).forEach(n=>{n.addEventListener(`click`,()=>{ot(n.dataset.delPick),U=null,A(`Pick deleted`),sl(e,t)})})}function cl(e,t){let n=w(),r=[`All`,`Game`,`Player`,`Strategy`,`General`],i=ic.trim().toLowerCase(),a=n.notes.filter(e=>!(rc!==`All`&&e.tag!==rc||i&&!e.title.toLowerCase().includes(i)&&!e.body.toLowerCase().includes(i)));e.innerHTML=`
    <div class="stack-lg">
      ${il(`📝 Private Notes`,`Stored strictly on-device`)}

      <div class="row-between" style="gap:8px;">
        <input id="notes-search" class="input" type="search" placeholder="Search notes..." value="${k(ic)}" />
        <button class="btn btn-primary" id="btn-new-note" style="flex-shrink:0;">+ New Note</button>
      </div>

      <div class="pill-row">
        ${r.map(e=>`<button class="pill-btn ${rc===e?`active`:``}" data-note-tag="${e}">${e}</button>`).join(``)}
      </div>

      ${a.length===0?`<div class="empty-state">
              <div class="empty-ico">📝</div>
              <div style="font-weight:800;">${n.notes.length===0?`No private notes yet.`:`No notes match your filter.`}</div>
              <div class="muted" style="font-size:13px;margin-top:4px;">Jot down matchup angles, coaching tendencies, or injury watchlists.</div>
            </div>`:`
        <div class="grid-2">
          ${a.map(e=>`
            <article class="card stack" style="gap:8px;">
              <div class="row-between">
                <strong style="font-size:15px;">${k(e.title)}</strong>
                <span class="badge badge-gold">${k(e.tag)}</span>
              </div>
              <div class="muted" style="font-size:13px;white-space:pre-wrap;">${k(e.body)}</div>
              <div class="row-between">
                <span class="dim" style="font-size:11px;">${k((e.updatedAt||e.createdAt||``).slice(0,10))}</span>
                <div class="row">
                  <button class="btn btn-ghost btn-xs" data-edit-note="${k(e.id)}">Edit</button>
                  <button class="btn btn-danger btn-xs" data-del-note="${k(e.id)}">Delete</button>
                </div>
              </div>
            </article>
          `).join(``)}
        </div>
      `}

      ${W?`
        <div class="modal-backdrop" id="note-modal-bg">
          <div class="modal-sheet stack">
            <div class="row-between">
              <h3 class="section-title">${W.id?`Edit Note`:`New Private Note`}</h3>
              <button class="btn btn-ghost btn-xs" id="btn-close-note">✕</button>
            </div>
            <form id="note-form" class="stack">
              <div class="form-row">
                <div class="field"><label>Title</label><input class="input" name="title" required value="${k(W.title||``)}" placeholder="e.g. PHI Wind Angle" /></div>
                <div class="field">
                  <label>Tag</label>
                  <select class="select" name="tag">
                    ${[`Game`,`Player`,`Strategy`,`General`].map(e=>`<option value="${e}" ${(W.tag||`General`)===e?`selected`:``}>${e}</option>`).join(``)}
                  </select>
                </div>
              </div>
              <div class="field"><label>Notes</label><textarea class="textarea" name="body" rows="5" required placeholder="Write your research notes...">${k(W.body||``)}</textarea></div>
              <button class="btn btn-primary btn-block" type="submit">Save Note</button>
            </form>
          </div>
        </div>
      `:``}
    </div>
  `,al(e,t),e.querySelector(`#notes-search`)?.addEventListener(`input`,n=>{ic=n.target.value;let r=n.target.selectionStart;cl(e,t);let i=e.querySelector(`#notes-search`);i&&(i.focus(),r!=null&&i.setSelectionRange(r,r))}),e.querySelectorAll(`[data-note-tag]`).forEach(n=>{n.addEventListener(`click`,()=>{rc=n.dataset.noteTag,cl(e,t)})}),e.querySelector(`#btn-new-note`)?.addEventListener(`click`,()=>{W={title:``,tag:`Game`,body:``},cl(e,t)}),e.querySelectorAll(`[data-edit-note]`).forEach(r=>{r.addEventListener(`click`,()=>{let i=n.notes.find(e=>e.id===r.dataset.editNote);i&&(W={...i},cl(e,t))})}),e.querySelectorAll(`[data-del-note]`).forEach(n=>{n.addEventListener(`click`,()=>{ct(n.dataset.delNote),A(`Note deleted`),cl(e,t)})}),e.querySelector(`#btn-close-note`)?.addEventListener(`click`,()=>{W=null,cl(e,t)}),e.querySelector(`#note-modal-bg`)?.addEventListener(`click`,n=>{n.target.id===`note-modal-bg`&&(W=null,cl(e,t))}),e.querySelector(`#note-form`)?.addEventListener(`submit`,n=>{n.preventDefault();let r=new FormData(n.target);st({id:W.id||void 0,title:r.get(`title`),tag:r.get(`tag`),body:r.get(`body`)}),W=null,A(`Note saved`),cl(e,t)})}function ll(e,t){let n=w().wallOfShame;e.innerHTML=`
    <div class="stack-lg">
      ${il(`🧱 Wall of Shame`,`Personal Do-Not-Bet list with optional photo upload`)}

      <div class="row-between">
        <div class="muted" style="font-size:13px;">${n.length} entr${n.length===1?`y`:`ies`} on your wall</div>
        <button class="btn btn-primary btn-sm" id="btn-add-shame">+ Add to Wall of Shame</button>
      </div>

      ${n.length===0?`<div class="empty-state">
              <div class="empty-ico">🧼</div>
              <div style="font-weight:800;font-size:16px;">Your Wall of Shame is clean.</div>
              <div class="muted" style="font-size:13px;margin-top:4px;">Add players who burned your tickets. Upload an optional photo from your device if you want to remember the pain.</div>
            </div>`:`
        <div class="grid-2">
          ${n.map(e=>`
            <article class="card stack" style="gap:8px;">
              ${e.photo?`<img src="${e.photo}" alt="${k(e.player)}" class="shame-photo" />`:``}
              <div class="row-between">
                <div>
                  ${M(e.player,`player-link-lg`)}
                  ${e.teamPos?`<span class="muted" style="font-size:12px;"> · ${k(e.teamPos)}</span>`:``}
                </div>
                <span class="badge badge-crimson">${k(e.date||``)}</span>
              </div>
              <div style="font-size:13.5px;color:var(--text-muted);">${k(e.caption)}</div>
              <div class="row" style="justify-content:flex-end;">
                <button class="btn btn-ghost btn-xs" data-edit-shame="${k(e.id)}">Edit</button>
                <button class="btn btn-danger btn-xs" data-del-shame="${k(e.id)}">Delete</button>
              </div>
            </article>
          `).join(``)}
        </div>
      `}

      ${G?`
        <div class="modal-backdrop" id="shame-modal-bg">
          <div class="modal-sheet stack">
            <div class="row-between">
              <h3 class="section-title">${G.id?`Edit Wall of Shame Entry`:`Add to Wall of Shame`}</h3>
              <button class="btn btn-ghost btn-xs" id="btn-close-shame">✕</button>
            </div>
            <form id="shame-form" class="stack">
              <div class="form-row">
                <div class="field"><label>Player Name</label><input class="input" name="player" required value="${k(G.player||``)}" placeholder="Player Name" /></div>
                <div class="field"><label>Team / Position</label><input class="input" name="teamPos" value="${k(G.teamPos||``)}" placeholder="e.g. WR · DAL" /></div>
              </div>
              <div class="field"><label>Date</label><input class="input" name="date" type="date" value="${k(G.date||new Date().toISOString().slice(0,10))}" /></div>
              <div class="field"><label>Crime / Caption</label><textarea class="textarea" name="caption" rows="3" required placeholder="Dropped wide-open TD on 4th down to kill the 4-leg parlay...">${k(G.caption||``)}</textarea></div>
              <div class="field">
                <label>Optional Photo (auto-resized to max 480px JPEG)</label>
                <input id="shame-photo-input" class="input" type="file" accept="image/*" />
                ${ac?`<div class="stack" style="margin-top:6px;">
                        <img src="${ac}" alt="Preview" class="shame-photo" style="max-height:150px;" />
                        <button type="button" class="btn btn-ghost btn-xs" id="btn-clear-photo">Remove Photo</button>
                      </div>`:``}
              </div>
              <button class="btn btn-primary btn-block" type="submit">Save to Wall of Shame</button>
            </form>
          </div>
        </div>
      `:``}
    </div>
  `,al(e,t),e.querySelector(`#btn-add-shame`)?.addEventListener(`click`,()=>{G={player:``,teamPos:``,caption:``,date:new Date().toISOString().slice(0,10)},ac=null,ll(e,t)}),e.querySelectorAll(`[data-edit-shame]`).forEach(r=>{r.addEventListener(`click`,()=>{let i=n.find(e=>e.id===r.dataset.editShame);i&&(G={...i},ac=i.photo||null,ll(e,t))})}),e.querySelectorAll(`[data-del-shame]`).forEach(n=>{n.addEventListener(`click`,()=>{(function(e){S.wallOfShame=S.wallOfShame.filter(t=>t.id!==e),C()})(n.dataset.delShame),A(`Removed from Wall of Shame`),ll(e,t)})}),e.querySelector(`#btn-close-shame`)?.addEventListener(`click`,()=>{ac=G=null,ll(e,t)}),e.querySelector(`#shame-modal-bg`)?.addEventListener(`click`,n=>{n.target.id===`shame-modal-bg`&&(ac=G=null,ll(e,t))}),e.querySelector(`#shame-photo-input`)?.addEventListener(`change`,async n=>{let r=n.target.files?.[0];if(r)try{ac=await ui(r,480,.78),A(`Photo resized and attached`),ll(e,t)}catch(e){A(e.message||`Could not process photo`)}}),e.querySelector(`#btn-clear-photo`)?.addEventListener(`click`,()=>{ac=null,ll(e,t)}),e.querySelector(`#shame-form`)?.addEventListener(`submit`,n=>{n.preventDefault();let r=new FormData(n.target);lt({id:G.id||void 0,player:r.get(`player`),teamPos:r.get(`teamPos`),date:r.get(`date`),caption:r.get(`caption`),photo:ac}),ac=G=null,A(`Saved to Wall of Shame`),ll(e,t)})}function ul(e,t){let{data:n}=t,r=n.lockerRoom?.teams||{},i=Object.keys(r).sort(),a=oc.trim().toLowerCase(),o=[];for(let e of i){if(K!==`ALL`&&e!==K)continue;let t=r[e]?.items||[];for(let n of t)(!a||(n.player||``).toLowerCase().includes(a)||(n.headline||``).toLowerCase().includes(a)||(n.team||e).toLowerCase().includes(a))&&o.push({...n,team:n.team||e})}o.sort((e,t)=>String(t.published_at||``).localeCompare(String(e.published_at||``)));let s=n.practiceLog?.days||{},c=new Map;for(let e of[`Wed`,`Thu`,`Fri`]){let t=s[e]||{};for(let[n,r]of Object.entries(t)){let[t,i]=n.split(`|`);K!==`ALL`&&i!==K||a&&!t.toLowerCase().includes(a)&&!(i||``).toLowerCase().includes(a)||(c.has(n)||c.set(n,{player:t,team:i||``,Wed:`—`,Thu:`—`,Fri:`—`}),c.get(n)[e]=r)}}let l=[...c.values()].sort((e,t)=>{let n=e=>e.Fri===`DNP`||e.Thu===`DNP`?0:e.Fri===`LP`||e.Thu===`LP`?1:2;return n(e)-n(t)||e.team.localeCompare(t.team)}),u=(n.rosterMoves?.team_changes||[]).filter(e=>(K===`ALL`||e.from===K||e.to===K)&&(!a||(e.player||``).toLowerCase().includes(a))),d=(n.rosterMoves?.espn_diff||[]).filter(e=>(K===`ALL`||e.from===K||e.to===K)&&(!a||(e.player||``).toLowerCase().includes(a)));e.innerHTML=`
    <div class="stack-lg">
      ${il(`🎙 Locker Room Chatter`,`Updated ${n.lockerRoom?.updated_ct||`Week `+n.week}`)}

      <div class="form-row">
        <select id="locker-team-sel" class="select">
          <option value="ALL" ${K===`ALL`?`selected`:``}>All 32 Teams</option>
          ${i.map(e=>`<option value="${k(e)}" ${K===e?`selected`:``}>${k(e)} — ${k(r[e]?.name||e)}</option>`).join(``)}
        </select>
        <input id="locker-search" class="input" type="search" placeholder="Search player or keyword..." value="${k(oc)}" />
      </div>

      <div class="segmented">
        <button class="seg-btn ${sc===`chatter`?`active`:``}" data-ltab="chatter">Beat Chatter (${o.length})</button>
        <button class="seg-btn ${sc===`practice`?`active`:``}" data-ltab="practice">Practice Log (${l.length})</button>
        <button class="seg-btn ${sc===`roster`?`active`:``}" data-ltab="roster">Roster Moves (${u.length+d.length})</button>
      </div>

      ${sc===`chatter`?o.length===0?`<div class="empty-state">No beat chatter matching your filter.</div>`:`<div class="grid-2">
                ${o.slice(0,50).map(e=>{let t=(e.score??0)<0?`badge-crimson`:(e.score??0)>0?`badge-emerald`:`badge-dim`;return`
                    <article class="card stack" style="gap:7px;">
                      <div class="row-between">
                        <div class="row">
                          <span class="team-pill">${k(e.team)}</span>
                          ${e.player?M(e.player):`<strong>Team Update</strong>`}
                        </div>
                        <span class="badge ${t}">${e.score==null?k(e.kind||`Beat`):`Impact ${e.score>0?`+`:``}${e.score}`}</span>
                      </div>
                      <div style="font-size:13px;">${k(e.headline||e.summary||``)}</div>
                      ${e.impact?`<div class="text-gold" style="font-size:12px;font-weight:600;">${k(e.impact)}</div>`:``}
                      <div class="row-between dim" style="font-size:11.5px;">
                        <span>${k(e.source||`Beat`)}</span>
                        <span>${k(e.published_ct||``)}</span>
                      </div>
                    </article>
                  `}).join(``)}
              </div>`:sc===`practice`?`<div class="table-wrap">
                <table class="data-table">
                  <thead><tr><th>Team</th><th>Player</th><th>Wed</th><th>Thu</th><th>Fri</th></tr></thead>
                  <tbody>
                    ${l.slice(0,120).map(e=>{let t=e=>e===`DNP`?`<span class="badge badge-crimson">DNP</span>`:e===`LP`?`<span class="badge badge-gold">LP</span>`:e===`FP`?`<span class="badge badge-emerald">FP</span>`:`<span class="dim">—</span>`;return`<tr>
                          <td><strong>${k(e.team)}</strong></td>
                          <td style="text-transform:capitalize;">${M(e.player)}</td>
                          <td>${t(e.Wed)}</td>
                          <td>${t(e.Thu)}</td>
                          <td>${t(e.Fri)}</td>
                        </tr>`}).join(``)}
                  </tbody>
                </table>
              </div>`:`<div class="stack">
                <div class="card stack">
                  <h3 class="section-title">Team Changes (${u.length})</h3>
                  ${u.length===0?`<div class="muted">No team changes matching filter.</div>`:u.map(e=>`<div class="card-inner row-between">
                              <div>${M(e.player)} <span class="dim">${k(e.position||``)}</span></div>
                              <span class="badge badge-cyan">${k(e.from||`FA`)} → ${k(e.to||`FA`)}</span>
                            </div>`).join(``)}
                </div>
                <div class="card stack">
                  <h3 class="section-title">Roster / Practice Squad Diff (${d.length})</h3>
                  <div class="grid-2">
                    ${d.slice(0,40).map(e=>`<div class="card-inner stack" style="gap:4px;">
                          <div class="row-between">
                            ${M(e.player)}
                            <span class="badge ${e.status===`active`?`badge-emerald`:`badge-dim`}">${k(e.status||``)}</span>
                          </div>
                          <div class="dim" style="font-size:12px;">${k(e.note||`${e.from||``} → ${e.to||``}`)}</div>
                        </div>`).join(``)}
                  </div>
                </div>
              </div>`}
    </div>
  `,al(e,t),e.querySelector(`#locker-team-sel`)?.addEventListener(`change`,n=>{K=n.target.value,ul(e,t)}),e.querySelector(`#locker-search`)?.addEventListener(`input`,n=>{oc=n.target.value;let r=n.target.selectionStart;ul(e,t);let i=e.querySelector(`#locker-search`);i&&(i.focus(),r!=null&&i.setSelectionRange(r,r))}),e.querySelectorAll(`[data-ltab]`).forEach(n=>{n.addEventListener(`click`,()=>{sc=n.dataset.ltab,ul(e,t)})})}function dl(e,t){let{data:n}=t,r=Array.isArray(n.referees?.refs)?n.referees.refs:[],i=Array.isArray(n.referees?.assignments)?n.referees.assignments:[],s=new Map;i.forEach(e=>{e.referee&&s.set(e.referee.toLowerCase(),e.game)});let c=Array.isArray(n.streaks?.rows)?n.streaks.rows:[],l=[...new Set(c.map(e=>e.market).filter(Boolean))],u=lc.trim().toLowerCase(),d=c.filter(e=>!(uc!==`all`&&e.market!==uc||u&&!(e.player||``).toLowerCase().includes(u)&&!(e.team||``).toLowerCase().includes(u)&&!(e.game||``).toLowerCase().includes(u)));e.innerHTML=`
    <div class="stack-lg">
      ${il(`🦓 Referees & Streaks`,`Crew penalty profiles & active player hit streaks`)}

      <div class="segmented">
        <button class="seg-btn ${cc===`refs`?`active`:``}" data-rsub="refs">Referees (${r.length})</button>
        <button class="seg-btn ${cc===`streaks`?`active`:``}" data-rsub="streaks">Streaks (${c.length})</button>
      </div>

      ${cc===`refs`?`<div class="grid-2">
              ${r.slice().sort((e,t)=>+!!s.has(t.name.toLowerCase())-!!s.has(e.name.toLowerCase())||(t.flags_pg??0)-(e.flags_pg??0)).map(e=>{let t=s.get(e.name.toLowerCase()),r=(e.types||[]).slice(0,3);return`
                  <article class="card stack" style="gap:8px;">
                    <div class="row-between">
                      <div>
                        <strong style="font-size:15px;">${k(e.name)}</strong>
                        <div class="dim" style="font-size:11.5px;">${e.games??`—`} games sampled</div>
                      </div>
                      ${t?`<span class="badge badge-gold">Wk ${k(n.week)}: ${k(t)}</span>`:`<span class="badge badge-dim">Off / Unassigned</span>`}
                    </div>
                    <div class="form-row">
                      <div class="card-inner"><div class="dim" style="font-size:11px;">Flags / Penalty Yds</div><div class="mono" style="font-weight:800;">${e.flags_pg??`—`} / ${e.penalty_yards_pg??`—`} yds</div></div>
                      <div class="card-inner"><div class="dim" style="font-size:11px;">Over % · Home ATS</div><div class="mono" style="font-weight:800;">${o(e.over)} · ${o(e.home_ats)}</div></div>
                    </div>
                    ${r.length?`<div class="row-wrap">
                            ${r.map(e=>`<span class="badge badge-dim">${k(e.type.replace(/_/g,` `))}: ${e.per_game?.toFixed(2)??`—`}/g</span>`).join(``)}
                          </div>`:``}
                  </article>
                `}).join(``)}
            </div>`:`<div class="stack">
              <div class="form-row">
                <input id="streaks-search" class="input" type="search" placeholder="Search player or team..." value="${k(lc)}" />
                <select id="streaks-mkt" class="select">
                  <option value="all" ${uc===`all`?`selected`:``}>All Markets</option>
                  ${l.map(e=>`<option value="${k(e)}" ${uc===e?`selected`:``}>${k(e.replace(/_/g,` `))}</option>`).join(``)}
                </select>
              </div>
              <div class="table-wrap">
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>Player</th>
                      <th>Market / Rung</th>
                      <th>Streak</th>
                      <th>L10</th>
                      <th>Season</th>
                      <th>True %</th>
                      <th>Breakeven</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${d.slice(0,80).map(e=>`
                      <tr>
                        <td>${M(e.player)} <span class="dim">${k(e.team)} (${k(e.game)})</span></td>
                        <td>${k(e.market_label||e.market)} <strong class="text-gold">${e.rung}+</strong></td>
                        <td><span class="badge badge-emerald">🔥 ${e.streak}</span></td>
                        <td class="mono">${e.l10}/${e.l10_n}</td>
                        <td class="mono">${e.season_hits}/${e.season_n}</td>
                        <td class="mono text-cyan" style="font-weight:800;">${o(e.true_p)}</td>
                        <td class="mono">${a(e.breakeven)}</td>
                      </tr>
                    `).join(``)}
                  </tbody>
                </table>
              </div>
            </div>`}
    </div>
  `,al(e,t),e.querySelectorAll(`[data-rsub]`).forEach(n=>{n.addEventListener(`click`,()=>{cc=n.dataset.rsub,dl(e,t)})}),e.querySelector(`#streaks-search`)?.addEventListener(`input`,n=>{lc=n.target.value;let r=n.target.selectionStart;dl(e,t);let i=e.querySelector(`#streaks-search`);i&&(i.focus(),r!=null&&i.setSelectionRange(r,r))}),e.querySelector(`#streaks-mkt`)?.addEventListener(`change`,n=>{uc=n.target.value,dl(e,t)})}function eu(e,t){let n=w(),r=si();e.innerHTML=`
    <div class="stack-lg">
      ${il(`⚙️ Settings`,`Audio, sportsbooks, API key & local data controls`)}

      <section class="card stack">
        <div class="row-between">
          <div>
            <h3 class="section-title">🔊 Sound Effects &amp; Master Mute</h3>
            <div class="section-sub">Dino DNA (Sim), War Room Shout (War Room entry), Locker Room (Locker Room entry)</div>
          </div>
          <button class="btn ${r?`btn-danger`:`btn-emerald`} btn-sm" id="btn-settings-mute">
            ${r?`🔇 Muted (Tap to Unmute)`:`🔊 Sound On (Tap to Mute)`}
          </button>
        </div>
        <div class="row-wrap">
          <button class="btn btn-sm" id="test-dino">🦖 Test Dino DNA</button>
          <button class="btn btn-sm" id="test-warroom">📣 Test War Room Shout</button>
          <button class="btn btn-sm" id="test-locker">🎙 Test Locker Room</button>
        </div>
      </section>

      <section class="card stack">
        <div class="row-between">
          <div>
            <h3 class="section-title">📚 Sportsbooks &amp; Odds API</h3>
            <div class="section-sub">${n.sportsbooks.filter(e=>e.active).length} active books · ${n.userLines.length} custom lines</div>
          </div>
          <button class="btn btn-primary btn-sm" id="btn-goto-books">Manage Sportsbooks →</button>
        </div>
        <form id="settings-apikey-form" class="row">
          <input class="input" name="apiKey" type="password" value="${k(n.oddsApiKey)}" placeholder="Your own The Odds API v4 key (saved on-device only)" />
          <button class="btn btn-sm" type="submit" style="flex-shrink:0;">Save Key</button>
        </form>
      </section>

      <section class="card stack">
        <h3 class="section-title">💾 Local Data Backup</h3>
        <div class="muted" style="font-size:12.5px;">
          Export or restore your custom bots, sportsbooks, lines, bankroll, private notes, and Wall of Shame as JSON. Everything stays strictly on your device.
        </div>
        <div class="row-wrap">
          <button class="btn btn-primary btn-sm" id="btn-export-json">⬇ Export Local Data JSON</button>
          <label class="btn btn-sm" style="cursor:pointer;">
            ⬆ Import Local Data JSON
            <input id="input-import-json" type="file" accept=".json,application/json" style="display:none;" />
          </label>
          <button class="btn btn-danger btn-sm" id="btn-clear-all">🗑 Clear All Local Data</button>
        </div>
      </section>

      <section class="card stack" style="border-color:rgba(245,183,49,0.3);">
        <h3 class="section-title text-gold">🛡 Responsible Gaming &amp; Analysis-Only Notice</h3>
        <div class="muted" style="font-size:13px;line-height:1.55;">
          <strong>Kong: NFL Bet Crusher</strong> is an independent sports analytics and modeling tool for informational and entertainment purposes only. It does <strong>not</strong> accept wagers, connect to real-money sportsbook accounts, or place bets.
          <br /><br />
          Must be <strong>21+</strong> (or legal age in your jurisdiction) and located where sports wagering is permitted. If you or someone you know has a gambling problem, help is available 24/7: call or text <strong>1-800-GAMBLER</strong> (1-800-426-2537) or visit <strong>ncpgambling.org</strong>.
        </div>
      </section>
    </div>
  `,al(e,t),e.querySelector(`#btn-settings-mute`)?.addEventListener(`click`,()=>{ci(!si()),t.updateChrome(),eu(e,t)}),e.querySelector(`#test-dino`)?.addEventListener(`click`,()=>{si()?A(`Audio is muted — unmute to hear sound`):(ii(),A(`Playing Dino DNA`))}),e.querySelector(`#test-warroom`)?.addEventListener(`click`,()=>{si()?A(`Audio is muted — unmute to hear sound`):(ai(),A(`Playing War Room Shout`))}),e.querySelector(`#test-locker`)?.addEventListener(`click`,()=>{si()?A(`Audio is muted — unmute to hear sound`):(oi(),A(`Playing Locker Room Clip`))}),e.querySelector(`#btn-goto-books`)?.addEventListener(`click`,()=>{t.navigate(`lines`,{sub:`books`})}),e.querySelector(`#settings-apikey-form`)?.addEventListener(`submit`,e=>{e.preventDefault(),se(new FormData(e.target).get(`apiKey`)),A(`Odds API key updated`)}),e.querySelector(`#btn-export-json`)?.addEventListener(`click`,()=>{let e=ut(),t=new Blob([e],{type:`application/json`}),n=URL.createObjectURL(t),r=document.createElement(`a`);r.href=n,r.download=`kong-nfl-bet-crusher-backup-${new Date().toISOString().slice(0,10)}.json`,r.click(),URL.revokeObjectURL(n),A(`Exported local data JSON`)}),e.querySelector(`#input-import-json`)?.addEventListener(`change`,n=>{let r=n.target.files?.[0];if(!r)return;let i=new FileReader;i.onload=()=>{try{dt(String(i.result||``)),A(`Backup imported successfully!`),t.updateChrome(),eu(e,t)}catch(e){A(e.message||`Invalid JSON backup file`)}},i.readAsText(r)}),e.querySelector(`#btn-clear-all`)?.addEventListener(`click`,()=>{window.confirm(`Clear all local data (custom bots, lines, bankroll, notes, Wall of Shame)?`)&&(en(),U=null,A(`All local data cleared`),t.updateChrome(),eu(e,t))})}var q=null;function J(e,t=1){return e==null||e===``||!Number.isFinite(Number(e))?`—`:Number(e).toFixed(t)}function tu(e){return e==null||!Number.isFinite(Number(e))?`—`:`${Math.round(Number(e)*100)}%`}function nu(e,t,n){let{data:r}=t,i=er(r,n?.name,n?.team),c=i.slate,l=i.pos||``,u=l===`QB`,d=(i.name||`?`).split(/\s+/).map(e=>e[0]).join(``).slice(0,2).toUpperCase(),f=u?`pass_yds`:l===`RB`?`rush_yds`:`rec_yds`,p=function(e,t,n){let r=O(t),i=[],a=e.lastmeeting?.games?Object.values(e.lastmeeting.games):[];for(let e of a){let t=e?.meeting;if(t?.players){for(let[e,a]of Object.entries(t.players))if(!(n&&e!==n)){for(let[n,o]of Object.entries(a||{}))if(Array.isArray(o))for(let a of o){let o=typeof a==`string`?a:a?.name;o&&O(o)===r&&i.push({group:n,row:typeof a==`string`?{}:a,team:e,meeting:t})}}}}return i}(r,i.name,i.team),m=i.practice&&(i.practice.Wed!==`—`||i.practice.Thu!==`—`||i.practice.Fri!==`—`);if(e.innerHTML=`
    <div class="stack-lg player-page">
      <section class="hero-card stack" style="gap:12px;">
        <div class="row-between" style="flex-wrap:wrap;gap:10px;align-items:flex-start;">
          <div class="row" style="gap:12px;align-items:center;">
            <div class="player-avatar">
              ${i.headshot?`<img src="${k(i.headshot)}" alt="${k(i.name)}" class="player-headshot-img" onerror="this.remove()" />`:``}
              <span>${k(d)}</span>
            </div>
            <div style="min-width:0;">
              <div class="player-name" data-no-link>${k(i.name)}</div>
              <div class="row-wrap" style="margin-top:4px;">
                ${i.team?`<span class="team-pill">${k(i.team)}</span>`:``}
                ${l?`<span class="badge badge-gold">${k(l)}</span>`:``}
                ${i.opp?`<span class="badge badge-dim">vs ${k(i.opp)}</span>`:``}
                ${c?.injury_status&&String(c.injury_status).toLowerCase()!==`active`?`<span class="badge badge-crimson">🩹 ${k(String(c.injury_status).toUpperCase())}</span>`:``}
              </div>
            </div>
          </div>

          ${i.gameId?`<button type="button" class="btn btn-primary btn-sm" data-player-game="${k(i.gameId)}">
                  ${k(i.gameId.replace(`@`,` @ `))} →
                </button>`:``}
        </div>

        ${c?.injury_note?`<div class="card-inner" style="font-size:12.5px;color:#FCA5A5;">🩹 ${k(c.injury_note)}</div>`:``}

        ${m?`<div class="row-wrap">
                <span class="dim" style="font-size:11.5px;font-weight:700;">Practice Log:</span>
                <span class="badge badge-dim">Wed: ${k(i.practice.Wed)}</span>
                <span class="badge badge-dim">Thu: ${k(i.practice.Thu)}</span>
                <span class="badge badge-dim">Fri: ${k(i.practice.Fri)}</span>
              </div>`:``}

        ${c?`<div class="stat-grid">
                <div class="stat-box"><span>Snap % (Szn / L3)</span><strong class="mono">${tu(c.snap_pct_szn)} / ${tu(c.snap_pct_l3)}</strong></div>
                ${c.proj_targets?`<div class="stat-box"><span>Proj Targets</span><strong class="mono text-cyan">${J(c.proj_targets)}</strong></div>`:``}
                ${c.proj_carries?`<div class="stat-box"><span>Proj Carries</span><strong class="mono text-cyan">${J(c.proj_carries)}</strong></div>`:``}
                ${c.rz_car_share?`<div class="stat-box"><span>RZ Carry Share</span><strong class="mono">${tu(c.rz_car_share)}</strong></div>`:``}
                ${c.gl_car_share?`<div class="stat-box"><span>GL Carry Share</span><strong class="mono">${tu(c.gl_car_share)}</strong></div>`:``}
                ${u&&c.time_to_throw!=null?`<div class="stat-box"><span>NGS TTT (Szn/L3)</span><strong class="mono">${J(c.time_to_throw,2)}s / ${J(c.time_to_throw_l3,2)}s</strong></div>`:``}
                ${u&&c.ngs_cpoe!=null?`<div class="stat-box"><span>NGS CPOE</span><strong class="mono">${c.ngs_cpoe>=0?`+`:``}${J(c.ngs_cpoe)}</strong></div>`:``}
                ${u&&c.ngs_air_yards!=null?`<div class="stat-box"><span>NGS Air Yards</span><strong class="mono">${J(c.ngs_air_yards)}</strong></div>`:``}
                ${u&&c.ngs_aggr!=null?`<div class="stat-box"><span>NGS Aggr %</span><strong class="mono">${tu(c.ngs_aggr)}</strong></div>`:``}
              </div>`:``}

        ${c?.dvp?.note?`<div class="card-inner" style="font-size:12.5px;">
                <span class="text-gold" style="font-weight:800;">🛡 DvP Matchup:</span> ${k(c.dvp.note)}
              </div>`:``}

        ${c?.splits?.env?.sunday||c?.splits?.vs_opp?.line?`<div class="row-wrap" style="font-size:12px;">
                ${c.splits.vs_opp?.line?`<span class="badge badge-dim">⚔️ ${k(c.splits.vs_opp.line)}</span>`:``}
                ${c.splits.env?.sunday?`<span class="badge badge-cyan">🌤 ${k(c.splits.env.sunday)}</span>`:``}
              </div>`:``}

        <div class="row-wrap player-actions" style="padding-top:2px;">
          <button type="button" class="btn btn-primary btn-sm" id="btn-player-addline">+ Add Line</button>
          <button type="button" class="btn btn-sm" id="btn-player-addnote">+ Add Note</button>
          <button type="button" class="btn btn-danger btn-sm" id="btn-player-addshame">🧱 Add to Wall of Shame</button>
        </div>
      </section>

      ${i.marketEvals.length>0?`
        <section class="card stack">
          <div class="section-head">
            <div>
              <h3 class="section-title">📊 Model Projections &amp; Lines</h3>
              <div class="section-sub">Floor (p10) · Median (p50) · Ceiling (p90) · Best active sportsbook EV%</div>
            </div>
          </div>

          <div class="grid-2">
            ${i.marketEvals.map((e,t)=>{let n=e.statObj,r=e.best.ev,i=r==null?`dim`:r>=0?`text-emerald`:`text-crimson`,c=n?.p10,l=n?.p25,u=n?.p50??e.median,d=n?.p75,f=n?.p90,p=c!=null&&f!=null&&f>0&&e.market!==`anytime_td`,m=p?Math.max(1,f*1.15):1,h=p?Math.min(94,(l??c)/m*100):0,g=p?Math.max(5,((d??f)-(l??c))/m*100):0,_=p?Math.min(98,(u??0)/m*100):0;return`
                <article class="card-inner stack" style="gap:8px;">
                  <div class="row-between">
                    <div>
                      <strong style="font-size:15px;">${k(y[e.market]||e.market)}</strong>
                      ${e.mean==null?``:`<div class="dim" style="font-size:11.5px;">Mean <strong style="color:var(--text);">${e.market===`anytime_td`?o(e.mean):J(e.mean)}</strong></div>`}
                    </div>
                    <span class="badge ${sn(e.best.source)}">${k(on(e.best.source))}</span>
                  </div>

                  ${p?`<div>
                          <div class="q-bar-track">
                            <div class="q-bar-iqr" style="left:${h}%;width:${g}%;"></div>
                            <div class="q-bar-med" style="left:${_}%;"></div>
                          </div>
                          <div class="row-between dim mono" style="font-size:11px;margin-top:4px;">
                            <span>Floor p10: ${J(c,0)}</span>
                            <span style="color:var(--text);">Med p50: ${J(u,0)}</span>
                            <span>Ceil p90: ${J(f,0)}</span>
                          </div>
                        </div>`:``}

                  <div class="row-between" style="padding-top:4px;border-top:1px solid var(--border);">
                    <div>
                      <div style="font-weight:800;color:var(--gold);font-size:14px;">
                        ${e.best.side===`under`?`Under`:`Over`} ${e.best.line}
                        <span class="mono" style="color:var(--text);">${e.best.odds==null?`Model`:a(e.best.odds)}</span>
                      </div>
                      <div class="dim" style="font-size:11.5px;">${e.hasBookLine?k(e.best.book):`Add line above for exact EV%`}</div>
                    </div>
                    <div style="text-align:right;">
                      <div class="mono ${i}" style="font-weight:900;font-size:14px;">
                        ${r==null?e.best.trueProb==null?`—`:`${o(e.best.trueProb)} Hit`:`${s(r)} EV`}
                      </div>
                      <button type="button" class="btn btn-primary btn-xs" data-ps-slip="${t}" style="margin-top:4px;">+ Slip</button>
                    </div>
                  </div>
                </article>
              `}).join(``)}
          </div>
        </section>
      `:``}

      <section class="card stack">
        <div class="section-head">
          <div>
            <h3 class="section-title">📅 ${k(r.season)} Game Logs</h3>
            <div class="section-sub">${i.logs.length} game${i.logs.length===1?``:`s`} recorded · Season &amp; Last-3 averages</div>
          </div>
        </div>

        ${function(e,t){if(!t)return``;let n=t.season,r=t.l3;return e===`QB`?`
      <div class="grid-2">
        <div class="card-inner stack" style="gap:6px;">
          <div class="kpi-label">Season Averages (${n.games}g)</div>
          <div class="stat-grid">
            <div class="stat-box"><span>Pass Yds/g</span><strong class="text-gold mono">${J(n.pyPg)}</strong></div>
            <div class="stat-box"><span>Cmp %</span><strong class="mono">${o(n.cmpPct,1)}</strong></div>
            <div class="stat-box"><span>TD / INT</span><strong class="mono">${n.ptdTotal} / ${n.intTotal}</strong></div>
            <div class="stat-box"><span>Rush Yds/g</span><strong class="mono">${J(n.ryPg)}</strong></div>
            <div class="stat-box"><span>PPR / g</span><strong class="text-cyan mono">${J(n.pprPg)}</strong></div>
          </div>
        </div>
        <div class="card-inner stack" style="gap:6px;">
          <div class="kpi-label">Last 3 Games (${r.games}g)</div>
          <div class="stat-grid">
            <div class="stat-box"><span>Pass Yds/g</span><strong class="text-emerald mono">${J(r.pyPg)}</strong></div>
            <div class="stat-box"><span>Cmp %</span><strong class="mono">${o(r.cmpPct,1)}</strong></div>
            <div class="stat-box"><span>TD / INT</span><strong class="mono">${r.ptdTotal} / ${r.intTotal}</strong></div>
            <div class="stat-box"><span>Rush Yds/g</span><strong class="mono">${J(r.ryPg)}</strong></div>
            <div class="stat-box"><span>PPR / g</span><strong class="text-cyan mono">${J(r.pprPg)}</strong></div>
          </div>
        </div>
      </div>
    `:`
    <div class="grid-2">
      <div class="card-inner stack" style="gap:6px;">
        <div class="kpi-label">Season Averages (${n.games}g)</div>
        <div class="stat-grid">
          ${e===`RB`?`<div class="stat-box"><span>Car / g</span><strong class="mono">${J(n.carPg)}</strong></div><div class="stat-box"><span>Rush Yds/g</span><strong class="text-gold mono">${J(n.ryPg)}</strong></div>`:``}
          <div class="stat-box"><span>Rec / Tgt</span><strong class="mono">${J(n.recPg)} / ${J(n.tgtPg)}</strong></div>
          <div class="stat-box"><span>Rec Yds/g</span><strong class="text-gold mono">${J(n.recyPg)}</strong></div>
          <div class="stat-box"><span>Total TDs</span><strong class="mono">${n.skillTd}</strong></div>
          <div class="stat-box"><span>PPR / g</span><strong class="text-cyan mono">${J(n.pprPg)}</strong></div>
        </div>
      </div>
      <div class="card-inner stack" style="gap:6px;">
        <div class="kpi-label">Last 3 Games (${r.games}g)</div>
        <div class="stat-grid">
          ${e===`RB`?`<div class="stat-box"><span>Car / g</span><strong class="mono">${J(r.carPg)}</strong></div><div class="stat-box"><span>Rush Yds/g</span><strong class="text-emerald mono">${J(r.ryPg)}</strong></div>`:``}
          <div class="stat-box"><span>Rec / Tgt</span><strong class="mono">${J(r.recPg)} / ${J(r.tgtPg)}</strong></div>
          <div class="stat-box"><span>Rec Yds/g</span><strong class="text-emerald mono">${J(r.recyPg)}</strong></div>
          <div class="stat-box"><span>Total TDs</span><strong class="mono">${r.skillTd}</strong></div>
          <div class="stat-box"><span>PPR / g</span><strong class="text-cyan mono">${J(r.pprPg)}</strong></div>
        </div>
      </div>
    </div>
  `}(l,i.logSummary)}

        ${i.logs.length===0?`<div class="empty-state" style="padding:20px;">No ${k(r.season)} regular-season game logs on file for ${k(i.name)}.</div>`:u?`
            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Wk</th>
                    <th>Opp</th>
                    <th>Cmp/Att</th>
                    <th>Pass Yds</th>
                    <th>TD/INT</th>
                    <th>Car</th>
                    <th>Rush Yds</th>
                    <th>PPR</th>
                  </tr>
                </thead>
                <tbody>
                  ${i.logs.map(e=>`
                    <tr>
                      <td class="mono"><strong>W${e.w}</strong></td>
                      <td><strong>${k(e.opp)}</strong></td>
                      <td class="mono">${e.cmp}/${e.att}</td>
                      <td class="mono text-gold" style="font-weight:800;">${e.py}</td>
                      <td class="mono">${e.ptd}/${e.int}</td>
                      <td class="mono">${e.car}</td>
                      <td class="mono">${e.ry}</td>
                      <td class="mono text-cyan" style="font-weight:700;">${J(e.ppr)}</td>
                    </tr>
                  `).join(``)}
                </tbody>
              </table>
            </div>
          `:`
            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Wk</th>
                    <th>Opp</th>
                    <th>Car</th>
                    <th>Rush Yds</th>
                    <th>Rec/Tgt</th>
                    <th>Rec Yds</th>
                    <th>TD</th>
                    <th>PPR</th>
                  </tr>
                </thead>
                <tbody>
                  ${i.logs.map(e=>`
                    <tr>
                      <td class="mono"><strong>W${e.w}</strong></td>
                      <td><strong>${k(e.opp)}</strong></td>
                      <td class="mono">${e.car}</td>
                      <td class="mono ${l===`RB`?`text-gold`:``}" style="${l===`RB`?`font-weight:800;`:``}">${e.ry}</td>
                      <td class="mono">${e.rec}/${e.tgt}</td>
                      <td class="mono ${l===`RB`?``:`text-gold`}" style="${l===`RB`?``:`font-weight:800;`}">${e.recy}</td>
                      <td class="mono">${e.rtd+e.rectd}</td>
                      <td class="mono text-cyan" style="font-weight:700;">${J(e.ppr)}</td>
                    </tr>
                  `).join(``)}
                </tbody>
              </table>
            </div>
          `}
      </section>

      ${i.streaks.length>0?`
        <section class="card stack">
          <h3 class="section-title">🔥 Active Streaks (${i.streaks.length})</h3>
          <div class="grid-2">
            ${i.streaks.map(e=>`
              <div class="card-inner stack" style="gap:6px;">
                <div class="row-between">
                  <strong>${k(e.market_label||e.market)} <span class="text-gold">${k(e.rung)}+</span></strong>
                  <span class="badge badge-emerald">🔥 ${k(e.streak)} straight</span>
                </div>
                <div class="muted mono" style="font-size:12px;">
                  L10: ${k(e.l10)}/${k(e.l10_n)} · Szn: ${k(e.season_hits)}/${k(e.season_n)} · True ${o(e.true_p)} · BE ${a(e.breakeven)}
                </div>
                ${Array.isArray(e.spark)&&e.spark.length?`<div class="dim mono" style="font-size:11px;">Recent: ${e.spark.slice(-8).join(` · `)}</div>`:``}
              </div>
            `).join(``)}
          </div>
        </section>
      `:``}

      ${i.lockerItems.length>0?`
        <section class="card stack">
          <h3 class="section-title">🎙 Locker Room Notes (${i.lockerItems.length})</h3>
          <div class="stack">
            ${i.lockerItems.slice(0,8).map(e=>{let t=(e.score??0)<0?`badge-crimson`:(e.score??0)>0?`badge-emerald`:`badge-dim`;return`
                <article class="card-inner stack" style="gap:6px;">
                  <div class="row-between">
                    <span class="team-pill">${k(e.team)}</span>
                    <span class="badge ${t}">${e.score==null?k(e.kind||`Beat`):`Impact ${e.score>0?`+`:``}${e.score}`}</span>
                  </div>
                  <div style="font-size:13px;">${k(e.headline||e.summary||``)}</div>
                  ${e.impact?`<div class="text-gold" style="font-size:12px;font-weight:600;">${k(e.impact)}</div>`:``}
                  <div class="row-between dim" style="font-size:11.5px;">
                    <span>${k(e.source||`Beat`)}</span>
                    <span>${k(e.published_ct||``)}</span>
                  </div>
                </article>
              `}).join(``)}
          </div>
        </section>
      `:``}

      ${p.length>0?`
        <section class="card stack">
          <h3 class="section-title">📜 Last Meeting Box Score</h3>
          ${p.map(e=>`
            <div class="card-inner">
              <div class="kpi-label">${k(e.meeting.round||`Previous Meeting`)} · ${k(e.meeting.away)} ${k(e.meeting.away_score??``)} @ ${k(e.meeting.home)} ${k(e.meeting.home_score??``)}</div>
              <div style="font-size:13px;margin-top:3px;"><strong>${k(e.group)}</strong>: ${k(function(e,t){return e===`passing`?`${t.c_att??`—`} cmp/att · ${t.yds??`—`} yds · ${t.td??0} TD · ${t.int??0} INT`:e===`rushing`?`${t.car??`—`} car · ${t.yds??`—`} yds · ${t.td??0} TD`:e===`receiving`?`${t.rec??t.receptions??`—`} rec · ${t.tgt??`—`} tgt · ${t.yds??`—`} yds · ${t.td??0} TD`:`Played`}(e.group,e.row))}</div>
            </div>
          `).join(``)}
        </section>
      `:``}

      ${function(e,t){if(!q)return``;let n=w();return q===`line`?`
      <div class="modal-backdrop" id="player-modal-bg">
        <div class="modal-sheet stack">
          <div class="row-between">
            <h3 class="section-title">+ Add Book Line · ${k(e.name)}</h3>
            <button class="btn btn-ghost btn-xs" id="btn-close-pmodal">✕</button>
          </div>
          <form id="player-addline-form" class="stack">
            <div class="form-row">
              <div class="field">
                <label>Market</label>
                <select class="select" name="market">
                  ${v.map(e=>`<option value="${e.id}" ${e.id===t?`selected`:``}>${k(e.label)}</option>`).join(``)}
                </select>
              </div>
              <div class="field">
                <label>Sportsbook</label>
                <select class="select" name="book">
                  ${n.sportsbooks.map(e=>`<option value="${k(e.name)}">${k(e.name)}</option>`).join(``)}
                </select>
              </div>
            </div>
            <div class="form-row-3">
              <div class="field"><label>Line</label><input class="input" name="line" type="number" step="0.5" required placeholder="62.5" /></div>
              <div class="field"><label>Over Odds</label><input class="input" name="overOdds" type="number" required value="-110" /></div>
              <div class="field"><label>Under Odds</label><input class="input" name="underOdds" type="number" value="-110" /></div>
            </div>
            <button class="btn btn-primary btn-block" type="submit">Save Line &amp; Recalculate EV%</button>
          </form>
        </div>
      </div>
    `:q===`note`?`
      <div class="modal-backdrop" id="player-modal-bg">
        <div class="modal-sheet stack">
          <div class="row-between">
            <h3 class="section-title">+ Add Private Note · ${k(e.name)}</h3>
            <button class="btn btn-ghost btn-xs" id="btn-close-pmodal">✕</button>
          </div>
          <form id="player-addnote-form" class="stack">
            <div class="form-row">
              <div class="field"><label>Title</label><input class="input" name="title" required value="${k(e.name)}${e.gameId?` (${k(e.gameId)})`:``}" /></div>
              <div class="field">
                <label>Tag</label>
                <select class="select" name="tag">
                  ${[`Player`,`Game`,`Strategy`,`General`].map(e=>`<option value="${e}" ${e===`Player`?`selected`:``}>${e}</option>`).join(``)}
                </select>
              </div>
            </div>
            <div class="field"><label>Note</label><textarea class="textarea" name="body" rows="4" required placeholder="Usage angle, injury watch, matchup note..."></textarea></div>
            <button class="btn btn-primary btn-block" type="submit">Save Private Note</button>
          </form>
        </div>
      </div>
    `:q===`shame`?`
      <div class="modal-backdrop" id="player-modal-bg">
        <div class="modal-sheet stack">
          <div class="row-between">
            <h3 class="section-title">🧱 Add to Wall of Shame</h3>
            <button class="btn btn-ghost btn-xs" id="btn-close-pmodal">✕</button>
          </div>
          <form id="player-addshame-form" class="stack">
            <div class="form-row">
              <div class="field"><label>Player</label><input class="input" name="player" required value="${k(e.name)}" /></div>
              <div class="field"><label>Team / Pos</label><input class="input" name="teamPos" value="${k([e.pos,e.team].filter(Boolean).join(` · `))}" /></div>
            </div>
            <div class="field"><label>Crime / Why Do-Not-Bet</label><textarea class="textarea" name="caption" rows="3" required placeholder="Burned the slip by 2 yards..."></textarea></div>
            <button class="btn btn-danger btn-block" type="submit">Add to Wall of Shame</button>
          </form>
        </div>
      </div>
    `:``}(i,f)}
    </div>
  `,e.querySelector(`[data-player-game]`)?.addEventListener(`click`,e=>{t.navigate(`matchups`,{gameId:e.currentTarget.dataset.playerGame,gameSubTab:`stats`})}),e.querySelectorAll(`[data-ps-slip]`).forEach(e=>{e.addEventListener(`click`,()=>{let n=i.marketEvals[Number(e.dataset.psSlip)];n&&(A(ce({player:i.name,team:i.team,game:i.gameId,market:n.market,side:n.best.side,line:n.best.line,odds:n.best.odds??-110,book:n.best.book,source:n.best.source,trueProb:n.best.trueProb??.52,impliedProb:n.best.impliedProb,ev:n.best.ev})?`Added ${i.name} to Slip`:`Already in your Slip`),t.updateChrome())})}),e.querySelector(`#btn-player-addline`)?.addEventListener(`click`,()=>{q=`line`,nu(e,t,n)}),e.querySelector(`#btn-player-addnote`)?.addEventListener(`click`,()=>{q=`note`,nu(e,t,n)}),e.querySelector(`#btn-player-addshame`)?.addEventListener(`click`,()=>{q=`shame`,nu(e,t,n)}),q){let r=()=>{q=null,nu(e,t,n)};e.querySelector(`#btn-close-pmodal`)?.addEventListener(`click`,r),e.querySelector(`#player-modal-bg`)?.addEventListener(`click`,e=>{e.target.id===`player-modal-bg`&&r()}),e.querySelector(`#player-addline-form`)?.addEventListener(`submit`,r=>{r.preventDefault();let a=new FormData(r.target);D({player:i.name,market:a.get(`market`),book:a.get(`book`),line:a.get(`line`),overOdds:a.get(`overOdds`),underOdds:a.get(`underOdds`),source:`Manual`}),q=null,A(`Saved line for ${i.name} — EV% updated`),nu(e,t,n)}),e.querySelector(`#player-addnote-form`)?.addEventListener(`submit`,r=>{r.preventDefault();let a=new FormData(r.target);st({title:a.get(`title`),tag:a.get(`tag`),body:a.get(`body`)}),q=null,A(`Saved Private Note for ${i.name}`),nu(e,t,n)}),e.querySelector(`#player-addshame-form`)?.addEventListener(`submit`,r=>{r.preventDefault();let a=new FormData(r.target);lt({player:a.get(`player`),teamPos:a.get(`teamPos`),caption:a.get(`caption`)}),q=null,A(`Added ${i.name} to Wall of Shame`),nu(e,t,n)})}}var ru=[`🦍`,`🧮`,`🎯`,`🦖`,`⚡`,`🧠`,`🔥`,`🦈`,`🦅`,`💎`,`🤖`,`🏈`],Y=null,iu=!1;function au(e,t){let{data:n,navigate:r}=t,i=w(),{byBot:c,consensus:l}=ls(n,i.bots);e.innerHTML=`
    <div class="stack-lg">
      <section class="hero-card stack" style="gap:10px;">
        <div class="row-between" style="flex-wrap:wrap;gap:8px;">
          ${iu?`<form id="wr-name-form" class="row" style="flex:1;min-width:220px;">
                  <input class="input" name="wrName" value="${k(i.warRoomName)}" maxlength="36" required />
                  <button class="btn btn-primary btn-sm" type="submit">Save</button>
                  <button class="btn btn-ghost btn-sm" type="button" id="wr-name-cancel">Cancel</button>
                </form>`:`<div class="row">
                  <h2 style="margin:0;font-size:20px;font-weight:900;">🏟 ${k(i.warRoomName)}</h2>
                  <button class="btn btn-ghost btn-xs" id="wr-name-edit">✏️ Rename</button>
                </div>`}
          <button class="btn btn-primary" id="btn-build-bot">+ Build Bot</button>
        </div>
        <div class="muted" style="font-size:13px;">
          Build custom analytics bots with your own Edge, Matchup/Trenches, Form/Streaks, and Volume weights. Every bot scores the live Week ${k(n.week)} slate and flags Consensus picks.
        </div>
      </section>

      <section class="card stack">
        <div class="row-between" style="flex-wrap:wrap;gap:8px;">
          <div>
            <h3 class="section-title">🔥 War Room Consensus (${l.length})</h3>
            <div class="section-sub">Props where 2 or more of your bots independently agree</div>
          </div>
          ${l.length>0?`<button class="btn btn-emerald btn-sm" id="btn-load-consensus">⚡ Load Consensus Parlay into Slip</button>`:``}
        </div>

        ${l.length===0?`<div class="empty-state" style="padding:20px;">
                <div>No 2+ bot consensus picks with current filters. Lower a bot's Min Edge % or add another bot to build consensus.</div>
              </div>`:`
          <div class="grid-2">
            ${l.slice(0,8).map((e,t)=>`
              <div class="card-inner stack" style="gap:7px;">
                <div class="row-between">
                  <div>
                    ${M(e.player)}
                    <span class="muted" style="font-size:12px;">${k(e.pos)} · ${k(e.team)} vs ${k(e.opp)}</span>
                  </div>
                  <span class="badge badge-emerald">${e.botCount} Bots · ${e.avgScore}</span>
                </div>
                <div class="row-between">
                  <div style="font-weight:800;color:var(--gold);">
                    ${e.side===`under`?`UNDER`:`OVER`} ${e.line} ${k(e.marketLabel)}
                    <span class="mono" style="color:var(--text);">${e.odds==null?`Model`:a(e.odds)}</span>
                  </div>
                  <span class="badge ${sn(e.source)}">${k(on(e.source))}</span>
                </div>
                <div class="row-wrap">
                  ${e.bots.map(e=>`<span class="badge badge-gold">${k(e.avatar)} ${k(e.name)} (${e.score})</span>`).join(``)}
                </div>
                <div class="dim" style="font-size:12px;">${k(e.rationale)}</div>
                <div class="row-between">
                  <span class="mono ${e.ev!=null&&e.ev>=0?`text-emerald`:`muted`}" style="font-size:12px;font-weight:700;">
                    ${e.ev==null?``:`${s(e.ev)} EV · `}True ${o(e.trueProb)}
                  </span>
                  <button class="btn btn-primary btn-xs" data-cons-slip="${t}">+ Slip</button>
                </div>
              </div>
            `).join(``)}
          </div>
        `}
      </section>

      <section class="stack">
        <div class="section-head">
          <h3 class="section-title">Your Custom Bots (${i.bots.length})</h3>
          <span class="dim" style="font-size:12px;">Edit weights or delete anytime</span>
        </div>

        ${c.length===0?`<div class="empty-state">
                <div class="empty-ico">🤖</div>
                <div>No bots in your War Room yet. Tap <strong>+ Build Bot</strong> to create your first model.</div>
              </div>`:`
          <div class="stack-lg">
            ${c.map(({bot:e,picks:t},n)=>`
              <div class="card stack">
                <div class="row-between" style="flex-wrap:wrap;gap:8px;">
                  <div class="row">
                    <div style="width:42px;height:42px;border-radius:12px;background:var(--bg-card);display:flex;align-items:center;justify-content:center;font-size:22px;border:1px solid var(--border);">
                      ${k(e.avatar||`🤖`)}
                    </div>
                    <div>
                      <div style="font-weight:800;font-size:16px;">${k(e.name)}</div>
                      <div class="muted" style="font-size:12px;">${k(e.tagline||``)}</div>
                    </div>
                  </div>
                  <div class="row">
                    <button class="btn btn-ghost btn-xs" data-edit-bot="${k(e.id)}">Edit</button>
                    <button class="btn btn-danger btn-xs" data-del-bot="${k(e.id)}">Delete</button>
                  </div>
                </div>

                <div class="row-wrap">
                  <span class="badge badge-gold">Side: ${k(e.sidePref.toUpperCase())}</span>
                  <span class="badge">Min Edge: ${e.minEdge}%</span>
                  <span class="badge badge-dim">Edge ${e.weights?.edge??50}</span>
                  <span class="badge badge-dim">Matchup ${e.weights?.matchup??50}</span>
                  <span class="badge badge-dim">Form ${e.weights?.form??50}</span>
                  <span class="badge badge-dim">Volume ${e.weights?.volume??50}</span>
                </div>

                ${t.length===0?`<div class="card-inner muted" style="font-size:13px;">No props met this bot's ${e.minEdge}% Min Edge filter across active books. Lower Min Edge or import more book lines.</div>`:`
                  <div class="grid-2">
                    ${t.map((e,t)=>`
                      <div class="card-inner stack" style="gap:6px;">
                        <div class="row-between">
                          <div>
                            ${M(e.player)}
                            <span class="dim" style="font-size:11.5px;">${k(e.pos)} · ${k(e.team)}</span>
                          </div>
                          <span class="badge badge-gold">Score ${e.score}</span>
                        </div>
                        <div class="row-between">
                          <span style="font-weight:800;font-size:13.5px;color:var(--emerald);">
                            ${e.side===`under`?`U`:`O`} ${e.line} ${k(e.marketLabel)}
                            ${e.odds==null?``:`<span class="mono" style="color:var(--text);">${a(e.odds)} (${k(e.book)})</span>`}
                          </span>
                          <span class="badge ${sn(e.source)}">${k(on(e.source))}</span>
                        </div>
                        <div class="muted" style="font-size:12px;">${k(e.rationale)}</div>
                        <div class="row-between">
                          <span class="dim mono" style="font-size:11.5px;">${e.ev==null?`Model Only`:`${s(e.ev)} EV`} · True ${o(e.trueProb)}</span>
                          <button class="btn btn-primary btn-xs" data-bot-slip="${n}:${t}">+ Slip</button>
                        </div>
                      </div>
                    `).join(``)}
                  </div>
                `}
              </div>
            `).join(``)}
          </div>
        `}
      </section>

      ${Y?function(e){let t=new Set(e.markets||[]);return`
    <div class="modal-backdrop" id="bot-modal-backdrop">
      <div class="modal-sheet stack">
        <div class="row-between">
          <h3 class="section-title">${e.id?`Edit Custom Bot`:`Build New War Room Bot`}</h3>
          <button class="btn btn-ghost btn-xs" id="btn-close-bot-modal">✕</button>
        </div>

        <form id="bot-builder-form" class="stack">
          <div class="field">
            <label>Bot Avatar</label>
            <div class="emoji-grid">
              ${ru.map(t=>`<button type="button" class="emoji-opt ${e.avatar===t?`active`:``}" data-emoji="${t}">${t}</button>`).join(``)}
            </div>
          </div>

          <div class="form-row">
            <div class="field">
              <label>Bot Name</label>
              <input class="input" name="name" required maxlength="28" value="${k(e.name)}" placeholder="e.g. Red Zone Shark" />
            </div>
            <div class="field">
              <label>Side Preference</label>
              <select class="select" name="sidePref">
                <option value="both" ${e.sidePref===`both`?`selected`:``}>Both (Over &amp; Under)</option>
                <option value="over" ${e.sidePref===`over`?`selected`:``}>Overs Only</option>
                <option value="under" ${e.sidePref===`under`?`selected`:``}>Unders Only</option>
              </select>
            </div>
          </div>

          <div class="field">
            <label>Tagline / Strategy</label>
            <input class="input" name="tagline" maxlength="100" value="${k(e.tagline)}" placeholder="Describe what this bot hunts for..." />
          </div>

          <div class="field">
            <label>Target Markets</label>
            <div class="row-wrap">
              ${v.map(e=>`
                <label class="toggle-chip ${t.has(e.id)?`active`:``}" style="cursor:pointer;">
                  <input type="checkbox" name="markets" value="${e.id}" ${t.has(e.id)?`checked`:``} style="accent-color:var(--emerald);" />
                  ${k(e.label)}
                </label>
              `).join(``)}
            </div>
          </div>

          <div class="card-inner stack" style="gap:10px;">
            <div class="range-wrap">
              <div class="range-head"><span>Model Edge Weight</span><span class="mono text-gold" id="bot-val-edge">${e.weights?.edge??60}</span></div>
              <input id="bot-range-edge" type="range" name="w_edge" min="0" max="100" value="${e.weights?.edge??60}" />
            </div>
            <div class="range-wrap">
              <div class="range-head"><span>Matchup (DvP / Trenches) Weight</span><span class="mono text-gold" id="bot-val-matchup">${e.weights?.matchup??60}</span></div>
              <input id="bot-range-matchup" type="range" name="w_matchup" min="0" max="100" value="${e.weights?.matchup??60}" />
            </div>
            <div class="range-wrap">
              <div class="range-head"><span>Form (Streaks / L3 Trend) Weight</span><span class="mono text-gold" id="bot-val-form">${e.weights?.form??50}</span></div>
              <input id="bot-range-form" type="range" name="w_form" min="0" max="100" value="${e.weights?.form??50}" />
            </div>
            <div class="range-wrap">
              <div class="range-head"><span>Volume (Snap% / Targets / Carries) Weight</span><span class="mono text-gold" id="bot-val-volume">${e.weights?.volume??60}</span></div>
              <input id="bot-range-volume" type="range" name="w_volume" min="0" max="100" value="${e.weights?.volume??60}" />
            </div>
            <div class="range-wrap">
              <div class="range-head"><span>Minimum Edge % Filter</span><span class="mono text-emerald" id="bot-val-minEdge">${e.minEdge??0}%</span></div>
              <input id="bot-range-minEdge" type="range" name="minEdge" min="0" max="15" step="1" value="${e.minEdge??0}" />
            </div>
          </div>

          <button class="btn btn-primary btn-block" type="submit">${e.id?`Save Bot Changes`:`Create Bot & Run Picks`}</button>
        </form>
      </div>
    </div>
  `}(Y):``}
    </div>
  `,e.querySelector(`#wr-name-edit`)?.addEventListener(`click`,()=>{iu=!0,au(e,t)}),e.querySelector(`#wr-name-cancel`)?.addEventListener(`click`,()=>{iu=!1,au(e,t)}),e.querySelector(`#wr-name-form`)?.addEventListener(`submit`,n=>{n.preventDefault(),et(new FormData(n.target).get(`wrName`)),iu=!1,A(`War Room renamed`),au(e,t)}),e.querySelector(`#btn-build-bot`)?.addEventListener(`click`,()=>{Y={name:``,avatar:`🦖`,tagline:``,sidePref:`over`,markets:[`pass_yds`,`rush_yds`,`rec_yds`,`receptions`],weights:{edge:75,matchup:65,form:55,volume:65},minEdge:2},au(e,t)}),e.querySelectorAll(`[data-edit-bot]`).forEach(n=>{n.addEventListener(`click`,()=>{let r=i.bots.find(e=>e.id===n.dataset.editBot);r&&(Y=structuredClone(r),au(e,t))})}),e.querySelectorAll(`[data-del-bot]`).forEach(n=>{n.addEventListener(`click`,()=>{nt(n.dataset.delBot),A(`Bot deleted`),au(e,t)})}),e.querySelector(`#btn-load-consensus`)?.addEventListener(`click`,()=>{let e=l.slice(0,4).map(e=>({player:e.player,team:e.team,game:e.game,market:e.market,side:e.side,line:e.line,odds:e.odds??-110,book:e.book,source:e.source,trueProb:e.trueProb,impliedProb:e.impliedProb,ev:e.ev}));de(e),A(`Loaded ${e.length}-leg Consensus Parlay into Slip!`),t.updateChrome(),r(`lines`,{sub:`slip`})}),e.querySelectorAll(`[data-cons-slip]`).forEach(e=>{e.addEventListener(`click`,()=>{let n=l[Number(e.dataset.consSlip)];n&&(A(ce({player:n.player,team:n.team,game:n.game,market:n.market,side:n.side,line:n.line,odds:n.odds??-110,book:n.book,source:n.source,trueProb:n.trueProb,impliedProb:n.impliedProb,ev:n.ev})?`Added ${n.player} to Slip`:`Already in your Slip`),t.updateChrome())})}),e.querySelectorAll(`[data-bot-slip]`).forEach(e=>{e.addEventListener(`click`,()=>{let[n,r]=e.dataset.botSlip.split(`:`).map(Number),i=c[n]?.picks?.[r];i&&(A(ce({player:i.player,team:i.team,game:i.game,market:i.market,side:i.side,line:i.line,odds:i.odds??-110,book:i.book,source:i.source,trueProb:i.trueProb,impliedProb:i.impliedProb,ev:i.ev})?`Added ${i.player} to Slip`:`Already in your Slip`),t.updateChrome())})}),Y&&(e.querySelector(`#btn-close-bot-modal`)?.addEventListener(`click`,()=>{Y=null,au(e,t)}),e.querySelector(`#bot-modal-backdrop`)?.addEventListener(`click`,n=>{n.target.id===`bot-modal-backdrop`&&(Y=null,au(e,t))}),e.querySelectorAll(`[data-emoji]`).forEach(t=>{t.addEventListener(`click`,()=>{Y.avatar=t.dataset.emoji,e.querySelectorAll(`[data-emoji]`).forEach(e=>e.classList.remove(`active`)),t.classList.add(`active`)})}),[`edge`,`matchup`,`form`,`volume`,`minEdge`].forEach(t=>{let n=e.querySelector(`#bot-range-${t}`),r=e.querySelector(`#bot-val-${t}`);n?.addEventListener(`input`,()=>{r&&(r.textContent=t===`minEdge`?`${n.value}%`:n.value)})}),e.querySelector(`#bot-builder-form`)?.addEventListener(`submit`,n=>{n.preventDefault();let r=new FormData(n.target),i=r.getAll(`markets`),a={id:Y.id||void 0,name:String(r.get(`name`)||``).trim()||`Custom Bot`,avatar:Y.avatar||`🤖`,tagline:String(r.get(`tagline`)||``).trim()||`Custom analytics bot`,sidePref:String(r.get(`sidePref`)||`both`),markets:i.length?i:[`pass_yds`,`rush_yds`,`rec_yds`,`receptions`],weights:{edge:Number(r.get(`w_edge`)??60),matchup:Number(r.get(`w_matchup`)??60),form:Number(r.get(`w_form`)??50),volume:Number(r.get(`w_volume`)??60)},minEdge:Number(r.get(`minEdge`)??0)};tt(a),A(Y.id?`Updated ${a.name}`:`Created ${a.name}`),Y=null,au(e,t)}))}var ou={home:`<svg viewBox='0 0 24 24' aria-hidden='true'><path d='M3 11l9-8 9 8'/><path d='M5 10v10h14V10'/></svg>`,more:`<svg viewBox='0 0 24 24' aria-hidden='true'><circle cx='5' cy='12' r='1.8'/><circle cx='12' cy='12' r='1.8'/><circle cx='19' cy='12' r='1.8'/></svg>`,board:`<svg viewBox='0 0 24 24' aria-hidden='true'><rect x='3' y='3' width='7' height='7' rx='1.5'/><rect x='14' y='3' width='7' height='7' rx='1.5'/><rect x='3' y='14' width='7' height='7' rx='1.5'/><rect x='14' y='14' width='7' height='7' rx='1.5'/></svg>`,streaks:`<svg viewBox='0 0 24 24' aria-hidden='true'><path d='M3 17l5-6 4 3 8-9'/><path d='M14 5h6v6'/></svg>`,games:`<svg viewBox='0 0 24 24' aria-hidden='true'><path d='M4 7h6l2 3h8v9H4z'/><path d='M8 7V5h8v2'/></svg>`,calc:`<svg viewBox='0 0 24 24' aria-hidden='true'><rect x='4' y='3' width='16' height='18' rx='2'/><path d='M8 8h8M8 12h3M13 12h3M8 16h3M13 16h3'/></svg>`,bankroll:`<svg viewBox='0 0 24 24' aria-hidden='true'><path d='M4 18V6'/><path d='M4 18h16'/><path d='M7 14l3-4 3 2 5-7'/></svg>`,warroom:`<svg viewBox='0 0 24 24' aria-hidden='true'><path d='M4 18V6h4l4 5 4-5h4v12h-4v-6l-4 5-4-5v6z'/></svg>`,locker:`<svg viewBox='0 0 24 24' aria-hidden='true'><path d='M5 4h14v16H5z'/><path d='M9 4v16M5 9h4M5 14h4'/><path d='M13 9h5M13 13h5'/></svg>`,refs:`<svg viewBox='0 0 24 24' aria-hidden='true'><rect x='6' y='3' width='12' height='18' rx='2'/><path d='M6 8h12M6 12h12M6 16h12'/></svg>`,notes:`<svg viewBox='0 0 24 24' aria-hidden='true'><path d='M6 3h9l5 5v13H6z'/><path d='M15 3v5h5'/><path d='M8 12h8M8 16h6'/></svg>`,shame:`<svg viewBox='0 0 24 24' aria-hidden='true'><circle cx='12' cy='12' r='9'/><path d='M5.6 5.6l12.8 12.8'/></svg>`,slip:`<svg viewBox='0 0 24 24' aria-hidden='true'><path d='M7 3h10a2 2 0 0 1 2 2v16l-3-2-3 2-3-2-3 2V5a2 2 0 0 1 2-2z'/></svg>`},su=[{id:`home`,label:`Home`},{id:`board`,label:`Board`},{id:`games`,label:`Matchups`},{id:`warroom`,label:`War Room`},{id:`more`,label:`More`}],cu=null,X={screen:`home`,player:null},Z=[],lu=0,uu=null,du=null;function ed(){let e=X.screen;if(e===`home`)return`Home`;if(e===`board`)return`Prop Board`;if(e===`warroom`)return w().warRoomName||`War Room`;if(e===`calc`)return`Calculator`;if(e===`juicy`)return`Juicy Matchup`;if(e===`player`)return X.player?.name||`Player Stats`;if(e===`lines`)return io()===`slip`?`Bet Slip`:`Sportsbooks & Lines`;if(e===`matchups`){let e=lo();return e.selectedGameId?e.selectedGameId:e.listMode===`stats`?`Team & Player Stats`:e.listMode===`props`?`Props & Lines`:e.listMode===`script`?`Game Script`:`Matchups`}if(e===`more`){let e=dc();return e.activeSub===`refs`?e.refsSubTab===`streaks`?`Alt Line Streaks`:`Refs`:{hub:`More`,bankroll:`Bankroll`,notes:`Private Notes`,shame:`Wall of Shame`,locker:`Locker Room`,settings:`Settings`}[e.activeSub]||`More`}return`Home`}function td(){let e={route:{...X,player:X.player?{...X.player}:null},label:ed(),matchups:lo(),more:dc(),linesSub:io(),board:{searchQuery:ta,marketFilter:na,bookFilter:ra,evOnly:ia},scrollY:window.scrollY||0};if(Z.length&&function(e,t){return JSON.stringify(e.route)===JSON.stringify(t.route)&&JSON.stringify(e.matchups)===JSON.stringify(t.matchups)&&JSON.stringify(e.more)===JSON.stringify(t.more)&&e.linesSub===t.linesSub}(Z[Z.length-1],e))Z[Z.length-1].scrollY=e.scrollY,Z[Z.length-1].board=e.board;else{Z.push(e),Z.length>30&&Z.shift();try{history.pushState({kongStack:Z.length},``)}catch{}$()}}function nd(){return X.screen===`more`&&dc().activeSub===`locker`}function rd(){return X.screen===`warroom`}function id(){let e=Z.pop();if(!e){X.screen!==`home`&&(nd()&&nl(),X={screen:`home`,player:null},dd(),$(),window.scrollTo({top:0,behavior:`instant`}));return}let t=nd();(function(e){X={...e.route,player:e.route.player?{...e.route.player}:null},uo(e.matchups),el(e.more),ao(e.linesSub),e.board&&aa(e.board)})(e),nd()?nc=!0:t&&nl(),dd(),$();let n=e.scrollY||0;requestAnimationFrame(()=>{window.scrollTo({top:n,behavior:`instant`}),requestAnimationFrame(()=>{window.scrollTo({top:n,behavior:`instant`})})})}function ad(){if(Z.length===0)X.screen!==`home`&&(nd()&&nl(),X={screen:`home`,player:null},dd(),$(),window.scrollTo({top:0,behavior:`instant`}));else{id();try{history.state&&history.state.kongStack>0&&(lu++,history.back(),setTimeout(()=>{lu>0&&lu--},250))}catch{}}}window.addEventListener(`popstate`,()=>{lu>0?lu--:(Z.length>0||X.screen!==`home`)&&id()});function od({resetStack:e=!0}={}){X.screen===`home`?window.scrollTo({top:0,behavior:`smooth`}):(nd()&&nl(),e?Z.length=0:td(),X={screen:`home`,player:null},dd(),$(),window.scrollTo({top:0,behavior:`instant`}))}function Q(e,t={}){let n=nd(),r=rd();e===`home`?od({resetStack:!0}):(td(),e===`board`?X={screen:`board`,player:null}:e===`matchups`?(X={screen:`matchups`,player:null},es({gameId:t.gameId===void 0?null:t.gameId,gameSubTab:t.gameSubTab||null,listMode:t.listMode||`all`})):e===`warroom`?X={screen:`warroom`,player:null}:e===`lines`?(X={screen:`lines`,player:null},t.sub&&ao(t.sub)):e===`calc`?X={screen:`calc`,player:null}:e===`juicy`?X={screen:`juicy`,player:null}:e===`player`?X={screen:`player`,player:{name:t.name,team:t.team||``}}:e===`more`&&(X={screen:`more`,player:null},tl(t.sub||`hub`)),n&&!nd()&&nl(),rd()&&!r&&ai(),dd(),$(),window.scrollTo({top:0,behavior:`instant`}))}function sd(e,t=``){let n=String(e||``).trim();n&&(X.screen!==`player`||X.player?.name?.toLowerCase()!==n.toLowerCase())&&Q(`player`,{name:n,team:t})}var cd=``;function ld(){return X.screen===`home`?`home`:X.screen===`board`?`board`:X.screen===`matchups`?`games`:X.screen===`warroom`?`warroom`:X.screen===`player`?``:`more`}function ud(){let e=document.getElementById(`app`);if(!e)return;e.innerHTML=`
    <div class="app-shell">
      <header class="top-header">
        <div class="top-header-inner">
          <div class="brand" id="brand-home-btn" role="button" tabindex="0" aria-label="Go to Home" style="cursor:pointer;">
            <img src="./icons/icon-192.png" alt="Kong" class="brand-icon" />
            <div class="brand-text">
              <div class="brand-name"><span>KONG:</span> NFL BET CRUSHER</div>
              <div class="brand-sub" id="brand-sub-text">Week ${cu?.week??16} · Analytics &amp; Line Shopping</div>
            </div>
          </div>
          <div class="header-actions">
            <button class="icon-btn" id="header-mute-btn" aria-label="Toggle Sound"></button>
            <button class="icon-btn gold" id="header-slip-btn" aria-label="Open Bet Slip">🎟 <span id="header-slip-count">0</span></button>
          </div>
        </div>
      </header>

      <div class="sticky-back-bar" id="sticky-back-bar" hidden>
        <div class="sticky-back-inner">
          <button type="button" class="sticky-back-btn" id="sticky-back-btn">← Back to Home</button>
          <span class="sticky-back-title" id="sticky-back-title"></span>
          <button type="button" class="sticky-home-btn" id="sticky-home-btn" hidden>🏠 Home</button>
        </div>
      </div>

      <div class="swipe-back-pill" id="swipe-back-pill" aria-hidden="true">‹</div>

      <main class="main-content">
        <div id="view-root"></div>
        <footer class="rg-footer">
          <strong>Analysis Only — Does Not Place Bets.</strong> Kong: NFL Bet Crusher is an informational analytics tool and never accepts or places wagers. Must be <strong>21+</strong> where permitted. Gambling problem? Call or text <strong>1-800-GAMBLER</strong>.
        </footer>
      </main>

      <button class="kong-top-fab" id="kong-top-fab" type="button" aria-label="Back to top">↑ Top</button>

      <nav class="tab-bar hub-nav" aria-label="Main Navigation">
        ${su.map(e=>`
          <button class="tab-btn" data-tab="${e.id}" data-nav="${e.id}" aria-label="${e.label}">
            ${ou[e.id]}
            <span>${e.label}</span>
            ${e.id===`slip`?`<b class="tab-badge" id="tab-slip-badge" hidden>0</b>`:``}
          </button>`).join(``)}
        <button class="tab-btn legacy-tab" data-tab="matchups" hidden aria-hidden="true"></button>
        <button class="tab-btn legacy-tab" data-tab="warroom" hidden aria-hidden="true"></button>
        <button class="tab-btn legacy-tab" data-tab="lines" hidden aria-hidden="true"></button>
      </nav>
    </div>
  `,document.getElementById(`brand-home-btn`)?.addEventListener(`click`,()=>od({resetStack:!0})),document.getElementById(`sticky-back-btn`)?.addEventListener(`click`,ad),document.getElementById(`sticky-home-btn`)?.addEventListener(`click`,()=>od({resetStack:!0})),document.getElementById(`header-mute-btn`)?.addEventListener(`click`,()=>{let e=ci(!ei);$(),A(e?`Sound muted`:`Sound enabled`)}),document.getElementById(`header-slip-btn`)?.addEventListener(`click`,()=>{Q(`lines`,{sub:`slip`})}),document.querySelectorAll(`.tab-btn[data-nav]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.nav;ld()===t?window.scrollTo({top:0,behavior:`smooth`}):t===`home`?od({resetStack:!0}):t===`board`?Q(`board`):t===`games`?Q(`matchups`,{gameId:null,listMode:`all`}):t===`warroom`?Q(`warroom`):Q(`more`,{sub:`hub`})})}),document.querySelector(`.legacy-tab[data-tab="home"]`)?.addEventListener(`click`,()=>od({resetStack:!0})),document.querySelector(`.legacy-tab[data-tab="matchups"]`)?.addEventListener(`click`,()=>Q(`matchups`,{gameId:null,listMode:`all`})),document.querySelector(`.legacy-tab[data-tab="warroom"]`)?.addEventListener(`click`,()=>Q(`warroom`)),document.querySelector(`.legacy-tab[data-tab="lines"]`)?.addEventListener(`click`,()=>Q(`lines`,{sub:`books`})),document.querySelector(`.legacy-tab[data-tab="more"]`)?.addEventListener(`click`,()=>Q(`more`,{sub:`hub`})),document.addEventListener(`click`,e=>{let t=e.target?.closest?.(`[data-open-player]`);if(!t)return;e.preventDefault(),e.stopPropagation();let n=t.getAttribute(`data-open-player`),r=t.getAttribute(`data-player-team`)||``;n&&sd(n,r)});let t=document.getElementById(`kong-top-fab`);t?.addEventListener(`click`,()=>window.scrollTo({top:0,behavior:`smooth`})),window.addEventListener(`scroll`,()=>t?.classList.toggle(`show`,window.scrollY>520),{passive:!0}),function(){let e=0,t=0,n=!1,r=0,i=0,a=()=>document.getElementById(`swipe-back-pill`),o=()=>{let e=a();e&&(e.classList.remove(`visible`,`armed`),e.style.transform=``)};document.addEventListener(`touchstart`,a=>{let o=a.touches?.[0];(n=!!(o&&a.touches.length===1&&o.clientX<=36&&(Z.length>0||X.screen!==`home`)))&&(e=o.clientX,t=o.clientY,r=0,i=0)},{passive:!0}),document.addEventListener(`touchmove`,s=>{if(!n)return;let c=s.touches?.[0];if(!c)return;r=c.clientX-e,i=c.clientY-t;let l=a();if(l){if(r>10&&Math.abs(i)<55){let e=Math.min(r,92);l.classList.add(`visible`),l.classList.toggle(`armed`,r>=65),l.style.transform=`translate3d(${Math.round(e*.55)}px, -50%, 0)`}else o()}},{passive:!0}),document.addEventListener(`touchend`,a=>{if(!n)return;n=!1,o();let s=a.changedTouches?.[0],c=s?s.clientX-e:r,l=Math.abs(s?s.clientY-t:i);c>=65&&l<55&&ad()},{passive:!0}),document.addEventListener(`touchcancel`,()=>{n=!1,o()},{passive:!0})}(),$()}function $(){let e=w().slip.length,t=si(),n=document.getElementById(`header-mute-btn`);n&&(n.classList.toggle(`muted`,t),n.innerHTML=t?`🔇 <span>Muted</span>`:`🔊 <span>Sound</span>`);let r=document.getElementById(`header-slip-count`);r&&(r.textContent=String(e));let i=document.getElementById(`tab-slip-badge`);i&&(i.textContent=String(e),i.style.display=e>0?`inline-flex`:`none`);let a=ld();document.querySelectorAll(`.tab-btn[data-nav]`).forEach(e=>{let t=e.dataset.nav===a;e.classList.toggle(`active`,t),t&&a!==cd&&e.scrollIntoView({inline:`center`,block:`nearest`,behavior:`smooth`})}),cd=a;let o=document.getElementById(`tab-slip-badge`);o&&(o.hidden=e===0);let s=Z.length>0||X.screen!==`home`,c=document.getElementById(`sticky-back-bar`),l=document.getElementById(`sticky-back-btn`),u=document.getElementById(`sticky-home-btn`),d=document.getElementById(`sticky-back-title`);if(c&&(c.hidden=!s),s){let e=Z.length>0?Z[Z.length-1].label:`Home`;l&&(l.textContent=`← Back to ${e}`),d&&(d.textContent=ed()),u&&(u.hidden=Z.length<=1&&e===`Home`)}}function dd(){let e=document.getElementById(`view-root`);if(!e||!cu)return;let t={data:cu,navigate:Q,updateChrome:$,pushHistory:td,goBack:ad,openPlayer:sd},n=X.screen;n===`home`?tc(e,t):n===`board`?oa(e,t):n===`matchups`?B(e,t):n===`warroom`?au(e,t):n===`lines`?P(e,t):n===`more`?rl(e,t):n===`calc`?ea(e,t):n===`juicy`?ca(e,t):n===`player`&&nu(e,t,X.player),e.querySelectorAll(`[data-nav-back]`).forEach(e=>e.addEventListener(`click`,ad));try{lr(e,cu,sd)}catch{}$(),typeof MutationObserver<`u`&&(uu?.disconnect(),(uu=new MutationObserver(()=>{clearTimeout(du),du=setTimeout(()=>{uu.disconnect();try{lr(e,cu,sd)}catch{}$(),uu.observe(e,{childList:!0,subtree:!0})},30)})).observe(e,{childList:!0,subtree:!0}))}(async function(){try{cu=await an();try{history.replaceState({kongStack:0},``)}catch{}ud(),dd()}catch(e){let t=document.getElementById(`app`);t&&(t.innerHTML=`<div class="boot-splash"><div class="boot-title">Unable to Load Data</div><div class="boot-sub">${String(e?.message||`Please reload the app.`)}</div></div>`)}finally{try{window.__kongLoadingDone?.()}catch{}}})();