/* 16·mech3 How Is a Spring Chosen for the Job? (springs, brakes and bearings, rung 16). Techniques: coil-rate, choosing (and springs
   together), spring-mass, hook, counterbalance, closed-tube, slit. Numbers only from the page: steel's sideways stiffness G about
   79 000 MPa; rate G d⁴/(8D³n) in N a mm; side by side k = a + b, end to end 1/k = 1/a + 1/b; a third of the spring's mass added to
   the load; root stretch share 3ty/(2L²) (1.5 mm, 1 mm, 12 mm); wind h/r at the bottom and the work to lift a door ½Wh (2.1 m, 785 N,
   drum 0.05 m); wall flow T/(2A), stress q/t (1000 N m, 3 mm wall); slitting divides the stiffness by 3R²/t² (20 mm over 1 mm: 1200).
   Other wires, coils, arms, doors, posts and loads are made-up cases.
   No link: the skin stress 8FD/(πd³) and its correction K hold π and 0.615/C; the top speed A√(k/M) needs non-square roots; the door
   spring's rate r²W/h is a turning push a radian, a unit with nothing to lead out to; the sand heap's ⅔ against ½ is a fixed ratio. */
//@nl
const W_r16mech3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* slit: slitting a thin round tube divides its stiffness in twist by 3(R/t)² */
nl('16·mech3.slit',{cite:'the slit technique',mk:()=>({}),
  say:(p,x,nm)=>'a thin round tube’s radius is '+nm+' times its wall’s thickness; slit along its length it resists twist only as a strip: give how many times softer it is than closed',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=18?Q(3*n*n):null; },
  w:x=>{ const n=wh(x); return W_r16mech3(Q(3*n*n),[['the ratio is not squared',3*n],['the 3 is left off',n*n],['the ratio is cubed',3*n*n*n],['the ratio is squared and then divided by 3',Q(n*n,3)]]); },
  ln:(x,p,r)=>'3 × '+qs(x)+'² = '+r});
