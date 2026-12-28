/* 16·strc3 How Does Steel Help Concrete Carry Load? (beams and frames, rung 16). Techniques: cracked-section, squeeze-block, grip,
   crack, tendon, hold, site. Numbers only from the page: steel about eight times as stiff as this concrete; bars yield at 500 MPa, their
   pull times the lever arm d − a/2; grip length fd/(4τ), about 4 MPa of grip; crack gap f_t d/(4τρ) with f_t about 3 and τ about 6 MPa;
   a tendon at offset e squeezes the bottom by P/A + Pe/(I/y), I/y = bh²/6 for a rectangle (300 by 600, e = 150 on the page); a tube's hold p = σt/r, held concrete gaining 4.1p;
   wet sand bringing its surface water, dry gravel soaking some up; cement giving about 300 kJ a kilogram, a cubic metre of concrete
   2400 kg at 0.9 kJ a kilogram a kelvin. Other ratios, sizes and percentages are made-up cases.
   No number links: the page's counts are all amounts with units. The crack technique's second half (a crack opens by the gap times
   the steel's stretch) has no link of its own: tried, it was a dead end in the walk (a crack's width in millimetres is a small fraction
   that no later link takes, and in micrometres it had too few ways on), so only the gap is linked. */
//@st
const PX_r16strc3=[['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]], BX_r16strc3={joules:[-9,9],newtons:[-6,9],pascals:[-3,9],metres:[-9,3],grams:[-6,3]};
const OK_r16strc3=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of PX_r16strc3){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!BX_r16strc3[b]) continue; const [lo,hi]=BX_r16strc3[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=T&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r16strc3=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r16strc3(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const G_r16strc3=(r,u,c)=>OK_r16strc3(r,u)&&V_r16strc3(r,u,c).length>=2;
const F_r16strc3=a=>a.p/a.q, D_r16strc3=v=>{ for(let k=0;k<=4;k++){ const n=v.p*Math.pow(10,k); if(n%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
const M_r16strc3=(a,b)=>Q(a.p*b.q-b.p*a.q,a.q*b.q);
if(!SING['square millimetres']) SING['square millimetres']='square millimetre';
if(!SING['megapascals']) SING['megapascals']='megapascal';
SING['megapascals of side pressure']='megapascal of side pressure';
/* cracked-section: steel's area to the area of concrete it counts as, n times */
const WX_r16strc3=(p,x)=>[[x,'the steel is counted at its own area'],[qd(x,Q(p.n)),'the area is divided by the stiffness ratio'],[qm(x,Q(p.n*p.n)),'the stiffness ratio is squared']];
T('16·strc3.count','16·strc3','square millimetres','square millimetres','the cracked-section technique',
  q=>{ if(F_r16strc3(q.v)>6000) return null; const n=pk([8,6,7,10].filter(n=>G_r16strc3(qm(q.v,Q(n)),'square millimetres',WX_r16strc3({n},q.v)))); return n?{n}:null; },
  p=>'that is the area of the steel bars across a cracked concrete beam; steel is about '+p.n+' times as stiff as this concrete, so a bar strained like the concrete beside it carries '+p.n+' times the stress: find the area of concrete the steel is counted as, in square millimetres',
  (p,x)=>qm(x,Q(p.n)),
  (p,x)=>V_r16strc3(qm(x,Q(p.n)),'square millimetres',WX_r16strc3(p,x)));
/* squeeze-block: bars' area to their pull at yield, area × yield stress */
const WY_r16strc3=(p,x)=>[[qm(x,Q(p.f)),'the newtons are taken as kilonewtons'],[qm(x,Q(p.f,1000000)),'the newtons are turned into kilonewtons twice'],[qm(x,Q(17*p.f,20000)),'the 0.85 of the squeeze block is put on the steel']];
T('16·strc3.pull','16·strc3','square millimetres','kilonewtons','the squeeze-block technique',
  q=>{ if(F_r16strc3(q.v)>20000) return null; const f=pk([500,400,250].filter(f=>G_r16strc3(qm(q.v,Q(f,1000)),'kilonewtons',WY_r16strc3({f},q.v)))); return f?{f}:null; },
  p=>'that is the area of the steel bars near the stretched face of a concrete beam at breaking; the steel has yielded at '+p.f+' megapascals and stretches on at that stress, and a megapascal is a newton on each square millimetre: find the bars’ pull in kilonewtons',
  (p,x)=>qm(x,Q(p.f,1000)),
  (p,x)=>V_r16strc3(qm(x,Q(p.f,1000)),'kilonewtons',WY_r16strc3(p,x)));
/* squeeze-block: the steel's pull to the moment carried at breaking, pull × (d − a/2) */
const DA_r16strc3=[[450,100],[500,100],[400,80],[600,100],[450,60],[550,100],[350,60]];
const WZ_r16strc3=(p,x)=>[[qm(x,Q(p.d,1000)),'the lever arm is taken as the whole depth to the bars'],[qm(x,Q(p.d-p.a,1000)),'the block’s push is put at its bottom, not its middle'],[qm(x,Q(p.a,2000)),'the lever arm is taken as half the block']];
T('16·strc3.lever','16·strc3','kilonewtons','kilonewton metres of bending','the squeeze-block technique',
  q=>{ if(F_r16strc3(q.v)>5000) return null; const c=pk(DA_r16strc3.filter(([d,a])=>G_r16strc3(qm(q.v,Q(2*d-a,2000)),'kilonewton metres of bending',WZ_r16strc3({d,a},q.v)))); return c?{d:c[0],a:c[1]}:null; },
  p=>'that is the pull of yielded steel bars '+p.d+' mm below the top of a concrete beam; the squeezed concrete is an even block '+p.a+' mm deep from the top, pushing as hard as the steel pulls, so the two act d − a/2 apart: find the moment the beam carries at breaking, in kilonewton metres',
  (p,x)=>qm(x,Q(2*p.d-p.a,2000)),
  (p,x)=>V_r16strc3(qm(x,Q(2*p.d-p.a,2000)),'kilonewton metres of bending',WZ_r16strc3(p,x)));
/* grip: a bar's width to its grip length, fd/(4τ) */
const FT_r16strc3=[[500,Q(4)],[500,Q(5)],[400,Q(4)],[400,Q(5)],[500,Q(5,2)]];
const WG_r16strc3=(p,x)=>[[qm(x,qd(Q(p.f),p.t)),'the 4 is left out'],[qm(x,qd(Q(p.f),qm(Q(2),p.t))),'the fibre-in-glue half is used in place of the quarter'],[qm(x,qd(Q(p.f),qm(Q(8),p.t))),'the pull is taken on half the girth']];
T('16·strc3.grip','16·strc3','millimetres','millimetres','the grip technique',
  q=>{ if(F_r16strc3(q.v)>50||F_r16strc3(q.v)<6) return null; const c=pk(FT_r16strc3.filter(([f,t])=>G_r16strc3(qm(q.v,qd(Q(f),qm(Q(4),t))),'millimetres',WG_r16strc3({f,t},q.v)))); return c?{f:c[0],t:c[1]}:null; },
  p=>'that is the width of a ribbed steel bar that yields at '+p.f+' megapascals, set in concrete that grips its skin with about '+D_r16strc3(p.t)+' megapascals; its full pull over its cross-section equals the grip over its skin when the length is fd/(4τ): find the grip length in millimetres',
  (p,x)=>qm(x,qd(Q(p.f),qm(Q(4),p.t))),
  (p,x)=>V_r16strc3(qm(x,qd(Q(p.f),qm(Q(4),p.t))),'millimetres',WG_r16strc3(p,x)));
/* crack: a bar's width to the crack gap, f_t d/(4τρ) with f_t = 3 and τ = 6 MPa, so d/(8ρ) */
const RH_r16strc3=[Q(1,50),Q(1,100),Q(1,40),Q(1,25),Q(1,20)];
const WK_r16strc3=(p,x)=>[[qd(x,qm(Q(2),p.r)),'the 4 is left out'],[qd(x,qm(Q(4),p.r)),'the widest spacing, two gaps, is given'],[qd(x,Q(8)),'the steel share is left out']];
T('16·strc3.gap','16·strc3','millimetres','millimetres','the crack technique',
  q=>{ if(F_r16strc3(q.v)>50||F_r16strc3(q.v)<6) return null; const r=pk(RH_r16strc3.filter(r=>G_r16strc3(qd(q.v,qm(Q(8),r)),'millimetres',WK_r16strc3({r},q.v)))); return r?{r}:null; },
  p=>'that is the width of the bars in a concrete beam whose steel share is '+D_r16strc3(p.r)+'; the concrete breaks at a pull of about 3 megapascals and the grip on cracked concrete averages about 6, so the cracks fall about f_t d/(4τρ) apart: find that gap in millimetres',
  (p,x)=>qd(x,qm(Q(8),p.r)),
  (p,x)=>V_r16strc3(qd(x,qm(Q(8),p.r)),'millimetres',WK_r16strc3(p,x)));
/* tendon: a tendon's force to the squeeze it gives the bottom fibre alone, (P/A)(1 + 6e/h) */
const BHE_r16strc3=[[300,600,150],[300,600,100],[250,500,125],[200,400,100],[300,500,125],[400,500,125]];
const WT_r16strc3=(p,x)=>{ const A=p.b*p.h; return [[qm(x,Q(1000,A)),'the offset is left out, only P/A kept'],[qm(x,Q(6000*p.e,A*p.h)),'the even squeeze P/A is left out'],[qm(x,Q(1000*(p.h+2*p.e),A*p.h)),'the offset’s turning effect is divided by the area times half the depth']]; };
T('16·strc3.tendon','16·strc3','kilonewtons','megapascals','the tendon technique',
  q=>{ if(F_r16strc3(q.v)>5000||F_r16strc3(q.v)<50) return null; const c=pk(BHE_r16strc3.filter(([b,h,e])=>G_r16strc3(qm(q.v,Q(1000*(h+6*e),b*h*h)),'megapascals',WT_r16strc3({b,h,e},q.v)))); return c?{b:c[0],h:c[1],e:c[2]}:null; },
  p=>'that is the force of a stretched tendon anchored in a concrete beam '+p.b+' mm wide and '+p.h+' mm deep, '+p.e+' mm below its middle; it squeezes every fibre by P/A and adds Pe over bh²/6 at the bottom: find the squeeze at the bottom face from the tendon alone, in megapascals',
  (p,x)=>qm(x,Q(1000*(p.h+6*p.e),p.b*p.h*p.h)),
  (p,x)=>V_r16strc3(qm(x,Q(1000*(p.h+6*p.e),p.b*p.h*p.h)),'megapascals',WT_r16strc3(p,x)));
/* hold: a steel tube's hoop stress to the side pressure it puts on the concrete, σt/r (a side pressure is its own unit, led on by the gain below; not walked back) */
const TR_r16strc3=[[10,200],[8,200],[10,250],[12,200],[10,150],[6,150]];
const WH_r16strc3=(p,x)=>[[qm(x,Q(p.t,2*p.r)),'the width across is used for the radius'],[qm(x,Q(p.r,p.t)),'the fraction is turned over'],[x,'the hoop stress is taken as the side pressure']];
T('16·strc3.hold','16·strc3','megapascals','megapascals of side pressure','the hold technique',
  (q,c)=>{ if(F_r16strc3(q.v)>400) return null; const k=pk(TR_r16strc3.filter(([t,r])=>G_r16strc3(qm(q.v,Q(t,r)),'megapascals of side pressure',WH_r16strc3({t,r},q.v)))); return k?{t:k[0],r:k[1]}:null; },
  p=>'that is the hoop stress in a steel tube filled with concrete, its wall '+p.t+' mm thick at a radius of '+p.r+' mm; a thin wall pulled round with stress σ presses its contents with σt/r: find that side pressure, the tube’s hold, in megapascals',
  (p,x)=>qm(x,Q(p.t,p.r)),
  (p,x)=>V_r16strc3(qm(x,Q(p.t,p.r)),'megapascals of side pressure',WH_r16strc3(p,x)));
/* hold: the side pressure to the extra squeeze a core of area A carries, 4.1 times the pressure over the core's area */
const WC_r16strc3=(p,x)=>[[qm(x,Q(p.a,1000)),'the gain in strength is taken as the side pressure itself'],[qm(x,Q(41*p.a,100000)),'the 4.1 is read as 0.41'],[qm(x,Q(41*p.a,10000000)),'the newtons are turned into kilonewtons twice'],[qm(x,Q(41*p.a,5000)),'the hold is counted twice, once for each side of the core']];
T('16·strc3.held','16·strc3','megapascals of side pressure','kilonewtons','the hold technique',
  q=>{ if(F_r16strc3(q.v)>40) return null; const a=pk([20000,40000,50000,100000,120000].filter(a=>G_r16strc3(qm(q.v,Q(41*a,10000)),'kilonewtons',WC_r16strc3({a},q.v)))); return a?{a}:null; },
  p=>'that is the side pressure a steel tube holds its concrete core in with, the core '+p.a.toLocaleString('en-US')+' square millimetres across its cut; a measured law says concrete held in by a side pressure takes about 4.1 times that pressure more squeeze, and a megapascal is a newton on each square millimetre: find the extra load the core carries, in kilonewtons',
  (p,x)=>qm(x,Q(41*p.a,10000)),
  (p,x)=>V_r16strc3(qm(x,Q(41*p.a,10000)),'kilonewtons',WC_r16strc3(p,x)));
/* site: sand's dry-outside weight to the water its wet surface brings, s % of it */
const WS_r16strc3=(p,x)=>[[qm(x,Q(100+p.s,100)),'the wet sand’s whole weight is given'],[qm(x,Q(p.s)),'the percent is not divided by 100'],[qm(x,Q(p.s,1000)),'the percent is divided by 1000']];
T('16·strc3.wet','16·strc3','kilograms','kilograms','the site technique',
  q=>{ if(F_r16strc3(q.v)>2000) return null; const s=pk([4,2,3,5,6].filter(s=>G_r16strc3(qm(q.v,Q(s,100)),'kilograms',WS_r16strc3({s},q.v)))); return s?{s}:null; },
  p=>'that is the weight of sand a batch calls for, weighed damp right through and dry on the outside; today the sand carries '+p.s+'% water on its surface, which goes into the mix with it: find the water it brings, in kilograms',
  (p,x)=>qm(x,Q(p.s,100)),
  (p,x)=>V_r16strc3(qm(x,Q(p.s,100)),'kilograms',WS_r16strc3(p,x)));
/* site: the water a mix calls for to the water put in the mixer, less what wet sand brings, plus what dry gravel soaks up */
const SG_r16strc3=[[32,11],[24,10],[40,22],[16,11],[30,12]];
const WM_r16strc3=(p,x)=>[[qa(M_r16strc3(x,Q(p.g)),Q(p.s)),'the sand’s water is added and the gravel’s taken off'],[M_r16strc3(x,Q(p.s+p.g)),'both are taken off'],[x,'the water is added as the mix is written']];
T('16·strc3.water','16·strc3','kilograms','kilograms','the site technique',
  (q,c)=>{ const v=F_r16strc3(q.v); if(v<60||v>2000) return null; const k=pk(SG_r16strc3.filter(([s,g])=>G_r16strc3(qa(M_r16strc3(q.v,Q(s)),Q(g)),'kilograms',WM_r16strc3({s,g},q.v)))); return k?{s:k[0],g:k[1]}:null; },
  p=>'that is the water a concrete mix calls for in one batch; the wet sand brings '+p.s+' kg of water on its surface and the dry gravel will soak up '+p.g+' kg: find the water to put in the mixer, in kilograms',
  (p,x)=>qa(M_r16strc3(x,Q(p.s)),Q(p.g)),
  (p,x)=>V_r16strc3(qa(M_r16strc3(x,Q(p.s)),Q(p.g)),'kilograms',WM_r16strc3(p,x)),{par:1});
/* site: cement in a cubic metre of a thick pour to its warming if no heat escapes, 300 kJ a kilogram over 2400 × 0.9 */
const WR_r16strc3=x=>[[qm(x,Q(1,8)),'the concrete’s heat per kilogram per degree, 0.9, is left out'],[qm(x,Q(9,80)),'the 0.9 is put on top, not below'],[qm(x,Q(3,10)),'the heat is divided by a thousand, not by the mass times its heat per degree']];
T('16·strc3.warm','16·strc3','kilograms','kelvin','the site technique',
  q=>F_r16strc3(q.v)<=600&&G_r16strc3(qm(q.v,Q(5,36)),'kelvin',WR_r16strc3(q.v))?{}:null,
  ()=>'that is the cement in each cubic metre of a thick concrete pour; the cement gives off about 300 kJ a kilogram as it hardens, and a cubic metre of concrete is 2400 kg taking 0.9 kJ a kilogram for each kelvin: find how far it warms if none of the heat escapes, in kelvin',
  (p,x)=>qm(x,Q(5,36)),
  (p,x)=>V_r16strc3(qm(x,Q(5,36)),'kelvin',WR_r16strc3(x)));
//@src
S('16·strc3.s_bars','16·strc3','square millimetres','steel bars across a beam',()=>{ const n=pk([600,900,1200,1500,1800,2400]), w=pk(WHO); return {v:Q(n),story:w+' adds up the steel bars across a concrete beam at '+AT()+': '+n.toLocaleString('en-US')+' square millimetres.'}; });
S('16·strc3.s_cement','16·strc3','kilograms','cement for a thick pour',()=>{ const n=pk([270,288,324,360,396]), w=pk(WHO); return {v:Q(n),story:w+' reads the mix for a thick foundation at '+AT()+': '+n+' kg of cement in each cubic metre.'}; });
S('16·strc3.s_hold','16·strc3','megapascals of side pressure','a tube’s hold on its core',()=>{ const n=pk([4,5,6,8,10,12]), w=pk(WHO); return {v:Q(n),story:w+' works out at '+AT()+' that a steel tube filled with concrete presses on its core with a side pressure of '+n+' megapascals.'}; });
