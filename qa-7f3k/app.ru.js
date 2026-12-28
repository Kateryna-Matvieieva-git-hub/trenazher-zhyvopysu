{
// ---------- дані ----------
// Дисципліна = SUBJ + файл c-<id>.js з window.LESSONS[id] (масив уроків рівнів 1–3).
// Нові задачі дописуй у кінець px уроку, щоб не збити прогрес уже розв’язаних.
const SUBJ=[
 {id:'val',name:'Тон',c:'#4a5262',ic:'val',d:'Видеть светлое и тёмное отдельно от цвета'},
 {id:'col',name:'Цвет и смешивание',c:'#cf3b26',ic:'col',d:'Цветовой тон, насыщенность, пигменты, гармонии'},
 {id:'lig',name:'Свет и тень',c:'#b9780f',ic:'lig',d:'Как свет ложится на форму, тени, рефлексы'},
 {id:'frm',name:'Форма и перспектива',c:'#8e4423',ic:'frm',d:'Простые формы, точки схода, воздушная перспектива'},
 {id:'edg',name:'Края и фокус',c:'#0f7f7a',ic:'edg',d:'Жёсткие, мягкие и потерянные края'},
 {id:'cmp',name:'Композиция',c:'#2b3fa0',ic:'cmp',d:'Массы, движение взгляда, баланс, эскизы'},
 {id:'mrk',name:'Материалы и мазок',c:'#9c2862',ic:'mrk',d:'Прозрачное и кроющее, слои, фактура, исправления'},
 {id:'mst',name:'Этюды и копии мастеров',c:'#2f7a4f',ic:'mst',d:'Анализ картин, этюд с натуры, своя работа'}
];
const LVN={1:'Основы',2:'Практика',3:'Мастерство'};
const KEY='paint-trainer:v1'+(window.__uid?':'+window.__uid:''),STEPS=[1,3,7,16,35],LPASS=75,N=10;
const MED=window.MEDIA,MB=id=>MED.find(m=>m.id===id)||MED[0];
const LES=window.LESSONS||{};
const Q={},ALL=[],LS={},LBY={},QL={};
const TN={mc:'выбор',ms:'несколько ответов',val:'тон',ord:'порядок',spot:'найди на схеме',bkt:'сортировка',pick:'подбери цвет',place:'поставь на схеме'};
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
function syncText(){return{ok:'Прогресс сохраняется в твоём аккаунте и доступен на всех устройствах.',local:'Прогресс сохраняется только в этом браузере.',slow:'Пока не удаётся соединиться с хранилищем, поэтому прогресс сохранён на этом устройстве.',err:'Хранилище сейчас недоступно, поэтому прогресс сохранён на этом устройстве.'}[sync]}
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
 if(mode==='mix'){pool=ALL.filter(qopen);title='Смешанная тренировка'}
 else if(mode==='due'){pool=dueList();title='Повторение'}
 else if(mode==='hard'){const hs=new Set(hardLessons().map(L=>L.id));pool=ALL.filter(q=>hs.has(q.lid));title='Трудные темы'}
 else{pool=ALL.filter(q=>q.s===s&&qopen(q));title='Тренировка: '+SB(s).name}
 list=pick(pool,mode==='due'?12:N).map(q=>item(q.id));
 if(!list.length){sheet={k:'msg',t:mode==='due'?'Сегодня повторять нечего':mode==='hard'?'Трудных тем пока нет':'Пока нет задач',d:mode==='due'?'Задачи возвращаются сюда по расписанию: через 1, 3, 7, 16 и 35 дней после ответа, а ошибки — на следующий день.':mode==='hard'?'Тема становится трудной, когда точность в ней ниже 70% после трёх ответов.':'Задачи сюда попадают из уроков, которые ты уже начала. Пройди урок, и тренировка наполнится.'};render();return}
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
 if(sess&&sess.n>0){S.log.unshift({ts:now(),k:sess.mode,s:sess.s||null,lid:sess.lid||null,t:sess.title+' (прервано)',n:sess.n,ok:sess.ok,xp:sess.xp});if(S.log.length>200)S.log.length=200}
 save();sess=null;view=subj&&view==='sess'?'home':'home';if(pendingRemote){S=pendingRemote;pendingRemote=null}render()}
function exDone(r){const it=sess.list[sess.i],L=LS[it.lid],m=exMed||S.med;
 const p=S.px[L.id]||{n:0,m:{}};p.n++;p.at=now();p.r=r;p.m[m]=(p.m[m]||0)+1;S.px[L.id]=p;
 S.xp[L.s]=(S.xp[L.s]||0)+20;sess.xp+=20;sess.exDone=true;sess.exMedDone=m;
 const d=fmt(new Date());if(!S.days.includes(d))S.days.push(d);
 save();next()}

// ---------- малювання ----------
function tabs(){return '<nav class="tabs"><div>'+[['home','Главная'],['map','Карта'],['book','Конспект'],['stats','Статистика'],['log','Журнал']].map(([k,t])=>'<button data-a="tab" data-v="'+k+'" class="'+(view===k||(k==='home'&&(view==='subj'||view==='daily'))?'on':'')+'">'+I[k]+t+'</button>').join('')+'</div></nav>'}
function topPills(){return '<div class="pills"><span class="pill" title="Дней подряд">'+I.flame+streak()+'</span><span class="pill" title="Опыт">'+I.drop+xpAll()+' XP</span></div>'}
function lessonArt(L){const c=L.cards.map(id=>Q[id]).find(c=>c.svg);return c?c.svg:G.sphere({labels:false})}
function home(){
 const L=nextPlan(),sb=L?SB(L.s):null,m=MB(S.med),due=dueList().length,hard=hardLessons().length;
 let h='<div class="top"><h1>Тренажёр по живописи</h1>'+topPills()+'</div>';
 if(L){const arr=LBY[L.s];
  h+='<section class="hero" style="--c:'+sb.c+'"><div class="lbl">'+esc(sb.name)+' · '+LVN[L.l]+' · урок '+(L.idx+1)+' из '+arr.length+'</div><h2>'+esc(L.t)+'</h2><p class="d">'+esc(L.d)+'</p>'+
  '<div class="art">'+lessonArt(L)+'</div><div class="dots">'+arr.map(x=>'<i class="'+(lclear(x)?'dn':x===L?'cur':'')+'"></i>').join('')+'</div>'+
  '<button class="btn w" data-a="les" data-v="'+L.id+'">'+(lstarted(L)?'Продолжить урок':'Начать урок')+'</button></section>'}
 else h+='<section class="hero"><div class="lbl">План пройден</div><h2>Все 48 уроков позади</h2><p class="d">Теперь лучшая практика — повторение, смешанная тренировка и собственные картины.</p></section>';
 h+=dailyCard();
 h+='<button class="medrow" data-a="medsheet" style="--mc:'+m.c+'"><span class="dot"></span><span><b>Мой материал: '+esc(m.n)+'</b><small>Упражнения на бумаге подстраиваются под него</small></span><span class="go">Изменить</span></button>';
 h+='<div class="row2"><button class="tile" data-a="mode" data-v="mix">'+I.mix+'<b>Смешанная тренировка</b><small>10 задач из всех начатых уроков</small></button>'+
  '<button class="tile" data-a="mode" data-v="due">'+I.rep+'<b>Повторение</b><span class="big">'+due+'</span><small>'+(due?plural(due,'задача ждёт','задачи ждут','задач ждут'):'на сегодня всё')+'</small></button>'+
  '<button class="tile" data-a="mode" data-v="hard">'+I.hard+'<b>Трудные темы</b><span class="big">'+hard+'</span><small>уроки с точностью ниже 70%</small></button>'+
  '<button class="tile" data-a="exnext">'+I.brush+'<b>Упражнение на бумаге</b><small>'+esc(exPickLabel())+'</small></button></div>';
 h+='<h3>Дисциплины</h3><div class="subs">'+SUBJ.map(sb=>{const n=LBY[sb.id].length,p=passedCount(sb.id);return '<button class="sub" data-a="subj" data-v="'+sb.id+'" style="--c:'+sb.c+'"><span class="ic">'+I[sb.ic]+'</span><span class="tx"><b>'+esc(sb.name)+'</b><small>'+esc(sb.d)+'</small><span class="bar"><i style="width:'+Math.round(100*p/Math.max(n,1))+'%"></i></span></span><small>'+p+'/'+n+'</small></button>'}).join('')+'</div>';
 h+='<p class="note" id="sync">'+syncText()+'</p>';
 return h+tabs()}
function exPick(){const done=L=>S.px[L.id];
 const cand=PLAN.filter(L=>L.ex&&lstarted(L)&&!lskip(L));
 const due=cand.filter(exDue).sort((a,b)=>(done(a).at||0)-(done(b).at||0));if(due.length)return due[0];
 return cand.find(L=>!done(L))||cand.find(L=>!(done(L).m||{})[S.med])||cand.sort((a,b)=>(done(a).at||0)-(done(b).at||0))[0]||PLAN.find(L=>L.ex&&lopen(L))}
function exPickLabel(){const L=exPick();return L?(exDue(L)?'Пора повторить: ':'')+L.ex.h:'Откроется с первым уроком'}
function subjView(){const sb=SB(subj),arr=LBY[subj];let h='<button class="back" data-a="tab" data-v="home">'+I.back+'Главная</button><div style="--c:'+sb.c+'"><h1>'+esc(sb.name)+'</h1><p class="mut" style="margin-top:6px">'+esc(sb.d)+'. Пройдено '+passedCount(subj)+' из '+arr.length+'.</p>';
 for(const l of[1,2,3]){const ls=arr.filter(L=>L.l===l);if(!ls.length)continue;h+='<div class="lvl">Уровень '+l+' · '+LVN[l]+'</div>'+ls.map(lesRow).join('')}
 h+='<button class="btn g" style="margin-top:18px" data-a="mode" data-v="subj">Тренировка по дисциплине</button></div>';return h+tabs()}
