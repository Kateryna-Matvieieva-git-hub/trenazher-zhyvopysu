// Квадратики кольору поруч із назвами кольорів і пігментів у тексті (українською й російською).
// Лише малює: не змінює ні текст, ні дані, ні прогрес.
(function(){
var L='\\p{L}*';
var H='(?:ий|а|е|ого|ому|ій|і|их|им|ими|у|ою)';
var R='(?:ый|ая|ое|ого|ому|ой|ые|ых|ым|ыми|ую|ою)';
var SU='(?:ій|я|є|е|ього|ьому|ім|і|іх|іми|ю|ьою)';
var SR='(?:ий|яя|ее|его|ему|ей|ие|их|им|ими|юю)';
var CASE='(?:а|и|у|ою|ой|ы|е|і)';
// Пігменти й сталі назви: довші фрази стоять першими.
var PIG=[
 ['кадм\\p{L}*\\s+(?:червон|красн)'+L+'\\s+(?:світл|светл)'+L,'#e8442a'],
 ['кадм\\p{L}*\\s+(?:жовт|ж[её]лт)'+L+'\\s+(?:темн|т[её]мн)'+L,'#f0a000'],
 ['кадм\\p{L}*\\s+(?:червон|красн)'+L,'#d7261e'],
 ['кадм\\p{L}*\\s+(?:жовт|ж[её]лт)'+L,'#f7c600'],
 ['кадм\\p{L}*\\s+(?:помаранчев|оранжев)'+L,'#f07c14'],
 ['кадм\\p{L}*\\s+(?:темн|т[её]мн)'+L,'#e8621a'],
 ['лимонн'+L+'(?:\\s+(?:жовт|ж[её]лт)'+L+')?','#f4e13a'],
 ['ультрамарин'+L,'#2a3fa8'],
 ['охр'+CASE+'\\s+(?:червон|красн)'+L,'#b5532c'],
 ['(?:червон|красн)'+L+'\\s+охр'+CASE,'#b5532c'],
 ['охр'+CASE+'(?:\\s+(?:жовт|ж[её]лт)'+L+')?','#c98d2c'],
 ['охрист'+L,'#c98d2c'],
 ['(?:палена|паленої|паленою|палену|жж[её]н'+L+')\\s+умбр'+CASE,'#7d4427'],
 ['умбр'+CASE+'(?:\\s+(?:палена|жж[её]н'+L+'))?','#6b4f33'],
 ['(?:палена|паленої|паленою|палену|жж[её]н'+L+')\\s+(?:сієн|сиен)'+CASE,'#8f3f1f'],
 ['(?:сієн|сиен)'+CASE+'(?:\\s+(?:палена|жж[её]н'+L+'))?','#b0612c'],
 ['краплак'+L,'#a3123a'],
 ['(?:алізарин|ализарин)'+L,'#9b1b30'],
 ['(?:кармін|кармин)'+L,'#a0102a'],
 ['(?:кіновар|киновар)'+L,'#e1301e'],
 ['(?:фталоціанінов|фталоцианинов)'+L+'\\s+син'+L,'#0f3a8c'],
 ['(?:фталоціанінов|фталоцианинов)'+L+'\\s+(?:зелен|зел[её]н)'+L,'#00715a'],
 ['фтало\\s+син'+L,'#0f3a8c'],
 ['фтало\\s+(?:зелен|зел[её]н)'+L,'#00715a'],
 ['кобальт'+L+'(?:\\s+син'+L+')?','#2155b5'],
 ['церуле'+L,'#2a8fc4'],
 ['(?:індиго|индиго)','#2b2f6b'],
 ['(?:сепі|сепи)'+L,'#704214'],
 ['(?:хінакридон|хинакридон)'+L,'#c2185b'],
 ['(?:чорн|ч[её]рн)'+L+'\\s+слонов'+L+'\\s+(?:кістк|кост)'+L,'#1d1b19'],
 ['слонов'+L+'\\s+(?:кістк|кост)'+L,'#1d1b19'],
 ['(?:червон|красн)'+L+'\\s+(?:залізоокисн|железоокисн)'+L,'#9e3b26'],
 ['(?:залізоокисн|железоокисн)'+L,'#9e3b26'],
 ['(?:титанов|цинков)'+L+'\\s+(?:білил|белил)'+L,'#ffffff'],
 ['(?:білил|белил)'+L,'#ffffff'],
 ['(?:теракот|терракот)(?:а|и|ы|у|ою|ой|е|і)','#c3653c']
];
// Прості назви кольорів.
var BAS=[
 ['(?:червон'+H+'|красн'+R+')','#d32b1f'],
 ['(?:жовт'+H+'|ж[её]лт'+R+')','#f2c230'],
 ['(?:зелен'+H+'|зел[её]н'+R+')','#2f8f4e'],
 ['(?:блакитн'+H+'|голуб'+R+')','#6fb3e0'],
 ['(?:син'+SU+'|син'+SR+')','#1f4ea8'],
 ['(?:помаранчев'+H+'|оранжев'+H+'|оранжев'+R+')','#ee7b22'],
 ['(?:фіолетов'+H+'|фиолетов'+R+')','#7a3fa0'],
 ['(?:рожев'+H+'|розов'+R+')','#ec8fae'],
 ['(?:бузков'+H+'|сиренев'+R+')','#b79ad6'],
 ['(?:коричнев'+H+'|коричнев'+R+')','#7a4b2a'],
 ['(?:бірюзов'+H+'|бирюзов'+R+')','#2bb3a6'],
 ['(?:теракотов'+H+'|терракотов'+R+')','#c3653c'],
 ['(?:сір'+H+'|сер'+R+')','#8a8a8a'],
 ['(?:чорн'+H+'|ч[её]рн'+R+')','#151515'],
 ['(?:біл'+H+'|бел'+R+')','#ffffff']
];
// Перша частина складених назв: «темно-синій», «жовто-зелений».
var PRE=[['(?:темно|тёмно)','dark'],['(?:світло|светло|ясно)','light'],['(?:блідо|бледно)','pale'],['(?:яскраво|ярко)','bright'],
 ['(?:червоно|красно)','#d32b1f'],['(?:жовто|желто|жёлто)','#f2c230'],['(?:зелено)','#2f8f4e'],['(?:синьо|сине)','#1f4ea8'],
 ['(?:блакитно|голубо)','#6fb3e0'],['(?:помаранчево|оранжево)','#ee7b22'],['(?:фіолетово|фиолетово)','#7a3fa0'],['(?:рожево|розово)','#ec8fae'],
 ['(?:бузково|сиренево)','#b79ad6'],['(?:коричнево)','#7a4b2a'],['(?:сіро|серо)','#8a8a8a'],['(?:чорно|черно|чёрно)','#151515'],['(?:біло|бело)','#ffffff']];
var bas='(?:'+BAS.map(function(b){return b[0]}).join('|')+')';
var pre='(?:'+PRE.map(function(p){return p[0]}).join('|')+')';
var ALL='('+PIG.map(function(p){return p[0]}).join('|')+'|'+pre+'-'+bas+'|'+bas+')';
var RE;try{RE=new RegExp('(^|[^\\p{L}\'’ʼ-])'+ALL+'(?=[^\\p{L}\'’ʼ]|$)','giu')}catch(e){return}
var anch=function(s){return new RegExp('^(?:'+s+')$','iu')};
var PIGA=PIG.map(function(p){return [anch(p[0]),p[1]]}),BASA=BAS.map(function(b){return [anch(b[0]),b[1]]}),PREA=PRE.map(function(p){return [anch(p[0]),p[1]]});
function hex(c){return [1,3,5].map(function(i){return parseInt(c.substr(i,2),16)})}
function mix(c,t,k){var a=hex(c),b=hex(t);return '#'+a.map(function(v,i){return ('0'+Math.round(v+(b[i]-v)*k).toString(16)).slice(-2)}).join('')}
function find(list,s){for(var i=0;i<list.length;i++)if(list[i][0].test(s))return list[i][1];return null}
function colorOf(s){s=s.replace(/\s+/g,' ');var c=find(PIGA,s);if(c)return c;
 var h=s.indexOf('-');if(h>0){var p=find(PREA,s.slice(0,h)),b=find(BASA,s.slice(h+1));if(!b)return null;
  if(p==='dark')return mix(b,'#000000',.4);if(p==='light')return mix(b,'#ffffff',.5);if(p==='pale')return mix(mix(b,'#9a9a9a',.4),'#ffffff',.45);if(p==='bright')return b;
  if(p)return [p,b];return b}
 return find(BASA,s)}
var SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,INPUT:1,SELECT:1,OPTION:1,TITLE:1,svg:1,SVG:1};
function skip(n){for(var e=n.parentNode;e&&e.nodeType===1;e=e.parentNode){if(SKIP[e.nodeName]||e.namespaceURI==='http://www.w3.org/2000/svg')return true;var c=e.classList;if(c&&(c.contains('cw')||c.contains('tabs')||c.contains('pill')||c.contains('lab')))return true;if(e.id==='app')return false}return false}
function swatch(c){var i=document.createElement('i');i.className='cs';i.setAttribute('aria-hidden','true');
 i.style.background=Array.isArray(c)?'linear-gradient(135deg,'+c[0]+' 50%,'+c[1]+' 50%)':c;return i}
function doNode(t){var s=t.nodeValue;RE.lastIndex=0;if(!RE.test(s))return;RE.lastIndex=0;
 var f=document.createDocumentFragment(),last=0,m;
 while((m=RE.exec(s))){var w=m[2],st=m.index+m[1].length,c=colorOf(w);if(!c)continue;
  if(st>last)f.appendChild(document.createTextNode(s.slice(last,st)));
  var sp=document.createElement('span');sp.className='cw';sp.appendChild(swatch(c));sp.appendChild(document.createTextNode(w));f.appendChild(sp);last=st+w.length;
  RE.lastIndex=last}
 if(!last)return;if(last<s.length)f.appendChild(document.createTextNode(s.slice(last)));t.parentNode.replaceChild(f,t)}
function run(root){var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),a=[],n;while((n=w.nextNode()))if(n.nodeValue.length>2&&!skip(n))a.push(n);a.forEach(doNode)}
window.__swatchColor=colorOf;window.__swatchRun=run;
var app=document.getElementById('app');if(!app||!window.MutationObserver)return;
var queued=false,obs=new MutationObserver(function(){if(queued)return;queued=true;requestAnimationFrame(function(){queued=false;obs.disconnect();try{run(app)}catch(e){}obs.observe(app,{childList:true,subtree:true})})});
obs.observe(app,{childList:true,subtree:true});
})();
