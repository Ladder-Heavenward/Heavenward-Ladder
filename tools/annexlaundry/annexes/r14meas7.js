/* 14·meas7 How Thick Is a Liquid? (measuring instruments, rung 14). Techniques: timed U-tube, standard-oil, falling-ball, spindle,
   thin-gap, flow-cup. Numbers only from the page: ν = C t; a standard of 9.85 mm²/s draining in 328.3 s gives C = 0.03000, an oil
   draining in 412.6 s is 12.38 mm²/s, times its density 0.865 g/cm³ about 10.7 mPa s (one mm²/s times one g/cm³ is one mPa s); a
   radius error counts four times through the fourth power (1% of radius is 4% of the constant); a rolling ball's thickness is a
   ball constant times the density difference times the time; a dial of 20 mPa s for each per cent reading 63.5% is 1270 mPa s,
   readings kept between 10% and 100%; a bob's surface at 0.176 m/s over a 1 mm gap is a slide rate of 176 a second. Other constants,
   standards, densities, balls, factors and gaps are cases.
   New units: square millimetres a second of stickiness (the live web's square millimetres a second is a spreading constant, not the
   same quantity) and millipascal seconds of thickness (no thickness unit in the web); each is left again by the back walks.
   No link: flow-cup (its time is turned into a figure only through the maker's own chart, and is used as a target as it stands). */
//@nl
/* standard-oil: a share of error in a bore's radius counts four times in the constant, through the fourth power */
nl('14·meas7.bore',{cite:'the standard-oil technique',mk:()=>({}),
  say:(p,x,nm)=>'a timed U-tube’s bore is measured with its radius out by '+nm+' parts in a thousand, and the volume each second goes as the radius to the fourth power; give how many parts in a thousand the constant worked from it is out',
  f:x=>qpos(x)&&x.q<=4?qm(x,Q(4)):null,
  w:x=>[['the error is taken to pass one for one',x],['the error is squared, as for an area',qm(x,x)],['the error is divided by four',qd(x,Q(4))]],
  ln:(x,p,r)=>'4 × '+qs(x)+' = '+r});