function lesState(L){return lpassed(L)?'dn':lskip(L)?'sk':!lopen(L)?'lk':nextIn(L.s)===L?'cur':''}
function lesRow(L){const s=lesState(L);return '<button class="les '+s+'" data-a="sheet" data-v="'+L.id+'"><span class="st">'+(s==='dn'?I.check:s==='lk'?I.lock:s==='sk'?I.skip:(L.idx+1))+'</span><span><b>'+esc(L.t)+'</b><small>'+esc(L.d)+(lstarted(L)&&!lpassed(L)?' · '+lpct(L)+'%':'')+'</small></span></button>'}
function mapView(){let h='<div class="top"><h1>Карта</h1>'+topPills()+'</div><p class="mut" style="margin:-8px 0 16px">Коснись любого урока, даже закрытого, чтобы увидеть, что в нём.</p>';
 for(const sb of SUBJ){const arr=LBY[sb.id];h+='<section class="mwrap" style="--c:'+sb.c+'"><h3><span class="ic">'+I[sb.ic]+'</span>'+esc(sb.name)+'</h3><div class="map">';
  let lv=0;arr.forEach((L,i)=>{if(L.l!==lv){lv=L.l;h+='<div class="mlv">'+LVN[lv]+'</div>'}const s=lesState(L),off=[0,28,56,28][i%4];h+='<button class="mnode '+s+'" data-a="sheet" data-v="'+L.id+'" style="--off:'+off+'px"><span class="o">'+(s==='dn'?I.check:s==='lk'?I.lock:s==='sk'?I.skip:(i+1))+'</span><span><b>'+esc(L.t)+'</b><small>'+(s==='sk'?'пропущен':s==='lk'?'откроется после предыдущего':s==='dn'?'пройден':lstarted(L)?lpct(L)+'%':'открыт')+'</small></span></button>'});
  h+='</div></section>'}
 return h+tabs()}
function lessonSheet(L){const sb=SB(L.s),s=lesState(L),prev=LBY[L.s][L.idx-1];
 const ideas=L.cards.map(id=>Q[id]).filter(c=>c.k==='idea'||c.k==='ex').map(c=>c.h).filter(Boolean);
 const types={};L.ids.forEach(id=>{const t=Q[id].t;types[t]=(types[t]||0)+1});
 let h='<div class="grab"></div><span class="tag c" style="--c:'+sb.c+'">'+esc(sb.name)+' · '+LVN[L.l]+'</span><h2>'+esc(L.t)+'</h2><p class="mut" style="margin:8px 0">'+esc(L.d)+'</p>';
 h+='<p><b>'+(s==='dn'?'Пройден.':s==='sk'?'Пропущен. Можно вернуть в план в любой момент.':s==='lk'?'Откроется, когда пройдёшь или пропустишь урок «'+esc(prev?prev.t:'')+'».':lstarted(L)?'Решено '+lpct(L)+'%. Для прохождения нужно '+LPASS+'%.':'Открыт.')+'</b></p>';
 if(ideas.length)h+='<p class="mut" style="margin-top:10px;font-weight:800">Что изучишь</p><ul class="steps">'+ideas.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul>';
 h+='<div class="kv">'+Object.keys(types).map(t=>'<span>'+TN[t]+' × '+types[t]+'</span>').join('')+'</div>';
 if(L.ref){if((window.IMGS||{})[L.id])h+='<img class="sthumb" src="../img/'+L.id+'.jpg" alt="'+esc(L.ref.w)+'" loading="lazy">';h+='<p><b>Разбор картины:</b> '+esc(L.ref.w)+', '+esc(L.ref.a)+'</p>'}
 if(L.ex)h+='<p><b>Упражнение на бумаге:</b> '+esc(L.ex.h)+'</p>';
 h+='<div style="display:grid;gap:10px;margin-top:16px">';
 if(s!=='lk'){if(lstarted(L)&&!lpassed(L)&&S.lt[L.id])h+='<button class="btn" data-a="go" data-v="'+L.id+'" data-m="practice">Продолжить: оставшиеся задачи</button><button class="btn g" data-a="go" data-v="'+L.id+'" data-m="theory">Посмотреть теорию ещё раз</button>';
  else h+='<button class="btn" data-a="go" data-v="'+L.id+'" data-m="full">'+(lpassed(L)?'Пройти ещё раз':'Начать урок')+'</button>';
  if(L.ex)h+='<button class="btn g" data-a="go" data-v="'+L.id+'" data-m="ex">Только упражнение на бумаге</button>'}
 h+='<button class="btn g s" data-a="note" data-v="'+L.id+'">'+(noteOf(L.id)?'Моя заметка к уроку':'Добавить заметку к уроку')+'</button>';
 if(!lpassed(L))h+='<button class="btn g s" data-a="skip" data-v="'+L.id+'">'+(lskip(L)?'Вернуть урок в план':'Пропустить урок')+'</button>';
 h+='<button class="btn g s" data-a="close">Закрыть</button></div>';return h}
function medSheet(){return '<div class="grab"></div><h2>Мой материал</h2><p class="mut" style="margin:8px 0 14px">Упражнения на бумаге показывают советы для выбранного материала. В каждом упражнении его можно переключить.</p>'+
 MED.map(m=>'<button class="medrow" data-a="setmed" data-v="'+m.id+'" style="--mc:'+m.c+';'+(S.med===m.id?'outline:3px solid '+m.c:'')+'"><span class="dot"></span><span><b>'+esc(m.n)+'</b><small>'+esc(m.kind)+'. '+esc(m.about)+'</small></span></button>').join('')+
 '<button class="btn g s" style="margin-top:14px" data-a="close">Закрыть</button>'}
function sheetHtml(){if(!sheet)return '';let b='';if(sheet.k==='les')b=lessonSheet(LS[sheet.id]);else if(sheet.k==='med')b=medSheet();else b='<div class="grab"></div><h2>'+esc(sheet.t)+'</h2><p style="margin:10px 0 16px">'+esc(sheet.d)+'</p><button class="btn g" data-a="close">Понятно</button>';
 return '<div class="sheetbg" data-a="bgclose"><div class="sheet" role="dialog" aria-modal="true">'+b+'</div></div>'}

// ---------- задача ----------
function optHtml(q,i,cls){const o=q.o[i];if(typeof o==='string')return '<span class="k">'+String.fromCharCode(65+sess.perm.indexOf(i))+'</span><span>'+inl(o)+'</span>';
 if(o.svg)return fig(o.svg)+(o.l?'<span>'+inl(o.l)+'</span>':'');return (o.c?'<span class="swc" style="background:'+o.c+'"></span>':'')+'<span>'+inl(o.l||'')+'</span>'}
function qBody(q,u,fb){let h='';const dis=fb?' disabled':'';
 if(q.t==='mc'||q.t==='ms'){const grid=q.o.some(o=>o&&o.svg);h+=(q.svg?fig(q.svg):'')+'<div class="opts'+(grid?' grid':'')+'">';
  for(const i of sess.perm){const on=q.t==='mc'?u===i:u.includes(i);let c=on?'on':'';if(fb){const right=q.t==='mc'?i===q.a:q.a.includes(i);c=right?'ok':on?'bad':''}
   h+='<button class="opt'+(q.o[i].svg?' v':'')+' '+c+'" data-a="opt" data-v="'+i+'"'+dis+'>'+optHtml(q,i)+'</button>'}h+='</div>'}
 else if(q.t==='val'){h+=q.svg?fig(q.svg):'<div class="bigsw" style="background:'+(q.bg||'#808080')+'"><i style="background:'+q.c+'"></i></div>';
  h+='<div class="scale">';for(let i=1;i<=9;i++){let c=u===i?'on':'';if(fb&&i===valA(q))c+=' ok';h+='<button class="'+c+'" data-a="val" data-v="'+i+'" style="background:'+G.grey(i)+';color:'+(i<5?'#fff':'#111')+'"'+dis+'>'+i+'</button>'}h+='</div><p class="note" style="margin-top:6px">1 — чёрный, 9 — белый</p>'}
 else if(q.t==='ord'){h+=(q.svg?fig(q.svg):'')+'<div class="ordl">';for(const i of sess.order){const it=q.items[i],p=u.indexOf(i);h+='<button class="ordi'+(p>=0?' on':'')+'" data-a="ord" data-v="'+i+'"'+dis+'><span class="n">'+(p>=0?p+1:'')+'</span>'+(it.c?'<span class="swc" style="background:'+it.c+'"></span>':'')+'<span>'+inl(it.l||'')+'</span></button>'}h+='</div>';
  if(fb&&!fb.ok)h+='<p class="note">Правильный порядок: '+ordAnswer(q).map(i=>q.items[i].l||('образец '+(sess.order.indexOf(i)+1))).join(' → ')+'</p>';
  if(!fb)h+='<p class="note">Касайся по очереди. Повторное касание убирает номер.</p>'}
 else if(q.t==='spot'){let s=q.svg;h+='<div class="fig" data-spot="1">'+s+'</div>';if(!fb)h+='<p class="note">Коснись нужного места на схеме.</p>'}
 else if(q.t==='bkt'){h+=(q.svg?fig(q.svg):'')+'<div class="bk">';for(const i of sess.order){const it=q.items[i],lab=typeof it[0]==='string'?{l:it[0]}:it[0];let c='';if(fb)c=u[i]===it[1]?'ok':'bad';
   h+='<div class="bki '+c+'"><span class="nm">'+(lab.c?'<span class="swc" style="background:'+lab.c+'"></span>':'')+inl(lab.l||'')+(fb&&u[i]!==it[1]?' <small class="mut">→ '+esc(q.groups[it[1]])+'</small>':'')+'</span>'+q.groups.map((g,gi)=>'<button class="ch'+(u[i]===gi?' on':'')+'" data-a="bkt" data-v="'+i+'" data-g="'+gi+'"'+dis+'>'+esc(g)+'</button>').join('')+'</div>'}h+='</div>'}
 else if(q.t==='pick'){const mine=G.hsl(u[0],u[1],u[2]);h+=(q.svg?fig(q.svg):'')+'<div class="pk"><div style="background:'+q.target+'"><span>цель</span></div><div id="mine" style="background:'+mine+'"><span>твой цвет</span></div></div><div class="rng">'+
  '<label>Оттенок<input type="range" id="pk0" min="0" max="359" value="'+u[0]+'" data-a="pk" data-v="0" style="background:linear-gradient(90deg,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00)"'+dis+'></label>'+
  '<label>Насыщенность<input type="range" id="pk1" min="0" max="100" value="'+u[1]+'" data-a="pk" data-v="1" style="background:linear-gradient(90deg,'+G.hsl(u[0],0,u[2])+','+G.hsl(u[0],100,u[2])+')"'+dis+'></label>'+
  '<label>Светлота<input type="range" id="pk2" min="0" max="100" value="'+u[2]+'" data-a="pk" data-v="2" style="background:linear-gradient(90deg,#000,'+G.hsl(u[0],u[1],50)+',#fff)"'+dis+'></label></div>'}
 else if(q.t==='place'){h+='<div class="fig placew" data-place="1">'+q.svg.replace('</svg>',(u?'<circle cx="'+u[0]+'" cy="'+u[1]+'" r="9" fill="#e8590c" stroke="#fff" stroke-width="3"/>':'')+(fb?q.zones.map(z=>'<rect x="'+z[0]+'" y="'+z[1]+'" width="'+z[2]+'" height="'+z[3]+'" fill="none" stroke="#178a4c" stroke-width="3" stroke-dasharray="6 4"/>').join(''):'')+'</svg>')+'</div>';if(!fb)h+='<p class="note">Коснись места на схеме.</p>'}
 return h}
