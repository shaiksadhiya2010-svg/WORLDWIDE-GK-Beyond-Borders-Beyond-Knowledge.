import './styles.css';
import {CATS,Q,F,LV,XPD,DN,M,B} from './data.js';

const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dstr=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const today=()=>dstr(new Date()),dn=()=>Math.floor(Date.now()/864e5);
function load(){try{return JSON.parse(localStorage.getItem('ww1'))||{}}catch(e){return{}}}
function save(){try{localStorage.setItem('ww1',JSON.stringify(S))}catch(e){}}
let S=Object.assign({name:'',xp:0,streak:0,last:'',quizzes:0,correct:0,total:0,best:0,hist:{},mis:[],bm:[],cat:{},badges:[],lb:[],recent:[],theme:'',mute:false,daily:'',perfect:0,fixed:0},load());
let V='home',R=null,T='mis',AC;
const lvl=x=>{let i=0;LV.forEach((l,k)=>{if(x>=l[1])i=k});return i};
function rng(s){let a=0;for(const c of s)a=(a*31+c.charCodeAt(0))|0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function shuf(a,r=Math.random){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function toast(m){const e=document.createElement('div');e.id='toast';e.textContent=m;document.body.appendChild(e);setTimeout(()=>e.remove(),3500)}
function beep(g){if(S.mute)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),v=AC.createGain();o.connect(v);v.connect(AC.destination);o.type=g?'sine':'sawtooth';o.frequency.value=g?660:180;if(g)o.frequency.setValueAtTime(880,AC.currentTime+.1);v.gain.value=.07;o.start();o.stop(AC.currentTime+.25)}catch(e){}}
function confetti(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;for(let i=0;i<70;i++){const e=document.createElement('i');e.className='cf';e.style.cssText='left:'+Math.random()*100+'vw;background:hsl('+Math.random()*360+',90%,60%);animation-delay:'+Math.random()*.8+'s;--dx:'+(Math.random()*200-100)+'px';document.body.appendChild(e);setTimeout(()=>e.remove(),3800)}}
function begin(o){
 if(!o.pool.length){toast(o.id==='current'?'Current Affairs needs a live news API, which is not connected. No questions are shown rather than risk outdated news.':'No questions available here yet.');return}
 const r=o.seed?rng(today()):Math.random;
 const list=shuf(o.pool,r).slice(0,o.n).map(q=>{const ix=shuf([0,1,2,3]);return{q,o:ix.map(i=>q.o[i]),a:ix.indexOf(q.a),bonus:Math.random()<.1}});
 R={o,list,i:0,ok:0,xp:0,t0:Date.now(),lock:0,log:[]};V='quiz';render()}
function mode(id){const m=M.find(x=>x.id===id);begin(Object.assign({},m,{pool:Q.filter(m.f||(()=>1))}))}
function tick(){clearInterval(R.iv);R.left=R.o.time||20;upd();R.iv=setInterval(()=>{R.left--;upd();if(R.left<=0){clearInterval(R.iv);ans(-1)}},1000)}
function upd(){const e=$('#tm');if(e){e.textContent='⏳ '+R.left+'s';e.classList.toggle('lo',R.left<=5)}}
function ans(k){
 if(!R||R.lock)return;R.lock=1;clearInterval(R.iv);
 const it=R.list[R.i],q=it.q,good=k===it.a;
 document.querySelectorAll('.opt').forEach((b,j)=>{b.disabled=true;if(j===it.a)b.classList.add('ok');else if(j===k)b.classList.add('no')});
 R.log.push({id:q.id,ok:good});S.hist[q.id]=good?1:0;S.total++;
 const cs=S.cat[q.c]=S.cat[q.c]||[0,0];cs[1]++;let x=0;
 if(good){R.ok++;S.correct++;cs[0]++;x=XPD[q.d]*(it.bonus?2:1);R.xp+=x;S.xp+=x;if(S.mis.includes(q.id)){S.fixed++;S.mis=S.mis.filter(i=>i!==q.id)}}
 else if(!S.mis.includes(q.id))S.mis.push(q.id);
 beep(good);
 const last=R.i>=R.list.length-1||(R.o.surv&&!good);
 $('#fb').innerHTML='<div class="ex '+(good?'g':'r')+'"><b>'+(k<0?'⏰ Time’s up!':good?'✅ Correct! +'+x+' XP':'❌ Not quite.')+'</b><p>'+esc(q.e)+'</p></div><div class="row"><button class="ghost" data-a="bm">'+(S.bm.includes(q.id)?'★ Saved':'☆ Bookmark')+'</button><button class="btn" id="nx" data-a="nx">'+(last?'See results':'Next question →')+'</button></div>';
 save();$('#nx').focus()}