/* thin-gap: a bob's surface speed in millimetres a second over a gap of g mm is the slide rate, a second */
nl('14·meas7.rate',{cite:'the thin-gap technique',mk:()=>({g:pick([Q(1,2),Q(1),Q(2)])}),
  say:(p,x,nm)=>'a bob turns in a cup with its surface moving '+nm+' millimetres a second, and the gap to the cup’s wall is '+qs(p.g)+' mm, thin enough that every layer slides at one rate; give the slide rate, a second',
  f:(x,p)=>qpos(x)?qd(x,p.g):null,
  w:(x,p)=>[['the gap multiplies instead of divides',qm(x,p.g)],['the speed is turned to metres a second and the gap left in mm',qd(qd(x,Q(1000)),p.g)],['the gap is taken across the whole cup, twice over',qd(x,qm(p.g,Q(2)))]],
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(p.g)+' = '+r});
sd('14·meas7.parts','14·meas7','parts in a thousand and surface speeds',()=>pick([pick([1,2,3,5,10,25]),pick([50,88,100,176,200,250])]));
//@st
const SI_r14meas7=(v,e,lo,hi)=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(let E=lo;E<=hi;E+=3){ const k=e-E+1; let n=v.p, d=v.q; if(k>=0) n*=Math.pow(10,k); else d*=Math.pow(10,-k); if(!Number.isFinite(n)||n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const OK_r14meas7=(v,u)=>u?SI_r14meas7(v,...u):(!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=60000);
const V3_r14meas7=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r14meas7(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const DZ_r14meas7=v=>{ const f=v.p/v.q, s=String(+f.toFixed(4)); return Math.abs(+s-f)<1e-12?s:qs(v); };
const sub_r14meas7=(a,b)=>qa(a,qn(b)), lt_r14meas7=(a,b)=>a.p*b.q<b.p*a.q, F_r14meas7=a=>a.p/a.q;
SING['square millimetres a second of stickiness']='square millimetre a second of stickiness';
SING['millipascal seconds of thickness']='millipascal second of thickness';
const GD_r14meas7=v=>DZ_r14meas7(v)+(qe(v,Q(1))?' gram':' grams')+' a cubic centimetre';
const NU_r14meas7='square millimetres a second of stickiness', MU_r14meas7='millipascal seconds of thickness';
/* timed U-tube: the drain time, in seconds, to the stickiness figure, ν = C t */
T('14·meas7.tube','14·meas7','seconds',NU_r14meas7,'the timed U-tube technique',
  q=>{ const C=pk([Q(1,100),Q(3,100),Q(1,20),Q(1,10),Q(3,10)].filter(C=>F_r14meas7(q.v)>=10&&F_r14meas7(q.v)<=1000&&OK_r14meas7(qm(q.v,C)))); return C?{C}:null; },
  p=>'that is how long a liquid takes to drain between the two marks of a timed U-tube, under its own weight through a fine bore, and the tube’s constant is '+DZ_r14meas7(p.C)+' square millimetres a second for each second of draining: find its stickiness figure, in square millimetres a second',
  (p,x)=>qm(x,p.C),
  (p,x)=>V3_r14meas7(qm(x,p.C),[[qd(x,p.C),'the time is divided by the constant'],[x,'the time is taken as the figure itself'],[qd(qm(x,p.C),Q(60)),'the time is turned into minutes first']]));
/* standard-oil: the drain time to the thickness, the constant found from a standard and times the density */
T('14·meas7.std','14·meas7','seconds',MU_r14meas7,'the standard-oil technique',
  q=>{ const cs=[[10,250],[10,200],[12,300],[20,400],[9,300]].flatMap(([n,t])=>[Q(4,5),Q(9,10),Q(1),Q(5,4),Q(6,5)].map(r=>({n,t,r}))).filter(c=>F_r14meas7(q.v)>=20&&F_r14meas7(q.v)<=1000&&OK_r14meas7(qm(qm(q.v,Q(c.n,c.t)),c.r))); return cs.length?pk(cs):null; },
  p=>'that is how long an oil drains in a timed U-tube in which a certified standard oil of '+p.n+' square millimetres a second drains in '+p.t+' seconds, in the same bath; the oil’s density is '+GD_r14meas7(p.r)+', and one square millimetre a second times one gram a cubic centimetre is one millipascal second: find its thickness, in millipascal seconds',
  (p,x)=>qm(qm(x,Q(p.n,p.t)),p.r),
  (p,x)=>V3_r14meas7(qm(qm(x,Q(p.n,p.t)),p.r),[[qm(x,Q(p.n,p.t)),'the density is left out, so the stickiness figure is given'],[qd(qm(x,Q(p.n,p.t)),p.r),'the stickiness figure is divided by the density'],[qm(qm(x,Q(p.t,p.n)),p.r),'the standard’s constant is turned upside down'],[qm(Q(p.n),p.r),'the standard’s figure is used for the oil']]));
/* falling-ball: the roll time to the thickness, a ball constant times the density difference times the time */
T('14·meas7.ball','14·meas7','seconds',MU_r14meas7,'the falling-ball technique',
  q=>{ const cs=[[Q(1,10),Q(39,5),Q(4,5)],[Q(1,2),Q(12,5),Q(9,10)],[Q(1,5),Q(8),Q(6,5)],[Q(1),Q(5,2),Q(1)],[Q(1,20),Q(39,5),Q(13,10)]].filter(([K,b,l])=>F_r14meas7(q.v)>=5&&F_r14meas7(q.v)<=600&&OK_r14meas7(qm(qm(K,sub_r14meas7(b,l)),q.v))); const c=cs.length?pk(cs):null; return c?{K:c[0],b:c[1],l:c[2]}:null; },
  p=>'that is how long a ball takes to roll between the marks of a tilted glass tube, timed after its speed is steady; the ball is '+GD_r14meas7(p.b)+', the liquid '+GD_r14meas7(p.l)+', and the tube’s ball constant, found with a standard liquid, is '+DZ_r14meas7(p.K)+' millipascal second'+(qe(p.K,Q(1))?'':'s')+' for each gram a cubic centimetre of difference, each second: find the thickness, in millipascal seconds',
  (p,x)=>qm(qm(p.K,sub_r14meas7(p.b,p.l)),x),
  (p,x)=>V3_r14meas7(qm(qm(p.K,sub_r14meas7(p.b,p.l)),x),[[qm(qm(p.K,p.b),x),'the liquid’s lift is forgotten, so the ball’s density is used alone'],[qm(qm(p.K,qa(p.b,p.l)),x),'the densities are added'],[qd(qm(p.K,sub_r14meas7(p.b,p.l)),x),'the constant is divided by the time']]));
/* spindle: the per cent reading to the thickness, the factor for that spindle and speed; refused outside a tenth to full scale */
T('14·meas7.dial','14·meas7','percent',MU_r14meas7,'the spindle technique',
  q=>{ if(F_r14meas7(q.v)<10||F_r14meas7(q.v)>100) return null; const F=pk([5,10,20,40,100].filter(F=>OK_r14meas7(qm(q.v,Q(F))))); return F?{F}:null; },
  p=>'that is the reading of a dial instrument whose spindle, turned at a fixed speed through a fine spring, dips to its mark in a cream; the maker’s factor for that spindle and speed is '+p.F+' millipascal seconds for each per cent: find the thickness, in millipascal seconds',
  (p,x)=>qm(x,Q(p.F)),
  (p,x)=>V3_r14meas7(qm(x,Q(p.F)),[[qd(x,Q(p.F)),'the reading is divided by the factor'],[qd(qm(x,Q(p.F)),Q(100)),'the per cent is taken as a share of one'],[qd(qm(x,Q(p.F)),Q(2)),'the factor for twice the speed is used']]));
//@src
S('14·meas7.s_drain','14·meas7','seconds','an oil in a U-tube',()=>{ const n=pk([200,250,300,320,400,450,500,600]), w=pk(WHO); return {v:Q(n),story:w+' times a lubricating oil through a glass U-tube in a held bath at '+AT()+': it drains between the marks in '+n+' seconds.'}; });
S('14·meas7.s_dial','14·meas7','percent','a cream on a dial instrument',()=>{ const n=pk([20,25,40,50,60,64,75,80]), w=pk(WHO); return {v:Q(n),story:w+' checks a batch of hand cream on a dial instrument at '+AT()+': it reads '+n+' per cent of the scale.'}; });