function pickFb(q,u){const m=G.toHsl(G.hsl(u[0],u[1],u[2])),t=G.toHsl(q.target);const tips=[];let dh=Math.abs(m[0]-t[0]);dh=Math.min(dh,360-dh);
 if(Math.abs(m[2]-t[2])>8)tips.push(m[2]>t[2]?'твой цвет светлее цели':'твой цвет темнее цели');
 if(t[1]>12&&dh>18)tips.push('оттенок смещён');if(Math.abs(m[1]-t[1])>15)tips.push(m[1]>t[1]?'слишком насыщенно':'мало насыщенности');
 return 'Разница: '+Math.round(G.dE(G.hsl(u[0],u[1],u[2]),q.target))+' (засчитывается в '+(q.tol||12)+'). '+(tips.length?tips.join(', ')+'.':'')}
function cardHtml(q){const L=LS[q.lid];
 if(q.k==='idea')return '<span class="tag">Идея</span><h2 style="margin-bottom:12px">'+esc(q.h)+'</h2>'+(q.svg?fig(q.svg):'')+'<div class="tx">'+rich(q.tx)+'</div>';
 if(q.k==='ex')return '<span class="tag">Пример</span><h2 style="margin-bottom:12px">'+esc(q.h)+'</h2>'+(q.svg?fig(q.svg):'')+(q.tx?'<div class="tx">'+rich(q.tx)+'</div>':'')+(q.steps?'<ol class="steps tx">'+q.steps.map(s=>'<li>'+inl(s)+'</li>').join('')+'</ol>':'');
 if(q.k==='ref'){const r=L.ref;return '<span class="tag">Разбор картины</span><div class="ref"><div class="w">'+esc(r.w)+'</div><div class="a">'+esc(r.a)+', '+esc(r.y)+' · '+esc(r.m)+'</div>'+picHtml(q.lid,r)+'<p style="font-weight:800">На что смотреть</p><ul class="steps tx">'+r.look.map(x=>'<li>'+inl(x)+'</li>').join('')+'</ul><a href="https://en.wikipedia.org/w/index.php?search='+encodeURIComponent(r.en)+'" target="_blank" rel="noopener">Подробнее о картине в Википедии</a></div>'}
 return ''}
function exHtml(L){const e=L.ex,tonal=!!e.tonal;let mid=exMed||S.med;if(!tonal&&MB(mid).tonalOnly)mid='wc';const m=MB(mid);
 const need=(tonal?['tone']:[]).concat(e.need||[]).filter((k,i,a)=>a.indexOf(k)===i);
 let h=(exDue(L)?'<div class="hint">Это упражнение выполнено '+exAgo(L)+' '+plural(exAgo(L),'день','дня','дней')+' назад. Пора повторить его и сравнить с прошлой попыткой в «До и после».</div>':'')+'<span class="tag">Упражнение на бумаге · '+esc(e.time||'20–30 мин')+'</span><h2 style="margin-bottom:10px">'+esc(e.h)+'</h2><button class="cpy" data-a="excopy" data-v="'+L.id+'">'+I.copy+'<span>Скопировать задание</span></button><div class="tx">'+rich(e.goal)+'</div>';
 h+='<p style="font-weight:900;margin:14px 0 6px">Материал</p><div class="medsw" role="tablist">'+MED.filter(x=>tonal||!x.tonalOnly).map(x=>'<button role="tab" aria-selected="'+(x.id===mid)+'" class="'+(x.id===mid?'on':'')+'" data-a="exmed" data-v="'+x.id+'" style="--mc:'+x.c+'"><i></i>'+esc(x.n)+'</button>').join('')+'</div>';
 h+='<p style="font-weight:900;margin:4px 0 0">Шаги</p><ol class="steps tx">'+e.steps.map(s=>'<li>'+inl(s)+'</li>').join('')+'</ol>';
 h+='<div class="mbox" style="--mc:'+m.c+'"><h4>'+esc(m.n)+': как это сделать</h4>'+(e.m&&e.m[mid]?'<div class="spec">'+inl(e.m[mid])+'</div>':'')+'<dl><dt>Что понадобится</dt><dd>'+esc(m.kit)+'</dd><dt>Основа</dt><dd>'+esc(m.surf)+'</dd>'+need.map(k=>'<dt>'+esc(window.NEEDN[k])+'</dt><dd>'+esc(m[k])+'</dd>').join('')+'</dl></div>';
 if(e.check)h+='<p style="font-weight:900;margin:6px 0 2px">Проверь себя <small class="cklab" id="cklab-'+L.id+'">'+ckLabel(L.id)+'</small></p>'+e.check.map((c,i)=>'<label class="chk"><input type="checkbox" id="chk'+i+'" data-ck="'+L.id+'" data-i="'+i+'"'+(ckGet(L.id).includes(i)?' checked':'')+'><span>'+inl(c)+'</span></label>').join('');
 h+=aiBox(L.id);
 h+='<h3 class="phh">'+I.cam+'Мои попытки</h3><div class="phbox" id="phbox-'+L.id+'">'+phBlock(L.id)+'</div>';
 const p=S.px[L.id];if(p)h+='<p class="note">Выполнено '+p.n+' '+plural(p.n,'раз','раза','раз')+(Object.keys(p.m).length?': '+Object.keys(p.m).map(k=>MB(k).n+' '+p.m[k]).join(', '):'')+'.</p>';
 h+='<p style="font-weight:900;margin:16px 0 0">Как прошло?</p><div class="rate"><button data-a="exdone" data-v="1">Легко</button><button data-a="exdone" data-v="2">Нормально</button><button data-a="exdone" data-v="3">Трудно</button></div>';
 return h}
function qView(){const it=sess.list[sess.i];const tot=sess.list.length,sb=SB(sess.s)||SUBJ[0];
 let h='<div class="sbar" style="--c:'+sb.c+'"><button class="x" data-a="quit" aria-label="Выйти">'+I.cross+'</button><div class="bar"><i style="width:'+Math.round(100*sess.i/tot)+'%"></i></div>'+(sess.lid?'<button class="x nb" data-a="note" data-v="'+sess.lid+'" aria-label="Заметка к уроку" title="Заметка к уроку">'+I.note+'</button>':'')+'<span class="pill">'+I.drop+sess.xp+'</span></div>';
 let foot='';
 if(it.k==='ex'){h+=exHtml(LS[it.lid]);foot='<button class="btn g" data-a="next">Сделаю позже</button>'}
 else{const q=Q[it.id];
  if(q.learn&&(q.k==='idea'||q.k==='ex'||q.k==='ref')){h+=cardHtml(q);foot='<button class="btn" data-a="next">Далее</button>'}
  else{const fb=sess.fb;const tag=q.k==='try'?'Попробуй наугад':q.k==='guide'?'С подсказкой':it.again?'Ещё раз':it.rev?'Повторение: '+esc(LS[q.lid].t):sess.mode==='lesson'?'Практика':esc(LS[q.lid].t);
   h+='<span class="tag'+(it.rev||it.again?'':' c')+'" style="--c:'+sb.c+'">'+tag+'</span><div class="qt">'+inl(q.q)+'</div>';
   if(q.k==='guide'&&q.hint&&!fb)h+='<div class="hint">'+inl(q.hint)+'</div>';
   h+=qBody(q,sess.u,fb);
   if(fb){const txt=q.t==='pick'?pickFb(q,sess.u)+(q.why?' '+q.why:''):q.why||'';
    h+='<div class="fb '+(q.k==='try'?'inf':fb.ok?'ok':'bad')+'"><b class="h">'+(q.k==='try'?(fb.ok?'В точку!':'Ничего страшного'):fb.ok?'Правильно':'Не совсем')+'</b>'+(q.k==='try'?'<p>'+(fb.ok?'Интуиция работает. ':'Это была попытка до объяснения, она не считается. ')+'</p>':'')+'<div>'+rich(txt)+'</div></div>';
    foot='<button class="btn" data-a="next">Далее</button>'}
   else foot='<button class="btn" data-a="check"'+(ready(q,sess.u)?'':' disabled')+'>Проверить</button>'}}
 return h+'<div class="foot"><div>'+foot+'</div></div>'}
function doneView(){const L=sess.lid?LS[sess.lid]:null,pc=sess.n?Math.round(100*sess.ok/sess.n):0;
 let h='<div class="done"><h2>'+(sess.n?pc>=75?'Отличная работа':'Хорошее начало':'Готово')+'</h2>';
 if(sess.n)h+='<div class="big">'+sess.ok+'/'+sess.n+'</div><p class="mut">правильных ответов</p>';
 h+='<div class="stat"><div><b>+'+(sess.xp+(sess.bonus||0))+'</b><small>XP</small></div><div><b>'+streak()+'</b><small>'+plural(streak(),'день','дня','дней')+' подряд</small></div><div><b>'+(sess.exDone?'да':'нет')+'</b><small>упражнение на бумаге</small></div></div>';
 if(L){h+='<p style="font-weight:800">'+(lpassed(L)?(sess.passBefore?'Урок «'+esc(L.t)+'» пройден.':'Урок «'+esc(L.t)+'» пройден! Следующий уже открыт.'):(lpct(L)?'Решено '+lpct(L)+'% задач урока. Для прохождения нужно '+LPASS+'%, и решённые задачи уже засчитаны.':'Пока ни одна задача не засчитана. Следующая попытка покажет только нерешённые задачи, без теории.'))+'</p>';
  const nx=nextIn(L.s);h+='<div style="display:grid;gap:10px;margin-top:18px">';
  if(!lpassed(L))h+='<button class="btn" data-a="go" data-v="'+L.id+'" data-m="practice">Дорешать оставшиеся задачи</button>';
  else if(nx)h+='<button class="btn" data-a="go" data-v="'+nx.id+'" data-m="full">Далее: '+esc(nx.t)+'</button>';
  if(L.ex&&!sess.exDone)h+='<button class="btn g" data-a="go" data-v="'+L.id+'" data-m="ex">Упражнение на бумаге</button>';
  h+='<button class="btn g" data-a="tab" data-v="home">На главную</button></div>'}
 else h+='<div style="display:grid;gap:10px;margin-top:18px"><button class="btn" data-a="mode" data-v="'+sess.mode+'">Ещё один круг</button><button class="btn g" data-a="tab" data-v="home">На главную</button></div>';
 return h+'</div>'}