function fin(){
 clearInterval(R.iv);const n=R.log.length,acc=n?Math.round(R.ok/n*100):0,tm=Math.round((Date.now()-R.t0)/1000),t=today();
 let dxp=0;if(R.o.id==='daily'&&S.daily!==t){S.daily=t;dxp=25;S.xp+=25;R.xp+=25}
 if(S.last!==t){S.streak=S.last===dstr(new Date(Date.now()-864e5))?S.streak+1:1;S.last=t}
 S.quizzes++;S.best=Math.max(S.best,R.xp);const perfect=n>=5&&R.ok===n;if(perfect)S.perfect++;
 S.recent=[{t:R.o.t,acc,d:t}].concat(S.recent).slice(0,5);
 if(S.name){S.lb.push({n:S.name,s:R.xp,d:t});S.lb.sort((a,b)=>b.s-a.s);S.lb=S.lb.slice(0,10)}
 const nb=B.filter(b=>!S.badges.includes(b[0])&&b[3](S));S.badges.push(...nb.map(b=>b[0]));
 R.res={n,ok:R.ok,acc,tm,dxp,nb,perfect};save();V='res';render();if(perfect)confetti()}
const msg=a=>a===100?'LEGENDARY! You’re a Knowledge Champion! 🏆':a>=80?'Amazing! Your GK skills are impressive! 🌟':a>=60?'Great effort! You’re getting smarter every day! 🚀':a>=40?'Good attempt! Keep learning and improving! 💪':'Every expert starts somewhere. Try again and become stronger! 🔥';
const rate=a=>a===100?'Legendary':a>=80?'Excellent':a>=60?'Good':a>=40?'Fair':'Keep practising';
const mm=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
function qtext(q){return '<div class="card"><b>'+esc(q.q)+'</b><div class="tag">'+CATS[q.c][0]+' · '+DN[q.d]+'</div><div>✅ '+esc(q.o[q.a])+'</div><div class="tag">'+esc(q.e)+'</div></div>'}
function homeV(){
 const l=lvl(S.xp),nx=LV[l+1],pr=nx?(S.xp-LV[l][1])/(nx[1]-LV[l][1])*100:100,qd=Q[dn()%Q.length];
 const fav=Object.entries(S.cat).sort((a,b)=>b[1][1]-a[1][1]).slice(0,3).map(e=>CATS[e[0]][1]+' '+CATS[e[0]][0]);
 return '<div class="hero"><small>WORLDWISE – GK CHALLENGE</small><h1>Welcome'+(S.name?', '+esc(S.name):'')+'! 👋</h1><small>Learn Something New. Challenge Your Mind. Rule the Knowledge World!</small><div class="row"><b>Level: '+LV[l][0]+'</b><span>'+S.xp+' XP'+(nx?' / '+nx[1]:'')+'</span></div><div class="bar"><i style="width:'+pr+'%"></i></div></div>'
 +'<div class="stats"><div><b>'+S.quizzes+'</b>Quizzes</div><div><b>'+S.correct+'</b>Correct</div><div><b>🔥 '+S.streak+'</b>Day streak</div></div>'
 +'<button class="btn big" data-a="cont">▶ Continue learning</button>'
 +'<div class="grid"><button class="tile" data-a="mode:daily"><b>📅 Daily Challenge</b><span>'+(S.daily===today()?'Completed today ✔':'+25 XP bonus')+'</span></button><button class="tile" data-a="qotd"><b>❓ Question of the Day</b><span>'+CATS[qd.c][0]+'</span></button></div>'
 +'<div class="card"><b>💡 Did you know?</b><p>'+F[dn()%F.length]+'</p><button class="ghost" data-a="fact">🎲 Random fact</button></div>'
 +'<div class="card"><b>Recent performance</b>'+(S.recent.length?S.recent.map(r=>'<div class="row"><span>'+esc(r.t)+'</span><span>'+r.acc+'% · '+r.d+'</span></div>').join(''):'<p class="tag">No quizzes yet. Start one above!</p>')+'<p class="tag">Personal best: '+S.best+' XP in one quiz'+(fav.length?' · Favourites: '+fav.join(', '):'')+'</p></div>'}
