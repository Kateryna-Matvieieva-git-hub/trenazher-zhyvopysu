// Генератори схем (SVG). Схеми лежать на світлому «аркуші» в обох темах, тож кольори тут фіксовані.
(function(){
const hx=h=>{h=h.replace('#','');if(h.length===3)h=h.split('').map(c=>c+c).join('');return[0,2,4].map(i=>parseInt(h.slice(i,i+2),16))};
const toHex=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
const mix=(a,b,t)=>{const x=hx(a),y=hx(b);return toHex(x.map((v,i)=>v+(y[i]-v)*t))};
const lin=v=>{v/=255;return v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4)};
const Y=h=>{const[r,g,b]=hx(h);return .2126*lin(r)+.7152*lin(g)+.0722*lin(b)};
const Lstar=h=>{const y=Y(h);return y>.008856?116*Math.cbrt(y)-16:903.3*y};
// крок тону 1 (чорний) … 9 (білий)
const step=h=>Math.max(1,Math.min(9,Math.round(Lstar(h)/12.5)+1));
const greyL=L=>{const y=L>8?Math.pow((L+16)/116,3):L/903.3;const v=y<=.0031308?12.92*y:1.055*Math.pow(y,1/2.4)-.055;return toHex([v*255,v*255,v*255])};
const grey=s=>greyL((s-1)*12.5);
const lab=h=>{const[r,g,b]=hx(h).map(lin);let x=(r*.4124+g*.3576+b*.1805)/.95047,y=r*.2126+g*.7152+b*.0722,z=(r*.0193+g*.1192+b*.9505)/1.08883;const f=t=>t>.008856?Math.cbrt(t):7.787*t+16/116;x=f(x);y=f(y);z=f(z);return[116*y-16,500*(x-y),200*(y-z)]};
const dE=(a,b)=>{const p=lab(a),q=lab(b);return Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2])};
const hsl=(h,s,l)=>{s/=100;l/=100;const k=n=>(n+h/30)%12,a=s*Math.min(l,1-l),f=n=>l-a*Math.max(-1,Math.min(k(n)-3,Math.min(9-k(n),1)));return toHex([f(0)*255,f(8)*255,f(4)*255])};
const toHsl=h=>{let[r,g,b]=hx(h).map(v=>v/255);const mx=Math.max(r,g,b),mn=Math.min(r,g,b);let H=0,S=0;const L=(mx+mn)/2;if(mx!==mn){const d=mx-mn;S=L>.5?d/(2-mx-mn):d/(mx+mn);H=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;H*=60}return[Math.round(H),Math.round(S*100),Math.round(L*100)]};
let uid=0;const nid=p=>p+(++uid);
const svg=(vb,inner,lbl)=>'<svg viewBox="'+vb+'" role="img"'+(lbl?' aria-label="'+lbl+'"':'')+' xmlns="http://www.w3.org/2000/svg">'+inner+'</svg>';
const T=(x,y,s,o)=>'<text x="'+x+'" y="'+y+'" font-size="'+((o&&o.fs)||12)+'" fill="'+((o&&o.f)||'#2a2a33')+'" text-anchor="'+((o&&o.a)||'middle')+'" font-family="Nunito,system-ui,sans-serif" font-weight="'+((o&&o.w)||700)+'">'+s+'</text>';
const PAPER='#f6f4ef';

// 9-ступенева шкала тону
function scale(o){o=o||{};const n=9,w=380/n;let s='';for(let i=1;i<=n;i++){const x=10+(i-1)*w;s+='<rect x="'+x+'" y="10" width="'+w+'" height="46" fill="'+grey(i)+'" stroke="'+(o.mark===i?'#e8590c':'#00000026')+'" stroke-width="'+(o.mark===i?4:1)+'"'+(o.hot?' class="hs" data-k="'+i+'"':'')+'/>';if(o.nums!==false)s+=T(x+w/2,74,i,{fs:13})}
 if(o.lbl!==false){s+=T(12,92,'чорний',{a:'start',fs:11,f:'#666'})+T(388,92,'білий',{a:'end',fs:11,f:'#666'})+T(200,92,'середній',{fs:11,f:'#666'})}
 return svg('0 0 400 98',s,'Шкала тону з 9 кроків')}