function statsView(){let h='<div class="top"><h1>Статистика</h1>'+topPills()+'</div>';
 const totL=Object.keys(LS).length,pL=Object.values(LS).filter(lpassed).length,exN=Object.values(S.px).reduce((a,p)=>a+p.n,0);
 h+='<div class="stat"><div><b>'+pL+'/'+totL+'</b><small>уроков пройдено</small></div><div><b>'+(acc()==null?'—':acc()+'%')+'</b><small>точность</small></div><div><b>'+exN+'</b><small>упражнений на бумаге</small></div></div>';
 h+='<h3>Дисциплины</h3>'+SUBJ.map(sb=>{const a=acc(sb.id);return '<div class="srow" style="--c:'+sb.c+'"><span class="ic">'+I[sb.ic]+'</span><span class="t"><b>'+esc(sb.name)+'</b><small>'+passedCount(sb.id)+' из '+LBY[sb.id].length+' уроков · точность '+(a==null?'—':a+'%')+'</small></span><span class="v">'+(S.xp[sb.id]||0)+' XP</span></div>'}).join('');
 const mc={};for(const k in S.px)for(const m in S.px[k].m)mc[m]=(mc[m]||0)+S.px[k].m[m];
 h+='<h3>Материалы</h3>'+(Object.keys(mc).length?MED.filter(m=>mc[m.id]).map(m=>'<div class="srow"><span class="mdot" style="--mc:'+m.c+'"></span><span class="t"><b>'+esc(m.n)+'</b></span><span class="v">'+mc[m.id]+' '+plural(mc[m.id],'упражнение','упражнения','упражнений')+'</span></div>').join(''):'<div class="empty">Здесь появятся материалы, в которых ты выполнила упражнения на бумаге.</div>');
 const hl=hardLessons();h+='<h3>Трудные темы</h3>'+(hl.length?hl.map(L=>{const t=lstat(L);return '<div class="srow" style="--c:'+SB(L.s).c+'"><span class="ic">'+I[SB(L.s).ic]+'</span><span class="t"><b>'+esc(L.t)+'</b><small>'+esc(SB(L.s).name)+'</small></span><span class="v">'+Math.round(100*t.r/(t.r+t.w))+'%</span></div>'}).join('')+'<button class="btn g s" style="margin-top:12px" data-a="mode" data-v="hard">Тренировать трудные темы</button>':'<div class="empty">Пока трудных тем нет. Тема становится трудной, когда точность в ней ниже 70% после трёх ответов.</div>');
 h+='<details><summary>Как это работает</summary><div class="tx" style="margin-top:8px">'+rich('Каждый урок идёт по одному плану: попытка наугад, идея, пример, разбор картины, задача с подсказкой, практика, два повторения из предыдущих уроков и упражнение на бумаге.\n\nУрок пройден, когда решено 75% его задач. Пройденный урок остаётся пройденным, даже если позже ошибёшься в повторении.\n\nЗадачи возвращаются через 1, 3, 7, 16 и 35 дней после правильного ответа. Ошибка возвращает задачу на завтра. В тренировках сначала идут новые задачи и те, которые пора повторить, а только что решённые откладываются на 12 часов.\n\nСмешанная тренировка чередует дисциплины: так знания лучше переносятся в настоящую работу, чем когда тренируешь одну тему подряд.')+'</div></details>';
 h+='<p class="note" id="sync">'+syncText()+'</p>';if(SBX)h+='<p class="note">Аккаунт: '+esc(window.__email||'')+'. <button class="out" data-a="logout">Выйти</button></p>'+'<p class="note">Язык: <select class="lang" aria-label="Язык" onchange="window.__setLang&&window.__setLang(this.value)"><option value="uk"'+(window.__lang==='ru'?'':' selected')+'>Українська</option><option value="ru"'+(window.__lang==='ru'?' selected':'')+'>Русский</option></select></p>';return h+tabs()}
function logView(){let h='<div class="top"><h1>Журнал</h1>'+topPills()+'</div>';
 if(!S.log.length)h+='<div class="empty">Здесь будут появляться уроки, тренировки и упражнения на бумаге.</div>';
 else h+=S.log.slice(0,100).map(e=>{const sb=SB(e.s)||{c:'#2b3fa0'},d=new Date(e.ts);return '<div class="logi" style="--c:'+sb.c+'"><span class="d"></span><div><b>'+esc(e.t||'')+'</b><small>'+d.toLocaleDateString((window.__lang==='ru'?'ru-RU':'uk-UA'),{day:'numeric',month:'long'})+', '+d.toLocaleTimeString((window.__lang==='ru'?'ru-RU':'uk-UA'),{hour:'2-digit',minute:'2-digit'})+' · '+(e.n?e.ok+'/'+e.n+' правильно · ':'')+'+'+(e.xp||0)+' XP'+(e.ex?' · упражнение: '+esc(MB(e.ex).n):'')+'</small></div></div>'}).join('');
 return h+tabs()}
function render(){const app=document.getElementById('app');let h='';
 if(view==='sess')h=qView();else if(view==='done')h=doneView();else if(view==='map')h=mapView();else if(view==='stats')h=statsView();else if(view==='log')h=logView();else if(view==='book')h=bookView();else if(view==='daily')h=dailyView();else if(view==='subj')h=subjView();else h=home();
 app.innerHTML=h+sheetHtml();
 const sp=app.querySelector('[data-spot]');if(sp&&sess&&sess.u!=null)sp.querySelectorAll('.hs').forEach(e=>{if(e.getAttribute('data-k')===String(sess.u))e.classList.add('on')});
 if(sp&&sess&&sess.fb){const q=Q[sess.list[sess.i].id];const a=(Array.isArray(q.a)?q.a:[q.a]).map(String);sp.querySelectorAll('.hs').forEach(e=>{if(a.includes(e.getAttribute('data-k'))){e.classList.add('on');e.style.stroke='#178a4c'}})}}

const FLIPI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9a8 8 0 0 1 14-3l2 2"/><path d="M20 4v4h-4"/><path d="M20 15a8 8 0 0 1-14 3l-2-2"/><path d="M4 20v-4h4"/></svg>';
function picHtml(id,r){const d=(window.IMGS||{})[id];
 if(!d)return r.svg?fig(r.svg)+'<p class="note" style="margin:-8px 0 12px">Схема крупных масс, не репродукция.</p>':'';
 const [w,h]=d;
 return '<div class="pic" data-a="flip" role="button" tabindex="0" aria-pressed="false" aria-label="Перевернуть: картина или схема масс" style="aspect-ratio:'+w+'/'+h+';width:min(100%,calc(68vh*'+w+'/'+h+'));margin-left:auto;margin-right:auto"><div class="in"><img class="p0" src="../img/'+id+'.jpg" alt="'+esc(r.w)+', '+esc(r.a)+'" decoding="async"><img class="p1" src="../img/'+id+'-n.png" alt="Схема масс: '+esc(r.w)+'" decoding="async"></div><span class="lab">Картина</span></div>'
  +'<button class="flipb" data-a="flip">'+FLIPI+'<span>Показать схему масс</span></button>'
  +'<p class="credit">Схема: картина, сведённая к трём тонам (светлое, среднее, тёмное). Изображение: Wikimedia Commons, общественное достояние.</p>'}
function flipPic(t){const box=t.closest('.ref');const p=box&&box.querySelector('.pic');if(!p)return;const on=p.classList.toggle('sch');p.setAttribute('aria-pressed',on?'true':'false');
 p.querySelector('.lab').textContent=on?'Схема масс':'Картина';const b=box.querySelector('.flipb span');if(b)b.textContent=on?'Показать картину':'Показать схему масс'}
// ---------- конспект: теорія, вправи, нотатки ----------
const noteOf=lid=>{const n=S.nt&&S.nt[lid];return n&&n.t&&n.t.trim()?n:null};
let noteT=null;
function noteInput(lid,t){if(!S.nt)S.nt={};if(t.trim())S.nt[lid]={t,at:now()};else delete S.nt[lid];local();clearTimeout(noteT);noteT=setTimeout(save,900)}
const plainT=t=>String(t||'').replace(/\*\*/g,'');
function bookChips(){return '<div class="medsw bkchips" role="tablist">'+SUBJ.map(sb=>'<button role="tab" aria-selected="'+(bkS===sb.id)+'" class="'+(bkS===sb.id?'on':'')+'" data-a="bks" data-v="'+sb.id+'" style="--mc:'+sb.c+'"><i></i>'+esc(sb.name)+'</button>').join('')+'</div>'}
function bookView(){const nn=Object.keys(S.nt||{}).filter(noteOf).length;
 let h='<div class="top"><h1>Конспект</h1>'+topPills()+'</div>';
 h+='<div class="seg" role="tablist">'+[['th','Теория'],['ex','Упражнения'],['nt','Заметки'+(nn?' · '+nn:'')]].map(([k,t])=>'<button role="tab" aria-selected="'+(bk===k)+'" class="'+(bk===k?'on':'')+'" data-a="bk" data-v="'+k+'">'+t+'</button>').join('')+'</div>';
 if(bk==='ex')h+=bookEx();else if(bk==='nt')h+=bookNotes();else h+=bookTheory();
 return h+tabs()}
