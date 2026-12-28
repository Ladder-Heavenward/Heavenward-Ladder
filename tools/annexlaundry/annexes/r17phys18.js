/* 17·phys18 How Long Has It Lain There? (nuclear and particles, rung 17). Techniques: stored-dose, build-up, fourth-root, shared-ground.
   Numbers only from the page: glow 30, 42, 54 at +0, +2, +4 Gy, a slope of 6 a gray, 5 Gy stored; a site dose of 0.0033 Gy a year;
   beryllium made at about 4 atoms a gram a year, 60,000 atoms a gram, N/P = 15,000 years far below the ceiling of 8 million; a slow
   gain of 0.40 mg per fourth root of an hour, 20 mg lost on heating, age (20/0.40)⁴ hours. Other yearly doses (whole thousandths of a
   gray), making rates, gain rates and glow slopes are made-up cases.
   New unit: grays (a dose, joules a kilogram soaked up; no unit of the web means it); its way out is the stored-dose station to years,
   and its way in that station walked back and the source.
   No link: the shared-ground technique orders bones by fluorine and nitrogen and gives no years; the build-up's leak,
   −(1/λ) ln(1 − λN/P), is never exact, so the build-up link uses the page's own far-below-the-ceiling reading, N over P. */
//@nl
/* stored-dose: draw the line of glow against added dose back to zero glow: stored dose = glow with nothing added over the slope */
nl('17·phys18.line',{cite:'the stored-dose technique',mk:()=>({s:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'portions of a grain given known extra doses glow '+p.s+' more for each gray added, and the portion given nothing glows '+nm+'; give the stored dose in grays, where the line drawn back meets zero glow',
  f:(x,p)=>qpos(x)?qd(x,Q(p.s)):null,
  w:(x,p)=>[['the glow is multiplied by the slope',qm(x,Q(p.s))],['the line is drawn back by one gray only',qsub(x,Q(p.s))],['the slope is shared by the glow, not the glow by the slope',qd(Q(p.s),x)]],
  ln:(x,p,r)=>qs(x)+' − '+p.s+' × D = 0, D = '+qs(x)+' ÷ '+p.s+' = '+r});
sd('17·phys18.glow','17·phys18','glows of a grain with nothing added',()=>pick([12,18,24,30,36,40,45,48,60]));
/* every link's slips: positive, apart from the right answer and from each other */
L.filter(l=>l.id.startsWith('17·phys18.')&&!l.u_r17phys18).forEach(l=>{ const s0=l.slips; l.u_r17phys18=1; l.slips=(s,p)=>{ let r=null; try{ r=l.act(s,p); }catch(e){ r=null; } const out=[];
  for(const x of s0(s,p)){ if(!(x.v.p>0)||(r&&qe(x.v,r.v))||out.some(z=>qe(z.v,x.v))) continue; out.push(x); } return out.slice(0,3); }; });
//@st
const B_r17phys18=BigInt, PR_r17phys18=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]], BS_r17phys18={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can show: from rung 8 an SI unit is written 1.0 to 999.9 with a front part, any other unit keeps nice() */
const OK_r17phys18=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r17phys18){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r17phys18[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000; const [lo,hi]=BS_r17phys18[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r17phys18(Math.round(v.p)), d=B_r17phys18(v.q); if(k>=0) n*=B_r17phys18(10)**B_r17phys18(k); else d*=B_r17phys18(10)**B_r17phys18(-k); if(n%d!==B_r17phys18(0)) continue; const t=n/d; if(t>=B_r17phys18(10)&&t<B_r17phys18(10000)) return true; } return false; };
const V_r17phys18=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17phys18(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const DC_r17phys18=v=>String(+(v.p/v.q).toFixed(4));
SING['grays']='gray';
/* stored-dose: grays stored to years since the firing, over a yearly dose of r thousandths of a gray */
T('17·phys18.dose','17·phys18','grays','years','the stored-dose technique',
  q=>{ if(!(qf(q.v)>0&&qf(q.v)<=60)) return null; const r=pk([2,3,4,5,6,8].filter(r=>OK_r17phys18(qd(qm(q.v,Q(1000)),Q(r)),'years'))); return r?{r}:null; },
  p=>'that is the dose stored in quartz grains of a fired pot, found by drawing the line of glow against added dose back to zero glow; the ground where it lay gives '+p.r+' thousandths of a gray a year: find the years since the firing emptied the traps, in years',
  (p,x)=>qd(qm(x,Q(1000)),Q(p.r)),
  (p,x)=>V_r17phys18(qd(qm(x,Q(1000)),Q(p.r)),[[qd(qm(x,Q(p.r)),Q(1000)),'the stored dose is multiplied by the yearly dose'],[qd(x,Q(p.r)),'the thousandths are read as whole grays'],[qd(qm(x,Q(1000)),Q(2*p.r)),'the yearly dose is counted twice, for the grain and the ground'],[qm(x,Q(1000)),'the yearly dose is taken as a thousandth of a gray']],'years'));
SING['atoms']=SING['atoms']||'atom';
/* build-up: atoms in each gram of a bare rock face to its age, far below the ceiling N over P */
T('17·phys18.atoms','17·phys18','atoms','years','the build-up technique',
  q=>{ if(!(qf(q.v)>0&&qf(q.v)<=99999)) return null; const P=pk([4,5,6,8,10].filter(P=>OK_r17phys18(qd(q.v,Q(P)),'years'))); return P?{P}:null; },
  p=>'that is the count of rare beryllium atoms in each gram of quartz from a rock face bared by melting ice; rays from space make '+p.P+' such atoms in a gram a year, and so far below the ceiling of some eight million the leak can be left out: find the time since the face was bared, in years',
  (p,x)=>qd(x,Q(p.P)),
  (p,x)=>V_r17phys18(qd(x,Q(p.P)),[[qm(x,Q(p.P)),'the store is multiplied by the making rate'],[qd(x,Q(p.P*p.P)),'the store is divided by the rate twice'],[qd(x,Q(2*p.P)),'the store is taken as half made, half leaked'],[qd(x,Q(10*p.P)),'the rate is read for ten grams']],'years'));
/* fourth-root: the water lost on reheating to the age in hours, (loss over rate)⁴ */
T('17·phys18.water','17·phys18','milligrams','hours','the fourth-root technique',
  (q,c)=>{ if(!(qf(q.v)>0&&qf(q.v)<=60)) return null; const a=pk([Q(2,5),Q(1,2),Q(1),Q(1,4),Q(2),Q(3,2),Q(4,5)].filter(a=>{ const k=qd(q.v,a); return k.q===1&&k.p>=2&&k.p<=15; })); return a?{a}:null; },
  p=>'that is the water a piece of fired brick lost when reheated to 500 °C, all it had taken back since its firing; at the warmth it lay in its slow gain is '+DC_r17phys18(p.a)+' mg for each fourth root of an hour: find its age, the loss over the rate raised to the fourth power, in hours',
  (p,x)=>{ const k=qd(x,p.a); return qm(qm(k,k),qm(k,k)); },
  (p,x)=>{ const k=qd(x,p.a); return V_r17phys18(qm(qm(k,k),qm(k,k)),[[k,'the loss over the rate is not raised to the fourth power'],[qm(k,k),'the ratio is squared, not raised to the fourth'],[qm(k,Q(4)),'the ratio is multiplied by four, not raised to the fourth'],[qm(qm(k,k),k),'the ratio is cubed']],'hours'); });
//@src
S('17·phys18.s_pot','17·phys18','grays','a pot from an old kiln site',()=>{ const n=pk([2,3,4,5,6,8,9,12]), w=pk(WHO); return {v:Q(n),story:w+' measures the dose stored in a piece of pot from an old kiln site near '+AT()+': '+n+' grays.'}; });
S('17·phys18.s_brick','17·phys18','milligrams','a piece of old brick',()=>{ const n=pk([8,10,12,16,20,24]), w=pk(WHO); return {v:Q(n),story:w+' reheats a piece of brick from an old wall at '+AT()+'; it loses '+n+' milligrams of water.'}; });
S('17·phys18.s_rock','17·phys18','atoms','a boulder dropped by a glacier',()=>{ const n=pk([20000,40000,60000,48000,30000]), w=pk(WHO); return {v:Q(n),story:w+' samples the top of a boulder a glacier dropped near '+AT()+': '+n.toLocaleString('en-US')+' atoms of beryllium-10 in each gram of its quartz.'}; });
