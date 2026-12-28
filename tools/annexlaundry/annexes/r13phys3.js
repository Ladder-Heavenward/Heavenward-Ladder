/* 13·phys3 How Long Does It Take to Fall or Roll? (physics, rung 13). Techniques: free-fall-time, arc, tied-bodies, rolling-time,
   second-difference, no-length-spring. Numbers only from the page: g 9.8 metres a second each second; a fall from rest covers ½ g t²;
   thrown up at u it floats 2u/g, an aircraft's 22 s from 108 m/s; two weights 0.55 and 0.45 kg accelerate at g × difference ÷ sum;
   a rolling ball gains speed at 5/7 of g s, 0.07 m/s² on a groove 3 m long dropping 1 cm a metre; a 1% gentler slope makes the tick
   0.5% longer; three positions τ apart give last − 2 middle + first = g τ², τ 0.05 s; K = m g balances the no-length arm; g falls
   three parts in ten million for each metre climbed. Other times, drops, masses and slopes are cases.
   No link: none left out (times from heights need square roots of non-squares, so the free-fall and rolling links run from times). */
//@nl
/* tied-bodies: two weights over a pulley, x and x − k hundred grams, accelerate at g times their difference over their sum */
nl('13·phys3.tied',{cite:'the tied-bodies technique',mk:()=>({k:pick([1,2,3,4])}),
  say:(p,x,nm)=>'two weights hang on the ends of one light string over a light, free-running pulley, the heavy one '+nm+' hundred grams and the light one '+p.k+' hundred grams less; give their acceleration as a share of g',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.k&&n<=60?Q(p.k,2*n-p.k):null; },
  w:(x,p)=>{ const n=wh(x); return [['the pull of the difference is divided by the heavy weight only',Q(p.k,n)],['the pull of the difference is divided by the light weight only',Q(p.k,n-p.k)],['the sum is put over the difference',Q(2*n-p.k,p.k)]]; },
  ln:(x,p,r)=>'('+qs(x)+' − '+(wh(x)-p.k)+') ÷ ('+qs(x)+' + '+(wh(x)-p.k)+') = '+r});
/* rolling-time: the time goes as the pull to the power minus one half, so a slope gentler by x percent makes the tick x/2 percent longer */
nl('13·phys3.drift',{cite:'the rolling-time technique',mk:()=>({}),
  say:(p,x,nm)=>'dust in the groove of a rolling-ball clock drags like a slope '+nm+' percent gentler, and the time of a tick goes as the pull to the power minus one half; give how many percent longer each tick runs',
  f:x=>qpos(x)&&qlt(x,Q(41))?qm(x,Q(1,2)):null,
  w:x=>[['the tick is taken to lengthen in step with the slope',x],['the share is doubled, not halved',qm(x,Q(2))],['the share is halved twice',qm(x,Q(1,4))]],
  ln:(x,p,r)=>'½ × '+qs(x)+'% = '+r+'%'});
/* no-length-spring: g falls by about three parts in ten million for each metre climbed */
nl('13·phys3.climb',{cite:'the no-length-spring technique',mk:()=>({}),
  say:(p,x,nm)=>'a meter with an arm held by a no-length spring is carried '+nm+' metres up a hill, and g falls by about three parts in ten million for each metre climbed; give by how many parts in ten million g has fallen',
  f:x=>qpos(x)&&qlt(x,Q(334))?qm(x,Q(3)):null,
  w:x=>[['the climb is divided by three, not multiplied',qd(x,Q(3))],['one part is taken for each metre',x],['three is added for the climb',qa(x,Q(3))]],
  ln:(x,p,r)=>'3 × '+qs(x)+' = '+r});