function bookTheory(){const arr=LBY[bkS];let h='<p class="mut" style="margin:0 0 12px">Вся теория уроков: идеи, примеры и разборы картин. Под каждым уроком можно оставить заметку.</p>'+bookChips();
 for(const l of[1,2,3]){const ls=arr.filter(L=>L.l===l);if(!ls.length)continue;h+='<div class="lvl">Уровень '+l+' · '+LVN[l]+'</div>';
  for(const L of ls){const op=bkOpen.has(L.id),s=lesState(L);
   h+='<div class="bkl'+(op?' op':'')+'" style="--c:'+SB(L.s).c+'"><button class="bkh" data-a="bkopen" data-v="'+L.id+'" aria-expanded="'+op+'"><span class="st">'+(s==='dn'?I.check:(L.idx+1))+'</span><span><b>'+esc(L.t)+'</b><small>'+esc(L.d)+(noteOf(L.id)?' · есть заметка':'')+'</small></span><span class="chev">'+(op?'−':'+')+'</span></button>';
   if(op){h+='<div class="bkb">';
    for(const id of L.cards){const q=Q[id];if(q.k==='idea'||q.k==='ex'||q.k==='ref')h+='<div class="bkc">'+cardHtml(q)+'</div>'}
    h+='<label class="ntl">Моя заметка<textarea class="nta" data-note="'+L.id+'" rows="4" placeholder="Что важно запомнить, что получилось, что попробовать в следующий раз">'+esc((noteOf(L.id)||{}).t||'')+'</textarea></label>';
    h+='<div class="bkbtn"><button class="btn g s" data-a="sheet" data-v="'+L.id+'">Открыть урок</button>'+(L.ex?'<button class="btn g s" data-a="exopen" data-v="'+L.id+'">Упражнение на бумаге</button>':'')+'</div></div>'}
   h+='</div>'}}
 return h}
function bookEx(){let h='<p class="mut" style="margin:0 0 12px">Все упражнения на бумаге в одном месте. Нажми на упражнение, чтобы открыть его с медиумами, фото попыток и кнопкой копирования.</p>';
 for(const sb of SUBJ){const ls=LBY[sb.id].filter(L=>L.ex);if(!ls.length)continue;h+='<h3 class="bkx" style="--c:'+sb.c+'"><span class="ic">'+I[sb.ic]+'</span>'+esc(sb.name)+'</h3>';
  h+=ls.map(L=>{const p=S.px[L.id];return '<button class="les exr" data-a="exopen" data-v="'+L.id+'" style="--c:'+sb.c+'"><span class="st">'+(p?I.check:I.brush)+'</span><span><b>'+esc(L.ex.h)+'</b><small>'+esc(L.t)+' · '+esc(L.ex.time||'20–30 мин')+(p?' · выполнено '+p.n+' '+plural(p.n,'раз','раза','раз'):'')+(exDue(L)?' · пора повторить':'')+'</small></span></button>'}).join('')}
 return h}
function bookNotes(){const items=PLAN.filter(L=>noteOf(L.id));
 if(!items.length)return '<div class="empty">Заметок пока нет. Добавить заметку можно под уроком в «Теории», в карточке урока или кнопкой с листом во время урока.</div>';
 let h='',cur='';
 for(const sb of SUBJ){const ls=items.filter(L=>L.s===sb.id);if(!ls.length)continue;h+='<h3 class="bkx" style="--c:'+sb.c+'"><span class="ic">'+I[sb.ic]+'</span>'+esc(sb.name)+'</h3>';
  h+=ls.map(L=>{const n=noteOf(L.id),d=new Date(n.at||0);return '<div class="ntc" style="--c:'+sb.c+'"><div class="nth"><b>'+esc(L.t)+'</b><small>'+d.toLocaleDateString((window.__lang==='ru'?'ru-RU':'uk-UA'),{day:'numeric',month:'long'})+'</small></div><div class="ntt">'+esc(n.t).replace(/\n/g,'<br>')+'</div><button class="lnk" data-a="note" data-v="'+L.id+'">Редактировать</button></div>'}).join('')}
 return h}
// ---------- накладки поверх екрана (не перемальовують урок) ----------
function overlay(html){closeOv();const d=document.createElement('div');d.className='sheetbg ov';d.setAttribute('data-a','ovclose');d.innerHTML='<div class="sheet" role="dialog" aria-modal="true">'+html+'</div>';document.body.appendChild(d);return d}
function closeOv(){document.querySelectorAll('.ov').forEach(e=>e.remove());if(sheet&&sheet.k==='les'||view==='book'&&bk==='nt')render();else if(view==='book'){document.querySelectorAll('textarea[data-note]').forEach(t=>{const n=noteOf(t.dataset.note);t.value=n?n.t:''})}}
function openNote(lid){const L=LS[lid];const n=noteOf(lid);
 const d=overlay('<div class="grab"></div><span class="tag c" style="--c:'+SB(L.s).c+'">'+esc(SB(L.s).name)+'</span><h2>'+esc(L.t)+'</h2><p class="mut" style="margin:6px 0 10px">Заметка сохраняется в аккаунте и видна в «Конспекте».</p><textarea class="nta" data-note="'+lid+'" rows="8" placeholder="Что важно запомнить, что получилось, что попробовать в следующий раз">'+esc(n?n.t:'')+'</textarea><button class="btn" style="margin-top:12px" data-a="ovclose">Готово</button>');
 const ta=d.querySelector('textarea');setTimeout(()=>ta.focus(),50)}
function openTheory(lid){const L=LS[lid];if(!L)return;let h='<div class="grab"></div><span class="tag c" style="--c:'+SB(L.s).c+'">'+esc(SB(L.s).name)+'</span><h2>'+esc(L.t)+'</h2><p class="mut" style="margin:6px 0 10px">'+esc(L.d)+'</p>';
 for(const id of L.cards){const q=Q[id];if(q.k==='idea'||q.k==='ex'||q.k==='ref')h+='<div class="bkc">'+cardHtml(q)+'</div>'}
 h+='<button class="btn" style="margin-top:12px" data-a="ovclose">Закрыть</button>';overlay(h)}
function toast(t){let e=document.getElementById('toast');if(!e){e=document.createElement('div');e.id='toast';e.className='toast';e.setAttribute('role','status');document.body.appendChild(e)}e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),2200)}
// ---------- копіювання завдання для ШІ ----------
function exText(L){const e=L.ex;let mid=exMed||S.med;if(!e.tonal&&MB(mid).tonalOnly)mid='wc';const m=MB(mid);
 let t='Упражнение по живописи: «'+e.h+'»\nУрок: '+L.t+' ('+SB(L.s).name+')\nМедиум: '+m.n+'\n\nЦель:\n'+plainT(e.goal)+'\n\nШаги:\n'+e.steps.map((s,i)=>(i+1)+'. '+plainT(s)).join('\n');
 if(e.m&&e.m[mid])t+='\n\nСовет для медиума: '+plainT(e.m[mid]);
 if(e.check)t+='\n\nПроверь себя:\n'+e.check.map(c=>'- '+plainT(c)).join('\n');
 t+='\n\nПросьба: я прикладываю фото своей работы, цветное и чёрно-белое. Оцени работу по пунктам «Проверь себя»: что получилось, что стоит исправить и какой один совет ты дашь на следующую попытку. На чёрно-белом фото проверь, хорошо ли читаются светлые, средние и тёмные массы.';
 return t}
function copyText(t){const ok=()=>toast('Задание скопировано');const fb=()=>{const a=document.createElement('textarea');a.value=t;a.setAttribute('readonly','');a.style.position='fixed';a.style.opacity='0';document.body.appendChild(a);a.select();try{document.execCommand('copy');ok()}catch(e){toast('Не удалось скопировать')}a.remove()};
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(ok,fb);else fb()}
function aiBox(lid){return '<div class="aibox"><b>Проверь себя с ИИ</b><p>Скопируй задание кнопкой '+I.copy+' и вставь его в любой доступный ИИ-чат: ChatGPT, Claude или Gemini. '+(lid==='daily'?'Добавь фото этюда, и он подскажет, что получилось и что улучшить.':'Добавь фото работы, и он оценит её по пунктам «Проверь себя».')+'</p><p><b>Совет:</b> всегда делай ещё и чёрно-белое фото работы. Без цвета сразу видно, работают ли тона. Добавь его в свою попытку ниже и в чат с ИИ.</p><button class="lnk" data-a="excopy" data-v="'+lid+'">Скопировать задание</button></div>'}
// ---------- фото спроб (Supabase Storage, кошик attempts) ----------
const PHMAX=200,PHB='attempts',PH={};const phMax=lid=>lid==='daily'?2000:PHMAX;let phShare=null;
const phRoot=lid=>UID+'/'+lid;
const phCount=lid=>{const c=PH[lid];return c&&c.att?c.att.reduce((a,x)=>a+x.files.length,0):0};
function phBlock(lid){
 if(!SBX||!UID)return '<p class="note">Фото попыток хранятся в аккаунте, поэтому нужен вход.</p>';
 const c=PH[lid];if(!c){phLoad(lid);return '<p class="note">Загружаю фото…</p>'}
 if(c.ts&&now()-c.ts>45*6e4&&!c.loading&&!c.busy)phLoad(lid);
 if(c.err)return '<p class="note">Не удалось загрузить фото. Обнови страницу.</p>';
 if(!c.att)return '<p class="note">Загружаю фото…</p>';
 const n=phCount(lid),left=phMax(lid)-n;
 let h='<p class="note" style="margin-top:0">'+(c.att.length?(lid==='daily'?'Этюдов с фото: '+c.att.length+' · фото: '+n:'Попыток: '+c.att.length+' · фото: '+n+' из '+PHMAX):'Фотографируй работу после каждой попытки, чтобы видеть, как растёшь.')+'</p>';
 h+='<label class="chk"><input type="checkbox" data-a="phbwopt" data-v="'+lid+'"'+(S.phbw===0?'':' checked')+'><span>Сразу добавлять чёрно-белую копию каждого фото</span></label>';
 if(c.busy)h+='<p class="note phbusy">'+esc(c.busy)+'</p>';
 h+='<button class="btn" data-a="phadd" data-v="'+lid+'" data-n="'+(lid==='daily'?dayNum():'new')+'"'+(left<=0||c.busy?' disabled':'')+'>'+I.cam+(lid==='daily'?'Добавить фото сегодняшнего этюда':'Новая попытка: добавить фото')+'</button>';
 if(left<=0)h+='<p class="note">Достигнут лимит '+phMax(lid)+' фото для этого упражнения. Удали лишние, чтобы добавить новые.</p>';
 h+=baBlock(lid,c);
 for(const a of c.att.slice().reverse()){const d=new Date(a.at||0);
  h+='<div class="att"><div class="atth"><b>'+esc(attLabel(lid,a))+'</b><small>'+(a.at&&lid!=='daily'?d.toLocaleDateString((window.__lang==='ru'?'ru-RU':'uk-UA'),{day:'numeric',month:'long'})+' · ':'')+a.files.length+' фото</small></div><div class="thumbs">'+
   a.files.map(f=>'<button class="thb'+(f.bw?' bw':'')+'" data-a="phview" data-v="'+lid+'" data-p="'+esc(f.path)+'" aria-label="Открыть фото">'+(f.turl?'<img src="'+esc(f.turl)+'" alt="" loading="lazy">':'')+(f.bw?'<span>ЧБ</span>':'')+'</button>').join('')+
   (left>0&&!c.busy?'<button class="thb add" data-a="phadd" data-v="'+lid+'" data-n="'+a.n+'" aria-label="Добавить фото: '+esc(attLabel(lid,a))+'">'+I.plus+'</button>':'')+'</div>'+
   attCk(lid,a)+(navigator.share?'<button class="lnk" data-a="phprep" data-v="'+lid+'" data-n="'+a.n+'">'+I.share+'Отправить попытку в ИИ-чат</button>':'')+'</div>'}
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
  c.busy='Загружаю фото '+(done+1)+' из '+tot+'…';phPaint(lid);
  try{const img=await loadImg(f),nm=now()+'-'+Math.random().toString(36).slice(2,8);await phPut(lid,n,img,false,nm);left--;if(bw&&left>0){await phPut(lid,n,img,true,nm);left--}}catch(e){fail++}
  done++}
 c.busy=null;delete PH[lid].loading;await phLoad(lid);
 toast(fail?'Не удалось загрузить '+fail+' фото':skipped?'Добавлено не всё: лимит '+phMax(lid)+' фото':'Фото добавлено')}
