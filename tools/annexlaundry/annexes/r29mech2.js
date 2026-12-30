/* 29·mech2 Why Do Power Stations Run Two Engines? (mechanical, rung 29). Techniques: loop-area work, hot-and-cold ceiling,
   pressure-ratio efficiency, stacked-cycle. The live web already holds 29·mech2.pair, .waste and .stack for the two-engine step of
   the stacked-cycle technique; this file adds the third stage and the ceiling.
   Numbers from the page: η ≤ 1 − Tc/Th, Th = 1,700 K and Tc = 300 K the river; a small third stage of 0.10 turning 0.39 of the heat
   thrown away into 0.35; the work of a loop is the area inside it, ∫ p dV. Hot temperatures other than 1,700 K and third-stage shares
   other than 0.10 are made-up cases; a rectangle loop is a made-up case of the area rule.
   No link: the pressure-ratio efficiency 1 − r^(−0.286) is never exact. */
//@nl
const W_r29mech2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r29mech2=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* hot-and-cold ceiling: the most any engine can turn into work, 1 − Tc/Th, with the river at 300 K */
nl('29·mech2.ceil',{cite:'the hot-and-cold ceiling',mk:()=>({c:pick([300,300,250])}),
  say:(p,x,nm)=>'an engine takes heat in at '+nm+' kelvin and throws it out to a river at '+p.c+' kelvin; give the most share of the heat that any engine between them can turn into work',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.c?G_r29mech2(qa(Q(1),qn(Q(p.c,n)))):null; },
  w:(x,p)=>{ const n=wh(x); return W_r29mech2(qa(Q(1),qn(Q(p.c,n))),[['the cold over the hot is given, the share thrown away',Q(p.c,n)],['the temperatures are turned over',n>0?qa(Q(1),qn(Q(n,p.c))):null],['the difference is shared over the cold temperature',Q(n-p.c,p.c)],['the cold temperature is read in degrees Celsius, 27',qa(Q(1),qn(Q(27,n)))]]); },
  ln:(x,p,r)=>'1 − Tc/Th = 1 − '+p.c+'/'+qs(x)+' = '+r});
/* loop-area work: a loop that is a rectangle on the pressure-volume chart; kilopascals times litres are joules */
nl('29·mech2.loop',{cite:'the loop-area technique',mk:()=>({v:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'a working gas goes round a loop that is a rectangle on a pressure-volume chart, out at a pressure '+nm+' kilopascals higher than it comes back at, across '+p.v+' litre'+(p.v===1?'':'s')+'; give the work each loop gives, the area inside it, in joules',
  f:(x,p)=>x.p>0?G_r29mech2(qm(x,Q(p.v))):null,
  w:(x,p)=>W_r29mech2(qm(x,Q(p.v)),[['half the rectangle is taken, as for a triangle',qm(x,Q(p.v,2))],['the pressure difference and the volume are added',qa(x,Q(p.v))],['the work out and the work back are added, not taken one from the other',qm(x,Q(2*p.v))]]),
  ln:(x,p,r)=>'work = area inside = '+qs(x)+' kPa × '+p.v+' L = '+r+' J'});
sd('29·mech2.temps','29·mech2','temperatures and pressure differences',()=>pick([600,900,1200,1500,1800,750,10,20,40]));
//@st
const S4_r29mech2=v=>{ const f=qf(v); return f>0&&f<100000&&Math.abs(Number(f.toPrecision(4))-f)<=1e-9*f; };
const V_r29mech2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SUB_r29mech2=(a,b)=>qa(a,qn(b));
/* stacked-cycle: kilojoules thrown away by two engines to the work a third stage gets from them */
T('29·mech2.third','29·mech2','kilojoules of waste heat','kilojoules of work','the stacked-cycle technique',
  q=>{ const e=pk([Q(1,10),Q(1,5),Q(1,4),Q(1,3)].filter(e=>{ const v=qm(q.v,e); return nice(v)&&S4_r29mech2(v); })); return e?{e}:null; },
  p=>'that is the heat two stacked engines throw away; a small third stage run on it turns '+qs(p.e)+' of what it receives into work: find the third stage’s work in kilojoules',
  (p,x)=>qm(x,p.e),
  (p,x)=>V_r29mech2(qm(x,p.e),[[qm(x,SUB_r29mech2(Q(1),p.e)),'what the third stage throws away is given'],[x,'the third stage is taken to turn all of it into work'],[qd(x,p.e),'the heat is divided by the share']]));
/* stacked-cycle: each stage multiplies what is thrown away down by 1 − η */
T('29·mech2.left','29·mech2','kilojoules of waste heat','kilojoules of waste heat','the stacked-cycle technique',
  (q,c)=>{ const e=pk([Q(1,10),Q(1,5),Q(1,4),Q(1,3),Q(1,2)].filter(e=>{ const v=qm(q.v,SUB_r29mech2(Q(1),e)); return nice(v)&&S4_r29mech2(v); })); return e?{e}:null; },
  p=>'that is the heat two stacked engines throw away; a third stage run on it turns '+qs(p.e)+' of it into work and throws the rest away, so each stage multiplies what is thrown away by 1 − η: find what the three together throw away, in kilojoules',
  (p,x)=>qm(x,SUB_r29mech2(Q(1),p.e)),
  (p,x)=>V_r29mech2(qm(x,SUB_r29mech2(Q(1),p.e)),[[qm(x,p.e),'the third stage’s work is given instead'],[SUB_r29mech2(x,p.e),'the share is taken off as kilojoules'],[qm(x,qa(Q(1),p.e)),'the share is added on, not taken off']]));
//@src
S('29·mech2.s_exhaust','29·mech2','kilojoules of waste heat','what a gas turbine and steam cycle throw away',()=>{ const n=pk([300,390,600,900,1200]), w=pk(WHO); return {v:Q(n),story:w+' reads the heat balance of a gas-fired plant at '+AT()+': out of each batch of fuel’s heat, its gas turbine and steam cycle together throw away '+n.toLocaleString('en-US')+' kilojoules.'}; });