// куля зі світлотінню. ang — звідки світло (градуси, 135 = зліва зверху)
function sphere(o){o=o||{};const a=(o.ang==null?135:o.ang)*Math.PI/180,dx=Math.cos(a),dy=-Math.sin(a);
 const cx=200,cy=96,r=56,gy=152,col=o.col||'#d8822f',warm=o.warm,ground=o.ground||'#d9d2c4';
 const lit=warm?mix(col,'#fff2c8',.35):mix(col,'#ffffff',.22),half=col,shd=warm?mix(mix(col,'#1d2a5a',.45),'#000',.25):mix(col,'#000',.55),refl=mix(shd,ground,.35);
 const g1=nid('g'),g2=nid('g'),g3=nid('g'),bl=nid('b');
 let s='<defs><radialGradient id="'+g1+'" cx="'+(.5+dx*.28)+'" cy="'+(.5+dy*.28)+'" r=".78"><stop offset="0" stop-color="'+lit+'"/><stop offset=".42" stop-color="'+half+'"/><stop offset=".64" stop-color="'+mix(half,shd,.75)+'"/><stop offset=".74" stop-color="'+shd+'"/><stop offset="1" stop-color="'+shd+'"/></radialGradient>'+
 '<linearGradient id="'+g2+'" x1="'+(.5+dx*.5)+'" y1="'+(.5+dy*.5)+'" x2="'+(.5-dx*.5)+'" y2="'+(.5-dy*.5)+'"><stop offset="0" stop-color="'+refl+'" stop-opacity="0"/><stop offset=".8" stop-color="'+refl+'" stop-opacity="0"/><stop offset="1" stop-color="'+refl+'" stop-opacity=".85"/></linearGradient>'+
 '<radialGradient id="'+g3+'"><stop offset="0" stop-color="'+(warm?'#2c3350':'#3a3530')+'" stop-opacity=".75"/><stop offset=".7" stop-color="'+(warm?'#2c3350':'#3a3530')+'" stop-opacity=".45"/><stop offset="1" stop-color="'+(warm?'#2c3350':'#3a3530')+'" stop-opacity="0"/></radialGradient>'+
 '<filter id="'+bl+'"><feGaussianBlur stdDeviation="2.2"/></filter></defs>';
 s+='<rect width="400" height="200" fill="'+(o.bg||'#ece7dd')+'"/><rect y="'+(gy-22)+'" width="400" height="'+(222-gy)+'" fill="'+ground+'"/>';
 const sx=cx-dx*78;if(o.noCast!==true)s+='<ellipse cx="'+sx+'" cy="'+(gy-2)+'" rx="'+(70+Math.abs(dx)*30)+'" ry="13" fill="url(#'+g3+')"/>';
 s+='<ellipse cx="'+cx+'" cy="'+(gy-3)+'" rx="26" ry="5" fill="'+(warm?'#1e2338':'#24201c')+'" opacity=".8" filter="url(#'+bl+')"/>';
 s+='<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="url(#'+g1+')"/><circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="url(#'+g2+')"/>';
 if(o.noHl!==true)s+='<ellipse cx="'+(cx+dx*r*.52)+'" cy="'+(cy+dy*r*.52)+'" rx="7" ry="5" fill="#fff" opacity=".9" filter="url(#'+bl+')"/>';
 const P={hl:[cx+dx*r*.52,cy+dy*r*.52],light:[cx+dx*r*.18,cy+dy*r*.18],core:[cx-dx*r*.5,cy-dy*r*.5],refl:[cx-dx*r*.88,cy-dy*r*.88],cast:[sx-dx*30,gy-2],occl:[cx,gy-3]};
 if(o.labels){const L=[['hl','Блік'],['light','Світло'],['core','Власна тінь'],['refl','Рефлекс'],['cast','Падаюча тінь'],['occl','Оклюзійна тінь']].filter(x=>!o.only||o.only.includes(x[0]));
  const used={L:[],R:[]};
  for(const[k,t]of L){const p=P[k];let left=k==='occl'?dx>0?false:true:p[0]<cx;if(k==='occl')left=!(sx<cx);let ty=k==='cast'?176:k==='occl'?190:p[1];
   const side=left?used.L:used.R;while(side.some(v=>Math.abs(v-ty)<15))ty+=15;side.push(ty);
   const ex=left?102:298;s+='<path d="M'+p[0]+' '+p[1]+'L'+ex+' '+ty+'" stroke="#2a2a33" stroke-width="1.1" fill="none"/><circle cx="'+p[0]+'" cy="'+p[1]+'" r="2.6" fill="#2a2a33"/>'+T(left?ex-4:ex+4,ty+4,t,{a:left?'end':'start',fs:12})}}
 if(o.arrow!==false&&o.lightArrow){const lx=cx+dx*150,ly=Math.max(14,cy+dy*150);s+='<circle cx="'+lx+'" cy="'+ly+'" r="11" fill="#ffd43b" stroke="#e8a317" stroke-width="2"/>'}
 if(o.hot){const H={cast:'<ellipse cx="'+(sx-dx*20)+'" cy="'+(gy-2)+'" rx="48" ry="11"',occl:'<ellipse cx="'+cx+'" cy="'+(gy-3)+'" rx="22" ry="5"',light:'<circle cx="'+P.light[0]+'" cy="'+P.light[1]+'" r="17"',core:'<circle cx="'+P.core[0]+'" cy="'+P.core[1]+'" r="12"',refl:'<circle cx="'+P.refl[0]+'" cy="'+P.refl[1]+'" r="7"',hl:'<circle cx="'+P.hl[0]+'" cy="'+P.hl[1]+'" r="8"'};
  for(const k of(o.hot===true?['cast','occl','light','core','refl','hl']:o.hot))s+=H[k]+' class="hs ov" data-k="'+k+'" fill="#fff" fill-opacity="0" stroke="#1d3fbf" stroke-width="1.6" stroke-dasharray="4 3"/>'}
 return svg('0 0 400 200',s,'Куля, освітлена з одного боку')}

