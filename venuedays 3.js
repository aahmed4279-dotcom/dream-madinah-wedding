/*VDV:6*/
// ===== Venue days: plan, visit, review, compare (loads after index.html main script) =====
(function(){
const SV='https://script.google.com/macros/s/AKfycbwPEJgAJ3QoPeqFNkW7yGXsrgCOW-5GH2s7_ElSo8zKjTfhzibD5YOJgq9gQOIGltS2/exec';
const CODE='2703';
const AN={N:'North',W:'West',C:'Central',S:'South',E:'East'};
const EXTRA=[{i:900,n:'Flora Royal',a:'فلورا رويال',t:'Hall',ar:'C',r:4.7,c:83,p:'057 057 1367',la:24.42115,lo:39.58334,d:'Al Jabirah',u:'https://vm.tiktok.com/YNT2bEsJ1/'}];
const PHONE={48:'055 885 5382',98:'058 079 9028',76:'054 160 0306',68:'059 458 8015',81:'050 877 2070',79:'050 656 1556',64:'059 931 5000'};
const OVR={152:{u:'https://vm.tiktok.com/YN3uH626K/'}};
const BASE=(typeof D!=='undefined'?D:[]).map(v=>Object.assign({},v,PHONE[v.i]?{p:PHONE[v.i]}:{},OVR[v.i]||{})).concat(EXTRA);
let ALL=BASE.slice();
const refreshAll=()=>{ALL=BASE.concat((DB.custom||[]).filter(Boolean))};
const vById=id=>ALL.find(v=>v.i==id);
const tkUrl=v=>v.u||(v.v?'https://www.tiktok.com/@venue/video/'+v.v:'');
const nm=v=>v?(v.a&&!/[a-z]/i.test(v.n)?v.n:v.n):'';
const MOSQ=[{n:'Masjid Quba',la:24.43939,lo:39.6173},{n:'Masjid an-Nabawi',la:24.4672,lo:39.6111},{n:'Masjid Al Qiblatain',la:24.4843,lo:39.5789},{n:'Masjid Sayyid Al Shuhada',la:24.5019,lo:39.6137},{n:'Al Waldeen Mosque (King Fahd)',la:24.50631,lo:39.70256},{n:'Haya Al Thunayan Mosque (Al Aziziyah)',la:24.42772,lo:39.50225},{n:'King Fahad Mosque (Taibah)',la:24.50014,lo:39.55341}];
const FACES=['⭐⭐⭐⭐⭐','⭐⭐⭐⭐','⭐⭐⭐','⭐⭐','⭐'],VERD=['Top 1','Top 3','Okay','No'];
const TAGS=['Beautiful','Modern','Too small','Old','Separate sections ✓','Bride\'s room ✓','Good parking','Far'];
const MUST=[['sep','Separate men\'s side'],['cap','Fits 50 to 70 women'],['fancy','Fancy women\'s hall'],['food','Food included'],['date','Free in early April']];
const QS=[['price','💰','Price?','كم السعر؟'],['cap','👩','How many women does the hall fit?','كم تستوعب قاعة النساء؟'],['sep','🚹','Is there a separate men\'s side?','هل يوجد قسم منفصل للرجال؟'],['bride','👰','Is there a bride\'s room?','هل يوجد غرفة للعروس؟'],['food','🍽️','Is dinner included?','هل العشاء مشمول؟'],['park','🅿️','Is there parking?','هل يوجد مواقف للسيارات؟'],['date','📅','Is early April free?','هل بداية شهر أبريل متاحة؟'],['dep','🤝','How much is the deposit?','كم العربون؟']];
const SHOTS=['Women\'s hall','Entrance','Bride\'s room','Dining area','Toilets','Men\'s side'];
const STS={today:['✅ Come today','y'],back:['📅 Come back','b'],booked:['❌ Booked','r'],noreply:['⏳ No reply','r'],ask:['💬 Not asked yet','b']};
const SEED={
 'st:28':{st:'back',back:'Sat or Sun (women\'s side had an event)'},'st:261':{st:'today'},'st:141':{st:'today'},'st:48':{st:'today'},'st:232':{st:'today'},
 'st:98':{st:'back',back:'Had an event, message 1 hour before'},'st:900':{st:'back',back:'Sat 3 Jan'},'st:260':{st:'back',back:'Saturday'},'st:64':{st:'noreply'},'st:152':{st:'ask'},
 'rev:48':{s:0,a:null,v:0,tags:['Beautiful'],price:'',note:'Samira\'s favourite so far',must:{},na:false,back:''},
 'rev:261':{s:1,a:null,v:2,tags:[],price:'',note:'Okay, nothing fancy',must:{},na:false,back:''},
 'rev:141':{s:null,a:null,v:null,tags:[],price:'',note:'Samira to add her view',must:{},na:false,back:''},
 'rev:232':{s:null,a:null,v:null,tags:[],price:'',note:'Samira to add her view',must:{},na:false,back:''},
 'rev:28':{s:null,a:null,v:null,tags:[],price:'',note:'Saw the men\'s side only',must:{},na:true,back:'Sat or Sun, women\'s side'},
 seed:{on:'2027-01-01'}};
let DB={};try{DB=JSON.parse(localStorage.getItem('vd_db')||'{}')}catch(e){}
let ME=null;try{ME=localStorage.getItem('vd_who')}catch(e){}
let UI={tab:'home',area:'E'};try{Object.assign(UI,JSON.parse(localStorage.getItem('vd_ui')||'{}'))}catch(e){}
const saveUI=()=>{try{localStorage.setItem('vd_ui',JSON.stringify(UI))}catch(e){}};
const cache=()=>{try{localStorage.setItem('vd_db',JSON.stringify(DB))}catch(e){}};
const PEND={};let SYNC='wait';let OUT={};try{OUT=JSON.parse(localStorage.getItem('vd_out')||'{}')}catch(e){}const saveOut=()=>{try{localStorage.setItem('vd_out',JSON.stringify(OUT))}catch(e){}};
function syncDot(){const d=document.getElementById('vdSync');if(!d)return;const busy=Object.keys(PEND).length+Object.keys(OUT).length;const s=busy?'busy':SYNC;d.className='vsync '+s;d.textContent=s==='ok'?'● Synced':s==='busy'?'● Saving…':s==='off'?'● Offline':'● Loading…'}
function send(key){const val=DB[key];PEND[key]=1;syncDot();return fetch(SV,{method:'POST',mode:'no-cors',body:JSON.stringify({key,val,by:ME||''})}).then(()=>{SYNC='ok';if(OUT[key]===val||JSON.stringify(DB[key])===JSON.stringify(val)){delete OUT[key];saveOut()}},()=>{SYNC='off'}).finally(()=>{delete PEND[key];syncDot()})}
function put(key,val){DB[key]=val;cache();refreshAll();OUT[key]=1;saveOut();send(key)}
function flush(){Object.keys(OUT).forEach(k=>{if(!PEND[k]&&k in DB)send(k)})}
window.addEventListener('online',flush);setInterval(flush,15000);
function putMany(o){Object.assign(DB,o);cache();fetch(SV,{method:'POST',mode:'no-cors',body:JSON.stringify(Object.entries(o).map(([key,val])=>({key,val,by:ME||''})))}).catch(()=>{})}
async function load(){try{const j=await (await fetch(SV+'?t='+Date.now())).json();Object.keys(j).forEach(k=>{if(!PEND[k]&&!OUT[k])DB[k]=j[k]});flush();if(!DB.seed)putMany(Object.fromEntries(Object.entries(SEED).filter(([k])=>!(k in DB))));if(!DB.seed2){const S2={'st:38':{st:'today',back:'Send date and guest numbers'},'st:68':{st:'today',back:'After 5pm'},'st:76':{st:'today'},'st:79':{st:'today',back:'After Asr until 11pm'},'st:268':{st:'today'},'st:81':{st:'noreply'}};const w={seed2:{on:'2027-01-01'}};Object.entries(S2).forEach(([k,v])=>{if(!DB[k]||DB[k].st==='ask')w[k]=v});putMany(w)}cache();SYNC='ok'}catch(e){SYNC='off'}refreshAll();syncDot()}
refreshAll();
// ---------- helpers ----------
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const B=(x,c,f)=>{const b=el('button','vb '+(c||''),x);b.type='button';b.onclick=f;return b};
const A=(h,x,c)=>{const a=el('a','vb '+(c||''),x);a.href=h;a.target='_blank';a.rel='noopener';return a};
const toast=m=>{const t=el('div','vtoast',m);document.body.appendChild(t);setTimeout(()=>t.remove(),1900)};
const km=(a,b)=>{const R=6371,r=x=>x*Math.PI/180,d1=r(b.la-a.la),d2=r(b.lo-a.lo);return 2*R*Math.asin(Math.sqrt(Math.sin(d1/2)**2+Math.cos(r(a.la))*Math.cos(r(b.la))*Math.sin(d2/2)**2))};
const drive=(a,b)=>Math.max(6,Math.round(km(a,b)*1.35/32*60));
const mins=t=>{const[h,m]=t.split(':').map(Number);return h*60+m},hm=m=>{m=Math.round(m);return String(Math.floor(m/60)%24).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
const rev=id=>DB['rev:'+id]||{s:null,a:null,v:null,tags:[],price:'',note:'',must:{},na:false,back:''};
// each person's own review lives in rv:<id>:s / rv:<id>:a, so two phones never overwrite each other
function my(id,k){const x=DB['rv:'+id+':'+k];if(x)return x;const L=DB['rev:'+id];if(!L)return null;
 if(k==='s'){if(L.s==null&&L.v==null&&!L.na)return null;return {f:L.s,v:L.v,tags:L.tags||[],must:L.must||{},price:L.price||'',note:L.note||'',na:!!L.na,back:L.back||''}}
 if(L.a==null)return null;return {f:L.a,v:null,tags:[],must:{},price:'',note:'',na:false,back:''}}
const did=(id,k)=>{const x=my(id,k);return !!x&&(x.f!=null||x.v!=null||!!x.na)};
const anyRev=id=>did(id,'s')||did(id,'a');
const isNA=id=>['s','a'].some(k=>{const x=my(id,k);return x&&x.na});
const seenV=id=>anyRev(id)&&!isNA(id);
const bestV=id=>Math.min(...['s','a'].map(k=>{const x=my(id,k);return x&&x.v!=null?x.v:9}));
const canSee=(id,k)=>k===myKey()||did(id,myKey());
function revBlock(id,k){const x=my(id,k);const c=el('div','vcard');c.style.textAlign='left';c.appendChild(el('b',null,who(k)));
 if(!x||!did(id,k)){c.appendChild(el('div','vs','Not reviewed yet'));return c}
 if(x.na){c.appendChild(el('div','vs','📅 Not available'+(x.back?' · '+x.back:'')));return c}
 const f=el('div',null,x.f!=null?FACES[x.f]:'–');f.style.fontSize='18px';f.style.letterSpacing='1px';c.appendChild(f);
 if(x.v!=null)c.appendChild(el('span','vtag '+(x.v<2?'y':x.v===2?'b':'r'),VERD[x.v]));
 if(x.tags&&x.tags.length)c.appendChild(el('div','vs',x.tags.join(' · ')));
 const mu=MUST.filter(([q])=>x.must&&x.must[q]!=null).map(([q,lab])=>(x.must[q]?'✓ ':'✗ ')+lab);if(mu.length)c.appendChild(el('div','vs',mu.join(' · ')));
 if(x.price)c.appendChild(el('div','vs','💰 '+Number(x.price).toLocaleString()+' SAR'));
 if(x.note){const n=el('div',null,'“'+x.note+'”');n.style.fontSize='14px';n.style.marginTop='4px';c.appendChild(n)}
 const P=DB['ph:'+id+':'+k]||(k==='s'?DB['ph:'+id]:null)||[];if(P.length){const t=el('div','vthumbs');P.forEach(u=>{const i=el('img');i.src=u;i.alt='';t.appendChild(i)});c.appendChild(t)}
 return c}
function revealBox(id){const me=myKey(),ot=me==='s'?'a':'s',M=did(id,me),O=did(id,ot);const w=el('div');w.style.marginTop='8px';if(!M&&!O)return w;
 if(M&&O){w.appendChild(el('div','vrevh','👀 Revealed'));const g=el('div','vwho');g.style.marginTop='4px';g.appendChild(revBlock(id,'s'));g.appendChild(revBlock(id,'a'));w.appendChild(g);
  const a=my(id,'s'),b=my(id,'a');if(a&&b&&a.v!=null&&a.v===b.v)w.appendChild(el('div','vagree','💛 You both said '+VERD[a.v]));return w}
 if(M){w.appendChild(el('div','vs','✓ Your review is saved · waiting for '+who(ot)+' to reveal'));return w}
 w.appendChild(B('🔒 '+who(ot)+' has reviewed · add yours to reveal','g w',()=>reviewSheet(id)));return w}
const stOf=id=>DB['st:'+id]||{st:'ask'};
const who=k=>k==='s'?'Samira':'Abdulqadir',myKey=()=>ME==='Samira'?'s':'a';
const mapLink=v=>v.m||(v.la!=null?'https://www.google.com/maps/search/?api=1&query='+v.la+','+v.lo:'#');
const wa=(p,msg)=>'https://wa.me/966'+p.replace(/\D/g,'').replace(/^0/,'')+(msg?'?text='+encodeURIComponent(msg):'');
const ASK='السلام عليكم ورحمة الله وبركاته\nهل يمكننا الزيارة اليوم بعد العصر؟';
const LIKEDBY={};
function swipedRight(){const out=new Map();let save;try{save=st.who;[['Samira','Samira'],['Abdulkadir','Abdulqadir']].forEach(([w,lab])=>{st.who=w;r2list().forEach(d=>{out.set(d.i,d);(LIKEDBY[d.i]=LIKEDBY[d.i]||new Set()).add(lab)})})}catch(e){}finally{try{st.who=save}catch(e){}}return [...out.values()]}
const R2LAB={};
function syncR2(){try{if(!ME||typeof r2==='undefined')return;const mine=JSON.stringify(r2||{});if(mine!=='{}'&&JSON.stringify(DB['r2:'+ME]||{})!==mine)put('r2:'+ME,JSON.parse(mine))}catch(e){}}
function r2Picks(k){const ids=new Set();let any=false;Object.keys(R2LAB).forEach(x=>delete R2LAB[x]);
 [['Samira','Samira'],['Abdulqadir','Abdulqadir']].forEach(([key,lab])=>{const P=DB['r2:'+key]||{};Object.entries(P).forEach(([id,ch])=>{const v=vById(id);if(!v||v.ar!==k)return;any=true;if(ch==='must'||ch==='maybe'){ids.add(v.i);(R2LAB[v.i]=R2LAB[v.i]||[]).push(lab+(ch==='must'?': must visit':': not sure'))}})});return any?ids:null}
function likedIn(k){let L=[];try{L=swipedRight()}catch(e){}const rp=r2Picks(k);const ids=rp||new Set(L.filter(d=>d.ar===k).map(d=>d.i));Object.keys(DB).forEach(x=>{const m=x.match(/^(st|rev):(\d+)$/);if(m){const v=vById(m[2]);if(v&&v.ar===k)ids.add(v.i)}});(DB['add:'+k]||[]).forEach(i=>ids.add(i));return [...ids].map(vById).filter(Boolean)}
// ---------- video + maps ----------
function vidBox(v,open){const w=el('div','vvid');const u=tkUrl(v);if(!u){w.appendChild(el('div','vs','No video yet'));return w}
 const play=()=>{w.innerHTML='';const f=document.createElement('iframe');f.src='https://www.tiktok.com/player/v1/'+v.v+'?autoplay=1&loop=1&controls=1&music_info=0&description=0&rel=0';f.allow='autoplay; fullscreen; encrypted-media';f.setAttribute('allowfullscreen','');f.className='vfr';w.appendChild(f);w.appendChild(A(u,'Open in TikTok','tk'))};
 if(v.v&&open){play();return w}
 const r=el('div','vrow');if(v.v)r.appendChild(B('▶ Watch video','tk',play));r.appendChild(A(u,v.v?'Open in TikTok':'▶ Watch on TikTok','tk'));w.appendChild(r);return w}
function needL(cb){if(window.L)return cb();let s=document.getElementById('vdLeaf');if(!s){const c=document.createElement('link');c.rel='stylesheet';c.href='https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css';document.head.appendChild(c);s=document.createElement('script');s.id='vdLeaf';s.src='https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js';document.head.appendChild(s)}s.addEventListener('load',cb)}
const COL={y:'#0f6b57',b:'#b8860b',r:'#c0392b',p:'#1d1a14',m:'#2f7fc1'};
function mapBox(pts,opt){opt=opt||{};const d=el('div','vmap');setTimeout(()=>needL(()=>{if(!d.isConnected)return;const m=L.map(d,{zoomControl:false,scrollWheelZoom:false,attributionControl:true});L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap'}).addTo(m);const ll=[];
 pts.forEach((p,i)=>{if(p.la==null)return;const lab=opt.num?String(i+1):'';const ic=L.divIcon({className:'',html:'<div class="vpin" style="background:'+(COL[p.c]||COL.y)+'">'+lab+'</div>',iconSize:[26,26],iconAnchor:[13,13]});const mk=L.marker([p.la,p.lo],{icon:ic}).addTo(m);const tip=el('div');tip.textContent=p.n;mk.bindTooltip(tip,{direction:'top',offset:[0,-12]});if(p.go)mk.on('click',p.go);ll.push([p.la,p.lo])});
 if(opt.route&&ll.length>1)L.polyline(ll,{color:'#0f6b57',weight:3,opacity:.7,dashArray:'6 6'}).addTo(m);
 if(ll.length>1)m.fitBounds(ll,{padding:[28,28]});else if(ll.length)m.setView(ll[0],14);else m.setView([24.4672,39.6111],11)}),60);return d}
// ---------- styles ----------
const css=el('style');css.textContent=`
#vdays{text-align:left;position:fixed;inset:0;z-index:50;background:var(--bg,#f6f3ec);overflow:auto;-webkit-overflow-scrolling:touch}
#vdays .vtop{background:#0f6b57;color:#fff;padding:calc(env(safe-area-inset-top,0px) + 14px) 16px 12px;display:flex;align-items:center;gap:10px;position:sticky;top:0;z-index:2}
#vdays .vtop h2{margin:0;font-size:19px;flex:1;color:#fff}
#vdays .vmain{max-width:640px;margin:0 auto;padding:12px 16px 110px}
#vdays h3{font-size:18px;margin:16px 0 8px}
.vcard{background:#fff;border:1px solid #e6dfd0;border-radius:16px;padding:12px 14px;margin:0 0 10px;color:#1d1a14}
.vb{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:42px;padding:0 14px;border-radius:12px;border:1px solid #e6dfd0;background:#fff;color:#1d1a14;font:600 14px inherit;cursor:pointer;text-decoration:none}
.vb.p{background:#0f6b57;border-color:#0f6b57;color:#fff}.vb.g{background:#b8860b;border-color:#b8860b;color:#fff}.vb.w{width:100%}.vb.x{background:none;border-color:rgba(255,255,255,.5);color:#fff;min-height:36px}
.vrow{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.vchip{border:1px solid #e6dfd0;background:#fff;color:#1d1a14;border-radius:999px;padding:7px 12px;font:600 13px inherit;cursor:pointer;min-height:36px}
.vchip.on{background:#0f6b57;border-color:#0f6b57;color:#fff}
.vs{font-size:13px;color:#6b6457}.var{font-size:14px;color:#6b6457}
.vtag{display:inline-block;font-size:12px;font-weight:700;border-radius:999px;padding:2px 9px;margin:2px 4px 2px 0}
.vtag.y{background:#e3f1ec;color:#0f6b57}.vtag.b{background:#fff6df;color:#8a6508}.vtag.r{background:#fdecea;color:#c0392b}
#vdays input,#vdays textarea,#vdays select{font:16px inherit;color:#1d1a14;background:#fff;border:1px solid #e6dfd0;border-radius:10px;padding:9px 10px;width:100%}
.vl{display:block;font-size:13px;font-weight:700;margin:10px 0 4px;color:#1d1a14}
.vstop{display:grid;grid-template-columns:48px minmax(0,1fr);gap:8px;margin:0 0 8px}
.vstop .vt{font-weight:800;color:#0f6b57;padding-top:12px;text-align:right;font-size:14px}
.vstop .vcard{margin:0}.vstop.pray .vcard{background:#e3f1ec}.vstop.pick .vcard{border-style:dashed}.vstop.ok .vcard{opacity:.6}
.vstop h4{margin:0;font-size:16px}
.vnav{position:fixed;left:0;right:0;bottom:0;background:#fff;border-top:1px solid #e6dfd0;display:flex;justify-content:center;gap:4px;padding:6px 8px calc(6px + env(safe-area-inset-bottom,0px));z-index:3}
.vnav button{flex:1;max-width:140px;border:0;background:none;color:#6b6457;font:600 12px inherit;padding:5px 0;border-radius:12px;min-height:48px;cursor:pointer}
.vnav button b{display:block;font-size:20px;line-height:1.1}.vnav button.on{color:#0f6b57;background:#e3f1ec}
.vareas{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}
.vareas button{border-radius:12px;padding:8px 2px;font:700 12px inherit;background:#fff;border:1px solid #e6dfd0;color:#1d1a14;cursor:pointer}
.vareas button.on{background:#0f6b57;color:#fff;border-color:#0f6b57}.vareas button small{display:block;font-weight:600;font-size:11px;opacity:.8}
.vsbg{position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:60;display:flex;align-items:flex-end;justify-content:center}
.vsheet{background:#f6f3ec;color:#1d1a14;width:100%;max-width:640px;max-height:92vh;overflow:auto;border-radius:22px 22px 0 0;padding:10px 16px calc(18px + env(safe-area-inset-bottom,0px));animation:vup .25s ease-out}
@keyframes vup{from{transform:translateY(40px);opacity:.4}}@media(prefers-reduced-motion:reduce){.vsheet{animation:none}}
.vgrab{width:44px;height:5px;border-radius:9px;background:#e6dfd0;margin:0 auto 10px}
.vwho{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px;margin-top:8px}.vwho .vcard{margin:0;text-align:center;padding:10px}
.vfaces{display:flex;justify-content:center;gap:2px;margin-top:6px}
.vfaces button{font-size:26px;background:none;border:2px solid transparent;border-radius:12px;padding:2px 4px;cursor:pointer;filter:grayscale(1);opacity:.5}
.vfaces button.on{filter:none;opacity:1;border-color:#0f6b57;background:#e3f1ec}
.vthumbs{display:flex;gap:6px;margin-top:6px;flex-wrap:wrap}.vthumbs img{width:64px;height:64px;object-fit:cover;border-radius:10px}
.vcmp{overflow-x:auto}.vcmp table{border-collapse:separate;border-spacing:6px;min-width:100%}
.vcmp th,.vcmp td{background:#fff;border:1px solid #e6dfd0;border-radius:10px;padding:8px;font-size:13px;vertical-align:top;text-align:left;min-width:110px;color:#1d1a14}.vcmp td.k{background:none;border:0;color:#6b6457;font-weight:700;min-width:80px}
.vtoast{position:fixed;left:50%;bottom:90px;transform:translateX(-50%);background:#1d1a14;color:#fff;padding:9px 16px;border-radius:999px;font-size:14px;z-index:80}
.vgo{display:block;width:100%;margin:10px 0 0;padding:14px;border:0;border-radius:14px;background:linear-gradient(90deg,#8a6508,#b8860b);color:#fff;font-weight:800;font-size:16px;text-align:left;line-height:1.3;cursor:pointer}
.vgo small{display:block;font-weight:500;font-size:13px;opacity:.92}
.vhide{display:none!important}
#vdays p,#vdays .vs,#vdays .var,#vdays .vcard{text-align:left}
.vmap{height:300px;border-radius:16px;overflow:hidden;border:1px solid #e6dfd0;margin:0 0 12px;background:#e9e4d8;z-index:0;position:relative}
.vpin{width:26px;height:26px;border-radius:50%;border:3px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.35);color:#fff;font:700 12px/20px system-ui;text-align:center}
.vvid{margin-top:8px}.vfr{width:100%;max-width:320px;aspect-ratio:9/16;border:0;border-radius:14px;display:block;margin:0 auto 6px;background:#000}
.vb.tk{background:#111;border-color:#111;color:#fff}
.vstar{font-size:13px;color:#8a6508;font-weight:700}
.vcount{display:flex;gap:6px;margin:10px 0 0}.vcount div{flex:1;background:#fff;border:1px solid #e6dfd0;border-radius:12px;padding:8px;text-align:center;font-size:12px;color:#6b6457}.vcount b{display:block;font-size:20px;color:#1d1a14}
.vsync{font-size:12px;font-weight:700;white-space:nowrap}.vsync.ok{color:#9ff0c8}.vsync.busy,.vsync.wait{color:#ffd77a}.vsync.off{color:#ffb4aa}
.vflash{animation:vfl 1.4s}@keyframes vfl{0%,60%{box-shadow:0 0 0 3px #b8860b}}
#vdTabs{position:fixed;left:0;right:0;bottom:0;z-index:20;background:#fff;border-top:1px solid #e6dfd0;display:flex;gap:6px;padding:6px 10px calc(6px + env(safe-area-inset-bottom,0px))}
#vdTabs button{flex:1;min-height:48px;border:0;border-radius:12px;background:none;font:700 14px system-ui;color:#6b6457;cursor:pointer}#vdTabs button.on{background:#e3f1ec;color:#0f6b57}
body.vdtabs{padding-bottom:72px}
.vrevh{font-weight:800;color:#0f6b57;font-size:14px}.vagree{margin-top:6px;background:#fff6df;color:#8a6508;border-radius:10px;padding:6px 10px;font-weight:700;font-size:14px}
.vsheet{text-align:left}.vsheet input:not([type=file]),.vsheet textarea,.vsheet select{font:16px system-ui;color:#1d1a14;background:#fff;border:1px solid #e6dfd0;border-radius:10px;padding:9px 10px;width:100%;box-sizing:border-box}.vqr .vs{text-align:right}
.vstars{display:flex;gap:4px;margin-top:4px}.vstars button{font-size:32px;line-height:1;background:none;border:0;color:#d9d2c3;cursor:pointer;padding:2px}.vstars button.on{color:#f2b01e}
.vq{background:#fff;border:1px solid #e6dfd0;border-radius:14px;padding:10px 12px;margin-top:12px}.vq summary{font-weight:800;cursor:pointer;min-height:32px}.vqr{border-top:1px solid #efe9dc;padding:10px 0}.vqt{display:flex;gap:10px;align-items:flex-start;margin-bottom:6px}.vqe{font-size:24px}.vqar{font-size:20px;font-weight:700;direction:rtl;text-align:right}
.vsum{background:#0f6b57;color:#fff;border-radius:18px;padding:14px;margin:12px 0}.vsum h3{margin:0 0 10px;color:#fff;font-size:17px}.vsum .vs{color:#d7efe6;margin-top:10px}.vsumg{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}.vsumg div{background:rgba(255,255,255,.13);border-radius:12px;padding:8px 4px;text-align:center}.vsumg b{display:block;font-size:18px}.vsumg small{font-size:11px;opacity:.85}
.vnext{background:#fff;border:2px solid #b8860b;border-radius:18px;padding:14px;margin:0 0 12px;color:#1d1a14}.vnext h2{margin:2px 0 2px;font-size:22px}
.vpray{background:#fff6df;border:1px solid #f0d58a;border-radius:14px;padding:10px 12px;margin:0 0 12px;display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap;color:#1d1a14}
.vnotes{background:#fbf8f1;border-radius:10px;padding:6px 10px;margin-top:6px;font-size:14px;line-height:1.55}
.vsmall .vb{min-height:34px;font-size:12px;padding:0 10px}.vstop.now .vcard{border:2px solid #b8860b}
.vwin{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px;margin-top:6px}`;document.head.appendChild(css);
// ---------- shell ----------
const root=el('div');root.id='vdays';root.className='vhide';document.body.appendChild(root);
function open(){root.classList.remove('vhide');document.body.style.overflow='hidden';render();load().then(()=>{syncR2();if(!root.classList.contains('vhide'))render()})}
function close(){root.classList.add('vhide');document.body.style.overflow='';if(location.hash==='#days')history.replaceState(null,'',location.pathname)}
const TABS=[['home','🏠','Home'],['plan','🗓','Plan'],['today','🚗','Today'],['compare','⚖️','Compare']];
function go(t){UI.tab=t;saveUI();render();root.scrollTop=0}
function render(){root.innerHTML='';const top=el('div','vtop');top.appendChild(el('h2',null,'Our venue days'));if(ME){const w=el('div');w.style.cssText='text-align:right;line-height:1.2';const nmEl=el('div','vs',ME);nmEl.style.color='#fff';w.appendChild(nmEl);const sd=el('div','vsync');sd.id='vdSync';w.appendChild(sd);top.appendChild(w)}top.appendChild(B('✕ Close','x',close));root.appendChild(top);setTimeout(syncDot);
 const m=el('div','vmain');root.appendChild(m);
 if(location.hash==='#driver'){driver(m);return}
 let ok=false;try{ok=localStorage.getItem('vd_ok')===CODE}catch(e){}
 if(!ok||!ME){gate(m);return}
 ({home,plan,today,compare})[UI.tab](m);
 const n=el('div','vnav');{const b=el('button');b.type='button';b.appendChild(el('b',null,'💚'));b.appendChild(document.createTextNode('Swipe'));b.onclick=close;n.appendChild(b)}TABS.forEach(([k,i,t])=>{const b=el('button',UI.tab===k?'on':'');b.type='button';b.appendChild(el('b',null,i));b.appendChild(document.createTextNode(t));b.onclick=()=>go(k);n.appendChild(b)});root.appendChild(n)}
function gate(m){m.appendChild(el('h3',null,'Who\'s using this?'));let pick=ME;const r=el('div','vrow');['Samira','Abdulqadir'].forEach(n=>{const c=el('button','vchip'+(pick===n?' on':''),n);c.type='button';c.onclick=()=>{pick=n;[...r.children].forEach(x=>x.classList.toggle('on',x===c))};r.appendChild(c)});m.appendChild(r);
 m.appendChild(el('label','vl','Family code'));const i=el('input');i.inputMode='numeric';i.maxLength=4;i.placeholder='4 digits';m.appendChild(i);
 const b=B('Continue','p w',()=>{if(!pick){toast('Tap your name');return}if(i.value!==CODE){toast('That code isn\'t right');return}ME=pick;try{localStorage.setItem('vd_who',ME);localStorage.setItem('vd_ok',CODE)}catch(e){}syncR2();render()});b.style.marginTop='12px';m.appendChild(b)}
// ---------- home ----------
const stCol=id=>({today:'y',back:'b',booked:'r',noreply:'r',ask:'p'})[stOf(id).st]||'p';
function home(m){
 m.appendChild(el('h3',null,'Pick an area'));const a=el('div','vareas');Object.keys(AN).forEach(k=>{const L=likedIn(k),seen=L.filter(v=>seenV(v.i)).length;const b=el('button',UI.area===k?'on':'');b.type='button';b.appendChild(document.createTextNode(AN[k]));b.appendChild(el('small',null,DB['area:'+k]?'✓ done':seen+'/'+L.length+' seen'));b.onclick=()=>{UI.area=k;saveUI();render()};a.appendChild(b)});m.appendChild(a);
 const L=likedIn(UI.area);
 const seenN=L.filter(v=>seenV(v.i)).length,backN=L.filter(v=>stOf(v.i).st==='back').length;
 const cn=el('div','vcount');[[L.length-seenN,'To visit'],[seenN,'Seen'],[backN,'Come back']].forEach(([n,t])=>{const d=el('div');d.appendChild(el('b',null,String(n)));d.appendChild(document.createTextNode(t));cn.appendChild(d)});m.appendChild(cn);
 const vs=(id,k)=>{const x=my(id,k);return canSee(id,k)?(did(id,k)?(x.na?'📅':(x.v!=null?VERD[x.v]:FACES[x.f]||'–')):'–'):'🔒'};
 const fav=ALL.filter(v=>anyRev(v.i)&&!isNA(v.i)).filter(v=>['s','a'].some(k=>canSee(v.i,k)&&my(v.i,k)&&my(v.i,k).v!=null&&my(v.i,k).v<3)).sort((a,b)=>bestV(a.i)-bestV(b.i));
 if(fav.length){const c=el('div','vcard');c.style.marginTop='12px';c.appendChild(el('b',null,'⭐ Our favourites so far'));fav.slice(0,6).forEach(v=>c.appendChild(el('div',null,nm(v)+' · Samira '+vs(v.i,'s')+' · Abdulqadir '+vs(v.i,'a'))));m.appendChild(c)}
 const backs=ALL.filter(v=>DB['st:'+v.i]&&stOf(v.i).st==='back');if(backs.length){const c=el('div','vcard');if(!fav.length)c.style.marginTop='12px';c.appendChild(el('b',null,'📅 Said come back'));backs.forEach(v=>{const r=el('div','vrow');r.style.marginTop='4px';const t=el('span',null,nm(v)+' · '+(stOf(v.i).back||'ask them'));t.style.flex='1';r.appendChild(t);if(v.p)r.appendChild(A(wa(v.p),'💬'));c.appendChild(r)});m.appendChild(c)}
 m.appendChild(el('h3',null,AN[UI.area]+' map'));
 m.appendChild(mapBox(L.map(v=>({la:v.la,lo:v.lo,n:nm(v),c:stCol(v.i),go:()=>{const e=document.getElementById('vc'+v.i);if(e){e.scrollIntoView({behavior:'smooth',block:'center'});e.classList.remove('vflash');void e.offsetWidth;e.classList.add('vflash')}}}))));
 m.appendChild(el('p','vs','Green come today · Gold come back · Red booked or no reply · Black not asked yet. Tap a pin to jump to it.'));
 m.appendChild(el('h3',null,AN[UI.area]+' venues'));m.appendChild(el('p','vs','Message each one, then set what they replied.'));
 if(!L.length)m.appendChild(el('div','vcard','No venues here yet. Add one below, or like some in Round 2.'));
 L.forEach(v=>{const c=el('div','vcard');c.id='vc'+v.i;const h=el('div','vrow');h.appendChild(el('b',null,nm(v))).style.flex='1';const S=stOf(v.i),lab=STS[S.st];h.appendChild(el('span','vtag '+lab[1],lab[0]+(S.back?' · '+S.back:'')));c.appendChild(h);
  if(v.a&&v.a!==v.n)c.appendChild(el('div','var',v.a));
  if(R2LAB[v.i])c.appendChild(el('div','vs','⭐ '+R2LAB[v.i].join(' · ')));else if(LIKEDBY[v.i]){const w=[...LIKEDBY[v.i]];c.appendChild(el('div','vs','💚 Liked by '+(w.length>1?'both of you':w[0])))}
  const meta=[v.t,v.d].filter(Boolean).join(' · ');if(v.r||meta){const x=el('div');if(v.r)x.appendChild(el('span','vstar','★ '+v.r+(v.c?' ('+v.c+' reviews)':'')+'  '));x.appendChild(el('span','vs',meta));c.appendChild(x)}
  c.appendChild(revealBox(v.i));if(anyRev(v.i)&&!did(v.i,myKey()))0;else if(seenV(v.i)){const e=B('✏️ Edit my review','',()=>reviewSheet(v.i));e.style.marginTop='6px';c.appendChild(e)}
  const r=el('div','vrow');r.style.marginTop='8px';r.appendChild(A(mapLink(v),'📍 Map'));if(v.p)r.appendChild(A(wa(v.p,ASK),'💬 Ask to visit'));c.appendChild(r);
  c.appendChild(vidBox(v));
  const r2=el('div','vrow');r2.style.marginTop='8px';r2.appendChild(el('span','vs','They replied:'));const sel=el('select');sel.style.width='auto';sel.style.flex='1';Object.entries(STS).forEach(([k,[x]])=>{const o=el('option',null,x);o.value=k;if(S.st===k)o.selected=true;sel.appendChild(o)});sel.onchange=()=>{let back='';if(sel.value==='back')back=prompt('When did they say to come?','')||'';put('st:'+v.i,{st:sel.value,back});render()};r2.appendChild(sel);c.appendChild(r2);
  if(v.p)c.appendChild(el('div','vs','+966 '+v.p.replace(/^0/,'')));m.appendChild(c)});
 const ad=el('div','vcard');ad.appendChild(el('b',null,'➕ Add a venue to '+AN[UI.area]));const q=el('input');q.placeholder='Search our list (English or Arabic)';ad.appendChild(q);const res=el('div');ad.appendChild(res);
 q.oninput=()=>{res.innerHTML='';const s=q.value.trim().toLowerCase();if(s.length<2)return;ALL.filter(v=>(v.n+' '+(v.a||'')).toLowerCase().includes(s)).slice(0,6).forEach(v=>{const b=B(nm(v)+' · '+AN[v.ar],'',()=>{const k='add:'+v.ar;put(k,[...new Set([...(DB[k]||[]),v.i])]);UI.area=v.ar;saveUI();toast('Added');render()});b.style.margin='6px 6px 0 0';res.appendChild(b)})};
 const nb=B('Not in our list? Add it from a link','',()=>{nb.remove();nf.classList.remove('vhide')});nb.style.marginTop='10px';ad.appendChild(nb);
 const nf=el('div','vhide');const fld=(lab,ph)=>{nf.appendChild(el('label','vl',lab));const i=el('input');i.placeholder=ph;nf.appendChild(i);return i};
 const fn=fld('Venue name','e.g. Moon City Chalets'),ft=fld('TikTok link (optional)','https://www.tiktok.com/...'),fm=fld('Google Maps link (optional)','https://maps.google.com/...'),fp=fld('Phone (optional)','05x xxx xxxx');
 const sv=B('Add to '+AN[UI.area],'p w',()=>{const n=fn.value.trim();if(!n){toast('Add a name');return}const t=ft.value.trim(),mp=fm.value.trim();const vid=(t.match(/video\/(\d+)/)||[])[1]||'';const g=mp.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/)||mp.match(/[?&]q(?:uery)?=(-?\d+\.\d+),(-?\d+\.\d+)/);
  const list=(DB.custom||[]).slice();const id=1000+list.length+Math.floor(Math.random()*900);list.push({i:id,n,a:'',t:'Venue',ar:UI.area,p:fp.value.trim(),u:t,v:vid,m:mp,la:g?+g[1]:null,lo:g?+g[2]:null,d:''});put('custom',list);const k='add:'+UI.area;put(k,[...new Set([...(DB[k]||[]),id])]);toast('Added');render()});sv.style.marginTop='10px';nf.appendChild(sv);ad.appendChild(nf);m.appendChild(ad);
 m.appendChild(B('🗓 Plan a visit day for '+AN[UI.area],'p w',()=>go('plan')))}
// ---------- plan ----------
const DEFPICK=[{n:'Abdulqadir (Al Rawabi)',la:24.4445,lo:39.6555,u:''},{n:'Sister\'s house',la:24.4185,lo:39.6455,u:''},{n:'Samira\'s house',la:24.4555,lo:39.6165,u:''}];
function curPlan(){return DB.plan||{date:'',start:'16:00',pick:DEFPICK,sel:[],area:UI.area,stops:null,done:{}}}
function plan(m){const P=JSON.parse(JSON.stringify(curPlan()));
 m.appendChild(el('h3',null,'Plan a visit day'));
 const c=el('div','vcard');c.appendChild(el('label','vl','Date'));const d=el('input');d.type='date';d.value=P.date;d.onchange=()=>P.date=d.value;c.appendChild(d);
 c.appendChild(el('label','vl','Driver picks up at'));const t=el('input');t.type='time';t.value=P.start;t.onchange=()=>P.start=t.value;c.appendChild(t);
 c.appendChild(el('label','vl','Pickups, in order'));const pl=el('div');c.appendChild(pl);
 const drawP=()=>{pl.innerHTML='';P.pick.forEach((p,i)=>{const w=el('div','vcard');w.style.padding='8px';const n=el('input');n.value=p.n;n.oninput=()=>p.n=n.value;w.appendChild(n);const u=el('input');u.placeholder='Google Maps link (optional)';u.value=p.u||'';u.oninput=()=>p.u=u.value;u.style.marginTop='6px';w.appendChild(u);const r=el('div','vrow');r.style.marginTop='6px';r.appendChild(B('📍 Use where I am now','',()=>{navigator.geolocation?navigator.geolocation.getCurrentPosition(g=>{p.la=g.coords.latitude;p.lo=g.coords.longitude;toast('Location set')},()=>toast('Location not allowed')):toast('Not available')}));r.appendChild(B('✕','',()=>{P.pick.splice(i,1);drawP()}));w.appendChild(r);pl.appendChild(w)})};drawP();
 c.appendChild(B('➕ Add a pickup','',()=>{P.pick.push({n:'New pickup',la:24.4672,lo:39.6111,u:''});drawP()}));c.appendChild(el('p','vs','The route starts from the last pickup. The Google Maps link is what the driver taps.'));m.appendChild(c);
 m.appendChild(el('h3',null,'Which venues? ('+AN[UI.area]+')'));const L=likedIn(UI.area);if(!P.sel.length||P.area!==UI.area)P.sel=L.filter(v=>stOf(v.i).st==='today'&&!DB['rev:'+v.i]&&!seenV(v.i)).map(v=>v.i);
 L.forEach(v=>{const on=()=>P.sel.includes(v.i);const c=el('div','vcard vrow');c.style.cursor='pointer';const bx=el('b',null,on()?'☑':'☐');bx.style.fontSize='22px';c.appendChild(bx);const dd=el('div');dd.style.flex='1';dd.appendChild(el('div',null,nm(v)));const S=stOf(v.i);dd.appendChild(el('span','vtag '+STS[S.st][1],STS[S.st][0]+(S.back?' · '+S.back:'')));c.appendChild(dd);c.onclick=()=>{P.sel=on()?P.sel.filter(x=>x!==v.i):[...P.sel,v.i];bx.textContent=on()?'☑':'☐'};m.appendChild(c)});
 m.appendChild(el('p','vs','Nearest venue first, never before its opening time (from notes like "after 5pm" or "after Asr"). 20 minutes at each venue plus a 10 minute buffer. Maghrib and Isha at the nearest local masjid, using that day\'s real prayer times.'));
 m.appendChild(B('Build our day','p w',async()=>{if(!P.date){toast('Pick a date');return}if(!P.sel.length){toast('Tick at least one venue');return}P.area=UI.area;P.stops=await build(P);P.done={};put('plan',P);go('today')}))}
async function prayers(date){const[y,mo,da]=date.split('-');try{const j=await (await fetch('https://api.aladhan.com/v1/timings/'+da+'-'+mo+'-'+y+'?latitude=24.4672&longitude=39.6111&method=4')).json();const T=j.data.timings;return{Asr:T.Asr.slice(0,5),Maghrib:T.Maghrib.slice(0,5),Isha:T.Isha.slice(0,5),src:'live'}}catch(e){return{Asr:'15:25',Maghrib:'17:46',Isha:'19:16',src:'est'}}}
function openAt(id,PR){const b=String(stOf(id).back||'');let m=b.match(/after\s*(\d{1,2})(?::(\d\d))?\s*(am|pm)?/i);if(m){let h=+m[1];if(!m[3]||/pm/i.test(m[3])){if(h<12)h+=12}return h*60+(+m[2]||0)}if(/after\s*asr/i.test(b)||/بعد العصر/.test(b))return mins(PR.Asr)+15;if(/after\s*maghrib/i.test(b))return mins(PR.Maghrib)+15;return 0}
async function build(P){const PR=await prayers(P.date);const out=[];let t=mins(P.start);let cur=null;
 P.pick.forEach((p,i)=>{if(cur)t+=drive(cur,p);out.push({k:'pick',t:hm(t),n:(i?'Pick up · ':'🚗 Leave · ')+p.n,u:p.u||'',la:p.la,lo:p.lo,auto:i?[]:['👋 Bismillah, let\'s go!']});t+=3;cur=p});
 const q=Object.entries(PR).filter(([k])=>k!=='src').map(([k,v])=>[k,mins(v)]).filter(([k,v])=>v>=mins(P.start));let left=P.sel.map(vById).filter(Boolean);
 const pray=(until)=>{while(q.length&&until>=q[0][1]){const[k,pt]=q.shift();const at=Math.max(t+5,pt);out.push({k:'pray',t:hm(at),n:'🕌 Pray '+k,d:'Nearest local masjid · tap to find one close by',auto:['🤲 '+k+' time is '+hm(pt)],la:cur.la,lo:cur.lo,mq:1});t=at+20}};
 const arrOf=v=>v.la!=null?t+drive(cur,v):t+15;
 while(left.length){const ready=left.filter(v=>openAt(v.i,PR)<=arrOf(v));let v;
  if(ready.length){ready.sort((a,b)=>(a.la==null)-(b.la==null)||km(cur,a)-km(cur,b));v=ready[0]}else{left.sort((a,b)=>openAt(a.i,PR)-openAt(b.i,PR));v=left[0]}
  left=left.filter(x=>x!==v);let arr=Math.max(arrOf(v),openAt(v.i,PR));pray(arr);arr=Math.max(arrOf(v),openAt(v.i,PR));
  const bk=String(stOf(v.i).back||''),lab=(R2LAB[v.i]||[]).join(' ');const notes=[];if(!out.some(o=>o.k==='v'))notes.push('🎉 First stop of the day!');if(/after/i.test(bk))notes.push('⏰ '+bk);else if(bk)notes.push('📝 '+bk);if(/not sure/.test(lab))notes.push('🤔 Samira\'s "not sure" one, skip it if you\'re tired');if(/must/.test(lab))notes.push('⭐ On Samira\'s must visit list');
  const mins_=20+(P.extra&&P.extra[v.i]||0);out.push({k:'v',id:v.i,t:hm(arr),n:nm(v),a:v.a,d:AN[v.ar]+(v.d?' · '+v.d:''),auto:notes,len:mins_,p:v.p,la:v.la,lo:v.lo});t=arr+mins_+5;if(v.la!=null)cur=v}
 pray(t+30);out.push({k:'home',t:hm(t+10),n:'🏠 Drop everyone home',auto:['🚗 About '+hm(t+10)+' back on the road']});out.src=PR.src;return {list:out,pr:PR}}
// ---------- today ----------
const nowM=()=>{const d=new Date();return d.getHours()*60+d.getMinutes()};
const localDate=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const goLink=s=>'https://www.google.com/maps/dir/?api=1&destination='+s.la+','+s.lo+'&travelmode=driving';
const ONWAY='السلام عليكم ورحمة الله وبركاته\nنحن في الطريق إليكم إن شاء الله، نصل بعد ١٠ دقائق تقريبًا';
const LATE='السلام عليكم ورحمة الله وبركاته\nنعتذر، سنتأخر حوالي ١٥ دقيقة إن شاء الله';
function stopT(P,i,s){return hm(mins(s.t)+((P.lateFrom!=null&&i>=P.lateFrom)?(P.late||0):0))}
async function rebuild(P){P.stops=await build(P);put('plan',P);render()}
function noteSheet(idx){const P=JSON.parse(JSON.stringify(DB.plan));P.notes=P.notes||{};const N=Object.assign({e:'⭐',t:''},P.notes[idx]||{});sheet((s,close)=>{
 s.appendChild(el('h3',null,'✏️ Note for '+P.stops.list[idx].n));s.appendChild(el('label','vl','Pick an emoji'));
 const E=['⭐','🔥','💡','⚠️','⏰','💰','❤️','🤔','📸','🍽️','👰','🅿️'];s.appendChild(chips(E,(i,x)=>N.e===x,(i,x)=>N.e=x,true));
 s.appendChild(el('label','vl','Note'));const i=el('input');i.value=N.t;i.placeholder='e.g. ask about the April price';i.oninput=()=>N.t=i.value;s.appendChild(i);
 const r=el('div','vrow');r.style.marginTop='12px';r.appendChild(B('Remove','',()=>{delete P.notes[idx];put('plan',P);close()}));const sv=B('Save note','p',()=>{P.notes[idx]=N;put('plan',P);close()});sv.style.flex='1';r.appendChild(sv);s.appendChild(r)})}
function daySummary(P){const L=P.stops.list.filter(s=>s.k==='v');const line=id=>['s','a'].map(p=>{if(!canSee(id,p)||!did(id,p))return null;const x=my(id,p);return who(p)+' '+(x.na?'📅 not available':(x.f!=null?FACES[x.f]:'')+(x.v!=null?' '+VERD[x.v]:''))}).filter(Boolean).join(' · ');
 return '*'+AN[P.area]+' day* 🚗\n'+new Date(P.date+'T12:00').toDateString()+'\n\n'+L.map((s,i)=>(i+1)+'. *'+s.n+'*\n'+(line(s.id)||'not reviewed yet')).join('\n\n')}
function today(m){const P=DB.plan;if(!P||!P.stops){m.appendChild(el('div','vcard','No day planned yet.'));m.appendChild(B('🗓 Plan a visit day','p w',()=>go('plan')));return}
 const S=P.stops,pr=S.pr,list=S.list,isToday=P.date===localDate();
 const vn=list.filter(s=>s.k==='v'),first=list[0],last=list[list.length-1];
 // summary
 const sm=el('div','vsum');sm.appendChild(el('h3',null,'🚗 '+AN[P.area]+' day · '+new Date(P.date+'T12:00').toDateString()));
 const g=el('div','vsumg');[['🚗','Leave',first.t],['🏛️','Venues',String(vn.length)],['✅','Seen',String(vn.filter(s=>P.done&&P.done[s.id]).length)],['🏠','Home',stopT(P,list.length-1,last)]].forEach(([e,l,v])=>{const d=el('div');d.appendChild(el('span',null,e));d.appendChild(el('b',null,v));d.appendChild(el('small',null,l));g.appendChild(d)});sm.appendChild(g);
 sm.appendChild(el('div','vs','🕌 Asr '+pr.Asr+' · Maghrib '+pr.Maghrib+' · Isha '+pr.Isha+(pr.src==='live'?'':' (estimated)')));m.appendChild(sm);
 // prayer heads-up
 if(isToday){const n=nowM();[['Maghrib',pr.Maghrib],['Isha',pr.Isha],['Asr',pr.Asr]].forEach(([k,t])=>{const d=mins(t)-n;if(d>0&&d<=15){const b=el('div','vpray');b.appendChild(el('b',null,'🕌 '+k+' in '+d+' min'));const here=list.find((s,i)=>!(s.id&&P.done&&P.done[s.id])&&s.la!=null)||first;b.appendChild(A('https://www.google.com/maps/search/%D9%85%D8%B3%D8%AC%D8%AF/@'+here.la+','+here.lo+',16z','📍 Masjids nearby'));m.appendChild(b)}})}
 // next stop
 const ni=list.findIndex(s=>s.k==='v'&&!(P.done&&P.done[s.id]));
 if(ni>-1){const s=list[ni];const c=el('div','vnext');c.appendChild(el('div','vs','👉 NEXT STOP · '+stopT(P,ni,s)));c.appendChild(el('h2',null,s.n));if(s.a&&s.a!==s.n)c.appendChild(el('div','var',s.a));
  const r=el('div','vrow');if(s.la!=null)r.appendChild(A(goLink(s),'🧭 Go','g'));if(s.p){r.appendChild(A(wa(s.p,ONWAY),'💬 On our way','p'));r.appendChild(A('tel:+966'+s.p.replace(/\D/g,'').replace(/^0/,''),'📞 Call'))}c.appendChild(r);
  const r2=el('div','vrow');r2.style.marginTop='8px';r2.appendChild(B('⏳ Running 15 min late','',()=>{const P2=JSON.parse(JSON.stringify(P));P2.late=(P2.late||0)+15;P2.lateFrom=ni;put('plan',P2);if(s.p)window.open(wa(s.p,LATE),'_blank');render()}));
  r2.appendChild(B('📝 Review','',()=>reviewSheet(s.id)));c.appendChild(r2);m.appendChild(c)}
 else m.appendChild(el('div','vnext','🎉 All venues done! Tap End of day review below.'));
 // map + route
 const pts=list.filter(s=>s.la!=null&&s.k!=='pray').map(s=>s.la+','+s.lo);m.appendChild(mapBox(list.filter(s=>s.la!=null).map(s=>({la:s.la,lo:s.lo,n:s.t+' · '+s.n,c:s.k==='pray'?'m':s.k==='pick'?'p':'y'})),{num:true,route:true}));
 if(pts.length>1)m.appendChild(A('https://www.google.com/maps/dir/?api=1&origin='+pts[0]+'&destination='+pts[pts.length-1]+'&waypoints='+encodeURIComponent(pts.slice(1,-1).join('|'))+'&travelmode=driving','🗺 Open the whole route in Google Maps','g w'));
 const dr=A('https://wa.me/?text='+encodeURIComponent('السلام عليكم، هذا مسار اليوم إن شاء الله 👇\nToday\'s route 👇\n'+location.origin+location.pathname+'#driver'),'🚕 Send the route to our driver','w');dr.style.marginTop='8px';m.appendChild(dr);
 if(P.late)m.appendChild(el('p','vs','⏳ Times after the next stop include '+P.late+' min running late.'));
 m.appendChild(el('h3',null,'🗓 Timeline'));
 list.forEach((s,i)=>{const done=s.id&&P.done&&P.done[s.id];const d=el('div','vstop '+(s.k==='pray'?'pray':s.k==='v'?'':'pick')+(done?' ok':'')+(i===ni?' now':''));d.appendChild(el('div','vt',stopT(P,i,s)));const c=el('div','vcard');c.appendChild(el('h4',null,(done?'✅ ':'')+s.n));if(s.a&&s.a!==s.n)c.appendChild(el('div','var',s.a));if(s.d)c.appendChild(el('div','vs',s.d));
  const notes=[...(s.auto||[])];const N=P.notes&&P.notes[i];if(N&&N.t)notes.push(N.e+' '+N.t);if(notes.length){const nb=el('div','vnotes');notes.forEach(t=>nb.appendChild(el('div',null,t)));c.appendChild(nb)}
  const r=el('div','vrow');r.style.marginTop='8px';if(s.mq&&s.la!=null)r.appendChild(A('https://www.google.com/maps/search/%D9%85%D8%B3%D8%AC%D8%AF/@'+s.la+','+s.lo+',16z','📍 Masjids nearby'));else if(s.u)r.appendChild(A(s.u,'📍 Pin'));else if(s.la!=null)r.appendChild(A(goLink(s),'🧭 Go'));
  if(s.id){if(s.p)r.appendChild(A(wa(s.p,ONWAY),'💬 On our way'));const vv=vById(s.id);if(vv&&tkUrl(vv))r.appendChild(B('▶','tk',()=>vidSheet(vv)));
   const mine=did(s.id,myKey());r.appendChild(B(mine?'✓ Edit my review':'Done here · my review','p',()=>reviewSheet(s.id)));}
  c.appendChild(r);
  const r3=el('div','vrow vsmall');r3.appendChild(B('✏️ Note','',()=>noteSheet(i)));
  if(s.id&&!done){r3.appendChild(B('−10 min','',()=>{const P2=JSON.parse(JSON.stringify(P));P2.extra=P2.extra||{};P2.extra[s.id]=Math.max(-15,(P2.extra[s.id]||0)-10);rebuild(P2)}));r3.appendChild(B('+10 min','',()=>{const P2=JSON.parse(JSON.stringify(P));P2.extra=P2.extra||{};P2.extra[s.id]=(P2.extra[s.id]||0)+10;rebuild(P2)}));
   if(!did(s.id,myKey()))r3.appendChild(B('Skip','',()=>{const P2=JSON.parse(JSON.stringify(P));P2.sel=P2.sel.filter(x=>x!=s.id);rebuild(P2);toast('Skipped, times updated')}))}
  c.appendChild(r3);if(s.id)c.appendChild(revealBox(s.id));d.appendChild(c);m.appendChild(d)});
 m.appendChild(B('🏁 Finish the '+AN[P.area],'g w',()=>areaSheet(P.area)));const sp=el('div');sp.style.height='8px';m.appendChild(sp);m.appendChild(B('🌙 End of day review','w',()=>daySheet(P.date)));
 const sp2=el('div');sp2.style.height='8px';m.appendChild(sp2);m.appendChild(A('https://wa.me/?text='+encodeURIComponent(daySummary(P)),'📲 Send today\'s summary on WhatsApp','p w'))}
// ---------- driver view (no code, route only) ----------
function driver(m){const P=DB.plan;m.appendChild(el('h3',null,'🚕 Today\'s route'));if(!P||!P.stops){m.appendChild(el('div','vcard','No route yet. Ask us to send it again.'));return}
 const list=P.stops.list.filter(s=>s.k!=='pray');m.appendChild(el('p','vs',new Date(P.date+'T12:00').toDateString()+' · tap 🧭 Go for directions to each stop'));
 list.forEach((s,i)=>{const c=el('div','vcard');const h=el('div','vrow');h.appendChild(el('b',null,(i+1)+'. '+s.n.replace(/^🚗 Leave · |^Pick up · /,'')));c.appendChild(h);if(s.a&&s.a!==s.n)c.appendChild(el('div','var',s.a));c.appendChild(el('div','vs','🕐 about '+stopT(P,P.stops.list.indexOf(s),s)));
  const r=el('div','vrow');r.style.marginTop='6px';if(s.u)r.appendChild(A(s.u,'🧭 Go','g'));else if(s.la!=null)r.appendChild(A(goLink(s),'🧭 Go','g'));if(s.p)r.appendChild(A('tel:+966'+s.p.replace(/\D/g,'').replace(/^0/,''),'📞 +966 '+s.p.replace(/^0/,'')));c.appendChild(r);m.appendChild(c)});
 const pts=list.filter(s=>s.la!=null).map(s=>s.la+','+s.lo);if(pts.length>1)m.appendChild(A('https://www.google.com/maps/dir/?api=1&origin='+pts[0]+'&destination='+pts[pts.length-1]+'&waypoints='+encodeURIComponent(pts.slice(1,-1).join('|'))+'&travelmode=driving','🗺 Whole route in Google Maps','g w'))}
// ---------- sheets ----------
function sheet(fill,onOut){const bg=el('div','vsbg');const s=el('div','vsheet');s.appendChild(el('div','vgrab'));bg.appendChild(s);bg.onclick=e=>{if(e.target===bg){if(onOut)onOut();bg.remove();render()}};fill(s,()=>{bg.remove();render()});document.body.appendChild(bg)}
function vidSheet(v){sheet((s,close)=>{s.appendChild(el('h3',null,nm(v)));s.appendChild(vidBox(v,true));const b=B('Close','w',close);b.style.marginTop='10px';s.appendChild(b)})}
function faces(cur,set){const f=el('div','vstars');const paint=v=>[...f.children].forEach((b,j)=>b.classList.toggle('on',v!=null&&j<5-v));for(let n=1;n<=5;n++){const b=el('button',null,'★');b.type='button';b.setAttribute('aria-label',n+' stars');b.onclick=()=>{set(5-n);paint(5-n)};f.appendChild(b)}paint(cur);return f}
function chips(list,isOn,tog,single){const r=el('div','vrow');list.forEach((x,i)=>{const c=el('button','vchip'+(isOn(i,x)?' on':''),x);c.type='button';c.onclick=()=>{tog(i,x);if(single)[...r.children].forEach((b,j)=>b.classList.toggle('on',j===i&&isOn(i,x)));else c.classList.toggle('on')};r.appendChild(c)});return r}
function reviewSheet(id){const v=vById(id);const k=myKey(),ot=k==='s'?'a':'s';const DK='vd_draft_'+id+'_'+k;
 let R=Object.assign({f:null,v:null,tags:[],must:{},price:'',note:'',na:false,back:'',ans:{},shots:[],dep:''},JSON.parse(JSON.stringify(DB['rv:'+id+':'+k]||my(id,k)||{})));let PH=(DB['ph:'+id+':'+k]||[]).slice();
 try{const d=JSON.parse(localStorage.getItem(DK)||'null');if(d&&d.R&&(!R.at||d.t>R.at)){R=Object.assign(R,d.R);PH=d.PH||PH;setTimeout(()=>toast('Picked up where you left off'),300)}}catch(e){}
 R.ans=R.ans||{};R.shots=R.shots||[];
 const draft=()=>{try{localStorage.setItem(DK,JSON.stringify({t:Date.now(),R,PH}))}catch(e){}};
 const valid=()=>R.na||R.f!=null||R.v!=null;let saved=false;
 const mark=()=>{const P=DB.plan;if(P&&P.stops&&P.stops.list.some(x=>x.id==id)){P.done=P.done||{};P.done[id]=true;put('plan',P)}};
 const commit=(quiet)=>{if(saved||!valid())return false;saved=true;R.at=Date.now();put('rv:'+id+':'+k,R);put('ph:'+id+':'+k,PH);if(R.na)put('st:'+id,{st:'back',back:R.back||''});mark();try{localStorage.removeItem(DK)}catch(e){}
  setTimeout(()=>load().then(()=>{if(!document.querySelector('.vsbg')&&!root.classList.contains('vhide')){const y=root.scrollTop;render();root.scrollTop=y}}),900);
  if(!quiet)toast(did(id,ot)?'Saved · revealed 👀':'Saved · waiting for '+who(ot));return true};
 const tick=setInterval(draft,1500);const onHide=()=>{if(document.visibilityState==='hidden'){draft();commit(true)}};document.addEventListener('visibilitychange',onHide);
 const cleanup=()=>{clearInterval(tick);document.removeEventListener('visibilitychange',onHide)};
 sheet((s,close)=>{const done=()=>{cleanup();close()};
 s.appendChild(el('h3',null,nm(v)));if(v.a&&v.a!==v.n)s.appendChild(el('div','var',v.a));s.appendChild(el('div','vs','🔒 Your own review, '+ME+'. '+who(ot)+' sees it once you\'ve both reviewed. It saves as you go.'));s.appendChild(vidBox(v));
 const nb=el('button','vchip'+(R.na?' on':''),'📅 Not available today');nb.type='button';nb.style.margin='10px 0';s.appendChild(nb);
 const back=el('div',R.na?'':'vhide');back.appendChild(el('label','vl','They said come back'));const bi=el('input');bi.placeholder='e.g. Sunday after Asr';bi.value=R.back||'';bi.oninput=()=>R.back=bi.value;back.appendChild(bi);s.appendChild(back);
 const body=el('div');nb.onclick=()=>{R.na=!R.na;nb.classList.toggle('on',R.na);back.classList.toggle('vhide',!R.na)};
 body.appendChild(el('label','vl','⭐ How many stars?'));body.appendChild(faces(R.f,i=>R.f=i));
 body.appendChild(el('label','vl','🏆 Your verdict'));body.appendChild(chips(VERD,i=>R.v===i,i=>R.v=R.v===i?null:i,true));
 // questions
 const qd=el('details','vq');const qs=el('summary',null,'❓ Questions to ask them (Arabic to show staff)');qd.appendChild(qs);
 QS.forEach(([q,e,en,ar])=>{const row=el('div','vqr');const top=el('div','vqt');top.appendChild(el('span','vqe',e));const tx=el('div');tx.appendChild(el('div','vqar',ar));tx.appendChild(el('div','vs',en));top.appendChild(tx);row.appendChild(top);
  if(q==='price'){const i=el('input');i.inputMode='numeric';i.placeholder='SAR';i.value=R.price||'';i.oninput=()=>R.price=i.value.replace(/\D/g,'');row.appendChild(i)}
  else if(q==='dep'){const i=el('input');i.placeholder='e.g. 30% or 5,000';i.value=R.dep||'';i.oninput=()=>R.dep=i.value;row.appendChild(i)}
  else{const r2=el('div','vrow');[['✓ Yes',true],['✗ No',false]].forEach(([t,val])=>{const c=el('button','vchip'+(R.ans[q]===val?' on':''),t);c.type='button';c.onclick=()=>{R.ans[q]=R.ans[q]===val?null:val;
    if(['sep','cap','food','date'].includes(q))R.must[q]=R.ans[q];const tg=q==='bride'?'Bride\'s room ✓':q==='park'?'Good parking':null;if(tg){R.tags=R.tags.filter(x=>x!==tg);if(R.ans[q]===true)R.tags.push(tg)}
    [...r2.children].forEach(b=>b.classList.remove('on'));if(R.ans[q]===val)c.classList.add('on')};r2.appendChild(c)});row.appendChild(r2)}
  qd.appendChild(row)});body.appendChild(qd);
 body.appendChild(el('label','vl','🏷️ Quick tags'));body.appendChild(chips(TAGS,(i,x)=>R.tags.includes(x),(i,x)=>R.tags=R.tags.includes(x)?R.tags.filter(y=>y!==x):[...R.tags,x]));
 body.appendChild(el('label','vl','📸 Photo checklist'));body.appendChild(chips(SHOTS,(i,x)=>R.shots.includes(x),(i,x)=>R.shots=R.shots.includes(x)?R.shots.filter(y=>y!==x):[...R.shots,x]));
 body.appendChild(el('label','vl','🖼️ Your photos (up to 3)'));const fi=el('input');fi.type='file';fi.accept='image/*';fi.multiple=true;const th=el('div','vthumbs');const drawT=()=>{th.innerHTML='';PH.forEach((u,i)=>{const im=el('img');im.src=u;im.alt='';im.onclick=()=>{PH.splice(i,1);drawT()};th.appendChild(im)})};drawT();
 fi.onchange=()=>{[...fi.files].slice(0,3-PH.length).forEach(f=>{const rd=new FileReader();rd.onload=()=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas');const sc=360/Math.max(im.width,im.height);c.width=im.width*sc;c.height=im.height*sc;c.getContext('2d').drawImage(im,0,0,c.width,c.height);PH.push(c.toDataURL('image/jpeg',.6));drawT();draft()};im.src=rd.result};rd.readAsDataURL(f)})};body.appendChild(fi);body.appendChild(th);body.appendChild(el('div','vs','Tap a photo to remove it.'));
 body.appendChild(el('label','vl','📝 Your notes'));const ta=el('textarea');ta.rows=3;ta.placeholder='What stood out? 😍 🤔 👎';ta.value=R.note||'';ta.oninput=()=>R.note=ta.value;body.appendChild(ta);
 s.appendChild(body);const r=el('div','vrow');r.style.marginTop='14px';
 r.appendChild(B('Close','',()=>{draft();commit(false);done()}));const sv=B('Save my review','p',()=>{if(!valid()){toast('Pick stars or a verdict');return}commit(false);done()});sv.style.flex='1';r.appendChild(sv);s.appendChild(r)},
 ()=>{draft();commit(false);cleanup()})}
function areaSheet(k){const A0=JSON.parse(JSON.stringify(DB['area:'+k]||{feel:{},win:null,left:{}}));sheet((s,close)=>{
 s.appendChild(el('h3',null,'🏁 Finishing the '+AN[k]));s.appendChild(el('p','vs','About 30 seconds. You can skip.'));
 s.appendChild(el('label','vl','How do you each feel about the '+AN[k]+'?'));const w=el('div','vwho');['s','a'].forEach(x=>{const c=el('div','vcard');c.appendChild(el('b',null,who(x)));c.appendChild(faces(A0.feel[x],i=>A0.feel[x]=i));w.appendChild(c)});s.appendChild(w);
 const L=likedIn(k),seen=L.filter(v=>seenV(v.i));s.appendChild(el('label','vl',AN[k]+' winner'));if(seen.length)s.appendChild(chips(seen.map(nm),i=>A0.win===seen[i].i,i=>A0.win=A0.win===seen[i].i?null:seen[i].i,true));else s.appendChild(el('div','vs','Review a venue first'));
 const not=L.filter(v=>!seenV(v.i));if(not.length){s.appendChild(el('label','vl','Venues we didn\'t get to see'));not.forEach(v=>{const Lf=A0.left[v.i]||(A0.left[v.i]={want:null,why:null});const c=el('div','vcard');c.appendChild(el('b',null,nm(v)));c.appendChild(el('div','vs','Still want to visit?'));const why=el('div',Lf.want===false?'':'vhide');c.appendChild(chips(['Yes','No'],i=>Lf.want===(i===0),i=>{Lf.want=i===0;why.classList.toggle('vhide',Lf.want)},true));why.appendChild(el('div','vs','Why not?'));why.appendChild(chips(['Booked on our date','Too far','Not needed','Changed our minds'],i=>Lf.why===i,i=>Lf.why=i,true));c.appendChild(why);s.appendChild(c)})}
 const r=el('div','vrow');r.style.marginTop='12px';r.appendChild(B('Skip','',close));const sv=B('Save','p',()=>{put('area:'+k,A0);toast(AN[k]+' saved');close()});sv.style.flex='1';r.appendChild(sv);s.appendChild(r)})}
function daySheet(date){const key='day:'+date+':'+myKey();const D0=Object.assign({feel:null,best:'',worry:'',next:''},DB[key]||{});sheet((s,close)=>{
 s.appendChild(el('h3',null,'🌙 How was today, '+ME+'?'));s.appendChild(el('p','vs','Optional. A few taps while it\'s fresh.'));s.appendChild(faces(D0.feel,i=>D0.feel=i));
 [['best','Best moment today'],['worry','Anything that worried you'],['next','Anything to change next time']].forEach(([k,t])=>{s.appendChild(el('label','vl',t));const i=el('input');i.value=D0[k];i.oninput=()=>D0[k]=i.value;s.appendChild(i)});
 const r=el('div','vrow');r.style.marginTop='12px';r.appendChild(B('Skip','',close));const sv=B('Save','p',()=>{put(key,D0);toast('Saved');close()});sv.style.flex='1';r.appendChild(sv);s.appendChild(r)})}
// ---------- compare ----------
function winners(m){const me=myKey();const areas=Object.keys(AN).filter(k=>ALL.some(v=>v.ar===k&&seenV(v.i)));if(!areas.length)return;
 m.appendChild(el('h3',null,'🏆 Winners by area'));
 areas.forEach(k=>{const L=ALL.filter(v=>v.ar===k&&seenV(v.i));const c=el('div','vcard');c.appendChild(el('b',null,AN[k]+(DB['area:'+k]&&DB['area:'+k].win?' · area winner: '+nm(vById(DB['area:'+k].win)):'')));
  const top=p=>{const c2=L.filter(v=>did(v.i,p)&&!my(v.i,p).na).sort((a,b)=>{const x=my(a.i,p),y=my(b.i,p);return (x.v??9)-(y.v??9)||(x.f??9)-(y.f??9)})[0];return c2};
  const g=el('div','vwin');let picks={};['s','a'].forEach(p=>{const t=top(p);picks[p]=t;const d=el('div');d.appendChild(el('div','vs',who(p)+"'s top"));
   if(!t)d.appendChild(el('div',null,'–'));else if(p!==me&&!L.filter(v=>did(v.i,p)).every(v=>did(v.i,me)))d.appendChild(el('div',null,'🔒 review the same venues to see'));else{d.appendChild(el('b',null,nm(t)));const x=my(t.i,p);d.appendChild(el('div','vs',(x.v!=null?VERD[x.v]+' ':'')+(x.f!=null?FACES[x.f]:'')))}g.appendChild(d)});
  c.appendChild(g);if(picks.s&&picks.a&&picks.s.i===picks.a.i&&L.filter(v=>did(v.i,'a')).every(v=>did(v.i,me))&&L.filter(v=>did(v.i,'s')).every(v=>did(v.i,me)))c.appendChild(el('div','vagree','💛 You both picked '+nm(picks.s)));m.appendChild(c)})}
function compare(m){const rv=ALL.filter(v=>seenV(v.i));UI.cmp=(UI.cmp||[]).filter(i=>rv.some(v=>v.i===i));if(!UI.cmp.length)UI.cmp=rv.slice().sort((a,b)=>bestV(a.i)-bestV(b.i)).slice(0,3).map(v=>v.i);
 const all=ALL.filter(v=>anyRev(v.i)).sort((a,b)=>Math.max(...['s','a'].map(k=>(my(b.i,k)||{}).at||0))-Math.max(...['s','a'].map(k=>(my(a.i,k)||{}).at||0)));
 m.appendChild(el('h3',null,'👀 Reveal, venue by venue'));m.appendChild(el('p','vs','Each of you reviews on your own phone. A venue opens for both of you once you\'ve both reviewed it. Updates every 20 seconds.'));
 if(!all.length)m.appendChild(el('div','vcard','No reviews yet. Tap "Done here" on Today after each venue.'));
 all.forEach(v=>{const c=el('div','vcard');const h=el('div','vrow');h.appendChild(el('b',null,nm(v))).style.flex='1';h.appendChild(el('span','vs',AN[v.ar]));c.appendChild(h);c.appendChild(revealBox(v.i));if(!did(v.i,myKey())&&!anyRev(v.i))0;if(!did(v.i,myKey())&&!c.querySelector('.vb.g')){const b=B('Add my review','p',()=>reviewSheet(v.i));b.style.marginTop='6px';c.appendChild(b)}m.appendChild(c)});
 winners(m);
 const prices=[];ALL.forEach(v=>['s','a'].forEach(p=>{const x=my(v.i,p);if(x&&x.price&&canSee(v.i,p))prices.push([v,+x.price,x.dep||''])}));const seenP={};const PL=prices.sort((a,b)=>a[1]-b[1]).filter(([v])=>seenP[v.i]?false:(seenP[v.i]=1));
 if(PL.length){m.appendChild(el('h3',null,'💰 Prices we\'ve been quoted'));const c=el('div','vcard');PL.forEach(([v,pr,dp],i)=>{const r=el('div','vrow');r.style.margin='4px 0';r.appendChild(el('span',null,(i===0?'🏷️ ':'')+nm(v)+' ('+AN[v.ar]+')')).style.flex='1';r.appendChild(el('b',null,pr.toLocaleString()+' SAR'+(dp?' · deposit '+dp:'')));c.appendChild(r)});m.appendChild(c)}
 m.appendChild(el('h3',null,'Side by side'));if(!rv.length){m.appendChild(el('div','vcard','Review some venues first.'));return}
 m.appendChild(el('p','vs','Pick up to 3.'));const r=el('div','vrow');rv.forEach(v=>{const on=UI.cmp.includes(v.i);const c=el('button','vchip'+(on?' on':''),nm(v));c.type='button';c.onclick=()=>{UI.cmp=on?UI.cmp.filter(x=>x!==v.i):[...UI.cmp,v.i].slice(-3);saveUI();render()};r.appendChild(c)});m.appendChild(r);
 const L=UI.cmp.map(vById);const w=el('div','vcmp');const tb=el('table');const hr=el('tr');hr.appendChild(el('td','k',''));L.forEach(v=>hr.appendChild(el('th',null,nm(v))));tb.appendChild(hr);
 const line=(k,f)=>{const tr=el('tr');tr.appendChild(el('td','k',k));L.forEach(v=>{const td=el('td');f(td,rev(v.i),v);tr.appendChild(td)});tb.appendChild(tr)};
 line('Video',(td,R,v)=>{if(tkUrl(v))td.appendChild(B('▶ Watch','tk',()=>vidSheet(v)));else td.textContent='–'});
 line('Photos',(td,R,v)=>{const P=[...(DB['ph:'+v.i+':s']||DB['ph:'+v.i]||[]),...(DB['ph:'+v.i+':a']||[])];if(P.length){const t=el('div','vthumbs');P.slice(0,2).forEach(u=>{const i=el('img');i.src=u;i.alt='';t.appendChild(i)});td.appendChild(t)}else td.textContent='–'});
 line('Area',(td,R,v)=>td.textContent=AN[v.ar]);['s','a'].forEach(p=>line(who(p),(td,R,v)=>{if(!canSee(v.i,p)){td.textContent='🔒';return}const x=my(v.i,p);td.textContent=did(v.i,p)?((x.f!=null?FACES[x.f]+' ':'')+(x.v!=null?VERD[x.v]:'')):'–'}));
 MUST.forEach(([k,lab])=>line(lab,(td,R,v)=>{const xs=['s','a'].filter(p=>canSee(v.i,p)).map(p=>(my(v.i,p)||{}).must||{});const x=xs.some(o=>o[k]===false)?false:xs.some(o=>o[k]===true)?true:null;td.textContent=x===true?'✓':x===false?'✗':'?';td.style.fontSize='18px';td.style.color=x===true?'#0f6b57':x===false?'#c0392b':'#6b6457'}));
 const vis=v=>['s','a'].filter(p=>canSee(v.i,p)).map(p=>my(v.i,p)).filter(Boolean);line('Price',(td,R,v)=>{const pr=vis(v).map(x=>x.price).filter(Boolean)[0];td.textContent=pr?Number(pr).toLocaleString()+' SAR':'Not asked yet'});line('Tags',(td,R,v)=>td.textContent=[...new Set(vis(v).flatMap(x=>x.tags||[]))].join(', ')||'–');line('Notes',(td,R,v)=>td.textContent=['s','a'].filter(p=>canSee(v.i,p)&&my(v.i,p)&&my(v.i,p).note).map(p=>who(p)+': '+my(v.i,p).note).join(' · ')||'–');
 w.appendChild(tb);m.appendChild(w);
 m.appendChild(el('h3',null,'Rank, then reveal'));m.appendChild(el('p','vs','Rank on your own phone. You only see the other ranking after you both tap Reveal.'));
 const me=myKey(),other=me==='s'?'a':'s',mine=(DB['rank:'+me]||{}).list||[];const card=el('div','vcard');card.appendChild(el('b',null,ME+', tap in order, favourite first'));const rr=el('div','vrow');rr.style.marginTop='6px';
 rv.forEach(v=>{const pos=mine.indexOf(v.i);const c=el('button','vchip'+(pos>-1?' on':''),(pos>-1?(pos+1)+'. ':'')+nm(v));c.type='button';c.onclick=()=>{const nl=pos>-1?mine.filter(x=>x!==v.i):[...mine,v.i];put('rank:'+me,{list:nl,rev:false});render()};rr.appendChild(c)});card.appendChild(rr);m.appendChild(card);
 const O=DB['rank:'+other],M=DB['rank:'+me];
 if(M&&M.rev&&O&&O.rev){const g=el('div','vwho');[['s',DB['rank:s']],['a',DB['rank:a']]].forEach(([k,X])=>{const c=el('div','vcard');c.style.textAlign='left';c.appendChild(el('b',null,who(k)));(X.list||[]).forEach((id,i)=>c.appendChild(el('div',null,(['🥇','🥈','🥉'][i]||(i+1)+'.')+' '+nm(vById(id)))));g.appendChild(c)});m.appendChild(g);const a=(DB['rank:s'].list||[])[0],b=(DB['rank:a'].list||[])[0];const c=el('div','vcard');c.style.marginTop='10px';c.appendChild(el('b',null,a&&a===b?'💛 You both chose '+nm(vById(a))+' first':'Different favourites, a good one to talk through together'));m.appendChild(c)}
 else m.appendChild(B(M&&M.rev?'⏳ Waiting for '+who(other)+' to reveal':'👀 I\'m ready to reveal','g w',()=>{if(!mine.length){toast('Rank first');return}put('rank:'+me,{list:mine,rev:true});load().then(render)}));
 const txt='*Our venue shortlist* ⭐\n'+L.map((v,i)=>(i+1)+'. '+nm(v)+' ('+AN[v.ar]+')'+(bestV(v.i)<9?' · '+VERD[bestV(v.i)]:'')).join('\n');const sp=el('div');sp.style.height='8px';m.appendChild(sp);m.appendChild(A('https://wa.me/?text='+encodeURIComponent(txt),'📲 Send our shortlist on WhatsApp','p w'))}
// ---------- entry points ----------
const entry=()=>{const s=document.getElementById('start');if(!s||document.getElementById('vdGo'))return;const b=el('button','vgo');b.id='vdGo';b.type='button';b.appendChild(document.createTextNode('🚗 Our venue days'));b.appendChild(el('small',null,'Plan the day, review each venue, compare side by side'));b.onclick=()=>{location.hash='days'};const anchor=document.getElementById('r2Start');anchor?anchor.after(b):s.appendChild(b)};
entry();
setInterval(async()=>{if(root.classList.contains('vhide')||!ME||document.querySelector('.vsbg'))return;const a=document.activeElement;if(a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName)&&root.contains(a))return;const before=JSON.stringify(DB);await load();if(JSON.stringify(DB)!==before){const y=root.scrollTop;render();root.scrollTop=y}},20000);
// bottom tabs on the swipe site (hidden while swiping so they never cover the swipe buttons)
const tabs=el('div');tabs.id='vdTabs';const t1=el('button','on','💚 Swipe');t1.type='button';t1.onclick=()=>{close();window.scrollTo(0,0)};const t2=el('button',null,'🚗 Venue days');t2.type='button';t2.onclick=()=>{location.hash='days';if(location.hash==='#days'&&root.classList.contains('vhide'))open()};tabs.appendChild(t1);tabs.appendChild(t2);document.body.appendChild(tabs);
const SWIPING=['deck','r2','final'];
const tabCheck=()=>{const busy=SWIPING.some(id=>{const e=document.getElementById(id);return e&&!e.classList.contains('hide')});tabs.style.display=busy?'none':'flex';document.body.classList.toggle('vdtabs',!busy)};
tabCheck();SWIPING.forEach(id=>{const e=document.getElementById(id);if(e)new MutationObserver(tabCheck).observe(e,{attributes:true,attributeFilter:['class']})});
window.addEventListener('hashchange',()=>{if(location.hash==='#days'||location.hash==='#driver')open()});
if(location.hash==='#days'||location.hash==='#driver')setTimeout(open,300);
})();
