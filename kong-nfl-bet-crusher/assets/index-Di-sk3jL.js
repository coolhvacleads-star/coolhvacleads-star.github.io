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
            <img src="./icons/icon-192.png" alt="Kong" class="brand-icon" />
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