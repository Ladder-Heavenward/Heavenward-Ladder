/* 34·mech How Long Does It Take to Harden Steel? (manufacturing, rung 34). Techniques: square-root depth (the only one the page
   names; the hotter-is-faster rate and the clay layer are read with it). Already in the live web: the number link 34·mech.time (a
   skin k times as deep, the bake time multiplied by k²) and the line case 34·mech.case; these stations work on hours, not on a ratio.
   Numbers only from the page: 0.87 mm in 4 h, 1.74 mm in 16 h (twice as deep, four times as long); 75 degrees hotter, carbon spreads
   2.4 times as fast (16 h becomes about 6.7 h); clay 90% settled at 0.85 H²/c_v, H half the thickness when drained top and bottom,
   the whole thickness when drained from the top; a 4 m layer settles in 3.4 years, so c_v is 1 square metre a year there (the page's
   round teaching value; the dealt rates 0.85, 1.7 and 3.4 square metres a year are made-up cases that keep the years whole or halves); drains shorten the water's path (dealt as a case: cut to a half).
   No link: the depth itself from √(Dt) (1.63 and 0.87 are not exact on a dealt time); the exponential e^(−Q/RT) (not exact). */
//@st
const OK_r34mech=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; const f=v.p/v.q; if(!isFinite(f)||f<1||f>=1000) return false; return (v.p*10)%v.q===0; };
const V_r34mech=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r34mech(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* square-root depth: a skin k times as deep at the same heat takes k² times as long */
const DW_r34mech=(x,k)=>V_r34mech(qm(x,Q(k*k)),[[qm(x,Q(k)),'the time is taken to grow in step with the depth'],[qm(x,Q(k*k*k)),'the depth is cubed'],[qd(x,Q(k*k)),'the deeper skin is taken to bake faster'],[qm(x,Q(2*k)),'the depth is doubled, not squared']]);
T('34·mech.deeper','34·mech','hours','hours','the square-root depth technique',
  q=>{ const k=pk([2,3].filter(k=>OK_r34mech(qm(q.v,Q(k*k)))&&DW_r34mech(q.v,k).length===3)); return k?{k}:null; },
  p=>'that is how long a gear bakes in carbon-rich gas for its hard skin; at the same heat a skin '+(p.k===2?'twice':'three times')+' as deep is wanted, and the depth grows as the square root of the time: find the new bake time in hours',
  (p,x)=>qm(x,Q(p.k*p.k)),
  (p,x)=>DW_r34mech(x,p.k));
/* square-root depth with the rate: 75 degrees hotter, D is 2.4 times as large, and the same depth needs the same D t */
const HW_r34mech=x=>V_r34mech(qm(x,Q(5,12)),[[qm(x,Q(12,5)),'the hotter bake is taken to be 2.4 times as long'],[qm(x,Q(25,144)),'the 2.4 is squared, as if it were a ratio of depths'],[x,'a few degrees hotter is taken to change nothing'],[qa(x,Q(-12,5)),'the 2.4 is taken off the hours']]);
T('34·mech.hotter','34·mech','hours','hours','the square-root depth technique',
  q=>OK_r34mech(qm(q.v,Q(5,12)))&&HW_r34mech(q.v).length===3?{}:null,
  ()=>'that is the bake time for a hard skin near 925 °C; 75 degrees hotter carbon spreads 2.4 times as fast, and the same depth needs the same spreading rate times time: find the bake time at the higher heat in hours',
  (p,x)=>qm(x,Q(5,12)),
  (p,x)=>HW_r34mech(x));
/* square-root depth for clay: 90% settled at 0.85 H²/c_v, H the water's path */
const CL_r34mech=[].concat(...[[Q(1),'1'],[Q(17,20),'0.85'],[Q(17,10),'1.7'],[Q(17,5),'3.4']].map(([c,t])=>[[1,1],[0,1],[1,2],[0,2]].map(([b,d])=>({c,s:t,b,d}))));
const CT_r34mech=(T,p)=>{ const H=qd(p.b?qd(T,Q(2)):T,Q(p.d)); return qd(qm(Q(17,20),qm(H,H)),p.c); };
const CW_r34mech=(T,p)=>{ const H=qd(p.b?qd(T,Q(2)):T,Q(p.d)), K=Q(17,20); return V_r34mech(CT_r34mech(T,p),[[p.d===2?qm(CT_r34mech(T,p),Q(2)):null,'the drains are taken to halve the time, not quarter it'],[qd(qm(K,qm(T,T)),p.c),p.b?'the whole thickness is taken as the path, though the water leaves both ways':'the drains are left out, the whole thickness taken as the path'],[qd(qm(K,H),p.c),'the path is not squared'],[qd(qm(H,H),p.c),'the 0.85 is left out'],[qm(qm(K,qm(H,H)),p.c),'the settling rate multiplies instead of divides'],[qd(qm(K,T),p.c),'the thickness is used, not the path squared'],[p.b?qm(CT_r34mech(T,p),Q(2)):qd(CT_r34mech(T,p),Q(2)),p.b?'the square of the thickness is halved, not the thickness before squaring':'the square of the path is halved, as if the water also left through the bottom']]); };
T('34·mech.clay','34·mech','metres','years','the square-root depth technique',
  (q,c)=>{ const T=q.v; if(!(T.p>0)||T.q>4||qf(T)<1||qf(T)>30) return null; const m=pk(CL_r34mech.filter(p=>OK_r34mech(CT_r34mech(T,p))&&CW_r34mech(T,p).length===3)); return m?{c:m.c,s:m.s,b:m.b,d:m.d}:null; },
  p=>'that is the thickness of a clay layer under a new building, '+(p.b?'drained top and bottom, so its water travels at most half the thickness':'drained only from the top, so its water travels the whole thickness')+(p.d===2?', and drains driven into it cut that path to a half':'')+'; its settling rate is '+p.s+' square '+(p.s==='1'?'metre':'metres')+' a year, and it is 90% settled after 0.85 times the path squared over the rate: find that time in years',
  (p,x)=>CT_r34mech(x,p),
  (p,x)=>CW_r34mech(x,p));
//@src
S('34·mech.s_bake','34·mech','hours','a bake time for gears',()=>{ const n=pk([3,4,6,8,12,16]), w=pk(WHO); return {v:Q(n),story:w+' reads the bake time for a batch of gears at '+AT()+': '+n+' hours.'}; });
S('34·mech.s_clay','34·mech','metres','a clay layer under a site',()=>{ const n=pk([4,8,12,16,20]), w=pk(WHO); return {v:Q(n),story:w+' reads a borehole log at '+AT()+': a clay layer '+n+' metres thick lies under the site.'}; });
