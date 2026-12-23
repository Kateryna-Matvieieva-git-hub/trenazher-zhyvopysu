// Вхід: без реєстрації. Акаунти додає адміністратор (див. supabase/README.md).
(function(){
const app=document.getElementById('app');
// Мова: uk або ru. Береться з акаунта (user_metadata.lang), до входу — з цього пристрою.
const CUR=window.PT_LANG==='ru'?'ru':'uk';document.documentElement.lang=CUR;document.title='Тренажёр по живописи';
const TRN=new Set(['g.js','media.js','c-val.js','c-col.js','c-lig.js','c-frm.js','c-edg.js','c-cmp.js','c-mrk.js','c-mst.js','app.js']);
const src=n=>CUR==='ru'&&TRN.has(n)?n.replace(/\.js$/,'.ru.js'):n;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const SCRIPTS=['g.js','media.js','c-val.js','c-col.js','c-lig.js','c-frm.js','c-edg.js','c-cmp.js','c-mrk.js','c-mst.js','imgs.js','app.js'];
function load(i){if(i>=SCRIPTS.length)return;const s=document.createElement('script');s.src=src(SCRIPTS[i])+(window.PT_V?'?v='+window.PT_V:'');s.onload=()=>load(i+1);s.onerror=()=>{app.innerHTML='<p class="mut">Не удалось загрузить '+esc(SCRIPTS[i])+'. Обнови страницу.</p>'};document.body.appendChild(s)}
const MSG={'Invalid login credentials':'Неверная почта или пароль.','Email not confirmed':'Почта ещё не подтверждена. Напиши администратору.','Signups not allowed for this instance':'Этот аккаунт ещё не добавлен. Напиши администратору.'};
const tr=m=>MSG[m]||(/not allowed|allowlist|дозвол/i.test(m)?'Этот аккаунт ещё не добавлен. Напиши администратору.':m);
function loginView(err){
 app.innerHTML='<div class="login"><div class="lg-logo">'+
 '<svg viewBox="0 0 300 130" width="300" height="130" aria-hidden="true"><rect x="150" y="6" width="96" height="96" fill="#1f4ea8" transform="rotate(-12 198 54)"/><rect x="40" y="38" width="78" height="78" fill="#c4231a" transform="rotate(18 79 77)"/><circle cx="262" cy="104" r="20" fill="#f2c230"/><rect x="-10" y="70" width="330" height="12" fill="currentColor" transform="rotate(-12 150 76)"/><rect x="14" y="10" width="90" height="2" fill="currentColor" transform="rotate(30 59 11)"/><rect x="128" y="104" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" transform="rotate(-12 141 117)"/></svg></div>'+
 '<h1 class="lg-h">Тренажёр по живописи</h1><p class="mut lg-p">Войди, чтобы продолжить обучение.</p>'+
 (err?'<p class="lg-err" role="alert">'+esc(err)+'</p>':'')+
 (window.SB_GOOGLE?'<button class="lg-g" id="g"><svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.5l6.7-6.7C35.6 2.4 30.2 0 24 0 14.6 0 6.6 5.4 2.7 13.2l7.8 6C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4.1 7.1-10.1 7.1-17.5z"/><path fill="#FBBC05" d="M10.5 28.8c-.5-1.5-.8-3.1-.8-4.8s.3-3.3.8-4.8l-7.8-6C1 16.5 0 20.1 0 24s1 7.5 2.7 10.8l7.8-6z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.5-5.8c-2.1 1.4-4.8 2.3-8.4 2.3-6.3 0-11.6-4.1-13.5-9.7l-7.8 6C6.6 42.6 14.6 48 24 48z"/></svg>Войти через Google</button><div class="lg-or"><span>или</span></div>':'')+
 '<form id="f" class="lg-f"><label>Почта<input type="email" name="e" autocomplete="email" required></label><label>Пароль<input type="password" name="p" autocomplete="current-password" required></label><button class="btn" type="submit">Войти</button></form>'+
 '<p class="note lg-n">Аккаунты создаёт администратор. Если доступа ещё нет, напиши администратору.</p></div>';
 const g=document.getElementById('g');if(g)g.onclick=async()=>{const {error}=await sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+location.pathname}});if(error)loginView(tr(error.message))};
 document.getElementById('f').onsubmit=async e=>{e.preventDefault();const fd=new FormData(e.target);const b=e.target.querySelector('button');b.disabled=true;b.textContent='Вхожу…';
  const {error}=await sb.auth.signInWithPassword({email:fd.get('e').trim(),password:fd.get('p')});if(error)loginView(tr(error.message))};
}
if(!window.SB_URL||!window.SB_KEY||!window.supabase){app.innerHTML='<p class="mut">Сайт ещё не подключён к Supabase: заполни config.js.</p>';return}
const sb=window.supabase.createClient(window.SB_URL,window.SB_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
window.__sb=sb;let started=false;
function setLocal(l){try{localStorage.setItem('pt-lang',l)}catch(e){}}
window.__lang=CUR;window.__setLang=async l=>{if(l!=='ru')l='uk';const {error}=await sb.auth.updateUser({data:{lang:l}});if(error){alert(error.message);return}setLocal(l);location.reload()};
function start(session){if(started)return;started=true;window.__uid=session.user.id;window.__email=session.user.email||'';app.innerHTML='<p class="mut">Загружаю тренажёр…</p>';
 sb.auth.getUser().then(({data})=>data&&data.user?data.user:session.user,()=>session.user).then(u=>{const l=(u.user_metadata&&u.user_metadata.lang)==='ru'?'ru':'uk';setLocal(l);if(l!==CUR){location.reload();return}load(0)})}
// помилка з редиректу Google (напр., акаунт не в списку дозволених)
const hp=new URLSearchParams(location.hash.slice(1)+'&'+location.search.slice(1));const herr=hp.get('error_description');
sb.auth.onAuthStateChange((ev,session)=>{if(session&&session.user)start(session);else if(ev==='SIGNED_OUT')location.reload()});
sb.auth.getSession().then(({data})=>{if(data.session)start(data.session);else loginView(herr?tr(herr.replace(/\+/g,' ')):'')});
})();