function phFile(lid,path){const c=PH[lid];if(!c||!c.att)return null;for(const a of c.att)for(const f of a.files)if(f.path===path)return{a,f};return null}
async function phViewer(lid,path){const x=phFile(lid,path);if(!x)return;const {a,f}=x;
 const d=overlay('<div class="grab"></div><h2>'+esc(attLabel(lid,a))+(f.bw?' · ЧБ':'')+'</h2><div class="phbig"><p class="note">Загружаю…</p></div><div class="phact">'+
  (!f.bw&&!a.files.some(g=>g.name===f.name.replace(/\.jpg$/,'-bw.jpg'))?'<button class="btn g s" data-a="phbwmake" data-v="'+lid+'" data-p="'+esc(path)+'">Сделать чёрно-белую копию</button>':'')+
  '<button class="btn g s" data-a="phedit" data-v="'+lid+'" data-p="'+esc(path)+'">Повернуть или обрезать</button><a class="btn g s" id="phdl" href="#" download>Сохранить на устройство</a><button class="btn g s" data-a="phdel" data-v="'+lid+'" data-p="'+esc(path)+'">Удалить фото</button><button class="btn" data-a="ovclose">Закрыть</button></div>');
 const {data}=await SBX.storage.from(PHB).createSignedUrl(path,3600);const box=d.querySelector('.phbig');
 if(data&&data.signedUrl){box.innerHTML='<img src="'+esc(data.signedUrl)+'" alt="Фото попытки '+a.n+'">';const dl=await SBX.storage.from(PHB).createSignedUrl(path,3600,{download:'sproba-'+a.n+(f.bw?'-chb':'')+'.jpg'});const l=d.querySelector('#phdl');if(l&&dl.data)l.href=dl.data.signedUrl}
 else box.innerHTML='<p class="note">Не удалось открыть фото.</p>'}
async function phDelete(lid,path){if(!confirm('Удалить это фото навсегда?'))return;const x=phFile(lid,path);if(!x)return;
 const {error}=await SBX.storage.from(PHB).remove([path,x.f.tpath]);if(error){toast('Не удалось удалить фото');return}
 closeOv();delete PH[lid].loading;await phLoad(lid);toast('Фото удалено')}
async function phMakeBw(lid,path,btn){const x=phFile(lid,path);if(!x||phCount(lid)>=phMax(lid)){toast('Достигнут лимит '+phMax(lid)+' фото');return}btn.disabled=true;btn.textContent='Делаю копию…';
 try{const {data,error}=await SBX.storage.from(PHB).download(path);if(error)throw error;const img=await loadImg(data);
  const name=x.f.name.replace(/\.jpg$/,'-bw.jpg'),base=phRoot(lid)+'/'+x.a.n+'/';
  const big=await toJpeg(img,1600,true),sm=await toJpeg(img,360,true);
  let r=await SBX.storage.from(PHB).upload(base+name,big,{contentType:'image/jpeg'});if(r.error)throw r.error;r=await SBX.storage.from(PHB).upload(base+'t/'+name,sm,{contentType:'image/jpeg'});if(r.error)throw r.error;
  closeOv();delete PH[lid].loading;await phLoad(lid);toast('Чёрно-белая копия добавлена')}catch(e){btn.disabled=false;btn.textContent='Не удалось. Попробовать ещё раз'}}
async function phPrepShare(lid,n,btn){const c=PH[lid];const a=c&&c.att&&c.att.find(x=>x.n===n);if(!a)return;btn.disabled=true;btn.textContent='Готовлю фото…';
 try{const files=[];for(const f of a.files.slice(0,10)){const {data,error}=await SBX.storage.from(PHB).download(f.path);if(error)throw error;files.push(new File([data],'sproba-'+n+'-'+(files.length+1)+(f.bw?'-chb':'')+'.jpg',{type:'image/jpeg'}))}
  phShare={files,text:shareText(lid)};
  overlay('<div class="grab"></div><h2>'+esc(attLabel(lid,a))+': готово</h2><p style="margin:8px 0 6px">Будет отправлено '+files.length+' фото и текст задания. В меню выбери ChatGPT, Claude или Gemini.</p>'+(a.files.length>10?'<p class="note">Отправляю первые 10 фото попытки.</p>':'')+'<p class="note">Если приложение не подхватит текст, нажми «Скопировать задание» и вставь его вручную.</p><div class="phact"><button class="btn" data-a="phshare">'+I.share+'Отправить</button><button class="btn g s" data-a="excopy" data-v="'+lid+'">Скопировать задание</button><button class="btn g s" data-a="ovclose">Отмена</button></div>')}
 catch(e){toast('Не удалось подготовить фото')}
 btn.disabled=false;btn.innerHTML=I.share+'Отправить попытку в ИИ-чат'}
function phDoShare(){if(!phShare)return;const d={files:phShare.files,text:phShare.text};
 const go=x=>navigator.share(x).then(()=>closeOv(),e=>{if(e&&e.name!=='AbortError')toast('Не удалось поделиться')});
 if(navigator.canShare&&!navigator.canShare({files:d.files})){go({text:d.text});return}
 go(d)}

// ---------- повтор вправ на папері, галочки в спробі, етюд дня ----------
const EXGAP=[14,21,35];
const exDue=L=>{const p=S.px[L.id];return !!(p&&p.at)&&now()-p.at>=EXGAP[Math.min(p.n||1,3)-1]*864e5};
const exAgo=L=>{const p=S.px[L.id];return p&&p.at?Math.floor((now()-p.at)/864e5):0};
const ckTarget=lid=>{const c=PH[lid];return c&&c.att&&c.att.length?String(Math.max(...c.att.map(a=>a.n))):'d'};
const ckGet=lid=>((S.ck||{})[lid]||{})[ckTarget(lid)]||[];
const ckLabel=lid=>{const t=ckTarget(lid);return t==='d'?'(сохранится со следующей попыткой)':'(для попытки '+t+')'};
function ckSet(lid,i,on){if(!S.ck)S.ck={};const o=S.ck[lid]=S.ck[lid]||{},t=ckTarget(lid);let a=(o[t]||[]).filter(x=>x!==i);if(on)a.push(i);a.sort((x,y)=>x-y);if(a.length)o[t]=a;else delete o[t];save();
 const b=document.getElementById('phbox-'+lid);if(b&&t!=='d')phPaint(lid)}
