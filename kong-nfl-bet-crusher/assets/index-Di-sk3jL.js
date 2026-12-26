(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();function e(e,t,n){return Math.max(t,Math.min(n,e))}function t(e){let t=Number(e);return!Number.isFinite(t)||t===0?1.9091:t>0?1+t/100:1+100/Math.abs(t)}function n(e){let t=Number(e);return!Number.isFinite(t)||t===0?.5238:t>0?100/(t+100):Math.abs(t)/(Math.abs(t)+100)}function r(e){let t=Number(e);return!Number.isFinite(t)||t<=1.0001?-1e4:Math.round(t>=2?(t-1)*100:-100/(t-1))}function i(t){return r(1/e(Number(t)||.5,.005,.995))}function a(e){let t=Number(e);if(!Number.isFinite(t)||t===0)return`—`;let n=Math.round(t);return n>0?`+${n}`:`${n}`}function o(e,t=1){return Number.isFinite(Number(e))?`${(Number(e)*100).toFixed(t)}%`:`—`}function s(e){if(!Number.isFinite(Number(e)))return`—`;let t=Number(e)*100;return`${t>=0?`+`:``}${t.toFixed(1)}%`}function c(n,r){return e(Number(n)||0,0,1)*t(r)-1}function l(n,r,i=.25){let a=e(Number(n)||0,0,1),o=t(r)-1;if(o<=0)return 0;let s=(o*a-(1-a))/o;return Math.max(0,s*i)}function u(t,n){if(!t)return null;let r=Number(n);if(!Number.isFinite(r))return null;if(r===.5&&Array.isArray(t.q)&&t.q.every(e=>e===0||e===1))return e(Number(t.mean??0),.01,.99);let i=t.q;if(!Array.isArray(i)||i.length<5){let n=Number(t.mean);if(!Number.isFinite(n))return null;let i=Math.max(1,Number(t.sd)||Math.abs(n)*.35),a=(r-n)/i;return e(1/(1+Math.exp(1.702*a)),.01,.99)}let a=i.length-1;if(r<i[0])return .99;if(r>=i[a])return .01;let o=0;for(;o<=a&&i[o]<=r;)o++;if(o===0)return .99;if(o>a)return .01;let s=i[o-1],c=i[o],l=0;return c>s&&(l=(r-s)/(c-s)),e(1-e((o-1+l)/a,.01,.99),.01,.99)}function d(t,n,r=`over`){let i=u(t,n);return i==null?null:r===`under`?e(1-i,.01,.99):i}function f(e,t=Math.random){if(!Array.isArray(e)||e.length<2)return 0;let n=t()*(e.length-1),r=Math.floor(n),i=Math.min(e.length-1,r+1);return e[r]+(e[i]-e[r])*(n-r)}function p(){let e=0,t=0;for(;e===0;)e=Math.random();for(;t===0;)t=Math.random();return Math.sqrt(-2*Math.log(e))*Math.cos(2*Math.PI*t)}function m({game:t,players:n=[],teamStats:r={},nSims:i=3e3,paceAdjust:a=0,weatherDrag:o=0}){let s=e(Math.round(Number(i)||3e3),500,1e4),c=r[t.away]||{},l=r[t.home]||{},u=c.off?.ppg??22.5,d=l.off?.ppg??22.8,m=c.def?.ppg??22.5,h=(u+(l.def?.ppg??22.5))/2,g=(d+m)/2+1.4,_=Number.isFinite(t.total)?t.total:h+g,v=Number.isFinite(t.kong_spread)?t.kong_spread:Number.isFinite(t.home_spread)?t.home_spread:h-g,y=1+a/100,ee=1-Math.abs(o)/100,b=e(y*ee,.72,1.25);_*=b;let x=-v,te=e((_+x)/2,7,45),S=e((_-x)/2,7,45),C=Number.isFinite(t.home_spread)?t.home_spread:v,ne=Number.isFinite(t.total)?t.total:Math.round(_*2)/2,re=0,ie=0,ae=0,w=0,oe=0,se=0;for(let e=0;e<s;e++){let e=p(),t=.22*e+Math.sqrt(.9516)*p(),n=.22*e+Math.sqrt(.9516)*p(),r=Math.max(0,Math.round(te+t*9.4)),i=Math.max(0,Math.round(S+n*9.4));oe+=r,se+=i,r>i?re++:i>r?ie++:(re+=.5,ie+=.5),r+C>i?ae++:r+C===i&&(ae+=.5),r+i>ne?w++:r+i===ne&&(w+=.5)}let ce=n.filter(e=>e.stats&&Object.keys(e.stats).length>0).map(t=>{let n=t.pos===`QB`?`pass_yds`:t.pos===`RB`?`rush_yds`:`rec_yds`,r=t.stats[n]||Object.values(t.stats)[0];if(!r)return null;let i=n===`pass_yds`||n===`rec_yds`?e(y*ee,.72,1.25):e(y*(1-Math.abs(o)/260),.8,1.22),a=0,c=new Float32Array(Math.min(s,1e3));for(let e=0;e<c.length;e++){let t=f(r.q)*i;c[e]=t,a+=t}c.sort();let l=e=>c[Math.min(c.length-1,Math.floor(e*c.length))];return{name:t.name,team:t.team,pos:t.pos,statKey:n,mean:a/c.length,p10:l(.1),p25:l(.25),p50:l(.5),p75:l(.75),p90:l(.9),tdProb:t.stats.anytime_td?.mean??null}}).filter(Boolean).sort((e,t)=>t.mean-e.mean).slice(0,10);return{sims:s,projHome:oe/s,projAway:se/s,projTotal:(oe+se)/s,homeWinPct:re/s,awayWinPct:ie/s,homeCoverPct:ae/s,awayCoverPct:1-ae/s,overPct:w/s,underPct:1-w/s,spreadLine:C,totalLine:ne,topPlayers:ce}}function h({startingBankroll:n=1e3,unitSize:r=25,winRate:i=.55,avgOdds:a=-110,numBets:o=100,trials:s=1e3}){let l=Math.max(10,Number(n)||1e3),u=Math.max(1,Number(r)||25),d=e(Number(i)||.54,.05,.95),f=t(a),p=u*(f-1),m=e(Math.round(Number(o)||100),10,500),h=e(Math.round(Number(s)||1e3),200,2e3),g=new Float64Array(h),_=0,v=0;for(let e=0;e<h;e++){let t=l,n=!1;for(let e=0;e<m;e++){if(t<u*.5){n=!0;break}let e=Math.min(t,u);Math.random()<d?t+=e*(f-1):t-=e}(n||t<=0)&&_++,t>l&&v++,g[e]=Math.max(0,t)}g.sort();let y=e=>g[Math.min(h-1,Math.floor(e*h))],ee=d*p-(1-d)*u;return{trials:h,bets:m,p10:y(.1),p25:y(.25),median:y(.5),p75:y(.75),p90:y(.9),profitProb:v/h,riskOfRuin:_/h,expectedEnding:l+ee*m,evPct:c(d,a)}}var g=`kong_nfl_bet_crusher_state_v1`,_=[{id:`draftkings`,name:`DraftKings`,short:`DK`,apiKey:`draftkings`,active:!0,custom:!1},{id:`fanduel`,name:`FanDuel`,short:`FD`,apiKey:`fanduel`,active:!0,custom:!1},{id:`betmgm`,name:`BetMGM`,short:`MGM`,apiKey:`betmgm`,active:!0,custom:!1},{id:`caesars`,name:`Caesars Sportsbook`,short:`CZR`,apiKey:`williamhill_us`,active:!0,custom:!1},{id:`espnbet`,name:`ESPN Bet`,short:`ESPN`,apiKey:`espnbet`,active:!0,custom:!1},{id:`fanatics`,name:`Fanatics`,short:`FAN`,apiKey:`fanatics`,active:!1,custom:!1},{id:`bet365`,name:`bet365`,short:`365`,apiKey:`bet365`,active:!1,custom:!1},{id:`betrivers`,name:`BetRivers`,short:`BR`,apiKey:`betrivers`,active:!1,custom:!1},{id:`hardrockbet`,name:`Hard Rock Bet`,short:`HR`,apiKey:`hardrockbet`,active:!1,custom:!1}],v=[{id:`pass_yds`,label:`Pass Yds`,short:`Pass Yds`},{id:`rush_yds`,label:`Rush Yds`,short:`Rush Yds`},{id:`rec_yds`,label:`Rec Yds`,short:`Rec Yds`},{id:`receptions`,label:`Receptions`,short:`Rec`},{id:`anytime_td`,label:`Anytime TD`,short:`ATD`}],y=Object.fromEntries(v.map(e=>[e.id,e.label])),ee=[{id:`bot_quant`,name:`The Quant`,avatar:`🧮`,tagline:`Pure quantile EV hunter focused on mathematical edge over posted lines.`,sidePref:`both`,markets:[`pass_yds`,`rush_yds`,`rec_yds`,`receptions`],weights:{edge:95,matchup:40,form:35,volume:45},minEdge:3},{id:`bot_trench`,name:`Trench Dog`,avatar:`🦍`,tagline:`Attacks OL/DL mismatches, pocket clock gaps, and soft DvP fronts.`,sidePref:`over`,markets:[`rush_yds`,`pass_yds`,`rec_yds`,`anytime_td`],weights:{edge:50,matchup:95,form:40,volume:65},minEdge:1},{id:`bot_volume`,name:`Volume Hunter`,avatar:`🎯`,tagline:`Targets high-snap, high-opportunity workhorses riding hot L3 streaks.`,sidePref:`over`,markets:[`receptions`,`rec_yds`,`rush_yds`,`anytime_td`],weights:{edge:45,matchup:50,form:85,volume:95},minEdge:0}];function b(){return{version:1,warRoomName:`My War Room`,bots:structuredClone(ee),sportsbooks:structuredClone(_),userLines:[],oddsApiKey:``,slip:[],bankroll:{starting:1e3,unitSize:25,picks:[]},notes:[],wallOfShame:[]}}var x=function(){let e=b();try{let t=localStorage.getItem(g);if(!t)return e;let n=JSON.parse(t);return!n||typeof n!=`object`?e:{...e,...n,bots:Array.isArray(n.bots)?n.bots:e.bots,sportsbooks:Array.isArray(n.sportsbooks)&&n.sportsbooks.length>0?n.sportsbooks:e.sportsbooks,userLines:Array.isArray(n.userLines)?n.userLines:[],slip:Array.isArray(n.slip)?n.slip:[],bankroll:{starting:Number(n.bankroll?.starting)>0?Number(n.bankroll.starting):1e3,unitSize:Number(n.bankroll?.unitSize)>0?Number(n.bankroll.unitSize):25,picks:Array.isArray(n.bankroll?.picks)?n.bankroll.picks:[]},notes:Array.isArray(n.notes)?n.notes:[],wallOfShame:Array.isArray(n.wallOfShame)?n.wallOfShame:[]}}catch{return e}}(),te=new Set;function S(){try{localStorage.setItem(g,JSON.stringify(x))}catch{}te.forEach(e=>{try{e(x)}catch{}})}function C(){return x}function ne(e=`id`){return`${e}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,7)}`}function re(e){x.sportsbooks=x.sportsbooks.map(t=>t.id===e?{...t,active:!t.active}:t),S()}function ie(e,t){let n=String(e||``).trim();if(!n)return null;let r={id:n.toLowerCase().replace(/[^a-z0-9]+/g,`_`)+`_`+Math.random().toString(36).slice(2,5),name:n,short:(String(t||``).trim()||n.slice(0,4)).toUpperCase(),apiKey:``,active:!0,custom:!0};return x.sportsbooks=[...x.sportsbooks,r],S(),r}function ae(e){x.sportsbooks=x.sportsbooks.filter(t=>!(t.id===e&&t.custom)),S()}function w(e){let t=String(e||``).trim();if(!t)return`Manual Book`;let n=t.toLowerCase();for(let e of x.sportsbooks)if(e.name.toLowerCase()===n||e.short.toLowerCase()===n||e.id.toLowerCase()===n||e.apiKey&&e.apiKey.toLowerCase()===n)return e.name;return n===`dk`?`DraftKings`:n===`fd`?`FanDuel`:n===`mgm`?`BetMGM`:n===`czr`||n===`caesars`?`Caesars Sportsbook`:n===`espn`?`ESPN Bet`:n===`br`?`BetRivers`:n===`hr`||n===`hardrock`?`Hard Rock Bet`:t}function oe(e){let t=w(e).toLowerCase(),n=x.sportsbooks.find(e=>e.name.toLowerCase()===t||e.short.toLowerCase()===t);return!n||!!n.active}function se(e){let t=String(e.player||``).trim(),n=String(e.market||``).trim(),r=w(e.book),i=Number(e.line),a=Number(e.overOdds),o=e.underOdds!==``&&e.underOdds!=null?Number(e.underOdds):null;if(!t||!n||!Number.isFinite(i)||!Number.isFinite(a))return null;let s=e=>e.player.toLowerCase()===t.toLowerCase()&&e.market===n&&e.book.toLowerCase()===r.toLowerCase(),c={id:ne(`line`),player:t,market:n,book:r,line:i,overOdds:a,underOdds:Number.isFinite(o)?o:null,source:e.source||`Manual`,updatedAt:new Date().toISOString()},l=x.userLines.findIndex(s);return l>=0?x.userLines=x.userLines.map((e,t)=>t===l?{...c,id:e.id}:e):x.userLines=[c,...x.userLines],S(),c}function ce(e){let t=0,n=[...x.userLines];for(let r of e){let e=String(r.player||``).trim(),i=String(r.market||``).trim(),a=w(r.book),o=Number(r.line),s=Number(r.overOdds),c=r.underOdds!==``&&r.underOdds!=null?Number(r.underOdds):null;if(!e||!i||!Number.isFinite(o)||!Number.isFinite(s))continue;let l={id:ne(`line`),player:e,market:i,book:a,line:o,overOdds:s,underOdds:Number.isFinite(c)?c:null,source:r.source||`CSV`,updatedAt:new Date().toISOString()},u=n.findIndex(t=>t.player.toLowerCase()===e.toLowerCase()&&t.market===i&&t.book.toLowerCase()===a.toLowerCase());u>=0?n[u]={...l,id:n[u].id}:n.unshift(l),t++}return x.userLines=n,S(),t}function le(e){x.userLines=x.userLines.filter(t=>t.id!==e),S()}function ue(e){x.oddsApiKey=String(e||``).trim(),S()}function de(e){let t=`${e.player}|${e.market}|${e.side}|${e.line}`.toLowerCase();return!x.slip.find(e=>`${e.player}|${e.market}|${e.side}|${e.line}`.toLowerCase()===t)&&(x.slip=[...x.slip,{...e,id:ne(`leg`)}],S(),!0)}function et(e){x.slip=x.slip.filter(t=>t.id!==e),S()}function tt(){x.slip=[],S()}function nt(e){x.slip=e.map(e=>({...e,id:ne(`leg`)})),S()}function rt(e){let t=String(e||``).trim();x.warRoomName=t||`My War Room`,S()}function it(e){e.id?x.bots=x.bots.map(t=>t.id===e.id?{...t,...e}:t):x.bots=[...x.bots,{...e,id:ne(`bot`)}],S()}function at(e){x.bots=x.bots.filter(t=>t.id!==e),S()}function ot({starting:e,unitSize:t}){Number(e)>0&&(x.bankroll.starting=Number(e)),Number(t)>0&&(x.bankroll.unitSize=Number(t)),S()}function st(e){let t={id:ne(`pick`),date:e.date||new Date().toISOString().slice(0,10),label:String(e.label||`Custom Pick`).trim(),book:String(e.book||`Model Only`).trim(),source:String(e.source||`Manual`).trim(),odds:Number(e.odds)||-110,stake:Math.max(.01,Number(e.stake)||x.bankroll.unitSize),result:e.result||`pending`,notes:String(e.notes||``).trim()};return x.bankroll.picks=[t,...x.bankroll.picks],S(),t}function ct(e,t){x.bankroll.picks=x.bankroll.picks.map(n=>n.id===e?{...n,result:t}:n),S()}function lt(e){x.bankroll.picks=x.bankroll.picks.filter(t=>t.id!==e),S()}function ut(e){let t=new Date().toISOString();e.id?x.notes=x.notes.map(n=>n.id===e.id?{...n,...e,updatedAt:t}:n):x.notes=[{id:ne(`note`),title:String(e.title||`Untitled Note`).trim(),tag:e.tag||`General`,body:String(e.body||``).trim(),createdAt:t,updatedAt:t},...x.notes],S()}function dt(e){x.notes=x.notes.filter(t=>t.id!==e),S()}function en(e){let t=new Date().toISOString();e.id?x.wallOfShame=x.wallOfShame.map(n=>n.id===e.id?{...n,...e,updatedAt:t}:n):x.wallOfShame=[{id:ne(`shame`),player:String(e.player||`Unknown Player`).trim(),teamPos:String(e.teamPos||``).trim(),caption:String(e.caption||``).trim(),date:e.date||t.slice(0,10),photo:e.photo||null,createdAt:t},...x.wallOfShame],S()}function tn(){return JSON.stringify(x,null,2)}function nn(e){let t=JSON.parse(e);if(!t||typeof t!=`object`)throw Error(`Invalid backup file.`);let n=b();return x={...n,...t,bots:Array.isArray(t.bots)?t.bots:n.bots,sportsbooks:Array.isArray(t.sportsbooks)&&t.sportsbooks.length?t.sportsbooks:n.sportsbooks,userLines:Array.isArray(t.userLines)?t.userLines:[],slip:Array.isArray(t.slip)?t.slip:[],bankroll:{starting:Number(t.bankroll?.starting)>0?Number(t.bankroll.starting):1e3,unitSize:Number(t.bankroll?.unitSize)>0?Number(t.bankroll.unitSize):25,picks:Array.isArray(t.bankroll?.picks)?t.bankroll.picks:[]},notes:Array.isArray(t.notes)?t.notes:[],wallOfShame:Array.isArray(t.wallOfShame)?t.wallOfShame:[]},S(),!0}function rn(){x=b();try{localStorage.removeItem(g)}catch{}S()}var an={slate:`./data/slate.json`,matchups:`./data/matchups.json`,pocketclock:`./data/pocketclock.json`,linematchup:`./data/linematchup.json`,lastmeeting:`./data/lastmeeting.json`,lockerRoom:`./data/locker-room.json`,referees:`./data/referees.json`,streaks:`./data/streaks.json`,teamStats:`./data/team-stats.json`,dvp:`./data/dvp.json`,coaches:`./data/coaches.json`,beatWriters:`./data/beat-writers.json`,practiceLog:`./data/practice-log.json`,rosterMoves:`./data/roster-moves.json`,playerLogs:`./data/player-logs.json`,hubExtra:`./data/hub-extra.json`},on=null;async function sn(e){try{let t=await fetch(e);return t.ok?await t.json():null}catch{return null}}function T(e){return String(e||``).toLowerCase().replace(/[.\'’\-]/g,``).replace(/\s+(jr|sr|ii|iii|iv|v)$/i,``).replace(/\s+/g,` `).trim()}async function cn(){if(on)return on;let e=Object.entries(an),t=await Promise.all(e.map(([,e])=>sn(e))),n={};e.forEach(([e],r)=>{n[e]=t[r]||{}});let r=Array.isArray(n.slate?.games)?n.slate.games:[],i=Array.isArray(n.slate?.players)?n.slate.players:[],a=new Map,o=new Map;r.forEach(e=>{a.set(e.id,e),e.away&&o.set(e.away,e),e.home&&o.set(e.home,e)});let s=new Map,c=new Map;i.forEach(e=>{e?.name&&(s.set(e.name.toLowerCase(),e),c.has(e.game)||c.set(e.game,[]),c.get(e.game).push(e))});let l=[],u=Array.isArray(n.matchups?.edges)?n.matchups.edges:[];for(let e of u){let t=e?.prop;if(!t||!e.player||!t.stat||t.line==null)continue;let n=t.stat,r=w(t.book||`Snapshot`),i=t.side===`over`?t.price:t.under_price??-110,a=t.side===`under`?t.price:t.under_price??null;if(l.push({id:`snap_${e.player}_${n}_${r}`,player:e.player,team:e.team,opp:e.opp,game:e.game,market:n,book:r,line:Number(t.line),overOdds:Number(i)||-110,underOdds:a==null?null:Number(a),source:`Snapshot`,edgeFactors:Array.isArray(e.factors)?e.factors:[],edgeScore:e.score??null}),Array.isArray(t.other))for(let r of t.other){if(!r||r.line==null)continue;let t=w(r.book||`Snapshot`);l.push({id:`snap_${e.player}_${n}_${t}`,player:e.player,team:e.team,opp:e.opp,game:e.game,market:n,book:t,line:Number(r.line),overOdds:Number(r.price)||-110,underOdds:null,source:`Snapshot`,edgeFactors:Array.isArray(e.factors)?e.factors:[],edgeScore:e.score??null})}}let d=new Map,f=new Map,p=Array.isArray(n.streaks?.rows)?n.streaks.rows:[];for(let e of p){if(!e?.player||!e?.market)continue;let t=`${e.player.toLowerCase()}|${e.market}`;(!d.has(t)||e.streak>d.get(t).streak)&&d.set(t,e);let n=T(e.player);n&&(f.has(n)||f.set(n,[]),f.get(n).push(e))}let m=new Map,h=n.lockerRoom?.teams||{};for(let[e,t]of Object.entries(h)){let n=Array.isArray(t?.items)?t.items:[];for(let t of n){let n={...t,team:t.team||e},r=new Set;t.player&&r.add(T(t.player)),Array.isArray(t.players)&&t.players.forEach(e=>{let t=T(e);t&&r.add(t)});for(let e of r)e&&(m.has(e)||m.set(e,[]),m.get(e).push(n))}}for(let e of m.values())e.sort((e,t)=>String(t.published_at||``).localeCompare(String(e.published_at||``)));let g=new Map,_=n.practiceLog?.days||{};for(let e of[`Wed`,`Thu`,`Fri`]){let t=_[e]||{};for(let[n,r]of Object.entries(t)){let[t,i]=n.split(`|`),a=T(t);a&&(g.has(a)||g.set(a,{player:t,team:i||``,Wed:`—`,Thu:`—`,Fri:`—`}),g.get(a)[e]=r)}}let v=function(e,t,n,r){let i={byName:new Map,logsByName:new Map,logCols:Array.isArray(t?.cols)?t.cols:[]},a=(e,t,n,r)=>{if(!e)return;let a=T(e);if(!a)return;i.byName.has(a)||i.byName.set(a,[]);let o=i.byName.get(a),s=o.find(e=>!t||!e.team||e.team===t);s?(!s.team&&t&&(s.team=t),!s.pos&&n&&(s.pos=n),r&&!s.slate&&(s.slate=r)):o.push({name:e,team:t||``,pos:n||``,slate:r||null})};e.forEach(e=>a(e.name,e.team,e.pos,e));let o=t?.players&&typeof t.players==`object`?t.players:{};for(let[e,t]of Object.entries(o)){if(!t?.name)continue;let n=T(t.name);i.logsByName.has(n)||i.logsByName.set(n,[]),i.logsByName.get(n).push({id:e,...t}),(t.teams||[]).forEach(e=>a(t.name,e,t.pos,null))}let s=n?.games&&typeof n.games==`object`?Object.values(n.games):[];for(let e of s){let t=e?.meeting?.players;if(t)for(let[e,n]of Object.entries(t)){for(let t of Object.values(n||{}))Array.isArray(t)&&t.forEach(t=>t?.name&&a(t.name,e,t.pos,null));let t=n?.did_not_play||n?.dnp;Array.isArray(t)&&t.forEach(t=>a(typeof t==`string`?t:t?.name,e,t?.pos,null))}}return(Array.isArray(r?.rows)?r.rows:[]).forEach(e=>e?.player&&a(e.player,e.team,e.pos,null)),i}(i,n.playerLogs,n.lastmeeting,n.streaks);return on={...n,week:n.slate?.week||16,season:n.slate?.season||2026,games:r,players:i,gamesById:a,gameByTeam:o,playersByName:s,playersByGame:c,snapshotLines:l,streaksByPlayerMarket:d,streaksByPlayer:f,lockerItemsByPlayer:m,practiceByPlayer:g,playerIndex:v}}function ln(e){switch(e){case`Manual`:return`Manual`;case`CSV`:return`CSV`;case`Odds API`:return`Odds API`;case`Snapshot`:return`Week 16 Snapshot`;default:return`Model Only (No Book Line)`}}function un(e){switch(e){case`Manual`:case`CSV`:return`badge-cyan`;case`Odds API`:return`badge-emerald`;case`Snapshot`:return`badge-gold`;default:return`badge-dim`}}function dn(e,t,n,{activeOnly:r=!1}={}){let i=C(),a=String(t||``).toLowerCase(),o=new Map;for(let t of e.snapshotLines)t.player.toLowerCase()===a&&t.market===n&&o.set(t.book.toLowerCase(),t);for(let e of i.userLines)e.player.toLowerCase()===a&&e.market===n&&o.set(e.book.toLowerCase(),e);let s=[...o.values()];return r&&(s=s.filter(e=>oe(e.book))),s}function er(e,t,r){let i=t?.stats?.[r];if(!i)return null;let a=dn(e,t.name,r,{activeOnly:!0}),o=dn(e,t.name,r,{activeOnly:!1}),s=null,l=null;for(let e of a){let t=u(i,e.line);if(t!=null&&Number.isFinite(e.overOdds)){let r=c(t,e.overOdds);(!s||r>s.ev)&&(s={side:`over`,line:e.line,odds:e.overOdds,book:e.book,source:e.source,trueProb:t,impliedProb:n(e.overOdds),ev:r})}if(e.underOdds!=null&&Number.isFinite(e.underOdds)&&r!==`anytime_td`){let t=d(i,e.line,`under`);if(t!=null){let r=c(t,e.underOdds);(!l||r>l.ev)&&(l={side:`under`,line:e.line,odds:e.underOdds,book:e.book,source:e.source,trueProb:t,impliedProb:n(e.underOdds),ev:r})}}}let f=null;f=s&&l?s.ev>=l.ev?s:l:s||l;let p=Number(i.mean??0),m=Number(i.p50??p);if(!f){let e=r===`anytime_td`?.5:Math.max(.5,Math.floor(m)+.5);return{player:t,market:r,statObj:i,mean:p,median:m,hasBookLine:!1,allLines:o,activeLines:a,best:{side:`over`,line:e,odds:null,book:`Model Only`,source:`Model Only`,trueProb:u(i,e)??.5,impliedProb:null,ev:null},bestOver:null,bestUnder:null}}return{player:t,market:r,statObj:i,mean:p,median:m,hasBookLine:!0,allLines:o,activeLines:a,best:f,bestOver:s,bestUnder:l}}function tr(e,{marketFilter:t=`all`,bookFilter:n=`all`,evOnly:r=!1,query:i=``,limit:a=60}={}){let o=t===`all`?[`pass_yds`,`rush_yds`,`rec_yds`,`receptions`,`anytime_td`]:[t],s=String(i||``).trim().toLowerCase(),c=[];for(let t of e.players)if(!s||t.name.toLowerCase().includes(s)||t.team.toLowerCase().includes(s)||t.opp.toLowerCase().includes(s)||t.game.toLowerCase().includes(s))for(let i of o){let a=er(e,t,i);if(a&&!(i===`pass_yds`&&a.mean<120)&&!(i===`rush_yds`&&a.mean<18)&&!(i===`rec_yds`&&a.mean<22)&&!(i===`receptions`&&a.mean<2.2)&&!(i===`anytime_td`&&a.mean<.22)){if(n&&n!==`all`){if(n===`model_only`){if(a.hasBookLine)continue}else if(!a.allLines.find(e=>e.book.toLowerCase()===n.toLowerCase()))continue}r&&(!a.hasBookLine||(a.best.ev??-1)<=0)||c.push(a)}}return c.sort((e,t)=>e.hasBookLine===t.hasBookLine?e.hasBookLine&&t.hasBookLine?(t.best.ev??-9)-(e.best.ev??-9):t.mean-e.mean:e.hasBookLine?-1:1),c.slice(0,a)}function nr(e,t=[]){if(!e)return[];if(Array.isArray(e.logs))return e.logs.map(e=>{let t=Number(e.py)||0,n=Number(e.ptd)||0,r=Number(e.int)||0,i=Number(e.ry)||0,a=Number(e.rtd)||0,o=Number(e.rec)||0,s=Number(e.recy)||0,c=Number(e.rectd)||0,l=t*.04+n*4-r*2+i*.1+a*6+o*1+s*.1+c*6;return{w:Number(e.w)||0,t:e.t||``,opp:e.opp||``,cmp:Number(e.cmp)||0,att:Number(e.att)||0,py:t,ptd:n,int:r,sacks:Number(e.sacks)||0,car:Number(e.car)||0,ry:i,rtd:a,tgt:Number(e.tgt)||0,rec:o,recy:s,rectd:c,ppr:e.ppr==null?Number(l.toFixed(2)):Number(e.ppr)}}).sort((e,t)=>t.w-e.w);if(Array.isArray(e.log)&&t.length>0){let n=Object.fromEntries(t.map((e,t)=>[e,t])),r=(e,t)=>e[n[t]];return e.log.map(e=>{let t=Number(r(e,`pass_yds`))||0,n=Number(r(e,`pass_td`))||0,i=Number(r(e,`int`))||0,a=Number(r(e,`rush_yds`))||0,o=Number(r(e,`rush_td`))||0,s=Number(r(e,`rec`))||0,c=Number(r(e,`rec_yds`))||0,l=Number(r(e,`rec_td`))||0,u=t*.04+n*4-i*2+a*.1+o*6+s*1+c*.1+l*6;return{w:Number(r(e,`week`))||0,t:String(r(e,`team`)||``),opp:String(r(e,`opp`)||``),cmp:Number(r(e,`cmp`))||0,att:Number(r(e,`att`))||0,py:t,ptd:n,int:i,sacks:Number(r(e,`sacks`))||0,car:Number(r(e,`car`))||0,ry:a,rtd:o,tgt:Number(r(e,`tgt`))||0,rec:s,recy:c,rectd:l,ppr:Number(u.toFixed(2))}}).sort((e,t)=>t.w-e.w)}return[]}function rr(e,t,r=``){let i=function(e,t,n){let r=T(t),i=e?.playerIndex?.byName.get(r)||[];if(!i.length)return null;if(n){let e=i.find(e=>e.team===n);if(e)return e}return i.find(e=>e.slate)||i[0]}(e,t,r),a=i?.slate||null,o=a?.name||i?.name||String(t||``).trim(),s=T(o),c=a?.team||i?.team||r||``,l=function(e,t,n){let r=T(t),i=e?.playerIndex?.logsByName.get(r)||[];if(!i.length)return null;if(n){let e=i.find(e=>(e.teams||[]).includes(n));if(e)return e}return i[0]}(e,o,c),u=a?.pos||i?.pos||l?.pos||``,d=c||l?.teams?.[l.teams.length-1]||l?.team||``,f=a?.game&&e.gamesById?.get(a.game)||null;!f&&d&&(f=e.gameByTeam?.get(d)||null);let p=a?.opp||(f?f.away===d?f.home:f.home===d?f.away:``:``),m=nr(l,e.playerIndex?.logCols||[]),h=function(e){if(!e.length)return null;let t=e=>{let t=e.length||1,n=t=>e.reduce((e,n)=>e+(Number(n[t])||0),0),r=n(`cmp`),i=n(`att`),a=n(`py`),o=n(`ptd`),s=n(`int`),c=n(`car`),l=n(`ry`),u=n(`rtd`),d=n(`tgt`),f=n(`rec`),p=n(`recy`),m=n(`rectd`),h=n(`ppr`);return{games:e.length,cmpPg:r/t,attPg:i/t,cmpPct:i>0?r/i:0,pyPg:a/t,ptdTotal:o,ptdPg:o/t,intTotal:s,carPg:c/t,ryPg:l/t,rtdTotal:u,tgtPg:d/t,recPg:f/t,recyPg:p/t,rectdTotal:m,skillTd:u+m,pprPg:h/t}};return{season:t(e),l3:t(e.slice(0,3))}}(m),g=(e.streaksByPlayer?.get(s)||[]).filter(e=>!d||!e.team||e.team===d).slice().sort((e,t)=>(t.streak??0)-(e.streak??0)),_=e.lockerItemsByPlayer?.get(s)||[],v=e.practiceByPlayer?.get(s)||null,y=[];if(a){let t=u===`QB`?[`pass_yds`,`rush_yds`,`anytime_td`]:u===`RB`?[`rush_yds`,`rec_yds`,`receptions`,`anytime_td`]:[`rec_yds`,`receptions`,`rush_yds`,`anytime_td`];for(let n of t){let t=er(e,a,n);t&&(n===`pass_yds`&&t.mean<25||n===`rush_yds`&&t.mean<6||n===`rec_yds`&&t.mean<8||n===`receptions`&&t.mean<.8||n===`anytime_td`&&t.mean<.05||y.push(t))}}else for(let t of[`pass_yds`,`rush_yds`,`rec_yds`,`receptions`,`anytime_td`]){let r=dn(e,o,t,{activeOnly:!1});r.length>0&&y.push({player:{name:o,team:d,opp:p,pos:u,game:f?.id||``},market:t,statObj:null,mean:null,median:null,hasBookLine:!0,allLines:r,activeLines:r.filter(e=>oe(e.book)),best:{side:`over`,line:r[0].line,odds:r[0].overOdds,book:r[0].book,source:r[0].source,trueProb:null,impliedProb:n(r[0].overOdds),ev:null}})}return{name:o,team:d,opp:p,pos:u,gameId:f?.id||a?.game||``,game:f,headshot:l?.headshot||null,slate:a,logs:m,logSummary:h,streaks:g,lockerItems:_,practice:v,marketEvals:y}}function ir(e,t,n=10){let r=String(t||``).trim().toLowerCase();if(!r)return[];let i=new Set,a=[];for(let t of e.players||[])if(t.name.toLowerCase().includes(r)||(t.team||``).toLowerCase().includes(r)||(t.pos||``).toLowerCase()===r){let e=T(t.name);if(i.has(e))continue;if(i.add(e),a.push({name:t.name,team:t.team,pos:t.pos,game:t.game,opp:t.opp,injury:t.injury_status||null}),a.length>=n)return a}for(let t of e.playerIndex?.byName?.values()||[]){let o=t.find(e=>e.slate)||t[0];if(o?.name&&(o.name.toLowerCase().includes(r)||(o.team||``).toLowerCase().includes(r))){let t=T(o.name);if(i.has(t))continue;i.add(t);let r=o.team?e.gameByTeam?.get(o.team):null;if(a.push({name:o.name,team:o.team||``,pos:o.pos||``,game:r?.id||``,opp:r?r.away===o.team?r.home:r.away:``,injury:null}),a.length>=n)return a}}return a}function ar(e){let t={pass_yds:`pass_yds`,"pass yds":`pass_yds`,passing_yards:`pass_yds`,"passing yards":`pass_yds`,rush_yds:`rush_yds`,"rush yds":`rush_yds`,rushing_yards:`rush_yds`,"rushing yards":`rush_yds`,rec_yds:`rec_yds`,"rec yds":`rec_yds`,receiving_yards:`rec_yds`,"receiving yards":`rec_yds`,receptions:`receptions`,rec:`receptions`,anytime_td:`anytime_td`,"anytime td":`anytime_td`,atd:`anytime_td`,td:`anytime_td`},n=[],r=String(e||``).split(/\r?\n/).map(e=>e.trim()).filter(Boolean);for(let e of r){if(/^player\s*,/i.test(e))continue;let r=e.split(`,`).map(e=>e.trim().replace(/^"|"$/g,``));if(r.length<5)continue;let[i,a,o,s,c,l]=r,u=t[a.toLowerCase()]||a.toLowerCase(),d=Number(s),f=Number(c),p=l!==void 0&&l!==``?Number(l):null;i&&Number.isFinite(d)&&Number.isFinite(f)&&n.push({player:i,market:u,book:w(o),line:d,overOdds:f,underOdds:Number.isFinite(p)?p:null,source:`CSV`})}return n}var or=`player,market,book,line,over_odds,under_odds
C.J. Stroud,pass_yds,DraftKings,229.5,-112,-112
Jakobi Meyers,rec_yds,FanDuel,46.5,-110,-114
Christian McCaffrey,rush_yds,BetMGM,68.5,-115,-105
Jordan Love,pass_yds,Caesars Sportsbook,236.5,-110,-110
Ja'Marr Chase,receptions,ESPN Bet,6.5,-118,-108`;async function sr(e,t=[]){let n=String(e||``).trim();if(!n)throw Error(`Enter your own The Odds API v4 key first.`);let r=t.map(e=>e.apiKey).filter(Boolean).join(`,`),i=new URLSearchParams({apiKey:n,regions:`us`,markets:`h2h,spreads,totals`,oddsFormat:`american`});r&&i.set(`bookmakers`,r);let a=`https://api.the-odds-api.com/v4/sports/americanfootball_nfl/odds/?${i.toString()}`,o=await fetch(a);if(!o.ok){let e=`Odds API returned HTTP ${o.status}`;try{let t=await o.json();t?.message&&(e=t.message)}catch{}throw Error(e)}let s=await o.json();if(!Array.isArray(s))throw Error(`Unexpected response from The Odds API.`);let c=[],l=o.headers.get(`x-requests-remaining`);for(let e of s.slice(0,4))try{let t=new URLSearchParams({apiKey:n,regions:`us`,markets:`player_pass_yds,player_rush_yds,player_reception_yds,player_receptions,player_anytime_td`,oddsFormat:`american`});r&&t.set(`bookmakers`,r);let i=await fetch(`https://api.the-odds-api.com/v4/sports/americanfootball_nfl/events/${e.id}/odds?${t.toString()}`);if(i.ok){let e=await i.json(),t={player_pass_yds:`pass_yds`,player_rush_yds:`rush_yds`,player_reception_yds:`rec_yds`,player_receptions:`receptions`,player_anytime_td:`anytime_td`};for(let n of e.bookmakers||[]){let e=w(n.title||n.key);for(let r of n.markets||[]){let n=t[r.key];if(!n)continue;let i=new Map;for(let e of r.outcomes||[]){let t=e.description||e.name;if(!t)continue;i.has(t)||i.set(t,{line:e.point??.5,overOdds:null,underOdds:null});let r=i.get(t);n===`anytime_td`||String(e.name).toLowerCase()===`over`||String(e.name).toLowerCase()===`yes`?(r.overOdds=e.price,e.point!=null&&(r.line=e.point)):String(e.name).toLowerCase()===`under`&&(r.underOdds=e.price)}for(let[t,r]of i.entries())r.overOdds!=null&&c.push({player:t,market:n,book:e,line:r.line,overOdds:r.overOdds,underOdds:r.underOdds,source:`Odds API`})}}}}catch{}return{eventsCount:s.length,importedLines:c,remaining:l}}var cr={data:null,re:null,lookup:null};function lr(e){return e.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`)}var ur=new Set([`A`,`BUTTON`,`INPUT`,`SELECT`,`TEXTAREA`,`SCRIPT`,`STYLE`,`OPTION`,`DATALIST`,`LABEL`]);function dr(e,t){if(t.length<2)return t[0]?.team||``;let n=e.parentElement;for(let e=0;n&&e<4;e++,n=n.parentElement){let e=n.textContent||``;for(let n of t)if(n.team&&RegExp(`(^|[^A-Z])`+n.team+`([^A-Z]|$)`).test(e))return n.team}return``}function ei(e,t,n){if(!e||!t?.playerIndex)return;let{re:r,lookup:i}=function(e){if(cr.data===e&&cr.re)return cr;let t=new Map;for(let[n,r]of e.playerIndex?.byName||[]){let e=r.find(e=>e.slate)?.name||r[0]?.name;!e||e.length<5||!/\s/.test(e)||t.set(n,r)}let n=new Set;for(let e of t.values())e.forEach(e=>e.name&&n.add(e.name));let r=[...n].sort((e,t)=>t.length-e.length);return cr={data:e,re:r.length?RegExp(`(^|[^\\p{L}\\p{N}])(`+r.map(lr).join(`|`)+`)(?![\\p{L}\\p{N}])`,`gu`):null,lookup:t}}(t);if(!r)return;let a=document.createTreeWalker(e,NodeFilter.SHOW_TEXT,{acceptNode(t){let n=t.nodeValue;if(!n||n.trim().length<5)return NodeFilter.FILTER_REJECT;let r=t.parentElement;for(;r&&r!==e.parentElement;){if(ur.has(r.tagName)||r.classList.contains(`player-link`)||r.hasAttribute(`data-no-link`)||r.isContentEditable)return NodeFilter.FILTER_REJECT;r=r.parentElement}return NodeFilter.FILTER_ACCEPT}}),o=[],s;for(;s=a.nextNode();)o.push(s);for(let e of o){let t=e.nodeValue;if(r.lastIndex=0,!r.test(t))continue;r.lastIndex=0;let n=document.createDocumentFragment(),a=0,o;for(;(o=r.exec(t))!==null;){let r=o.index+o[1].length,s=i.get(T(o[2]));if(!s)continue;r>a&&n.append(document.createTextNode(t.slice(a,r)));let c=document.createElement(`span`);c.className=`player-link`,c.setAttribute(`role`,`link`),c.setAttribute(`tabindex`,`0`),c.dataset.player=o[2];let l=dr(e,s);l&&(c.dataset.playerTeam=l),c.textContent=o[2],n.append(c),a=r+o[2].length}a<t.length&&n.append(document.createTextNode(t.slice(a))),e.parentNode&&e.parentNode.replaceChild(n,e)}e.querySelectorAll(`.player-link`).forEach(e=>{if(e.dataset.bound)return;e.dataset.bound=`1`;let t=t=>{t.preventDefault(),t.stopPropagation();let r=e.dataset.player||e.getAttribute(`data-open-player`)||e.textContent?.trim()||``;r&&n(r,e.dataset.playerTeam||``)};e.addEventListener(`click`,t),e.addEventListener(`keydown`,e=>{(e.key===`Enter`||e.key===` `)&&t(e)})})}var ti=`kong_audio_muted_v1`,ni={dino:`./audio/dino-dna.m4a`,warroom:`./audio/warroom-shout.m4a`,locker:`./audio/locker-room.m4a`};typeof window<`u`&&(window.__soundPlays=window.__soundPlays||{dino:0,warroom:0,locker:0});var ri=!1;try{ri=localStorage.getItem(ti)===`1`}catch{ri=!1}var ii={};function ai(e){if(typeof Audio>`u`)return null;if(!ii[e]){let t=new Audio(ni[e]);t.preload=`auto`,ii[e]=t}return ii[e]}function oi(e){if(ri)return!1;typeof window<`u`&&(window.__soundPlays=window.__soundPlays||{dino:0,warroom:0,locker:0},window.__soundPlays[e]=(window.__soundPlays[e]||0)+1);try{let t=ai(e);if(!t)return!0;t.currentTime=0;let n=t.play();return n&&typeof n.catch==`function`&&n.catch(()=>{}),!0}catch{return!1}}function si(){return oi(`dino`)}function ci(){return oi(`warroom`)}function li(){return oi(`locker`)}function ui(){return ri}function di(e){ri=!!e;try{localStorage.setItem(ti,ri?`1`:`0`)}catch{}return ri&&Object.values(ii).forEach(e=>{try{e.pause(),e.currentTime=0}catch{}}),ri}function E(e){return String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`)}function D(e){let t=document.getElementById(`toast-container`);t||(t=document.createElement(`div`),t.id=`toast-container`,t.className=`toast-container`,document.body.appendChild(t));let n=document.createElement(`div`);n.className=`toast`,n.textContent=e,t.appendChild(n),setTimeout(()=>{n.style.opacity=`0`,n.style.transition=`opacity 0.25s`,setTimeout(()=>n.remove(),260)},2400)}function ea(e){let n=Number(e?.starting)||1e3,r=Number(e?.unitSize)||25,i=Array.isArray(e?.picks)?e.picks:[],a=0,o=0,s=0,c=0,l=0,u=0;for(let e of i){let n=Number(e.stake)||0,r=t(e.odds);e.result===`win`?(a++,l+=n,u+=n*(r-1)):e.result===`loss`?(o++,l+=n,u-=n):e.result===`push`?s++:c++}let d=n+u,f=r>0?u/r:0,p=l>0?u/l:0,m=a+o,h=m>0?a/m:0;return{starting:n,unitSize:r,balance:d,netProfit:u,netUnits:f,roi:p,winRate:h,wins:a,losses:o,pushes:s,pending:c,totalPicks:i.length}}function ta(e,t=480,n=.78){return new Promise((r,i)=>{if(!e||!e.type.startsWith(`image/`)){i(Error(`Please choose an image file.`));return}let a=new FileReader;a.onerror=()=>i(Error(`Failed to read image.`)),a.onload=()=>{let e=new Image;e.onerror=()=>i(Error(`Invalid image format.`)),e.onload=()=>{let{width:a,height:o}=e;(a>t||o>t)&&(a>=o?(o=Math.round(o*t/a),a=t):(a=Math.round(a*t/o),o=t));let s=document.createElement(`canvas`);s.width=a,s.height=o,s.getContext(`2d`).drawImage(e,0,0,a,o);try{r(s.toDataURL(`image/jpeg`,n))}catch(e){i(e)}},e.src=a.result},a.readAsDataURL(e)})}function O(e){let t=Number(e)||0;return`${t<0?`-`:``}$${Math.abs(t).toLocaleString(`en-US`,{minimumFractionDigits:2,maximumFractionDigits:2})}`}function k(e,t=``){let n=String(e||``).trim();return n?`<button type="button" class="${E(t?`player-link ${t}`:`player-link`)}" data-open-player="${E(n)}">${E(n)}</button>`:``}var A={player:``,market:``,line:null,odds:-110},na={...y,pass_td:`Pass TD`,completions:`Completions`,pass_att:`Pass Att`,interceptions:`INT`,rush_att:`Rush Att`,rush_rec_yds:`Rush+Rec Yds`,rec_td:`Rec TD`};function ra(e,t){let{data:n}=t,r=n.players.slice().sort((e,t)=>e.name.localeCompare(t.name));A.player&&r.some(e=>e.name===A.player)||(A.player=r[0]?.name||``);let l=r.find(e=>e.name===A.player),d=l?Object.keys(l.stats||{}):[];d.includes(A.market)||(A.market=d[0]||``);let f=l?.stats?.[A.market];A.line==null&&f&&(A.line=A.market===`anytime_td`?.5:Math.floor(Number(f.p50??f.mean??0))+.5);let p=f?u(f,A.line):null,m=p==null?null:1-p,h=Number(A.odds);e.innerHTML=`
    <div class="stack-lg">
      <div class="row-between nav-row"><button class="btn btn-ghost btn-sm back-btn" data-nav-back>← Back</button></div>
      <section class="card stack">
        <div class="section-head"><div><h2 class="section-title">Calculator</h2><div class="section-sub">Hit odds and fair price for any line</div></div></div>
        <div class="field"><label>Player</label>
          <select class="select" id="calc-player">${r.map(e=>`<option value="${E(e.name)}" ${e.name===A.player?`selected`:``}>${E(e.name)} · ${E(e.pos)} ${E(e.team)}</option>`).join(``)}</select>
        </div>
        <div class="form-row">
          <div class="field"><label>Market</label>
            <select class="select" id="calc-market">${d.map(e=>`<option value="${E(e)}" ${e===A.market?`selected`:``}>${E(na[e]||e)}</option>`).join(``)}</select>
          </div>
          <div class="field"><label>Line</label><input class="input" id="calc-line" type="number" step="0.5" value="${A.line??``}" /></div>
          <div class="field"><label>Odds</label><input class="input" id="calc-odds" type="number" value="${E(A.odds)}" /></div>
        </div>
      </section>
      <section class="kpi-grid">
        <div class="kpi-tile"><div class="kpi-label">Over ${E(A.line??``)} hits</div><div class="kpi-value text-emerald">${p==null?`—`:o(p)}</div><div class="kpi-sub">Fair ${p==null?`—`:a(i(p))}</div></div>
        <div class="kpi-tile"><div class="kpi-label">Under ${E(A.line??``)} hits</div><div class="kpi-value text-cyan">${m==null?`—`:o(m)}</div><div class="kpi-sub">Fair ${m==null?`—`:a(i(m))}</div></div>
        <div class="kpi-tile"><div class="kpi-label">Over EV at ${a(h)}</div><div class="kpi-value ${p!=null&&c(p,h)>=0?`text-emerald`:`text-crimson`}">${p==null?`—`:s(c(p,h))}</div><div class="kpi-sub">Model mean ${f?.mean==null?`—`:Number(f.mean).toFixed(1)}</div></div>
        <div class="kpi-tile"><div class="kpi-label">Under EV at ${a(h)}</div><div class="kpi-value ${m!=null&&c(m,h)>=0?`text-emerald`:`text-crimson`}">${m==null?`—`:s(c(m,h))}</div><div class="kpi-sub">Median ${f?.p50==null?`—`:Number(f.p50).toFixed(1)}</div></div>
      </section>
      ${l?`<div class="row"><button class="btn btn-sm" data-calc-stats="${E(l.name)}" data-calc-team="${E(l.team)}">${E(l.name)} stats &amp; game log →</button></div>`:``}
    </div>
  `;let g=()=>ra(e,t);e.querySelector(`#calc-player`)?.addEventListener(`change`,e=>{A.player=e.target.value,A.market=``,A.line=null,g()}),e.querySelector(`#calc-market`)?.addEventListener(`change`,e=>{A.market=e.target.value,A.line=null,g()}),e.querySelector(`#calc-line`)?.addEventListener(`change`,e=>{A.line=Number(e.target.value),g()}),e.querySelector(`#calc-odds`)?.addEventListener(`change`,e=>{A.odds=Number(e.target.value)||-110,g()}),e.querySelector(`[data-calc-stats]`)?.addEventListener(`click`,e=>t.openPlayer(e.currentTarget.dataset.calcStats,e.currentTarget.dataset.calcTeam))}var ia=``,aa=`all`,oa=`all`,sa=!1;function ca(e={}){e.searchQuery!==void 0&&(ia=e.searchQuery),e.marketFilter!==void 0&&(aa=e.marketFilter),e.bookFilter!==void 0&&(oa=e.bookFilter),e.evOnly!==void 0&&(sa=!!e.evOnly)}function la(e,t){let{data:n,navigate:r}=t,i=C(),c=i.sportsbooks.filter(e=>e.active),l=tr(n,{marketFilter:aa,bookFilter:oa,evOnly:sa,query:ia,limit:60}),u=ia.trim().toLowerCase(),d=u?n.games.filter(e=>e.id.toLowerCase().includes(u)||e.away.toLowerCase().includes(u)||e.home.toLowerCase().includes(u)):[];e.innerHTML=`
    <div class="stack-lg">
      <div class="section-head" style="margin-bottom:0;">
        <div>
          <h2 class="section-title">🃏 The Card · Prop Board</h2>
          <div class="section-sub">Best lines across ${c.length} active books + Week ${E(n.week)} Snapshot · tap any player for stats &amp; logs</div>
        </div>
        <button class="btn btn-ghost btn-xs" data-nav-books>📚 Books (${c.length})</button>
      </div>

      <section class="stack" style="gap:10px;">
        <input
          id="board-search-input"
          class="input"
          type="search"
          placeholder="Search player or game"
          value="${E(ia)}"
        />

        <div class="pill-row">
          <button class="pill-btn ${aa===`all`?`active`:``}" data-mfilter="all">All Markets</button>
          ${v.map(e=>`<button class="pill-btn ${aa===e.id?`active`:``}" data-mfilter="${e.id}">${E(e.label)}</button>`).join(``)}
        </div>

        <div class="row" style="flex-wrap:wrap;">
          <select id="board-book-filter" class="select" style="flex:1;min-width:170px;">
            <option value="all" ${oa===`all`?`selected`:``}>All Active Sportsbooks</option>
            ${i.sportsbooks.map(e=>`<option value="${E(e.name)}" ${oa===e.name?`selected`:``}>${E(e.name)}${e.active?``:` (inactive)`}</option>`).join(``)}
            <option value="model_only" ${oa===`model_only`?`selected`:``}>Model Projection Only</option>
          </select>
          <button type="button" class="toggle-chip ${sa?`active`:``}" id="board-ev-toggle">
            ${sa?`✓`:`+`} +EV Only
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
              <div class="card row-between" style="cursor:pointer;" data-open-game="${E(e.id)}">
                <div>
                  <div class="row">
                    <span class="team-pill">${E(e.away)}</span>
                    <span class="dim">@</span>
                    <span class="team-pill">${E(e.home)}</span>
                  </div>
                  <div class="muted" style="font-size:12px;margin-top:6px;">${E(e.kickoff_ct||e.date||``)}</div>
                </div>
                <div style="text-align:right;">
                  <div class="badge badge-gold">${E(e.spread_label||(e.kong_spread==null?`Model`:`Kong ${e.kong_spread>0?`+`:``}${e.kong_spread}`))}</div>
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
          ${ia||aa!==`all`||oa!==`all`||sa?`<button class="btn btn-ghost btn-xs" id="board-clear-filters">Reset Filters</button>`:``}
        </div>

        ${l.length===0?`<div class="empty-state"><div class="empty-ico">🔍</div><div>No matching props found with your current filters.</div></div>`:`
          <div class="grid-2">
            ${l.map((e,t)=>{let n=e.best.ev,r=n==null?`dim`:n>=0?`text-emerald`:`text-crimson`;return`
                <article class="card stack" style="gap:9px;">
                  <div class="row-between">
                    <div>
                      <div style="font-weight:800;font-size:15px;">
                        ${k(e.player.name)}
                        <span class="muted" style="font-size:12px;font-weight:600;">${E(e.player.pos)} · ${E(e.player.team)}</span>
                      </div>
                      <div class="dim" style="font-size:11.5px;">${E(e.player.game)} · ${E(y[e.market]||e.market)}</div>
                    </div>
                    <span class="badge ${un(e.best.source)}">${E(ln(e.best.source))}</span>
                  </div>

                  <div class="card-inner row-between">
                    <div>
                      <div style="font-size:14px;font-weight:800;color:var(--gold);">
                        ${e.best.side===`under`?`U`:`O`} ${e.best.line}
                        <span class="mono" style="color:var(--text);font-size:13px;">${e.best.odds==null?`No Book Odds`:a(e.best.odds)}</span>
                      </div>
                      <div class="muted" style="font-size:11.5px;">
                        ${e.hasBookLine?`Best: ${E(e.best.book)}`:`Model Projection Only`}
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
                    <button class="btn btn-ghost btn-xs" data-open-game="${E(e.player.game)}">Matchup Detail →</button>
                    <button class="btn btn-primary btn-xs" data-add-prop="${t}">+ Slip</button>
                  </div>
                </article>
              `}).join(``)}
          </div>
        `}
      </section>
    </div>
  `,e.querySelector(`#board-search-input`)?.addEventListener(`input`,n=>{ia=n.target.value;let r=n.target.selectionStart;la(e,t);let i=e.querySelector(`#board-search-input`);i&&(i.focus(),r!=null&&i.setSelectionRange(r,r))}),e.querySelectorAll(`[data-mfilter]`).forEach(n=>{n.addEventListener(`click`,()=>{aa=n.dataset.mfilter,la(e,t)})}),e.querySelector(`#board-book-filter`)?.addEventListener(`change`,n=>{oa=n.target.value,la(e,t)}),e.querySelector(`#board-ev-toggle`)?.addEventListener(`click`,()=>{sa=!sa,la(e,t)}),e.querySelector(`#board-clear-filters`)?.addEventListener(`click`,()=>{ia=``,oa=aa=`all`,sa=!1,la(e,t)}),e.querySelector(`[data-nav-books]`)?.addEventListener(`click`,()=>{r(`lines`,{sub:`books`})}),e.querySelectorAll(`[data-open-game]`).forEach(e=>{e.addEventListener(`click`,()=>{r(`matchups`,{gameId:e.dataset.openGame,gameSubTab:`props`})})}),e.querySelectorAll(`[data-add-prop]`).forEach(e=>{e.addEventListener(`click`,()=>{let n=l[Number(e.dataset.addProp)];n&&(D(de({player:n.player.name,team:n.player.team,game:n.player.game,market:n.market,side:n.best.side,line:n.best.line,odds:n.best.odds??-110,book:n.best.book,source:n.best.source,trueProb:n.best.trueProb,impliedProb:n.best.impliedProb,ev:n.best.ev})?`Added ${n.player.name} to Slip`:`Already in your Slip`),t.updateChrome())})})}var ua=`All`;function da(e){return e==null?``:e>0?`+`+e:String(e)}function eo(e){let t=e.prop||{};return t.stat===`anytime_td`?`Anytime TD`:(e.under_only?`UNDER `:`Over `)+t.line+` `+(t.label||t.stat)}function to(e,t){let{data:n}=t,r=n.matchups||{},i=r.edges||[],a=i.filter(e=>ua===`All`||e.pos===ua),o=(r.games||[]).filter(e=>a.some(t=>t.game===e.id));if(!i.length){e.innerHTML=`<div class="stack-lg"><div class="empty-state"><div class="empty-ico">🔥</div><div>Juicy Matchup data is not posted yet.</div></div></div>`;return}let s=a.slice(0,5).map(e=>`<button type="button" class="jm-top-row`+(e.under_only?` under`:``)+`" data-jm-jump="jm-`+(e.rank||0)+`"><b>`+Math.round(e.score)+`</b><span>`+E(e.player+` · `+eo(e))+`</span><em>`+E(String(e.game).replace(`@`,` @ `))+`</em></button>`).join(``),c=`<nav class="jm-jump" aria-label="Jump to game"><button type="button" class="jm-chip" data-jm-jump="jm-top5">🔥 Top 5</button>`+o.map((e,t)=>`<button type="button" class="jm-chip" data-jm-jump="jm-g-`+t+`">`+E(e.away+` @ `+e.home)+`</button>`).join(``)+`<button type="button" class="jm-chip" data-jm-top>↑ Top</button></nav>`,l=o.map((e,t)=>{let r=a.filter(t=>t.game===e.id);return`<div class="jm-game-head" id="jm-g-`+t+`">🏈 `+E(e.away+` @ `+e.home+(e.kickoff_ct?` · `+e.kickoff_ct:``)+` · O/U `+(e.total??`—`)+(e.spread_label?` · `+e.spread_label:``))+`</div><div class="jm-grid">`+r.map(e=>function(e,t){let n=t.prop||{},r=(t.factors||[]).map(e=>{let t=e.rank_tier||(e.bet_rank==null?null:e.bet_rank<=12?`good`:e.bet_rank<=22?`mid`:`bad`);return`<li class="`+(t===`good`?`good`:t===`bad`?`bad`:e.good===!0?`good`:e.good===!1?`meh`:``)+`"><b>`+E(e.label)+`</b><span>`+function(e){let t=e.rank_tier||(e.bet_rank==null?null:e.bet_rank<=12?`good`:e.bet_rank<=22?`mid`:`bad`),n=` `+(e.value||``),r=n.match(/(\(\d+(?:st|nd|rd|th)\s+out\s+of\s+32\))/i);if(r&&t){let e=n.indexOf(r[1]);return E(n.slice(0,e))+`<span class="jm-rk jm-rk-`+t+`">`+E(r[1])+`</span>`+E(n.slice(e+r[1].length))}return E(n)}(e)+`</span>`+(e.src?` <em>· `+E(e.src)+`</em>`:``)+`</li>`}).join(``),i=t.injuries||[],a=i.map(e=>{let n=e.side===`player`?`Player`:e.side===`opponent`?t.opp+` D`:t.team+` cast`;return`<div class="jm-irow"><span class="jm-ist `+(e.status===`out`?`out`:`q`)+`">`+(e.status===`out`?`OUT`:`Q`)+`</span><span> `+E(e.name+` (`+e.pos+`, `+e.role+`, `+n+`)`+(e.text?` — `+e.text:``))+`</span>`+(e.source?` <em>· `+E(e.source)+`</em>`:``)+`</div>`}).join(``),o=(n.other||[]).map(e=>`<span class="jm-alt">`+E(e.book+` `+(n.stat===`anytime_td`?``:e.line+` `)+da(e.price))+`</span>`).join(``);return`<article class="jm-card`+(t.under_only?` under`:``)+`" id="jm-`+(t.rank||0)+`"><div class="jm-head"><div class="jm-who"><strong class="jm-name">`+E(t.player)+`</strong><span class="jm-meta">`+E(t.team+` `+t.pos+` vs `+t.opp+(t.kickoff_ct?` · `+t.kickoff_ct:``))+`</span></div><div class="jm-score"><b>`+Math.round(t.score)+`</b><small>#`+E(t.rank)+`</small></div></div><div class="jm-prop"><span class="jm-side`+(t.under_only?` under`:``)+`">`+E(eo(t))+`</span><span class="jm-price">`+E((n.book||``)+` `+da(n.price))+`</span>`+o+(t.under_only?`<span class="jm-flag">UNDER ONLY — no over carries the edge</span>`:``)+(n.no_price_edge?`<span class="jm-flag">Matchup only — no sim edge at this price yet</span>`:``)+`</div>`+(t.flag?`<div class="jm-q">⚠️ `+E(t.flag)+`</div>`:``)+`<p class="jm-why">`+E(t.why||``)+`</p><ul class="jm-facts">`+r+`</ul><div class="jm-inj"><b>Injuries</b>`+(i.length?a:`<span class="jm-none"> No starters out on either side of this matchup.</span>`)+`</div>`+function(e,t){let n=function(e,t){let n=e.gamesById?.get(t.game),r=(e.matchups?.games||[]).find(e=>e.id===t.game);return n&&(n.weather||n.roof)?n:r&&(r.weather||r.roof)?r:n||r||null}(e,t);if(!n)return`<div class="jm-wx muted">Weather: not available yet</div>`;let r=String(n.roof||``).toLowerCase(),i=n.weather&&typeof n.weather==`object`?n.weather:null;if(/dome|indoor|closed/.test(r)||n.dome===!0&&!i)return`<div class="jm-wx muted">🏟️ Weather: `+(/indoor/.test(r)?`Indoor (retractable roof)`:`Dome`)+` — not a factor</div>`;if(/canopy/.test(r)&&!i)return`<div class="jm-wx muted">🏟️ Weather: Covered stadium (canopy roof) — not a factor</div>`;if(!i)return`<div class="jm-wx muted">Weather: forecast not available yet</div>`;let a=e=>e==null||e===``||isNaN(+e)?null:+e,o=a(i.temp_f),s=[a(i.wind_mph),a(i.wind_late_mph),a(i.wind_game_mph)].filter(e=>e!=null),c=s.length?Math.max(...s):a(n.wind_mph),l=[a(i.gust_mph),a(i.gust_late_mph)].filter(e=>e!=null),u=l.length?Math.max(...l):null,d=a(i.precip_probability),f=!!i.wet,p=[],m=[];o!=null&&m.push(Math.round(o)+`°F`),c!=null&&m.push(Math.round(c)+` mph wind`+(u!=null&&u>c?` (gusts `+Math.round(u)+`)`:``)),f?m.push(`wet conditions`):d!=null&&m.push(d>=30?Math.round(d)+`% precip`:d>0?Math.round(d)+`% precip chance`:`dry`),c!=null&&c>=15&&p.push(`wind`),(f||d!=null&&d>=30)&&p.push(`precip`),o!=null&&o<=32&&p.push(`cold`);let h=function(e){let t=e&&(e.checked_at||e.observed&&e.observed.observed_at);if(!t)return``;let n=new Date(t);if(isNaN(n))return``;let r=n.toLocaleTimeString(`en-US`,{hour:`numeric`,minute:`2-digit`,timeZone:`America/Chicago`}),i=n.toLocaleDateString(`en-US`,{weekday:`short`,timeZone:`America/Chicago`});return` (`+(e.observed&&e.observed.observed_at&&!e.checked_at?`observed`:`forecast`)+` `+i+` `+r+` CT)`}(i);if(!p.length)return`<div class="jm-wx muted">`+E(`☀️ Weather: Not a factor`+(m.length?` — `+m.join(`, `):``)+h)+`</div>`;let g=p.length===1&&p[0]===`cold`?`cold-weather handling`:function(e){let t=String((e&&e.prop||{}).stat||``);return/^pass|rec|reception/.test(t)?`passing game`:/rush/.test(t)?`ball security and footing`:/anytime_td/.test(t)?`scoring`:`passing/kicking`}(t);return`<div class="jm-wx factor">`+E(`⚠️ Weather factor: `+m.join(`, `)+` — impacts `+g+h)+`</div>`}(e,t)+`</article>`}(n,e)).join(``)+`</div>`}).join(``),u=Object.entries(r.sources||{}).map(([e,t])=>`<p>`+E(e.replace(/_/g,` `)+`: `+t)+`</p>`).join(``);e.innerHTML=`<div class="stack-lg jm"><div class="jm-intro"><h2>🔥 Juicy Matchup · Week `+E(r.week||n.week)+`</h2><p>Soft defenses, big roles, banged-up units. Ranked by matchup score (0–100). Overs lead; an UNDER is flagged in red. Info only — it does not move the Bet of the Slate or the War Room.</p>`+(r.injuries_updated_ct?`<p class="jm-stamp">`+E(`Injury desk `+r.injuries_updated_ct+(r.generated_at?` · `+function(e){if(!e)return``;let t=new Date(e);return isNaN(t)?String(e):`Updated `+t.toLocaleTimeString(`en-US`,{hour:`numeric`,minute:`2-digit`,timeZone:`America/Chicago`})+` CT`}(r.generated_at):``))+`</p>`:``)+`</div><div class="pill-row jm-pos">`+[`All`,`QB`,`RB`,`WR`,`TE`].map(e=>`<button class="pill-btn `+(ua===e?`active`:``)+`" data-jpos="`+e+`">`+e+`</button>`).join(``)+`</div>`+c+`<div class="jm-top" id="jm-top5"><h3>🔥 Top 5 `+(ua===`All`?`this week`:ua+`s`)+`</h3>`+s+`</div>`+l+`<footer class="jm-foot"><b>Where every number comes from</b>`+u+`<p>Risk: matchup scores rank spots, they do not guarantee a hit. Best price, right size, no chasing.</p></footer></div>`,e.querySelectorAll(`[data-jpos]`).forEach(n=>n.addEventListener(`click`,()=>{ua=n.dataset.jpos,to(e,t),window.scrollTo(0,0)})),e.querySelectorAll(`[data-jm-jump]`).forEach(e=>e.addEventListener(`click`,()=>{let t=document.getElementById(e.dataset.jmJump);t&&t.scrollIntoView({block:`start`,behavior:`smooth`})})),e.querySelector(`[data-jm-top]`)?.addEventListener(`click`,()=>window.scrollTo({top:0,behavior:`smooth`}))}var no=`books`,ro=``,io=``,ao=`kelly`,oo=``,so=!1,co=``;function lo(){return no}function uo(e){(e===`books`||e===`slip`)&&(no=e)}function es(e,t){let n=C();e.innerHTML=`
    <div class="stack-lg">
      <div class="segmented">
        <button class="seg-btn ${no===`books`?`active`:``}" data-lines-sub="books">
          📚 Sportsbooks &amp; Lines
        </button>
        <button class="seg-btn ${no===`slip`?`active`:``}" data-lines-sub="slip">
          🎟 Parlay &amp; Bet Slip (${n.slip.length})
        </button>
      </div>
      <div id="lines-sub-content"></div>
    </div>
  `,e.querySelectorAll(`[data-lines-sub]`).forEach(n=>{n.addEventListener(`click`,()=>{no=n.dataset.linesSub,es(e,t)})});let r=e.querySelector(`#lines-sub-content`);no===`books`?ts(r,e,t):ns(r,e,t)}function ts(e,n,r){let{data:i}=r,l=C(),d=ar(ro),f=function(e){let n=C(),r=new Map,i=t=>{let n=`${t.player.toLowerCase()}|${t.market}`;if(!r.has(n)){let i=e.playersByName.get(t.player.toLowerCase())||null;r.set(n,{key:n,player:i?.name||t.player,team:i?.team||t.team||``,game:i?.game||t.game||``,market:t.market,playerObj:i,linesByBook:new Map})}r.get(n).linesByBook.set(t.book.toLowerCase(),t)};for(let t of e.snapshotLines)i(t);for(let e of n.userLines)i(e);let a=[];for(let e of r.values()){let n=[...e.linesByBook.values()],r=n.filter(e=>oe(e.book)),i=e.playerObj?.stats?.[e.market]||null,o=null;for(let e of r){let n=i?u(i,e.line):null,r=n==null?null:c(n,e.overOdds),a=r??t(e.overOdds)-e.line*.01;(!o||a>o._score)&&(o={...e,trueProb:n,ev:r,_score:a})}a.push({...e,lines:n,activeLines:r,mean:i?.mean??null,bestOver:o,hasUserLine:n.some(e=>e.source!==`Snapshot`)})}return a.sort((e,t)=>{if(e.hasUserLine!==t.hasUserLine)return e.hasUserLine?-1:1;let n=e.bestOver?.ev??-99;return(t.bestOver?.ev??-99)-n}),a}(i),p=io.trim().toLowerCase(),m=p?f.filter(e=>e.player.toLowerCase().includes(p)||e.team.toLowerCase().includes(p)||(y[e.market]||e.market).toLowerCase().includes(p)):f,h=[...new Set(i.players.map(e=>e.name))].sort();e.innerHTML=`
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
              <button class="toggle-chip ${e.active?`active`:``}" data-toggle-book="${E(e.id)}">
                <span>${e.active?`✓`:`+`}</span>
                <span>${E(e.name)}</span>
              </button>
              ${e.custom?`<button class="btn btn-danger btn-xs" data-del-book="${E(e.id)}" title="Remove custom book">✕</button>`:``}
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
              <label>Player (searchable from Week ${E(i.week)} slate)</label>
              <input class="input" name="player" list="slate-players-datalist" placeholder="Type player name..." required />
              <datalist id="slate-players-datalist">
                ${h.map(e=>`<option value="${E(e)}"></option>`).join(``)}
              </datalist>
            </div>
            <div class="form-row">
              <div class="field">
                <label>Market</label>
                <select class="select" name="market">
                  ${v.map(e=>`<option value="${e.id}">${E(e.label)}</option>`).join(``)}
                </select>
              </div>
              <div class="field">
                <label>Sportsbook</label>
                <select class="select" name="book">
                  ${l.sportsbooks.map(e=>`<option value="${E(e.name)}">${E(e.name)}</option>`).join(``)}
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
          >${E(ro)}</textarea>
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
            value="${E(l.oddsApiKey)}"
          />
          <button class="btn btn-ghost btn-sm" id="btn-save-apikey">Save Key</button>
          <button class="btn btn-primary btn-sm" id="btn-fetch-oddsapi" ${so?`disabled`:``}>
            ${so?`Fetching...`:`⚡ Fetch NFL Odds`}
          </button>
        </div>
        ${co?`<div class="muted" style="font-size:12.5px;">${E(co)}</div>`:``}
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
            value="${E(io)}"
          />
        </div>

        ${l.userLines.length>0?`<div class="card-inner stack" style="gap:6px;">
                <div class="kpi-label">Your Saved Custom Lines (${l.userLines.length})</div>
                <div class="row-wrap">
                  ${l.userLines.slice(0,12).map(e=>`
                    <span class="badge badge-cyan">
                      ${E(e.player)} · ${E(y[e.market]||e.market)} ${e.line} (${a(e.overOdds)} ${E(e.book)} · ${E(e.source)})
                      <button type="button" data-del-uline="${E(e.id)}" style="border:none;background:none;color:#FCA5A5;font-weight:900;padding:0 2px;">✕</button>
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
                      ${k(e.player)} <span class="dim">${E(e.team)}</span>
                      <div class="dim" style="font-size:11px;">${E(y[e.market]||e.market)}</div>
                    </td>
                    <td class="mono">${e.mean==null?`—`:e.mean.toFixed(1)}</td>
                    <td class="mono">
                      ${n?`<strong class="text-gold">O ${n.line}</strong> ${a(n.overOdds)} <span class="dim">(${E(n.book)})</span>`:`<span class="dim">No Active Book</span>`}
                    </td>
                    <td class="mono ${r}" style="font-weight:800;">
                      ${n?.ev==null?`—`:`${o(n.trueProb)} · ${s(n.ev)}`}
                    </td>
                    <td>
                      <span class="badge ${un(n?.source)}">${E(ln(n?.source))}</span>
                    </td>
                    <td class="dim" style="font-size:11.5px;">
                      ${e.lines.map(e=>`${E(e.book)}: ${e.line} (${a(e.overOdds)})`).join(` · `)}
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
  `,e.querySelectorAll(`[data-toggle-book]`).forEach(e=>{e.addEventListener(`click`,()=>{re(e.dataset.toggleBook),es(n,r)})}),e.querySelectorAll(`[data-del-book]`).forEach(e=>{e.addEventListener(`click`,()=>{ae(e.dataset.delBook),D(`Custom sportsbook removed`),es(n,r)})}),e.querySelector(`#custom-book-form`)?.addEventListener(`submit`,e=>{e.preventDefault();let t=ie(new FormData(e.target).get(`bookName`));t&&(D(`Added ${t.name}`),es(n,r))}),e.querySelector(`#manual-line-form`)?.addEventListener(`submit`,e=>{e.preventDefault();let t=new FormData(e.target),a=se({player:t.get(`player`),market:t.get(`market`),book:t.get(`book`),line:t.get(`line`),overOdds:t.get(`overOdds`),underOdds:t.get(`underOdds`),source:`Manual`});if(a){let e=i.playersByName.get(a.player.toLowerCase())?.stats?.[a.market],t=e?c(u(e,a.line),a.overOdds):null;D(t==null?`Saved Manual line for ${a.player}`:`Saved ${a.player} (${s(t)} EV at ${a.book})`),es(n,r)}});let g=e.querySelector(`#csv-import-text`);g?.addEventListener(`input`,()=>{ro=g.value;let t=ar(ro).length,n=e.querySelector(`#csv-preview-count`),r=e.querySelector(`#btn-import-csv`);n&&(n.textContent=`${t} valid line${t===1?``:`s`} ready`,n.className=`badge ${t>0?`badge-emerald`:`badge-dim`}`),r&&(r.disabled=t===0)}),e.querySelector(`#btn-load-sample-csv`)?.addEventListener(`click`,()=>{ro=or,ts(e,n,r)}),e.querySelector(`#csv-file-input`)?.addEventListener(`change`,t=>{let i=t.target.files?.[0];if(!i)return;let a=new FileReader;a.onload=()=>{ro=String(a.result||``),ts(e,n,r)},a.readAsText(i)}),e.querySelector(`#btn-import-csv`)?.addEventListener(`click`,()=>{let e=ce(ar(ro));ro=``,D(`Imported ${e} CSV lines`),es(n,r)}),e.querySelector(`#btn-save-apikey`)?.addEventListener(`click`,()=>{ue(e.querySelector(`#odds-api-key-input`)?.value||``),D(`Odds API key saved locally on this device`)}),e.querySelector(`#btn-fetch-oddsapi`)?.addEventListener(`click`,async()=>{let t=e.querySelector(`#odds-api-key-input`)?.value||``;ue(t),so=!0,co=`Contacting The Odds API v4...`,ts(e,n,r);try{let e=await sr(t,C().sportsbooks.filter(e=>e.active)),n=ce(e.importedLines);co=`Found ${e.eventsCount} NFL events; imported ${n} player prop lines labeled "Odds API"${e.remaining?` (${e.remaining} API requests left)`:``}.`,D(`Imported ${n} Odds API lines`)}catch(e){co=`Error: ${e.message}`,D(e.message)}finally{so=!1,ts(e,n,r)}}),e.querySelectorAll(`[data-del-uline]`).forEach(t=>{t.addEventListener(`click`,()=>{le(t.dataset.delUline),D(`Line deleted`),ts(e,n,r)})}),e.querySelector(`#line-table-search`)?.addEventListener(`input`,t=>{io=t.target.value;let i=t.target.selectionStart;ts(e,n,r);let a=e.querySelector(`#line-table-search`);a&&(a.focus(),i!=null&&a.setSelectionRange(i,i))}),e.querySelectorAll(`[data-comp-slip]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=m[Number(e.dataset.compSlip)],i=t?.bestOver;t&&i&&(D(de({player:t.player,team:t.team,game:t.game,market:t.market,side:`over`,line:i.line,odds:i.overOdds,book:i.book,source:i.source,trueProb:i.trueProb??.52,impliedProb:null,ev:i.ev})?`Added ${t.player} to Slip`:`Already in your Slip`),r.updateChrome(),es(n,r))})})}function ns(e,n,i){let c=C(),u=c.slip,d=ea(c.bankroll);if(u.length===0){e.innerHTML=`
      <div class="empty-state stack" style="align-items:center;">
        <div class="empty-ico">🎟</div>
        <div style="font-weight:800;font-size:16px;">Your Bet Slip is Empty</div>
        <div class="muted" style="max-width:340px;font-size:13px;">
          Tap <strong>+ Slip</strong> on any prop from Home, Matchups, War Room, or Best Line Comparison to calculate parlay odds, combined model EV%, and Quarter-Kelly stake sizing.
        </div>
        <button class="btn btn-primary btn-sm" id="btn-slip-goto-home">Browse Top Props</button>
      </div>
    `,e.querySelector(`#btn-slip-goto-home`)?.addEventListener(`click`,()=>i.navigate(`home`));return}let f=1,p=1;for(let e of u)f*=t(e.odds??-110),p*=Math.max(.01,Math.min(.99,Number(e.trueProb)||.52));let m=r(f),h=1/f,g=p*f-1,_=l(p,m,.25),v=Math.max(0,d.balance*_),ee=d.unitSize,b=oo!==``&&Number(oo)>0?Number(oo):ao===`kelly`?Math.max(5,Math.round(v*100)/100):ee,x=b*(f-1);e.innerHTML=`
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
                  ${k(e.player)} <span class="dim" style="font-size:12px;">${E(e.team||``)}</span>
                </div>
                <div style="font-size:13px;color:var(--gold);font-weight:700;">
                  ${e.side===`under`?`Under`:`Over`} ${e.line} ${E(y[e.market]||e.market)}
                  <span class="mono" style="color:var(--text);">(${a(e.odds)})</span>
                </div>
                <div class="row-wrap" style="margin-top:4px;">
                  <span class="badge ${un(e.source)}">${E(ln(e.source))}</span>
                  <span class="dim mono" style="font-size:11.5px;">${E(e.book)} · True ${o(e.trueProb)}</span>
                </div>
              </div>
              <button class="btn btn-ghost btn-xs" data-rm-leg="${E(e.id)}">✕</button>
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
          <div class="kpi-value text-emerald">${O(b+x)}</div>
          <div class="kpi-sub">Profit ${O(x)}</div>
        </div>
      </section>

      <section class="card stack">
        <div class="section-head">
          <h3 class="section-title">Stake Sizing &amp; Bankroll Log</h3>
          <span class="dim" style="font-size:12px;">Balance ${O(d.balance)} · 1u = $${d.unitSize}</span>
        </div>

        <div class="segmented">
          <button class="seg-btn ${ao===`kelly`?`active`:``}" data-stake-mode="kelly">
            Quarter-Kelly (${(_*100).toFixed(2)}% = ${O(v)})
          </button>
          <button class="seg-btn ${ao===`flat`?`active`:``}" data-stake-mode="flat">
            Flat 1 Unit (${O(ee)})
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
            value="${b.toFixed(2)}"
          />
        </div>

        <button class="btn btn-emerald btn-block" id="btn-log-bankroll">
          📒 Log to Bankroll Tracker (Analysis Only — Does Not Place Bets)
        </button>
      </section>
    </div>
  `,e.querySelector(`#btn-clear-slip`)?.addEventListener(`click`,()=>{tt(),D(`Slip cleared`),i.updateChrome(),es(n,i)}),e.querySelectorAll(`[data-rm-leg]`).forEach(e=>{e.addEventListener(`click`,()=>{et(e.dataset.rmLeg),i.updateChrome(),es(n,i)})}),e.querySelectorAll(`[data-stake-mode]`).forEach(t=>{t.addEventListener(`click`,()=>{ao=t.dataset.stakeMode,oo=``,ns(e,n,i)})}),e.querySelector(`#slip-stake-input`)?.addEventListener(`change`,t=>{oo=t.target.value,ns(e,n,i)}),e.querySelector(`#btn-log-bankroll`)?.addEventListener(`click`,()=>{let t=Number(e.querySelector(`#slip-stake-input`)?.value)||b,n=u.map(e=>`${e.player} ${e.side===`under`?`U`:`O`}${e.line} ${y[e.market]||e.market}`).join(` + `),r=[...new Set(u.map(e=>e.source||`Model Only`))].join(`/`);st({label:n,book:[...new Set(u.map(e=>e.book||`Model Only`))].join(`/`),source:r,odds:m,stake:t,result:`pending`,notes:`Logged from Bet Slip (${u.length} leg${u.length===1?``:`s`}, ${s(g)} EV)`}),tt(),oo=``,D(`Slip logged to Bankroll Tracker (analysis only)`),i.updateChrome(),i.navigate(`more`,{sub:`bankroll`})})}var j=`—`,M=e=>e==null?j:(Math.round(e*1e3)/10).toFixed(1)+`%`,N=e=>e==null?j:Number(e).toFixed(2)+`s`,P=e=>e==null?j:String(Math.round(e*10)/10),rs=e=>e==null?j:(e>0?`+`:e<0?`−`:``)+Math.abs(e).toFixed(2)+`s`,is=e=>e===`DANGER`?`pc-danger`:e===`GREEN`?`pc-green`:e===`NO DATA`?`pc-nodata`:`pc-neutral`,as=e=>e===`DANGER`?`🔴`:e===`GREEN`?`🟢`:e===`NO DATA`?`⚪`:`🟡`,os=e=>String(e||``).split(` `).filter(e=>!/^(jr\.?|sr\.?|ii|iii|iv|v)$/i.test(e)).slice(-1)[0];function F(e,t,n=``){let r=t.map(t=>{let n=Array.isArray(t)?t:t.cells;return`<tr`+(!Array.isArray(t)&&t.cls?` class="`+t.cls+`"`:``)+`>`+n.map((e,t)=>`<td class="`+(t===0?`hs-l`:``)+`">`+(e&&typeof e==`object`&&e.html!=null?e.html:E(e==null?j:String(e)))+`</td>`).join(``)+`</tr>`+(!Array.isArray(t)&&t.note?`<tr class="hs-note-row"><td class="hs-note" colspan="`+e.length+`">`+E(t.note)+`</td></tr>`:``)}).join(``);return`<div class="hs-scroll"><table class="hs-table `+n+`"><thead><tr>`+e.map((e,t)=>`<th class="`+(t===0?`hs-l`:``)+`">`+E(e)+`</th>`).join(``)+`</tr></thead><tbody>`+(r||`<tr><td colspan="`+e.length+`" class="hs-l muted">No rows on file.</td></tr>`)+`</tbody></table></div>`}function ss(e,t){if(!e||!e.games)return null;if(e.games[t.id])return e.games[t.id];let n=[t.away,t.home].sort().join(`|`);return Object.values(e.games).find(e=>[e.away,e.home].sort().join(`|`)===n)||null}var I=e=>{if(e==null)return j;let t=Number(e);return String(Number.isInteger(t)?t:Math.round(t*10)/10)},cs=e=>e==null?j:(Math.round(e*1e3)/10).toFixed(1)+`%`;function ls(e){return e===`Out`||e===`Injured Reserve`||e===`Doubtful`||e===`Suspension`?`lx-out`:e===`Questionable`?`lx-quest`:`lx-ok`}function us(e){let t=e&&e.status||`Active`,n=t===`Injured Reserve`?`IR`:t,r=ls(t);return{html:`<span class="lx-health `+r+`">`+E((r===`lx-out`?`⛔ `:r===`lx-quest`?`⚠️ `:``)+n+(e&&e.detail?` · `+e.detail:``))+`</span>`}}function ds(e,t){let n=(e.players||{})[t]||{},r=`<article class="card hs-card"><h3>`+E(t)+` player stats</h3>`;(n.passing||[]).length&&(r+=`<h4>Passing</h4>`+F([`QB`,`C/ATT`,`YDS`,`TD`,`INT`,`SACKS`,`RTG`],n.passing.map(e=>[e.name,e.c_att,e.yds,e.td,e.int,e.sacks,e.rating]))),(n.rushing||[]).length&&(r+=`<h4>Rushing</h4>`+F([`Player`,`CAR`,`YDS`,`TD`,`LONG`],n.rushing.map(e=>[(e.pos?e.pos+` `:``)+e.name,e.car,e.yds,e.td,e.long]))),(n.receiving||[]).length&&(r+=`<h4>Receiving</h4>`+F([`Player`,`REC`,`TGT`,`YDS`,`TD`],n.receiving.map(e=>[(e.pos?e.pos+` `:``)+e.name,e.rec,e.tgt,e.yds,e.td])));for(let[e,t]of Object.entries(n)){if([`passing`,`rushing`,`receiving`].includes(e)||!Array.isArray(t)||!t.length)continue;let n=Object.keys(t[0]).filter(e=>e!==`name`);r+=`<h4>`+E(e.replace(/_/g,` `))+`</h4>`+F([`Player`,...n.map(e=>e.replace(/_/g,` `).toUpperCase())],t.map(e=>[e.name,...n.map(t=>e[t])]))}return r+`</article>`}var ec=[[`pts_for`,`Pts scored / g`,null],[`yds_pg`,`Yards / g`,null],[`proe`,`PROE`,`proe`],[`pass_rate`,`Pass rate`,`pct`],[`early_down_pass`,`Early-down pass`,`pct`],[`fourth_agg`,`4th-down go rate`,`pct`],[`plays_pg`,`Plays / g`,null],[`no_huddle`,`No-huddle`,`pct`],[`motion`,`Motion`,`pct`],[`play_action`,`Play action`,`pct`],[`shotgun`,`Shotgun`,`pct`],[`rz_pass`,`RZ pass`,`pct`],[`epa_play`,`EPA / play`,`epa`],[`success`,`Success rate`,`pct`]],tc=[[`pts_against`,`Pts allowed / g`,null],[`yds_pg`,`Yards allowed / g`,`n`],[`epa_play`,`EPA / play allowed`,`epa`],[`success`,`Success allowed`,`pct`],[`epa_pass`,`EPA vs pass`,`epa`],[`success_pass`,`Success vs pass`,`pct`],[`ypa`,`YPA allowed`,null],[`epa_run`,`EPA vs run`,`epa`],[`success_run`,`Success vs run`,`pct`],[`ypc`,`YPC allowed`,null]],nc=[[`proe`,`PROE`,`proe`],[`pass_rate`,`Pass rate`,`pct`],[`play_action`,`Play action`,`pct`],[`motion`,`Motion`,`pct`],[`shotgun`,`Shotgun`,`pct`],[`rz_pass`,`RZ pass`,`pct`],[`sack_rate`,`Sack rate allowed`,`pct`],[`pressure`,`Pressure allowed`,`pct`],[`plays_pg`,`Plays / g`,null],[`epa_play`,`EPA / play`,`epa`],[`pts_for`,`Pts / g`,`n`],[`yds_pg`,`Yards / g`,null]],rc=[[`blitz`,`Blitz rate`,`pct`],[`rushers`,`Rushers / dropback`,null],[`plus_rush`,`5+ rushers`,`pct`],[`man`,`Man coverage`,`pct`],[`zone`,`Zone coverage`,`pct`],[`pressure`,`Pressure rate`,`pct`],[`epa_pass`,`EPA vs pass`,`epa`],[`success_pass`,`Success vs pass`,`pct`],[`ypa`,`YPA allowed`,null],[`epa_run`,`EPA vs run`,`epa`],[`success_run`,`Success vs run`,`pct`],[`ypc`,`YPC allowed`,null],[`pts_against`,`Pts allowed / g`,null],[`yds_pg`,`Yards allowed / g`,`n`]];function ic(e){return!e||typeof e!=`object`?j:Object.entries(e).slice(0,3).map(([e,t])=>e+` `+Math.round(t*100)+`%`).join(` · `)||j}function ac(e,t,n,r=!1){let i=n.season||{},a=n.last3||{},o=n.all||{},s=t.filter(([e])=>i[e]!=null||a[e]!=null||o[e]!=null).map(([e,t,n])=>[t,...[i,a,o].map(t=>function(e,t){return e==null||e===``||typeof e==`number`&&!Number.isFinite(e)?j:t===`pct`?(Math.round(e*1e3)/10).toFixed(1)+`%`:t===`proe`?(e>0?`+`:``)+Number(e).toFixed(1):t===`epa`?(e>0?`+`:``)+Number(e).toFixed(2):t===`n`?String(Math.round(+e)):t===`raw`?typeof e==`object`?Object.entries(e).slice(0,3).map(([e,t])=>e+` `+Math.round(t*100)+`%`).join(` · `)||j:String(e):Number(e).toFixed(1)}(t[e],n)+(e===`fourth_agg`&&t.fourth_n?` · `+(t.fourth_go==null?``:t.fourth_go+`/`)+t.fourth_n:``))]),c=`<article class="card hs-card coach-card"><h3>`+E(e)+`</h3>`+F([`Stat`,`This season`,`Last 3`,`All time`],s);r&&(i.personnel||a.personnel||o.personnel)&&(c+=`<p class="hs-muted">`+E(`Personnel · season `+ic(i.personnel)+` · last 3 `+ic(a.personnel)+` · all `+ic(o.personnel))+`</p>`);let l=[];return o.stint&&l.push(`All time is this stint (`+o.stint+`), this team only.`),o.tenure_note&&l.push(o.tenure_note),o.tendency_note&&l.push(o.tendency_note),o.coverage_note&&l.push(o.coverage_note),o.sample&&o.sample!==`current stint with this team only`&&l.push(o.sample),o.points_from&&o.tendency_from&&l.push(`Points go back to `+o.points_from+`. Play tendencies start in `+o.tendency_from+`.`),i.games!=null&&l.push(`Sample: `+(i.games||0)+` season games, `+(a.games||0)+` last-3, `+(o.games||0)+` all-time.`),l.length&&(c+=`<p class="hs-muted">`+E(l.join(` `))+`</p>`),c+`</article>`}var L=e=>e==null?j:(e*100).toFixed(1)+`%`,oc=e=>e==null?j:Number(e).toFixed(1)+`%`,R=e=>e==null?``:` (`+sc(e)+`)`;function sc(e){let t=[`th`,`st`,`nd`,`rd`],n=e%100;return e+(t[(n-20)%10]||t[n]||t[0])}var z=e=>e==null?j:String(e);function cc(e,t){let n=e.teamStats?.teams?.[t];if(!n)return``;let r=n.off||{},i=n.def||{},a=n.pace||{},o=n.split||{},s=`<article class="card hs-card"><h3><span class="team-pill">`+E(t)+`</span> `+E((n.games??j)+`g`)+`</h3>`;s+=`<div class="row-wrap">`+[[`Off yds`,r.yds_rank],[`Off pass`,r.pass_ypg_rank],[`Off rush`,r.rush_ypg_rank],[`Off pts`,r.pts_rank],[`Def yds`,i.yds_rank],[`Def pass`,i.pass_ypg_rank],[`Def rush`,i.rush_ypg_rank],[`Def pts`,i.pts_rank]].filter(([,e])=>e!=null).map(([e,t])=>`<span class="badge badge-dim">`+E(e+` `+sc(t))+`</span>`).join(``)+`</div>`,s+=`<h4>Offense</h4>`+F([`Stat`,`Value`],[[`Yds/g`,z(r.ypg)+R(r.yds_rank)],[`Pass yds/g`,z(r.pass_ypg)+R(r.pass_ypg_rank)],[`Rush yds/g`,z(r.rush_ypg)+R(r.rush_ypg_rank)],[`Pts/g`,z(r.ppg)+R(r.pts_rank)],[`Giveaways`,r.giveaways==null?j:r.giveaways+(r.giveaways_pg==null?``:` (`+r.giveaways_pg+`/g)`)],[`3rd down`,L(r.third_down_pct)]]),s+=`<h4>Defense</h4>`+F([`Stat`,`Value`],[[`Yds/g`,z(i.ypg)+R(i.yds_rank)],[`Pass yds/g`,z(i.pass_ypg)+R(i.pass_ypg_rank)],[`Rush yds/g`,z(i.rush_ypg)+R(i.rush_ypg_rank)],[`Pts/g`,z(i.ppg)+R(i.pts_rank)],[`Sacks`,z(i.sacks)],[`INTs`,z(i.ints)],[`Forced fumbles`,z(i.forced_fumbles)],[`Takeaways`,i.takeaways==null?j:i.takeaways+(i.takeaways_pg==null?``:` (`+i.takeaways_pg+`/g)`)],[`3rd down allowed`,L(i.third_down_pct)],[`TO diff`,n.to_diff==null?j:(n.to_diff>0?`+`:``)+n.to_diff]]),s+=`<h4>Pace &amp; possession</h4>`+F([`Stat`,`Value`],[[`Plays/g`,z(a.plays_pg)+R(a.plays_pg_rank)],[`Sec/play`,z(a.sec_per_play)+R(a.sec_per_play_rank)],[`Neutral plays/g`,z(a.neutral_plays_pg)+R(a.neutral_plays_pg_rank)],[`Neutral sec/play`,z(a.neutral_sec_per_play)+R(a.neutral_sec_per_play_rank)],[`Time of poss`,(a.top??j)+R(a.top_rank)]]),s+=`<h4>Run vs pass</h4>`+F([`Stat`,`Value`],[[`Season run`,oc(o.run_pct)+R(o.run_pct_rank)],[`Season pass`,oc(o.pass_pct)+R(o.pass_pct_rank)],[`Run / pass plays`,(o.run_plays??j)+` / `+(o.pass_plays??j)],[`Neutral run`,oc(o.neutral_run_pct)+R(o.neutral_run_pct_rank)],[`Neutral pass`,oc(o.neutral_pass_pct)]]);let c=n.game_log||[];if(c.length){s+=`<details class="hs-details"><summary>Game log (`+c.length+`)</summary>`;let e=e=>Array.isArray(e)?e[0]+`-`+e[1]:j;s+=F([`Wk`,`Opp`,`H/A`,`Score`,`Run-Pass`,`Run%`,`Q1`,`Q2`,`Q3`,`Q4`,`OT`],c.map(t=>[t.week,(t.at===`away`?`@`:t.at===`home`?`vs `:``)+t.opp,t.at===`away`?`A`:t.at===`home`?`H`:`N`,(t.result||``)+` `+t.pts+`-`+t.opp_pts,t.run_plays+`-`+t.pass_plays,oc(t.run_pct),e(t.q1),e(t.q2),e(t.q3),e(t.q4),t.ot?e(t.ot):j])),s+=`</details>`}return s+`</article>`}var lc=e=>({LA:`LAR`,WSH:`WAS`,JAC:`JAX`})[e]||e;function uc(e){return String(e||``).toLowerCase().replace(/[^a-z ]/g,` `).replace(/\b(jr|sr|ii|iii|iv|v)\b/g,` `).replace(/\s+/g,` `).trim()}function dc(e,t){if(!e||!t)return!1;if(uc(e)===uc(t))return!0;let n=e=>{let t=String(e||``).toLowerCase().replace(/[^a-z. ]/g,` `).replace(/\b(jr|sr|ii|iii|iv|v)\b/g,` `).replace(/\./g,` `).split(/\s+/).filter(Boolean);return t.length?[t.slice(0,-1).join(``),t[t.length-1]]:[``,``]},[r,i]=n(e),[a,o]=n(t);return!i||i!==o?!1:r&&a&&(r===a||r.startsWith(a)||a.startsWith(r))?!0:!!(r&&a&&r[0]===a[0])}function el(e,t,n){let r=lc(t),i=(e.players||[]).find(e=>e.qb1&&e.pos===`QB`&&lc(e.team)===r),a=i?i.name:n&&n.qb1&&n.qb1.name,o=n&&n.qbs||[],s=n&&n.qb1&&(!a||dc(n.qb1.name,a))?n.qb1:null,c=s&&(s.dropbacks||s.epa_db!=null||s.cpoe!=null)?s:a?o.find(e=>dc(e.name,a)):null;if(a){let e=c&&c.dropbacks||0,t=!!(c&&c.small_sample)||e<60,n=c&&c.sample_note||(e<=0?`No 2026 dropbacks on this team yet`:t?`Small sample: `+e+` dropbacks`:null);return{name:a,epa_db:c&&c.epa_db,sr:c&&c.sr,cpoe:c&&c.cpoe,pressure_rate:c&&c.pressure_rate,dropbacks:e,small_sample:t,sample_note:n}}return s||{}}function tl(e){return!e||!e.name?j:e.small_sample?e.name+(e.dropbacks?` (`+e.dropbacks+` snaps)`:` (no 2026 snaps)`):e.name}function nl(e,t){for(let n of t||[])if(e>=n[0]&&e<=n[1])return n[2];return null}function rl(e,t){let n,r;t===`pw`?(n=(1+e)/2,r=(1-e)/2):(n=.5,r=.5-e);let i=r>0?-Math.round(100*n/r):null,a=t===`pw`?(1-e)/2*(100/110)-(1-e)/2:100/110*.5-.5,o=100/120*n-r;return{breakeven:i,gain:Math.round((o-a)*1e3)/10}}var il=null,B=`sim`,V={nSims:5e3,paceAdjust:0,weatherDrag:0},al=new Map,ol=null,H=`all`;function sl(){return{selectedGameId:il,activeSubTab:B,listMode:H}}function cl(e={}){il=e.selectedGameId??null,e.activeSubTab&&(B=e.activeSubTab),e.listMode&&(H=e.listMode)}function ll({gameId:e=null,gameSubTab:t=null,listMode:n=null}={}){e!==void 0&&(il=e),t&&(B=t),n&&(H=n)}function ul(e,t){let{data:n}=t;il&&n.gamesById.has(il)?function(e,t,n){let{data:r}=t,i=[{id:`sim`,label:`🦖 Sim`},{id:`script`,label:`📋 Game Script`},{id:`props`,label:`📊 Props & Lines`},{id:`stats`,label:`📈 Team & Player Stats`},{id:`coaches`,label:`🎧 Coaches`},{id:`lastmeeting`,label:`📜 Last Meeting`},{id:`pocketclock`,label:`⏱ Pocket Clock`},{id:`linematchup`,label:`⚔️ Line Matchup`}],c=``;B===`sim`?c=function(e,t){let n=e.playersByGame.get(t.id)||[],r=al.get(t.id);return r||(r=m({game:t,players:n,teamStats:e.teamStats?.teams||{},...V}),al.set(t.id,r)),`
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
              <span class="mono text-gold" id="sim-n-val">${V.nSims.toLocaleString()}</span>
            </div>
            <input type="range" id="sim-n-slider" min="1000" max="10000" step="1000" value="${V.nSims}" />
          </div>
          <div class="range-wrap">
            <div class="range-head">
              <span class="muted">Pace Adjustment</span>
              <span class="mono text-cyan" id="sim-pace-val">${V.paceAdjust>=0?`+`:``}${V.paceAdjust}%</span>
            </div>
            <input type="range" id="sim-pace-slider" min="-15" max="15" step="1" value="${V.paceAdjust}" />
          </div>
          <div class="range-wrap">
            <div class="range-head">
              <span class="muted">Weather / Wind Drag</span>
              <span class="mono text-crimson" id="sim-weather-val">-${V.weatherDrag}%</span>
            </div>
            <input type="range" id="sim-weather-slider" min="0" max="20" step="1" value="${V.weatherDrag}" />
          </div>
        </div>
      </div>

      <div class="kpi-grid">
        <div class="kpi-tile">
          <div class="kpi-label">${E(t.away)} Projected</div>
          <div class="kpi-value text-gold">${r.projAway.toFixed(1)}</div>
          <div class="kpi-sub">Win ${o(r.awayWinPct)}</div>
        </div>
        <div class="kpi-tile">
          <div class="kpi-label">${E(t.home)} Projected</div>
          <div class="kpi-value text-gold">${r.projHome.toFixed(1)}</div>
          <div class="kpi-sub">Win ${o(r.homeWinPct)}</div>
        </div>
        <div class="kpi-tile">
          <div class="kpi-label">Spread Cover (${r.spreadLine>=0?`${E(t.away)} -${r.spreadLine}`:`${E(t.home)} ${r.spreadLine}`})</div>
          <div class="kpi-value text-emerald">${o(Math.max(r.homeCoverPct,r.awayCoverPct))}</div>
          <div class="kpi-sub">${r.homeCoverPct>=r.awayCoverPct?E(t.home):E(t.away)} cover (${r.sims.toLocaleString()} sims)</div>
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
                      ${k(e.name)}
                      <span class="muted" style="font-size:12px;">${E(e.pos)} · ${E(e.team)}</span>
                    </div>
                    <span class="badge badge-gold">${e.mean.toFixed(1)} ${E(y[e.statKey]||e.statKey)}</span>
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
      ${function(e,t){let n=e.hubExtra?.games?.[t.id];if(!n)return``;let r=n.sides.away,i=n.sides.home,a=(e,t,n)=>{let r=t==null||n==null?null:Math.round((t-n)*10)/10;return`<div class="edge-row"><span>`+E(e)+`</span><b class="mono `+(r!=null&&r>=0?`text-emerald`:`text-crimson`)+`">`+E((t??j)+` vs `+(n??j)+(r==null?``:` (`+(r>0?`+`:``)+r+`)`))+`</b></div>`},o=e=>e==null?j:(Math.round(e*1e3)/10).toFixed(1)+`%`,s=`<section class="stack hs-sec">`;s+=`<article class="card hs-card"><h3>Trench &amp; coverage edge</h3>`,s+=a(r.team+` pass block vs `+i.team+` pass rush`,r.madden.ol_pb,i.madden.dl_pr),s+=a(i.team+` pass block vs `+r.team+` pass rush`,i.madden.ol_pb,r.madden.dl_pr),s+=a(r.team+` run block vs `+i.team+` front`,r.madden.ol_rb,i.madden.run_def),s+=a(i.team+` run block vs `+r.team+` front`,i.madden.ol_rb,r.madden.run_def),s+=`<p class="hs-muted">`+E(`Coverage `+r.madden.cov+` / `+i.madden.cov+` · Pace `+r.pace+` / `+i.pace+` · PROE `+r.proe+` / `+i.proe)+`</p>`;let c=[r,i].map(e=>{let t=e.team+` blitz `+o(e.blitz_rate)+` · man `+o(e.man_rate)+` / zone `+o(e.zone_rate);return e.qb&&e.qb.qb_blitz_comp!=null&&(t+=` `+os(e.qb.name)+` vs blitz `+o(e.qb.qb_blitz_comp)+` comp, `+Number(e.qb.qb_blitz_ypa).toFixed(1)+` YPA`),t}).join(`  ·  `);s+=`<p class="hs-muted">`+E(c)+`</p>`,s+=`<p class="hs-muted">Line edge is the offensive grade minus the defensive grade. +6 means the line grades 6 points higher than the front. That is about +2.4% yards per carry on a run edge, and +1.8% pass yards with about −0.9 points of sack rate on a pass edge. It does not change who gets the carries. A blitz or man-coverage tilt then nudges the quarterback by at most 2.5 completion points, 0.35 YPA, and 1.5 sack points, shrunk when the sample is small.</p></article>`;let l=[...(r.removed||[]).map(e=>({...e,team:r.team})),...(i.removed||[]).map(e=>({...e,team:i.team}))];s+=`<details class="card hs-card hs-details"><summary>Lineup · `+E(r.team)+` `+r.lineup.length+` · `+E(i.team)+` `+i.lineup.length+` active</summary>`,l.length&&(s+=`<div class="row-wrap">`+l.map(e=>`<span class="badge badge-crimson">`+E(e.name+` `+String(e.status||`OUT`).toUpperCase())+(e.replaced_by?E(` → `+e.replaced_by):``)+` <span class="dim">snaps redistributed</span></span>`).join(``)+`</div>`),[r,i].forEach(e=>{s+=`<div class="kpi-label" style="margin-top:8px;">`+E(e.team)+`</div><div class="row-wrap lineup-wrap">`+e.lineup.map(e=>`<span class="badge `+(e.status===`Q`?`badge-gold`:`badge-dim`)+`">`+E(e.name+` `+e.pos+(e.status===`Q`?` Q`:``))+`</span>`).join(``)+`</div>`}),s+=`</details>`;let u=[...r.injury_lines||[],...i.injury_lines||[]],d=[...r.unit_lines||[],...i.unit_lines||[]];if((u.length||d.length)&&(s+=`<article class="card hs-card"><h3>`+(d.length?`Injury &amp; unit edges`:`Injury impact`)+`</h3>`,u.length&&(s+=`<ul class="hs-list">`+u.map(e=>`<li>`+E(e)+`</li>`).join(``)+`</ul>`),d.length&&(s+=`<h4>Pass rush / Coverage / WR efficiency</h4><ul class="hs-list">`+d.map(e=>`<li>`+E(e)+`</li>`).join(``)+`</ul>`),s+=`</article>`),t.house_label||t.ref?.name){if(s+=`<article class="card hs-card"><h3>House line &amp; referee</h3>`,t.house_label&&(s+=`<div class="edge-row"><span>House line</span><b>`+E(t.house_label+(t.house_flag?` · agrees with sim vs Vegas`:``))+`</b></div>`),t.house_note&&(s+=`<p class="hs-muted">`+E(t.house_note)+`</p>`),t.ref?.name){let e=t.ref;s+=`<div class="edge-row"><span>Referee</span><b>`+E(e.name+(e.confidence?` · `+e.confidence+` confidence`:``))+`</b></div>`,s+=F([`Flags/g`,`Over rate`,`Home ATS`],[[e.flags_pg??j,L(e.over_rate),L(e.home_ats)]])}s+=`</article>`}return s+`</section>`}(e,t)}
    </div>
  `}(r,n):B===`script`?c=function(e,t){let n=e.playersByGame.get(t.id)||[],r=al.get(t.id);r||(r=m({game:t,players:n,teamStats:e.teamStats?.teams||{},...V}),al.set(t.id,r));let i=e.teamStats?.teams||{},a=e=>{let n=i[e]||{},a=n.pace||{},o=n.split||{};return`
      <div class="card stack">
        <div class="row-between"><span class="team-pill">${E(e)}</span><span class="badge badge-gold">Proj ${(e===t.away?r.projAway:r.projHome).toFixed(1)} pts</span></div>
        <div class="card-inner row-between"><span class="muted">Plays / game</span><strong>${a.plays_pg??`—`} <span class="dim">${a.plays_pg_rank?`#`+a.plays_pg_rank:``}</span></strong></div>
        <div class="card-inner row-between"><span class="muted">Sec / play (neutral)</span><strong>${a.neutral_sec_per_play??a.sec_per_play??`—`}</strong></div>
        <div class="card-inner row-between"><span class="muted">Pass / Run split</span><strong>${o.pass_pct??`—`}% pass · ${o.run_pct??`—`}% run</strong></div>
        <div class="card-inner row-between"><span class="muted">Neutral pass rate</span><strong>${o.neutral_pass_pct??`—`}%</strong></div>
        <div class="card-inner row-between"><span class="muted">Time of possession</span><strong>${E(a.top??`—`)}</strong></div>
      </div>`},s=r.projTotal,c=s>=48?`Shootout script: passing volume up for both sides.`:s<=40?`Low-scoring script: clock-draining runs gain value.`:`Balanced script: follow each team's neutral pass/run lean.`;return`
    <div class="stack-lg">
      <div class="card stack">
        <div class="section-head">
          <div><h3 class="section-title">📋 Game Script</h3><div class="section-sub">Set the pace, then read the projected score and pass/run lean</div></div>
          <button class="btn btn-primary" id="btn-run-sim">🦖 Run Sim</button>
        </div>
        <div class="range-wrap">
          <div class="range-head"><span class="muted">Pace Adjustment</span><span class="mono text-cyan" id="sim-pace-val">${V.paceAdjust>=0?`+`:``}${V.paceAdjust}%</span></div>
          <input type="range" id="sim-pace-slider" min="-15" max="15" step="1" value="${V.paceAdjust}" />
        </div>
      </div>
      <div class="kpi-grid">
        <div class="kpi-tile"><div class="kpi-label">Projected Score</div><div class="kpi-value text-gold" style="font-size:18px;">${E(t.away)} ${r.projAway.toFixed(1)} · ${E(t.home)} ${r.projHome.toFixed(1)}</div><div class="kpi-sub">${r.sims.toLocaleString()} sims</div></div>
        <div class="kpi-tile"><div class="kpi-label">Projected Total</div><div class="kpi-value text-cyan">${s.toFixed(1)}</div><div class="kpi-sub">Line ${r.totalLine??`—`} · Over ${o(r.overPct)}</div></div>
      </div>
      <div class="card"><div class="kpi-label">Script Read</div><div style="margin-top:4px;font-weight:700;">${E(c)}</div></div>
      <div class="grid-2">${a(t.away)}${a(t.home)}</div>
    </div>`}(r,n):B===`stats`?c=function(e,t){let n=e.teamStats?.teams||{},r=e=>{let t=n[e];if(!t)return`<div class="card muted">No team stats for ${E(e)}.</div>`;let r=t.off||{},i=t.def||{},a=t.pace||{},s=e=>e?` <span class="dim">#${e}</span>`:``,c=t.to_diff;return`
      <div class="card stack">
        <div class="row-between">
          <div class="row">
            <span class="team-pill">${E(e)}</span>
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
          <td>${k(e.name)}${e.injury_status&&!/active/i.test(e.injury_status)?` <span class="badge badge-crimson" style="font-size:10px;padding:1px 5px;">${E(e.injury_status)}</span>`:``}</td>
          <td><strong>${E(e.pos)}</strong></td>
          <td class="mono">${e.snap_pct_l3==null?`—`:Math.round(e.snap_pct_l3*100)+`%`} <span class="dim">/ ${e.snap_pct_szn==null?`—`:Math.round(e.snap_pct_szn*100)+`%`}</span></td>
          <td class="mono">${e.proj_carries?Number(e.proj_carries).toFixed(1):`—`} / ${e.proj_targets?Number(e.proj_targets).toFixed(1):`—`}</td>
          <td class="mono text-gold" style="font-weight:700;">${E(s(e))}</td>
          <td class="mono">${e.stats?.anytime_td?.mean==null?`—`:o(e.stats.anytime_td.mean,0)}</td>
          <td class="mono">${e.dvp?.rank?`#${e.dvp.rank}`:`—`}</td>
        </tr>`).join(``);return`
      <div class="card stack">
        <div class="row-between">
          <h3 class="section-title">${E(e)} Roster Usage &amp; Projections (${t.length})</h3>
          <span class="dim" style="font-size:11.5px;">Tap any player for 2026 logs</span>
        </div>
        <div class="table-wrap"><table class="data-table">
          <thead><tr><th>Player</th><th>Pos</th><th>Snap L3 / Szn</th><th>Car / Tgt</th><th>Primary Proj</th><th>ATD %</th><th>DvP</th></tr></thead>
          <tbody>${n||`<tr><td colspan="7" class="muted">No projected players for ${E(e)}.</td></tr>`}</tbody>
        </table></div>
      </div>`};return`
    <div class="stack-lg">
      <div class="section-head"><div><h3 class="section-title">📈 Team &amp; Player Stats</h3><div class="section-sub">Offense/defense ranks, PPG, YPG, 3rd down %, turnovers, pace &amp; full roster projections · tap any player</div></div></div>
      <div class="grid-2">${r(t.away)}${r(t.home)}</div>
      ${function(e,t){let n=e.teamStats||{},r=`<section class="stack hs-sec"><div class="hs-head"><h3>Team stats · full detail</h3><p class="hs-muted">`+E((n.source||`nflverse play-by-play`)+(n.as_of?` · as of `+n.as_of:``))+`</p></div>`;return r+=cc(e,t.away)+cc(e,t.home),(r+=function(e,t){let n=e.hubExtra?.epa?.teams;if(!n)return``;let r=n[lc(t.away)],i=n[lc(t.home)];if(!r||!i)return``;let a=e=>e==null?j:(e>0?`+`:``)+Number(e).toFixed(2),o=e=>e==null?``:` (#`+e+`)`,s=el(e,t.away,r),c=el(e,t.home,i),l=[[`Off EPA/dropback`,a(r.off?.epa_db)+o(r.off?.epa_db_rank),a(i.off?.epa_db)+o(i.off?.epa_db_rank)],[`Off EPA/rush`,a(r.off?.epa_rush)+o(r.off?.epa_rush_rank),a(i.off?.epa_rush)+o(i.off?.epa_rush_rank)],[`Off success rate`,L(r.off?.sr)+o(r.off?.sr_rank),L(i.off?.sr)+o(i.off?.sr_rank)],[`Def EPA/dropback`,a(r.def?.epa_db)+o(r.def?.epa_db_rank),a(i.def?.epa_db)+o(i.def?.epa_db_rank)],[`Def EPA/rush`,a(r.def?.epa_rush)+o(r.def?.epa_rush_rank),a(i.def?.epa_rush)+o(i.def?.epa_rush_rank)],[`Def success rate`,L(r.def?.sr)+o(r.def?.sr_rank),L(i.def?.sr)+o(i.def?.sr_rank)],[`Pressure rate (D)`,L(r.pressure_rate)+o(r.pressure_rate_rank),L(i.pressure_rate)+o(i.pressure_rate_rank)],[`Pressure allowed (O)`,L(r.pressure_allowed)+o(r.pressure_allowed_rank),L(i.pressure_allowed)+o(i.pressure_allowed_rank)],[`QB`,tl(s),tl(c)],[`QB EPA/play`,a(s.epa_db),a(c.epa_db)],[`QB success rate`,L(s.sr),L(c.sr)],[`QB CPOE`,s.cpoe==null?j:(s.cpoe>0?`+`:``)+s.cpoe,c.cpoe==null?j:(c.cpoe>0?`+`:``)+c.cpoe],[`QB pressured`,L(s.pressure_rate),L(c.pressure_rate)]],u=[s,c].filter(e=>e&&e.small_sample&&e.sample_note).map(e=>e.name+`: `+e.sample_note).join(` · `),d=`<article class="card hs-card"><h3>📊 EPA, success rate, CPOE, pressure</h3>`+F([`Advanced (non-garbage)`,t.away,t.home],l);return d+=`<p class="hs-muted">`+E(`QB rows use this week's verified starters and their 2026 dropbacks on the current team only. Ranks 1 = best. Info only: out of sample (2023-26) these did not beat closing spreads or totals, so they do not move the sim. Garbage time (Q4, win prob under 5% or over 95%) is filtered out.`+(u?` `+u+`.`:``))+`</p>`,(d+=function(e,t){let n=function(e,t){let n=e.hubExtra?.key_numbers;if(!n||t.home_spread==null)return null;let r=Math.abs(+t.home_spread),i=+t.home_spread<0?t.home:t.away,a=i===t.home?t.away:t.home,o=(n.margin[nl(r,n.bands)]||{}).fav||{},s=[],c=Math.abs(r-Math.round(r))<1e-9;if(r>0){let e=c?r:Math.floor(r),t=+(o[String(e)]||0),n=rl(t,c?`pw`:`lp`);s.push({side:i+` -`+r+` → -`+(r-.5),num:e,p:t,be:n.breakeven,gain:n.gain});let l=c?r:Math.ceil(r),u=+(o[String(l)]||0),d=rl(u,c?`pw`:`lp`);s.push({side:a+` +`+r+` → +`+(r+.5),num:l,p:u,be:d.breakeven,gain:d.gain})}if(t.total!=null){let e=+t.total,r=n.totals[nl(e,n.total_bands)]||{},i=Math.abs(e-Math.round(e))<1e-9,a=i?e:Math.ceil(e)-1,o=+((r.p||{})[String(a)]||0),c=rl(o,i?`pw`:`lp`);s.push({side:`Over `+e+` → `+(e-.5),num:a,p:o,be:c.breakeven,gain:c.gain,total:!0})}return s.forEach(e=>{let t=!e.total&&(e.num===3||e.num===7);e.verdict=e.total?e.gain>0?`Info: small edge, thin sample`:`Info: totals pushes are thin`:t&&e.gain>0?`BUY if it costs -120 or less`:`Skip: not worth the juice`}),s}(e,t);if(!n||!n.length)return``;let r=n.find(e=>e.verdict.indexOf(`BUY`)===0),i=`<details class="hs-details" open><summary>🔑 Key numbers`+E(r?` · buy the hook: `+r.side.split(` →`)[0]:``)+`</summary>`;i+=F([`Half-point`,`Lands on #`,`Pure break-even`,`Buy at -120 vs -110`,`Call`],n.map(e=>[e.side,e.num+` (`+(e.p*100).toFixed(1)+`%)`,e.be==null?j:e.be,(e.gain>0?`+`:``)+e.gain+`¢`,e.verdict]));let a=(e.hubExtra.key_numbers.backtest||{}).half_point_backtest||{},o=a[`onto/off 3`],s=a[`onto/off 7`],c=a[`other numbers`];return i+=`<p class="hs-muted">`+E(`Backtest 2022-26 (fit 2015-21): buying onto/off 3 at -120 moved ROI `+(o?(o[`roi_base_-110`]*100).toFixed(1)+`% → `+(o[`roi_buy_-120`]*100).toFixed(1)+`%`:j)+`; 7: `+(s?(s[`roi_base_-110`]*100).toFixed(1)+`% → `+(s[`roi_buy_-120`]*100).toFixed(1)+`%`:j)+`; other numbers got worse (`+(c?(c[`roi_buy_-120`]*100).toFixed(1)+`%`:j)+`). Pure break-even = price where the bought line is +EV on its own; the next column is cents per $1 gained vs just laying -110.`)+`</p></details>`}(e,t))+`</article>`}(e,t))+`</section>`}(e,t)}
      ${c(t.away)}
      ${c(t.home)}
      ${function(e,t){let n=e.hubExtra?.players||{},r=e=>e==null?j:Number(e).toFixed(1),i=e=>e==null?j:Number(e).toFixed(1)+`%`,a=(e.playersByGame?.get(t.id)||[]).slice(),o={QB:0,RB:1,WR:2,TE:3},s=`<section class="stack hs-sec"><div class="hs-head"><h3>Player stats &amp; usage</h3><p class="hs-muted">Season averages sit next to the sim. Tap a name for the full stat page.</p></div>`;return[t.away,t.home].forEach(e=>{let t=a.filter(t=>t.team===e).sort((e,t)=>(o[e.pos]??9)-(o[t.pos]??9));s+=`<article class="card hs-card"><h3><span class="team-pill">`+E(e)+`</span></h3>`,[`QB`,`RB`,`WR`,`TE`].forEach(a=>{let o=t.filter(e=>e.pos===a);if(!o.length)return;s+=`<h4>`+a+`s</h4>`;let c=o.map(t=>{let o=(n[t.name+`|`+e]||{}).season||{},s=t.stats||{},c=o.games==null?``:` (`+o.games+`g)`;if(a===`QB`)return[t.name+c,r(o.att_pg)+` / `+r(s.pass_att?.mean),r(o.comp_pg)+` / `+r(s.completions?.mean),r(o.pass_yds_pg)+` / `+r(s.pass_yds?.mean),r(o.carries_pg)+` / `+r(s.rush_att?.mean),r(o.rush_yds_pg)+` / `+r(s.rush_yds?.mean)];if(a===`RB`){let e=o.tgt?o.rec/o.tgt*100:null;return[t.name+c,i(o.car_share),r(o.carries_pg)+` / `+r(s.rush_att?.mean),r(o.rush_yds_pg)+` / `+r(s.rush_yds?.mean),i(o.tgt_share),r(o.tgt_pg)+` / `+r(t.proj_targets),r(o.rec_pg)+` / `+r(s.receptions?.mean),r(o.rec_yds_pg)+` / `+r(s.rec_yds?.mean),i(e),r(o.routes_pg)]}let l=o.tgt?o.rec/o.tgt*100:null;return[t.name+c,i(o.tgt_share),r(o.tgt_pg)+` / `+r(t.proj_targets),r(o.rec_pg)+` / `+r(s.receptions?.mean),r(o.rec_yds_pg)+` / `+r(s.rec_yds?.mean),i(l),r(o.routes_pg)]});s+=F(a===`QB`?[`QB`,`Att/g szn / sim`,`Comp/g`,`Pass yds/g`,`Car/g`,`Rush yds/g`]:a===`RB`?[`RB`,`Car shr`,`Car/g szn / sim`,`Rush yds/g`,`Tgt shr`,`Tgt/g szn / proj`,`Rec/g`,`Rec yds/g`,`Catch`,`Routes/g`]:[a,`Tgt shr`,`Tgt/g szn / proj`,`Rec/g szn / sim`,`Rec yds/g`,`Catch`,`Routes/g`],c)}),s+=`</article>`}),s+`</section>`}(e,t)}
    </div>`}(r,n):B===`props`?c=function(e,t){let n=(e.playersByGame.get(t.id)||[]).slice().sort((e,t)=>{let n={QB:0,RB:1,WR:2,TE:3};return(n[e.pos]??9)-(n[t.pos]??9)||(t.snap_pct_l3??0)-(e.snap_pct_l3??0)}),r=[];for(let t of n){let n=t.pos===`QB`?[`pass_yds`,`rush_yds`,`anytime_td`]:t.pos===`RB`?[`rush_yds`,`rec_yds`,`receptions`,`anytime_td`]:[`rec_yds`,`receptions`,`anytime_td`];for(let i of n){let n=er(e,t,i);n&&(i===`pass_yds`&&n.mean<40||i===`rush_yds`&&n.mean<10||i===`rec_yds`&&n.mean<12||i===`receptions`&&n.mean<1.2||i===`anytime_td`&&n.mean<.12||r.push(n))}}return`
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
                    ${k(e.player.name)}
                    <span class="muted" style="font-size:12px;">${E(e.player.pos)} · ${E(e.player.team)}</span>
                    <div class="dim" style="font-size:11.5px;">${E(y[e.market]||e.market)} · Mean ${e.mean.toFixed(1)} · Med ${e.median.toFixed(1)}</div>
                  </div>
                  <span class="badge ${un(e.best.source)}">${E(ln(e.best.source))}</span>
                </div>

                <div class="card-inner row-between">
                  <div>
                    <div style="font-weight:800;color:var(--gold);">
                      ${e.best.side===`under`?`Under`:`Over`} ${e.best.line}
                      <span class="mono" style="color:var(--text);">${e.best.odds==null?`No Line`:a(e.best.odds)}</span>
                    </div>
                    <div class="dim" style="font-size:11.5px;">${e.hasBookLine?E(e.best.book):`Add your book's line for exact EV%`}</div>
                  </div>
                  <div style="text-align:right;">
                    <div class="mono ${r}" style="font-weight:900;">${n==null?`${o(e.best.trueProb)} Hit`:`${s(n)} EV`}</div>
                    <div class="dim mono" style="font-size:11px;">True ${o(e.best.trueProb)}${e.best.impliedProb==null?``:` · Imp ${o(e.best.impliedProb)}`}</div>
                  </div>
                </div>

                <div class="row-between">
                  <button class="btn btn-ghost btn-xs" data-open-addline="${E(e.player.name)}|${E(e.market)}">+ Add Line</button>
                  <button class="btn btn-primary btn-xs" data-game-slip="${t}">+ Slip</button>
                </div>
              </div>
            `}).join(``)}
        </div>
      `}
    </div>
  `}(r,n):B===`pocketclock`?c=function(e,t){let n=e.pocketclock||{},r=ss(n,t),i=`<section class="stack hs-sec"><div class="hs-head"><h2>⏱ Pocket Clock · `+E(t.away+` @ `+t.home)+`</h2><p>How fast the starting QB gets it out vs how fast the defense gets home, in seconds. Info only, not in the sim or picks.</p></div>`;return!r||!Array.isArray(r.sides)?i+`<p class="hs-muted">Pocket Clock data is not posted for this game.</p></section>`:(i+=r.sides.map(e=>function(e,t){let n=e.qb||{},r=`<article class="card hs-card pc-card `+is(e.label)+`">`;if(r+=`<h3>`+E(e.offense+` QB `+n.name+` vs `+e.defense+` defense`)+`</h3>`,r+=`<div class="pc-headline `+is(e.label)+`">`,e.gap==null?(r+=`<div class="pc-hl-main">`+E(as(e.label)+` `+n.name+`: no NFL time to throw yet`)+`</div>`,r+=`<div class="pc-hl-sub">`+E(e.defense+` gets home in `+N(e.def_clock)+` (estimated)`)+`</div>`):(r+=`<div class="pc-hl-main">`+E(as(e.label)+` `+os(n.name)+` releases `+N(e.ttt_blend)+` vs `+e.defense+` gets home `+N(e.def_clock))+`</div>`,r+=`<div class="pc-hl-sub">`+E(`Gap `+rs(e.gap)+` · `+(e.gap>=.15?`too slow`:e.gap<=-.15?`clean`:`even`)+` · `+e.label)+`</div>`),r+=`</div>`,e.qb_status&&e.qb_status!==`Active`&&(r+=`<p class="pc-warn">QB status: `+E(e.qb_status)+`</p>`),e.def_undercount_flag&&(r+=`<p class="pc-flag">⚠️ `+E(e.defense+` PFR pressure data looks undercounted (`+P(e.def_pfr_pressures)+` pressures vs `+P(e.def_sacks)+` sacks). Clock uses ESPN pass rush win rate, sack rate, QB hit rate and the pressure rate expected from its QB hits instead.`)+`</p>`),e.means&&(r+=`<div class="pc-means"><div class="pc-means-title">What the clock means</div><p>`+E(e.means.line)+`</p></div>`),e.reference){let t=(e.reference.last2||[]).map(t=>{let n=(e.reference.ol_last2||[]).find(e=>e.week===t.week)||{};return[t.week,t.opp,N(t.ttt),M(t.press_pct),P(t.sacks),P(n.pressures_allowed),M(n.press_pct),P(n.sacks_allowed)]});r+=`<div class="pc-ref"><div class="pc-means-title">Reference: `+E(e.reference.name)+` last 2 games</div><p>`+E(e.reference.note)+`</p>`,r+=F([`Wk`,`Opp`,`TTT`,`QB press %`,`Sacks taken`,`OL press allowed`,`OL press %`,`OL sacks allowed`],t)+`</div>`}r+=`<h4>The clock</h4>`;let i=e.ol_clock_shift;r+=F([`Clock`,`Value`,`Note`],[[`QB time to throw (blend)`,N(e.ttt_blend),`League `+N(t.league?.avg_time_to_throw)],[e.defense+` time to pressure (estimated)`,N(e.def_clock),`Rank `+e.def_clock_rank+` of 32 (1 = fastest)`],[`Gap`,rs(e.gap),e.gap==null?``:e.gap>0?`QB slower than the rush`:`QB beats the rush`],[e.defense+` clock before injuries / O-line`,N(e.def_clock_base),`Season rush index`],[e.defense+` clock, active rushers`,N(e.def_clock_active),`Missing rush share `+M(e.def_missing_share_prod)],[e.offense+` O-line effect`,i==null?j:(i>0?`+`:i<0?`−`:``)+Math.abs(i).toFixed(2)+`s`,`Pass block win rate `+M(e.ol_pbwr)+(e.ol_factor===1?``:` · OL injuries x`+e.ol_factor)]]),r+=`<details class="hs-details pc-support" open><summary>Supporting stats: season + last 2</summary>`,r+=F([`Stat`,`Value`,`Note`],[[`QB time to throw (season)`,N(n.ttt_season),n.ttt_season_att==null?``:n.ttt_season_att+` att`],[`QB time to throw (last 2)`,N(n.ttt_l2),n.ttt_l2_weeks?`Wks `+n.ttt_l2_weeks.join(`, `):``],[`QB pressed on dropbacks (season)`,M(n.press_season),n.press_season_db==null?``:n.press_season_n+` of `+n.press_season_db],[`QB pressed on dropbacks (last 2)`,M(n.press_l2),n.press_l2_db==null?``:n.press_l2_db+` dropbacks`],[e.offense+` O-line pressures allowed (season)`,M(e.ol_allowed?.season),``],[e.offense+` O-line pressures allowed (last 2)`,M(e.ol_allowed?.l2),``],[e.offense+` pressures allowed (adjusted)`,M(e.ol_allowed_adj),e.ol_factor===1?``:`x`+e.ol_factor+` OL injuries`],[e.defense+` ESPN pass rush win rate`,M(e.def_prwr),`Rank `+e.def_prwr_rank+` of 32`],[e.defense+` sack rate`,M(e.def_sack_rate),P(e.def_sacks)+` sacks`],[e.defense+` QB hit rate (incl. sacks)`,M(e.def_hit_rate),``],[e.defense+` PFR pressure rate`,M(e.def_pfr_press_rate),e.def_undercount_flag?`⚠️ undercounted`:``]]),n.ttt_season??(r+=`<p class="pc-warn">`+E(n.ttt_note||`No time-to-throw data for this QB.`)+`</p>`),n.ttt_teams&&n.ttt_teams.length&&!n.ttt_teams.includes(e.offense)&&(r+=`<p class="hs-muted">`+E(`QB numbers are his own, from `+n.ttt_teams.join(`, `)+`.`)+`</p>`),r+=`</details>`,r+=`<h4>`+E(e.defense)+` pass rushers (EDGE / DT / OLB)</h4>`;let a=(e.def?.rushers||[]).map(e=>[e.name,e.grp,P(e.pressures),P(e.hurries),P(e.hits),P(e.sacks),P(e.pressures_l2),e.status===`Active`?``:e.status]);a.length&&(r+=F([`Player`,`Pos`,`Press`,`Hurries`,`Hits`,`Sacks`,`Press L2`,`Status`],a));let o=e.def?.missing||[];r+=`<p class="`+(o.length?`pc-warn`:`hs-muted`)+`">`+E(o.length?`Missing from the rush: `+o.map(e=>e.name+` (`+e.grp+`, `+e.status+`, `+P(e.pressures)+` pressures)`).join(`; `):`No EDGE/DT/OLB ruled out.`)+`</p>`;let s=e.def?.questionable||[];s.length&&(r+=`<p class="pc-warn">`+E(`Questionable rushers (kept in, game-time call): `+s.map(e=>e.name+` (`+e.grp+`)`).join(`; `))+`</p>`),r+=`<h4>`+E(e.offense)+` QB and O-line injuries</h4>`;let c=[];(e.qb_injuries||[]).forEach(e=>c.push([e.name+(e.starting?` (starter)`:``),`QB`,e.status+(e.injury?` · `+e.injury:``)])),(e.ol?.starters||[]).forEach(e=>{e.status&&e.status!==`Active`&&c.push([e.name+` (starter)`,e.slot,e.status])}),(e.ol?.injuries||[]).forEach(e=>{c.some(t=>t[0].replace(` (starter)`,``)===e.name)||c.push([e.name,e.pos,e.status+(e.injury?` · `+e.injury:``)])});let l=e=>String(e).toLowerCase().replace(/[^a-z ]/g,``).replace(/\b(jr|sr|ii|iii|iv)\b/g,``).replace(`(starter)`,``).trim();return(e.ol?.missing_starters||[]).forEach(e=>{c.some(t=>l(t[0])===l(e.name))||c.push([e.name,e.slot||`OL`,e.status+(e.backup?` · backup `+e.backup:``)])}),c.length?r+=F([`Player`,`Pos`,`Status`],c):r+=`<p class="hs-muted">No QB or O-line injuries listed.</p>`,(e.ol?.starters||[]).length&&(r+=`<div class="kpi-label" style="margin:6px 0 5px;">Projected OL (`+E(e.offense)+`)</div><div class="row-wrap">`+e.ol.starters.map(e=>`<span class="badge `+(e.status&&e.status!==`Active`?`badge-gold`:``)+`">`+E(e.slot)+`: `+E(e.name)+(e.status&&e.status!==`Active`?` · `+E(e.status):``)+`</span>`).join(``)+`</div>`),(e.ol_notes||[]).forEach(e=>r+=`<p class="pc-note">`+E(e)+`</p>`),r+=function(e){let t=`<details class="hs-details pc-log"><summary>📋 Game by game: `+E(e.qb.name+`, `+e.offense+` O-line, `+e.defense+` rushers`)+`</summary>`;return t+=`<h4>`+E(e.qb.name)+` by game</h4>`,t+=F([`Wk`,`Opp`,`Time to throw`,`Pressure %`,`Sacks taken`],(e.qb_log||[]).map(t=>[t.week,(t.opp||j)+(t.team===e.offense?``:` (`+t.team+`)`),N(t.ttt),M(t.press_pct),P(t.sacks)])),t+=`<h4>`+E(e.offense)+` O-line by game</h4>`,t+=F([`Wk`,`Opp`,`Pressures allowed`,`Pressure %`,`Sacks allowed`],(e.ol_log||[]).map(e=>[e.week,e.opp,P(e.pressures_allowed),M(e.press_pct),P(e.sacks_allowed)])),(e.rusher_logs||[]).forEach(n=>{t+=`<h4>`+E(e.defense+` · `+n.name+(n.status&&n.status!==`Active`?` (`+n.status+`)`:``))+` by game</h4>`,t+=F([`Wk`,`Opp`,`Pressures`,`Sacks`,`QB hits`,`Hurries`],(n.games||[]).map(e=>[e.week,e.opp,P(e.pressures),P(e.sacks),P(e.hits),P(e.hurries)]))}),t+=`<p class="hs-muted">Pressures from PFR via nflverse. Sacks and QB hits from nflverse play-by-play / PFR. Time to throw from NFL Next Gen Stats.</p></details>`}(e),r+=`</article>`}(e,n)).join(``),i+=`<details class="hs-details pc-formula"><summary>How the Pocket Clock is calculated</summary>`,Object.values(n.formula||{}).forEach(e=>i+=`<p>`+E(e)+`</p>`),n.pfr_flagged&&(i+=`<p>`+E(`PFR pressure undercount flag: `+n.pfr_flagged.join(`, `)+`.`)+`</p>`),i+=`<h4>Sources</h4>`,Object.values(n.sources||{}).forEach(e=>i+=`<p>• `+E(e)+`</p>`),i+=`<p class="hs-muted">Built `+E(n.generated_ct||``)+`.</p></details></section>`)}(r,n):B===`linematchup`?c=function(e,t){let n=e.linematchup||{},r=ss(n,t),i=`<section class="stack hs-sec"><div class="hs-head"><h2>⚔️ Line Matchup · `+E(t.away+` @ `+t.home)+`</h2><p>5 O-linemen vs 3–6 DL / EDGE / OLB, both directions, plus who got sacks and drew penalties in the last 3 meetings. Info only, not in the sim or picks.</p></div>`;return r?(i+=`<div class="lx-meetings">`,r.meetings_count?i+=`<span class="lx-meet-title">Meetings in the last 2 years: </span>`+E((r.meetings||[]).map(e=>e.label+(e.score?` (`+e.score+`)`:``)).join(` · `)):i+=`<span class="hs-muted">No meetings in the last 2 years.</span>`,r.h2h_note&&(i+=`<p class="lx-ctx">`+E(r.h2h_note)+`</p>`),i+=`</div>`,i+=(r.sides||[]).map(e=>function(e,t){let n=e=>{let t=(e||[]).map(e=>e.rating).filter(e=>e!=null);return t.length?(t.reduce((e,t)=>e+t,0)/t.length).toFixed(1):j},r=`<article class="card hs-card lx-card"><h3>⚔️ `+E(e.offense+` O-line vs `+e.defense+` defensive front`)+`</h3>`;r+=`<p class="lx-avg">`+E(`Avg Madden rating: `+e.offense+` OL `+n(e.ol)+` · `+e.defense+` front `+n(e.dl))+`</p>`,r+=`<h4>`+E(e.offense)+` offensive line</h4>`,r+=F([`Slot`,`Player`,`Rating`,`Pass blk`,`Health`,`False starts`,`Holding`,`Sacks allowed`,`Press allowed`,`Snap %`],(e.ol||[]).map(e=>({cells:[e.slot,e.name||j,I(e.rating),I(e.pass_block),us(e.health),I(e.false_starts),I(e.holding),j,j,e.snaps&&e.snaps.avg_pct!=null?cs(e.snaps.avg_pct):j],note:e.note||null,cls:e.health&&ls(e.health.status)===`lx-out`?`lx-row-out`:``})));let i=e.ol_context||{};r+=`<p class="lx-ctx">`+E(`Per-lineman sacks allowed and pressures allowed: — (PFF-only, not in free feeds). Team context: `+e.offense+` allowed `+I(i.sacks_allowed)+` sacks (`+I(i.sacks_allowed_pg)+`/game) and `+I(i.pressures_allowed)+` pressures (`+cs(i.pressure_allowed_rate)+` of dropbacks) in 2026.`)+`</p>`,r+=`<p class="lx-ctx">False starts and holding = 2026 season penalties charged to that player. Snap % = average offensive snap share in games played.</p>`,r+=`<h4>`+E(e.defense+` DL / EDGE / OLB`+(e.dl_scheme?` · `+e.dl_scheme:``))+`</h4>`,e.def_pfr_flag&&(r+=`<p class="lx-flag">⚠️ `+E(`PFR undercounts `+e.defense+` pressures. Pressure numbers read low; trust sacks and QB hits more.`)+`</p>`),r+=F([`Pos`,`Player`,`Rating`,`Pass rush`,`Health`,`Sacks`,`QB hits`,`Pressures`,`Def penalties`,`Snap %`],(e.dl||[]).map(e=>{let t=e.penalties||{},n=Object.values(t).reduce((e,t)=>e+t,0),r=n?n+` (`+[[`offsides`,`off`],[`neutral_zone`,`NZ`],[`encroach`,`enc`],[`roughing`,`rough`],[`def_holding`,`hold`]].filter(([e])=>t[e]).map(([e,n])=>t[e]+` `+n).join(`, `)+`)`:`0`;return{cells:[(e.slot?e.slot+` · `:``)+e.pos+(e.role===`top rusher`?` · top rusher`:``),e.name,I(e.rating),I(e.pass_rush),us(e.health),I(e.sacks),I(e.qb_hits),I(e.pressures)+(e.pfr_flag?` ⚠️`:``),r,e.snaps&&e.snaps.avg_pct!=null?cs(e.snaps.avg_pct):j],note:e.note||null,cls:e.health&&ls(e.health.status)===`lx-out`?`lx-row-out`:``}})),e.dl_missing&&e.dl_missing.length&&(r+=`<p class="lx-missing">`+E(`Missing from the front: `+e.dl_missing.map(e=>e.name+` (`+(e.status===`Injured Reserve`?`IR`:e.status)+`)`).join(`, `))+`</p>`);let a=e.def_context||{};if(r+=`<p class="lx-ctx">`+E(e.defense+` defense 2026: `+I(a.sacks)+` sacks, `+I(a.qb_hits)+` QB hits, `+I(a.pressures)+` pressures`+(e.def_pfr_flag?` (PFR undercount)`:``)+`. Def penalties = offsides, neutral zone, encroachment, roughing the passer, defensive holding.`)+`</p>`,r+=`<div class="lx-h2h"><h4>📜 `+E(`Last 3 meetings (2024–2026): `+e.defense+` rush vs `+e.offense)+`</h4>`,!t.meetings_count)r+=`<p class="hs-muted">No meetings in the last 2 years.</p>`;else{let n=t.meetings_count,i=(e.h2h_rushers||[]).filter(e=>e.sacks>0||e.qb_hits>0||e.pressures>0);i.length?(r+=F([`Rusher`,`Sacks`,`QB hits`,`Pressures`,`History`],i.map(t=>({cells:[t.name+(t.on_current_front?``:` *`),I(t.sacks),I(t.qb_hits),I(t.pressures),t.sacks>0||t.qb_hits>0?I(t.sacks)+` sack`+(t.sacks===1?``:`s`)+`, `+t.qb_hits+` QB hit`+(t.qb_hits===1?``:`s`)+` in last `+n+` meeting`+(n===1?``:`s`)+` vs `+e.offense:j],cls:t.sacks>=2?`lx-row-hot`:``}))),i.some(e=>!e.on_current_front)&&(r+=`<p class="lx-ctx">`+E(`* Not on the current `+e.defense+` front (left the team, moved, or not projected to play).`)+`</p>`)):r+=`<p class="lx-ctx">`+E(`No sacks, QB hits or pressures recorded by `+e.defense+` defenders in these meetings.`)+`</p>`;let a=e.h2h_offense||{};r+=`<p class="lx-off">`+E(e.offense+` offense in these meetings: `+I(a.sacks_allowed)+` sacks allowed · `+I(a.false_starts)+` false starts · `+I(a.holding)+` offensive holding.`)+`</p>`,a.who&&a.who.length&&(r+=F([`Who drew it`,`False starts`,`Holding`],a.who.map(e=>[e.name,I(e.false_starts),I(e.holding)])))}return r+=`</div></article>`}(e,r)).join(``),i+=`<details class="hs-details lx-formula"><summary>Ratings, health and sources</summary>`,[n.rating_source,n.ol_allowed_note,n.health_note,n.pfr_flag_note,n.h2h_rule].forEach(e=>{e&&(i+=`<p>`+E(e)+`</p>`)}),i+=`<h4>Sources</h4>`,Object.values(n.sources||{}).forEach(e=>i+=`<p>• `+E(e)+`</p>`),i+=`<p class="hs-muted">Built `+E(n.generated_ct||``)+`.</p></details></section>`):i+`<p class="hs-muted">Line Matchup data is not posted for this game.</p></section>`}(r,n):B===`lastmeeting`?c=function(e,t){let n=e.lastmeeting||{},r=`<section class="stack hs-sec"><div class="hs-head"><h2>📅 Last Meeting · `+E(t.away+` @ `+t.home)+`</h2><p>Box score from the last time these two teams played, within 12 months of this kickoff. Regular season or playoffs. Info only.</p></div>`,i=ss(n,t);if(!i)return r+`<p class="hs-muted">Last Meeting data is not posted for this game yet.</p></section>`;if(!i.found||!i.meeting)return r+`<p class="hs-muted">No meeting in the last 12 months</p></section>`;let a=i.meeting,o=[function(e){let t=new Date(e);return isNaN(t)?``:t.toLocaleDateString(`en-US`,{weekday:`short`,month:`short`,day:`numeric`,year:`numeric`,timeZone:`America/Chicago`})+` · `+t.toLocaleTimeString(`en-US`,{hour:`numeric`,minute:`2-digit`,timeZone:`America/Chicago`})+` CT`}(a.date_utc),a.round,a.venue?a.venue+(a.venue_city?`, `+a.venue_city:``):null,a.neutral_site?`neutral site`:null].filter(Boolean).join(` · `),s=a.periods||[`1`,`2`,`3`,`4`],c=a.linescore||{away:[],home:[]};r+=`<article class="card hs-card lm-score"><div class="lm-final"><span>`+E(a.away+` `+a.away_score)+`</span><span class="lm-dash">FINAL</span><span>`+E(a.home_score+` `+a.home)+`</span></div>`,r+=`<div class="hs-muted lm-meta">`+E(o)+`</div>`,r+=F([`Team`,...s.map(e=>/^\d+$/.test(String(e))?`Q`+e:String(e)),`F`],[[a.away,...s.map((e,t)=>c.away?.[t]),a.away_score],[a.home,...s.map((e,t)=>c.home?.[t]),a.home_score]]),r+=`</article>`,r+=`<article class="card hs-card lm-wx"><h3>Game-day weather</h3><p>`+E(function(e){if(!e)return`Weather: not available`;if(e.dome)return`🏟 `+(e.label||`Dome`)+` — weather not a factor`;let t=[];return e.temp_f!=null&&t.push(e.temp_f+`°F`),e.wind_mph!=null&&t.push(`wind `+e.wind_mph+` mph`+(e.gust_mph==null?``:` (gusts `+e.gust_mph+`)`)),e.conditions&&t.push(e.conditions),e.precip_in_game!=null&&t.push(e.precip_in_game>0?`precip `+Number(e.precip_in_game).toFixed(2)+` in during the game`:`no precipitation`),e.roof_note&&t.push(e.roof_note),`🌤 `+(t.length?t.join(` · `):`Weather: not available`)}(a.weather))+`</p>`;let l=a.weather?[a.weather.temp_wind_source,a.weather.precip_source].filter(Boolean):[];l.length&&(r+=`<p class="hs-muted">Source: `+E([...new Set(l)].join(`; `))+`</p>`),r+=`</article>`;let u=a.team_stats||{},d=u[a.away]||{},f=u[a.home]||{},p=[[`Total yards`,`total_yards`],[`Plays`,`plays`],[`Yards per play`,`yards_per_play`],[`Net passing yards`,`net_passing_yards`],[`Comp/Att`,`comp_att`],[`Sacks-yards lost`,`sacks_yards_lost`],[`Rushing yards`,`rushing_yards`],[`Rushing attempts`,`rushing_attempts`],[`First downs`,`first_downs`],[`3rd down`,`third_down`],[`Turnovers`,`turnovers`],[`Penalties`,`penalties`],[`Time of possession`,`possession`]].filter(([,e])=>d[e]!=null||f[e]!=null).map(([e,t])=>[e,d[t],f[t]]);p.length&&(r+=`<article class="card hs-card"><h3>Team stats</h3>`+F([`Stat`,a.away,a.home],p)+`</article>`),r+=ds(a,a.away)+ds(a,a.home),r+=function(e){if(e&&e.did_not_play){let t=`<article class="card hs-card"><h3>🚫 Didn't Play</h3><div class="lm-inj-grid">`;return[e.away,e.home].forEach(n=>{t+=`<div class="lm-inj-col"><h4>`+E(n)+`</h4>`;let r=(e.did_not_play||{})[n]||[];r.length?t+=F([`Didn't play`,`Pos`,`Subbed by`],r.map(e=>[e.name,e.pos||j,e.sub||j])):t+=`<p class="hs-muted">No players listed as missing this game</p>`,t+=`</div>`}),t+=`</div><p class="hs-muted">Game-day inactives plus injury-report players who played 0 snaps. Subbed by = next player on the depth chart at that spot who played, when the missing player was the top available player there; — = no sub identified from the data.</p></article>`}let t=`<article class="card hs-card"><h3>🚑 Injuries &amp; inactives for that game</h3><div class="lm-inj-grid">`;return[e.away,e.home].forEach(n=>{t+=`<div class="lm-inj-col"><h4>`+E(n)+`</h4><div class="lm-sub">Injury report (game status)</div>`;let r=(e.injury_report||{})[n]||[];r.length||(t+=`<p class="hs-muted">No Out / Doubtful / Questionable listed</p>`),r.forEach(e=>{t+=`<div class="lm-inj `+E(String(e.status||``).toLowerCase())+`"><b>`+E(e.status||``)+`</b> `+E(e.name+(e.pos?` (`+e.pos+`)`:``)+(e.injury?` · `+e.injury:``))+`</div>`});let i=(e.inactives||{})[n]||[];t+=`<div class="lm-sub">Inactives (`+i.length+`)</div>`,t+=i.length?`<p>`+E(i.map(e=>e.name+(e.pos?` (`+e.pos+`)`:``)).join(`, `))+`</p>`:`<p class="hs-muted">Inactive list not available</p>`,t+=`</div>`}),t+`</div></article>`}(a);let m=a.sources||{};return r+=`<p class="hs-muted">`+E(`Sources: `+[m.box_score,m.injuries,m.inactives].filter(Boolean).join(` · `))+`</p></section>`}(r,n):B===`coaches`&&(c=function(e,t){let n=`<section class="stack hs-sec"><p class="hs-muted">Head coaches are from nflverse game files. Coordinators are a curated 2026 table, current stint only. Staff table checked 2026-12-04. Play tendencies start in 2018. Coverage labels are used in the sim only when this season's participation file loaded.</p>`;return[t.away,t.home].forEach(t=>{let r=e.coaches?.teams?.[t];if(!r){n+=`<div class="card muted">No coaching data for `+E(t)+`.</div>`;return}let i=r.hc||{},a=r.oc||{},o=r.dc||{};n+=`<div class="stack coach-team"><h2>`+E(t)+` coaches</h2>`,n+=ac((i.name||`Head coach`)+` · Head coach · offense`,ec,i.offense||{}),n+=ac((i.name||`Head coach`)+` · defense`,tc,i.defense||{});let s=(a.name||`Offensive coordinator`)+` · OC`;a.since&&(s+=` · since `+a.since),a.hc_calls_plays?s+=` · HC calls the offense`:a.calls_plays&&(s+=` · play-caller`),n+=ac(s,nc,a.stats||{},!0);let c=(o.name||`Defensive coordinator`)+` · DC`;o.since&&(c+=` · since `+o.since),o.hc_calls_plays?c+=` · HC calls the defense`:o.calls_plays&&(c+=` · play-caller`),n+=ac(c,rc,o.stats||{}),r.note&&(n+=`<p class="hs-muted">`+E(r.note)+`</p>`),n+=`</div>`}),n+`</section>`}(r,n)),e.innerHTML=`
    <div class="stack-lg">
      <div class="card stack" style="gap:10px;">
        <div class="row-between" style="flex-wrap:wrap;gap:10px;">
          <div class="row">
            <span class="team-pill" style="font-size:15px;padding:6px 12px;">${E(n.away)}</span>
            <span class="muted" style="font-weight:800;">@</span>
            <span class="team-pill" style="font-size:15px;padding:6px 12px;">${E(n.home)}</span>
          </div>
          <span class="dim" style="font-size:12px;">${E(n.kickoff_ct||n.date||``)}</span>
        </div>
        <div class="row-wrap">
          <span class="badge">Line: ${E(dl(n))}</span>
          <span class="badge">O/U: ${n.total==null?`—`:n.total}</span>
          <span class="badge badge-gold">Kong: ${E(eu(n))}</span>
          ${tu(n)}
        </div>
      </div>

      <div class="pill-row">
        ${i.map(e=>`<button class="pill-btn ${B===e.id?`active`:``}" data-subtab="${e.id}">${e.label}</button>`).join(``)}
      </div>

      <div id="matchup-sub-body">${c}</div>
      ${ol?function(e){let t=C().sportsbooks;return`
    <div class="modal-backdrop" id="addline-backdrop">
      <div class="modal-sheet stack">
        <div class="row-between">
          <h3 class="section-title">Add Manual Book Line</h3>
          <button class="btn btn-ghost btn-xs" id="btn-close-addline">✕</button>
        </div>
        <div class="muted" style="font-size:13px;">
          ${E(e.playerName)} · <strong>${E(y[e.market]||e.market)}</strong>
        </div>
        <form id="game-addline-form" class="stack">
          <div class="field">
            <label>Sportsbook</label>
            <select class="select" name="book">
              ${t.map(e=>`<option value="${E(e.name)}">${E(e.name)}</option>`).join(``)}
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
  `}(ol):``}
    </div>
  `,e.querySelector(`#btn-back-matchups`)?.addEventListener(`click`,()=>{ol=null,t.goBack?t.goBack():(il=null,ul(e,t))}),e.querySelectorAll(`[data-subtab]`).forEach(n=>{n.addEventListener(`click`,()=>{B=n.dataset.subtab,ul(e,t)})}),function(e,t,n){let{data:r}=t,i=e.querySelector(`#sim-n-slider`),a=e.querySelector(`#sim-pace-slider`),o=e.querySelector(`#sim-weather-slider`);if(i?.addEventListener(`input`,()=>{V.nSims=Number(i.value);let t=e.querySelector(`#sim-n-val`);t&&(t.textContent=V.nSims.toLocaleString())}),a?.addEventListener(`input`,()=>{V.paceAdjust=Number(a.value);let t=e.querySelector(`#sim-pace-val`);t&&(t.textContent=`${V.paceAdjust>=0?`+`:``}${V.paceAdjust}%`)}),o?.addEventListener(`input`,()=>{V.weatherDrag=Number(o.value);let t=e.querySelector(`#sim-weather-val`);t&&(t.textContent=`-${V.weatherDrag}%`)}),e.querySelector(`#btn-run-sim`)?.addEventListener(`click`,()=>{si();let i=m({game:n,players:r.playersByGame.get(n.id)||[],teamStats:r.teamStats?.teams||{},...V});al.set(n.id,i),D(`Dino DNA Sim complete (${V.nSims.toLocaleString()} runs)`),ul(e,t)}),B===`props`){let i=(r.playersByGame.get(n.id)||[]).slice().sort((e,t)=>{let n={QB:0,RB:1,WR:2,TE:3};return(n[e.pos]??9)-(n[t.pos]??9)||(t.snap_pct_l3??0)-(e.snap_pct_l3??0)}),a=[];for(let e of i){let t=e.pos===`QB`?[`pass_yds`,`rush_yds`,`anytime_td`]:e.pos===`RB`?[`rush_yds`,`rec_yds`,`receptions`,`anytime_td`]:[`rec_yds`,`receptions`,`anytime_td`];for(let n of t){let t=er(r,e,n);t&&(n===`pass_yds`&&t.mean<40||n===`rush_yds`&&t.mean<10||n===`rec_yds`&&t.mean<12||n===`receptions`&&t.mean<1.2||n===`anytime_td`&&t.mean<.12||a.push(t))}}e.querySelectorAll(`[data-game-slip]`).forEach(e=>{e.addEventListener(`click`,()=>{let n=a[Number(e.dataset.gameSlip)];n&&(D(de({player:n.player.name,team:n.player.team,game:n.player.game,market:n.market,side:n.best.side,line:n.best.line,odds:n.best.odds??-110,book:n.best.book,source:n.best.source,trueProb:n.best.trueProb,impliedProb:n.best.impliedProb,ev:n.best.ev})?`Added ${n.player.name} to Slip`:`Already in your Slip`),t.updateChrome())})}),e.querySelectorAll(`[data-open-addline]`).forEach(n=>{n.addEventListener(`click`,()=>{let[r,i]=n.dataset.openAddline.split(`|`);ol={playerName:r,market:i},ul(e,t)})})}e.querySelector(`#btn-close-addline`)?.addEventListener(`click`,()=>{ol=null,ul(e,t)}),e.querySelector(`#addline-backdrop`)?.addEventListener(`click`,n=>{n.target.id===`addline-backdrop`&&(ol=null,ul(e,t))}),e.querySelector(`#game-addline-form`)?.addEventListener(`submit`,n=>{n.preventDefault();let r=new FormData(n.target);se({player:ol.playerName,market:ol.market,book:r.get(`book`),line:r.get(`line`),overOdds:r.get(`overOdds`),underOdds:r.get(`underOdds`),source:`Manual`}),D(`Saved Manual line for ${ol.playerName}`),ol=null,ul(e,t)})}(e,t,n)}(e,t,n.gamesById.get(il)):(il=null,function(e,t){let{data:n}=t;e.innerHTML=`
    <div class="stack-lg">
      <div class="section-head">
        <div>
          <h2 class="section-title">${H===`script`?`📋 Game Script · Pick a Game`:H===`stats`?`📈 Team &amp; Player Stats · Pick a Game`:H===`props`?`📊 Props &amp; Lines · Pick a Game`:`Week ${E(n.week)} NFL Matchups (${n.games.length})`}</h2>
          <div class="section-sub">${H===`script`?`Tap a game to set pace and see the projected score & pass/run lean`:H===`stats`?`Tap any game to jump straight into its Team & Player Stats tab`:H===`props`?`Tap any game to jump straight into its Props & Lines tab`:`Tap any game for Sim, Props, Team & Player Stats, Coaches, Last Meeting, Pocket Clock & Trenches`}</div>
        </div>
      </div>

      <div class="grid-2">
        ${n.games.map(e=>`
          <article class="card stack" style="gap:10px;">
            <div class="row-between">
              <div class="row">
                <span class="team-pill">${E(e.away)}</span>
                <span class="dim" style="font-weight:700;">@</span>
                <span class="team-pill">${E(e.home)}</span>
              </div>
              <span class="dim" style="font-size:11.5px;font-weight:600;">${E(e.kickoff_ct||e.date||``)}</span>
            </div>

            <div class="row-wrap">
              <span class="badge">Line: ${E(dl(e))}</span>
              <span class="badge">O/U: ${e.total==null?`—`:e.total}</span>
              <span class="badge badge-gold">Kong: ${E(eu(e))}</span>
              ${tu(e)}
            </div>

            ${e.weather?.label&&e.roof!==`indoor`&&e.roof!==`dome`&&e.roof!==`closed`?`<div class="dim" style="font-size:11.5px;">${E(e.weather.label)}${function(e){let t=e&&(e.checked_at||e.observed&&e.observed.observed_at);if(!t)return``;let n=new Date(t);if(isNaN(n))return``;let r=n.toLocaleDateString(`en-US`,{weekday:`short`,timeZone:`America/Chicago`}),i=n.toLocaleTimeString(`en-US`,{hour:`numeric`,minute:`2-digit`,timeZone:`America/Chicago`});return` · ${e.observed&&e.observed.observed_at&&!e.checked_at?`observed`:`forecast`} as of ${r} ${i} CT`}(e.weather)}</div>`:``}
            <div class="row-wrap">
              ${e.house_label?`<span class="badge badge-dim">${E(e.house_label)}${e.house_flag?` · agrees with sim vs Vegas`:``}</span>`:``}
              ${e.ref?.name?`<span class="badge badge-dim">🦓 ${E(e.ref.name)}</span>`:``}
            </div>
            ${H===`all`?function(e,t){let n=ss(e.pocketclock,t);if(!n||!Array.isArray(n.sides))return``;let r=n.sides.map(e=>{let t=e.gap==null?as(e.label)+` `+os(e.qb?.name)+`: no NFL time to throw · `+e.defense+` `+N(e.def_clock):as(e.label)+` `+os(e.qb?.name)+` `+N(e.ttt_blend)+` vs `+e.defense+` `+N(e.def_clock)+` · `+rs(e.gap)+` `+(e.gap>=.15?`too slow`:e.gap<=-.15?`clean`:`even`);return`<span class="pc-chip `+is(e.label)+`">`+E(t)+`</span>`}).join(``);return`<button type="button" class="pc-badge" data-open-pane="`+E(t.id)+`" data-pane="pocketclock"><span class="pc-badge-title">⏱ Pocket Clock</span>`+r+`</button>`}(n,e):``}

            <div class="row-between" style="margin-top:2px;">
              <button class="btn btn-sm" data-open-detail="${E(e.id)}">${H===`script`?`Open Game Script →`:H===`stats`?`Team &amp; Player Stats →`:H===`props`?`Props &amp; Lines →`:`Open Matchup Hub`}</button>
              <button class="btn btn-primary btn-sm" data-quick-sim="${E(e.id)}">🦖 Run Sim</button>
            </div>
            ${H===`all`?`<div class="row-wrap"><button class="btn btn-ghost btn-sm" data-open-pane="${E(e.id)}" data-pane="lastmeeting">📅 Last Meeting</button></div>`:``}
          </article>
        `).join(``)}
      </div>
    </div>
  `,e.querySelectorAll(`[data-open-detail]`).forEach(n=>{n.addEventListener(`click`,()=>{t.pushHistory?.(),il=n.dataset.openDetail,B=H===`script`?`script`:H===`stats`?`stats`:H===`props`?`props`:`sim`,ul(e,t),t.updateChrome?.(),window.scrollTo(0,0)})}),e.querySelectorAll(`[data-open-pane]`).forEach(n=>{n.addEventListener(`click`,r=>{r.stopPropagation(),t.pushHistory?.(),il=n.dataset.openPane,B=n.dataset.pane||`sim`,ul(e,t),t.updateChrome?.(),window.scrollTo(0,0)})}),e.querySelectorAll(`[data-quick-sim]`).forEach(r=>{r.addEventListener(`click`,()=>{let i=r.dataset.quickSim;si();let a=n.gamesById.get(i);if(a){let e=m({game:a,players:n.playersByGame.get(a.id)||[],teamStats:n.teamStats?.teams||{},...V});al.set(a.id,e)}t.pushHistory?.(),il=i,B=`sim`,D(`Simulated ${i} (${V.nSims.toLocaleString()} runs)`),ul(e,t),t.updateChrome?.(),window.scrollTo(0,0)})})}(e,t))}function dl(e){return e.spread_label?e.spread_label:Number.isFinite(e.home_spread)?e.home_spread<0?`${e.home} ${e.home_spread}`:e.home_spread>0?`${e.away} -${e.home_spread}`:`PK`:`No Line`}function eu(e){return Number.isFinite(e.kong_spread)?e.kong_spread<0?`${e.home} ${e.kong_spread.toFixed(1)}`:e.kong_spread>0?`${e.away} -${e.kong_spread.toFixed(1)}`:`PK`:`—`}function tu(e){if(e.roof===`indoor`||e.roof===`dome`||e.roof===`closed`)return`<span class="badge badge-dim">🏟 Dome</span>`;let t=e.weather;if(t){let e=t.wet?`🌧`:(t.wind_mph||0)>=14?`💨`:`🌤`;return`<span class="badge ${t.wet||(t.wind_mph||0)>=14?`badge-cyan`:`badge-dim`}">${e} ${t.temp_f??`—`}°F · ${t.wind_mph??0} mph</span>`}return`<span class="badge badge-dim">🌤 Outdoor</span>`}function nu(t,n,r){let i=t.pocketclock?.games?.[r];if(!i||!Array.isArray(i.sides))return 0;let a=i.sides.find(e=>e.offense===n);return!a||!Number.isFinite(a.gap)?0:e(-a.gap*25,-18,18)}function ru(t,n,r){let i=r===`pass_yds`?`QB_PASS`:r===`rush_yds`?`RB_RUSH`:n.pos===`TE`?`TE_REC`:n.pos===`RB`?`RB_REC`:`WR_REC`,a=t.dvp?.teams?.[n.opp]?.[i];return a&&Number.isFinite(a.rank)?{overScore:e((33-a.rank)/32*100,5,100),rank:a.rank,note:a.note||`${n.opp} ranks #${a.rank} in ${i} allowed`}:n.dvp&&Number.isFinite(n.dvp.rank)?{overScore:e((33-n.dvp.rank)/32*100,5,100),rank:n.dvp.rank,note:n.dvp.note||`${n.opp} DvP rank #${n.dvp.rank}`}:{overScore:50,rank:16,note:`Neutral matchup vs ${n.opp}`}}function iu(t,n,r){let i=50,a=[],o=`${n.name.toLowerCase()}|${r}`,s=t.streaksByPlayerMarket?.get(o);if(s){let t=e((s.streak||0)*4,0,32),n=s.l10_n?s.l10/s.l10_n:.5;i=e(35+t+n*35,10,100),a.push(`${s.streak}-gm streak (${s.l10}/${s.l10_n} L10)`)}if(n.trend?.snap?.delta!=null){let t=n.trend.snap.delta;t>.05?(i=e(i+10,0,100),a.push(`snap% up +${(t*100).toFixed(0)}% L3`)):t<-.05&&(i=e(i-12,0,100),a.push(`snap% down ${(t*100).toFixed(0)}% L3`))}return n.trend?.cpoe?.dir===`up`?(i=e(i+8,0,100),a.push(`CPOE trending up L3`)):n.trend?.cpoe?.dir===`down`&&(i=e(i-6,0,100)),{overScore:i,note:a.length?a.join(`, `):`steady recent form`}}function au(t,n){let r=Number(t.snap_pct_l3??t.snap_pct_szn??.5),i=Number(t.proj_targets??0),a=Number(t.proj_carries??0),o=r*55,s=`${Math.round(r*100)}% L3 snaps`;if(n===`pass_yds`)o=t.qb1?88:45,s=t.qb1?`QB1 (${Math.round(r*100)}% snaps)`:`${Math.round(r*100)}% snaps`;else if(n===`rush_yds`)o=e(r*40+a*3.4,15,100),s=`${a.toFixed(1)} proj carries, ${Math.round(r*100)}% snaps`;else if(n===`rec_yds`||n===`receptions`)o=e(r*42+i*6.5,15,100),s=`${i.toFixed(1)} proj targets, ${Math.round(r*100)}% snaps`;else if(n===`anytime_td`){let n=Number(t.rz_car_share??0)+Number(t.gl_car_share??0);o=e(r*45+(i+a)*2.5+n*60,15,100),s=`${(i+a).toFixed(1)} proj opps, ${Math.round(r*100)}% snaps`}return{overScore:o,note:s}}function ou(t,n,r=6){let i=Array.isArray(n.markets)&&n.markets.length?n.markets:[`pass_yds`,`rush_yds`,`rec_yds`,`receptions`],c=Number(n.weights?.edge??50),l=Number(n.weights?.matchup??50),u=Number(n.weights?.form??50),d=Number(n.weights?.volume??50),f=Math.max(1,c+l+u+d),p=Number(n.minEdge??0)/100,m=n.sidePref||`both`,h=[];for(let r of t.players)if(!(r.injury_status&&/out|ir|inactive/i.test(r.injury_status)))for(let g of i){let i=er(t,r,g);if(!i||g===`pass_yds`&&i.mean<150||g===`rush_yds`&&i.mean<25||g===`rec_yds`&&i.mean<28||g===`receptions`&&i.mean<2.8||g===`anytime_td`&&i.mean<.28)continue;let _=[];if(i.hasBookLine?((m===`over`||m===`both`)&&i.bestOver&&_.push(i.bestOver),(m===`under`||m===`both`)&&i.bestUnder&&_.push(i.bestUnder)):p<=.01&&_.push(i.best),!_.length)continue;let v=ru(t,r,g),ee=nu(t,r.team,r.game),b=iu(t,r,g),x=au(r,g);for(let t of _){let m=t.side===`under`,_=t.ev??0;if(t.ev!=null&&_<p||t.ev==null&&p>.01)continue;let te=t.ev==null?e((t.trueProb-.45)*180,15,72):e(45+_*320,0,100),S=e(m?100-v.overScore-ee*.6:v.overScore+ee*.6,5,100),C=m?e(100-b.overScore,5,100):b.overScore,ne=m?e(100-x.overScore,10,100):x.overScore,re=t.ev==null?-8:5,ie=e((te*c+S*l+C*u+ne*d)/f+re,1,99.5),ae=m?`Under`:`Over`,w=y[g]||g,oe=t.ev==null?`Model median ${i.median.toFixed(1)} (${o(t.trueProb)} hit rate, no book line)`:`${s(t.ev)} EV (${o(t.trueProb)} true vs ${a(t.odds)} at ${t.book})`,se=[`Model projects ${i.mean.toFixed(1)} ${w} vs ${ae} ${t.line} — ${oe}.`];l>=40&&se.push(v.note+`.`),d>=40&&se.push(`Volume: ${x.note}.`),u>=40&&b.note!==`steady recent form`&&se.push(`Form: ${b.note}.`),h.push({botId:n.id,botName:n.name,botAvatar:n.avatar,player:r.name,team:r.team,opp:r.opp,pos:r.pos,game:r.game,market:g,marketLabel:w,side:t.side,line:t.line,odds:t.odds,book:t.book,source:t.source,trueProb:t.trueProb,impliedProb:t.impliedProb,ev:t.ev,mean:i.mean,score:Number(ie.toFixed(1)),rationale:se.join(` `)})}}h.sort((e,t)=>t.score-e.score);let g=new Set,_=[];for(let e of h)if(!g.has(e.player)&&(g.add(e.player),_.push(e),_.length>=r))break;return _}function su(e,t=[]){let n=t.map(t=>({bot:t,picks:ou(e,t,8)})),r=new Map;for(let{bot:e,picks:t}of n)for(let n of t){let t=`${n.player.toLowerCase()}|${n.market}|${n.side}`;r.has(t)||r.set(t,{...n,bots:[],scores:[]});let i=r.get(t);i.bots.push({id:e.id,name:e.name,avatar:e.avatar,score:n.score}),i.scores.push(n.score)}let i=[...r.values()].filter(e=>e.bots.length>=2).map(e=>({...e,avgScore:Number((e.scores.reduce((e,t)=>e+t,0)/e.scores.length).toFixed(1)),botCount:e.bots.length})).sort((e,t)=>t.botCount-e.botCount||t.avgScore-e.avgScore);return{byBot:n.map(e=>({bot:e.bot,picks:e.picks.slice(0,5)})),consensus:i}}var cu=``,lu={star:`<path d='M12 3l2.8 5.8 6.2.9-4.5 4.4 1.1 6.2L12 17.4l-5.6 2.9 1.1-6.2L3 9.7l6.2-.9z'/>`,board:`<rect x='3' y='3' width='7' height='7' rx='1.5'/><rect x='14' y='3' width='7' height='7' rx='1.5'/><rect x='3' y='14' width='7' height='7' rx='1.5'/><rect x='14' y='14' width='7' height='7' rx='1.5'/>`,war:`<path d='M4 18V6h4l4 5 4-5h4v12h-4v-6l-4 5-4-5v6z'/>`,games:`<path d='M4 7h6l2 3h8v9H4z'/><path d='M8 7V5h8v2'/>`,stats:`<path d='M4 20V10M10 20V4M16 20v-7M22 20H2'/>`,props:`<path d='M4 6h16M4 12h10M4 18h14'/><circle cx='18' cy='12' r='2.5'/>`,juicy:`<path d='M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3-1-3 0-6 1-9.5z'/>`,script:`<rect x='5' y='3' width='14' height='18' rx='2'/><path d='M9 8h6M9 12h6M9 16h3'/><path d='M15 15l2 2 3-4'/>`,calc:`<rect x='4' y='3' width='16' height='18' rx='2'/><path d='M8 8h8M8 12h3M13 12h3M8 16h3M13 16h3'/>`,streaks:`<path d='M3 17l5-6 4 3 8-9'/><path d='M14 5h6v6'/>`,books:`<path d='M4 5h16v14H4z'/><path d='M4 9h16M8 13h3M8 16h6'/>`,bank:`<path d='M4 18V6'/><path d='M4 18h16'/><path d='M7 14l3-4 3 2 5-7'/>`,locker:`<path d='M5 4h14v16H5z'/><path d='M9 4v16M5 9h4M5 14h4'/><path d='M13 9h5M13 13h5'/>`,refs:`<rect x='6' y='3' width='12' height='18' rx='2'/><path d='M6 8h12M6 12h12M6 16h12'/>`,shame:`<circle cx='12' cy='12' r='9'/><path d='M5.6 5.6l12.8 12.8'/>`,notes:`<path d='M6 3h9l5 5v13H6z'/><path d='M15 3v5h5'/><path d='M8 12h8M8 16h6'/>`,slip:`<path d='M7 3h10a2 2 0 0 1 2 2v16l-3-2-3 2-3-2-3 2V5a2 2 0 0 1 2-2z'/>`,settings:`<circle cx='12' cy='12' r='3'/><path d='M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z'/>`};function uu(e){return`
    <button type="button" class="kh-pill" style="--a:${e.a};--b:${e.b}" data-home-go="${e.key}">
      <span class="kh-ico"><svg viewBox="0 0 24 24" aria-hidden="true">${lu[e.icon]||``}</svg></span>
      <span class="kh-txt">
        <strong>${e.title}</strong>
        <em>${e.sub||``}</em>
        ${e.badge?`<span class="kh-badge">${E(e.badge)}</span>`:``}
      </span>
      <span class="kh-go" aria-hidden="true">›</span>
    </button>`}function du(e,t){let{data:n,navigate:r}=t,i=C(),c=ea(i.bankroll),l=n.games.filter(e=>!e.completed).slice().sort((e,t)=>String(e.kickoff||e.date||``).localeCompare(String(t.kickoff||t.date||``)))[0],u=su(n,i.bots),d=u.consensus[0]||null,f=tr(n,{marketFilter:`all`,query:``,limit:15}),p=f.find(e=>e.hasBookLine)||f[0]||null,m=null;d?m={player:d.player,team:d.team,opp:d.opp,pos:d.pos,game:d.game,market:d.market,marketLabel:d.marketLabel,side:d.side,line:d.line,odds:d.odds,book:d.book,source:d.source,trueProb:d.trueProb,impliedProb:d.impliedProb,ev:d.ev,badge:`${d.botCount}-Bot Consensus · ${String(d.game||``).replace(`@`,` @ `)}`}:p&&(m={player:p.player.name,team:p.player.team,opp:p.player.opp,pos:p.player.pos,game:p.player.game,market:p.market,marketLabel:y[p.market]||p.market,side:p.best.side,line:p.best.line,odds:p.best.odds,book:p.best.book,source:p.best.source,trueProb:p.best.trueProb,impliedProb:p.best.impliedProb,ev:p.best.ev,badge:String(p.player.game||``).replace(`@`,` @ `)});let h=i.sportsbooks.filter(e=>e.active).length,g=i.slip.length,_=(n.streaks?.rows||[]).length,v=cu.trim(),ee=v.toLowerCase(),b=v?ir(n,v,8):[],x=v?n.games.filter(e=>e.id.toLowerCase().includes(ee)||e.away.toLowerCase().includes(ee)||e.home.toLowerCase().includes(ee)):[],te=[{key:`board`,icon:`board`,title:`The Card · Prop Board`,sub:`Props, best lines, EV% & slip`,badge:`${h} Active Books`,a:`#06B6D4`,b:`#3B82F6`},{key:`warroom`,icon:`war`,title:E(i.warRoomName||`War Room`),sub:`Your bots & consensus picks`,badge:`${i.bots.length} Bot${i.bots.length===1?``:`s`}${u.consensus.length?` · ${u.consensus.length} Consensus`:``}`,a:`#8B5CF6`,b:`#EC4899`},{key:`juicy`,icon:`juicy`,title:`Juicy Matchup`,sub:`Soft defenses, big roles`,a:`#EF4444`,b:`#F59E0B`},{key:`scriptpick`,icon:`script`,title:`Game Script`,sub:`Score, pace &amp; pass/run lean`,a:`#10B981`,b:`#06B6D4`},{key:`games`,icon:`games`,title:`Matchups`,sub:`Sim, weather, coaches, Pocket Clock`,badge:`${n.games.length} Games`,a:`#F97316`,b:`#F59E0B`},{key:`statspick`,icon:`stats`,title:`Team &amp; Player Stats`,sub:`Ranks, pace & roster usage`,a:`#3B82F6`,b:`#6366F1`},{key:`propspick`,icon:`props`,title:`Props &amp; Lines by Game`,sub:`Every prop & book line by game`,a:`#10B981`,b:`#06B6D4`},{key:`streaks`,icon:`streaks`,title:`Alt Line Streaks`,sub:`L10 hit rates & breakeven prices`,badge:`${_} Active`,a:`#14B8A6`,b:`#22C55E`},{key:`calc`,icon:`calc`,title:`Calculator`,sub:`Hit odds and fair price for any line`,a:`#0EA5E9`,b:`#2563EB`},{key:`books`,icon:`books`,title:`Sportsbooks &amp; Lines`,sub:`9+ books · import your own lines`,badge:i.userLines.length?`${i.userLines.length} Imported`:`${h} Active`,a:`#0EA5E9`,b:`#6366F1`},{key:`bankroll`,icon:`bank`,title:`Bankroll`,sub:`Units, pick grader & simulator`,badge:`${O(c.balance)} · 1u=$${c.unitSize}`,a:`#22C55E`,b:`#84CC16`},{key:`locker`,icon:`locker`,title:`Locker Room Chatter`,sub:`Beat notes, practice & roster moves`,a:`#A855F7`,b:`#6366F1`},{key:`refs`,icon:`refs`,title:`Refs`,sub:`Crew tendencies & over/ATS rates`,a:`#EAB308`,b:`#F97316`},{key:`shame`,icon:`shame`,title:`Wall of Shame`,sub:i.wallOfShame.length?`${i.wallOfShame.length} player${i.wallOfShame.length===1?``:`s`} on your do-not-bet list`:`Your do-not-bet list · starts empty`,a:`#EF4444`,b:`#991B1B`},{key:`notes`,icon:`notes`,title:`Private Notes`,sub:i.notes.length?`${i.notes.length} local note${i.notes.length===1?``:`s`} saved on this device`:`Your own local notes, tags & search`,a:`#F43F5E`,b:`#A855F7`},{key:`slip`,icon:`slip`,title:`Bet Slip &amp; Parlay`,sub:`Parlay odds, EV% & sizing`,badge:g?`${g} Leg${g===1?``:`s`}`:`0 Legs`,a:`#06B6D4`,b:`#10B981`},{key:`settings`,icon:`settings`,title:`Settings &amp; Sound`,sub:`Sound ${ui()?`Muted`:`On`} · tests, backup & info`,a:`#64748B`,b:`#3B82F6`}];e.innerHTML=`
    <section class="kh-home stack">
      <div class="kh-hero">
        <span class="kh-kicker">WEEK ${E(n.week)} · PICK YOUR SPOT</span>
        <h2>Kong: NFL Bet Crusher</h2>
        ${l?`<p>Next up: <strong>${E(l.away)} @ ${E(l.home)}</strong>${l.kickoff_ct?` · ${E(l.kickoff_ct)}`:``}</p>`:``}
      </div>

      <div class="kh-search-wrap">
        <div class="kh-search-box">
          <span class="kh-search-ico" aria-hidden="true">🔍</span>
          <input
            id="home-quick-search"
            class="input kh-search-input"
            type="search"
            placeholder="Search player or game"
            value="${E(cu)}"
            autocomplete="off"
          />
          ${v?`<button type="button" class="btn btn-ghost btn-xs" id="home-search-clear">✕</button>`:``}
        </div>

        ${v?`
          <div class="kh-search-results card stack" style="gap:10px;">
            ${b.length===0&&x.length===0?`<div class="muted" style="font-size:13px;">No players or games matching "${E(v)}".</div>`:``}
            ${b.length>0?`<div class="stack" style="gap:6px;">
                    <div class="kpi-label">Players (${b.length}) — Tap for Stats &amp; 2026 Game Logs</div>
                    <div class="grid-2" style="gap:6px;">
                      ${b.map(e=>`
                        <button type="button" class="card-inner row-between kh-search-hit" data-open-player="${E(e.name)}" data-player-team="${E(e.team)}">
                          <div style="text-align:left;min-width:0;">
                            <strong style="color:var(--gold);">${E(e.name)}</strong>
                            <div class="dim" style="font-size:11.5px;">${E([e.pos,e.team,e.opp?`vs `+e.opp:``].filter(Boolean).join(` · `))}</div>
                          </div>
                          <span class="badge badge-cyan">Stats ›</span>
                        </button>
                      `).join(``)}
                    </div>
                  </div>`:``}
            ${x.length>0?`<div class="stack" style="gap:6px;">
                    <div class="kpi-label">Games (${x.length}) — Tap for Matchup Hub</div>
                    <div class="grid-2" style="gap:6px;">
                      ${x.map(e=>`
                        <button type="button" class="card-inner row-between kh-search-hit" data-search-game="${E(e.id)}">
                          <div class="row">
                            <span class="team-pill">${E(e.away)}</span>
                            <span class="dim">@</span>
                            <span class="team-pill">${E(e.home)}</span>
                          </div>
                          <span class="dim" style="font-size:11.5px;">${E(e.kickoff_ct||``)} ›</span>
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
            <span class="kh-ico"><svg viewBox="0 0 24 24" aria-hidden="true">${lu.star}</svg></span>
            <span class="kh-txt">
              <strong>Bet of the Slate</strong>
              <span class="kh-hero-body">
              <em class="kh-hero-line">
                ${k(m.player,`kh-hero-player`)}
                <span>${m.side===`under`?`Under`:`Over`} ${m.line} ${E(m.marketLabel)}${m.odds==null?``:` (${a(m.odds)} · ${E(m.book)})`}</span>
              </em>
              <span class="row-wrap">
                <span class="kh-badge">${E(m.badge)}</span>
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
        ${te.map(uu).join(``)}
      </div>
    </section>
  `,e.querySelector(`#home-quick-search`)?.addEventListener(`input`,n=>{cu=n.target.value;let r=n.target.selectionStart;du(e,t);let i=e.querySelector(`#home-quick-search`);i&&(i.focus(),r!=null&&i.setSelectionRange(r,r))}),e.querySelector(`#home-search-clear`)?.addEventListener(`click`,()=>{cu=``,du(e,t),e.querySelector(`#home-quick-search`)?.focus()}),e.querySelectorAll(`[data-search-game]`).forEach(e=>{e.addEventListener(`click`,()=>{r(`matchups`,{gameId:e.dataset.searchGame,gameSubTab:`sim`})})}),e.querySelector(`#btn-hero-add-slip`)?.addEventListener(`click`,e=>{e.stopPropagation(),m&&(D(de({player:m.player,team:m.team,game:m.game,market:m.market,side:m.side,line:m.line,odds:m.odds??-110,book:m.book,source:m.source,trueProb:m.trueProb,impliedProb:m.impliedProb,ev:m.ev})?`Added ${m.player} to Slip`:`Already in your Slip`),t.updateChrome())}),e.querySelector(`[data-hero-card]`)?.addEventListener(`click`,e=>{e.target.closest(`button`)||r(d?`warroom`:`board`)});let S={board:()=>r(`board`),warroom:()=>r(`warroom`),games:()=>r(`matchups`,{gameId:null,listMode:`all`}),juicy:()=>r(`juicy`),scriptpick:()=>r(`matchups`,{gameId:null,listMode:`script`}),calc:()=>r(`calc`),statspick:()=>r(`matchups`,{gameId:null,listMode:`stats`}),propspick:()=>r(`matchups`,{gameId:null,listMode:`props`}),streaks:()=>r(`more`,{sub:`streaks`}),books:()=>r(`lines`,{sub:`books`}),bankroll:()=>r(`more`,{sub:`bankroll`}),locker:()=>r(`more`,{sub:`locker`}),refs:()=>r(`more`,{sub:`refs`}),shame:()=>r(`more`,{sub:`shame`}),notes:()=>r(`more`,{sub:`notes`}),slip:()=>r(`lines`,{sub:`slip`}),settings:()=>r(`more`,{sub:`settings`})};e.querySelectorAll(`[data-home-go]`).forEach(e=>{e.addEventListener(`click`,t=>{t.stopPropagation(),S[e.dataset.homeGo]?.()})})}var U=`hub`,ed=!1,W={winRate:55,avgOdds:-110,numBets:100},G=null,td=`All`,nd=``,rd=null,K=null,id=null,q=`ALL`,ad=``,od=`chatter`,sd=`refs`,cd=``,ld=`all`;function ud(){return{activeSub:U,lockerTeam:q,lockerTab:od,refsSubTab:sd}}function dd(e={}){e.activeSub&&(U=e.activeSub),e.lockerTeam&&(q=e.lockerTeam),e.lockerTab&&(od=e.lockerTab),e.refsSubTab&&(sd=e.refsSubTab)}function ef(e){let t=U;(U=e||`hub`)===`streaks`?(U=`refs`,sd=`streaks`):e===`refs`&&(sd=`refs`),U===`locker`&&t!==`locker`&&(ed=!1),U!==`locker`&&(ed=!1)}function tf(){ed=!1}function nf(e,t){U===`locker`&&!ed&&(ed=!0,li()),U===`hub`?of(e,t):U===`bankroll`?sf(e,t):U===`notes`?cf(e,t):U===`shame`?lf(e,t):U===`locker`?uf(e,t):U===`refs`?df(e,t):U===`settings`?ep(e,t):of(e,t)}function rf(e,t){return`
    <div class="section-head" style="margin-bottom:0;">
      <div>
        <h2 class="section-title">${e}</h2>
        ${t?`<div class="section-sub">${t}</div>`:``}
      </div>
    </div>
  `}function af(e,t){e.querySelector(`#btn-more-back`)?.addEventListener(`click`,()=>{t.goBack?t.goBack():(ef(`hub`),nf(e,t))})}function of(e,t){let{data:n}=t,r=C(),i=ea(r.bankroll);e.innerHTML=`
    <div class="stack-lg">
      <div class="section-head">
        <div>
          <h2 class="section-title">More Tools &amp; Research</h2>
          <div class="section-sub">Bankroll analytics, private workspace, beat intel, refs &amp; settings</div>
        </div>
      </div>

      <div class="grid-2">
        ${[{id:`bankroll`,ico:`💰`,title:`Bankroll & Simulator`,sub:`${O(i.balance)} balance · 1u = $${i.unitSize} · ${i.totalPicks} picks`},{id:`notes`,ico:`📝`,title:`Private Notes`,sub:r.notes.length?`${r.notes.length} saved note${r.notes.length===1?``:`s`}`:`Empty — capture game & player research`},{id:`shame`,ico:`🧱`,title:`Wall of Shame`,sub:r.wallOfShame.length?`${r.wallOfShame.length} player${r.wallOfShame.length===1?``:`s`} shamed`:`Empty — add players who burned your tickets`},{id:`locker`,ico:`🎙`,title:`Locker Room Chatter`,sub:`Beat updates, Wed–Fri practice log & roster moves (${n.week?`Wk ${n.week}`:`Live`})`},{id:`refs`,ico:`🦓`,title:`Referees & Streaks`,sub:`${(n.referees?.refs||[]).length} ref crews & ${(n.streaks?.rows||[]).length} active player streaks`},{id:`settings`,ico:`⚙️`,title:`Settings, Audio & Backup`,sub:`Sound: ${ui()?`Muted`:`On`} · Export/Import JSON · Responsible Gaming`}].map(e=>`
          <button class="hub-tile" data-more-open="${e.id}">
            <div class="hub-ico">${e.ico}</div>
            <div style="flex:1;min-width:0;">
              <div style="font-weight:800;font-size:15px;">${E(e.title)}</div>
              <div class="muted" style="font-size:12px;margin-top:2px;">${E(e.sub)}</div>
            </div>
            <span class="dim" style="font-size:18px;">›</span>
          </button>
        `).join(``)}
      </div>
    </div>
  `,e.querySelectorAll(`[data-more-open]`).forEach(n=>{n.addEventListener(`click`,()=>{t.pushHistory?.(),ef(n.dataset.moreOpen),nf(e,t),t.updateChrome?.(),window.scrollTo(0,0)})})}function sf(e,t){let n=C(),r=ea(n.bankroll);G||=h({startingBankroll:r.balance,unitSize:r.unitSize,winRate:W.winRate/100,avgOdds:W.avgOdds,numBets:W.numBets,trials:1e3}),e.innerHTML=`
    <div class="stack-lg">
      ${rf(`💰 Bankroll Tracker`,`Customizable bankroll, pick log & 1,000-trial Monte Carlo`)}

      <div class="kpi-grid">
        <div class="kpi-tile">
          <div class="kpi-label">Current Balance</div>
          <div class="kpi-value text-emerald">${O(r.balance)}</div>
          <div class="kpi-sub">Start: ${O(r.starting)}</div>
        </div>
        <div class="kpi-tile">
          <div class="kpi-label">Net Units</div>
          <div class="kpi-value ${r.netUnits>=0?`text-gold`:`text-crimson`}">${r.netUnits>=0?`+`:``}${r.netUnits.toFixed(2)}u</div>
          <div class="kpi-sub">${O(r.netProfit)} net</div>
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
                  ${n.sportsbooks.map(e=>`<option value="${E(e.name)}">${E(e.name)}</option>`).join(``)}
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
            <div class="section-sub">Projects bankroll trajectory and risk of ruin from current balance (${O(r.balance)})</div>
          </div>
          <button class="btn btn-primary btn-sm" id="btn-run-brsim">🦖 Run 1,000 Trials</button>
        </div>

        <div class="grid-3">
          <div class="range-wrap">
            <div class="range-head"><span class="muted">Assumed Win Rate</span><span class="mono text-emerald" id="br-wr-lbl">${W.winRate}%</span></div>
            <input id="br-wr-slider" type="range" min="40" max="68" step="1" value="${W.winRate}" />
          </div>
          <div class="range-wrap">
            <div class="range-head"><span class="muted">Average Odds</span><span class="mono text-gold" id="br-odds-lbl">${a(W.avgOdds)}</span></div>
            <input id="br-odds-slider" type="range" min="-150" max="150" step="5" value="${W.avgOdds}" />
          </div>
          <div class="range-wrap">
            <div class="range-head"><span class="muted">Number of Bets</span><span class="mono text-cyan" id="br-bets-lbl">${W.numBets}</span></div>
            <input id="br-bets-slider" type="range" min="25" max="300" step="25" value="${W.numBets}" />
          </div>
        </div>

        <div class="kpi-grid">
          <div class="kpi-tile"><div class="kpi-label">Median Ending</div><div class="kpi-value text-gold">${O(G.median)}</div><div class="kpi-sub">EV/Bet: ${s(G.evPct)}</div></div>
          <div class="kpi-tile"><div class="kpi-label">10th / 90th Pct</div><div class="kpi-value" style="font-size:15px;">${O(G.p10)} / ${O(G.p90)}</div><div class="kpi-sub">Downside / Upside</div></div>
          <div class="kpi-tile"><div class="kpi-label">Profit Probability</div><div class="kpi-value text-emerald">${o(G.profitProb)}</div><div class="kpi-sub">Ending &gt; Start</div></div>
          <div class="kpi-tile"><div class="kpi-label">Risk of Ruin</div><div class="kpi-value ${G.riskOfRuin>.1?`text-crimson`:`text-cyan`}">${o(G.riskOfRuin)}</div><div class="kpi-sub">1,000 trials</div></div>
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
                      <strong>${E(e.label)}</strong>
                      ${(()=>{let n=function(e,t){let n=String(t||``).toLowerCase();if(!n||!e)return null;for(let t of e.players||[])if(t?.name&&t.name.length>=4&&n.includes(t.name.toLowerCase()))return t.name;for(let t of e.playerLogsByNormName?.values()||[])if(t?.name&&t.name.length>=4&&n.includes(t.name.toLowerCase()))return t.name;return null}(t.data,e.label);return n?` <span class="dim">·</span> ${k(n,`player-link-sm`)}`:``})()}
                      <div class="dim" style="font-size:11.5px;">${E(e.date)} · ${E(e.book)} · ${a(e.odds)} · Stake ${O(e.stake)}</div>
                    </div>
                    <span class="badge ${n}">${E(e.result.toUpperCase())}</span>
                  </div>
                  <div class="row-wrap">
                    <button class="btn btn-xs ${e.result===`win`?`btn-emerald`:`btn-ghost`}" data-grade="${E(e.id)}:win">Win</button>
                    <button class="btn btn-xs ${e.result===`loss`?`btn-danger`:`btn-ghost`}" data-grade="${E(e.id)}:loss">Loss</button>
                    <button class="btn btn-xs ${e.result===`push`?`btn-primary`:`btn-ghost`}" data-grade="${E(e.id)}:push">Push</button>
                    <button class="btn btn-xs btn-ghost" data-grade="${E(e.id)}:pending">Pending</button>
                    <button class="btn btn-xs btn-danger" data-del-pick="${E(e.id)}" style="margin-left:auto;">Delete</button>
                  </div>
                </div>
              `}).join(``)}
          </div>
        `}
      </section>
    </div>
  `,af(e,t),e.querySelector(`#br-config-form`)?.addEventListener(`submit`,n=>{n.preventDefault();let r=new FormData(n.target);ot({starting:r.get(`starting`),unitSize:r.get(`unitSize`)}),G=null,D(`Bankroll settings saved`),sf(e,t)}),e.querySelector(`#br-log-form`)?.addEventListener(`submit`,n=>{n.preventDefault();let r=new FormData(n.target);st({label:r.get(`label`),odds:r.get(`odds`),stake:r.get(`stake`),book:r.get(`book`),source:`Manual`}),D(`Pick logged to bankroll`),sf(e,t)}),e.querySelector(`#br-wr-slider`)?.addEventListener(`input`,t=>{W.winRate=Number(t.target.value),e.querySelector(`#br-wr-lbl`).textContent=`${W.winRate}%`}),e.querySelector(`#br-odds-slider`)?.addEventListener(`input`,t=>{let n=Number(t.target.value);n>-100&&n<100&&(n=n>=0?100:-100),W.avgOdds=n,e.querySelector(`#br-odds-lbl`).textContent=a(n)}),e.querySelector(`#br-bets-slider`)?.addEventListener(`input`,t=>{W.numBets=Number(t.target.value),e.querySelector(`#br-bets-lbl`).textContent=`${W.numBets}`}),e.querySelector(`#btn-run-brsim`)?.addEventListener(`click`,()=>{si(),G=h({startingBankroll:r.balance,unitSize:r.unitSize,winRate:W.winRate/100,avgOdds:W.avgOdds,numBets:W.numBets,trials:1e3}),D(`1,000-trial bankroll simulation complete`),sf(e,t)}),e.querySelectorAll(`[data-grade]`).forEach(n=>{n.addEventListener(`click`,()=>{let[r,i]=n.dataset.grade.split(`:`);ct(r,i),G=null,sf(e,t)})}),e.querySelectorAll(`[data-del-pick]`).forEach(n=>{n.addEventListener(`click`,()=>{lt(n.dataset.delPick),G=null,D(`Pick deleted`),sf(e,t)})})}function cf(e,t){let n=C(),r=[`All`,`Game`,`Player`,`Strategy`,`General`],i=nd.trim().toLowerCase(),a=n.notes.filter(e=>!(td!==`All`&&e.tag!==td||i&&!e.title.toLowerCase().includes(i)&&!e.body.toLowerCase().includes(i)));e.innerHTML=`
    <div class="stack-lg">
      ${rf(`📝 Private Notes`,`Stored strictly on-device`)}

      <div class="row-between" style="gap:8px;">
        <input id="notes-search" class="input" type="search" placeholder="Search notes..." value="${E(nd)}" />
        <button class="btn btn-primary" id="btn-new-note" style="flex-shrink:0;">+ New Note</button>
      </div>

      <div class="pill-row">
        ${r.map(e=>`<button class="pill-btn ${td===e?`active`:``}" data-note-tag="${e}">${e}</button>`).join(``)}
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
                <strong style="font-size:15px;">${E(e.title)}</strong>
                <span class="badge badge-gold">${E(e.tag)}</span>
              </div>
              <div class="muted" style="font-size:13px;white-space:pre-wrap;">${E(e.body)}</div>
              <div class="row-between">
                <span class="dim" style="font-size:11px;">${E((e.updatedAt||e.createdAt||``).slice(0,10))}</span>
                <div class="row">
                  <button class="btn btn-ghost btn-xs" data-edit-note="${E(e.id)}">Edit</button>
                  <button class="btn btn-danger btn-xs" data-del-note="${E(e.id)}">Delete</button>
                </div>
              </div>
            </article>
          `).join(``)}
        </div>
      `}

      ${rd?`
        <div class="modal-backdrop" id="note-modal-bg">
          <div class="modal-sheet stack">
            <div class="row-between">
              <h3 class="section-title">${rd.id?`Edit Note`:`New Private Note`}</h3>
              <button class="btn btn-ghost btn-xs" id="btn-close-note">✕</button>
            </div>
            <form id="note-form" class="stack">
              <div class="form-row">
                <div class="field"><label>Title</label><input class="input" name="title" required value="${E(rd.title||``)}" placeholder="e.g. PHI Wind Angle" /></div>
                <div class="field">
                  <label>Tag</label>
                  <select class="select" name="tag">
                    ${[`Game`,`Player`,`Strategy`,`General`].map(e=>`<option value="${e}" ${(rd.tag||`General`)===e?`selected`:``}>${e}</option>`).join(``)}
                  </select>
                </div>
              </div>
              <div class="field"><label>Notes</label><textarea class="textarea" name="body" rows="5" required placeholder="Write your research notes...">${E(rd.body||``)}</textarea></div>
              <button class="btn btn-primary btn-block" type="submit">Save Note</button>
            </form>
          </div>
        </div>
      `:``}
    </div>
  `,af(e,t),e.querySelector(`#notes-search`)?.addEventListener(`input`,n=>{nd=n.target.value;let r=n.target.selectionStart;cf(e,t);let i=e.querySelector(`#notes-search`);i&&(i.focus(),r!=null&&i.setSelectionRange(r,r))}),e.querySelectorAll(`[data-note-tag]`).forEach(n=>{n.addEventListener(`click`,()=>{td=n.dataset.noteTag,cf(e,t)})}),e.querySelector(`#btn-new-note`)?.addEventListener(`click`,()=>{rd={title:``,tag:`Game`,body:``},cf(e,t)}),e.querySelectorAll(`[data-edit-note]`).forEach(r=>{r.addEventListener(`click`,()=>{let i=n.notes.find(e=>e.id===r.dataset.editNote);i&&(rd={...i},cf(e,t))})}),e.querySelectorAll(`[data-del-note]`).forEach(n=>{n.addEventListener(`click`,()=>{dt(n.dataset.delNote),D(`Note deleted`),cf(e,t)})}),e.querySelector(`#btn-close-note`)?.addEventListener(`click`,()=>{rd=null,cf(e,t)}),e.querySelector(`#note-modal-bg`)?.addEventListener(`click`,n=>{n.target.id===`note-modal-bg`&&(rd=null,cf(e,t))}),e.querySelector(`#note-form`)?.addEventListener(`submit`,n=>{n.preventDefault();let r=new FormData(n.target);ut({id:rd.id||void 0,title:r.get(`title`),tag:r.get(`tag`),body:r.get(`body`)}),rd=null,D(`Note saved`),cf(e,t)})}function lf(e,t){let n=C().wallOfShame;e.innerHTML=`
    <div class="stack-lg">
      ${rf(`🧱 Wall of Shame`,`Personal Do-Not-Bet list with optional photo upload`)}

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
              ${e.photo?`<img src="${e.photo}" alt="${E(e.player)}" class="shame-photo" />`:``}
              <div class="row-between">
                <div>
                  ${k(e.player,`player-link-lg`)}
                  ${e.teamPos?`<span class="muted" style="font-size:12px;"> · ${E(e.teamPos)}</span>`:``}
                </div>
                <span class="badge badge-crimson">${E(e.date||``)}</span>
              </div>
              <div style="font-size:13.5px;color:var(--text-muted);">${E(e.caption)}</div>
              <div class="row" style="justify-content:flex-end;">
                <button class="btn btn-ghost btn-xs" data-edit-shame="${E(e.id)}">Edit</button>
                <button class="btn btn-danger btn-xs" data-del-shame="${E(e.id)}">Delete</button>
              </div>
            </article>
          `).join(``)}
        </div>
      `}

      ${K?`
        <div class="modal-backdrop" id="shame-modal-bg">
          <div class="modal-sheet stack">
            <div class="row-between">
              <h3 class="section-title">${K.id?`Edit Wall of Shame Entry`:`Add to Wall of Shame`}</h3>
              <button class="btn btn-ghost btn-xs" id="btn-close-shame">✕</button>
            </div>
            <form id="shame-form" class="stack">
              <div class="form-row">
                <div class="field"><label>Player Name</label><input class="input" name="player" required value="${E(K.player||``)}" placeholder="Player Name" /></div>
                <div class="field"><label>Team / Position</label><input class="input" name="teamPos" value="${E(K.teamPos||``)}" placeholder="e.g. WR · DAL" /></div>
              </div>
              <div class="field"><label>Date</label><input class="input" name="date" type="date" value="${E(K.date||new Date().toISOString().slice(0,10))}" /></div>
              <div class="field"><label>Crime / Caption</label><textarea class="textarea" name="caption" rows="3" required placeholder="Dropped wide-open TD on 4th down to kill the 4-leg parlay...">${E(K.caption||``)}</textarea></div>
              <div class="field">
                <label>Optional Photo (auto-resized to max 480px JPEG)</label>
                <input id="shame-photo-input" class="input" type="file" accept="image/*" />
                ${id?`<div class="stack" style="margin-top:6px;">
                        <img src="${id}" alt="Preview" class="shame-photo" style="max-height:150px;" />
                        <button type="button" class="btn btn-ghost btn-xs" id="btn-clear-photo">Remove Photo</button>
                      </div>`:``}
              </div>
              <button class="btn btn-primary btn-block" type="submit">Save to Wall of Shame</button>
            </form>
          </div>
        </div>
      `:``}
    </div>
  `,af(e,t),e.querySelector(`#btn-add-shame`)?.addEventListener(`click`,()=>{K={player:``,teamPos:``,caption:``,date:new Date().toISOString().slice(0,10)},id=null,lf(e,t)}),e.querySelectorAll(`[data-edit-shame]`).forEach(r=>{r.addEventListener(`click`,()=>{let i=n.find(e=>e.id===r.dataset.editShame);i&&(K={...i},id=i.photo||null,lf(e,t))})}),e.querySelectorAll(`[data-del-shame]`).forEach(n=>{n.addEventListener(`click`,()=>{(function(e){x.wallOfShame=x.wallOfShame.filter(t=>t.id!==e),S()})(n.dataset.delShame),D(`Removed from Wall of Shame`),lf(e,t)})}),e.querySelector(`#btn-close-shame`)?.addEventListener(`click`,()=>{id=K=null,lf(e,t)}),e.querySelector(`#shame-modal-bg`)?.addEventListener(`click`,n=>{n.target.id===`shame-modal-bg`&&(id=K=null,lf(e,t))}),e.querySelector(`#shame-photo-input`)?.addEventListener(`change`,async n=>{let r=n.target.files?.[0];if(r)try{id=await ta(r,480,.78),D(`Photo resized and attached`),lf(e,t)}catch(e){D(e.message||`Could not process photo`)}}),e.querySelector(`#btn-clear-photo`)?.addEventListener(`click`,()=>{id=null,lf(e,t)}),e.querySelector(`#shame-form`)?.addEventListener(`submit`,n=>{n.preventDefault();let r=new FormData(n.target);en({id:K.id||void 0,player:r.get(`player`),teamPos:r.get(`teamPos`),date:r.get(`date`),caption:r.get(`caption`),photo:id}),id=K=null,D(`Saved to Wall of Shame`),lf(e,t)})}function uf(e,t){let{data:n}=t,r=n.lockerRoom?.teams||{},i=Object.keys(r).sort(),a=ad.trim().toLowerCase(),o=[];for(let e of i){if(q!==`ALL`&&e!==q)continue;let t=r[e]?.items||[];for(let n of t)(!a||(n.player||``).toLowerCase().includes(a)||(n.headline||``).toLowerCase().includes(a)||(n.team||e).toLowerCase().includes(a))&&o.push({...n,team:n.team||e})}o.sort((e,t)=>String(t.published_at||``).localeCompare(String(e.published_at||``)));let s=n.practiceLog?.days||{},c=new Map;for(let e of[`Wed`,`Thu`,`Fri`]){let t=s[e]||{};for(let[n,r]of Object.entries(t)){let[t,i]=n.split(`|`);q!==`ALL`&&i!==q||a&&!t.toLowerCase().includes(a)&&!(i||``).toLowerCase().includes(a)||(c.has(n)||c.set(n,{player:t,team:i||``,Wed:`—`,Thu:`—`,Fri:`—`}),c.get(n)[e]=r)}}let l=[...c.values()].sort((e,t)=>{let n=e=>e.Fri===`DNP`||e.Thu===`DNP`?0:e.Fri===`LP`||e.Thu===`LP`?1:2;return n(e)-n(t)||e.team.localeCompare(t.team)}),u=(n.rosterMoves?.team_changes||[]).filter(e=>(q===`ALL`||e.from===q||e.to===q)&&(!a||(e.player||``).toLowerCase().includes(a))),d=(n.rosterMoves?.espn_diff||[]).filter(e=>(q===`ALL`||e.from===q||e.to===q)&&(!a||(e.player||``).toLowerCase().includes(a)));e.innerHTML=`
    <div class="stack-lg">
      ${rf(`🎙 Locker Room Chatter`,`Updated ${n.lockerRoom?.updated_ct||`Week `+n.week}`)}

      <div class="form-row">
        <select id="locker-team-sel" class="select">
          <option value="ALL" ${q===`ALL`?`selected`:``}>All 32 Teams</option>
          ${i.map(e=>`<option value="${E(e)}" ${q===e?`selected`:``}>${E(e)} — ${E(r[e]?.name||e)}</option>`).join(``)}
        </select>
        <input id="locker-search" class="input" type="search" placeholder="Search player or keyword..." value="${E(ad)}" />
      </div>

      <div class="segmented">
        <button class="seg-btn ${od===`chatter`?`active`:``}" data-ltab="chatter">Beat Chatter (${o.length})</button>
        <button class="seg-btn ${od===`practice`?`active`:``}" data-ltab="practice">Practice Log (${l.length})</button>
        <button class="seg-btn ${od===`roster`?`active`:``}" data-ltab="roster">Roster Moves (${u.length+d.length})</button>
      </div>

      ${od===`chatter`?o.length===0?`<div class="empty-state">No beat chatter matching your filter.</div>`:`<div class="grid-2">
                ${o.slice(0,50).map(e=>{let t=(e.score??0)<0?`badge-crimson`:(e.score??0)>0?`badge-emerald`:`badge-dim`;return`
                    <article class="card stack" style="gap:7px;">
                      <div class="row-between">
                        <div class="row">
                          <span class="team-pill">${E(e.team)}</span>
                          ${e.player?k(e.player):`<strong>Team Update</strong>`}
                        </div>
                        <span class="badge ${t}">${e.score==null?E(e.kind||`Beat`):`Impact ${e.score>0?`+`:``}${e.score}`}</span>
                      </div>
                      <div style="font-size:13px;">${E(e.headline||e.summary||``)}</div>
                      ${e.impact?`<div class="text-gold" style="font-size:12px;font-weight:600;">${E(e.impact)}</div>`:``}
                      <div class="row-between dim" style="font-size:11.5px;">
                        <span>${E(e.source||`Beat`)}</span>
                        <span>${E(e.published_ct||``)}</span>
                      </div>
                    </article>
                  `}).join(``)}
              </div>`:od===`practice`?`<div class="table-wrap">
                <table class="data-table">
                  <thead><tr><th>Team</th><th>Player</th><th>Wed</th><th>Thu</th><th>Fri</th></tr></thead>
                  <tbody>
                    ${l.slice(0,120).map(e=>{let t=e=>e===`DNP`?`<span class="badge badge-crimson">DNP</span>`:e===`LP`?`<span class="badge badge-gold">LP</span>`:e===`FP`?`<span class="badge badge-emerald">FP</span>`:`<span class="dim">—</span>`;return`<tr>
                          <td><strong>${E(e.team)}</strong></td>
                          <td style="text-transform:capitalize;">${k(e.player)}</td>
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
                              <div>${k(e.player)} <span class="dim">${E(e.position||``)}</span></div>
                              <span class="badge badge-cyan">${E(e.from||`FA`)} → ${E(e.to||`FA`)}</span>
                            </div>`).join(``)}
                </div>
                <div class="card stack">
                  <h3 class="section-title">Roster / Practice Squad Diff (${d.length})</h3>
                  <div class="grid-2">
                    ${d.slice(0,40).map(e=>`<div class="card-inner stack" style="gap:4px;">
                          <div class="row-between">
                            ${k(e.player)}
                            <span class="badge ${e.status===`active`?`badge-emerald`:`badge-dim`}">${E(e.status||``)}</span>
                          </div>
                          <div class="dim" style="font-size:12px;">${E(e.note||`${e.from||``} → ${e.to||``}`)}</div>
                        </div>`).join(``)}
                  </div>
                </div>
              </div>`}
    </div>
  `,af(e,t),e.querySelector(`#locker-team-sel`)?.addEventListener(`change`,n=>{q=n.target.value,uf(e,t)}),e.querySelector(`#locker-search`)?.addEventListener(`input`,n=>{ad=n.target.value;let r=n.target.selectionStart;uf(e,t);let i=e.querySelector(`#locker-search`);i&&(i.focus(),r!=null&&i.setSelectionRange(r,r))}),e.querySelectorAll(`[data-ltab]`).forEach(n=>{n.addEventListener(`click`,()=>{od=n.dataset.ltab,uf(e,t)})})}function df(e,t){let{data:n}=t,r=Array.isArray(n.referees?.refs)?n.referees.refs:[],i=Array.isArray(n.referees?.assignments)?n.referees.assignments:[],s=new Map;i.forEach(e=>{e.referee&&s.set(e.referee.toLowerCase(),e.game)});let c=Array.isArray(n.streaks?.rows)?n.streaks.rows:[],l=[...new Set(c.map(e=>e.market).filter(Boolean))],u=cd.trim().toLowerCase(),d=c.filter(e=>!(ld!==`all`&&e.market!==ld||u&&!(e.player||``).toLowerCase().includes(u)&&!(e.team||``).toLowerCase().includes(u)&&!(e.game||``).toLowerCase().includes(u)));e.innerHTML=`
    <div class="stack-lg">
      ${rf(`🦓 Referees & Streaks`,`Crew penalty profiles & active player hit streaks`)}

      <div class="segmented">
        <button class="seg-btn ${sd===`refs`?`active`:``}" data-rsub="refs">Referees (${r.length})</button>
        <button class="seg-btn ${sd===`streaks`?`active`:``}" data-rsub="streaks">Streaks (${c.length})</button>
      </div>

      ${sd===`refs`?`<div class="grid-2">
              ${r.slice().sort((e,t)=>+!!s.has(t.name.toLowerCase())-!!s.has(e.name.toLowerCase())||(t.flags_pg??0)-(e.flags_pg??0)).map(e=>{let t=s.get(e.name.toLowerCase()),r=(e.types||[]).slice(0,3);return`
                  <article class="card stack" style="gap:8px;">
                    <div class="row-between">
                      <div>
                        <strong style="font-size:15px;">${E(e.name)}</strong>
                        <div class="dim" style="font-size:11.5px;">${e.games??`—`} games sampled</div>
                      </div>
                      ${t?`<span class="badge badge-gold">Wk ${E(n.week)}: ${E(t)}</span>`:`<span class="badge badge-dim">Off / Unassigned</span>`}
                    </div>
                    <div class="form-row">
                      <div class="card-inner"><div class="dim" style="font-size:11px;">Flags / Penalty Yds</div><div class="mono" style="font-weight:800;">${e.flags_pg??`—`} / ${e.penalty_yards_pg??`—`} yds</div></div>
                      <div class="card-inner"><div class="dim" style="font-size:11px;">Over % · Home ATS</div><div class="mono" style="font-weight:800;">${o(e.over)} · ${o(e.home_ats)}</div></div>
                    </div>
                    ${r.length?`<div class="row-wrap">
                            ${r.map(e=>`<span class="badge badge-dim">${E(e.type.replace(/_/g,` `))}: ${e.per_game?.toFixed(2)??`—`}/g</span>`).join(``)}
                          </div>`:``}
                  </article>
                `}).join(``)}
            </div>`:`<div class="stack">
              <div class="form-row">
                <input id="streaks-search" class="input" type="search" placeholder="Search player or team..." value="${E(cd)}" />
                <select id="streaks-mkt" class="select">
                  <option value="all" ${ld===`all`?`selected`:``}>All Markets</option>
                  ${l.map(e=>`<option value="${E(e)}" ${ld===e?`selected`:``}>${E(e.replace(/_/g,` `))}</option>`).join(``)}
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
                        <td>${k(e.player)} <span class="dim">${E(e.team)} (${E(e.game)})</span></td>
                        <td>${E(e.market_label||e.market)} <strong class="text-gold">${e.rung}+</strong></td>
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
  `,af(e,t),e.querySelectorAll(`[data-rsub]`).forEach(n=>{n.addEventListener(`click`,()=>{sd=n.dataset.rsub,df(e,t)})}),e.querySelector(`#streaks-search`)?.addEventListener(`input`,n=>{cd=n.target.value;let r=n.target.selectionStart;df(e,t);let i=e.querySelector(`#streaks-search`);i&&(i.focus(),r!=null&&i.setSelectionRange(r,r))}),e.querySelector(`#streaks-mkt`)?.addEventListener(`change`,n=>{ld=n.target.value,df(e,t)})}function ep(e,t){let n=C(),r=ui();e.innerHTML=`
    <div class="stack-lg">
      ${rf(`⚙️ Settings`,`Audio, sportsbooks, API key & local data controls`)}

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
          <input class="input" name="apiKey" type="password" value="${E(n.oddsApiKey)}" placeholder="Your own The Odds API v4 key (saved on-device only)" />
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
  `,af(e,t),e.querySelector(`#btn-settings-mute`)?.addEventListener(`click`,()=>{di(!ui()),t.updateChrome(),ep(e,t)}),e.querySelector(`#test-dino`)?.addEventListener(`click`,()=>{ui()?D(`Audio is muted — unmute to hear sound`):(si(),D(`Playing Dino DNA`))}),e.querySelector(`#test-warroom`)?.addEventListener(`click`,()=>{ui()?D(`Audio is muted — unmute to hear sound`):(ci(),D(`Playing War Room Shout`))}),e.querySelector(`#test-locker`)?.addEventListener(`click`,()=>{ui()?D(`Audio is muted — unmute to hear sound`):(li(),D(`Playing Locker Room Clip`))}),e.querySelector(`#btn-goto-books`)?.addEventListener(`click`,()=>{t.navigate(`lines`,{sub:`books`})}),e.querySelector(`#settings-apikey-form`)?.addEventListener(`submit`,e=>{e.preventDefault(),ue(new FormData(e.target).get(`apiKey`)),D(`Odds API key updated`)}),e.querySelector(`#btn-export-json`)?.addEventListener(`click`,()=>{let e=tn(),t=new Blob([e],{type:`application/json`}),n=URL.createObjectURL(t),r=document.createElement(`a`);r.href=n,r.download=`kong-nfl-bet-crusher-backup-${new Date().toISOString().slice(0,10)}.json`,r.click(),URL.revokeObjectURL(n),D(`Exported local data JSON`)}),e.querySelector(`#input-import-json`)?.addEventListener(`change`,n=>{let r=n.target.files?.[0];if(!r)return;let i=new FileReader;i.onload=()=>{try{nn(String(i.result||``)),D(`Backup imported successfully!`),t.updateChrome(),ep(e,t)}catch(e){D(e.message||`Invalid JSON backup file`)}},i.readAsText(r)}),e.querySelector(`#btn-clear-all`)?.addEventListener(`click`,()=>{window.confirm(`Clear all local data (custom bots, lines, bankroll, notes, Wall of Shame)?`)&&(rn(),G=null,D(`All local data cleared`),t.updateChrome(),ep(e,t))})}var J=`—`,Y=e=>e==null||!Number.isFinite(Number(e))?J:Number(e).toFixed(1),X=(e,t=1)=>e==null||!Number.isFinite(Number(e))?J:(Number(e)*100).toFixed(t)+`%`,tp=e=>e==null||!Number.isFinite(Number(e))?J:Number(e).toFixed(1)+`%`,np=(e,t=1)=>e==null||!Number.isFinite(Number(e))?J:(Number(e)>=0?`+`:``)+Number(e).toFixed(t);function rp(e,t){return t.length?`<div class="table-wrap"><table class="data-table hs-table"><thead><tr>`+e.map(e=>`<th>`+E(e)+`</th>`).join(``)+`</tr></thead><tbody>`+t.map(e=>`<tr>`+e.map((e,t)=>`<td`+(t?` class="mono"`:``)+`>`+(e??J)+`</td>`).join(``)+`</tr>`).join(``)+`</tbody></table></div>`:`<p class="hs-muted">No data on file.</p>`}function ip(e){let t=e.filter(e=>e[1]!=null&&e[1]!==``&&e[1]!==J);return t.length?`<dl class="hs-kv">`+t.map(e=>`<div><dt>`+E(e[0])+`</dt><dd>`+e[1]+`</dd></div>`).join(``)+`</dl>`:``}function ap(e,t,n){return t?`<section class="card stack hs-card"><h3 class="section-title">`+e+`</h3>`+t+(n?`<p class="hs-muted" style="font-size:11.5px;">`+n+`</p>`:``)+`</section>`:``}function op(e,t){let n=e.hubExtra?.players||{};return n[t.name+`|`+t.team]||Object.entries(n).find(([e])=>e.split(`|`)[0]===t.name)?.[1]||null}var sp={rush_att:`Rush Att`,rush_td:`Rush TDs`,rec_td:`Rec TDs`,rush_rec_yds:`Rush+Rec Yds`,pass_td:`Pass TDs`,pass_att:`Pass Att`,interceptions:`Interceptions`},cp={snap:`Snap %`,routes:`Routes`,targets:`Targets`,carries:`Carries`,sep:`Separation`,cushion:`Cushion`,yac:`YAC over expected`,catch:`Catch %`,ttt:`Time to throw`,ryoe:`Rush yards over expected`,eff:`Rushing efficiency`,air:`Air yards`,cpoe:`CPOE`};function lp(e,t){return t==null?J:[`snap`,`catch`].includes(e)?X(t):e===`ttt`?Number(t).toFixed(2)+`s`:e===`yac`||e===`ryoe`||e===`cpoe`?np(t):Number(t).toFixed(1)}var up=new Map,dp=new Map,em={QB:[[`C/ATT`,[`completions`,`passingAttempts`],`/`],[`PASS YDS`,[`passingYards`]],[`TD`,[`passingTouchdowns`]],[`INT`,[`interceptions`,`passingInterceptions`]],[`SACK`,[`sacks`]],[`CAR`,[`rushingAttempts`]],[`RUSH YDS`,[`rushingYards`]]],RB:[[`CAR`,[`rushingAttempts`]],[`RUSH YDS`,[`rushingYards`]],[`RUSH TD`,[`rushingTouchdowns`]],[`TGT`,[`receivingTargets`]],[`REC`,[`receptions`]],[`REC YDS`,[`receivingYards`]]],WR:[[`TGT`,[`receivingTargets`]],[`REC`,[`receptions`]],[`REC YDS`,[`receivingYards`]],[`TD`,[`receivingTouchdowns`]],[`LNG`,[`longReception`]]],K:[[`FG`,[`fieldGoalsMade-fieldGoalAttempts`]],[`LNG`,[`longFieldGoalMade`]],[`XP`,[`extraPointsMade-extraPointAttempts`]],[`PTS`,[`totalKickingPoints`]]]};em.FB=em.RB,em.TE=em.WR,em.PK=em.K;async function tm(e){if(up.has(e))return up.get(e);let t=typeof AbortController==`function`?new AbortController:null,n=t?setTimeout(()=>t.abort(),12e3):null,r=fetch(e,t?{signal:t.signal}:{}).then(e=>{if(!e.ok)throw Error(`ESPN `+e.status);return e.json()}).finally(()=>n&&clearTimeout(n));return up.set(e,r),r.catch(()=>up.delete(e)),r}var nm=(e,t)=>`https://site.web.api.espn.com/apis/common/v3/sports/football/nfl/athletes/`+encodeURIComponent(e)+`/gamelog`+(t?`?season=`+encodeURIComponent(t):``);async function rm(e,t=2026){let n=e.querySelector(`#espn-career`);if(!n)return;let r=n.dataset.espnId,i=n.dataset.pos,a=dp.get(r)||t,o=null,s=null,c=null,l=null;try{o=await tm(nm(r,t)),s=a===t?o:await tm(nm(r,a))}catch(e){l=e}try{c=await tm(`https://site.web.api.espn.com/apis/common/v3/sports/football/nfl/athletes/`+encodeURIComponent(r)+`/stats`)}catch{}if(!n.isConnected)return;let u=`<h3 class="section-title">Game log &amp; career · ESPN</h3><div class="row-wrap year-chips">`+function(e,t){let n=(e&&e.filters||[]).find(e=>e.name===`season`),r=n?(n.options||[]).map(e=>Number(e.value)).filter(Boolean):[];return r.length?r.sort((e,t)=>t-e):[t]}(o||s,t).map(e=>`<button type="button" class="chip`+(e===a?` active`:``)+`" data-espn-year="`+e+`">`+e+`</button>`).join(``)+`</div>`;if(u+=l?`<p class="hs-muted">ESPN game log didn't load. Reopen this player to retry.</p>`:function(e,t,n){let r=e.names||[],i=e.events||{},a=em[t]||em.RB,o=(e,t,n)=>{let i=t.map(t=>{let n=r.indexOf(t);return n<0?null:e[n]});return i.some(e=>e==null)?J:n?i.join(n):i[0]},s=(e.seasonTypes||[]).filter(e=>/Regular|Postseason/.test(e.displayName||``)),c=``;for(let e of s){let t=[];for(let n of e.categories||[])for(let e of n.events||[]){let n=i[e.eventId]||{},r=n.opponent?.abbreviation||n.opponent?.displayName||``,s=n.atVs===`@`?`@`:`vs`,c=n.gameResult?n.gameResult+` `+(n.score||``):``;t.push({week:n.week??``,sort:n.gameDate||``,r:[E(String(n.week??``)),E(s+` `+r),E(c.trim()),...a.map(t=>E(String(o(e.stats||[],t[1],t[2]))))]})}t.sort((e,t)=>String(t.sort).localeCompare(String(e.sort))),t.length&&(c+=`<h4>`+E(e.displayName||n)+`</h4>`+rp([`Wk`,`Opp`,`Result`,...a.map(e=>e[0])],t.map(e=>e.r)))}return c||`<p class="hs-muted">No `+E(n)+` games on ESPN for this player.</p>`}(s,i,a),c){let e=function(e,t){let n=``;for(let r of e.categories||[]){if(t!==`QB`&&/passing/i.test(r.name||r.displayName||``)||/defense|defensive/i.test(r.name||r.displayName||``)&&!/^(LB|CB|S|DE|DT|DL|DB)$/.test(t))continue;let e=r.labels||[],i=(r.statistics||[]).map(e=>[E((e.season?.year??``)+` `+(e.teamSlug,``)+(e.teamAbbreviation||``)).trim(),...(e.stats||[]).map(e=>E(String(e)))]);r.totals&&i.length&&i.push([`Career`,...r.totals.map(e=>E(String(e)))]),i.length&&(n+=`<h4>`+E(r.displayName||r.name||``)+`</h4>`+rp([`Season`,...e],i))}return n}(c,i);e&&(u+=`<h4>Season totals &amp; career</h4>`+e)}u+=`<p class="hs-muted" style="font-size:11.5px;">Source: ESPN regular-season stats and game logs.</p>`,n.innerHTML=u,n.querySelectorAll(`[data-espn-year]`).forEach(n=>n.addEventListener(`click`,()=>{dp.set(r,Number(n.dataset.espnYear)),rm(e,t)}))}var im=null;function Z(e,t=1){return e==null||e===``||!Number.isFinite(Number(e))?`—`:Number(e).toFixed(t)}function am(e){return e==null||!Number.isFinite(Number(e))?`—`:`${Math.round(Number(e)*100)}%`}function om(e,t,n){let{data:r}=t,i=rr(r,n?.name,n?.team),c=i.slate,l=i.pos||``,d=l===`QB`,f=(i.name||`?`).split(/\s+/).map(e=>e[0]).join(``).slice(0,2).toUpperCase(),p=d?`pass_yds`:l===`RB`?`rush_yds`:`rec_yds`,m=function(e,t,n){let r=T(t),i=[],a=e.lastmeeting?.games?Object.values(e.lastmeeting.games):[];for(let e of a){let t=e?.meeting;if(t?.players){for(let[e,a]of Object.entries(t.players))if(!(n&&e!==n)){for(let[n,o]of Object.entries(a||{}))if(Array.isArray(o))for(let a of o){let o=typeof a==`string`?a:a?.name;o&&T(o)===r&&i.push({group:n,row:typeof a==`string`?{}:a,team:e,meeting:t})}}}}return i}(r,i.name,i.team),h=i.practice&&(i.practice.Wed!==`—`||i.practice.Thu!==`—`||i.practice.Fri!==`—`);if(e.innerHTML=`
    <div class="stack-lg player-page">
      <section class="hero-card stack" style="gap:12px;">
        <div class="row-between" style="flex-wrap:wrap;gap:10px;align-items:flex-start;">
          <div class="row" style="gap:12px;align-items:center;">
            <div class="player-avatar">
              ${i.headshot?`<img src="${E(i.headshot)}" alt="${E(i.name)}" class="player-headshot-img" onerror="this.remove()" />`:``}
              <span>${E(f)}</span>
            </div>
            <div style="min-width:0;">
              <div class="player-name" data-no-link>${E(i.name)}</div>
              <div class="row-wrap" style="margin-top:4px;">
                ${i.team?`<span class="team-pill">${E(i.team)}</span>`:``}
                ${l?`<span class="badge badge-gold">${E(l)}</span>`:``}
                ${i.opp?`<span class="badge badge-dim">vs ${E(i.opp)}</span>`:``}
                ${c?.injury_status&&String(c.injury_status).toLowerCase()!==`active`?`<span class="badge badge-crimson">🩹 ${E(String(c.injury_status).toUpperCase())}</span>`:``}
              </div>
            </div>
          </div>

          ${i.gameId?`<button type="button" class="btn btn-primary btn-sm" data-player-game="${E(i.gameId)}">
                  ${E(i.gameId.replace(`@`,` @ `))} →
                </button>`:``}
        </div>

        ${c?.injury_note?`<div class="card-inner" style="font-size:12.5px;color:#FCA5A5;">🩹 ${E(c.injury_note)}</div>`:``}

        ${h?`<div class="row-wrap">
                <span class="dim" style="font-size:11.5px;font-weight:700;">Practice Log:</span>
                <span class="badge badge-dim">Wed: ${E(i.practice.Wed)}</span>
                <span class="badge badge-dim">Thu: ${E(i.practice.Thu)}</span>
                <span class="badge badge-dim">Fri: ${E(i.practice.Fri)}</span>
              </div>`:``}

        ${c?`<div class="stat-grid">
                <div class="stat-box"><span>Snap % (Szn / L3)</span><strong class="mono">${am(c.snap_pct_szn)} / ${am(c.snap_pct_l3)}</strong></div>
                ${c.proj_targets?`<div class="stat-box"><span>Proj Targets</span><strong class="mono text-cyan">${Z(c.proj_targets)}</strong></div>`:``}
                ${c.proj_carries?`<div class="stat-box"><span>Proj Carries</span><strong class="mono text-cyan">${Z(c.proj_carries)}</strong></div>`:``}
                ${c.rz_car_share?`<div class="stat-box"><span>RZ Carry Share</span><strong class="mono">${am(c.rz_car_share)}</strong></div>`:``}
                ${c.gl_car_share?`<div class="stat-box"><span>GL Carry Share</span><strong class="mono">${am(c.gl_car_share)}</strong></div>`:``}
                ${d&&c.time_to_throw!=null?`<div class="stat-box"><span>NGS TTT (Szn/L3)</span><strong class="mono">${Z(c.time_to_throw,2)}s / ${Z(c.time_to_throw_l3,2)}s</strong></div>`:``}
                ${d&&c.ngs_cpoe!=null?`<div class="stat-box"><span>NGS CPOE</span><strong class="mono">${c.ngs_cpoe>=0?`+`:``}${Z(c.ngs_cpoe)}</strong></div>`:``}
                ${d&&c.ngs_air_yards!=null?`<div class="stat-box"><span>NGS Air Yards</span><strong class="mono">${Z(c.ngs_air_yards)}</strong></div>`:``}
                ${d&&c.ngs_aggr!=null?`<div class="stat-box"><span>NGS Aggr %</span><strong class="mono">${am(c.ngs_aggr)}</strong></div>`:``}
              </div>`:``}

        ${c?.dvp?.note?`<div class="card-inner" style="font-size:12.5px;">
                <span class="text-gold" style="font-weight:800;">🛡 DvP Matchup:</span> ${E(c.dvp.note)}
              </div>`:``}

        ${c?.splits?.env?.sunday||c?.splits?.vs_opp?.line?`<div class="row-wrap" style="font-size:12px;">
                ${c.splits.vs_opp?.line?`<span class="badge badge-dim">⚔️ ${E(c.splits.vs_opp.line)}</span>`:``}
                ${c.splits.env?.sunday?`<span class="badge badge-cyan">🌤 ${E(c.splits.env.sunday)}</span>`:``}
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
                      <strong style="font-size:15px;">${E(y[e.market]||e.market)}</strong>
                      ${e.mean==null?``:`<div class="dim" style="font-size:11.5px;">Mean <strong style="color:var(--text);">${e.market===`anytime_td`?o(e.mean):Z(e.mean)}</strong></div>`}
                    </div>
                    <span class="badge ${un(e.best.source)}">${E(ln(e.best.source))}</span>
                  </div>

                  ${p?`<div>
                          <div class="q-bar-track">
                            <div class="q-bar-iqr" style="left:${h}%;width:${g}%;"></div>
                            <div class="q-bar-med" style="left:${_}%;"></div>
                          </div>
                          <div class="row-between dim mono" style="font-size:11px;margin-top:4px;">
                            <span>Floor p10: ${Z(c,0)}</span>
                            <span style="color:var(--text);">Med p50: ${Z(u,0)}</span>
                            <span>Ceil p90: ${Z(f,0)}</span>
                          </div>
                        </div>`:``}

                  <div class="row-between" style="padding-top:4px;border-top:1px solid var(--border);">
                    <div>
                      <div style="font-weight:800;color:var(--gold);font-size:14px;">
                        ${e.best.side===`under`?`Under`:`Over`} ${e.best.line}
                        <span class="mono" style="color:var(--text);">${e.best.odds==null?`Model`:a(e.best.odds)}</span>
                      </div>
                      <div class="dim" style="font-size:11.5px;">${e.hasBookLine?E(e.best.book):`Add line above for exact EV%`}</div>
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
            <h3 class="section-title">📅 ${E(r.season)} Game Logs</h3>
            <div class="section-sub">${i.logs.length} game${i.logs.length===1?``:`s`} recorded · Season &amp; Last-3 averages</div>
          </div>
        </div>

        ${function(e,t){if(!t)return``;let n=t.season,r=t.l3;return e===`QB`?`
      <div class="grid-2">
        <div class="card-inner stack" style="gap:6px;">
          <div class="kpi-label">Season Averages (${n.games}g)</div>
          <div class="stat-grid">
            <div class="stat-box"><span>Pass Yds/g</span><strong class="text-gold mono">${Z(n.pyPg)}</strong></div>
            <div class="stat-box"><span>Cmp %</span><strong class="mono">${o(n.cmpPct,1)}</strong></div>
            <div class="stat-box"><span>TD / INT</span><strong class="mono">${n.ptdTotal} / ${n.intTotal}</strong></div>
            <div class="stat-box"><span>Rush Yds/g</span><strong class="mono">${Z(n.ryPg)}</strong></div>
            <div class="stat-box"><span>PPR / g</span><strong class="text-cyan mono">${Z(n.pprPg)}</strong></div>
          </div>
        </div>
        <div class="card-inner stack" style="gap:6px;">
          <div class="kpi-label">Last 3 Games (${r.games}g)</div>
          <div class="stat-grid">
            <div class="stat-box"><span>Pass Yds/g</span><strong class="text-emerald mono">${Z(r.pyPg)}</strong></div>
            <div class="stat-box"><span>Cmp %</span><strong class="mono">${o(r.cmpPct,1)}</strong></div>
            <div class="stat-box"><span>TD / INT</span><strong class="mono">${r.ptdTotal} / ${r.intTotal}</strong></div>
            <div class="stat-box"><span>Rush Yds/g</span><strong class="mono">${Z(r.ryPg)}</strong></div>
            <div class="stat-box"><span>PPR / g</span><strong class="text-cyan mono">${Z(r.pprPg)}</strong></div>
          </div>
        </div>
      </div>
    `:`
    <div class="grid-2">
      <div class="card-inner stack" style="gap:6px;">
        <div class="kpi-label">Season Averages (${n.games}g)</div>
        <div class="stat-grid">
          ${e===`RB`?`<div class="stat-box"><span>Car / g</span><strong class="mono">${Z(n.carPg)}</strong></div><div class="stat-box"><span>Rush Yds/g</span><strong class="text-gold mono">${Z(n.ryPg)}</strong></div>`:``}
          <div class="stat-box"><span>Rec / Tgt</span><strong class="mono">${Z(n.recPg)} / ${Z(n.tgtPg)}</strong></div>
          <div class="stat-box"><span>Rec Yds/g</span><strong class="text-gold mono">${Z(n.recyPg)}</strong></div>
          <div class="stat-box"><span>Total TDs</span><strong class="mono">${n.skillTd}</strong></div>
          <div class="stat-box"><span>PPR / g</span><strong class="text-cyan mono">${Z(n.pprPg)}</strong></div>
        </div>
      </div>
      <div class="card-inner stack" style="gap:6px;">
        <div class="kpi-label">Last 3 Games (${r.games}g)</div>
        <div class="stat-grid">
          ${e===`RB`?`<div class="stat-box"><span>Car / g</span><strong class="mono">${Z(r.carPg)}</strong></div><div class="stat-box"><span>Rush Yds/g</span><strong class="text-emerald mono">${Z(r.ryPg)}</strong></div>`:``}
          <div class="stat-box"><span>Rec / Tgt</span><strong class="mono">${Z(r.recPg)} / ${Z(r.tgtPg)}</strong></div>
          <div class="stat-box"><span>Rec Yds/g</span><strong class="text-emerald mono">${Z(r.recyPg)}</strong></div>
          <div class="stat-box"><span>Total TDs</span><strong class="mono">${r.skillTd}</strong></div>
          <div class="stat-box"><span>PPR / g</span><strong class="text-cyan mono">${Z(r.pprPg)}</strong></div>
        </div>
      </div>
    </div>
  `}(l,i.logSummary)}

        ${i.logs.length===0?`<div class="empty-state" style="padding:20px;">No ${E(r.season)} regular-season game logs on file for ${E(i.name)}.</div>`:d?`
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
                      <td><strong>${E(e.opp)}</strong></td>
                      <td class="mono">${e.cmp}/${e.att}</td>
                      <td class="mono text-gold" style="font-weight:800;">${e.py}</td>
                      <td class="mono">${e.ptd}/${e.int}</td>
                      <td class="mono">${e.car}</td>
                      <td class="mono">${e.ry}</td>
                      <td class="mono text-cyan" style="font-weight:700;">${Z(e.ppr)}</td>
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
                      <td><strong>${E(e.opp)}</strong></td>
                      <td class="mono">${e.car}</td>
                      <td class="mono ${l===`RB`?`text-gold`:``}" style="${l===`RB`?`font-weight:800;`:``}">${e.ry}</td>
                      <td class="mono">${e.rec}/${e.tgt}</td>
                      <td class="mono ${l===`RB`?``:`text-gold`}" style="${l===`RB`?``:`font-weight:800;`}">${e.recy}</td>
                      <td class="mono">${e.rtd+e.rectd}</td>
                      <td class="mono text-cyan" style="font-weight:700;">${Z(e.ppr)}</td>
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
                  <strong>${E(e.market_label||e.market)} <span class="text-gold">${E(e.rung)}+</span></strong>
                  <span class="badge badge-emerald">🔥 ${E(e.streak)} straight</span>
                </div>
                <div class="muted mono" style="font-size:12px;">
                  L10: ${E(e.l10)}/${E(e.l10_n)} · Szn: ${E(e.season_hits)}/${E(e.season_n)} · True ${o(e.true_p)} · BE ${a(e.breakeven)}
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
                    <span class="team-pill">${E(e.team)}</span>
                    <span class="badge ${t}">${e.score==null?E(e.kind||`Beat`):`Impact ${e.score>0?`+`:``}${e.score}`}</span>
                  </div>
                  <div style="font-size:13px;">${E(e.headline||e.summary||``)}</div>
                  ${e.impact?`<div class="text-gold" style="font-size:12px;font-weight:600;">${E(e.impact)}</div>`:``}
                  <div class="row-between dim" style="font-size:11.5px;">
                    <span>${E(e.source||`Beat`)}</span>
                    <span>${E(e.published_ct||``)}</span>
                  </div>
                </article>
              `}).join(``)}
          </div>
        </section>
      `:``}

      ${m.length>0?`
        <section class="card stack">
          <h3 class="section-title">📜 Last Meeting Box Score</h3>
          ${m.map(e=>`
            <div class="card-inner">
              <div class="kpi-label">${E(e.meeting.round||`Previous Meeting`)} · ${E(e.meeting.away)} ${E(e.meeting.away_score??``)} @ ${E(e.meeting.home)} ${E(e.meeting.home_score??``)}</div>
              <div style="font-size:13px;margin-top:3px;"><strong>${E(e.group)}</strong>: ${E(function(e,t){return e===`passing`?`${t.c_att??`—`} cmp/att · ${t.yds??`—`} yds · ${t.td??0} TD · ${t.int??0} INT`:e===`rushing`?`${t.car??`—`} car · ${t.yds??`—`} yds · ${t.td??0} TD`:e===`receiving`?`${t.rec??t.receptions??`—`} rec · ${t.tgt??`—`} tgt · ${t.yds??`—`} yds · ${t.td??0} TD`:`Played`}(e.group,e.row))}</div>
            </div>
          `).join(``)}
        </section>
      `:``}

      ${function(e,t){let n=op(e,t),r=t.slate?.espn_id||t.espn_id;return`<div class="stack-lg player-hub-extras">`+function(e,t){let n=t?.season;if(!n)return``;let r=e.slate?.stats||{},i=e.pos,a=n.games==null?``:` (`+n.games+`g)`,o;return o=i===`QB`?[[`Att/g`,Y(n.att_pg)+a],[`Comp/g`,Y(n.comp_pg)],[`Pass yds/g`,Y(n.pass_yds_pg)+(r.pass_yds?.mean==null?``:` <span class="dim">sim `+Y(r.pass_yds.mean)+`</span>`)],[`Carries/g`,Y(n.carries_pg)+(r.rush_att?.mean==null?``:` <span class="dim">sim `+Y(r.rush_att.mean)+`</span>`)],[`Rush yds/g`,Y(n.rush_yds_pg)+(r.rush_yds?.mean==null?``:` <span class="dim">sim `+Y(r.rush_yds.mean)+`</span>`)],[`Pass yds total`,n.pass_yds==null?null:Number(n.pass_yds).toLocaleString()+(n.pass_yds_high==null?``:` · high `+n.pass_yds_high)]]:i===`RB`?[[`Carry share`,tp(n.car_share)+a],[`Carries/g`,Y(n.carries_pg)+(r.rush_att?.mean==null?``:` <span class="dim">sim `+Y(r.rush_att.mean)+`</span>`)],[`Rush yds/g`,Y(n.rush_yds_pg)+(r.rush_yds?.mean==null?``:` <span class="dim">sim `+Y(r.rush_yds.mean)+`</span>`)],[`Target share`,tp(n.tgt_share)],[`Targets/g`,Y(n.tgt_pg)],[`Rec/g`,Y(n.rec_pg)+(r.receptions?.mean==null?``:` <span class="dim">sim `+Y(r.receptions.mean)+`</span>`)],[`Rec yds/g`,Y(n.rec_yds_pg)+(r.rec_yds?.mean==null?``:` <span class="dim">sim `+Y(r.rec_yds.mean)+`</span>`)],[`Catch %`,n.tgt?tp(n.rec/n.tgt*100):null],[`Routes/g`,Y(n.routes_pg)],[`Rush yds total`,n.rush_yds==null?null:n.rush_yds+(n.rush_yds_high==null?``:` · high `+n.rush_yds_high)]]:[[`Target share`,tp(n.tgt_share)+a],[`Targets/g`,Y(n.tgt_pg)],[`Rec/g`,Y(n.rec_pg)+(r.receptions?.mean==null?``:` <span class="dim">sim `+Y(r.receptions.mean)+`</span>`)],[`Rec yds/g`,Y(n.rec_yds_pg)+(r.rec_yds?.mean==null?``:` <span class="dim">sim `+Y(r.rec_yds.mean)+`</span>`)],[`Catch %`,n.tgt?tp(n.rec/n.tgt*100):null],[`Routes/g`,n.routes_pg==null?null:Y(n.routes_pg)+(n.route_pct==null?``:` · `+X(n.route_pct)+` of dropbacks`)],[`Targets total`,n.tgt==null?null:n.tgt+` (`+Y(n.tgt_pg)+`/g)`],[`Receptions total`,n.rec==null?null:n.rec+` (`+Y(n.rec_pg)+`/g)`],[`Rec yds total`,n.rec_yds==null?null:Number(n.rec_yds).toLocaleString()+` (`+Y(n.rec_yds_pg)+`/g)`+(n.rec_yds_high==null?``:` · high `+n.rec_yds_high)]],ap(`Season averages vs this week's sim`,ip(o),n.games==null?``:n.games+` games this season.`)}(t,n)+function(e,t){let n=t.slate?.stats;return n?ap(`This week's sim vs posted lines`,rp([`Market`,`Sim`,`Books`,`Over %`],(t.pos===`QB`?[`pass_yds`,`pass_td`,`completions`,`pass_att`,`interceptions`,`rush_yds`,`rush_att`,`rush_td`,`anytime_td`]:[`rush_yds`,`rush_att`,`rush_td`,`receptions`,`rec_yds`,`rec_td`,`rush_rec_yds`,`anytime_td`]).filter(e=>n[e]?.mean!=null).map(r=>{let i=n[r],a=dn(e,t.name,r,{activeOnly:!0}),o=r===`anytime_td`,s=a.map(e=>E(String(e.book||``).replace(/draftkings/i,`DK`).replace(/fanduel/i,`FD`))+` `+(o?e.overOdds??J:e.line)).join(` · `)||J,c=J;if(a.length&&a[0].line!=null){let e=u(i,o?.5:a[0].line);e!=null&&Number.isFinite(e)&&(c=Math.round(e*100)+`%`)}let l=o?Math.round(i.mean*100)+`%`:Y(i.mean);return[E(sp[r]||y[r]||r),l,s,c]}))):``}(e,t)+function(e){let t=e.slate?.splits;if(!t)return``;let n=[];t.success?.label&&n.push([`Success rate`,E(t.success.label)]),t.vs_opp?.line&&n.push([`Vs opponent`,E(t.vs_opp.line)]),t.rushing?.vs_opp?.line&&e.pos!==`WR`&&e.pos!==`TE`&&n.push([`Rushing vs opponent`,E(t.rushing.vs_opp.line)]);let r=t.env;if(r){let e=[];r.sunday&&e.push(E(r.sunday)),r.in_yds!=null&&e.push(`in `+Y(r.in_yds)+` yds`+(r.n_in==null?``:` (`+r.n_in+`g)`)),r.out_yds!=null&&e.push(`out `+Y(r.out_yds)+` yds`+(r.n_out==null?``:` (`+r.n_out+`g)`)),r.weather_yds!=null&&e.push(`weather `+Y(r.weather_yds)),e.length&&n.push([`Indoor / outdoor`,e.join(` · `)])}let i=t.routes;i&&i.routes_per_game!=null&&n.push([`Routes`,Y(i.routes_per_game)+` /g`+(i.route_pct==null?``:` · `+X(i.route_pct))+(i.tprr==null?``:` · TPRR `+Number(i.tprr).toFixed(3))+(i.yprr==null?``:` · YPRR `+Number(i.yprr).toFixed(2))+(i.ypr==null?``:` · YPR `+Number(i.ypr).toFixed(2))]);let a=t.open;a&&(a.open_pct!=null||a.sep!=null)&&n.push([`Open / sep`,[a.open_pct==null?``:X(a.open_pct)+` open`,a.sep==null?``:`sep `+Number(a.sep).toFixed(2)+(a.league_sep==null?``:` (league `+Number(a.league_sep).toFixed(2)+`)`),a.cushion==null?``:`cushion `+Number(a.cushion).toFixed(2),a.yac_oe==null?``:`YAC OE `+np(a.yac_oe,2)].filter(Boolean).join(` · `)]);let o=e.slate?.dvp;return o?.note&&n.push([`Defense vs position`,E(o.note)+(o.mult==null?``:` · sim factor ×`+Number(o.mult).toFixed(2))]),ap(`Splits &amp; efficiency`,ip(n))}(t)+function(e){let t=e.slate?.splits?.vs_opp?.log||[];if(!t.length)return``;let n=e.opp||e.slate?.opp||`opponent`,r=t.map(e=>[function(e){if(!e)return J;let t=new Date(e+`T12:00:00Z`);return Number.isNaN(t.getTime())?E(e):t.toLocaleDateString(`en-US`,{month:`short`,day:`numeric`,year:`numeric`,timeZone:`UTC`})}(e.date),E((e.season??``)+` W`+(e.week??``)),E(e.line||``)]),i=e.slate.splits.vs_opp.line;return ap(`⚔️ Every game vs `+E(n)+` (`+t.length+`)`,rp([`Date`,`Season`,`Line`],r)+(i?`<p class="hs-muted">Average · `+E(i)+`</p>`:``))}(t)+function(e,t){let n=e.slate||{},r=t?.rz_tgt_share??n.rz_tgt_share,i=t?.rz_car_share??n.rz_car_share,a=[];return r!=null&&a.push([`RZ target share`,X(r)+(t?.rz_tgt==null?``:` · `+t.rz_tgt+` RZ targets`)]),i!=null&&a.push([`RZ carry share`,X(i)+(t?.rz_car==null?``:` · `+t.rz_car+` RZ carries`)]),n.gl_car_share!=null&&a.push([`Goal-line carry share`,X(n.gl_car_share)]),ap(`Red zone / goal line`,ip(a))}(t,n)+function(e){let t=e.slate?.trend;if(!t||typeof t!=`object`)return``;let n=Object.entries(t).filter(([,e])=>e&&typeof e==`object`&&(e.l3!=null||e.szn!=null)).map(([e,t])=>[(t.dir===`up`?`<span class="text-emerald">↑</span>`:t.dir===`down`?`<span class="text-crimson">↓</span>`:`→`)+` `+E(cp[e]||e),lp(e,t.l3),lp(e,t.szn)]);return n.length?ap(`Last 3 weeks vs season`,rp([`Trend`,`Last 3`,`Season`],n),`Usage arrows mean the recent role is clearly bigger. Next Gen arrows use the last three weeks of official NGS values. For time to throw and rushing efficiency, an up arrow means a quicker or more direct path (lower is better).`):``}(t)+function(e,t){let n={...e.slate||{},...t||{}},r=[];return n.ngs_aggr!=null&&r.push([`Aggressiveness`,X(n.ngs_aggr)]),n.ngs_cpoe!=null&&r.push([`CPOE (NGS)`,np(n.ngs_cpoe)]),n.ngs_air_yards!=null&&r.push([`Intended air yards`,Y(n.ngs_air_yards)]),n.ngs_sep!=null&&r.push([`Avg separation`,Y(n.ngs_sep)+` yds`]),n.ngs_cushion!=null&&r.push([`Avg cushion`,Y(n.ngs_cushion)+` yds`]),n.ngs_yac_oe!=null&&r.push([`YAC over expected`,np(n.ngs_yac_oe)]),n.ngs_catch_pct!=null&&r.push([`Catch %`,X(n.ngs_catch_pct)]),n.ngs_ryoe!=null&&r.push([`Rush yards over expected / att`,np(n.ngs_ryoe,2)]),n.ngs_rush_eff!=null&&r.push([`Rushing efficiency`,Number(n.ngs_rush_eff).toFixed(2)+` (lower is better)`]),n.ngs_box8!=null&&r.push([`% of attempts vs 8+ box`,X(n.ngs_box8)]),n.time_to_throw!=null&&r.push([`Time to throw`,Number(n.time_to_throw).toFixed(2)+`s`+(n.time_to_throw_l3==null?``:` · last 3 `+Number(n.time_to_throw_l3).toFixed(2)+`s`)]),ap(`Next Gen Stats`,ip(r),`Official NFL Next Gen Stats via the nflverse extract. Catch % over expected is not in that receiving file, so raw catch % is shown.`)}(t,n)+function(e,t){let n=t.gameId||t.slate?.game,r=e.hubExtra?.games?.[n],i=(r&&(r.sides?.away?.team===t.team?r.sides.away:r.sides?.home?.team===t.team?r.sides.home:null))?.unit_ol;if(!i)return``;let a=e=>e===`team_estimated`?` (team, estimated)`:``,o=[];i.press_allow!=null&&o.push([`Team pressures allowed`,X(i.press_allow)+` of dropbacks`]),i.sack_allow!=null&&o.push([`Team sacks allowed`,X(i.sack_allow)+` of dropbacks`]),i.pbwr!=null&&o.push([`Line pass block win rate`,X(i.pbwr)+a(i.pbwr_source)]),i.rbwr!=null&&o.push([`Line run block win rate`,X(i.rbwr)+a(i.rbwr_source)]);let s=op(e,t)?.unit||{};return s.pbwr!=null&&o.push([`Pass block win rate`,X(s.pbwr)+a(s.pbwr_source)]),s.rbwr!=null&&o.push([`Run block win rate`,X(s.rbwr)+a(s.rbwr_source)]),s.prwr!=null&&o.push([`Pass rush win rate`,X(s.prwr)]),ap(`Pass blocking · `+E(t.team),ip(o),`Individual pressures allowed are still team-level. Pass and run block win rates are ESPN numbers via nfllines.com; unlisted starters use the team rate and are marked estimated.`)}(e,t)+function(e,t){let n=e.slate||{},r=[];return n.defense&&r.push([`Defense`,E(n.defense)]),(n.usage_flag||n.usage_reason)&&r.push([`Usage`,E([n.usage_flag,n.usage_reason].filter(Boolean).join(` · `))]),t?.note&&r.push([`Note`,E(t.note)]),n.injury_status&&!/active/i.test(n.injury_status)&&r.push([`Injury`,E(n.injury_status+(n.injury_note?` · `+n.injury_note:``))]),Array.isArray(n.out)&&n.out.length&&r.push([E(e.team)+` out / inactive list`,E(n.out.join(`, `))]),ap(`Matchup notes`,ip(r))}(t,n)+(r?`<section class="card stack hs-card" id="espn-career" data-espn-id="`+E(r)+`" data-pos="`+E(t.pos||``)+`"><h3 class="section-title">Game log &amp; career · ESPN</h3><p class="hs-muted">Loading ESPN game logs…</p></section>`:``)+`</div>`}(r,i)}
      ${function(e,t){if(!im)return``;let n=C();return im===`line`?`
      <div class="modal-backdrop" id="player-modal-bg">
        <div class="modal-sheet stack">
          <div class="row-between">
            <h3 class="section-title">+ Add Book Line · ${E(e.name)}</h3>
            <button class="btn btn-ghost btn-xs" id="btn-close-pmodal">✕</button>
          </div>
          <form id="player-addline-form" class="stack">
            <div class="form-row">
              <div class="field">
                <label>Market</label>
                <select class="select" name="market">
                  ${v.map(e=>`<option value="${e.id}" ${e.id===t?`selected`:``}>${E(e.label)}</option>`).join(``)}
                </select>
              </div>
              <div class="field">
                <label>Sportsbook</label>
                <select class="select" name="book">
                  ${n.sportsbooks.map(e=>`<option value="${E(e.name)}">${E(e.name)}</option>`).join(``)}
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
    `:im===`note`?`
      <div class="modal-backdrop" id="player-modal-bg">
        <div class="modal-sheet stack">
          <div class="row-between">
            <h3 class="section-title">+ Add Private Note · ${E(e.name)}</h3>
            <button class="btn btn-ghost btn-xs" id="btn-close-pmodal">✕</button>
          </div>
          <form id="player-addnote-form" class="stack">
            <div class="form-row">
              <div class="field"><label>Title</label><input class="input" name="title" required value="${E(e.name)}${e.gameId?` (${E(e.gameId)})`:``}" /></div>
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
    `:im===`shame`?`
      <div class="modal-backdrop" id="player-modal-bg">
        <div class="modal-sheet stack">
          <div class="row-between">
            <h3 class="section-title">🧱 Add to Wall of Shame</h3>
            <button class="btn btn-ghost btn-xs" id="btn-close-pmodal">✕</button>
          </div>
          <form id="player-addshame-form" class="stack">
            <div class="form-row">
              <div class="field"><label>Player</label><input class="input" name="player" required value="${E(e.name)}" /></div>
              <div class="field"><label>Team / Pos</label><input class="input" name="teamPos" value="${E([e.pos,e.team].filter(Boolean).join(` · `))}" /></div>
            </div>
            <div class="field"><label>Crime / Why Do-Not-Bet</label><textarea class="textarea" name="caption" rows="3" required placeholder="Burned the slip by 2 yards..."></textarea></div>
            <button class="btn btn-danger btn-block" type="submit">Add to Wall of Shame</button>
          </form>
        </div>
      </div>
    `:``}(i,p)}
    </div>
  `,rm(e,Number(r.slate?.season)||2026),e.querySelector(`[data-player-game]`)?.addEventListener(`click`,e=>{t.navigate(`matchups`,{gameId:e.currentTarget.dataset.playerGame,gameSubTab:`stats`})}),e.querySelectorAll(`[data-ps-slip]`).forEach(e=>{e.addEventListener(`click`,()=>{let n=i.marketEvals[Number(e.dataset.psSlip)];n&&(D(de({player:i.name,team:i.team,game:i.gameId,market:n.market,side:n.best.side,line:n.best.line,odds:n.best.odds??-110,book:n.best.book,source:n.best.source,trueProb:n.best.trueProb??.52,impliedProb:n.best.impliedProb,ev:n.best.ev})?`Added ${i.name} to Slip`:`Already in your Slip`),t.updateChrome())})}),e.querySelector(`#btn-player-addline`)?.addEventListener(`click`,()=>{im=`line`,om(e,t,n)}),e.querySelector(`#btn-player-addnote`)?.addEventListener(`click`,()=>{im=`note`,om(e,t,n)}),e.querySelector(`#btn-player-addshame`)?.addEventListener(`click`,()=>{im=`shame`,om(e,t,n)}),im){let r=()=>{im=null,om(e,t,n)};e.querySelector(`#btn-close-pmodal`)?.addEventListener(`click`,r),e.querySelector(`#player-modal-bg`)?.addEventListener(`click`,e=>{e.target.id===`player-modal-bg`&&r()}),e.querySelector(`#player-addline-form`)?.addEventListener(`submit`,r=>{r.preventDefault();let a=new FormData(r.target);se({player:i.name,market:a.get(`market`),book:a.get(`book`),line:a.get(`line`),overOdds:a.get(`overOdds`),underOdds:a.get(`underOdds`),source:`Manual`}),im=null,D(`Saved line for ${i.name} — EV% updated`),om(e,t,n)}),e.querySelector(`#player-addnote-form`)?.addEventListener(`submit`,r=>{r.preventDefault();let a=new FormData(r.target);ut({title:a.get(`title`),tag:a.get(`tag`),body:a.get(`body`)}),im=null,D(`Saved Private Note for ${i.name}`),om(e,t,n)}),e.querySelector(`#player-addshame-form`)?.addEventListener(`submit`,r=>{r.preventDefault();let a=new FormData(r.target);en({player:a.get(`player`),teamPos:a.get(`teamPos`),caption:a.get(`caption`)}),im=null,D(`Added ${i.name} to Wall of Shame`),om(e,t,n)})}}var sm=[`🦍`,`🧮`,`🎯`,`🦖`,`⚡`,`🧠`,`🔥`,`🦈`,`🦅`,`💎`,`🤖`,`🏈`],cm=null,lm=!1;function um(e,t){let{data:n,navigate:r}=t,i=C(),{byBot:c,consensus:l}=su(n,i.bots);e.innerHTML=`
    <div class="stack-lg">
      <section class="hero-card stack" style="gap:10px;">
        <div class="row-between" style="flex-wrap:wrap;gap:8px;">
          ${lm?`<form id="wr-name-form" class="row" style="flex:1;min-width:220px;">
                  <input class="input" name="wrName" value="${E(i.warRoomName)}" maxlength="36" required />
                  <button class="btn btn-primary btn-sm" type="submit">Save</button>
                  <button class="btn btn-ghost btn-sm" type="button" id="wr-name-cancel">Cancel</button>
                </form>`:`<div class="row">
                  <h2 style="margin:0;font-size:20px;font-weight:900;">🏟 ${E(i.warRoomName)}</h2>
                  <button class="btn btn-ghost btn-xs" id="wr-name-edit">✏️ Rename</button>
                </div>`}
          <button class="btn btn-primary" id="btn-build-bot">+ Build Bot</button>
        </div>
        <div class="muted" style="font-size:13px;">
          Build custom analytics bots with your own Edge, Matchup/Trenches, Form/Streaks, and Volume weights. Every bot scores the live Week ${E(n.week)} slate and flags Consensus picks.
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
                    ${k(e.player)}
                    <span class="muted" style="font-size:12px;">${E(e.pos)} · ${E(e.team)} vs ${E(e.opp)}</span>
                  </div>
                  <span class="badge badge-emerald">${e.botCount} Bots · ${e.avgScore}</span>
                </div>
                <div class="row-between">
                  <div style="font-weight:800;color:var(--gold);">
                    ${e.side===`under`?`UNDER`:`OVER`} ${e.line} ${E(e.marketLabel)}
                    <span class="mono" style="color:var(--text);">${e.odds==null?`Model`:a(e.odds)}</span>
                  </div>
                  <span class="badge ${un(e.source)}">${E(ln(e.source))}</span>
                </div>
                <div class="row-wrap">
                  ${e.bots.map(e=>`<span class="badge badge-gold">${E(e.avatar)} ${E(e.name)} (${e.score})</span>`).join(``)}
                </div>
                <div class="dim" style="font-size:12px;">${E(e.rationale)}</div>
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
                      ${E(e.avatar||`🤖`)}
                    </div>
                    <div>
                      <div style="font-weight:800;font-size:16px;">${E(e.name)}</div>
                      <div class="muted" style="font-size:12px;">${E(e.tagline||``)}</div>
                    </div>
                  </div>
                  <div class="row">
                    <button class="btn btn-ghost btn-xs" data-edit-bot="${E(e.id)}">Edit</button>
                    <button class="btn btn-danger btn-xs" data-del-bot="${E(e.id)}">Delete</button>
                  </div>
                </div>

                <div class="row-wrap">
                  <span class="badge badge-gold">Side: ${E(e.sidePref.toUpperCase())}</span>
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
                            ${k(e.player)}
                            <span class="dim" style="font-size:11.5px;">${E(e.pos)} · ${E(e.team)}</span>
                          </div>
                          <span class="badge badge-gold">Score ${e.score}</span>
                        </div>
                        <div class="row-between">
                          <span style="font-weight:800;font-size:13.5px;color:var(--emerald);">
                            ${e.side===`under`?`U`:`O`} ${e.line} ${E(e.marketLabel)}
                            ${e.odds==null?``:`<span class="mono" style="color:var(--text);">${a(e.odds)} (${E(e.book)})</span>`}
                          </span>
                          <span class="badge ${un(e.source)}">${E(ln(e.source))}</span>
                        </div>
                        <div class="muted" style="font-size:12px;">${E(e.rationale)}</div>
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

      ${cm?function(e){let t=new Set(e.markets||[]);return`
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
              ${sm.map(t=>`<button type="button" class="emoji-opt ${e.avatar===t?`active`:``}" data-emoji="${t}">${t}</button>`).join(``)}
            </div>
          </div>

          <div class="form-row">
            <div class="field">
              <label>Bot Name</label>
              <input class="input" name="name" required maxlength="28" value="${E(e.name)}" placeholder="e.g. Red Zone Shark" />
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
            <input class="input" name="tagline" maxlength="100" value="${E(e.tagline)}" placeholder="Describe what this bot hunts for..." />
          </div>

          <div class="field">
            <label>Target Markets</label>
            <div class="row-wrap">
              ${v.map(e=>`
                <label class="toggle-chip ${t.has(e.id)?`active`:``}" style="cursor:pointer;">
                  <input type="checkbox" name="markets" value="${e.id}" ${t.has(e.id)?`checked`:``} style="accent-color:var(--emerald);" />
                  ${E(e.label)}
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
  `}(cm):``}
    </div>
  `,e.querySelector(`#wr-name-edit`)?.addEventListener(`click`,()=>{lm=!0,um(e,t)}),e.querySelector(`#wr-name-cancel`)?.addEventListener(`click`,()=>{lm=!1,um(e,t)}),e.querySelector(`#wr-name-form`)?.addEventListener(`submit`,n=>{n.preventDefault(),rt(new FormData(n.target).get(`wrName`)),lm=!1,D(`War Room renamed`),um(e,t)}),e.querySelector(`#btn-build-bot`)?.addEventListener(`click`,()=>{cm={name:``,avatar:`🦖`,tagline:``,sidePref:`over`,markets:[`pass_yds`,`rush_yds`,`rec_yds`,`receptions`],weights:{edge:75,matchup:65,form:55,volume:65},minEdge:2},um(e,t)}),e.querySelectorAll(`[data-edit-bot]`).forEach(n=>{n.addEventListener(`click`,()=>{let r=i.bots.find(e=>e.id===n.dataset.editBot);r&&(cm=structuredClone(r),um(e,t))})}),e.querySelectorAll(`[data-del-bot]`).forEach(n=>{n.addEventListener(`click`,()=>{at(n.dataset.delBot),D(`Bot deleted`),um(e,t)})}),e.querySelector(`#btn-load-consensus`)?.addEventListener(`click`,()=>{let e=l.slice(0,4).map(e=>({player:e.player,team:e.team,game:e.game,market:e.market,side:e.side,line:e.line,odds:e.odds??-110,book:e.book,source:e.source,trueProb:e.trueProb,impliedProb:e.impliedProb,ev:e.ev}));nt(e),D(`Loaded ${e.length}-leg Consensus Parlay into Slip!`),t.updateChrome(),r(`lines`,{sub:`slip`})}),e.querySelectorAll(`[data-cons-slip]`).forEach(e=>{e.addEventListener(`click`,()=>{let n=l[Number(e.dataset.consSlip)];n&&(D(de({player:n.player,team:n.team,game:n.game,market:n.market,side:n.side,line:n.line,odds:n.odds??-110,book:n.book,source:n.source,trueProb:n.trueProb,impliedProb:n.impliedProb,ev:n.ev})?`Added ${n.player} to Slip`:`Already in your Slip`),t.updateChrome())})}),e.querySelectorAll(`[data-bot-slip]`).forEach(e=>{e.addEventListener(`click`,()=>{let[n,r]=e.dataset.botSlip.split(`:`).map(Number),i=c[n]?.picks?.[r];i&&(D(de({player:i.player,team:i.team,game:i.game,market:i.market,side:i.side,line:i.line,odds:i.odds??-110,book:i.book,source:i.source,trueProb:i.trueProb,impliedProb:i.impliedProb,ev:i.ev})?`Added ${i.player} to Slip`:`Already in your Slip`),t.updateChrome())})}),cm&&(e.querySelector(`#btn-close-bot-modal`)?.addEventListener(`click`,()=>{cm=null,um(e,t)}),e.querySelector(`#bot-modal-backdrop`)?.addEventListener(`click`,n=>{n.target.id===`bot-modal-backdrop`&&(cm=null,um(e,t))}),e.querySelectorAll(`[data-emoji]`).forEach(t=>{t.addEventListener(`click`,()=>{cm.avatar=t.dataset.emoji,e.querySelectorAll(`[data-emoji]`).forEach(e=>e.classList.remove(`active`)),t.classList.add(`active`)})}),[`edge`,`matchup`,`form`,`volume`,`minEdge`].forEach(t=>{let n=e.querySelector(`#bot-range-${t}`),r=e.querySelector(`#bot-val-${t}`);n?.addEventListener(`input`,()=>{r&&(r.textContent=t===`minEdge`?`${n.value}%`:n.value)})}),e.querySelector(`#bot-builder-form`)?.addEventListener(`submit`,n=>{n.preventDefault();let r=new FormData(n.target),i=r.getAll(`markets`),a={id:cm.id||void 0,name:String(r.get(`name`)||``).trim()||`Custom Bot`,avatar:cm.avatar||`🤖`,tagline:String(r.get(`tagline`)||``).trim()||`Custom analytics bot`,sidePref:String(r.get(`sidePref`)||`both`),markets:i.length?i:[`pass_yds`,`rush_yds`,`rec_yds`,`receptions`],weights:{edge:Number(r.get(`w_edge`)??60),matchup:Number(r.get(`w_matchup`)??60),form:Number(r.get(`w_form`)??50),volume:Number(r.get(`w_volume`)??60)},minEdge:Number(r.get(`minEdge`)??0)};it(a),D(cm.id?`Updated ${a.name}`:`Created ${a.name}`),cm=null,um(e,t)}))}var dm={home:`<svg viewBox='0 0 24 24' aria-hidden='true'><path d='M3 11l9-8 9 8'/><path d='M5 10v10h14V10'/></svg>`,more:`<svg viewBox='0 0 24 24' aria-hidden='true'><circle cx='5' cy='12' r='1.8'/><circle cx='12' cy='12' r='1.8'/><circle cx='19' cy='12' r='1.8'/></svg>`,board:`<svg viewBox='0 0 24 24' aria-hidden='true'><rect x='3' y='3' width='7' height='7' rx='1.5'/><rect x='14' y='3' width='7' height='7' rx='1.5'/><rect x='3' y='14' width='7' height='7' rx='1.5'/><rect x='14' y='14' width='7' height='7' rx='1.5'/></svg>`,streaks:`<svg viewBox='0 0 24 24' aria-hidden='true'><path d='M3 17l5-6 4 3 8-9'/><path d='M14 5h6v6'/></svg>`,games:`<svg viewBox='0 0 24 24' aria-hidden='true'><path d='M4 7h6l2 3h8v9H4z'/><path d='M8 7V5h8v2'/></svg>`,calc:`<svg viewBox='0 0 24 24' aria-hidden='true'><rect x='4' y='3' width='16' height='18' rx='2'/><path d='M8 8h8M8 12h3M13 12h3M8 16h3M13 16h3'/></svg>`,bankroll:`<svg viewBox='0 0 24 24' aria-hidden='true'><path d='M4 18V6'/><path d='M4 18h16'/><path d='M7 14l3-4 3 2 5-7'/></svg>`,warroom:`<svg viewBox='0 0 24 24' aria-hidden='true'><path d='M4 18V6h4l4 5 4-5h4v12h-4v-6l-4 5-4-5v6z'/></svg>`,locker:`<svg viewBox='0 0 24 24' aria-hidden='true'><path d='M5 4h14v16H5z'/><path d='M9 4v16M5 9h4M5 14h4'/><path d='M13 9h5M13 13h5'/></svg>`,refs:`<svg viewBox='0 0 24 24' aria-hidden='true'><rect x='6' y='3' width='12' height='18' rx='2'/><path d='M6 8h12M6 12h12M6 16h12'/></svg>`,notes:`<svg viewBox='0 0 24 24' aria-hidden='true'><path d='M6 3h9l5 5v13H6z'/><path d='M15 3v5h5'/><path d='M8 12h8M8 16h6'/></svg>`,shame:`<svg viewBox='0 0 24 24' aria-hidden='true'><circle cx='12' cy='12' r='9'/><path d='M5.6 5.6l12.8 12.8'/></svg>`,slip:`<svg viewBox='0 0 24 24' aria-hidden='true'><path d='M7 3h10a2 2 0 0 1 2 2v16l-3-2-3 2-3-2-3 2V5a2 2 0 0 1 2-2z'/></svg>`},eh=[{id:`home`,label:`Home`},{id:`board`,label:`Board`},{id:`games`,label:`Matchups`},{id:`warroom`,label:`War Room`},{id:`more`,label:`More`}],th=null,Q={screen:`home`,player:null},$=[],nh=0,rh=null,ih=null;function ah(){let e=Q.screen;if(e===`home`)return`Home`;if(e===`board`)return`Prop Board`;if(e===`warroom`)return C().warRoomName||`War Room`;if(e===`calc`)return`Calculator`;if(e===`juicy`)return`Juicy Matchup`;if(e===`player`)return Q.player?.name||`Player Stats`;if(e===`lines`)return lo()===`slip`?`Bet Slip`:`Sportsbooks & Lines`;if(e===`matchups`){let e=sl();return e.selectedGameId?e.selectedGameId:e.listMode===`stats`?`Team & Player Stats`:e.listMode===`props`?`Props & Lines`:e.listMode===`script`?`Game Script`:`Matchups`}if(e===`more`){let e=ud();return e.activeSub===`refs`?e.refsSubTab===`streaks`?`Alt Line Streaks`:`Refs`:{hub:`More`,bankroll:`Bankroll`,notes:`Private Notes`,shame:`Wall of Shame`,locker:`Locker Room`,settings:`Settings`}[e.activeSub]||`More`}return`Home`}function oh(){let e={route:{...Q,player:Q.player?{...Q.player}:null},label:ah(),matchups:sl(),more:ud(),linesSub:lo(),board:{searchQuery:ia,marketFilter:aa,bookFilter:oa,evOnly:sa},scrollY:window.scrollY||0};if($.length&&function(e,t){return JSON.stringify(e.route)===JSON.stringify(t.route)&&JSON.stringify(e.matchups)===JSON.stringify(t.matchups)&&JSON.stringify(e.more)===JSON.stringify(t.more)&&e.linesSub===t.linesSub}($[$.length-1],e))$[$.length-1].scrollY=e.scrollY,$[$.length-1].board=e.board;else{$.push(e),$.length>30&&$.shift();try{history.pushState({kongStack:$.length},``)}catch{}ag()}}function sh(){return Q.screen===`more`&&ud().activeSub===`locker`}function ch(){return Q.screen===`warroom`}function lh(){let e=$.pop();if(!e){Q.screen!==`home`&&(sh()&&tf(),Q={screen:`home`,player:null},og(),ag(),window.scrollTo({top:0,behavior:`instant`}));return}let t=sh();(function(e){Q={...e.route,player:e.route.player?{...e.route.player}:null},cl(e.matchups),dd(e.more),uo(e.linesSub),e.board&&ca(e.board)})(e),sh()?ed=!0:t&&tf(),og(),ag();let n=e.scrollY||0;requestAnimationFrame(()=>{window.scrollTo({top:n,behavior:`instant`}),requestAnimationFrame(()=>{window.scrollTo({top:n,behavior:`instant`})})})}function uh(){if($.length===0)Q.screen!==`home`&&(sh()&&tf(),Q={screen:`home`,player:null},og(),ag(),window.scrollTo({top:0,behavior:`instant`}));else{lh();try{history.state&&history.state.kongStack>0&&(nh++,history.back(),setTimeout(()=>{nh>0&&nh--},250))}catch{}}}window.addEventListener(`popstate`,()=>{nh>0?nh--:($.length>0||Q.screen!==`home`)&&lh()});function dh({resetStack:e=!0}={}){Q.screen===`home`?window.scrollTo({top:0,behavior:`smooth`}):(sh()&&tf(),e?$.length=0:oh(),Q={screen:`home`,player:null},og(),ag(),window.scrollTo({top:0,behavior:`instant`}))}function eg(e,t={}){let n=sh(),r=ch();e===`home`?dh({resetStack:!0}):(oh(),e===`board`?Q={screen:`board`,player:null}:e===`matchups`?(Q={screen:`matchups`,player:null},ll({gameId:t.gameId===void 0?null:t.gameId,gameSubTab:t.gameSubTab||null,listMode:t.listMode||`all`})):e===`warroom`?Q={screen:`warroom`,player:null}:e===`lines`?(Q={screen:`lines`,player:null},t.sub&&uo(t.sub)):e===`calc`?Q={screen:`calc`,player:null}:e===`juicy`?Q={screen:`juicy`,player:null}:e===`player`?Q={screen:`player`,player:{name:t.name,team:t.team||``}}:e===`more`&&(Q={screen:`more`,player:null},ef(t.sub||`hub`)),n&&!sh()&&tf(),ch()&&!r&&ci(),og(),ag(),window.scrollTo({top:0,behavior:`instant`}))}function tg(e,t=``){let n=String(e||``).trim();n&&(Q.screen!==`player`||Q.player?.name?.toLowerCase()!==n.toLowerCase())&&eg(`player`,{name:n,team:t})}var ng=``;function rg(){return Q.screen===`home`?`home`:Q.screen===`board`?`board`:Q.screen===`matchups`?`games`:Q.screen===`warroom`?`warroom`:Q.screen===`player`?``:`more`}function ig(){let e=document.getElementById(`app`);if(!e)return;e.innerHTML=`
    <div class="app-shell">
      <header class="top-header">
        <div class="top-header-inner">
          <div class="brand" id="brand-home-btn" role="button" tabindex="0" aria-label="Go to Home" style="cursor:pointer;">
            <img src="data:image/png;base64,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" alt="Kong" class="brand-icon" />
            <div class="brand-text">
              <div class="brand-name"><span>KONG:</span> NFL BET CRUSHER</div>
              <div class="brand-sub" id="brand-sub-text">Week ${th?.week??16} · Analytics &amp; Line Shopping</div>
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
        ${eh.map(e=>`
          <button class="tab-btn" data-tab="${e.id}" data-nav="${e.id}" aria-label="${e.label}">
            ${dm[e.id]}
            <span>${e.label}</span>
            ${e.id===`slip`?`<b class="tab-badge" id="tab-slip-badge" hidden>0</b>`:``}
          </button>`).join(``)}
        <button class="tab-btn legacy-tab" data-tab="matchups" hidden aria-hidden="true"></button>
        <button class="tab-btn legacy-tab" data-tab="warroom" hidden aria-hidden="true"></button>
        <button class="tab-btn legacy-tab" data-tab="lines" hidden aria-hidden="true"></button>
      </nav>
    </div>
  `,document.getElementById(`brand-home-btn`)?.addEventListener(`click`,()=>dh({resetStack:!0})),document.getElementById(`sticky-back-btn`)?.addEventListener(`click`,uh),document.getElementById(`sticky-home-btn`)?.addEventListener(`click`,()=>dh({resetStack:!0})),document.getElementById(`header-mute-btn`)?.addEventListener(`click`,()=>{let e=di(!ri);ag(),D(e?`Sound muted`:`Sound enabled`)}),document.getElementById(`header-slip-btn`)?.addEventListener(`click`,()=>{eg(`lines`,{sub:`slip`})}),document.querySelectorAll(`.tab-btn[data-nav]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.nav;rg()===t?window.scrollTo({top:0,behavior:`smooth`}):t===`home`?dh({resetStack:!0}):t===`board`?eg(`board`):t===`games`?eg(`matchups`,{gameId:null,listMode:`all`}):t===`warroom`?eg(`warroom`):eg(`more`,{sub:`hub`})})}),document.querySelector(`.legacy-tab[data-tab="home"]`)?.addEventListener(`click`,()=>dh({resetStack:!0})),document.querySelector(`.legacy-tab[data-tab="matchups"]`)?.addEventListener(`click`,()=>eg(`matchups`,{gameId:null,listMode:`all`})),document.querySelector(`.legacy-tab[data-tab="warroom"]`)?.addEventListener(`click`,()=>eg(`warroom`)),document.querySelector(`.legacy-tab[data-tab="lines"]`)?.addEventListener(`click`,()=>eg(`lines`,{sub:`books`})),document.querySelector(`.legacy-tab[data-tab="more"]`)?.addEventListener(`click`,()=>eg(`more`,{sub:`hub`})),document.addEventListener(`click`,e=>{let t=e.target?.closest?.(`[data-open-player]`);if(!t)return;e.preventDefault(),e.stopPropagation();let n=t.getAttribute(`data-open-player`),r=t.getAttribute(`data-player-team`)||``;n&&tg(n,r)});let t=document.getElementById(`kong-top-fab`);t?.addEventListener(`click`,()=>window.scrollTo({top:0,behavior:`smooth`})),window.addEventListener(`scroll`,()=>t?.classList.toggle(`show`,window.scrollY>520),{passive:!0}),function(){let e=0,t=0,n=!1,r=0,i=0,a=()=>document.getElementById(`swipe-back-pill`),o=()=>{let e=a();e&&(e.classList.remove(`visible`,`armed`),e.style.transform=``)};document.addEventListener(`touchstart`,a=>{let o=a.touches?.[0];(n=!!(o&&a.touches.length===1&&o.clientX<=36&&($.length>0||Q.screen!==`home`)))&&(e=o.clientX,t=o.clientY,r=0,i=0)},{passive:!0}),document.addEventListener(`touchmove`,s=>{if(!n)return;let c=s.touches?.[0];if(!c)return;r=c.clientX-e,i=c.clientY-t;let l=a();if(l){if(r>10&&Math.abs(i)<55){let e=Math.min(r,92);l.classList.add(`visible`),l.classList.toggle(`armed`,r>=65),l.style.transform=`translate3d(${Math.round(e*.55)}px, -50%, 0)`}else o()}},{passive:!0}),document.addEventListener(`touchend`,a=>{if(!n)return;n=!1,o();let s=a.changedTouches?.[0],c=s?s.clientX-e:r,l=Math.abs(s?s.clientY-t:i);c>=65&&l<55&&uh()},{passive:!0}),document.addEventListener(`touchcancel`,()=>{n=!1,o()},{passive:!0})}(),ag()}function ag(){let e=C().slip.length,t=ui(),n=document.getElementById(`header-mute-btn`);n&&(n.classList.toggle(`muted`,t),n.innerHTML=t?`🔇 <span>Muted</span>`:`🔊 <span>Sound</span>`);let r=document.getElementById(`header-slip-count`);r&&(r.textContent=String(e));let i=document.getElementById(`tab-slip-badge`);i&&(i.textContent=String(e),i.style.display=e>0?`inline-flex`:`none`);let a=rg();document.querySelectorAll(`.tab-btn[data-nav]`).forEach(e=>{let t=e.dataset.nav===a;e.classList.toggle(`active`,t),t&&a!==ng&&e.scrollIntoView({inline:`center`,block:`nearest`,behavior:`smooth`})}),ng=a;let o=document.getElementById(`tab-slip-badge`);o&&(o.hidden=e===0);let s=$.length>0||Q.screen!==`home`,c=document.getElementById(`sticky-back-bar`),l=document.getElementById(`sticky-back-btn`),u=document.getElementById(`sticky-home-btn`),d=document.getElementById(`sticky-back-title`);if(c&&(c.hidden=!s),s){let e=$.length>0?$[$.length-1].label:`Home`;l&&(l.textContent=`← Back to ${e}`),d&&(d.textContent=ah()),u&&(u.hidden=$.length<=1&&e===`Home`)}}function og(){let e=document.getElementById(`view-root`);if(!e||!th)return;let t={data:th,navigate:eg,updateChrome:ag,pushHistory:oh,goBack:uh,openPlayer:tg},n=Q.screen;n===`home`?du(e,t):n===`board`?la(e,t):n===`matchups`?ul(e,t):n===`warroom`?um(e,t):n===`lines`?es(e,t):n===`more`?nf(e,t):n===`calc`?ra(e,t):n===`juicy`?to(e,t):n===`player`&&om(e,t,Q.player),e.querySelectorAll(`[data-nav-back]`).forEach(e=>e.addEventListener(`click`,uh));try{ei(e,th,tg)}catch{}ag(),typeof MutationObserver<`u`&&(rh?.disconnect(),(rh=new MutationObserver(()=>{clearTimeout(ih),ih=setTimeout(()=>{rh.disconnect();try{ei(e,th,tg)}catch{}ag(),rh.observe(e,{childList:!0,subtree:!0})},30)})).observe(e,{childList:!0,subtree:!0}))}(async function(){try{th=await cn();try{history.replaceState({kongStack:0},``)}catch{}ig(),og()}catch(e){let t=document.getElementById(`app`);t&&(t.innerHTML=`<div class="boot-splash"><div class="boot-title">Unable to Load Data</div><div class="boot-sub">${String(e?.message||`Please reload the app.`)}</div></div>`)}finally{try{window.__kongLoadingDone?.()}catch{}}})();