// джерело світла: куля + варіанти позицій лампи для вибору
function lamps(o){let s='';const pos={tl:[60,30],t:[200,18],tr:[340,30],l:[30,100],r:[370,100]};for(const k in pos){const[x,y]=pos[k];s+='<g class="hs" data-k="'+k+'"><circle cx="'+x+'" cy="'+y+'" r="14" fill="#fff8d6" stroke="#b08900" stroke-width="2"/>'+T(x,y+4,'?',{fs:13,f:'#8a6d00'})+'</g>'}
 return sphere(Object.assign({},o,{labels:false})).replace('</svg>',s+'</svg>')}

// перспектива: коробка з однією чи двома точками сходу
function cube(o){o=o||{};const hy=o.hy||62;let s='<rect width="400" height="200" fill="#ece7dd"/><line x1="0" y1="'+hy+'" x2="400" y2="'+hy+'" stroke="#c2255c" stroke-width="1.6"/>'+T(6,hy-6,'лінія горизонту',{a:'start',fs:11,f:'#c2255c'});
 const ln=(a,b,d)=>'<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+(d?'#8c8c96':'#2a2a33')+'" stroke-width="'+(d?1:2.2)+'"'+(d?' stroke-dasharray="4 4"':'')+'/>';
 const at=(p,v,t)=>[p[0]+(v[0]-p[0])*t,p[1]+(v[1]-p[1])*t];
 if((o.vp||1)===1){const V=[o.vx||200,hy],f=[[140,120],[250,120],[250,180],[140,180]],k=.32,b=f.map(p=>at(p,V,k));
  if(o.lines!==false)f.forEach(p=>s+=ln(p,V,1));
  const top=hy<120;s+='<polygon points="'+[f[0],f[1],b[1],b[0]].map(p=>p.join(',')).join(' ')+'" fill="'+(top?'#f2e3c4':'#c9b48e')+'"/>';
  const sideR=V[0]>250,sideL=V[0]<140;if(sideR)s+='<polygon points="'+[f[1],b[1],b[2],f[2]].map(p=>p.join(',')).join(' ')+'" fill="#a98a5b"/>';if(sideL)s+='<polygon points="'+[f[0],b[0],b[3],f[3]].map(p=>p.join(',')).join(' ')+'" fill="#a98a5b"/>';
  s+='<rect x="140" y="120" width="110" height="60" fill="#d9bf8f" stroke="#2a2a33" stroke-width="2.2"/>'+ln(f[0],b[0])+ln(f[1],b[1])+ln(b[0],b[1]);
  s+='<circle cx="'+V[0]+'" cy="'+V[1]+'" r="5" fill="#c2255c"'+(o.hot?' class="hs" data-k="vp"':'')+'/>'+T(Math.min(Math.max(V[0],40),360),V[1]-10,'точка сходу',{fs:11,f:'#c2255c'})}
 else{const A=[10,hy],B=[390,hy],e1=[200,112],e2=[200,182];const r1=at(e1,B,.32),r2=at(e2,B,.32),l1=at(e1,A,.3),l2=at(e2,A,.3);
  if(o.lines!==false)[e1,e2,r1,r2,l1,l2].forEach(p=>{s+=ln(p,A,1)+ln(p,B,1)});
  // верхня грань: перетин ліній l1→B і r1→A
  const X=(p1,p2,p3,p4)=>{const d=(p1[0]-p2[0])*(p3[1]-p4[1])-(p1[1]-p2[1])*(p3[0]-p4[0]);const t=((p1[0]-p3[0])*(p3[1]-p4[1])-(p1[1]-p3[1])*(p3[0]-p4[0]))/d;return[p1[0]+t*(p2[0]-p1[0]),p1[1]+t*(p2[1]-p1[1])]};
  const bk=X(l1,B,r1,A);s+='<polygon points="'+[e1,r1,bk,l1].map(p=>p.join(',')).join(' ')+'" fill="#f2e3c4" stroke="#2a2a33" stroke-width="2"/>';
  s+='<polygon points="'+[l1,e1,e2,l2].map(p=>p.join(',')).join(' ')+'" fill="#d9bf8f" stroke="#2a2a33" stroke-width="2.2"/><polygon points="'+[e1,r1,r2,e2].map(p=>p.join(',')).join(' ')+'" fill="#a98a5b" stroke="#2a2a33" stroke-width="2.2"/>';
  s+='<circle cx="'+A[0]+'" cy="'+A[1]+'" r="5" fill="#c2255c"/><circle cx="'+B[0]+'" cy="'+B[1]+'" r="5" fill="#c2255c"/>'+T(14,hy+18,'ТС 1',{a:'start',fs:11,f:'#c2255c'})+T(386,hy+18,'ТС 2',{a:'end',fs:11,f:'#c2255c'})}
 return svg('0 0 400 200',s,'Коробка в перспективі')}