/* coil-rate: the rate goes as d⁴ ÷ (D³ n); a spring with wire, coil width and coils scaled */
nl('16·mech3.scale',{cite:'the coil-rate technique',mk:()=>pick([{a:2,b:Q(1),c:1,s:'wire twice as thick, the same coils'},{a:1,b:Q(2),c:1,s:'coils twice as wide, the same wire'},{a:1,b:Q(1),c:2,s:'twice as many working coils'},{a:2,b:Q(2),c:1,s:'wire twice as thick wound into coils twice as wide'},{a:1,b:Q(1,2),c:2,s:'coils half as wide but twice as many'}]),
  say:(p,x,nm)=>'a coil spring has a rate of '+nm+' newtons a millimetre; a second spring of the same steel has '+p.s+': give its rate',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qd(qm(x,Q(Math.pow(p.a,4))),qm(qpow(p.b,3),Q(p.c))); return r.p<=999&&r.q<=12?r:null; },
  w:(x,p)=>{ const b3=qpow(p.b,3); return W_r16mech3(qd(qm(x,Q(Math.pow(p.a,4))),qm(b3,Q(p.c))),[['the wire is taken by its square, not its fourth power',qd(qm(x,Q(p.a*p.a)),qm(b3,Q(p.c)))],['the coil width is taken by itself, not its cube',qd(qm(x,Q(Math.pow(p.a,4))),qm(Q(p.b),Q(p.c)))],['the coils are put on top, as if more coils were stiffer',qd(qm(qm(x,Q(Math.pow(p.a,4))),Q(p.c)),b3)],['the wire is taken by its cube',qd(qm(x,Q(Math.pow(p.a,3))),qm(b3,Q(p.c)))]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.a+'⁴ ÷ ('+qs(p.b)+'³ × '+p.c+') = '+r});
sd('16·mech3.counts','16·mech3','radius-to-wall ratios and spring rates',()=>pick([pick([4,5,6,10,12,15]),pick([8,16,20,24,32,40])]));
//@st
SING['newtons a millimetre of give']='newton a millimetre of give';
SING['newtons a metre of wall']='newton a metre of wall';
const F_r16mech3=a=>a.p/a.q;
const SI_r16mech3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r16mech3=v=>nice(v)&&SI_r16mech3(v);
const ON_r16mech3=v=>nice(v)&&F_r16mech3(v)<=99999;
const V_r16mech3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r16mech3(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const VN_r16mech3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!ON_r16mech3(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const QQ_r16mech3=v=>typeof v==='number'?Q(v):v;
const P4_r16mech3=v=>qm(qm(v,v),qm(v,v));
const P3_r16mech3=v=>qm(qm(v,v),v);
/* coil-rate: a wire's thickness in mm to the spring's rate, G d⁴ ÷ (8 D³ n), G = 79 000 MPa */
T('16·mech3.rate','16·mech3','millimetres','newtons a millimetre of give','the coil-rate technique',
  (q,c)=>{ const d=F_r16mech3(q.v); if(d<1||d>20) return null; const o=pk([[100,5],[50,10],[50,5],[100,10],[40,5],[80,8],[60,6],[120,6],[25,8],[20,10]].filter(([D,n])=>{ const v=qd(qm(Q(79000),P4_r16mech3(q.v)),Q(8*D*D*D*n)); return OK_r16mech3(v)&&F_r16mech3(v)<=2000&&D>=4*d&&D<=12*d; })); return o?{D:o[0],n:o[1]}:null; },
  p=>'that is the thickness of a steel wire, its sideways stiffness G about 79 000 megapascals, wound into a coil spring '+p.D+' mm across with '+p.n+' working coils; the coils carry the load as a twisted wire, so the rate is G d⁴ over 8D³n: find the rate in newtons a millimetre',
  (p,x)=>qd(qm(Q(79000),P4_r16mech3(x)),Q(8*p.D*p.D*p.D*p.n)),
  (p,x)=>V_r16mech3(qd(qm(Q(79000),P4_r16mech3(x)),Q(8*p.D*p.D*p.D*p.n)),[[qd(qm(Q(79000),P3_r16mech3(x)),Q(8*p.D*p.D*p.n)),'the wire is taken by its cube and the coil by its square'],[qd(qm(Q(79000),P4_r16mech3(x)),Q(p.D*p.D*p.D*p.n)),'the 8 is left out'],[qd(qm(Q(79000),P4_r16mech3(x)),Q(8*p.D*p.D*p.D)),'the number of coils is left out'],[qd(qm(Q(79000),P4_r16mech3(x)),Q(8*p.D*p.D*p.n)),'the coil width is taken by its square, not its cube']]));
/* the spring law with the coil-spring's rate: rate to the load at a give of y mm (walked back: load to rate) */
T('16·mech3.load','16·mech3','newtons a millimetre of give','newtons','the coil-rate technique',
  q=>{ if(F_r16mech3(q.v)>2000) return null; const y=pk([10,20,25,40,50,5,15].filter(y=>OK_r16mech3(qm(q.v,Q(y))))); return y?{y}:null; },
  p=>'that is the rate of a coil spring, the load over the give, and it is pressed '+p.y+' mm shorter: find the load it carries, in newtons',
  (p,x)=>qm(x,Q(p.y)),
  (p,x)=>V_r16mech3(qm(x,Q(p.y)),[[qd(x,Q(p.y)),'the rate is divided by the give'],[qm(x,Q(p.y*1000)),'the give is turned to micrometres'],[qm(x,Q(p.y,2)),'half the rate times the give is taken, as for the energy']]));
/* springs together: two springs side by side give the same distance, so their rates add */
T('16·mech3.side','16·mech3','newtons a millimetre of give','newtons a millimetre of give','the choosing technique',
  (q,c)=>{ if(F_r16mech3(q.v)>1000) return null; const b=pk([10,20,25,40,50,15,30].filter(b=>OK_r16mech3(qa(q.v,Q(b))))); return b?{b}:null; },
  p=>'that is the rate of one coil spring, and a second spring of rate '+p.b+' newtons a millimetre is set side by side with it, both giving the same distance: find the pair’s rate in newtons a millimetre',
  (p,x)=>qa(x,Q(p.b)),
  (p,x)=>V_r16mech3(qa(x,Q(p.b)),[[qd(qm(x,Q(p.b)),qa(x,Q(p.b))),'the end-to-end rule is used'],[qd(qa(x,Q(p.b)),Q(2)),'the two rates are averaged'],[qm(x,Q(p.b)),'the rates are multiplied']]),{par:1});
/* springs together: two springs end to end carry the same force, so their gives add: 1/k = 1/a + 1/b */
T('16·mech3.end','16·mech3','newtons a millimetre of give','newtons a millimetre of give','the choosing technique',
  (q,c)=>{ if(F_r16mech3(q.v)>1000) return null; const b=pk([10,20,30,40,60,12,24,5,15,6,8].concat(q.v.q===1&&q.v.p<=200?[q.v.p,q.v.p,q.v.p]:[]).filter(b=>OK_r16mech3(qd(qm(q.v,Q(b)),qa(q.v,Q(b)))))); return b?{b}:null; },
  p=>'that is the rate of one coil spring, and a second spring of rate '+p.b+' newtons a millimetre is hung end to end with it, both carrying the same force so their gives add: find the pair’s rate in newtons a millimetre',
  (p,x)=>qd(qm(x,Q(p.b)),qa(x,Q(p.b))),
  (p,x)=>V_r16mech3(qd(qm(x,Q(p.b)),qa(x,Q(p.b))),[[qa(x,Q(p.b)),'the rates are added, as for springs side by side'],[qd(qa(x,Q(p.b)),Q(2)),'the two rates are averaged'],[qd(qa(x,Q(p.b)),qm(x,Q(p.b))),'the reciprocals are added and not turned back over']]));
/* spring-mass: a spring's own mass to the mass that moves, the load plus a third of it */
T('16·mech3.third','16·mech3','grams','grams','the spring-mass technique',
  (q,c)=>{ if(F_r16mech3(q.v)>5000) return null; const L=pk([500,200,1000,300,100,250,2000].filter(L=>OK_r16mech3(qa(Q(L),qd(q.v,Q(3)))))); return L?{L}:null; },
  p=>'that is the mass of a spring that bounces a load of '+p.L.toLocaleString('en-US')+' grams on its end, stretching evenly, so it carries the energy of a third of its own mass moving at the load’s speed: find the mass to use in the bounce, in grams',
  (p,x)=>qa(Q(p.L),qd(x,Q(3))),
  (p,x)=>V_r16mech3(qa(Q(p.L),qd(x,Q(3))),[[qa(Q(p.L),x),'the whole of the spring’s mass is added'],[qa(Q(p.L),qd(x,Q(2))),'half the spring’s mass is added'],[Q(p.L),'the spring’s mass is left out']]));
/* hook: a hook arm's tip bend in mm to the stretch share at its root, 3ty/(2L²), as a percent */
T('16·mech3.hook','16·mech3','millimetres','percent','the hook technique',
  (q,c)=>{ const y=F_r16mech3(q.v); if(y<=0||y>5) return null; const o=pk([[Q(3,2),10],[2,10],[1,10],[2,20],[Q(3,2),15],[1,5],[3,15],[2,8]].filter(([t,L])=>{ const v=qd(qm(qm(Q(300),QQ_r16mech3(t)),q.v),Q(2*L*L)); return nice(v)&&F_r16mech3(v)<=12; })); return o?{t:QQ_r16mech3(o[0]),L:o[1]}:null; },
  p=>'that is how far a moulded plastic hook must bend at its tip to slip over a ledge; its arm is '+p.L+' mm long and '+qs(p.t)+' mm thick, and the stretch share at its root is 3ty over 2L²: find it as a percent',
  (p,x)=>qd(qm(qm(Q(300),p.t),x),Q(2*p.L*p.L)),
  (p,x)=>{ const r=qd(qm(qm(Q(300),p.t),x),Q(2*p.L*p.L)), o=[]; for(const [v,why] of [[qd(qm(qm(Q(300),p.t),x),Q(p.L*p.L)),'the 2 below is left out'],[qd(qm(qm(Q(300),p.t),x),Q(2*p.L)),'the length is not squared'],[qd(qm(qm(Q(3),p.t),x),Q(2*p.L*p.L)),'the share is not turned to a percent'],[qd(qm(qm(Q(100),p.t),x),Q(2*p.L*p.L)),'the 3 is left out']]){ if(v&&nice(v)&&!qe(v,r)&&F_r16mech3(v)<=999&&!o.some(z=>qe(z[0],v))) o.push([v,why]); } return o.slice(0,3); });
/* counterbalance: a door's height to the wind of its spring at the bottom, h ÷ r, in radians */
T('16·mech3.wind','16·mech3','metres','radians','the counterbalance technique',
  q=>{ const h=F_r16mech3(q.v); if(h<1||h>6) return null; const r=pk([Q(1,20),Q(1,10),Q(1,25),Q(3,40),Q(1,16)].filter(r=>OK_r16mech3(qd(q.v,r)))); return r?{r}:null; },
  p=>'that is the height of a garage door that rolls onto an overhead track, its hanging weight falling in step as it rises, with cables to drums of radius '+qs(p.r)+' m; the spring is wound by the height over the radius at the bottom: find the wind in radians',
  (p,x)=>qd(x,p.r),
  (p,x)=>V_r16mech3(qd(x,p.r),[[qd(x,qm(p.r,Q(2))),'the drum’s width is used, not its radius'],[qm(x,p.r),'the height is multiplied by the radius'],[qd(x,qm(p.r,Q(4))),'the wind is taken to be needed only for half the door, and the width used']]));
/* counterbalance: a door's weight to the work to lift it, the area under W(1 − s/h), ½Wh */
T('16·mech3.lift','16·mech3','newtons','joules','the counterbalance technique',
  q=>{ if(F_r16mech3(q.v)>5000) return null; const h=pk([Q(21,10),Q(2),Q(5,2),Q(3),Q(12,5)].filter(h=>OK_r16mech3(qm(q.v,qd(h,Q(2)))))); return h?{h}:null; },
  p=>'that is the weight of a door '+qs(p.h)+' m tall that rolls onto an overhead track, so the weight still hanging falls in step with the height raised: find the work to lift it all the way, the area under the hanging weight against the height, in joules',
  (p,x)=>qm(x,qd(p.h,Q(2))),
  (p,x)=>V_r16mech3(qm(x,qd(p.h,Q(2))),[[qm(x,p.h),'the whole weight is taken to hang all the way up'],[qm(x,qd(p.h,Q(4))),'the triangle’s half is taken twice'],[qd(x,p.h),'the weight is divided by the height']]));
/* closed-tube: a turning push on a closed thin tube to the wall flow, T ÷ 2A, A inside the wall's middle (square posts) */
T('16·mech3.flow','16·mech3','newton metres of turning push','newtons a metre of wall','the closed-tube technique',
  q=>{ if(F_r16mech3(q.v)>20000) return null; const a=pk([Q(1,10),Q(1,5),Q(1,20),Q(1,4),Q(3,20)].filter(a=>OK_r16mech3(qd(q.v,qm(Q(2),qm(a,a)))))); return a?{a}:null; },
  p=>'that is the turning push twisting a square steel post with a thin wall whose middle line is '+qs(p.a)+' m a side; the wall carries the twist round as a flow the same all round, the turning push over twice the area inside the wall’s middle: find the wall flow in newtons a metre',
  (p,x)=>qd(x,qm(Q(2),qm(p.a,p.a))),
  (p,x)=>V_r16mech3(qd(x,qm(Q(2),qm(p.a,p.a))),[[qd(x,qm(p.a,p.a)),'the 2 is left out'],[qd(x,qm(Q(2),p.a)),'the side is used, not the area'],[qd(x,qm(Q(8),p.a)),'the wall’s length round, not the area inside, is used']]));
/* closed-tube: the wall flow to the sideways stress, q ÷ t (N a m over mm gives a thousandth of a MPa) */
T('16·mech3.shear','16·mech3','newtons a metre of wall','megapascals','the closed-tube technique',
  q=>{ const t=pk([1,2,3,4,5,6,8,10].filter(t=>OK_r16mech3(qd(q.v,Q(1000*t)))&&F_r16mech3(qd(q.v,Q(1000*t)))<=500)); return t?{t}:null; },
  p=>'that is the wall flow round a closed thin tube whose wall is '+p.t+' mm thick; the sideways stress is the flow over the thickness: find it in megapascals (a newton a metre over a millimetre is a thousandth of a megapascal)',
  (p,x)=>qd(x,Q(1000*p.t)),
  (p,x)=>V_r16mech3(qd(x,Q(1000*p.t)),[[qd(qm(x,Q(p.t)),Q(1000)),'the flow is multiplied by the thickness'],[qd(x,Q(p.t)),'the millimetres are not turned to metres, so the answer is a thousand times too big'],[qd(x,Q(2000*p.t)),'the flow is halved again, as if it were the turning push']]));
//@src
S('16·mech3.s_wire','16·mech3','millimetres','a coil spring’s wire',()=>{ const n=pk([5,8,10,12,6]), w=pk(WHO); return {v:Q(n),story:w+' measures the wire of a steel coil spring at '+AT()+': it is '+n+' mm thick.'}; });
S('16·mech3.s_door','16·mech3','newtons','a garage door',()=>{ const n=pk([600,785,800,1000,1200]), w=pk(WHO); return {v:Q(n),story:w+' weighs a rolling garage door at '+AT()+': it weighs '+n.toLocaleString('en-US')+' newtons.'}; });
