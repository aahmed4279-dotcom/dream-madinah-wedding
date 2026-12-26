// ===== Visit day planner (loaded after index.html's main script) =====
(function(){
const CRIT=[['look',"Women's hall look"],['sep','Women and men separate'],['ac','AC'],['wc','Bathrooms'],['food','Food'],['staff','Staff'],['park','Parking'],['price','Price / value']];
let VD=ls.get('vz_vd',{});const save=()=>ls.set('vz_vd',VD);
let vArea=null,showBad=false,onlyRep=false,startT='17:00';
const css=document.createElement('style');css.textContent=".vbtn{display:block;width:100%;margin:10px 0 0;padding:14px;border:0;border-radius:14px;background:linear-gradient(90deg,#b8860b,#f5c518);color:#3d2c00;font-weight:800;font-size:16px;text-align:left}.vbtn small{display:block;font-weight:500;font-size:13px}.vc{background:#fff;border:2px solid var(--line);border-radius:16px;padding:12px 14px;margin:10px 0}.vc.rep{border-color:#1e8449}.vc h3{margin:0 0 2px;font-size:17px}.vc .tm{font-weight:800;color:var(--acc)}.vc .sub{font-size:12px;color:var(--mut)}.tg{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}.tg button{border:1px solid var(--line);background:#fff;border-radius:999px;padding:7px 11px;font-size:13px}.tg button.on{background:#1e8449;border-color:#1e8449;color:#fff}.vc input,.vc textarea{width:100%;padding:9px;border:1px solid var(--line);border-radius:10px;font:inherit;font-size:16px;margin-top:4px}.sc{display:grid;grid-template-columns:1fr auto;gap:4px 8px;align-items:center;font-size:13px;margin-top:8px}.st5 button{border:0;background:none;font-size:20px;padding:0 1px;color:#ccc}.st5 button.on{color:#f5b301}.avg{font-weight:800;font-size:15px;margin-top:6px}.rk{display:flex;align-items:center;gap:10px;background:#fff;border:2px solid var(--line);border-radius:14px;padding:10px 12px;margin:8px 0}.rk.w{border-color:#d4a017;background:#fffbea}.rk b{font-size:24px;width:34px;text-align:center}.vf{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0}";document.head.appendChild(css);
const sec=document.createElement('section');sec.id='vday';sec.className='hide';document.querySelector('.w').appendChild(sec);
const _show=show;show=function(id){_show(id);sec.classList.toggle('hide',id!=='vday')};
const vd=i=>VD[i]||(VD[i]={rep:0,free:0,sep:0,price:'',sc:{},note:''});
const avg=i=>{const s=Object.values((VD[i]||{}).sc||{});return s.length?s.reduce((a,b)=>a+b,0)/s.length:0};
const km=(a,b)=>{const R=6371,t=x=>x*Math.PI/180;const dl=t(b.la-a.la),dn=t(b.lo-a.lo);return 2*R*Math.asin(Math.sqrt(Math.sin(dl/2)**2+Math.cos(t(a.la))*Math.cos(t(b.la))*Math.sin(dn/2)**2))};
function pool(k){return r2list().filter(d=>d.ar===k&&(r2[d.i]==='must'||r2[d.i]==='maybe'))}
function plan(k){let L=pool(k).filter(d=>showBad||(R2[d.i]||{}).v!=='bad');if(onlyRep)L=L.filter(d=>vd(d.i).rep);
 L.sort((a,b)=>(vd(b.i).rep-vd(a.i).rep)||((r2[a.i]==='must'?0:1)-(r2[b.i]==='must'?0:1))||((b.r||0)-(a.r||0)));L=L.slice(0,5);
 const g=L.filter(d=>d.la!=null),n=L.filter(d=>d.la==null);if(!g.length)return L;const o=[g.shift()];while(g.length){const last=o[o.length-1];g.sort((a,b)=>km(last,a)-km(last,b));o.push(g.shift())}return o.concat(n)}
function tAt(i){const [h,m]=startT.split(':').map(Number);const t=h*60+m+i*45;return String(Math.floor(t/60)%24).padStart(2,'0')+':'+String(t%60).padStart(2,'0')}
function open(k){vArea=k;draw();show('vday')}
function draw(){const k=vArea;sec.innerHTML='';const all=pool(k),L=plan(k);
 const h=el('div','lbhead');const bk=el('button','lbback','← Back');bk.onclick=()=>r2Pick();h.appendChild(bk);h.appendChild(el('div','lbtitle','🚗 '+AR[k]+' visit day'));h.appendChild(el('span'));sec.appendChild(h);
 const bad=all.filter(d=>(R2[d.i]||{}).v==='bad').length;
 sec.appendChild(el('p','s',L.length+' stops planned from '+all.length+' must visit and not sure venues'+(bad&&!showBad?'. '+bad+' with red flags left out':'')+'. Message them tonight with 💬 Ask price and tick ✅ Replied when they answer.'));
 const f=el('div','vf');const ch=(t,on,fn)=>{const b=el('button','chip'+(on?' on':''),t);b.onclick=fn;f.appendChild(b)};
 ch('✅ Only ones that replied',onlyRep,()=>{onlyRep=!onlyRep;draw()});ch('🚩 Show red flag ones',showBad,()=>{showBad=!showBad;draw()});sec.appendChild(f);
 const tr=el('div','vf');tr.appendChild(el('span','s','Start time'));const ti=el('input');ti.type='time';ti.value=startT;ti.style.cssText='width:auto;padding:6px';ti.onchange=()=>{startT=ti.value||'17:00';draw()};tr.appendChild(ti);sec.appendChild(tr);
 const pts=L.filter(d=>d.la!=null).map(d=>d.la+','+d.lo);if(pts.length>1)sec.appendChild(link('route','https://www.google.com/maps/dir/'+pts.join('/'),'🗺 Open the whole day as a route'));
 if(!L.length)sec.appendChild(el('div','lbempty','No stops yet. Turn off "Only ones that replied" or mark more venues as Must visit in Round 2.'));
 L.forEach((d,idx)=>{const v=vd(d.i);const c=el('div','vc'+(v.rep?' rep':''));
  const t=el('h3');t.appendChild(el('span','tm',tAt(idx)+'  '));t.appendChild(document.createTextNode((idx+1)+'. '+d.n));c.appendChild(t);
  c.appendChild(el('div','sub',(d.d||AR[d.ar])+(d.r?' · ★ '+d.r:'')+(r2[d.i]==='maybe'?' · 🤔 not sure':' · ⭐ must visit')+((R2[d.i]||{}).v==='bad'?' · 🚩 red flags':'')));
  const rl=el('div','rl');rl.appendChild(link('',d.m,'📍 Map'));if(d.p){rl.appendChild(link('',waQ(d),'💬 Ask price'));rl.appendChild(link('','tel:+966'+d.p.replace(/\s/g,'').slice(1),'📞 Call '+d.p))}c.appendChild(rl);
  const tg=el('div','tg');const tb=(key,txt)=>{const b=el('button',v[key]?'on':'',txt);b.onclick=()=>{v[key]=v[key]?0:1;save();draw()};tg.appendChild(b)};
  tb('rep','✅ Replied');tb('free','📅 Date free');tb('sep','🚺🚹 Separate sections');c.appendChild(tg);
  const pi=el('input');pi.placeholder='Price they quoted (SAR)';pi.inputMode='numeric';pi.value=v.price;pi.onchange=()=>{v.price=pi.value;save()};c.appendChild(pi);
  const det=el('details');det.open=Object.keys(v.sc).length>0;det.appendChild(el('summary',null,'⭐ Score it during the visit'));
  const sc=el('div','sc');CRIT.forEach(([key,lab])=>{sc.appendChild(el('span',null,lab));const s=el('span','st5');for(let n=1;n<=5;n++){const b=el('button',(v.sc[key]||0)>=n?'on':'','★');b.onclick=()=>{v.sc[key]=v.sc[key]===n?0:n;if(!v.sc[key])delete v.sc[key];save();draw()};s.appendChild(b)}sc.appendChild(s)});det.appendChild(sc);
  const nt=el('textarea');nt.rows=2;nt.placeholder='Notes (what you liked, what you didn\'t)';nt.value=v.note;nt.onchange=()=>{v.note=nt.value;save()};det.appendChild(nt);
  if(avg(d.i))det.appendChild(el('div','avg','Score: '+avg(d.i).toFixed(1)+' / 5'));c.appendChild(det);sec.appendChild(c)});
 const sb=el('button','vbtn');sb.appendChild(document.createTextNode('👑 See the day\'s winner'));sb.appendChild(el('small',null,'Ranks the venues you scored'));sb.onclick=winner;sec.appendChild(sb)}
function winner(){const k=vArea;const L=pool(k).filter(d=>avg(d.i)).sort((a,b)=>avg(b.i)-avg(a.i));sec.innerHTML='';
 const h=el('div','lbhead');const bk=el('button','lbback','← Back');bk.onclick=draw;h.appendChild(bk);h.appendChild(el('div','lbtitle','👑 '+AR[k]+' winner'));h.appendChild(el('span'));sec.appendChild(h);
 if(!L.length){sec.appendChild(el('div','lbempty','Score at least one venue first (⭐ Score it during the visit).'));return}
 let txt='*'+AR[k]+' visit day results* 👑\n';const md=['👑','🥈','🥉'];
 L.forEach((d,i)=>{const v=vd(d.i);const r=el('div','rk'+(i?'':' w'));r.appendChild(el('b',null,md[i]||String(i+1)));const m=el('div');m.appendChild(el('div','pkn',d.n));m.appendChild(el('div','pkd',avg(d.i).toFixed(1)+' / 5'+(v.price?' · '+Number(v.price).toLocaleString()+' SAR':'')+(v.sep?' · separate sections':'')+(v.note?' · '+v.note:'')));r.appendChild(m);sec.appendChild(r);
  txt+='\n'+(md[i]||(i+1)+'.')+' '+d.n+' · '+avg(d.i).toFixed(1)+'/5'+(v.price?' · '+v.price+' SAR':'')+(v.note?'\n'+v.note:'')});
 const a=link('big','https://wa.me/?text='+encodeURIComponent(txt),'📲 Send the results');a.style.cssText='display:block;text-align:center;text-decoration:none';sec.appendChild(a);confetti()}
// hook into Round 2 screens
const _pick=r2Pick;r2Pick=function(){_pick();const b=$('r2areas');if(!b)return;const ks=Object.keys(AR).filter(k=>pool(k).length);if(!ks.length)return;
 const box=el('div');box.id='vdBtns';const old=$('vdBtns');if(old)old.remove();box.appendChild(el('div','bigstep','🚗 Plan a visit day'));ks.forEach(k=>{const n=pool(k).filter(d=>(R2[d.i]||{}).v!=='bad').length;const x=el('button','vbtn');x.appendChild(document.createTextNode(AR[k]+' day'));x.appendChild(el('small',null,n+' venue'+(n===1?'':'s')+' to see · route, times, ticks and scores'));x.onclick=()=>open(k);box.appendChild(x)});b.after(box)};
const _end=r2End;r2End=function(){_end();if(!r2area||!pool(r2area).length)return;const old=$('vdEnd');if(old)old.remove();const x=el('button','vbtn');x.id='vdEnd';x.appendChild(document.createTextNode('🚗 Plan the '+AR[r2area]+' visit day'));x.appendChild(el('small',null,'Route, times, replied ticks and scores'));const k=r2area;x.onclick=()=>open(k);$('r2next').before(x)};
if(location.hash==='#visit')setTimeout(()=>{if(st.who)r2Pick()},500);
})();