// колірне коло з 12 секторів
const WHEEL=['#f5d000','#f8a700','#f57c00','#e8481c','#d42a2a','#b0246b','#7b2d8e','#4a3a9c','#2346a8','#0f7f9a','#239146','#8dbb22'];
const WN=['жовтий','жовто-помаранчевий','помаранчевий','червоно-помаранчевий','червоний','червоно-фіолетовий','фіолетовий','синьо-фіолетовий','синій','синьо-зелений','зелений','жовто-зелений'];
function wheel(o){o=o||{};let s='';const cx=200,cy=100,R=88,r=46;for(let i=0;i<12;i++){const a0=(i*30-105)*Math.PI/180,a1=((i+1)*30-105)*Math.PI/180;const p=(a,rr)=>(cx+Math.cos(a)*rr).toFixed(1)+','+(cy+Math.sin(a)*rr).toFixed(1);
  const on=o.mark&&o.mark.includes(i),dim=o.mark&&!on&&o.dim;s+='<path d="M'+p(a0,r)+' L'+p(a0,R)+' A'+R+' '+R+' 0 0 1 '+p(a1,R)+' L'+p(a1,r)+' A'+r+' '+r+' 0 0 0 '+p(a0,r)+'Z" fill="'+WHEEL[i]+'" opacity="'+(dim?.25:1)+'" stroke="'+(on?'#111':PAPER)+'" stroke-width="'+(on?3:1.5)+'"'+(o.hot?' class="hs" data-k="'+i+'"':'')+'/>'}
 if(o.pair){const m=a=>[(cx+Math.cos((a*30-90)*Math.PI/180)*(r-6)),(cy+Math.sin((a*30-90)*Math.PI/180)*(r-6))];const[x1,y1]=m(o.pair[0]),[x2,y2]=m(o.pair[1]);s+='<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="#2a2a33" stroke-width="2.4"/><circle cx="'+x1+'" cy="'+y1+'" r="4" fill="#2a2a33"/><circle cx="'+x2+'" cy="'+y2+'" r="4" fill="#2a2a33"/>'}
 if(o.warm){s+=T(330,60,'теплі',{fs:14,f:'#d9480f'})+T(70,150,'холодні',{fs:14,f:'#1c5fa8'})+'<line x1="174" y1="2" x2="226" y2="198" stroke="#555" stroke-width="1.5" stroke-dasharray="5 5"/>'}
 if(o.center)s+=T(cx,cy+4,o.center,{fs:12});
 return svg('0 0 400 200',s,'Колірне коло')}