function ckPaint(lid){const l=document.getElementById('cklab-'+lid);if(l)l.textContent=ckLabel(lid);const on=ckGet(lid);document.querySelectorAll('input[data-ck="'+lid+'"]').forEach(x=>{x.checked=on.includes(+x.dataset.i)})}
const DAILY=[
 {h:'Чашка в три тона',g:'Маленький рисунок чашки из трёх пятен: светлого, среднего и тёмного, без всяких контуров.',lid:'v2-1',ci:1,s:['Поставь чашку у окна или лампы, чтобы свет падал с одной стороны.','Нарисуй рамку примерно 8×10 см.','Прищурься. Всё самое светлое оставь чистой бумагой.','Средние места (бок чашки, стол) покрой одним средним тоном.','Самое тёмное (тень внутри и под чашкой) сделай одним тёмным. Линий не рисуй.']},
 {h:'Вид из окна в миниатюре',g:'Крошечный пейзаж 6×9 см из четырёх тональных полос: небо, дальний, средний и ближний план.',lid:'v2-1',ci:2,s:['Нарисуй рамку 6×9 см.','Посмотри в окно и найди четыре больших пятна: небо, дальнее, среднее, ближнее.','Небо сделай самым светлым, дальнее чуть темнее, ближнее самым тёмным.','Каждое пятно залей одним тоном, без деталей.']},
 {h:'Только тень',g:'Рисунок, где сам предмет остался чистой бумагой, а видны только его тени.',lid:'l2-1',ci:1,s:['Поставь кружку или яблоко под лампу, чтобы свет шёл сбоку.','Найди собственную тень на предмете и падающую тень на столе.','Нарисуй только эти тени, предмет не трогай.','У предмета падающая тень темнее и чётче, а дальше светлее и мягче.']},
 {h:'Один фрукт',g:'Яблоко или апельсин с объёмом: свет, тень, рефлекс и падающая тень.',lid:'l1-1',ci:2,s:['Поставь фрукт так, чтобы свет падал сбоку.','Нарисуй круг и залей его светлым тоном.','Половину, которая дальше от света, сделай темнее: это тень.','У нижнего края тени оставь полоску чуть светлее: это рефлекс от стола.','Под фруктом положи тёмную падающую тень.']},
 {h:'Три серых',g:'Три квадрата серого цвета: тёплый, холодный и нейтральный, с подписями, из чего смешан каждый.',lid:'c2-1',ci:1,s:['Нарисуй три квадрата 3×3 см.','Тёплый серый: оранжевый, немного синего, вода или белила.','Холодный серый: синий, немного оранжевого, вода или белила.','Нейтральный: обоих поровну. Карандашами штрихуй два цвета один поверх другого.','Подпиши под каждым квадратом, из чего он.']},
 {h:'Небо прямо сейчас',g:'Полоска неба 4×10 см с переходом цвета от верха к горизонту.',lid:'f2-2',ci:1,s:['Посмотри в окно и сравни небо вверху и у горизонта: у горизонта оно обычно светлее.','Смешай три цвета: верх, середина, горизонт.','Положи их тремя горизонтальными полосами и слегка слей границы.','Подпиши время суток.']},
 {h:'Края на складке',g:'Эскиз складки ткани с одним жёстким и двумя мягкими краями.',lid:'e1-1',ci:2,s:['Сомни полотенце или кусок ткани и поставь под боковой свет.','Найди место, где свет резко граничит с тенью: это жёсткий край.','Найди два места с плавным переходом: это мягкие края.','Нарисуй только эти три места, остальное оставь.','Жёсткий край сделай чёткой границей пятен, мягкие размой водой, пальцем или более лёгким нажимом.']},
 {h:'Три кадра',g:'Три миниатюры 4×6 см одного мотива с разным кадрированием и пометкой, какая лучшая.',lid:'k3-1',ci:1,s:['Выбери мотив: угол комнаты, окно, полку.','Нарисуй три рамки 4×6 см.','В первой положи главное мелко, во второй крупным планом сбоку, третью сделай вертикальной.','В каждой только 2–3 тона.','Обведи лучшую и допиши, чем она сильнее.']},
 {h:'Копия за 10 минут',g:'Тональная миниатюра картины мастера: только большие массы в трёх тонах.',lid:'s1-2',ref:1,s:['Посмотри на картину ниже и нажми на неё, чтобы увидеть схему масс.','Нарисуй рамку тех же пропорций.','Перенеси три тона: светлое, среднее, тёмное, как в схеме.','Никаких лиц, листьев и мелочей.','Прищурься и сравни с картиной.']},
 {h:'Силуэт',g:'Предмет одним тёмным пятном, который можно узнать без всяких деталей.',lid:'v2-1',ci:1,s:['Поставь предмет перед окном: чайник, растение, ножницы.','Смотри только на очертание, не на детали.','Залей форму одним тёмным цветом.','Если не узнаётся, поверни предмет другой стороной и попробуй ещё раз.']},
 {h:'Тёплое и холодное',g:'Светлый предмет, у которого освещённая часть тёплая, а тень холодная.',lid:'l2-2',ci:1,s:['Поставь светлый предмет под тёплую лампу.','Для света смешай цвет с жёлтым или оранжевым.','Для тени добавь синий или фиолетовый, но держи тот же тон, что в натуре.','Положи рядом и проверь: тень не должна быть просто чёрной или серой.']},
 {h:'Ключ дня',g:'Маленький пейзаж по памяти, где все тона в пределах одного ключа.',lid:'v3-1',ci:1,s:['Выбери ключ: светлый (шаги 5–9), средний (3–7) или тёмный (1–5).','Посмотри на шкалу в примере, чтобы не выйти за пределы.','Нарисуй простой пейзаж: небо, земля, дерево.','Проверь, что ни одного тона вне ключа нет.']},
 {h:'Мазок по форме',g:'Шар или яйцо, где мазки идут дугами по форме, как линии на глобусе.',lid:'m2-1',ci:1,s:['Поставь яйцо или мячик под боковой свет.','Нарисуй очертание.','Клади мазки дугами по форме, как меридианы на глобусе.','На свету мазки светлее и короче, в тени темнее.','В примере видна разница: мазки поперёк формы делают её плоской, мазки по форме дают объём.']},
 {h:'Одна гармония',g:'Абстрактная миниатюра из двух соседних цветов и одного маленького пятна противоположного.',lid:'c3-1',ci:2,s:['На цветовом круге выбери два соседних цвета, например синий и бирюзовый.','Акцентом возьми цвет напротив них на круге.','Заполни почти всю рамку пятнами двух соседних цветов.','Одно маленькое пятно акцента поставь не в центре.']},
 {h:'Относительность тона',g:'Три одинаковых серых квадратика на светлом, среднем и тёмном фоне.',lid:'v2-2',ci:1,s:['Сделай три квадрата фона: светлый, средний, тёмный.','Смешай один серый и положи маленький квадратик в центр каждого фона.','Посмотри, как тот же серый кажется разным.','Подпиши, где он выглядит самым светлым.']},
 {h:'Угол стола',g:'Книга или коробка в перспективе, с линией горизонта и точкой схода.',lid:'f1-2',ci:2,s:['Сядь так, чтобы видеть угол книги или коробки.','Проведи горизонт на уровне глаз.','Найди, куда сходятся края предмета, уходящие вглубь: эта точка лежит на горизонте.','Нарисуй коробку, ведя эти края к точке схода.','Сторону в тени затони темнее.']},
 {h:'Воздух',g:'Три полосы холмов, которые удаляются: каждая дальше светлее и холоднее.',lid:'f2-2',ci:1,s:['Проведи три волнистые линии холмов одну над другой.','Нижняя, ближняя полоса самая тёмная и тёплая.','Средняя светлее и чуть синее.','Самая дальняя самая светлая, почти как небо, с мягкими краями.']},
 {h:'Три фактуры',g:'Три квадрата, которые передают гладкое, шероховатое и пушистое.',lid:'m1-2',ci:1,s:['Нарисуй три квадрата 4×4 см.','Гладкое: ровная заливка без следов кисти или штриха.','Шероховатое: сухая кисть, губка или штрих боком карандаша.','Пушистое: короткие мягкие мазки с размытыми краями.','Подпиши, чем сделано каждое.']},
 {h:'Жест человека',g:'Пять быстрых фигур людей, по 2 минуты на каждую.',lid:'f3-2',ci:1,s:['Открой фото людей или смотри в окно.','Поставь таймер на 2 минуты.','Сначала одна линия движения от головы до ног, потом овал головы и простые формы тела.','Без лиц и пальцев.','Пять фигур подряд.']},
 {h:'Самое тёмное и самое светлое',g:'Маленький этюд, где самый сильный контраст стоит в центре внимания.',lid:'v3-2',ci:1,s:['Прищурься и найди в комнате самую светлую точку (окно, лампу, блик) и самую тёмную.','Нарисуй их рядом, как они есть.','Всё остальное сделай средними тонами, без резких контрастов.','Проверь, что взгляд идёт именно туда.']},
 {h:'Цвет в тени',g:'Белая вещь в тени, нарисованная тем цветом, каким она выглядит на самом деле.',lid:'c3-2',ci:1,s:['Поставь белую чашку или лист в тень у окна.','Сравни тень с чистой белой бумагой: она синеватая, сероватая или тёплая?','Смешай именно этот цвет и положи пятно.','Рядом нарисуй освещённую часть. Не бери чистый серый.']},
 {h:'Ритм',g:'Ряд похожих предметов, где каждый немного другой.',lid:'k3-2',ci:1,s:['Поставь 4–5 банок, книг или чашек в ряд.','Нарисуй их простыми формами.','У каждого измени что-то одно: высоту, расстояние, тон или наклон.','Избегай одинаковых промежутков.']},
 {h:'Пять мазков',g:'Простой мотив, изображённый ровно пятью мазками.',lid:'k1-2',ci:1,s:['Выбери простой мотив: дерево, чашку, гору.','Перед каждым мазком подумай, что именно он покажет.','Мазки 1–2: большие массы. Мазки 3–4: тень и форма. Мазок 5: акцент.','Ничего не исправляй, считай мазки.']},
 {h:'Блеск',g:'Ложка или стакан с чётким бликом и тёмным краем рядом.',lid:'l3-2',ci:1,s:['Поставь ложку или стакан под лампу.','Найди самый светлый блик.','Найди рядом самую тёмную полосу: металл и стекло отражают тёмное вокруг.','Нарисуй эти два пятна чётко, остальное средним тоном.','Блик оставь бумагой или поставь белилами в конце.']},
 {h:'Монохром',g:'Предмет в трёх тонах одного цвета.',lid:'v1-1',ci:1,s:['Выбери один тёмный цвет: синий, сепию или другой.','Сделай из него три тона: светлый (много воды или белил), средний и тёмный.','Нарисуй любой предмет только этими тонами.','Сверь со шкалой в примере: тона должны чётко различаться.']},
 {h:'Спасти ошибку',g:'Рисунок, в который встроена нарочная «ошибка» так, что она стала его частью.',lid:'k2-2',ci:1,s:['Поставь на чистый лист любое пятно или линию, не думая.','Посмотри, на что оно похоже: тень, камень, птицу, дерево?','Дорисуй вокруг простой мотив, чтобы пятно стало его частью.','Или уравновесь его другим пятном с противоположной стороны, как в примере.']},
 {h:'Боковой свет',g:'Предмет с чёткой границей между светом и тенью.',lid:'f3-1',ci:1,s:['Поставь коробку или кружку и включи лампу сбоку.','Найди границу, где свет переходит в тень.','Проведи её чётко.','Светлую сторону залей светлым тоном, теневую тёмным. Граница здесь главное.']},
 {h:'Цвет по памяти',g:'Три мазка цветов, которые ты помнишь со вчерашнего дня, с подписями.',lid:'c1-1',ci:1,s:['Вспомни вчерашнее небо, улицу или чью-то одежду.','Определи три вещи: светлый цвет или тёмный, какой оттенок, яркий или приглушённый.','Смешай цвет и положи мазок.','Добавь ещё два цвета из того же воспоминания и подпиши, что это.']},
 {h:'Нотан с фото',g:'Двухтоновый эскиз с любого фото: только бумага и одно тёмное пятно.',lid:'v2-1',ref:1,s:['Посмотри на пример ниже: нажми на картину, чтобы увидеть её схему масс.','Открой любое фото в телефоне.','Прищурься и решай: что будет бумагой, а что тёмным.','Нарисуй рамку и залей всё тёмное одним пятном.']},
 {h:'Свободный этюд',g:'Быстрый этюд того, что сейчас перед тобой, ровно за 10 минут.',lid:'s2-1',ci:1,s:['Поставь таймер на 10 минут.','1 минута: рамка и большие массы.','5 минут: три тона.','3 минуты: цвет или главные края.','1 минута: один акцент. Остановись, когда зазвонит таймер.']}];

function dailyFig(D){const L=LS[D.lid];if(!L)return '';
 if(D.ref&&L.ref)return '<div class="dfig"><p class="dcap">Пример: картина и её схема масс</p><div class="ref">'+picHtml(L.id,L.ref)+'</div></div>';
 const c=(L.learn||[])[D.ci];if(!c||!c.svg)return '';return '<div class="dfig"><p class="dcap">Пример из урока «'+esc(L.t)+'»: '+esc(c.h||'')+'</p>'+fig(c.svg)+'</div>'}