function playV(){
 return '<h2>Quiz modes</h2><div class="grid">'+M.map(m=>'<button class="tile" data-a="mode:'+m.id+'"><b>'+m.ic+' '+m.t+'</b><span>'+m.ds+'</span></button>').join('')+'</div><h2>Categories</h2><div class="grid">'+CATS.map((c,i)=>{const n=i===24?Q.length:Q.filter(q=>q.c===i).length;return '<button class="tile" data-a="cat:'+i+'"'+(n?'':' disabled')+'><b>'+c[1]+' '+c[0]+'</b><span>'+(n?n+' questions':i===9?'Needs live API':'Coming soon')+'</span></button>'}).join('')+'</div>'}
function revV(){
 const sets={mis:[S.mis,'Mistakes'],bm:[S.bm,'Bookmarks'],rev:[Object.keys(S.hist).map(Number),'Revision']},ids=sets[T][0];
 return '<h2>Review</h2><div class="row">'+Object.keys(sets).map(k=>'<button class="'+(k===T?'btn':'ghost')+'" data-a="tab:'+k+'">'+sets[k][1]+' ('+sets[k][0].length+')</button>').join('')+'</div>'
 +(ids.length?'<button class="btn big" data-a="prac">Practise these ('+ids.length+')</button>'+ids.map(i=>qtext(Q[i])).join(''):'<div class="card">Nothing here yet. '+(T==='mis'?'Questions you answer wrongly are saved here.':T==='bm'?'Tap ☆ Bookmark during a quiz to save questions.':'Answered questions appear here for revision.')+'</div>')}
function profV(){
 return '<h2>Profile</h2><div class="card"><b>Display name (optional)</b><div class="row"><input id="nm" maxlength="20" placeholder="Your name" value="'+esc(S.name)+'" aria-label="Display name"><button class="btn" data-a="name">Save</button></div><div class="row"><button class="ghost" data-a="theme">Theme: '+(S.theme||'auto')+'</button><button class="ghost" data-a="mute">Sound: '+(S.mute?'off':'on')+'</button></div></div>'
 +'<h2>Category progress</h2><div class="card">'+CATS.map((c,i)=>{if(i===24)return'';const t=Q.filter(q=>q.c===i).length,a=Q.filter(q=>q.c===i&&q.id in S.hist).length;return '<div class="row"><span>'+c[1]+' '+c[0]+'</span><span class="tag">'+a+'/'+t+'</span></div><div class="bar"><i style="width:'+(t?a/t*100:0)+'%"></i></div>'}).join('')+'</div>'
+'<h2>Achievements</h2><div class="grid">'+B.map(b=>'<div class="badge '+(S.badges.includes(b[0])?'':'lock')+'"><div style="font-size:1.8rem">'+b[1]+'</div>'+b[2]+'</div>').join('')+'</div>'
 +'<h2>My best scores</h2><div class="card">'+(S.lb.length?S.lb.map((e,i)=>'<div class="row"><span>'+(i+1)+'. '+esc(e.n)+'</span><span>'+e.s+' XP · '+e.d+'</span></div>').join(''):'<p class="tag">Set a display name and finish a quiz to appear here.</p>')+'<p class="tag">Stored only on this device. There is no online leaderboard yet, so no other players are shown.</p></div>'
 +'<div class="card"><b>About the content</b><p class="tag">Questions are static GK based on well-established facts, not live news. Per-question source links and verification dates are not attached yet. Progress is saved in this browser only (no account or cloud sync).</p><button class="ghost" data-a="reset">Reset all progress</button></div>'}
function quizV(){
 const it=R.list[R.i],q=it.q;
 return '<div class="row"><b>'+esc(R.o.t)+'</b><span>'+(R.i+1)+(R.o.surv?'':'/'+R.list.length)+'</span><button class="ghost" data-a="exit" aria-label="Exit quiz">✕</button></div><div class="bar"><i style="width:'+R.i/R.list.length*100+'%"></i></div><div class="row"><span class="tag">'+CATS[q.c][0]+' · '+DN[q.d]+'</span><span id="tm" class="tm"></span></div>'
 +(it.bonus?'<div class="tag">⭐ Bonus question: double XP</div>':'')+'<h2>'+esc(q.q)+'</h2><div>'+it.o.map((t,k)=>'<button class="opt" data-k="'+k+'"><b>'+'ABCD'[k]+'</b>'+esc(t)+'</button>').join('')+'</div><div id="fb"></div><p class="tag">Tip: press A–D or 1–4 to answer.</p>'}