// ряд зразків кольору
function sw(list,o){o=o||{};const n=list.length,W=400,g=10,w=(W-g*(n+1))/n,h=o.h||64;let s='';list.forEach((c,i)=>{const col=typeof c==='string'?c:c.c,l=typeof c==='string'?'':c.l||'';const x=g+i*(w+g);s+='<rect x="'+x+'" y="8" width="'+w+'" height="'+h+'" rx="8" fill="'+col+'" stroke="#00000022"'+(o.hot?' class="hs" data-k="'+i+'"':'')+'/>';if(l)s+=T(x+w/2,h+26,l,{fs:Math.min(12,w/5)})});
 return svg('0 0 400 '+(h+(list.some(c=>c.l)?36:16)),s,'Зразки кольору')}

// мініатюра композиції. shapes: ['r',x,y,w,h,fill] ['c',cx,cy,r,fill] ['p','x,y x,y',fill] ['l',x1,y1,x2,y2,stroke]; кадр 0..160 × 0..110
function thumb(sh,o){o=o||{};const W=o.w||160,H=o.h||110;let s='<rect width="'+W+'" height="'+H+'" fill="'+(o.bg||'#e9e3d6')+'"/>';
 for(const a of sh){if(a[0]==='r')s+='<rect x="'+a[1]+'" y="'+a[2]+'" width="'+a[3]+'" height="'+a[4]+'" fill="'+a[5]+'"/>';else if(a[0]==='c')s+='<circle cx="'+a[1]+'" cy="'+a[2]+'" r="'+a[3]+'" fill="'+a[4]+'"/>';else if(a[0]==='p')s+='<polygon points="'+a[1]+'" fill="'+a[2]+'"/>';else if(a[0]==='l')s+='<line x1="'+a[1]+'" y1="'+a[2]+'" x2="'+a[3]+'" y2="'+a[4]+'" stroke="'+(a[5]||'#333')+'" stroke-width="'+(a[6]||2)+'" stroke-linecap="round"/>';else if(a[0]==='e')s+='<ellipse cx="'+a[1]+'" cy="'+a[2]+'" rx="'+a[3]+'" ry="'+a[4]+'" fill="'+a[5]+'"/>'}
 if(o.thirds)for(const t of[1,2])s+='<line x1="'+W*t/3+'" y1="0" x2="'+W*t/3+'" y2="'+H+'" stroke="#c2255c" stroke-width="1" stroke-dasharray="3 3"/><line x1="0" y1="'+H*t/3+'" x2="'+W+'" y2="'+H*t/3+'" stroke="#c2255c" stroke-width="1" stroke-dasharray="3 3"/>';
 s+='<rect width="'+W+'" height="'+H+'" fill="none" stroke="#2a2a33" stroke-width="2"/>';
 return svg('0 0 '+W+' '+H,s,o.lbl||'Ескіз композиції')}

// три види країв
function edges(o){o=o||{};const g=nid('g'),f=nid('f');let s='<defs><linearGradient id="'+g+'"><stop offset="0" stop-color="#2a3a66"/><stop offset="1" stop-color="#e9e3d6"/></linearGradient><filter id="'+f+'"><feGaussianBlur stdDeviation="7"/></filter></defs><rect width="400" height="150" fill="#e9e3d6"/>';
 s+='<rect x="20" y="20" width="60" height="90" fill="#2a3a66"/>';
 s+='<rect x="150" y="20" width="60" height="90" fill="#2a3a66" filter="url(#'+f+')"/>';
 s+='<rect x="270" y="20" width="110" height="90" fill="#7f7a8c"/><rect x="290" y="20" width="40" height="90" fill="#827d8f" filter="url(#'+f+')"/>';
 if(o.labels!==false)s+=T(70,135,'жорсткий',{fs:13})+T(180,135,'м’який',{fs:13})+T(325,135,'загублений',{fs:13});
 return svg('0 0 400 150',s,'Жорсткий, м’який і загублений край')}

