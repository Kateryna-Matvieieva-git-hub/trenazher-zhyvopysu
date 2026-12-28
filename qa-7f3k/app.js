{
// ---------- дані ----------
// Дисципліна = SUBJ + файл c-<id>.js з window.LESSONS[id] (масив уроків рівнів 1–3).
// Нові задачі дописуй у кінець px уроку, щоб не збити прогрес уже розв’язаних.
const SUBJ=[
 {id:'val',name:'Тон',c:'#4a5262',ic:'val',d:'Бачити світле й темне окремо від кольору'},
 {id:'col',name:'Колір і змішування',c:'#cf3b26',ic:'col',d:'Тон кольору, насиченість, пігменти, гармонії'},
 {id:'lig',name:'Світло і тінь',c:'#b9780f',ic:'lig',d:'Як світло лягає на форму, тіні, рефлекси'},
 {id:'frm',name:'Форма і перспектива',c:'#8e4423',ic:'frm',d:'Прості форми, точки сходу, повітря'},
 {id:'edg',name:'Краї і фокус',c:'#0f7f7a',ic:'edg',d:'Жорсткі, м’які й загублені краї'},
 {id:'cmp',name:'Композиція',c:'#2b3fa0',ic:'cmp',d:'Маси, рух погляду, баланс, ескізи'},
 {id:'mrk',name:'Матеріали і мазок',c:'#9c2862',ic:'mrk',d:'Прозоре й криюче, шари, фактура, виправлення'},
 {id:'mst',name:'Етюди й копії майстрів',c:'#2f7a4f',ic:'mst',d:'Аналіз картин, етюд з натури, власна робота'}
];
const LVN={1:'Основи',2:'Практика',3:'Майстерність'};
const KEY='paint-trainer:v1'+(window.__uid?':'+window.__uid:''),STEPS=[1,3,7,16,35],LPASS=75,N=10;
const MED=window.MEDIA,MB=id=>MED.find(m=>m.id===id)||MED[0];
const LES=window.LESSONS||{};
const Q={},ALL=[],LS={},LBY={},QL={};
const TN={mc:'вибір',ms:'кілька відповідей',val:'тон',ord:'порядок',spot:'знайди на схемі',bkt:'сортування',pick:'підбери колір',place:'постав на схемі'};
for(const sb of SUBJ){const arr=LES[sb.id]||[];LBY[sb.id]=arr.map((L0,idx)=>{
 const L=Object.assign({},L0,{s:sb.id,idx});L.ids=[];
 (L0.px||[]).forEach((q,i)=>{const id=sb.id+'-'+L.id+'-p'+(i+1);const o=Object.assign({},q,{id,s:sb.id,l:L.l,lid:L.id});Q[id]=o;ALL.push(o);L.ids.push(id);QL[id]=L.id});
 const cards=(L0.learn||[]).slice();if(L0.ref){const at=cards.findIndex(c=>c.k==='guide');cards.splice(at<0?cards.length:at,0,{k:'ref'})}
 L.cards=cards.map((c,i)=>{const id=sb.id+'-'+L.id+'-c'+(i+1);const o=Object.assign({},c,{id,s:sb.id,l:L.l,lid:L.id,learn:1});Q[id]=o;return id});
 LS[L.id]=L;return L})}
const SB=s=>SUBJ.find(x=>x.id===s);
// загальний план: рівень 1 усіх дисциплін, тоді рівень 2, тоді 3
const PLAN=[];for(const l of[1,2,3])for(const sb of SUBJ)for(const L of LBY[sb.id])if(L.l===l)PLAN.push(L);

// ---------- іконки ----------
const sv=(p,o)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+((o&&o.w)||2.3)+'" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>';
const I={
flame:'<svg viewBox="0 0 24 24" fill="#ff7a1a"><path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3-1-3 0-7 1-9.5z"/></svg>',
drop:'<svg viewBox="0 0 24 24" fill="#3a7bd5"><path d="M12 2.5c3.5 4.6 6.5 8.3 6.5 12a6.5 6.5 0 0 1-13 0c0-3.7 3-7.4 6.5-12z"/></svg>',
lock:sv('<rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),
check:sv('<path d="m5 12.5 4.5 4.5L19 7.5"/>',{w:3.2}),
cross:sv('<path d="M6 6l12 12M18 6 6 18"/>',{w:2.8}),
back:sv('<path d="M15 5l-7 7 7 7"/>',{w:2.6}),
home:sv('<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/>'),
map:sv('<path d="M3 6.5 9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20z"/><path d="M9 4v13.5M15 6.5V20"/>'),
stats:sv('<path d="M5 20V12M12 20V5M19 20v-5"/>',{w:2.6}),
log:sv('<rect x="4.5" y="3.5" width="15" height="17" rx="2.5"/><path d="M8.5 8.5h7M8.5 12.5h7M8.5 16.5h4"/>'),
mix:'<svg viewBox="0 0 24 24" fill="none" stroke="#2b3fa0" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7h3.5c4 0 6 10 10 10H21M3 17h3.5c1.6 0 2.8-1.5 3.8-3.4M13.7 10.4C14.7 8.5 15.9 7 17.5 7H21M18 4l3 3-3 3M18 14l3 3-3 3"/></svg>',
rep:'<svg viewBox="0 0 24 24" fill="none" stroke="#178a4c" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.4-5.7M20 4v5h-5"/></svg>',
hard:'<svg viewBox="0 0 24 24" fill="none" stroke="#d23a2a" stroke-width="2.4"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="#d23a2a"/></svg>',
brush:'<svg viewBox="0 0 24 24" fill="none" stroke="#9c2862" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4.5 19.5 9.5 11 18l-5-5z"/><path d="M6 13c-2 .5-3 2-3 4.5 0 1.2-.5 2-1 2.5 3 0 6-1 6.5-4"/></svg>',
val:sv('<rect x="3" y="7" width="18" height="10" rx="2"/><path d="M9 7v10M15 7v10"/>'),
col:sv('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v8.5l7.4 4.2M12 12l-7.4 4.2"/>'),
lig:sv('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3 7 7M17 17l1.7 1.7M5.3 18.7 7 17M17 7l1.7-1.7"/>'),
frm:sv('<path d="M12 3 20 7.5v9L12 21 4 16.5v-9z"/><path d="M4 7.5 12 12l8-4.5M12 12v9"/>'),
edg:sv('<path d="M4 4h7v16H4z"/><path d="M15 4h1.5M15 8h3M15 12h5M15 16h3M15 20h1.5"/>'),
cmp:sv('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16M15 4v16M3 9.3h18M3 14.7h18"/>',{w:1.8}),
mrk:sv('<path d="M14.5 4.5 19.5 9.5 11 18l-5-5z"/><path d="M6 13c-2 .5-3 2-3 4.5 0 1.2-.5 2-1 2.5 3 0 6-1 6.5-4"/>'),
mst:sv('<rect x="3.5" y="4" width="17" height="13" rx="1.5"/><path d="M3.5 14l4.5-4 4 3.5 3-2.5 5 4M8 21h8M12 17v4"/>'),
skip:sv('<path d="M5 5l8 7-8 7M15 5v14"/>'),
book:sv('<path d="M4 4.5h6a2 2 0 0 1 2 2V20a2 2 0 0 0-2-2H4z"/><path d="M20 4.5h-6a2 2 0 0 0-2 2V20a2 2 0 0 1 2-2h6z"/>'),
note:sv('<path d="M5 3.5h10l4 4V20.5H5z"/><path d="M15 3.5v4h4M8.5 12h7M8.5 16h5"/>'),
copy:sv('<rect x="8" y="8" width="12" height="12"/><path d="M16 8V4H4v12h4"/>'),
cam:sv('<path d="M3 7.5h4l2-3h6l2 3h4V19H3z"/><circle cx="12" cy="13" r="3.6"/>'),
share:sv('<path d="M12 3v12M7.5 7.5 12 3l4.5 4.5"/><path d="M5 12v8.5h14V12"/>'),
plus:sv('<path d="M12 5v14M5 12h14"/>')
};

// ---------- стан ----------
const blank=()=>({v:1,q:{},xp:{},days:[],log:[],upd:0,lp:{},lpx:{},lt:{},sk:{},med:'wc',px:{},last:'val',nt:{},phbw:1,ck:{},dd:{}});
let S=blank();
try{const t=JSON.parse(localStorage.getItem(KEY));if(t&&t.v===1)S=Object.assign(blank(),t)}catch(e){}
let bk='th',bkS='val',bkOpen=new Set(),view='home',subj='val',sess=null,sheet=null,sync='local',pendingRemote=null,exMed=null;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const now=()=>Date.now();
const fmt=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const st=id=>S.q[id]||{r:0,w:0,last:-1,st:0,due:0};
const plural=(n,a,b,c)=>{const m=n%10,h=n%100;return m===1&&h!==11?a:m>=2&&m<=4&&(h<12||h>14)?b:c};
// **жирний**, абзаци, списки з "- "
const inl=t=>esc(t).replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>');
const rich=t=>String(t).split(/\n\n+/).map(b=>{const ls=b.split('\n');if(ls.every(l=>/^- /.test(l)))return '<ul>'+ls.map(l=>'<li>'+inl(l.slice(2))+'</li>').join('')+'</ul>';return '<p>'+ls.map(inl).join('<br>')+'</p>'}).join('');
const fig=s=>s?'<div class="fig">'+s+'</div>':'';
const lpct=L=>L.ids.length?Math.round(100*L.ids.filter(id=>st(id).last===1).length/L.ids.length):0;
const lpassed=L=>!!S.lp[L.id]||lpct(L)>=LPASS;
const lskip=L=>!!S.sk[L.id]&&!lpassed(L);
const lclear=L=>lpassed(L)||lskip(L);
function stickPasses(){let ch=false;for(const id in LS){if(!S.lp[id]&&lpct(LS[id])>=LPASS){S.lp[id]=1;ch=true}}return ch}
const lstarted=L=>L.ids.some(id=>S.q[id])||!!S.lt[L.id];
const lopen=L=>{if(lclear(L)||lstarted(L))return true;const p=LBY[L.s][L.idx-1];return !p||lclear(p)};
const nextIn=s=>LBY[s].find(L=>lopen(L)&&!lclear(L))||null;
const nextPlan=()=>PLAN.find(L=>lopen(L)&&!lclear(L))||null;
const isDue=id=>{const x=S.q[id];return !!x&&x.st>0&&x.due<=now()};
const qopen=q=>{const L=LS[q.lid];return !!L&&!lskip(L)&&lstarted(L)};
const dueList=()=>ALL.filter(q=>qopen(q)&&isDue(q.id));
const lstat=L=>{let r=0,w=0;for(const id of L.ids){const x=st(id);r+=x.r;w+=x.w}return{r,w}};
const isHardL=L=>{const t=lstat(L);return t.r+t.w>=3&&t.r/(t.r+t.w)<.7};
const hardLessons=()=>Object.values(LS).filter(L=>!lskip(L)&&isHardL(L));
const xpAll=()=>Object.values(S.xp).reduce((a,b)=>a+b,0);
const acc=s=>{let r=0,w=0;for(const q of ALL)if(!s||q.s===s){const x=st(q.id);r+=x.r;w+=x.w}return r+w?Math.round(100*r/(r+w)):null};
const streak=()=>{const set=new Set(S.days),d=new Date();if(!set.has(fmt(d)))d.setDate(d.getDate()-1);let n=0;while(set.has(fmt(d))){n++;d.setDate(d.getDate()-1)}return n};
const passedCount=s=>LBY[s].filter(lpassed).length;

// ---------- збереження ----------
let ref=null,writing=false,again=false;
const SBX=window.__sb,UID=window.__uid;
function local(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function save(){S.upd=now();local();push()}
async function push(){if(!ref)return;if(writing){again=true;return}writing=true;
 try{await ref.set(JSON.parse(JSON.stringify(S)));sync='ok'}catch(e){sync='err'}
 writing=false;paintSync();if(again){again=false;push()}}
function applyRemote(r){if(r&&r.v===1&&(r.upd||0)>(S.upd||0)){const n=Object.assign(blank(),JSON.parse(JSON.stringify(r)));
 if(view==='sess')pendingRemote=n;else{S=n;if(stickPasses())save();else local();render()}return true}return false}
async function pull(first){if(!ref)return;try{const r=await ref.get();sync='ok';
 if(!applyRemote(r)&&first&&(S.upd||0)>((r&&r.upd)||0))push()}catch(e){sync='err'}paintSync()}
async function connect(){
 if(!SBX||!UID){sync='local';paintSync();return}
 ref={get:async()=>{const {data,error}=await SBX.from('progress').select('data').eq('user_id',UID).maybeSingle();if(error)throw error;return data?data.data:null},
  set:async d=>{const {error}=await SBX.from('progress').upsert({user_id:UID,data:d,updated_at:new Date().toISOString()});if(error)throw error}};
 const tm=setTimeout(()=>{if(sync!=='ok'){sync='slow';paintSync()}},10000);
 await pull(true);clearTimeout(tm);
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')pull(false)})}
function syncText(){return{ok:'Прогрес зберігається у твоєму акаунті й доступний на всіх пристроях.',local:'Прогрес зберігається лише в цьому браузері.',slow:'Поки не вдається з’єднатися зі сховищем, тож прогрес збережено на цьому пристрої.',err:'Сховище зараз недоступне, тож прогрес збережено на цьому пристрої.'}[sync]}
function paintSync(){const e=document.getElementById('sync');if(e)e.textContent=syncText()}

// ---------- вибір задач ----------
const ageH=q=>{const x=S.q[q.id];return x?(now()-(x.at||0))/36e5:1e9};
function rank(pool){const hard=new Set(hardLessons().map(L=>L.id));
 return pool.map(q=>{const x=S.q[q.id];let v=Math.random()*10;
  if(!x)v+=60;else if(isDue(q.id))v+=100;else{v+=Math.min(ageH(q),96)/96*30;if(x.last===0)v+=10;if(ageH(q)<12)v-=80}
  if(hard.has(q.lid))v+=15;return{q,v}}).sort((a,b)=>b.v-a.v).map(o=>o.q)}
const pick=(pool,n)=>rank(pool).slice(0,n);
const item=(id,extra)=>Object.assign({k:Q[id].learn?'card':'q',id},extra||{});

function startLesson(lid,mode){
 const L=LS[lid];const list=[];
 if(mode!=='practice'&&mode!=='ex')L.cards.forEach(id=>list.push(item(id)));
 if(mode!=='theory'&&mode!=='ex'){
  let tasks;if(lpassed(L))tasks=shuffle(L.ids).slice(0,6);else{const un=L.ids.filter(id=>st(id).last!==1);tasks=L.ids.some(id=>S.q[id])?(un.length>=3?un:un.concat(shuffle(L.ids.filter(id=>!un.includes(id))).slice(0,3-un.length))):L.ids.slice()}
  tasks.forEach(id=>list.push(item(id)));
  const earlier=ALL.filter(q=>q.lid!==lid&&qopen(q)&&(q.s===L.s?LS[q.lid].idx<L.idx:lpassed(LS[q.lid])));
  pick(earlier,2).forEach(q=>list.push(item(q.id,{rev:1})))}
 if(mode!=='theory'&&L.ex)list.push({k:'ex',lid});
 begin({mode:mode==='ex'?'ex':'lesson',s:L.s,lid,title:L.t},list)}
function startMode(mode,s){
 let pool,list,title;
 if(mode==='mix'){pool=ALL.filter(qopen);title='Змішане тренування'}
 else if(mode==='due'){pool=dueList();title='Повторення'}
 else if(mode==='hard'){const hs=new Set(hardLessons().map(L=>L.id));pool=ALL.filter(q=>hs.has(q.lid));title='Важкі теми'}
 else{pool=ALL.filter(q=>q.s===s&&qopen(q));title='Тренування: '+SB(s).name}
 list=pick(pool,mode==='due'?12:N).map(q=>item(q.id));
 if(!list.length){sheet={k:'msg',t:mode==='due'?'Сьогодні повторювати нічого':mode==='hard'?'Важких тем поки немає':'Поки немає задач',d:mode==='due'?'Задачі повертаються сюди за розкладом: через 1, 3, 7, 16 і 35 днів після відповіді, а помилки — наступного дня.':mode==='hard'?'Тема стає важкою, коли точність у ній нижче 70% після трьох відповідей.':'Задачі сюди потрапляють з уроків, які ти вже почала. Пройди урок, і тренування наповниться.'};render();return}
 begin({mode,s,title},list)}
function begin(meta,list){sess=Object.assign({list,i:0,ok:0,n:0,xp:0,wrong:[],retry:false,u:null,fb:null,t0:now(),passBefore:meta.lid?lpassed(LS[meta.lid]):false,exDone:false},meta);
 if(meta.lid){S.last=meta.s}fresh();view='sess';render();window.scrollTo(0,0)}
function fresh(){const it=sess.list[sess.i];sess.fb=null;sess.u=null;if(!it)return;const q=Q[it.id];
 if(it.k==='ex'){exMed=null;return}
 if(!q)return;
 if(q.t==='ord')sess.u=[];else if(q.t==='ms')sess.u=[];else if(q.t==='bkt')sess.u={};else if(q.t==='pick')sess.u=q.start?G.toHsl(q.start):[30,30,50];
 sess.perm=q.t==='mc'||q.t==='ms'?(q.keep?q.o.map((_,i)=>i):shuffle(q.o.map((_,i)=>i))):null;
 if(q.t==='ord')sess.order=shuffle(q.items.map((_,i)=>i));
 if(q.t==='bkt')sess.order=shuffle(q.items.map((_,i)=>i))}

// ---------- перевірка ----------
const valA=q=>q.a!=null?q.a:G.step(q.c);
function ordAnswer(q){if(q.a)return q.a;const idx=q.items.map((_,i)=>i);const L=i=>G.Lstar(q.items[i].c);return idx.sort((a,b)=>q.by==='light'?L(b)-L(a):L(a)-L(b))}
function grade(q,u){
 if(u==null)return false;
 switch(q.t){
 case 'mc':return u===q.a;
 case 'ms':{const a=q.a.slice().sort().join(),b=u.slice().sort().join();return a===b}
 case 'val':return Math.abs(u-valA(q))<=(q.tol==null?1:q.tol);
 case 'ord':return ordAnswer(q).join()===u.join();
 case 'spot':return(Array.isArray(q.a)?q.a:[q.a]).map(String).includes(String(u));
 case 'bkt':return q.items.every((it,i)=>u[i]===it[1]);
 case 'pick':return G.dE(G.hsl(u[0],u[1],u[2]),q.target)<=(q.tol||12);
 case 'place':return!!u&&q.zones.some(z=>u[0]>=z[0]&&u[0]<=z[0]+z[2]&&u[1]>=z[1]&&u[1]<=z[1]+z[3]);
 }return false}
function ready(q,u){if(!q)return true;switch(q.t){case 'mc':case 'val':case 'spot':return u!=null;case 'ms':return u.length>0;case 'ord':return u.length===q.items.length;case 'bkt':return q.items.every((_,i)=>u[i]!=null);case 'place':return !!u;case 'pick':return true}return true}
function record(q,ok){const x=Object.assign({r:0,w:0,last:-1,st:0,due:0},S.q[q.id]);
 if(sess.retry){if(ok){x.last=1}}else{if(ok){x.r++;x.last=1;x.st=Math.min((x.st||0)+1,5);x.due=now()+STEPS[x.st-1]*864e5}else{x.w++;x.last=0;x.st=1;x.due=now()+864e5}}
 x.at=now();S.q[q.id]=x;
 const d=fmt(new Date());if(!S.days.includes(d)){S.days.push(d);if(S.days.length>400)S.days.shift()}}
function check(){const it=sess.list[sess.i],q=Q[it.id];
 if(!ready(q,sess.u))return;
 const ok=grade(q,sess.u);sess.fb={ok};
 if(it.k==='card'){render();return}
 sess.n++;if(ok){sess.ok++;const g=sess.retry?5:10;sess.xp+=g;S.xp[q.s]=(S.xp[q.s]||0)+g}else if(!sess.retry)sess.wrong.push(it.id);
 record(q,ok);
 if(sess.lid&&stickPasses()){}
 save();render()}
function next(){sess.i++;
 // помилки повторюємо один раз наприкінці, але перед вправою на папері
 if(!sess.retry&&sess.wrong.length){const cur=sess.list[sess.i];if(!cur||cur.k==='ex'){sess.retry=true;sess.list.splice(sess.i,0,...sess.wrong.map(id=>item(id,{again:1})))}}
 if(sess.i>=sess.list.length){finish();return}
 fresh();render();window.scrollTo(0,0)}
function finish(){
 let bonus=0;const L=sess.lid?LS[sess.lid]:null;
 if(L){if(sess.list.some(it=>it.k==='card'))S.lt[L.id]=1;stickPasses();if(lpassed(L)&&!S.lpx[L.id]){S.lpx[L.id]=1;bonus=30;S.xp[L.s]=(S.xp[L.s]||0)+30}}
 sess.bonus=bonus;
 S.log.unshift({ts:now(),k:sess.mode,s:sess.s||null,lid:sess.lid||null,t:sess.title,n:sess.n,ok:sess.ok,xp:sess.xp+bonus,ex:sess.exDone?sess.exMedDone:null});
 if(S.log.length>200)S.log.length=200;
 save();view='done';render();window.scrollTo(0,0)}
function quit(){if(sess&&sess.lid&&sess.list.slice(0,sess.i).some(it=>it.k==='card'))S.lt[sess.lid]=1;
 if(sess&&sess.n>0){S.log.unshift({ts:now(),k:sess.mode,s:sess.s||null,lid:sess.lid||null,t:sess.title+' (перервано)',n:sess.n,ok:sess.ok,xp:sess.xp});if(S.log.length>200)S.log.length=200}
 save();sess=null;view=subj&&view==='sess'?'home':'home';if(pendingRemote){S=pendingRemote;pendingRemote=null}render()}
function exDone(r){const it=sess.list[sess.i],L=LS[it.lid],m=exMed||S.med;
 const p=S.px[L.id]||{n:0,m:{}};p.n++;p.at=now();p.r=r;p.m[m]=(p.m[m]||0)+1;S.px[L.id]=p;
 S.xp[L.s]=(S.xp[L.s]||0)+20;sess.xp+=20;sess.exDone=true;sess.exMedDone=m;
 const d=fmt(new Date());if(!S.days.includes(d))S.days.push(d);
 save();next()}

// ---------- малювання ----------
function tabs(){return '<nav class="tabs"><div>'+[['home','Головна'],['map','Мапа'],['book','Конспект'],['stats','Статистика'],['log','Журнал']].map(([k,t])=>'<button data-a="tab" data-v="'+k+'" class="'+(view===k||(k==='home'&&(view==='subj'||view==='daily'))?'on':'')+'">'+I[k]+t+'</button>').join('')+'</div></nav>'}
function topPills(){return '<div class="pills"><span class="pill" title="Днів поспіль">'+I.flame+streak()+'</span><span class="pill" title="Досвід">'+I.drop+xpAll()+' XP</span></div>'}
function lessonArt(L){const c=L.cards.map(id=>Q[id]).find(c=>c.svg);return c?c.svg:G.sphere({labels:false})}
function home(){
 const L=nextPlan(),sb=L?SB(L.s):null,m=MB(S.med),due=dueList().length,hard=hardLessons().length;
 let h='<div class="top"><h1>Тренажер з живопису</h1>'+topPills()+'</div>';
 if(L){const arr=LBY[L.s];
  h+='<section class="hero" style="--c:'+sb.c+'"><div class="lbl">'+esc(sb.name)+' · '+LVN[L.l]+' · урок '+(L.idx+1)+' з '+arr.length+'</div><h2>'+esc(L.t)+'</h2><p class="d">'+esc(L.d)+'</p>'+
  '<div class="art">'+lessonArt(L)+'</div><div class="dots">'+arr.map(x=>'<i class="'+(lclear(x)?'dn':x===L?'cur':'')+'"></i>').join('')+'</div>'+
  '<button class="btn w" data-a="les" data-v="'+L.id+'">'+(lstarted(L)?'Продовжити урок':'Почати урок')+'</button></section>'}
 else h+='<section class="hero"><div class="lbl">План пройдено</div><h2>Усі 48 уроків позаду</h2><p class="d">Тепер найкраща практика — повторення, змішане тренування і власні картини.</p></section>';
 h+=dailyCard();
 h+='<button class="medrow" data-a="medsheet" style="--mc:'+m.c+'"><span class="dot"></span><span><b>Мій медіум: '+esc(m.n)+'</b><small>Вправи на папері підлаштовуються під нього</small></span><span class="go">Змінити</span></button>';
 h+='<div class="row2"><button class="tile" data-a="mode" data-v="mix">'+I.mix+'<b>Змішане тренування</b><small>10 задач з усіх розпочатих уроків</small></button>'+
  '<button class="tile" data-a="mode" data-v="due">'+I.rep+'<b>Повторення</b><span class="big">'+due+'</span><small>'+(due?plural(due,'задача чекає','задачі чекають','задач чекають'):'на сьогодні все')+'</small></button>'+
  '<button class="tile" data-a="mode" data-v="hard">'+I.hard+'<b>Важкі теми</b><span class="big">'+hard+'</span><small>уроки з точністю нижче 70%</small></button>'+
  '<button class="tile" data-a="exnext">'+I.brush+'<b>Вправа на папері</b><small>'+esc(exPickLabel())+'</small></button></div>';
 h+='<h3>Дисципліни</h3><div class="subs">'+SUBJ.map(sb=>{const n=LBY[sb.id].length,p=passedCount(sb.id);return '<button class="sub" data-a="subj" data-v="'+sb.id+'" style="--c:'+sb.c+'"><span class="ic">'+I[sb.ic]+'</span><span class="tx"><b>'+esc(sb.name)+'</b><small>'+esc(sb.d)+'</small><span class="bar"><i style="width:'+Math.round(100*p/Math.max(n,1))+'%"></i></span></span><small>'+p+'/'+n+'</small></button>'}).join('')+'</div>';
 h+='<p class="note" id="sync">'+syncText()+'</p>';
 return h+tabs()}
function exPick(){const done=L=>S.px[L.id];
 const cand=PLAN.filter(L=>L.ex&&lstarted(L)&&!lskip(L));
 const due=cand.filter(exDue).sort((a,b)=>(done(a).at||0)-(done(b).at||0));if(due.length)return due[0];
 return cand.find(L=>!done(L))||cand.find(L=>!(done(L).m||{})[S.med])||cand.sort((a,b)=>(done(a).at||0)-(done(b).at||0))[0]||PLAN.find(L=>L.ex&&lopen(L))}
function exPickLabel(){const L=exPick();return L?(exDue(L)?'Час повторити: ':'')+L.ex.h:'Відкриється з першим уроком'}
function subjView(){const sb=SB(subj),arr=LBY[subj];let h='<button class="back" data-a="tab" data-v="home">'+I.back+'Головна</button><div style="--c:'+sb.c+'"><h1>'+esc(sb.name)+'</h1><p class="mut" style="margin-top:6px">'+esc(sb.d)+'. Пройдено '+passedCount(subj)+' з '+arr.length+'.</p>';
 for(const l of[1,2,3]){const ls=arr.filter(L=>L.l===l);if(!ls.length)continue;h+='<div class="lvl">Рівень '+l+' · '+LVN[l]+'</div>'+ls.map(lesRow).join('')}
 h+='<button class="btn g" style="margin-top:18px" data-a="mode" data-v="subj">Тренування з дисципліни</button></div>';return h+tabs()}
function lesState(L){return lpassed(L)?'dn':lskip(L)?'sk':!lopen(L)?'lk':nextIn(L.s)===L?'cur':''}
function lesRow(L){const s=lesState(L);return '<button class="les '+s+'" data-a="sheet" data-v="'+L.id+'"><span class="st">'+(s==='dn'?I.check:s==='lk'?I.lock:s==='sk'?I.skip:(L.idx+1))+'</span><span><b>'+esc(L.t)+'</b><small>'+esc(L.d)+(lstarted(L)&&!lpassed(L)?' · '+lpct(L)+'%':'')+'</small></span></button>'}
function mapView(){let h='<div class="top"><h1>Мапа</h1>'+topPills()+'</div><p class="mut" style="margin:-8px 0 16px">Торкнися будь-якого уроку, навіть закритого, щоб побачити, що в ньому.</p>';
 for(const sb of SUBJ){const arr=LBY[sb.id];h+='<section class="mwrap" style="--c:'+sb.c+'"><h3><span class="ic">'+I[sb.ic]+'</span>'+esc(sb.name)+'</h3><div class="map">';
  let lv=0;arr.forEach((L,i)=>{if(L.l!==lv){lv=L.l;h+='<div class="mlv">'+LVN[lv]+'</div>'}const s=lesState(L),off=[0,28,56,28][i%4];h+='<button class="mnode '+s+'" data-a="sheet" data-v="'+L.id+'" style="--off:'+off+'px"><span class="o">'+(s==='dn'?I.check:s==='lk'?I.lock:s==='sk'?I.skip:(i+1))+'</span><span><b>'+esc(L.t)+'</b><small>'+(s==='sk'?'пропущено':s==='lk'?'відкриється після попереднього':s==='dn'?'пройдено':lstarted(L)?lpct(L)+'%':'відкрито')+'</small></span></button>'});
  h+='</div></section>'}
 return h+tabs()}
function lessonSheet(L){const sb=SB(L.s),s=lesState(L),prev=LBY[L.s][L.idx-1];
 const ideas=L.cards.map(id=>Q[id]).filter(c=>c.k==='idea'||c.k==='ex').map(c=>c.h).filter(Boolean);
 const types={};L.ids.forEach(id=>{const t=Q[id].t;types[t]=(types[t]||0)+1});
 let h='<div class="grab"></div><span class="tag c" style="--c:'+sb.c+'">'+esc(sb.name)+' · '+LVN[L.l]+'</span><h2>'+esc(L.t)+'</h2><p class="mut" style="margin:8px 0">'+esc(L.d)+'</p>';
 h+='<p><b>'+(s==='dn'?'Пройдено.':s==='sk'?'Пропущено. Можна повернути в план будь-коли.':s==='lk'?'Відкриється, коли пройдеш або пропустиш урок «'+esc(prev?prev.t:'')+'».':lstarted(L)?'Розв’язано '+lpct(L)+'%. Для проходження потрібно '+LPASS+'%.':'Відкрито.')+'</b></p>';
 if(ideas.length)h+='<p class="mut" style="margin-top:10px;font-weight:800">Що вивчиш</p><ul class="steps">'+ideas.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul>';
 h+='<div class="kv">'+Object.keys(types).map(t=>'<span>'+TN[t]+' × '+types[t]+'</span>').join('')+'</div>';
 if(L.ref){if((window.IMGS||{})[L.id])h+='<img class="sthumb" src="../img/'+L.id+'.jpg" alt="'+esc(L.ref.w)+'" loading="lazy">';h+='<p><b>Розбір картини:</b> '+esc(L.ref.w)+', '+esc(L.ref.a)+'</p>'}
 if(L.ex)h+='<p><b>Вправа на папері:</b> '+esc(L.ex.h)+'</p>';
 h+='<div style="display:grid;gap:10px;margin-top:16px">';
 if(s!=='lk'){if(lstarted(L)&&!lpassed(L)&&S.lt[L.id])h+='<button class="btn" data-a="go" data-v="'+L.id+'" data-m="practice">Продовжити: задачі, що лишились</button><button class="btn g" data-a="go" data-v="'+L.id+'" data-m="theory">Переглянути теорію ще раз</button>';
  else h+='<button class="btn" data-a="go" data-v="'+L.id+'" data-m="full">'+(lpassed(L)?'Пройти ще раз':'Почати урок')+'</button>';
  if(L.ex)h+='<button class="btn g" data-a="go" data-v="'+L.id+'" data-m="ex">Лише вправа на папері</button>'}
 h+='<button class="btn g s" data-a="note" data-v="'+L.id+'">'+(noteOf(L.id)?'Моя нотатка до уроку':'Додати нотатку до уроку')+'</button>';
 if(!lpassed(L))h+='<button class="btn g s" data-a="skip" data-v="'+L.id+'">'+(lskip(L)?'Повернути урок у план':'Пропустити урок')+'</button>';
 h+='<button class="btn g s" data-a="close">Закрити</button></div>';return h}
function medSheet(){return '<div class="grab"></div><h2>Мій медіум</h2><p class="mut" style="margin:8px 0 14px">Вправи на папері показують поради для обраного матеріалу. У кожній вправі його можна перемкнути.</p>'+
 MED.map(m=>'<button class="medrow" data-a="setmed" data-v="'+m.id+'" style="--mc:'+m.c+';'+(S.med===m.id?'outline:3px solid '+m.c:'')+'"><span class="dot"></span><span><b>'+esc(m.n)+'</b><small>'+esc(m.kind)+'. '+esc(m.about)+'</small></span></button>').join('')+
 '<button class="btn g s" style="margin-top:14px" data-a="close">Закрити</button>'}
function sheetHtml(){if(!sheet)return '';let b='';if(sheet.k==='les')b=lessonSheet(LS[sheet.id]);else if(sheet.k==='med')b=medSheet();else b='<div class="grab"></div><h2>'+esc(sheet.t)+'</h2><p style="margin:10px 0 16px">'+esc(sheet.d)+'</p><button class="btn g" data-a="close">Зрозуміло</button>';
 return '<div class="sheetbg" data-a="bgclose"><div class="sheet" role="dialog" aria-modal="true">'+b+'</div></div>'}

// ---------- задача ----------
function optHtml(q,i,cls){const o=q.o[i];if(typeof o==='string')return '<span class="k">'+String.fromCharCode(65+sess.perm.indexOf(i))+'</span><span>'+inl(o)+'</span>';
 if(o.svg)return fig(o.svg)+(o.l?'<span>'+inl(o.l)+'</span>':'');return (o.c?'<span class="swc" style="background:'+o.c+'"></span>':'')+'<span>'+inl(o.l||'')+'</span>'}
function qBody(q,u,fb){let h='';const dis=fb?' disabled':'';
 if(q.t==='mc'||q.t==='ms'){const grid=q.o.some(o=>o&&o.svg);h+=(q.svg?fig(q.svg):'')+'<div class="opts'+(grid?' grid':'')+'">';
  for(const i of sess.perm){const on=q.t==='mc'?u===i:u.includes(i);let c=on?'on':'';if(fb){const right=q.t==='mc'?i===q.a:q.a.includes(i);c=right?'ok':on?'bad':''}
   h+='<button class="opt'+(q.o[i].svg?' v':'')+' '+c+'" data-a="opt" data-v="'+i+'"'+dis+'>'+optHtml(q,i)+'</button>'}h+='</div>'}
 else if(q.t==='val'){h+=q.svg?fig(q.svg):'<div class="bigsw" style="background:'+(q.bg||'#808080')+'"><i style="background:'+q.c+'"></i></div>';
  h+='<div class="scale">';for(let i=1;i<=9;i++){let c=u===i?'on':'';if(fb&&i===valA(q))c+=' ok';h+='<button class="'+c+'" data-a="val" data-v="'+i+'" style="background:'+G.grey(i)+';color:'+(i<5?'#fff':'#111')+'"'+dis+'>'+i+'</button>'}h+='</div><p class="note" style="margin-top:6px">1 — чорний, 9 — білий</p>'}
 else if(q.t==='ord'){h+=(q.svg?fig(q.svg):'')+'<div class="ordl">';for(const i of sess.order){const it=q.items[i],p=u.indexOf(i);h+='<button class="ordi'+(p>=0?' on':'')+'" data-a="ord" data-v="'+i+'"'+dis+'><span class="n">'+(p>=0?p+1:'')+'</span>'+(it.c?'<span class="swc" style="background:'+it.c+'"></span>':'')+'<span>'+inl(it.l||'')+'</span></button>'}h+='</div>';
  if(fb&&!fb.ok)h+='<p class="note">Правильний порядок: '+ordAnswer(q).map(i=>q.items[i].l||('зразок '+(sess.order.indexOf(i)+1))).join(' → ')+'</p>';
  if(!fb)h+='<p class="note">Торкайся по черзі. Повторний дотик прибирає номер.</p>'}
 else if(q.t==='spot'){let s=q.svg;h+='<div class="fig" data-spot="1">'+s+'</div>';if(!fb)h+='<p class="note">Торкнися потрібного місця на схемі.</p>'}
 else if(q.t==='bkt'){h+=(q.svg?fig(q.svg):'')+'<div class="bk">';for(const i of sess.order){const it=q.items[i],lab=typeof it[0]==='string'?{l:it[0]}:it[0];let c='';if(fb)c=u[i]===it[1]?'ok':'bad';
   h+='<div class="bki '+c+'"><span class="nm">'+(lab.c?'<span class="swc" style="background:'+lab.c+'"></span>':'')+inl(lab.l||'')+(fb&&u[i]!==it[1]?' <small class="mut">→ '+esc(q.groups[it[1]])+'</small>':'')+'</span>'+q.groups.map((g,gi)=>'<button class="ch'+(u[i]===gi?' on':'')+'" data-a="bkt" data-v="'+i+'" data-g="'+gi+'"'+dis+'>'+esc(g)+'</button>').join('')+'</div>'}h+='</div>'}
 else if(q.t==='pick'){const mine=G.hsl(u[0],u[1],u[2]);h+=(q.svg?fig(q.svg):'')+'<div class="pk"><div style="background:'+q.target+'"><span>ціль</span></div><div id="mine" style="background:'+mine+'"><span>твій колір</span></div></div><div class="rng">'+
  '<label>Відтінок<input type="range" id="pk0" min="0" max="359" value="'+u[0]+'" data-a="pk" data-v="0" style="background:linear-gradient(90deg,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00)"'+dis+'></label>'+
  '<label>Насиченість<input type="range" id="pk1" min="0" max="100" value="'+u[1]+'" data-a="pk" data-v="1" style="background:linear-gradient(90deg,'+G.hsl(u[0],0,u[2])+','+G.hsl(u[0],100,u[2])+')"'+dis+'></label>'+
  '<label>Світлота<input type="range" id="pk2" min="0" max="100" value="'+u[2]+'" data-a="pk" data-v="2" style="background:linear-gradient(90deg,#000,'+G.hsl(u[0],u[1],50)+',#fff)"'+dis+'></label></div>'}
 else if(q.t==='place'){h+='<div class="fig placew" data-place="1">'+q.svg.replace('</svg>',(u?'<circle cx="'+u[0]+'" cy="'+u[1]+'" r="9" fill="#e8590c" stroke="#fff" stroke-width="3"/>':'')+(fb?q.zones.map(z=>'<rect x="'+z[0]+'" y="'+z[1]+'" width="'+z[2]+'" height="'+z[3]+'" fill="none" stroke="#178a4c" stroke-width="3" stroke-dasharray="6 4"/>').join(''):'')+'</svg>')+'</div>';if(!fb)h+='<p class="note">Торкнися місця на схемі.</p>'}
 return h}
function pickFb(q,u){const m=G.toHsl(G.hsl(u[0],u[1],u[2])),t=G.toHsl(q.target);const tips=[];let dh=Math.abs(m[0]-t[0]);dh=Math.min(dh,360-dh);
 if(Math.abs(m[2]-t[2])>8)tips.push(m[2]>t[2]?'твій колір світліший за ціль':'твій колір темніший за ціль');
 if(t[1]>12&&dh>18)tips.push('відтінок зміщений');if(Math.abs(m[1]-t[1])>15)tips.push(m[1]>t[1]?'занадто насичено':'замало насиченості');
 return 'Різниця: '+Math.round(G.dE(G.hsl(u[0],u[1],u[2]),q.target))+' (зараховується до '+(q.tol||12)+'). '+(tips.length?tips.join(', ')+'.':'')}
function cardHtml(q){const L=LS[q.lid];
 if(q.k==='idea')return '<span class="tag">Ідея</span><h2 style="margin-bottom:12px">'+esc(q.h)+'</h2>'+(q.svg?fig(q.svg):'')+'<div class="tx">'+rich(q.tx)+'</div>';
 if(q.k==='ex')return '<span class="tag">Приклад</span><h2 style="margin-bottom:12px">'+esc(q.h)+'</h2>'+(q.svg?fig(q.svg):'')+(q.tx?'<div class="tx">'+rich(q.tx)+'</div>':'')+(q.steps?'<ol class="steps tx">'+q.steps.map(s=>'<li>'+inl(s)+'</li>').join('')+'</ol>':'');
 if(q.k==='ref'){const r=L.ref;return '<span class="tag">Розбір картини</span><div class="ref"><div class="w">'+esc(r.w)+'</div><div class="a">'+esc(r.a)+', '+esc(r.y)+' · '+esc(r.m)+'</div>'+picHtml(q.lid,r)+'<p style="font-weight:800">На що дивитися</p><ul class="steps tx">'+r.look.map(x=>'<li>'+inl(x)+'</li>').join('')+'</ul><a href="https://en.wikipedia.org/w/index.php?search='+encodeURIComponent(r.en)+'" target="_blank" rel="noopener">Більше про картину у Вікіпедії</a></div>'}
 return ''}
function exHtml(L){const e=L.ex,tonal=!!e.tonal;let mid=exMed||S.med;if(!tonal&&MB(mid).tonalOnly)mid='wc';const m=MB(mid);
 const need=(tonal?['tone']:[]).concat(e.need||[]).filter((k,i,a)=>a.indexOf(k)===i);
 let h=(exDue(L)?'<div class="hint">Цю вправу виконано '+exAgo(L)+' '+plural(exAgo(L),'день','дні','днів')+' тому. Час повторити її й порівняти з минулою спробою в «До і після».</div>':'')+'<span class="tag">Вправа на папері · '+esc(e.time||'20–30 хв')+'</span><h2 style="margin-bottom:10px">'+esc(e.h)+'</h2><button class="cpy" data-a="excopy" data-v="'+L.id+'">'+I.copy+'<span>Скопіювати завдання</span></button><div class="tx">'+rich(e.goal)+'</div>';
 h+='<p style="font-weight:900;margin:14px 0 6px">Медіум</p><div class="medsw" role="tablist">'+MED.filter(x=>tonal||!x.tonalOnly).map(x=>'<button role="tab" aria-selected="'+(x.id===mid)+'" class="'+(x.id===mid?'on':'')+'" data-a="exmed" data-v="'+x.id+'" style="--mc:'+x.c+'"><i></i>'+esc(x.n)+'</button>').join('')+'</div>';
 h+='<p style="font-weight:900;margin:4px 0 0">Кроки</p><ol class="steps tx">'+e.steps.map(s=>'<li>'+inl(s)+'</li>').join('')+'</ol>';
 h+='<div class="mbox" style="--mc:'+m.c+'"><h4>'+esc(m.n)+': як це зробити</h4>'+(e.m&&e.m[mid]?'<div class="spec">'+inl(e.m[mid])+'</div>':'')+'<dl><dt>Що знадобиться</dt><dd>'+esc(m.kit)+'</dd><dt>Основа</dt><dd>'+esc(m.surf)+'</dd>'+need.map(k=>'<dt>'+esc(window.NEEDN[k])+'</dt><dd>'+esc(m[k])+'</dd>').join('')+'</dl></div>';
 if(e.check)h+='<p style="font-weight:900;margin:6px 0 2px">Перевір себе <small class="cklab" id="cklab-'+L.id+'">'+ckLabel(L.id)+'</small></p>'+e.check.map((c,i)=>'<label class="chk"><input type="checkbox" id="chk'+i+'" data-ck="'+L.id+'" data-i="'+i+'"'+(ckGet(L.id).includes(i)?' checked':'')+'><span>'+inl(c)+'</span></label>').join('');
 h+=aiBox(L.id);
 h+='<h3 class="phh">'+I.cam+'Мої спроби</h3><div class="phbox" id="phbox-'+L.id+'">'+phBlock(L.id)+'</div>';
 const p=S.px[L.id];if(p)h+='<p class="note">Виконано '+p.n+' '+plural(p.n,'раз','рази','разів')+(Object.keys(p.m).length?': '+Object.keys(p.m).map(k=>MB(k).n+' '+p.m[k]).join(', '):'')+'.</p>';
 h+='<p style="font-weight:900;margin:16px 0 0">Як пройшло?</p><div class="rate"><button data-a="exdone" data-v="1">Легко</button><button data-a="exdone" data-v="2">Нормально</button><button data-a="exdone" data-v="3">Важко</button></div>';
 return h}
function qView(){const it=sess.list[sess.i];const tot=sess.list.length,sb=SB(sess.s)||SUBJ[0];
 let h='<div class="sbar" style="--c:'+sb.c+'"><button class="x" data-a="quit" aria-label="Вийти">'+I.cross+'</button><div class="bar"><i style="width:'+Math.round(100*sess.i/tot)+'%"></i></div>'+(sess.lid?'<button class="x nb" data-a="note" data-v="'+sess.lid+'" aria-label="Нотатка до уроку" title="Нотатка до уроку">'+I.note+'</button>':'')+'<span class="pill">'+I.drop+sess.xp+'</span></div>';
 let foot='';
 if(it.k==='ex'){h+=exHtml(LS[it.lid]);foot='<button class="btn g" data-a="next">Зроблю пізніше</button>'}
 else{const q=Q[it.id];
  if(q.learn&&(q.k==='idea'||q.k==='ex'||q.k==='ref')){h+=cardHtml(q);foot='<button class="btn" data-a="next">Далі</button>'}
  else{const fb=sess.fb;const tag=q.k==='try'?'Спробуй навмання':q.k==='guide'?'З підказкою':it.again?'Ще раз':it.rev?'Повторення: '+esc(LS[q.lid].t):sess.mode==='lesson'?'Практика':esc(LS[q.lid].t);
   h+='<span class="tag'+(it.rev||it.again?'':' c')+'" style="--c:'+sb.c+'">'+tag+'</span><div class="qt">'+inl(q.q)+'</div>';
   if(q.k==='guide'&&q.hint&&!fb)h+='<div class="hint">'+inl(q.hint)+'</div>';
   h+=qBody(q,sess.u,fb);
   if(fb){const txt=q.t==='pick'?pickFb(q,sess.u)+(q.why?' '+q.why:''):q.why||'';
    h+='<div class="fb '+(q.k==='try'?'inf':fb.ok?'ok':'bad')+'"><b class="h">'+(q.k==='try'?(fb.ok?'Влучно!':'Нічого страшного'):fb.ok?'Правильно':'Не зовсім')+'</b>'+(q.k==='try'?'<p>'+(fb.ok?'Інтуїція працює. ':'Це була спроба до пояснення, вона не рахується. ')+'</p>':'')+'<div>'+rich(txt)+'</div></div>';
    foot='<button class="btn" data-a="next">Далі</button>'}
   else foot='<button class="btn" data-a="check"'+(ready(q,sess.u)?'':' disabled')+'>Перевірити</button>'}}
 return h+'<div class="foot"><div>'+foot+'</div></div>'}
function doneView(){const L=sess.lid?LS[sess.lid]:null,pc=sess.n?Math.round(100*sess.ok/sess.n):0;
 let h='<div class="done"><h2>'+(sess.n?pc>=75?'Чудова робота':'Добрий початок':'Готово')+'</h2>';
 if(sess.n)h+='<div class="big">'+sess.ok+'/'+sess.n+'</div><p class="mut">правильних відповідей</p>';
 h+='<div class="stat"><div><b>+'+(sess.xp+(sess.bonus||0))+'</b><small>XP</small></div><div><b>'+streak()+'</b><small>'+plural(streak(),'день','дні','днів')+' поспіль</small></div><div><b>'+(sess.exDone?'так':'ні')+'</b><small>вправа на папері</small></div></div>';
 if(L){h+='<p style="font-weight:800">'+(lpassed(L)?(sess.passBefore?'Урок «'+esc(L.t)+'» пройдено.':'Урок «'+esc(L.t)+'» пройдено! Наступний уже відкрито.'):(lpct(L)?'Розв’язано '+lpct(L)+'% задач уроку. Для проходження потрібно '+LPASS+'%, і розв’язані задачі вже зараховано.':'Поки жодної задачі не зараховано. Наступна спроба покаже лише нерозв’язані задачі, без теорії.'))+'</p>';
  const nx=nextIn(L.s);h+='<div style="display:grid;gap:10px;margin-top:18px">';
  if(!lpassed(L))h+='<button class="btn" data-a="go" data-v="'+L.id+'" data-m="practice">Дорозв’язати задачі, що лишились</button>';
  else if(nx)h+='<button class="btn" data-a="go" data-v="'+nx.id+'" data-m="full">Далі: '+esc(nx.t)+'</button>';
  if(L.ex&&!sess.exDone)h+='<button class="btn g" data-a="go" data-v="'+L.id+'" data-m="ex">Вправа на папері</button>';
  h+='<button class="btn g" data-a="tab" data-v="home">На головну</button></div>'}
 else h+='<div style="display:grid;gap:10px;margin-top:18px"><button class="btn" data-a="mode" data-v="'+sess.mode+'">Ще одне коло</button><button class="btn g" data-a="tab" data-v="home">На головну</button></div>';
 return h+'</div>'}
function statsView(){let h='<div class="top"><h1>Статистика</h1>'+topPills()+'</div>';
 const totL=Object.keys(LS).length,pL=Object.values(LS).filter(lpassed).length,exN=Object.values(S.px).reduce((a,p)=>a+p.n,0);
 h+='<div class="stat"><div><b>'+pL+'/'+totL+'</b><small>уроків пройдено</small></div><div><b>'+(acc()==null?'—':acc()+'%')+'</b><small>точність</small></div><div><b>'+exN+'</b><small>вправ на папері</small></div></div>';
 h+='<h3>Дисципліни</h3>'+SUBJ.map(sb=>{const a=acc(sb.id);return '<div class="srow" style="--c:'+sb.c+'"><span class="ic">'+I[sb.ic]+'</span><span class="t"><b>'+esc(sb.name)+'</b><small>'+passedCount(sb.id)+' з '+LBY[sb.id].length+' уроків · точність '+(a==null?'—':a+'%')+'</small></span><span class="v">'+(S.xp[sb.id]||0)+' XP</span></div>'}).join('');
 const mc={};for(const k in S.px)for(const m in S.px[k].m)mc[m]=(mc[m]||0)+S.px[k].m[m];
 h+='<h3>Медіуми</h3>'+(Object.keys(mc).length?MED.filter(m=>mc[m.id]).map(m=>'<div class="srow"><span class="mdot" style="--mc:'+m.c+'"></span><span class="t"><b>'+esc(m.n)+'</b></span><span class="v">'+mc[m.id]+' '+plural(mc[m.id],'вправа','вправи','вправ')+'</span></div>').join(''):'<div class="empty">Тут з’являться медіуми, у яких ти виконала вправи на папері.</div>');
 const hl=hardLessons();h+='<h3>Важкі теми</h3>'+(hl.length?hl.map(L=>{const t=lstat(L);return '<div class="srow" style="--c:'+SB(L.s).c+'"><span class="ic">'+I[SB(L.s).ic]+'</span><span class="t"><b>'+esc(L.t)+'</b><small>'+esc(SB(L.s).name)+'</small></span><span class="v">'+Math.round(100*t.r/(t.r+t.w))+'%</span></div>'}).join('')+'<button class="btn g s" style="margin-top:12px" data-a="mode" data-v="hard">Тренувати важкі теми</button>':'<div class="empty">Поки важких тем немає. Тема стає важкою, коли точність у ній нижче 70% після трьох відповідей.</div>');
 h+='<details><summary>Як це працює</summary><div class="tx" style="margin-top:8px">'+rich('Кожен урок іде за одним планом: спроба навмання, ідея, приклад, розбір картини, задача з підказкою, практика, два повторення з попередніх уроків і вправа на папері.\n\nУрок пройдено, коли розв’язано 75% його задач. Пройдений урок лишається пройденим, навіть якщо пізніше помилишся в повторенні.\n\nЗадачі повертаються через 1, 3, 7, 16 і 35 днів після правильної відповіді. Помилка повертає задачу на завтра. У тренуваннях спершу йдуть нові задачі й ті, що настав час повторити, а щойно розв’язані відкладаються на 12 годин.\n\nЗмішане тренування чергує дисципліни: так знання краще переносяться в справжню роботу, ніж коли тренуєш одну тему підряд.')+'</div></details>';
 h+='<p class="note" id="sync">'+syncText()+'</p>';if(SBX)h+='<p class="note">Акаунт: '+esc(window.__email||'')+'. <button class="out" data-a="logout">Вийти</button></p>'+'<p class="note">Мова: <select class="lang" aria-label="Мова" onchange="window.__setLang&&window.__setLang(this.value)"><option value="uk"'+(window.__lang==='ru'?'':' selected')+'>Українська</option><option value="ru"'+(window.__lang==='ru'?' selected':'')+'>Русский</option></select></p>';return h+tabs()}
function logView(){let h='<div class="top"><h1>Журнал</h1>'+topPills()+'</div>';
 if(!S.log.length)h+='<div class="empty">Тут з’являтимуться уроки, тренування й вправи на папері.</div>';
 else h+=S.log.slice(0,100).map(e=>{const sb=SB(e.s)||{c:'#2b3fa0'},d=new Date(e.ts);return '<div class="logi" style="--c:'+sb.c+'"><span class="d"></span><div><b>'+esc(e.t||'')+'</b><small>'+d.toLocaleDateString((window.__lang==='ru'?'ru-RU':'uk-UA'),{day:'numeric',month:'long'})+', '+d.toLocaleTimeString((window.__lang==='ru'?'ru-RU':'uk-UA'),{hour:'2-digit',minute:'2-digit'})+' · '+(e.n?e.ok+'/'+e.n+' правильно · ':'')+'+'+(e.xp||0)+' XP'+(e.ex?' · вправа: '+esc(MB(e.ex).n):'')+'</small></div></div>'}).join('');
 return h+tabs()}
function render(){const app=document.getElementById('app');let h='';
 if(view==='sess')h=qView();else if(view==='done')h=doneView();else if(view==='map')h=mapView();else if(view==='stats')h=statsView();else if(view==='log')h=logView();else if(view==='book')h=bookView();else if(view==='daily')h=dailyView();else if(view==='subj')h=subjView();else h=home();
 app.innerHTML=h+sheetHtml();
 const sp=app.querySelector('[data-spot]');if(sp&&sess&&sess.u!=null)sp.querySelectorAll('.hs').forEach(e=>{if(e.getAttribute('data-k')===String(sess.u))e.classList.add('on')});
 if(sp&&sess&&sess.fb){const q=Q[sess.list[sess.i].id];const a=(Array.isArray(q.a)?q.a:[q.a]).map(String);sp.querySelectorAll('.hs').forEach(e=>{if(a.includes(e.getAttribute('data-k'))){e.classList.add('on');e.style.stroke='#178a4c'}})}}

const FLIPI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9a8 8 0 0 1 14-3l2 2"/><path d="M20 4v4h-4"/><path d="M20 15a8 8 0 0 1-14 3l-2-2"/><path d="M4 20v-4h4"/></svg>';
function picHtml(id,r){const d=(window.IMGS||{})[id];
 if(!d)return r.svg?fig(r.svg)+'<p class="note" style="margin:-8px 0 12px">Схема великих мас, не репродукція.</p>':'';
 const [w,h]=d;
 return '<div class="pic" data-a="flip" role="button" tabindex="0" aria-pressed="false" aria-label="Перевернути: картина або схема мас" style="aspect-ratio:'+w+'/'+h+';width:min(100%,calc(68vh*'+w+'/'+h+'));margin-left:auto;margin-right:auto"><div class="in"><img class="p0" src="../img/'+id+'.jpg" alt="'+esc(r.w)+', '+esc(r.a)+'" decoding="async"><img class="p1" src="../img/'+id+'-n.png" alt="Схема мас: '+esc(r.w)+'" decoding="async"></div><span class="lab">Картина</span></div>'
  +'<button class="flipb" data-a="flip">'+FLIPI+'<span>Показати схему мас</span></button>'
  +'<p class="credit">Схема: картина, зведена до трьох тонів (світле, середнє, темне). Зображення: Wikimedia Commons, суспільне надбання.</p>'}
function flipPic(t){const box=t.closest('.ref');const p=box&&box.querySelector('.pic');if(!p)return;const on=p.classList.toggle('sch');p.setAttribute('aria-pressed',on?'true':'false');
 p.querySelector('.lab').textContent=on?'Схема мас':'Картина';const b=box.querySelector('.flipb span');if(b)b.textContent=on?'Показати картину':'Показати схему мас'}
// ---------- конспект: теорія, вправи, нотатки ----------
const noteOf=lid=>{const n=S.nt&&S.nt[lid];return n&&n.t&&n.t.trim()?n:null};
let noteT=null;
function noteInput(lid,t){if(!S.nt)S.nt={};if(t.trim())S.nt[lid]={t,at:now()};else delete S.nt[lid];local();clearTimeout(noteT);noteT=setTimeout(save,900)}
const plainT=t=>String(t||'').replace(/\*\*/g,'');
function bookChips(){return '<div class="medsw bkchips" role="tablist">'+SUBJ.map(sb=>'<button role="tab" aria-selected="'+(bkS===sb.id)+'" class="'+(bkS===sb.id?'on':'')+'" data-a="bks" data-v="'+sb.id+'" style="--mc:'+sb.c+'"><i></i>'+esc(sb.name)+'</button>').join('')+'</div>'}
function bookView(){const nn=Object.keys(S.nt||{}).filter(noteOf).length;
 let h='<div class="top"><h1>Конспект</h1>'+topPills()+'</div>';
 h+='<div class="seg" role="tablist">'+[['th','Теорія'],['ex','Вправи'],['nt','Нотатки'+(nn?' · '+nn:'')]].map(([k,t])=>'<button role="tab" aria-selected="'+(bk===k)+'" class="'+(bk===k?'on':'')+'" data-a="bk" data-v="'+k+'">'+t+'</button>').join('')+'</div>';
 if(bk==='ex')h+=bookEx();else if(bk==='nt')h+=bookNotes();else h+=bookTheory();
 return h+tabs()}
function bookTheory(){const arr=LBY[bkS];let h='<p class="mut" style="margin:0 0 12px">Уся теорія уроків: ідеї, приклади й розбори картин. Під кожним уроком можна залишити нотатку.</p>'+bookChips();
 for(const l of[1,2,3]){const ls=arr.filter(L=>L.l===l);if(!ls.length)continue;h+='<div class="lvl">Рівень '+l+' · '+LVN[l]+'</div>';
  for(const L of ls){const op=bkOpen.has(L.id),s=lesState(L);
   h+='<div class="bkl'+(op?' op':'')+'" style="--c:'+SB(L.s).c+'"><button class="bkh" data-a="bkopen" data-v="'+L.id+'" aria-expanded="'+op+'"><span class="st">'+(s==='dn'?I.check:(L.idx+1))+'</span><span><b>'+esc(L.t)+'</b><small>'+esc(L.d)+(noteOf(L.id)?' · є нотатка':'')+'</small></span><span class="chev">'+(op?'−':'+')+'</span></button>';
   if(op){h+='<div class="bkb">';
    for(const id of L.cards){const q=Q[id];if(q.k==='idea'||q.k==='ex'||q.k==='ref')h+='<div class="bkc">'+cardHtml(q)+'</div>'}
    h+='<label class="ntl">Моя нотатка<textarea class="nta" data-note="'+L.id+'" rows="4" placeholder="Що важливо запам’ятати, що вийшло, що спробувати наступного разу">'+esc((noteOf(L.id)||{}).t||'')+'</textarea></label>';
    h+='<div class="bkbtn"><button class="btn g s" data-a="sheet" data-v="'+L.id+'">Відкрити урок</button>'+(L.ex?'<button class="btn g s" data-a="exopen" data-v="'+L.id+'">Вправа на папері</button>':'')+'</div></div>'}
   h+='</div>'}}
 return h}
function bookEx(){let h='<p class="mut" style="margin:0 0 12px">Усі вправи на папері в одному місці. Торкнися вправи, щоб відкрити її з медіумами, фото спроб і кнопкою копіювання.</p>';
 for(const sb of SUBJ){const ls=LBY[sb.id].filter(L=>L.ex);if(!ls.length)continue;h+='<h3 class="bkx" style="--c:'+sb.c+'"><span class="ic">'+I[sb.ic]+'</span>'+esc(sb.name)+'</h3>';
  h+=ls.map(L=>{const p=S.px[L.id];return '<button class="les exr" data-a="exopen" data-v="'+L.id+'" style="--c:'+sb.c+'"><span class="st">'+(p?I.check:I.brush)+'</span><span><b>'+esc(L.ex.h)+'</b><small>'+esc(L.t)+' · '+esc(L.ex.time||'20–30 хв')+(p?' · виконано '+p.n+' '+plural(p.n,'раз','рази','разів'):'')+(exDue(L)?' · час повторити':'')+'</small></span></button>'}).join('')}
 return h}
function bookNotes(){const items=PLAN.filter(L=>noteOf(L.id));
 if(!items.length)return '<div class="empty">Нотаток поки немає. Додати нотатку можна під уроком у «Теорії», у картці уроку або кнопкою з аркушем під час уроку.</div>';
 let h='',cur='';
 for(const sb of SUBJ){const ls=items.filter(L=>L.s===sb.id);if(!ls.length)continue;h+='<h3 class="bkx" style="--c:'+sb.c+'"><span class="ic">'+I[sb.ic]+'</span>'+esc(sb.name)+'</h3>';
  h+=ls.map(L=>{const n=noteOf(L.id),d=new Date(n.at||0);return '<div class="ntc" style="--c:'+sb.c+'"><div class="nth"><b>'+esc(L.t)+'</b><small>'+d.toLocaleDateString((window.__lang==='ru'?'ru-RU':'uk-UA'),{day:'numeric',month:'long'})+'</small></div><div class="ntt">'+esc(n.t).replace(/\n/g,'<br>')+'</div><button class="lnk" data-a="note" data-v="'+L.id+'">Редагувати</button></div>'}).join('')}
 return h}
// ---------- накладки поверх екрана (не перемальовують урок) ----------
function overlay(html){closeOv();const d=document.createElement('div');d.className='sheetbg ov';d.setAttribute('data-a','ovclose');d.innerHTML='<div class="sheet" role="dialog" aria-modal="true">'+html+'</div>';document.body.appendChild(d);return d}
function closeOv(){document.querySelectorAll('.ov').forEach(e=>e.remove());if(sheet&&sheet.k==='les'||view==='book'&&bk==='nt')render();else if(view==='book'){document.querySelectorAll('textarea[data-note]').forEach(t=>{const n=noteOf(t.dataset.note);t.value=n?n.t:''})}}
function openNote(lid){const L=LS[lid];const n=noteOf(lid);
 const d=overlay('<div class="grab"></div><span class="tag c" style="--c:'+SB(L.s).c+'">'+esc(SB(L.s).name)+'</span><h2>'+esc(L.t)+'</h2><p class="mut" style="margin:6px 0 10px">Нотатка зберігається в акаунті й видна у «Конспекті».</p><textarea class="nta" data-note="'+lid+'" rows="8" placeholder="Що важливо запам’ятати, що вийшло, що спробувати наступного разу">'+esc(n?n.t:'')+'</textarea><button class="btn" style="margin-top:12px" data-a="ovclose">Готово</button>');
 const ta=d.querySelector('textarea');setTimeout(()=>ta.focus(),50)}
function openTheory(lid){const L=LS[lid];if(!L)return;let h='<div class="grab"></div><span class="tag c" style="--c:'+SB(L.s).c+'">'+esc(SB(L.s).name)+'</span><h2>'+esc(L.t)+'</h2><p class="mut" style="margin:6px 0 10px">'+esc(L.d)+'</p>';
 for(const id of L.cards){const q=Q[id];if(q.k==='idea'||q.k==='ex'||q.k==='ref')h+='<div class="bkc">'+cardHtml(q)+'</div>'}
 h+='<button class="btn" style="margin-top:12px" data-a="ovclose">Закрити</button>';overlay(h)}
function toast(t){let e=document.getElementById('toast');if(!e){e=document.createElement('div');e.id='toast';e.className='toast';e.setAttribute('role','status');document.body.appendChild(e)}e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),2200)}
// ---------- копіювання завдання для ШІ ----------
function exText(L){const e=L.ex;let mid=exMed||S.med;if(!e.tonal&&MB(mid).tonalOnly)mid='wc';const m=MB(mid);
 let t='Вправа з живопису: «'+e.h+'»\nУрок: '+L.t+' ('+SB(L.s).name+')\nМедіум: '+m.n+'\n\nМета:\n'+plainT(e.goal)+'\n\nКроки:\n'+e.steps.map((s,i)=>(i+1)+'. '+plainT(s)).join('\n');
 if(e.m&&e.m[mid])t+='\n\nПорада для медіуму: '+plainT(e.m[mid]);
 if(e.check)t+='\n\nПеревір себе:\n'+e.check.map(c=>'- '+plainT(c)).join('\n');
 t+='\n\nПрохання: я додаю фото своєї роботи, кольорове і чорно-біле. Оціни роботу за пунктами «Перевір себе»: що вдалося, що варто виправити і яку одну пораду ти даси на наступну спробу. На чорно-білому фото перевір, чи добре читаються світлі, середні й темні маси.';
 return t}
function copyText(t){const ok=()=>toast('Завдання скопійовано');const fb=()=>{const a=document.createElement('textarea');a.value=t;a.setAttribute('readonly','');a.style.position='fixed';a.style.opacity='0';document.body.appendChild(a);a.select();try{document.execCommand('copy');ok()}catch(e){toast('Не вдалося скопіювати')}a.remove()};
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(ok,fb);else fb()}
function aiBox(lid){return '<div class="aibox"><b>Перевір себе зі ШІ</b><p>Скопіюй завдання кнопкою '+I.copy+' і встав його в будь-який доступний ШІ-чат: ChatGPT, Claude чи Gemini. '+(lid==='daily'?'Додай фото етюду, і він підкаже, що вдалося і що покращити.':'Додай фото роботи, і він оцінить її за пунктами «Перевір себе».')+'</p><p><b>Порада:</b> завжди роби ще й чорно-біле фото роботи. Без кольору одразу видно, чи працюють тони. Додай його у свою спробу нижче і в чат із ШІ.</p><button class="lnk" data-a="excopy" data-v="'+lid+'">Скопіювати завдання</button></div>'}
// ---------- фото спроб (Supabase Storage, кошик attempts) ----------
const PHMAX=200,PHB='attempts',PH={};const phMax=lid=>lid==='daily'?2000:PHMAX;let phShare=null;
const phRoot=lid=>UID+'/'+lid;
const phCount=lid=>{const c=PH[lid];return c&&c.att?c.att.reduce((a,x)=>a+x.files.length,0):0};
function phBlock(lid){
 if(!SBX||!UID)return '<p class="note">Фото спроб зберігаються в акаунті, тож потрібен вхід.</p>';
 const c=PH[lid];if(!c){phLoad(lid);return '<p class="note">Завантажую фото…</p>'}
 if(c.ts&&now()-c.ts>45*6e4&&!c.loading&&!c.busy)phLoad(lid);
 if(c.err)return '<p class="note">Не вдалося завантажити фото. Онови сторінку.</p>';
 if(!c.att)return '<p class="note">Завантажую фото…</p>';
 const n=phCount(lid),left=phMax(lid)-n;
 let h='<p class="note" style="margin-top:0">'+(c.att.length?(lid==='daily'?'Етюдів з фото: '+c.att.length+' · фото: '+n:'Спроб: '+c.att.length+' · фото: '+n+' з '+PHMAX):'Сфотографуй роботу після кожної спроби, щоб бачити, як ростеш.')+'</p>';
 h+='<label class="chk"><input type="checkbox" data-a="phbwopt" data-v="'+lid+'"'+(S.phbw===0?'':' checked')+'><span>Одразу додавати чорно-білу копію кожного фото</span></label>';
 if(c.busy)h+='<p class="note phbusy">'+esc(c.busy)+'</p>';
 h+='<button class="btn" data-a="phadd" data-v="'+lid+'" data-n="'+(lid==='daily'?dayNum():'new')+'"'+(left<=0||c.busy?' disabled':'')+'>'+I.cam+(lid==='daily'?'Додати фото сьогоднішнього етюду':'Нова спроба: додати фото')+'</button>';
 if(left<=0)h+='<p class="note">Досягнуто ліміту '+phMax(lid)+' фото для цієї вправи. Видали зайві, щоб додати нові.</p>';
 h+=baBlock(lid,c);
 for(const a of c.att.slice().reverse()){const d=new Date(a.at||0);
  h+='<div class="att"><div class="atth"><b>'+esc(attLabel(lid,a))+'</b><small>'+(a.at&&lid!=='daily'?d.toLocaleDateString((window.__lang==='ru'?'ru-RU':'uk-UA'),{day:'numeric',month:'long'})+' · ':'')+a.files.length+' фото</small></div><div class="thumbs">'+
   a.files.map(f=>'<button class="thb'+(f.bw?' bw':'')+'" data-a="phview" data-v="'+lid+'" data-p="'+esc(f.path)+'" aria-label="Відкрити фото">'+(f.turl?'<img src="'+esc(f.turl)+'" alt="" loading="lazy">':'')+(f.bw?'<span>ЧБ</span>':'')+'</button>').join('')+
   (left>0&&!c.busy?'<button class="thb add" data-a="phadd" data-v="'+lid+'" data-n="'+a.n+'" aria-label="Додати фото: '+esc(attLabel(lid,a))+'">'+I.plus+'</button>':'')+'</div>'+
   attCk(lid,a)+(navigator.share?'<button class="lnk" data-a="phprep" data-v="'+lid+'" data-n="'+a.n+'">'+I.share+'Надіслати спробу в ШІ-чат</button>':'')+'</div>'}
 return h}
function phPaint(lid){const b=document.getElementById('phbox-'+lid);if(b)b.innerHTML=phBlock(lid);ckPaint(lid)}
async function phList(prefix){const {data,error}=await SBX.storage.from(PHB).list(prefix,{limit:1000,sortBy:{column:'name',order:'asc'}});if(error)throw error;return data||[]}
async function phLoad(lid){if(PH[lid]&&PH[lid].loading)return;PH[lid]=Object.assign(PH[lid]||{},{loading:true});
 try{const top=await phList(phRoot(lid));const att=[];
  for(const f of top){if(f.id!==null||!/^\d+$/.test(f.name))continue;const n=+f.name;const key=x=>x.name.replace(/-bw\.jpg$/,'.jpg')+(/-bw\.jpg$/.test(x.name)?'1':'0');const fs=(await phList(phRoot(lid)+'/'+n)).filter(x=>x.id!==null&&/\.jpg$/.test(x.name)).sort((a,b)=>key(a)<key(b)?-1:1);
   if(!fs.length)continue;att.push({n,at:Math.min(...fs.map(x=>Date.parse(x.created_at)||now())),files:fs.map(x=>({name:x.name,path:phRoot(lid)+'/'+n+'/'+x.name,tpath:phRoot(lid)+'/'+n+'/t/'+x.name,bw:/-bw\.jpg$/.test(x.name)}))})}
  att.sort((a,b)=>a.n-b.n);
  const tp=att.flatMap(a=>a.files.map(f=>f.tpath));
  if(tp.length){const {data}=await SBX.storage.from(PHB).createSignedUrls(tp,3600);const m={};(data||[]).forEach(x=>{if(x.signedUrl)m[x.path]=x.signedUrl});att.forEach(a=>a.files.forEach(f=>{f.turl=m[f.tpath]||null}))}
  PH[lid]={att,loading:false,busy:PH[lid].busy||null,ts:now()}}
 catch(e){PH[lid]={err:String(e.message||e),loading:false}}
 phPaint(lid)}
function phPick(lid,n){const c=PH[lid];if(!c||!c.att||c.busy)return;const inp=document.createElement('input');inp.type='file';inp.accept='image/*';inp.multiple=true;inp.style.display='none';document.body.appendChild(inp);
 inp.onchange=()=>{const files=[...inp.files];inp.remove();if(files.length)phUpload(lid,n,files)};inp.click()}
function loadImg(file){return new Promise((ok,bad)=>{const u=URL.createObjectURL(file),i=new Image();i.onload=()=>{ok(i);setTimeout(()=>URL.revokeObjectURL(u),1000)};i.onerror=()=>{URL.revokeObjectURL(u);bad(new Error('img'))};i.src=u})}
function toJpeg(img,max,grey){const r=Math.min(1,max/Math.max(img.naturalWidth||img.width,img.naturalHeight||img.height));const w=Math.round((img.naturalWidth||img.width)*r),h=Math.round((img.naturalHeight||img.height)*r);
 const cv=document.createElement('canvas');cv.width=w;cv.height=h;const x=cv.getContext('2d');x.drawImage(img,0,0,w,h);
 if(grey){const d=x.getImageData(0,0,w,h),p=d.data;for(let i=0;i<p.length;i+=4){const y=Math.round(.299*p[i]+.587*p[i+1]+.114*p[i+2]);p[i]=p[i+1]=p[i+2]=y}x.putImageData(d,0,0)}
 return new Promise((ok,bad)=>cv.toBlob(b=>b?ok(b):bad(new Error('blob')),'image/jpeg',max>600?.85:.75))}
async function phPut(lid,n,img,grey,nm){const name=nm+(grey?'-bw':'')+'.jpg';const base=phRoot(lid)+'/'+n+'/';
 const big=await toJpeg(img,1600,grey),sm=await toJpeg(img,360,grey);
 let r=await SBX.storage.from(PHB).upload(base+name,big,{contentType:'image/jpeg',upsert:false});if(r.error)throw r.error;
 r=await SBX.storage.from(PHB).upload(base+'t/'+name,sm,{contentType:'image/jpeg',upsert:false});if(r.error)throw r.error}
async function phUpload(lid,n,files){const c=PH[lid];if(n==='new'){n=(c.att.length?Math.max(...c.att.map(a=>a.n)):0)+1;const o=S.ck&&S.ck[lid];if(o){delete o[n];if(o.d){o[n]=o.d;delete o.d}save()}}else n=+n;
 let left=phMax(lid)-phCount(lid),done=0,skipped=0,fail=0;const bw=S.phbw!==0;const tot=files.length;
 for(const f of files){if(left<=0){skipped++;continue}
  c.busy='Завантажую фото '+(done+1)+' з '+tot+'…';phPaint(lid);
  try{const img=await loadImg(f),nm=now()+'-'+Math.random().toString(36).slice(2,8);await phPut(lid,n,img,false,nm);left--;if(bw&&left>0){await phPut(lid,n,img,true,nm);left--}}catch(e){fail++}
  done++}
 c.busy=null;delete PH[lid].loading;await phLoad(lid);
 toast(fail?'Не вдалося завантажити '+fail+' фото':skipped?'Додано не все: ліміт '+phMax(lid)+' фото':'Фото додано')}
function phFile(lid,path){const c=PH[lid];if(!c||!c.att)return null;for(const a of c.att)for(const f of a.files)if(f.path===path)return{a,f};return null}
async function phViewer(lid,path){const x=phFile(lid,path);if(!x)return;const {a,f}=x;
 const d=overlay('<div class="grab"></div><h2>'+esc(attLabel(lid,a))+(f.bw?' · ЧБ':'')+'</h2><div class="phbig"><p class="note">Завантажую…</p></div><div class="phact">'+
  (!f.bw&&!a.files.some(g=>g.name===f.name.replace(/\.jpg$/,'-bw.jpg'))?'<button class="btn g s" data-a="phbwmake" data-v="'+lid+'" data-p="'+esc(path)+'">Зробити чорно-білу копію</button>':'')+
  '<button class="btn g s" data-a="phedit" data-v="'+lid+'" data-p="'+esc(path)+'">Повернути або обрізати</button><a class="btn g s" id="phdl" href="#" download>Зберегти на пристрій</a><button class="btn g s" data-a="phdel" data-v="'+lid+'" data-p="'+esc(path)+'">Видалити фото</button><button class="btn" data-a="ovclose">Закрити</button></div>');
 const {data}=await SBX.storage.from(PHB).createSignedUrl(path,3600);const box=d.querySelector('.phbig');
 if(data&&data.signedUrl){box.innerHTML='<img src="'+esc(data.signedUrl)+'" alt="Фото спроби '+a.n+'">';const dl=await SBX.storage.from(PHB).createSignedUrl(path,3600,{download:'sproba-'+a.n+(f.bw?'-chb':'')+'.jpg'});const l=d.querySelector('#phdl');if(l&&dl.data)l.href=dl.data.signedUrl}
 else box.innerHTML='<p class="note">Не вдалося відкрити фото.</p>'}
async function phDelete(lid,path){if(!confirm('Видалити це фото назавжди?'))return;const x=phFile(lid,path);if(!x)return;
 const {error}=await SBX.storage.from(PHB).remove([path,x.f.tpath]);if(error){toast('Не вдалося видалити фото');return}
 closeOv();delete PH[lid].loading;await phLoad(lid);toast('Фото видалено')}
async function phMakeBw(lid,path,btn){const x=phFile(lid,path);if(!x||phCount(lid)>=phMax(lid)){toast('Досягнуто ліміту '+phMax(lid)+' фото');return}btn.disabled=true;btn.textContent='Роблю копію…';
 try{const {data,error}=await SBX.storage.from(PHB).download(path);if(error)throw error;const img=await loadImg(data);
  const name=x.f.name.replace(/\.jpg$/,'-bw.jpg'),base=phRoot(lid)+'/'+x.a.n+'/';
  const big=await toJpeg(img,1600,true),sm=await toJpeg(img,360,true);
  let r=await SBX.storage.from(PHB).upload(base+name,big,{contentType:'image/jpeg'});if(r.error)throw r.error;r=await SBX.storage.from(PHB).upload(base+'t/'+name,sm,{contentType:'image/jpeg'});if(r.error)throw r.error;
  closeOv();delete PH[lid].loading;await phLoad(lid);toast('Чорно-білу копію додано')}catch(e){btn.disabled=false;btn.textContent='Не вдалося. Спробувати ще раз'}}
async function phPrepShare(lid,n,btn){const c=PH[lid];const a=c&&c.att&&c.att.find(x=>x.n===n);if(!a)return;btn.disabled=true;btn.textContent='Готую фото…';
 try{const files=[];for(const f of a.files.slice(0,10)){const {data,error}=await SBX.storage.from(PHB).download(f.path);if(error)throw error;files.push(new File([data],'sproba-'+n+'-'+(files.length+1)+(f.bw?'-chb':'')+'.jpg',{type:'image/jpeg'}))}
  phShare={files,text:shareText(lid)};
  overlay('<div class="grab"></div><h2>'+esc(attLabel(lid,a))+': готово</h2><p style="margin:8px 0 6px">Буде надіслано '+files.length+' фото і текст завдання. У меню вибери ChatGPT, Claude чи Gemini.</p>'+(a.files.length>10?'<p class="note">Надсилаю перші 10 фото спроби.</p>':'')+'<p class="note">Якщо застосунок не підхопить текст, натисни «Скопіювати завдання» і встав його вручну.</p><div class="phact"><button class="btn" data-a="phshare">'+I.share+'Надіслати</button><button class="btn g s" data-a="excopy" data-v="'+lid+'">Скопіювати завдання</button><button class="btn g s" data-a="ovclose">Скасувати</button></div>')}
 catch(e){toast('Не вдалося підготувати фото')}
 btn.disabled=false;btn.innerHTML=I.share+'Надіслати спробу в ШІ-чат'}
function phDoShare(){if(!phShare)return;const d={files:phShare.files,text:phShare.text};
 const go=x=>navigator.share(x).then(()=>closeOv(),e=>{if(e&&e.name!=='AbortError')toast('Не вдалося поділитися')});
 if(navigator.canShare&&!navigator.canShare({files:d.files})){go({text:d.text});return}
 go(d)}

// ---------- повтор вправ на папері, галочки в спробі, етюд дня ----------
const EXGAP=[14,21,35];
const exDue=L=>{const p=S.px[L.id];return !!(p&&p.at)&&now()-p.at>=EXGAP[Math.min(p.n||1,3)-1]*864e5};
const exAgo=L=>{const p=S.px[L.id];return p&&p.at?Math.floor((now()-p.at)/864e5):0};
const ckTarget=lid=>{const c=PH[lid];return c&&c.att&&c.att.length?String(Math.max(...c.att.map(a=>a.n))):'d'};
const ckGet=lid=>((S.ck||{})[lid]||{})[ckTarget(lid)]||[];
const ckLabel=lid=>{const t=ckTarget(lid);return t==='d'?'(збережеться з наступною спробою)':'(для спроби '+t+')'};
function ckSet(lid,i,on){if(!S.ck)S.ck={};const o=S.ck[lid]=S.ck[lid]||{},t=ckTarget(lid);let a=(o[t]||[]).filter(x=>x!==i);if(on)a.push(i);a.sort((x,y)=>x-y);if(a.length)o[t]=a;else delete o[t];save();
 const b=document.getElementById('phbox-'+lid);if(b&&t!=='d')phPaint(lid)}
function ckPaint(lid){const l=document.getElementById('cklab-'+lid);if(l)l.textContent=ckLabel(lid);const on=ckGet(lid);document.querySelectorAll('input[data-ck="'+lid+'"]').forEach(x=>{x.checked=on.includes(+x.dataset.i)})}
const DAILY=[
 {h:'Чашка за три тони',g:'Маленький малюнок чашки з трьох плям: світлої, середньої й темної, без жодних контурів.',lid:'v2-1',ci:1,s:['Постав чашку біля вікна або лампи, щоб світло падало з одного боку.','Намалюй рамку приблизно 8×10 см.','Прищурся. Усе найсвітліше залиш чистим папером.','Середні місця (бік чашки, стіл) покрий одним середнім тоном.','Найтемніше (тінь усередині й під чашкою) зроби одним темним. Ліній не малюй.']},
 {h:'Вид з вікна в мініатюрі',g:'Крихітний пейзаж 6×9 см із чотирьох тональних смуг: небо, далекий, середній і близький план.',lid:'v2-1',ci:2,s:['Намалюй рамку 6×9 см.','Подивись у вікно й знайди чотири великі плями: небо, далеке, середнє, близьке.','Небо зроби найсвітлішим, далеке трохи темнішим, близьке найтемнішим.','Кожну пляму залий одним тоном, без деталей.']},
 {h:'Лише тінь',g:'Малюнок, де сам предмет лишився чистим папером, а видно тільки його тіні.',lid:'l2-1',ci:1,s:['Постав кружку чи яблуко під лампу, щоб світло йшло збоку.','Знайди власну тінь на предметі й падаючу тінь на столі.','Намалюй тільки ці тіні, предмет не чіпай.','Біля предмета падаюча тінь темніша й чіткіша, а далі світліша й м’якша.']},
 {h:'Один фрукт',g:'Яблуко чи апельсин з об’ємом: світло, тінь, рефлекс і падаюча тінь.',lid:'l1-1',ci:2,s:['Постав фрукт так, щоб світло падало збоку.','Намалюй коло й залий його світлим тоном.','Половину, що далі від світла, зроби темнішою: це тінь.','Біля нижнього краю тіні лиши смужку трохи світлішу: це рефлекс від столу.','Під фруктом поклади темну падаючу тінь.']},
 {h:'Три сірі',g:'Три квадрати сірого кольору: теплий, холодний і нейтральний, з підписами, з чого кожен змішано.',lid:'c2-1',ci:1,s:['Намалюй три квадрати 3×3 см.','Теплий сірий: помаранчевий, трохи синього, вода або білила.','Холодний сірий: синій, трохи помаранчевого, вода або білила.','Нейтральний: обох порівну. Олівцями штрихуй два кольори один поверх одного.','Підпиши під кожним квадратом, з чого він.']},
 {h:'Небо просто зараз',g:'Смужка неба 4×10 см з переходом кольору від верху до обрію.',lid:'f2-2',ci:1,s:['Подивись у вікно й порівняй небо вгорі й біля обрію: біля обрію воно зазвичай світліше.','Змішай три кольори: верх, середина, обрій.','Поклади їх трьома горизонтальними смугами й злегка злий межі.','Підпиши час доби.']},
 {h:'Краї на складці',g:'Ескіз складки тканини з одним жорстким і двома м’якими краями.',lid:'e1-1',ci:2,s:['Зімни рушник чи шматок тканини й постав під бокове світло.','Знайди місце, де світло різко межує з тінню: це жорсткий край.','Знайди два місця з плавним переходом: це м’які краї.','Намалюй тільки ці три місця, решту залиш.','Жорсткий край зроби чіткою межею плям, м’які розмий водою, пальцем або легшим натиском.']},
 {h:'Три кадри',g:'Три мініатюри 4×6 см одного мотиву з різним кадруванням і позначкою, яка найкраща.',lid:'k3-1',ci:1,s:['Обери мотив: кут кімнати, вікно, полицю.','Намалюй три рамки 4×6 см.','У першій поклади головне дрібно, у другій великим планом збоку, третю зроби вертикальною.','У кожній лише 2–3 тони.','Обведи найкращу й допиши, чому вона сильніша.']},
 {h:'Копія за 10 хвилин',g:'Тональна мініатюра картини майстра: тільки великі маси в трьох тонах.',lid:'s1-2',ref:1,s:['Подивись на картину нижче й торкнись її, щоб побачити схему мас.','Намалюй рамку тих самих пропорцій.','Перенеси три тони: світле, середнє, темне, як у схемі.','Жодних облич, листків і дрібниць.','Примружся й порівняй з картиною.']},
 {h:'Силует',g:'Предмет однією темною плямою, який можна впізнати без жодних деталей.',lid:'v2-1',ci:1,s:['Постав предмет перед вікном: чайник, рослину, ножиці.','Дивись лише на обрис, не на деталі.','Залий форму одним темним кольором.','Якщо не впізнається, поверни предмет іншим боком і спробуй ще раз.']},
 {h:'Тепле й холодне',g:'Світлий предмет, у якого освітлена частина тепла, а тінь холодна.',lid:'l2-2',ci:1,s:['Постав світлий предмет під теплу лампу.','Для світла змішай колір з жовтим або помаранчевим.','Для тіні додай синій чи фіолетовий, але тримай той самий тон, що в натурі.','Поклади поруч і перевір: тінь не має бути просто чорною чи сірою.']},
 {h:'Ключ дня',g:'Маленький пейзаж з пам’яті, де всі тони в межах одного ключа.',lid:'v3-1',ci:1,s:['Обери ключ: світлий (кроки 5–9), середній (3–7) або темний (1–5).','Подивись на шкалу в прикладі, щоб не вийти за межі.','Намалюй простий пейзаж: небо, земля, дерево.','Перевір, що жодного тону поза ключем немає.']},
 {h:'Мазок за формою',g:'Куля чи яйце, де мазки йдуть дугами по формі, як лінії на глобусі.',lid:'m2-1',ci:1,s:['Постав яйце чи м’ячик під бокове світло.','Намалюй обрис.','Клади мазки дугами по формі, як меридіани на глобусі.','На світлі мазки світліші й коротші, у тіні темніші.','У прикладі видно різницю: мазки впоперек форми роблять її плоскою, мазки за формою дають об’єм.']},
 {h:'Одна гармонія',g:'Абстрактна мініатюра з двох сусідніх кольорів і однієї маленької плями протилежного.',lid:'c3-1',ci:2,s:['На колірному колі обери два сусідні кольори, наприклад синій і бірюзовий.','Акцентом візьми колір навпроти них на колі.','Заповни майже всю рамку плямами двох сусідніх кольорів.','Одну маленьку пляму акценту постав не в центрі.']},
 {h:'Відносність тону',g:'Три однакові сірі квадратики на світлому, середньому й темному тлі.',lid:'v2-2',ci:1,s:['Зроби три квадрати тла: світлий, середній, темний.','Змішай один сірий і поклади маленький квадратик у центр кожного тла.','Подивись, як той самий сірий здається різним.','Підпиши, де він виглядає найсвітлішим.']},
 {h:'Кут столу',g:'Книжка чи коробка в перспективі, з лінією горизонту й точкою сходу.',lid:'f1-2',ci:2,s:['Сядь так, щоб бачити кут книжки чи коробки.','Проведи горизонт на рівні очей.','Знайди, куди сходяться краї предмета, що йдуть углиб: ця точка лежить на горизонті.','Намалюй коробку, ведучи ці краї до точки сходу.','Бік у тіні затони темніше.']},
 {h:'Повітря',g:'Три смуги пагорбів, які віддаляються: кожна далі світліша й холодніша.',lid:'f2-2',ci:1,s:['Проведи три хвилясті лінії пагорбів одна над одною.','Нижня, найближча смуга найтемніша й найтепліша.','Середня світліша й трохи синіша.','Найдальша найсвітліша, майже як небо, з м’якими краями.']},
 {h:'Три фактури',g:'Три квадрати, що передають гладке, шорстке й пухнасте.',lid:'m1-2',ci:1,s:['Намалюй три квадрати 4×4 см.','Гладке: рівна заливка без слідів пензля чи штриха.','Шорстке: сухий пензель, губка або штрих боком олівця.','Пухнасте: короткі м’які мазки з розмитими краями.','Підпиши, чим зроблено кожне.']},
 {h:'Жест людини',g:'П’ять швидких фігур людей, по 2 хвилини на кожну.',lid:'f3-2',ci:1,s:['Відкрий фото людей або дивись у вікно.','Постав таймер на 2 хвилини.','Спершу одна лінія руху від голови до ніг, потім овал голови й прості форми тіла.','Без облич і пальців.','П’ять фігур підряд.']},
 {h:'Найтемніше й найсвітліше',g:'Маленький етюд, де найсильніший контраст стоїть у центрі уваги.',lid:'v3-2',ci:1,s:['Примружся й знайди в кімнаті найсвітлішу точку (вікно, лампу, блік) і найтемнішу.','Намалюй їх поруч, як вони є.','Усе інше зроби середніми тонами, без різких контрастів.','Перевір, що погляд іде саме туди.']},
 {h:'Колір у тіні',g:'Біла річ у тіні, намальована тим кольором, яким вона виглядає насправді.',lid:'c3-2',ci:1,s:['Постав білу чашку чи аркуш у тінь біля вікна.','Порівняй тінь з чистим білим папером: вона синювата, сірувата чи тепла?','Змішай саме цей колір і поклади пляму.','Поруч намалюй освітлену частину. Не бери чистий сірий.']},
 {h:'Ритм',g:'Ряд схожих предметів, де кожен трохи інший.',lid:'k3-2',ci:1,s:['Постав 4–5 банок, книжок або чашок у ряд.','Намалюй їх простими формами.','У кожного зміни щось одне: висоту, відстань, тон чи нахил.','Уникай однакових проміжків.']},
 {h:'П’ять мазків',g:'Простий мотив, зображений рівно п’ятьма мазками.',lid:'k1-2',ci:1,s:['Обери простий мотив: дерево, чашку, гору.','Перед кожним мазком подумай, що саме він покаже.','Мазки 1–2: великі маси. Мазки 3–4: тінь і форма. Мазок 5: акцент.','Нічого не підправляй, рахуй мазки.']},
 {h:'Блиск',g:'Ложка чи склянка з чітким бліком і темним краєм поруч.',lid:'l3-2',ci:1,s:['Постав ложку чи склянку під лампу.','Знайди найсвітліший блік.','Знайди поруч найтемнішу смугу: метал і скло відбивають темне довкола.','Намалюй ці дві плями чітко, решту середнім тоном.','Блік залиш папером або постав білилами наприкінці.']},
 {h:'Монохром',g:'Предмет у трьох тонах одного кольору.',lid:'v1-1',ci:1,s:['Обери один темний колір: синій, сепію чи інший.','Зроби з нього три тони: світлий (багато води чи білил), середній і темний.','Намалюй будь-який предмет лише цими тонами.','Звір зі шкалою в прикладі: тони мають чітко відрізнятися.']},
 {h:'Врятувати помилку',g:'Малюнок, у який вбудована навмисна «помилка» так, що вона стала його частиною.',lid:'k2-2',ci:1,s:['Постав на чистий аркуш будь-яку пляму чи лінію, не думаючи.','Подивись, на що вона схожа: тінь, камінь, птаха, дерево?','Домалюй навколо простий мотив, щоб пляма стала його частиною.','Або врівноваж її іншою плямою з протилежного боку, як у прикладі.']},
 {h:'Бокове світло',g:'Предмет із чіткою межею між світлом і тінню.',lid:'f3-1',ci:1,s:['Постав коробку чи кухоль і ввімкни лампу збоку.','Знайди межу, де світло переходить у тінь.','Проведи її чітко.','Світлий бік залий світлим тоном, тіньовий темним. Межа тут головна.']},
 {h:'Колір з пам’яті',g:'Три мазки кольорів, які ти пам’ятаєш з учорашнього дня, з підписами.',lid:'c1-1',ci:1,s:['Згадай учорашнє небо, вулицю чи чийсь одяг.','Визнач три речі: світлий колір чи темний, який відтінок, яскравий чи приглушений.','Змішай колір і поклади мазок.','Додай ще два кольори з того самого спогаду й підпиши, що це.']},
 {h:'Нотан з фото',g:'Двотоновий ескіз з будь-якого фото: лише папір і одна темна пляма.',lid:'v2-1',ref:1,s:['Подивись на приклад нижче: торкнись картини, щоб побачити її схему мас.','Відкрий будь-яке фото в телефоні.','Примружся й вирішуй: що буде папером, а що темним.','Намалюй рамку й залий усе темне однією плямою.']},
 {h:'Вільний етюд',g:'Швидкий етюд того, що зараз перед тобою, рівно за 10 хвилин.',lid:'s2-1',ci:1,s:['Постав таймер на 10 хвилин.','1 хвилина: рамка й великі маси.','5 хвилин: три тони.','3 хвилини: колір або головні краї.','1 хвилина: один акцент. Зупинись, коли задзвонить таймер.']}];

function dailyFig(D){const L=LS[D.lid];if(!L)return '';
 if(D.ref&&L.ref)return '<div class="dfig"><p class="dcap">Приклад: картина й її схема мас</p><div class="ref">'+picHtml(L.id,L.ref)+'</div></div>';
 const c=(L.learn||[])[D.ci];if(!c||!c.svg)return '';return '<div class="dfig"><p class="dcap">Приклад з уроку «'+esc(L.t)+'»: '+esc(c.h||'')+'</p>'+fig(c.svg)+'</div>'}
const today=()=>fmt(new Date());
const dayNum=()=>+today().replace(/-/g,'');
const dailyIdx=()=>{const qd=new URLSearchParams(location.search).get('d');if(qd)return +qd;const d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)%DAILY.length};
const dailyDone=()=>!!(S.dd&&S.dd[today()]);
const dailyStreak=()=>{const set=S.dd||{},d=new Date();if(!set[fmt(d)])d.setDate(d.getDate()-1);let n=0;while(set[fmt(d)]){n++;d.setDate(d.getDate()-1)}return n};
function dailyText(){const d=DAILY[dailyIdx()];return 'Етюд дня (10 хвилин): «'+d.h+'»\n\nЩо має вийти: '+d.g+'\n\nКроки:\n'+d.s.map((x,i)=>(i+1)+'. '+x).join('\n')+'\n\nПрохання: я додаю фото етюду, кольорове і чорно-біле. Оціни, що вдалося, і дай одну пораду на завтра. На чорно-білому фото перевір, чи читаються світлі, середні й темні маси.'}
const shareText=lid=>lid==='daily'?dailyText():exText(LS[lid]);
function dailyCard(){const h=DAILY[dailyIdx()].h,dn=dailyDone(),st=dailyStreak();
 return '<button class="daily'+(dn?' dn':'')+'" data-a="tab" data-v="daily"><span class="lbl">Етюд дня · 10 хв'+(st?' · '+st+' '+plural(st,'день','дні','днів')+' поспіль':'')+'</span><b>'+esc(h)+'</b><small>'+(dn?'Сьогодні зроблено. Можна додати фото.':'Коротке завдання, щоб малювати щодня')+'</small></button>'}
function dailyView(){const D=DAILY[dailyIdx()],h=D.h,L=LS[D.lid],dn=dailyDone(),st=dailyStreak();
 let h2='<button class="back" data-a="tab" data-v="home">'+I.back+'Головна</button><div style="margin-top:14px"><span class="tag">Етюд дня · 10 хв</span></div><h2 style="margin-bottom:10px">'+esc(h)+'</h2><button class="cpy" data-a="excopy" data-v="daily">'+I.copy+'<span>Скопіювати завдання</span></button><div class="dgoal"><b>Що має вийти</b><p>'+esc(D.g)+'</p></div>';
 h2+=dailyFig(D);
 h2+='<p style="font-weight:900;margin:14px 0 0">Кроки</p><ol class="steps tx">'+D.s.map(x=>'<li>'+inl(x)+'</li>').join('')+'</ol>';
 if(L)h2+='<button class="btn g s" data-a="dtheory" data-v="'+L.id+'">Теорія до завдання: «'+esc(L.t)+'»</button>';
 h2+='<p class="note">Медіум будь-який. Завтра буде нове завдання.'+(st?' Етюдів поспіль: '+st+'.':'')+'</p>';
 h2+='<button class="btn" data-a="ddone"'+(dn?' disabled':'')+'>'+(dn?'Сьогодні зроблено':'Зроблено')+'</button>';
 h2+=aiBox('daily');
 h2+='<h3 class="phh">'+I.cam+'Фото етюдів</h3><div class="phbox" id="phbox-daily">'+phBlock('daily')+'</div>';
 return h2+tabs()}
function dailyDoneNow(){if(!S.dd)S.dd={};const d=today();if(S.dd[d])return;S.dd[d]=1;const ks=Object.keys(S.dd).sort();while(ks.length>400)delete S.dd[ks.shift()];
 if(!S.days.includes(d)){S.days.push(d);if(S.days.length>400)S.days.shift()}
 S.log.unshift({ts:now(),k:'daily',s:null,lid:null,t:'Етюд дня: '+DAILY[dailyIdx()].h,n:0,ok:0,xp:0});if(S.log.length>200)S.log.length=200;
 save();render();toast('Етюд дня зараховано')}
const attLabel=(lid,a)=>lid==='daily'?new Date(+String(a.n).slice(0,4),+String(a.n).slice(4,6)-1,+String(a.n).slice(6,8)).toLocaleDateString((window.__lang==='ru'?'ru-RU':'uk-UA'),{day:'numeric',month:'long'}):'Спроба '+a.n;
const PHBA={};
function baBlock(lid,c){if(!c.att||c.att.length<2)return '';const bw=!!PHBA[lid],a0=c.att[0],a1=c.att[c.att.length-1];
 const pf=a=>a.files.find(f=>f.bw===bw)||a.files[0];
 const fig=(a,lab)=>{const f=pf(a);return '<figure><button class="thb" data-a="phview" data-v="'+lid+'" data-p="'+esc(f.path)+'" aria-label="Відкрити фото">'+(f.turl?'<img src="'+esc(f.turl)+'" alt="">':'')+'</button><figcaption><b>'+lab+'</b> '+esc(attLabel(lid,a))+'</figcaption></figure>'};
 return '<div class="ba"><div class="bah"><b>До і після</b><button class="lnk" data-a="phba" data-v="'+lid+'">'+(bw?'Показати кольорові':'Показати чорно-білі')+'</button></div><div class="bag">'+fig(a0,'До:')+fig(a1,'Після:')+'</div></div>'}
function attCk(lid,a){if(lid==='daily')return '';const L=LS[lid],ch=L&&L.ex&&L.ex.check;if(!ch)return '';const ck=((S.ck||{})[lid]||{})[a.n];if(!ck||!ck.length)return '';
 return '<p class="note atck">Перевір себе: '+ck.length+' з '+ch.length+'</p><ul class="atckl">'+ck.filter(i=>ch[i]).map(i=>'<li>'+inl(ch[i])+'</li>').join('')+'</ul>'}

// ---------- редактор фото: поворот і обрізка (ЧБ-двійник змінюється так само) ----------
let ED=null,edDragAt=0;
function edCanvas(img,r,c){const W0=img.naturalWidth||img.width,H0=img.naturalHeight||img.height,RW=r%2?H0:W0,RH=r%2?W0:H0;
 const rot=document.createElement('canvas');rot.width=RW;rot.height=RH;const x=rot.getContext('2d');x.translate(RW/2,RH/2);x.rotate(r*Math.PI/2);x.drawImage(img,-W0/2,-H0/2,W0,H0);
 if(!c||(c.x<=0&&c.y<=0&&c.w>=1&&c.h>=1))return rot;
 const sx=Math.round(c.x*RW),sy=Math.round(c.y*RH),sw=Math.max(1,Math.round(c.w*RW)),sh=Math.max(1,Math.round(c.h*RH));
 const out=document.createElement('canvas');out.width=sw;out.height=sh;out.getContext('2d').drawImage(rot,sx,sy,sw,sh,0,0,sw,sh);return out}
async function phEditor(lid,path){const x=phFile(lid,path);if(!x)return;
 const d=overlay('<div class="grab"></div><h2>Повернути або обрізати</h2><p class="mut" style="margin:6px 0 4px">Потягни рамку або її жовті кути. Чорно-білий двійник зміниться так само.</p><div class="edwrap"><div class="edw" id="edw"><p class="note">Завантажую…</p></div></div>'+
  '<div class="edtools"><button class="btn g s" data-a="edrot" data-v="l">↺ Ліворуч</button><button class="btn g s" data-a="edrot" data-v="r">↻ Праворуч</button><button class="btn g s" data-a="edreset">Без обрізки</button></div>'+
  '<div class="phact"><button class="btn" data-a="edsave" disabled>Зберегти</button><button class="btn g s" data-a="ovclose">Скасувати</button></div>');
 try{const {data,error}=await SBX.storage.from(PHB).download(path);if(error)throw error;const img=await loadImg(data);
  const k=Math.min(1,1000/Math.max(img.naturalWidth,img.naturalHeight));const sm=document.createElement('canvas');sm.width=Math.round(img.naturalWidth*k);sm.height=Math.round(img.naturalHeight*k);sm.getContext('2d').drawImage(img,0,0,sm.width,sm.height);
  ED={lid,path,src:sm,r:0,c:{x:0,y:0,w:1,h:1}};
  const w=d.querySelector('#edw');w.innerHTML='<canvas id="edc"></canvas><div class="edbox" id="edbox" data-h="m" role="group" aria-label="Рамка обрізки"><i data-h="nw" role="button" aria-label="Лівий верхній кут"></i><i data-h="ne" role="button" aria-label="Правий верхній кут"></i><i data-h="sw" role="button" aria-label="Лівий нижній кут"></i><i data-h="se" role="button" aria-label="Правий нижній кут"></i></div>';
  d.querySelector('[data-a="edsave"]').disabled=false;edDraw();edBind(w)}
 catch(e){const w=d.querySelector('#edw');if(w)w.innerHTML='<p class="note">Не вдалося відкрити фото для редагування.</p>'}}
function edDraw(){if(!ED)return;const cv=document.getElementById('edc'),box=document.getElementById('edbox'),w=document.getElementById('edw');if(!cv)return;
 const rot=edCanvas(ED.src,ED.r,null);const maxW=Math.min(w.parentNode.clientWidth||320,640),maxH=Math.max(220,window.innerHeight*.5);
 const k=Math.min(maxW/rot.width,maxH/rot.height);cv.width=Math.round(rot.width*k);cv.height=Math.round(rot.height*k);cv.getContext('2d').drawImage(rot,0,0,cv.width,cv.height);
 ED.W=cv.width;ED.H=cv.height;const c=ED.c;box.style.left=c.x*ED.W+'px';box.style.top=c.y*ED.H+'px';box.style.width=c.w*ED.W+'px';box.style.height=c.h*ED.H+'px'}
function edBox(){if(!ED)return;const box=document.getElementById('edbox'),c=ED.c;if(!box)return;box.style.left=c.x*ED.W+'px';box.style.top=c.y*ED.H+'px';box.style.width=c.w*ED.W+'px';box.style.height=c.h*ED.H+'px'}
function edBind(w){let drag=null;const MIN=.08,cl=(v,a,b)=>Math.max(a,Math.min(b,v));
 w.addEventListener('pointerdown',e=>{const h=e.target.closest('[data-h]');if(!h||!ED)return;e.preventDefault();drag={h:h.dataset.h,x:e.clientX,y:e.clientY,c:Object.assign({},ED.c)};try{w.setPointerCapture(e.pointerId)}catch(_){}});
 w.addEventListener('pointermove',e=>{if(!drag||!ED)return;e.preventDefault();const dx=(e.clientX-drag.x)/ED.W,dy=(e.clientY-drag.y)/ED.H,o=drag.c;let {x,y,w:cw,h:ch}=o;
  if(drag.h==='m'){x=cl(o.x+dx,0,1-o.w);y=cl(o.y+dy,0,1-o.h)}
  else{let L=o.x,T=o.y,R=o.x+o.w,B=o.y+o.h;if(drag.h.includes('w'))L=cl(L+dx,0,R-MIN);if(drag.h.includes('e'))R=cl(R+dx,L+MIN,1);if(drag.h.includes('n'))T=cl(T+dy,0,B-MIN);if(drag.h.includes('s'))B=cl(B+dy,T+MIN,1);x=L;y=T;cw=R-L;ch=B-T}
  ED.c={x,y,w:cw,h:ch};edBox()});
 const end=()=>{if(drag)edDragAt=Date.now();drag=null};w.addEventListener('pointerup',end);w.addEventListener('pointercancel',end)}
function edRot(dir){if(!ED)return;const c=ED.c;if(dir==='r'){ED.r=(ED.r+1)%4;ED.c={x:1-c.y-c.h,y:c.x,w:c.h,h:c.w}}else{ED.r=(ED.r+3)%4;ED.c={x:c.y,y:1-c.x-c.w,w:c.h,h:c.w}}edDraw()}
async function edSave(btn){if(!ED)return;const {lid,path,r,c}=ED,x=phFile(lid,path);if(!x)return;
 if(r===0&&c.x<=0&&c.y<=0&&c.w>=1&&c.h>=1){closeOv();return}
 btn.disabled=true;btn.textContent='Зберігаю…';
 try{const a=x.a,base0=x.f.name.replace(/(-bw)?\.jpg$/,''),colN=base0+'.jpg',bwN=base0+'-bw.jpg';
  const col=a.files.find(f=>f.name===colN),bw=a.files.find(f=>f.name===bwN);
  const src=col||bw;const {data,error}=await SBX.storage.from(PHB).download(src.path);if(error)throw error;const img=await loadImg(data);
  const ed=edCanvas(img,r,c),nb=base0.split('-')[0]+'-'+Math.random().toString(36).slice(2,8),dir=phRoot(lid)+'/'+a.n+'/';
  const put=async(name,grey)=>{const big=await toJpeg(ed,1600,grey),sm=await toJpeg(ed,360,grey);let q=await SBX.storage.from(PHB).upload(dir+name,big,{contentType:'image/jpeg'});if(q.error)throw q.error;q=await SBX.storage.from(PHB).upload(dir+'t/'+name,sm,{contentType:'image/jpeg'});if(q.error)throw q.error};
  if(col)await put(nb+'.jpg',false);
  if(bw||!col)await put(nb+'-bw.jpg',true);
  const old=[];[col,bw].forEach(f=>{if(f)old.push(f.path,f.tpath)});
  const rm=await SBX.storage.from(PHB).remove(old);if(rm.error)toast('Нове фото збережено, але старе не вдалося прибрати');
  ED=null;closeOv();delete PH[lid].loading;await phLoad(lid);toast(col&&bw?'Фото і його чорно-білий двійник змінено':'Фото змінено')}
 catch(e){btn.disabled=false;btn.textContent='Не вдалося. Спробувати ще раз'}}

// ---------- події ----------
document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');
 const hs=e.target.closest('.hs');if(hs&&view==='sess'&&sess&&!sess.fb&&e.target.closest('[data-spot]')){sess.u=hs.getAttribute('data-k');render();return}
 const pl=e.target.closest('[data-place]');if(pl&&view==='sess'&&sess&&!sess.fb){const s=pl.querySelector('svg'),r=s.getBoundingClientRect(),vb=s.viewBox.baseVal;sess.u=[Math.round((e.clientX-r.left)/r.width*vb.width),Math.round((e.clientY-r.top)/r.height*vb.height)];render();return}
 if(!t)return;const a=t.dataset.a,v=t.dataset.v;
 if(a==='bgclose'){if(e.target===t){sheet=null;render()}return}
 if(a==='tab'){view=v;sess=null;sheet=null;render();window.scrollTo(0,0)}
 else if(a==='subj'){subj=v;view='subj';render();window.scrollTo(0,0)}
 else if(a==='les'){const L=LS[v];if(lstarted(L)&&!lpassed(L)&&S.lt[L.id])startLesson(v,'practice');else startLesson(v,'full')}
 else if(a==='sheet'){sheet={k:'les',id:v};render()}
 else if(a==='close'){sheet=null;render()}
 else if(a==='medsheet'){sheet={k:'med'};render()}
 else if(a==='setmed'){S.med=v;sheet=null;save();render()}
 else if(a==='go'){sheet=null;startLesson(v,t.dataset.m)}
 else if(a==='skip'){const L=LS[v];if(S.sk[v])delete S.sk[v];else S.sk[v]=1;save();render()}
 else if(a==='mode'){sheet=null;startMode(v,subj)}
 else if(a==='exnext'){const L=exPick();if(L)startLesson(L.id,'ex')}
 else if(a==='quit')quit();
 else if(a==='check')check();
 else if(a==='next')next();
 else if(a==='flip')flipPic(t);
 else if(a==='logout'){if(SBX)SBX.auth.signOut().then(()=>location.reload())}
 else if(a==='opt'){const q=Q[sess.list[sess.i].id],i=+v;if(q.t==='mc')sess.u=i;else{const k=sess.u.indexOf(i);if(k>=0)sess.u.splice(k,1);else sess.u.push(i)}render()}
 else if(a==='val'){sess.u=+v;render()}
 else if(a==='ord'){const i=+v,k=sess.u.indexOf(i);if(k>=0)sess.u.splice(k);else sess.u.push(i);render()}
 else if(a==='bkt'){sess.u[+v]=+t.dataset.g;render()}
 else if(a==='exmed'){exMed=v;S.med=v;save();const y=window.scrollY;render();window.scrollTo(0,y)}
 else if(a==='exdone')exDone(+v);
 else if(a==='bk'){bk=v;render();window.scrollTo(0,0)}
 else if(a==='bks'){bkS=v;render()}
 else if(a==='bkopen'){if(bkOpen.has(v))bkOpen.delete(v);else bkOpen.add(v);const y=window.scrollY;render();window.scrollTo(0,y)}
 else if(a==='exopen'){startLesson(v,'ex')}
 else if(a==='note')openNote(v);
 else if(a==='dtheory')openTheory(v);
 else if(a==='ovclose'){if(Date.now()-edDragAt<400&&t.classList.contains('sheetbg'))return;if(e.target===t||!t.classList.contains('sheetbg')){ED=null;closeOv()}}
 else if(a==='excopy')copyText(shareText(v));
 else if(a==='ddone')dailyDoneNow();
 else if(a==='phedit')phEditor(v,t.dataset.p);
 else if(a==='edrot')edRot(v);
 else if(a==='edreset'){if(ED){ED.c={x:0,y:0,w:1,h:1};edBox()}}
 else if(a==='edsave')edSave(t);
 else if(a==='phba'){PHBA[v]=!PHBA[v];phPaint(v)}
 else if(a==='phadd')phPick(v,t.dataset.n);
 else if(a==='phview')phViewer(v,t.dataset.p);
 else if(a==='phdel')phDelete(v,t.dataset.p);
 else if(a==='phbwmake')phMakeBw(v,t.dataset.p,t);
 else if(a==='phprep')phPrepShare(v,+t.dataset.n,t);
 else if(a==='phshare')phDoShare();
 else if(a==='phbwopt'){S.phbw=S.phbw===0?1:0;save();phPaint(v)}
});
document.addEventListener('change',e=>{const t=e.target;if(t&&t.dataset&&t.dataset.ck)ckSet(t.dataset.ck,+t.dataset.i,t.checked)});
document.addEventListener('keydown',e=>{const p=e.target.closest&&e.target.closest('.pic');if(p&&(e.key==='Enter'||e.key===' ')){e.preventDefault();flipPic(p)}});
document.addEventListener('input',e=>{const t=e.target;if(t.dataset&&t.dataset.note){noteInput(t.dataset.note,t.value);return}if(t.dataset.a!=='pk'||!sess||sess.fb)return;sess.u[+t.dataset.v]=+t.value;const u=sess.u;
 document.getElementById('mine').style.background=G.hsl(u[0],u[1],u[2]);
 const s1=document.getElementById('pk1'),s2=document.getElementById('pk2');if(s1)s1.style.background='linear-gradient(90deg,'+G.hsl(u[0],0,u[2])+','+G.hsl(u[0],100,u[2])+')';if(s2)s2.style.background='linear-gradient(90deg,#000,'+G.hsl(u[0],u[1],50)+',#fff)'});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.querySelector('.ov')){closeOv();return}if(e.key==='Escape'&&sheet){sheet=null;render()}
 if(view==='sess'&&sess&&(e.key==='Enter')&&!e.target.matches('input,button,textarea')&&!document.querySelector('.ov')){const it=sess.list[sess.i];if(it.k==='ex')return;const q=Q[it.id];if(q.learn&&!q.t)next();else if(sess.fb)next();else check()}});

if(stickPasses())local();
// після оновлення сторінки повертаємо відкриту вкладку
const hot=window.claude&&window.claude.hot;
if(hot&&hot.snapshot)hot.snapshot(()=>({view:view==='sess'||view==='done'?'home':view,subj}));
const boot=d=>{if(d&&d.view&&['home','map','book','stats','log','subj','daily'].includes(d.view))view=d.view;if(d&&d.subj&&SB(d.subj))subj=d.subj;render();connect()};
if(hot&&hot.ready)hot.ready(boot);else boot(hot&&hot.data||{});
window.__pt={S:()=>S,Q,LS,LBY,ALL,PLAN,grade,valA,ordAnswer,startLesson,startMode,check,next,get sess(){return sess},set u(x){sess.u=x},render,exDone,lpassed,lopen};
}
