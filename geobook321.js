/* 經文地名連結 geo321.js：經文裡的地名點一下，就打開「321世界地理」那個地方的頁面（位置、介紹、相關經文）。
   資料 geo321.zh.json／zs／en 由 321worldgeo 的 tools/geolink_build.py 產生；要改請改那邊，再複製過來。
   GEO321.load(lang, cb)；GEO321.wrap(html, 書0起, 章, 節, lang) 傳回加了連結的 html（已跳脫過的文字）。 */
(function(w,d){
var D={},Q={},SITE='https://spch321-sudo.github.io/321worldgeo/',P={zh:'',zs:'sc/',en:'en/'};
var G={v:'1.0',base:'',ver:'',site:SITE};
function has(l){return P.hasOwnProperty(l)}
G.has=has;
G.ready=function(l){return !!D[l]};
G.put=function(l,j){if(has(l)&&j&&j.n&&j.v){j.c={};D[l]=j}};  /* 資料直接放在程式裡時用（聖經講義 App） */
G.load=function(l,cb){cb=cb||function(){};if(!has(l)||D[l]){cb();return}if(Q[l]){Q[l].push(cb);return}Q[l]=[cb];
 var x=new XMLHttpRequest(),done=function(){var q=Q[l]||[],i;Q[l]=null;for(i=0;i<q.length;i++)try{q[i]()}catch(e){}};
 try{x.open('GET',G.base+'geo321.'+l+'.json'+(G.ver?'?v='+G.ver:''));x.onload=function(){try{var j=JSON.parse(x.responseText);if(j&&j.n&&j.v){j.c={};D[l]=j}}catch(e){}done()};x.onerror=done;x.send()}catch(e){done()}};
function rx(s){return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}
function pat(s,l){if(l==='en')return rx(s).replace(/\s+/g,'\\s+').replace(/['\u2019]/g,"(?:['\\u2019]|&#39;)");
 var a=[],i;for(i=0;i<s.length;i++)a.push(rx(s.charAt(i)));return a.join('[\\u2027\\u00b7\\u2022\\s]*')}
function look(o,b,c,v){var k=b+':'+c,m=o.c[k],i,p;if(!m){m=o.c[k]={};p=o.v[b]&&o.v[b][c]?o.v[b][c].split(';'):[];for(i=0;i<p.length;i++){var z=p[i].indexOf(':');m[p[i].slice(0,z)]={ids:p[i].slice(z+1).split(',')}}}return m[v]}
function make(o,e,l){var n=[],i,s=[];for(i=0;i<e.ids.length;i++)n.push(o.n[+e.ids[i]]);n.sort(function(a,b){return b[0].length-a[0].length});
 for(i=0;i<n.length;i++){var x=n[i];s.push(x.length>2?'('+(x[2]?pat(x[0].substr(0,x[2]),l)+'[\\u2027\\u00b7\\u2022\\s]*':'')+')('+pat(x[0].substr(x[2],x[3]),l)+')(?=[\\u2027\\u00b7\\u2022\\s]*'+(x[0].length>x[2]+x[3]?pat(x[0].substr(x[2]+x[3]),l):'')+')':'('+(l==='en'?'^|[^A-Za-z]':'')+')('+pat(x[0],l)+')'+(l==='en'?'(?![a-z])':''))}
 e.n=n;e.r=new RegExp(s.join('|'),'g')}
function link(t,sl,l){return '<a class="g321" target="_blank" rel="noopener" href="'+G.site+P[l]+'#/p/'+sl+'">'+t+'</a>'}
G.wrap=function(h,b,c,v,l){var o=D[l],e;if(!o||!h)return h;e=look(o,b,c,v);if(!e)return h;if(!e.r)make(o,e,l);
 /* 標籤和〔註〕、[註]原樣留著，只換文字 */
 return h.replace(/(<[^>]*>|\u3014[^\u3015]*\u3015|\[[^\]]*\])|([^<\u3014\[]+)/g,function(m,tag,tx){if(tag)return tag;
  return tx.replace(e.r,function(){var a=arguments,i;for(i=0;i<e.n.length;i++)if(a[2+i*2]!==undefined&&a[2+i*2]!=='')return (a[1+i*2]||'')+link(a[2+i*2],e.n[i][1],l);return a[0]})})};
/* 點地名只開連結，不要同時觸發底下的畫線、隱藏工具列等動作 */
d.addEventListener('click',function(e){var t=e.target;while(t&&t.nodeType===1){if(t.className&&typeof t.className==='string'&&/(^| )g321( |$)/.test(t.className)){e.stopPropagation();return}t=t.parentNode}},true);
var st=d.createElement('style');st.textContent='a.g321,a.g321:visited{color:inherit;background:none;text-decoration:underline;text-decoration-style:dotted;text-decoration-color:#c08a1e;text-decoration-thickness:2px;text-underline-offset:.24em;-webkit-tap-highlight-color:rgba(200,140,0,.3)}';(d.head||d.documentElement).appendChild(st);
w.GEO321=G})(window,document);
/* 聖經講義的地名連結（gn1226）：掛在講義 App 外面，不改講義原本的程式。
   「經文」分頁、解經面板的①和合本、中英並讀裡的地名加上連結；點一下打開 321世界地理。
   只動文字節點，句子的畫線、朗讀、共讀單位都不變。開關存在 geo321（各卷共用）。 */
(function(w,d){
var B=1,DATA={"zh":{"n":[["埃及","egypt"],["比東","pithom"],["蘭塞","rameses"],["米甸","midian"],["何烈山","mount-horeb"],["迦南","canaan"],["歌珊","goshen-1"],["紅海","red-sea-1"],["疏割","succoth-2"],["以倘","etham"],["比哈希錄","pi-hahiroth"],["密奪","migdol-1"],["巴力洗分","baal-zephon"],["非利士","philistia"],["以東","edom"],["摩押","moab-1"],["書珥","shur"],["瑪拉","marah"],["以琳","elim"],["西奈","mount-sinai"],["汛的曠野","sin"],["利非訂","rephidim"],["何烈","mount-horeb"],["瑪撒","massah"],["米利巴","meribah-2"],["亞瑪力","amalek"],["西奈的曠野","wilderness-of-sinai"],["西奈山","mount-sinai"],["大河","euphrates"]],"v":{"1":{"1":"1:0;5:0;8:0;11:1,2;15:0;17:0;18:0","2":"15:3;16:3;23:0","3":"1:3,4;7:0;8:0;10:0;11:0;12:0;16:0;17:0;18:0;19:0;20:0;22:0","4":"18:0;19:3,0;20:0;21:0","5":"4:0;12:0","6":"4:5;6:0;7:0;11:0;13:0;26:0;27:0;28:0;29:0","7":"3:0;4:0;5:0;11:0;19:0;21:0;22:0","8":"5:0;6:0;7:0;16:0;17:0;21:0;22:6;24:0","9":"4:0;6:0;9:0;18:0;22:0;23:0;24:0;25:0;26:6","10":"2:0;6:0;7:0;12:0;13:0;14:0;15:0;19:7,0;21:0;22:0","11":"1:0;3:0;4:0;5:0;6:0;7:0;9:0","12":"1:0;12:0;13:0;17:0;23:0;27:0;29:0;30:0;36:0;37:2,8;39:0;40:0;41:0;42:0;51:0","13":"3:0;8:0;9:0;14:0;15:0;16:0;17:0;18:7,0;20:8,9","14":"2:10,11,12;5:0;7:0;8:0;9:10,12;11:0;12:0;18:0;20:0;25:0;30:0;31:0","15":"4:7;14:13;15:14,15,5;22:7,16;23:17;26:0;27:18","16":"1:18,0,19,20;3:0;6:0;32:0;35:5","17":"1:20,21;3:0;6:22;7:23,24;8:25,21;9:25;10:25;11:25;13:25;14:25;16:25","18":"1:3,0;8:0;9:0;10:0","19":"1:0,26;2:21,26;4:0;11:27;18:19;20:27;23:27","20":"2:0","22":"21:0","23":"9:0;15:0;31:7,28","24":"16:27","29":"46:0","31":"18:27","32":"1:0;4:0;7:0;8:0;11:0;23:0","33":"1:0;6:4","34":"2:27;4:27;18:0;29:27;32:27"}}},"zs":{"n":[["埃及","egypt"],["比东","pithom"],["兰塞","rameses"],["米甸","midian"],["何烈山","mount-horeb"],["迦南","canaan"],["歌珊","goshen-1"],["红海","red-sea-1"],["疏割","succoth-2"],["以倘","etham"],["比哈希录","pi-hahiroth"],["密夺","migdol-1"],["巴力洗分","baal-zephon"],["非利士","philistia"],["以东","edom"],["摩押","moab-1"],["书珥","shur"],["玛拉","marah"],["以琳","elim"],["西奈","mount-sinai"],["汛的旷野","sin"],["利非订","rephidim"],["何烈","mount-horeb"],["玛撒","massah"],["米利巴","meribah-2"],["亚玛力","amalek"],["西奈的旷野","wilderness-of-sinai"],["西奈山","mount-sinai"],["大河","euphrates"]],"v":{"1":{"1":"1:0;5:0;8:0;11:1,2;15:0;17:0;18:0","2":"15:3;16:3;23:0","3":"1:3,4;7:0;8:0;10:0;11:0;12:0;16:0;17:0;18:0;19:0;20:0;22:0","4":"18:0;19:3,0;20:0;21:0","5":"4:0;12:0","6":"4:5;6:0;7:0;11:0;13:0;26:0;27:0;28:0;29:0","7":"3:0;4:0;5:0;11:0;19:0;21:0;22:0","8":"5:0;6:0;7:0;16:0;17:0;21:0;22:6;24:0","9":"4:0;6:0;9:0;18:0;22:0;23:0;24:0;25:0;26:6","10":"2:0;6:0;7:0;12:0;13:0;14:0;15:0;19:7,0;21:0;22:0","11":"1:0;3:0;4:0;5:0;6:0;7:0;9:0","12":"1:0;12:0;13:0;17:0;23:0;27:0;29:0;30:0;36:0;37:2,8;39:0;40:0;41:0;42:0;51:0","13":"3:0;8:0;9:0;14:0;15:0;16:0;17:0;18:7,0;20:8,9","14":"2:10,11,12;5:0;7:0;8:0;9:10,12;11:0;12:0;18:0;20:0;25:0;30:0;31:0","15":"4:7;14:13;15:14,15,5;22:7,16;23:17;26:0;27:18","16":"1:18,0,19,20;3:0;6:0;32:0;35:5","17":"1:20,21;3:0;6:22;7:23,24;8:25,21;9:25;10:25;11:25;13:25;14:25;16:25","18":"1:3,0;8:0;9:0;10:0","19":"1:0,26;2:21,26;4:0;11:27;18:19;20:27;23:27","20":"2:0","22":"21:0","23":"9:0;15:0;31:7,28","24":"16:27","29":"46:0","31":"18:27","32":"1:0;4:0;7:0;8:0;11:0;23:0","33":"1:0;6:4","34":"2:27;4:27;18:0;29:27;32:27"}}},"en":{"n":[["Egypt","egypt"],["Pithom","pithom"],["Raamses","rameses"],["Midian","midian"],["Horeb","mount-horeb"],["Egyptians","egypt"],["Canaan","canaan"],["Goshen","goshen-1"],["Rameses","rameses"],["Succoth","succoth-2"],["Etham","etham"],["Pihahiroth","pi-hahiroth"],["Migdol","migdol-1"],["Philistia","philistia"],["Edom","edom"],["Moab","moab-1"],["Shur","shur"],["Marah","marah"],["Elim","elim"],["Sin","sin"],["Sinai","mount-sinai"],["Rephidim","rephidim"],["Nile","nile"],["Massah","massah"],["Meribah","meribah-2"],["Amalek","amalek"]],"v":{"1":{"1":"1:0;5:0;8:0;11:1,2;15:0;17:0;18:0","2":"15:3;16:3;23:0","3":"1:3,4;7:0;8:5;10:0;11:0;12:0;16:0;17:0;18:0;19:0;20:0;22:5","4":"18:0;19:3,0;20:0;21:0","5":"4:0;12:0","6":"4:6;6:5;7:5;11:0;13:0;26:0;27:0;28:0;29:0","7":"3:0;4:0;5:5,0;11:0;19:0;21:5,0;22:0","8":"5:0;6:0;7:0;16:0;17:0;21:5;22:7;24:0","9":"4:0;6:0;9:0;18:0;22:0;23:0;24:0;25:0;26:7","10":"2:0;6:5;7:0;12:0;13:0;14:0;15:0;19:0;21:0;22:0","11":"1:0;3:5,0;4:0;5:0;6:0;7:5;9:0","12":"1:0;12:0;13:0;17:0;23:5;27:0,5;29:0;30:5,0;36:5;37:8,9;39:0;40:0;41:0;42:0;51:0","13":"3:0;8:0;9:0;14:0;15:0;16:0;17:0;18:0;20:9,10","14":"2:11,12;5:0;7:0;8:0;9:11;11:0;12:0,5;18:5;20:0;25:5;30:5;31:5","15":"14:13;15:14,15,6;22:16;23:17;26:5;27:18","16":"1:18,19,20,0;3:0;6:0;32:0;35:6","17":"1:19,21;3:0;5:22;6:4;7:23,24;8:25,21;9:25;10:25;11:25;13:25;14:25;16:25","18":"1:3,0;8:5;9:5;10:5","19":"1:0;2:21,20;4:5;11:20;18:20;20:20;23:20","20":"2:0","22":"21:0","23":"9:0;15:0","24":"16:20","29":"46:0","31":"18:20","32":"1:0;4:0;7:0;8:0;11:0;23:0","33":"1:0;6:4","34":"2:20;4:20;18:0;29:20;32:20"}}}},G=w.GEO321;if(!G||w.GEOBOOK321)return;
for(var k in DATA)G.put(k,DATA[k]);
function get(){try{return localStorage.getItem('geo321')!=='0'}catch(e){return true}}
var on=get(),timer=0;
function ui(){try{if(LANG_NOW==='en')return 'en';if(LANG_NOW==='sc')return 'zs'}catch(e){}
 try{if(S.set.sc)return 'zs'}catch(e){}return /^en/i.test(d.documentElement.lang||'')?'en':'zh'}
function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function langOf(n,root,u){for(var p=n.parentNode;p&&p!==root;p=p.parentNode)if(p.getAttribute&&p.getAttribute('lang'))return code(p.getAttribute('lang'));return u}
function code(l){l=String(l).toLowerCase();if(/^en/.test(l))return 'en';if(l==='zh'||/hant|tw/.test(l))return 'zh';if(l==='zs'||/hans|cn/.test(l))return 'zs';return ''}
function skip(n,root){for(var p=n.parentNode;p&&p!==root;p=p.parentNode)if(p.nodeName==='A'||p.nodeName==='BUTTON'||/(^| )(flag|vn|mknote)( |$)/.test(p.className||''))return true;return false}
function wrap(h,c,v,l){var r=G.wrap(h,B,c,v,l);
 if(r===h&&l==='zs'){r=G.wrap(h,B,c,v,'zh');if(r!==h)r=r.split(G.site+'#').join(G.site+'sc/#')}
 return r}
function text(root,c,v,lang){var w1=d.createTreeWalker(root,4,null,false),a=[],n,i,u=ui();while((n=w1.nextNode()))a.push(n);
 for(i=0;i<a.length;i++){n=a[i];if(n.nodeValue.length<2||skip(n,root))continue;var l=lang||langOf(n,root,u);if(!l)continue;
  var h=esc(n.nodeValue),r=wrap(h,c,v,l);if(r===h)continue;
  var t=d.createElement('span'),f=d.createDocumentFragment();t.innerHTML=r;while(t.firstChild)f.appendChild(t.firstChild);n.parentNode.replaceChild(f,n)}}
function chHas(c){var o=DATA.zh;return !!(o&&o.v[B]&&o.v[B][c])}
var T={zh:['📍 地名：開','📍 地名：關','地名連到 321世界地理'],zs:['📍 地名：开','📍 地名：关','地名连到 321世界地理'],en:['📍 Places: On','📍 Places: Off','Link place names to 321 World Geography']};
function button(first,c){if(!chHas(c)||d.getElementById('geoBtn'))return;var view=d.getElementById('view'),bar=view&&(view.querySelector('.parbar')||view.querySelector('.cparbar'));
 if(!bar){bar=d.createElement('div');bar.className='parbar';bar.style.margin='-4px 0 8px';bar.style.display='flex';bar.style.justifyContent='flex-end';first.parentNode.insertBefore(bar,first)}
 bar.style.flexWrap='wrap';bar.style.gap='8px';
 var b=d.createElement('button'),t=T[ui()];b.id='geoBtn';b.type='button';b.className=(/cparbar/.test(bar.className)?'cparbtn':'')+(on?' on':'');b.title=t[2];b.textContent=on?t[0]:t[1];b.setAttribute('aria-pressed',on?'true':'false');b.onclick=toggle;bar.insertBefore(b,bar.firstChild)}
function run(){timer=0;var i,m,q,view=d.getElementById('view'),sb=d.getElementById('sbody');
 if(view){var rows=view.querySelectorAll('.vs[data-v]');
  for(i=0;i<rows.length;i++){m=/^(\d+):(\d+)$/.exec(rows[i].getAttribute('data-v'));if(!m)continue;
   if(!i)button(rows[i],m[1]);if(!on)break;
   q=rows[i].querySelector('.vt');if(q)text(q,m[1],m[2]);
   for(var s=rows[i].nextElementSibling;s&&!s.hasAttribute('data-v');s=s.nextElementSibling)if(/(^| )par-tx( |$)/.test(s.className)){var l=code(s.getAttribute('lang')||'');if(l)text(s,m[1],m[2],l)}}}
 if(on&&sb){var h4=sb.querySelector('h4'),lay=sb.querySelector('.layer .lb');m=h4&&/(\d+):(\d+)/.exec(h4.textContent);
  if(m&&lay&&lay.parentNode===sb.querySelector('.layer')){var ps=lay.querySelectorAll('p');for(i=0;i<ps.length;i++){var b=ps[i].firstElementChild;if(b&&b.nodeName==='B'&&/^\d+$/.test(b.textContent))text(ps[i],m[1],b.textContent)}}}}
function plan(){if(!timer)timer=setTimeout(function(){try{run()}catch(e){timer=0}},0)}
function toggle(){on=!on;try{localStorage.setItem('geo321',on?'1':'0')}catch(e){}
 if(!on){var a=d.querySelectorAll('#view a.g321,#sbody a.g321'),i,p;for(i=0;i<a.length;i++){p=a[i].parentNode;while(a[i].firstChild)p.insertBefore(a[i].firstChild,a[i]);p.removeChild(a[i]);p.normalize()}}
 var b=d.getElementById('geoBtn');if(b)b.parentNode.removeChild(b);run()}
w.GEOBOOK321={toggle:toggle,isOn:function(){return on},run:run};
try{var ob=new MutationObserver(plan),x=d.getElementById('view'),y=d.getElementById('sbody');if(x)ob.observe(x,{childList:true,subtree:true});if(y)ob.observe(y,{childList:true,subtree:true})}catch(e){}
plan();
})(window,document);