const today=()=>fmt(new Date());
const dayNum=()=>+today().replace(/-/g,'');
const dailyIdx=()=>{const qd=new URLSearchParams(location.search).get('d');if(qd)return +qd;const d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)%DAILY.length};
const dailyDone=()=>!!(S.dd&&S.dd[today()]);
const dailyStreak=()=>{const set=S.dd||{},d=new Date();if(!set[fmt(d)])d.setDate(d.getDate()-1);let n=0;while(set[fmt(d)]){n++;d.setDate(d.getDate()-1)}return n};
function dailyText(){const d=DAILY[dailyIdx()];return 'Этюд дня (10 минут): «'+d.h+'»\n\nЧто должно получиться: '+d.g+'\n\nШаги:\n'+d.s.map((x,i)=>(i+1)+'. '+x).join('\n')+'\n\nПросьба: я прикладываю фото этюда, цветное и чёрно-белое. Оцени, что получилось, и дай один совет на завтра. На чёрно-белом фото проверь, читаются ли светлые, средние и тёмные массы.'}
const shareText=lid=>lid==='daily'?dailyText():exText(LS[lid]);
function dailyCard(){const h=DAILY[dailyIdx()].h,dn=dailyDone(),st=dailyStreak();
 return '<button class="daily'+(dn?' dn':'')+'" data-a="tab" data-v="daily"><span class="lbl">Этюд дня · 10 мин'+(st?' · '+st+' '+plural(st,'день','дня','дней')+' подряд':'')+'</span><b>'+esc(h)+'</b><small>'+(dn?'Сегодня сделано. Можно добавить фото.':'Короткое задание, чтобы рисовать каждый день')+'</small></button>'}
function dailyView(){const D=DAILY[dailyIdx()],h=D.h,L=LS[D.lid],dn=dailyDone(),st=dailyStreak();
 let h2='<button class="back" data-a="tab" data-v="home">'+I.back+'Главная</button><div style="margin-top:14px"><span class="tag">Этюд дня · 10 мин</span></div><h2 style="margin-bottom:10px">'+esc(h)+'</h2><button class="cpy" data-a="excopy" data-v="daily">'+I.copy+'<span>Скопировать задание</span></button><div class="dgoal"><b>Что должно получиться</b><p>'+esc(D.g)+'</p></div>';
 h2+=dailyFig(D);
 h2+='<p style="font-weight:900;margin:14px 0 0">Шаги</p><ol class="steps tx">'+D.s.map(x=>'<li>'+inl(x)+'</li>').join('')+'</ol>';
 if(L)h2+='<button class="btn g s" data-a="dtheory" data-v="'+L.id+'">Теория к заданию: «'+esc(L.t)+'»</button>';
 h2+='<p class="note">Материал любой. Завтра будет новое задание.'+(st?' Этюдов подряд: '+st+'.':'')+'</p>';
 h2+='<button class="btn" data-a="ddone"'+(dn?' disabled':'')+'>'+(dn?'Сегодня сделано':'Сделано')+'</button>';
 h2+=aiBox('daily');
 h2+='<h3 class="phh">'+I.cam+'Фото этюдов</h3><div class="phbox" id="phbox-daily">'+phBlock('daily')+'</div>';
 return h2+tabs()}
function dailyDoneNow(){if(!S.dd)S.dd={};const d=today();if(S.dd[d])return;S.dd[d]=1;const ks=Object.keys(S.dd).sort();while(ks.length>400)delete S.dd[ks.shift()];
 if(!S.days.includes(d)){S.days.push(d);if(S.days.length>400)S.days.shift()}
 S.log.unshift({ts:now(),k:'daily',s:null,lid:null,t:'Этюд дня: '+DAILY[dailyIdx()].h,n:0,ok:0,xp:0});if(S.log.length>200)S.log.length=200;
 save();render();toast('Этюд дня засчитан')}
const attLabel=(lid,a)=>lid==='daily'?new Date(+String(a.n).slice(0,4),+String(a.n).slice(4,6)-1,+String(a.n).slice(6,8)).toLocaleDateString((window.__lang==='ru'?'ru-RU':'uk-UA'),{day:'numeric',month:'long'}):'Попытка '+a.n;
const PHBA={};
function baBlock(lid,c){if(!c.att||c.att.length<2)return '';const bw=!!PHBA[lid],a0=c.att[0],a1=c.att[c.att.length-1];
 const pf=a=>a.files.find(f=>f.bw===bw)||a.files[0];
 const fig=(a,lab)=>{const f=pf(a);return '<figure><button class="thb" data-a="phview" data-v="'+lid+'" data-p="'+esc(f.path)+'" aria-label="Открыть фото">'+(f.turl?'<img src="'+esc(f.turl)+'" alt="">':'')+'</button><figcaption><b>'+lab+'</b> '+esc(attLabel(lid,a))+'</figcaption></figure>'};
 return '<div class="ba"><div class="bah"><b>До и после</b><button class="lnk" data-a="phba" data-v="'+lid+'">'+(bw?'Показать цветные':'Показать чёрно-белые')+'</button></div><div class="bag">'+fig(a0,'До:')+fig(a1,'После:')+'</div></div>'}
function attCk(lid,a){if(lid==='daily')return '';const L=LS[lid],ch=L&&L.ex&&L.ex.check;if(!ch)return '';const ck=((S.ck||{})[lid]||{})[a.n];if(!ck||!ck.length)return '';
 return '<p class="note atck">Проверь себя: '+ck.length+' из '+ch.length+'</p><ul class="atckl">'+ck.filter(i=>ch[i]).map(i=>'<li>'+inl(ch[i])+'</li>').join('')+'</ul>'}

// ---------- редактор фото: поворот і обрізка (ЧБ-двійник змінюється так само) ----------
let ED=null,edDragAt=0;
function edCanvas(img,r,c){const W0=img.naturalWidth||img.width,H0=img.naturalHeight||img.height,RW=r%2?H0:W0,RH=r%2?W0:H0;
 const rot=document.createElement('canvas');rot.width=RW;rot.height=RH;const x=rot.getContext('2d');x.translate(RW/2,RH/2);x.rotate(r*Math.PI/2);x.drawImage(img,-W0/2,-H0/2,W0,H0);
 if(!c||(c.x<=0&&c.y<=0&&c.w>=1&&c.h>=1))return rot;
 const sx=Math.round(c.x*RW),sy=Math.round(c.y*RH),sw=Math.max(1,Math.round(c.w*RW)),sh=Math.max(1,Math.round(c.h*RH));
 const out=document.createElement('canvas');out.width=sw;out.height=sh;out.getContext('2d').drawImage(rot,sx,sy,sw,sh,0,0,sw,sh);return out}
async function phEditor(lid,path){const x=phFile(lid,path);if(!x)return;
 const d=overlay('<div class="grab"></div><h2>Повернуть или обрезать</h2><p class="mut" style="margin:6px 0 4px">Потяни рамку или её жёлтые углы. Чёрно-белый двойник изменится так же.</p><div class="edwrap"><div class="edw" id="edw"><p class="note">Загружаю…</p></div></div>'+
  '<div class="edtools"><button class="btn g s" data-a="edrot" data-v="l">↺ Влево</button><button class="btn g s" data-a="edrot" data-v="r">↻ Вправо</button><button class="btn g s" data-a="edreset">Без обрезки</button></div>'+
  '<div class="phact"><button class="btn" data-a="edsave" disabled>Сохранить</button><button class="btn g s" data-a="ovclose">Отмена</button></div>');
 try{const {data,error}=await SBX.storage.from(PHB).download(path);if(error)throw error;const img=await loadImg(data);
  const k=Math.min(1,1000/Math.max(img.naturalWidth,img.naturalHeight));const sm=document.createElement('canvas');sm.width=Math.round(img.naturalWidth*k);sm.height=Math.round(img.naturalHeight*k);sm.getContext('2d').drawImage(img,0,0,sm.width,sm.height);
  ED={lid,path,src:sm,r:0,c:{x:0,y:0,w:1,h:1}};
  const w=d.querySelector('#edw');w.innerHTML='<canvas id="edc"></canvas><div class="edbox" id="edbox" data-h="m" role="group" aria-label="Рамка обрезки"><i data-h="nw" role="button" aria-label="Левый верхний угол"></i><i data-h="ne" role="button" aria-label="Правый верхний угол"></i><i data-h="sw" role="button" aria-label="Левый нижний угол"></i><i data-h="se" role="button" aria-label="Правый нижний угол"></i></div>';
  d.querySelector('[data-a="edsave"]').disabled=false;edDraw();edBind(w)}
 catch(e){const w=d.querySelector('#edw');if(w)w.innerHTML='<p class="note">Не удалось открыть фото для редактирования.</p>'}}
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
 btn.disabled=true;btn.textContent='Сохраняю…';
 try{const a=x.a,base0=x.f.name.replace(/(-bw)?\.jpg$/,''),colN=base0+'.jpg',bwN=base0+'-bw.jpg';
  const col=a.files.find(f=>f.name===colN),bw=a.files.find(f=>f.name===bwN);
  const src=col||bw;const {data,error}=await SBX.storage.from(PHB).download(src.path);if(error)throw error;const img=await loadImg(data);
  const ed=edCanvas(img,r,c),nb=base0.split('-')[0]+'-'+Math.random().toString(36).slice(2,8),dir=phRoot(lid)+'/'+a.n+'/';
  const put=async(name,grey)=>{const big=await toJpeg(ed,1600,grey),sm=await toJpeg(ed,360,grey);let q=await SBX.storage.from(PHB).upload(dir+name,big,{contentType:'image/jpeg'});if(q.error)throw q.error;q=await SBX.storage.from(PHB).upload(dir+'t/'+name,sm,{contentType:'image/jpeg'});if(q.error)throw q.error};
  if(col)await put(nb+'.jpg',false);
  if(bw||!col)await put(nb+'-bw.jpg',true);
  const old=[];[col,bw].forEach(f=>{if(f)old.push(f.path,f.tpath)});
  const rm=await SBX.storage.from(PHB).remove(old);if(rm.error)toast('Новое фото сохранено, но старое не удалось убрать');
  ED=null;closeOv();delete PH[lid].loading;await phLoad(lid);toast(col&&bw?'Фото и его чёрно-белый двойник изменены':'Фото изменено')}
 catch(e){btn.disabled=false;btn.textContent='Не удалось. Попробовать ещё раз'}}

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