// пейзаж для повітряної перспективи. cols — від ближнього до дальнього
function land(o){o=o||{};const cols=o.cols||['#2f4a2a','#4f6b5e','#7f95a3','#b3c2cf'],sky=o.sky||'#dce6ee';const g=nid('g');
 let s='<defs><linearGradient id="'+g+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+mix(sky,'#8fb0cf',.4)+'"/><stop offset="1" stop-color="'+sky+'"/></linearGradient></defs><rect width="400" height="200" fill="url(#'+g+')"/>';
 const ridges=['0,200 0,128 60,112 120,132 190,100 260,124 330,96 400,118 400,200','0,200 0,104 70,82 150,100 220,72 300,92 400,70 400,200','0,200 0,84 90,58 160,76 250,48 330,66 400,52 400,200','0,200 0,66 80,44 170,58 240,30 320,46 400,34 400,200'];
 for(let i=cols.length-1;i>=0;i--)s+='<polygon points="'+ridges[i]+'" fill="'+cols[i]+'"'+(o.hot?' class="hs" data-k="'+i+'"':'')+'/>';
 return svg('0 0 400 200',s,'Пейзаж з планами, що віддаляються')}

// однаковий сірий на різному тлі (відносність тону)
function rel(o){o=o||{};const c=o.c||'#8a8a8a';let s='<rect width="200" height="140" fill="'+(o.a||'#1f1f24')+'"/><rect x="200" width="200" height="140" fill="'+(o.b||'#f1efe9')+'"/><rect x="70" y="40" width="60" height="60" fill="'+c+'"/><rect x="270" y="40" width="60" height="60" fill="'+(o.c2||c)+'"/>';
 if(o.labels)s+=T(100,128,'A',{f:'#fff'})+T(300,128,'B');return svg('0 0 400 140',s,'Квадрати на темному й світлому тлі')}

// нотан: ескіз у 2–4 тони. masses: [[polygon points, step]]
function notan(m,o){o=o||{};let s='';for(const[p,v]of m)s+=p.startsWith('c ')?'<circle '+p.slice(2)+' fill="'+grey(v)+'"/>':'<polygon points="'+p+'" fill="'+grey(v)+'"/>';s+='<rect width="160" height="110" fill="none" stroke="#2a2a33" stroke-width="2"/>';return svg('0 0 160 110',s,o.lbl||'Тональний ескіз')}

// натюрморт: куля, коробка, падаюча тінь
function still(o){o=o||{};const sp=sphere({ang:o.ang||150,col:o.col||'#c0392b',labels:false,warm:o.warm}).replace(/<svg[^>]*>|<\/svg>/g,'');
 return svg('0 0 400 200',sp.replace('<rect width="400" height="200"','<rect width="400" height="200"')+'<g><polygon points="270,92 340,92 360,78 290,78" fill="#e4c89a"/><polygon points="270,92 340,92 340,150 270,150" fill="#c9a26a"/><polygon points="340,92 360,78 360,136 340,150" fill="#8f6c3f"/></g>','Натюрморт')}

// мазок за формою
function marks(o){let s='<rect width="400" height="160" fill="#ece7dd"/>';
 s+='<circle cx="100" cy="80" r="52" fill="#c66b2d"/>';for(let i=0;i<9;i++){const y=38+i*10;s+='<line x1="'+(56+Math.abs(i-4)*4)+'" y1="'+y+'" x2="'+(144-Math.abs(i-4)*4)+'" y2="'+y+'" stroke="#8a3f13" stroke-width="5" stroke-linecap="round" opacity=".55"/>'}
 s+='<circle cx="290" cy="80" r="52" fill="#c66b2d"/>';for(let i=0;i<7;i++){const a=-60+i*20;s+='<path d="M'+(290+Math.cos(a*Math.PI/180)*44)+' '+(80+Math.sin(a*Math.PI/180)*44)+' A44 44 0 0 1 '+(290+Math.cos((a+16)*Math.PI/180)*44)+' '+(80+Math.sin((a+16)*Math.PI/180)*44)+'" stroke="#8a3f13" stroke-width="7" fill="none" stroke-linecap="round" opacity=".6"/>'}
 s+='<path d="M262 60 A40 40 0 0 1 300 46" stroke="#f7c58b" stroke-width="7" fill="none" stroke-linecap="round"/>';
 s+=T(100,152,'мазки впоперек форми',{fs:12})+T(290,152,'мазки за формою',{fs:12});return svg('0 0 400 160',s,'Напрям мазка')}

window.G={hx,toHex,mix,Lstar,step,grey,greyL,dE,hsl,toHsl,lab,svg,T,scale,sphere,lamps,cube,wheel,WHEEL,WN,sw,thumb,edges,land,rel,notan,still,marks,PAPER};
})();