sd('13·phys3.counts','13·phys3','weights in hundreds of grams, percents and metres climbed',()=>pick([pick([2,3,4,5,6,7,8]),pick([1,2,3,4,6,10]),pick([10,20,30,50,100])]));
//@st
const SI_r13phys3=(v,e,lo,hi)=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(let E=lo;E<=hi;E+=3){ const k=e-E+1; let n=v.p, d=v.q; if(k>=0) n*=Math.pow(10,k); else d*=Math.pow(10,-k); if(n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const OK_r13phys3=(v,u)=>u?SI_r13phys3(v,...u):(!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=60000);
const V3_r13phys3=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r13phys3(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r13phys3=v=>v.p/v.q, G_r13phys3=Q(49,5), M_r13phys3=[0,-9,3], V_r13phys3=[0,-9,3], N_r13phys3=[0,-6,9];
/* free-fall-time: a time of free fall from rest to the height it covers, ½ g t² */
T('13·phys3.drop','13·phys3','seconds','metres','the free-fall-time technique',
  (q,c)=>F_r13phys3(q.v)<=20&&OK_r13phys3(qm(Q(49,10),qm(q.v,q.v)),M_r13phys3)?{}:null,
  ()=>'that is how long a capsule falls freely from rest down a tube with its air pumped out, the earth’s pull being 9.8 metres a second each second; from rest it covers half the pull times the time squared: find the height it falls, in metres',
  (p,x)=>qm(Q(49,10),qm(x,x)),
  (p,x)=>V3_r13phys3(qm(Q(49,10),qm(x,x)),[[qm(G_r13phys3,qm(x,x)),'the half is left off'],[qm(Q(49,10),x),'the time is not squared'],[qm(G_r13phys3,x),'the speed at the bottom is given, not the height']],M_r13phys3));
/* arc: an aircraft's floating time to its upward speed when free fall began, u = g t ÷ 2 */
T('13·phys3.arc','13·phys3','seconds','metres a second','the arc technique',
  q=>F_r13phys3(q.v)<=60&&OK_r13phys3(qm(Q(49,10),q.v),V_r13phys3)?{}:null,
  ()=>'that is how long an aircraft floats over an arc, its engines only cancelling the air’s drag, so it falls freely for twice its upward speed over g, rising for half and falling for half, with g 9.8 metres a second each second: find its upward speed when free fall began, in metres a second',
  (p,x)=>qm(Q(49,10),x),
  (p,x)=>V3_r13phys3(qm(Q(49,10),x),[[qm(G_r13phys3,x),'the whole floating time is taken as the rise'],[qd(x,G_r13phys3),'the time is divided by g, not multiplied'],[qm(Q(49,20),x),'the half is halved again']],V_r13phys3));
/* rolling-time: a tick of a rolling-ball clock to its groove's length, L = ½ × (5/7 g s) × t² = 7/2 s t² */
T('13·phys3.groove','13·phys3','seconds','metres','the rolling-time technique',
  (q,c)=>{ const s=pk([[Q(1,100),'1 cm for every metre'],[Q(1,50),'2 cm for every metre'],[Q(1,20),'5 cm for every metre']].filter(([s])=>F_r13phys3(q.v)<=30&&OK_r13phys3(qm(qm(Q(7,2),s),qm(q.v,q.v)),M_r13phys3))); return s?{s:s[0],t:s[1]}:null; },
  p=>'that is one tick of a clock whose solid steel ball rolls from rest along a groove that drops '+p.t+'; rolling without slipping it gains speed at five sevenths of g times that drop share, 7 times the share in metres a second each second, and covers half that times the time squared: find the groove’s length, in metres',
  (p,x)=>qm(qm(Q(7,2),p.s),qm(x,x)),
  (p,x)=>V3_r13phys3(qm(qm(Q(7,2),p.s),qm(x,x)),[[qm(qm(Q(49,10),p.s),qm(x,x)),'the ball is taken to slide, gaining speed at the whole of g times the share'],[qm(qm(Q(7),p.s),qm(x,x)),'the half is left off'],[qm(qm(Q(7,2),p.s),x),'the time is not squared']],M_r13phys3));
/* second-difference: the time between three equally spaced instants to last − 2 middle + first, g τ² */
T('13·phys3.second','13·phys3','seconds','metres','the second-difference technique',
  (q,c)=>F_r13phys3(q.v)<=10&&OK_r13phys3(qm(G_r13phys3,qm(q.v,q.v)),M_r13phys3)?{}:null,
  ()=>'that is the time τ between three equally spaced instants at which the place of a mirror falling freely in a box with its air pumped out is read; whatever its starting place and speed, last less twice middle plus first is g τ², with g 9.8 metres a second each second: find that second difference, in metres',
  (p,x)=>qm(G_r13phys3,qm(x,x)),
  (p,x)=>V3_r13phys3(qm(G_r13phys3,qm(x,x)),[[qm(Q(49,10),qm(x,x)),'a half is put in, as for a fall from rest'],[qm(G_r13phys3,x),'τ is not squared'],[qm(Q(98,5),qm(x,x)),'the middle is counted on both sides, doubling it']],M_r13phys3));
/* no-length-spring: the weight on the arm to the spring's figure that balances it at every angle, K = m g */
T('13·phys3.spring','13·phys3','kilograms','newtons','the no-length-spring technique',
  q=>F_r13phys3(q.v)<=50&&OK_r13phys3(qm(G_r13phys3,q.v),N_r13phys3)?{}:null,
  ()=>'that is the weight on the end of an arm hinged at one end and held up by a no-length spring from a point straight above the hinge; the spring’s and the weight’s turning effects are in the same proportion at every angle when the spring’s figure K equals m g, with g 9.8 metres a second each second: find that K, in newtons',
  (p,x)=>qm(G_r13phys3,x),
  (p,x)=>V3_r13phys3(qm(G_r13phys3,x),[[qm(Q(49,10),x),'half the weight is taken'],[qd(G_r13phys3,x),'g is divided by the mass'],[qm(Q(10),x),'g is taken as 10']],N_r13phys3));
//@src
S('13·phys3.s_tick','13·phys3','seconds','a rolling-ball clock',()=>{ const n=pk([4,6,8,10,12]), w=pk(WHO); return {v:Q(n),story:w+' times one run of a rolling-ball clock at '+AT()+': '+n+' seconds.'}; });
S('13·phys3.s_float','13·phys3','seconds','floating over an arc',()=>{ const n=pk([10,15,20,22,25]), w=pk(WHO); return {v:Q(n),story:w+' floats in an aircraft flying an arc above '+AT()+' for '+n+' seconds.'}; });