function resV(){
 const r=R.res;
 return '<div class="hero" style="text-align:center"><h1>'+msg(r.acc)+'</h1><b>Rating: '+rate(r.acc)+'</b>'+(r.dxp?'<div>📅 Daily bonus +'+r.dxp+' XP</div>':'')+(r.nb.length?'<div>🏅 New: '+r.nb.map(b=>b[1]+' '+b[2]).join(', ')+'</div>':'')+'</div>'
 +'<div class="stats"><div><b>'+r.n+'</b>Questions</div><div><b>'+r.ok+'</b>Correct</div><div><b>'+(r.n-r.ok)+'</b>Incorrect</div><div><b>'+r.acc+'%</b>Accuracy</div><div><b>'+R.xp+'</b>Score (XP)</div><div><b>'+mm(r.tm)+'</b>Time</div></div>'
 +'<p style="text-align:center"><b>Ready for another challenge? Your next victory is waiting! 🌎</b></p><button class="btn big" data-a="again">▶ PLAY AGAIN</button><button class="ghost" style="width:100%" data-a="nav:home">🏠 HOME</button>'
 +'<h2>Answers &amp; explanations</h2>'+R.log.map(l=>'<div class="ex '+(l.ok?'g':'r')+'">'+(l.ok?'✅ ':'❌ ')+esc(Q[l.id].q)+'<p><b>'+esc(Q[l.id].o[Q[l.id].a])+'</b> — '+esc(Q[l.id].e)+'</p></div>').join('')}
function render(){
 document.documentElement.dataset.theme=S.theme;
 $('#app').innerHTML={home:homeV,play:playV,rev:revV,prof:profV,quiz:quizV,res:resV}[V]();
 const nv=$('#nav');nv.hidden=V==='quiz';
 nv.innerHTML=[['home','🏠','Home'],['play','🎮','Play'],['rev','🔁','Review'],['prof','👤','Profile']].map(n=>'<button data-a="nav:'+n[0]+'" class="'+(V===n[0]?'on':'')+'">'+n[1]+'<br>'+n[2]+'</button>').join('');
 if(V==='quiz')tick();window.scrollTo(0,0)}
function act(a,v){
 const A={nav(){if(R)clearInterval(R.iv);V=v;render()},mode(){mode(v)},
 cat(){const i=+v;begin({id:'cat',t:CATS[i][0],pool:i===24?Q:Q.filter(q=>q.c===i),n:10})},
 nx(){const lastWrong=R.o.surv&&!R.log[R.log.length-1].ok;if(R.i>=R.list.length-1||lastWrong)fin();else{R.i++;R.lock=0;render()}},
 bm(){const id=R.list[R.i].q.id;S.bm=S.bm.includes(id)?S.bm.filter(x=>x!==id):S.bm.concat(id);save();document.querySelector('[data-a=bm]').textContent=S.bm.includes(id)?'★ Saved':'☆ Bookmark'},
 exit(){clearInterval(R.iv);V='home';render()},again(){begin(R.o)},
 cont(){const p=Q.filter(q=>!(q.id in S.hist));begin({id:'cont',t:'Continue Learning',pool:p.length?p:Q,n:10})},
 qotd(){begin({id:'qotd',t:'Question of the Day',pool:[Q[dn()%Q.length]],n:1})},
 fact(){toast('💡 '+F[Math.floor(Math.random()*F.length)])},
 tab(){T=v;render()},
 prac(){const ids={mis:S.mis,bm:S.bm,rev:Object.keys(S.hist).map(Number)}[T];begin({id:'prac',t:'Practice',pool:ids.map(i=>Q[i]),n:20})},
 name(){S.name=$('#nm').value.trim().slice(0,20);save();render();toast('Saved')},
 theme(){S.theme={'':'light',light:'dark',dark:''}[S.theme];save();render()},
 mute(){S.mute=!S.mute;save();render()},
 reset(){if(confirm('Delete all progress on this device?')){try{localStorage.removeItem('ww1')}catch(e){}location.reload()}}};
 A[a]&&A[a]()}
document.addEventListener('click',e=>{const o=e.target.closest('.opt');if(o){ans(+o.dataset.k);return}const t=e.target.closest('[data-a]');if(t){const p=t.dataset.a.split(':');act(p[0],p[1])}});
document.addEventListener('keydown',e=>{if(V!=='quiz'||!R||R.lock||e.target.tagName==='INPUT')return;const k='1234'.indexOf(e.key);const l='abcd'.indexOf(e.key.toLowerCase());const x=k>=0?k:l;if(x>=0)ans(x)});
render();
