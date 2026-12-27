/* 17·space6 How Far Can a Spacecraft Talk? (spacecraft). Techniques: spreading, gain, link-budget, light-time, network.
   Numbers only from the page: light 3 × 10⁸ m/s (0.3 million km a second); Saturn 1.5 × 10¹² m (1,500 million km), Mars 55 to 400
   million km; each doubling of the distance costs 6 dB, a quarter of the power; gain grows as (D/λ)²; the code needs about twice the hiss
   (3 dB) and a margin of 3 dB is kept; what is left is ten times the log of the bit rate; dishes of 70 m and 34 m (35 m used here
   so the areas go as width squared exactly, a teaching case); the page's link has 56 dB of signal over hiss per hertz.
   Gain itself, e(πD/λ)², is irrational and left to the number link on widening a dish. The network's placing a third of the way round
   the world is a judgement: no link. */
//@nl
/* gain: a dish made k times wider at the same wavelength gains k² times as much */
nl('17·space6.wider',{cite:'the gain technique',mk:()=>({k:pick([2,3,Q(3,2)])}),
  say:(p,x,nm)=>'a dish has a gain of '+nm+' thousand; give its gain, in thousands, when it is made '+qs(Q(p.k))+' times as wide at the same wavelength and working share',
  f:(x,p)=>qpos(x)?qm(x,qm(Q(p.k),Q(p.k))):null,
  w:(x,p)=>[['the gain is taken to grow as the width',qm(x,Q(p.k))],['the gain is taken to grow as the width cubed',qm(x,qpow(Q(p.k),3))],['the wider dish is taken to spread the beam, so the gain falls',qd(x,qm(Q(p.k),Q(p.k)))]],
  ln:(x,p,r)=>'gain goes as (D/λ)²: '+qs(x)+' × '+qs(Q(p.k))+'² = '+r});
/* spreading: the decibels lost when the distance grows a whole power of 2 times, 6 dB each doubling */
nl('17·space6.double',{cite:'the spreading technique',mk:()=>({}),
  say:(p,x,nm)=>'a craft goes '+nm+' times as far from the Earth, and each doubling of the distance costs 6 dB; give the decibels lost to spreading',
  f:x=>{ const n=[2,4,8,16,32].indexOf(x.q===1?x.p:-1); return n<0?null:Q(6*(n+1)); },
  w:x=>{ const n=Math.round(Math.log2(x.p)); return [['each doubling is taken as 3 dB, as for a power that only doubles',Q(3*n)],['6 dB are counted for each time as far, not each doubling',Q(6*x.p)],['10 dB are counted for each doubling, as if the power fell tenfold',Q(10*n)]]; },
  ln:(x,p,r)=>'doublings in '+qs(x)+' = log₂ '+qs(x)+'; 6 dB each: 6 × log₂ '+qs(x)+' = '+r});
sd('17·space6.gains','17·space6','dish gains in thousands',()=>pick([4,9,17,25,68]));
sd('17·space6.times','17·space6','times as far',()=>pick([2,4,8,16]));
//@st
/* light-time: the distance in million kilometres to the seconds a signal takes, distance ÷ 0.3 million km a second */
T('17·space6.light','17·space6','million kilometres','seconds','the light-time technique',
  q=>{ const v=qm(q.v,Q(10,3)); return nice(v)&&qf(q.v)>=1&&qf(q.v)<=6000?{}:null; },
  ()=>'that is a craft’s distance from the Earth, and radio waves travel at the speed of light, 0.3 million kilometres a second: find how long a signal takes to reach it, in seconds',
  (p,x)=>qm(x,Q(10,3)),
  (p,x)=>[[qm(x,Q(3,10)),'the distance is multiplied by the speed of light'],[qm(x,Q(1,18)),'the time is given in minutes'],[qm(x,Q(20,3)),'the round trip is counted']]);
SING['million kilometres']='million kilometres';
/* light-time: the round trip of a returned code, less the radio's own delay, to the distance, time × c ÷ 2 (not walked back: the light station walks it) */
T('17·space6.range','17·space6','seconds','million kilometres','the light-time technique',
  (q,c)=>{ const v=qm(q.v,Q(3,20)); return nice(v)&&qf(q.v)>=60&&qf(q.v)<=40000?{}:null; },
  ()=>'that is the round trip of a code a station sends to a craft and the craft’s radio sends straight back, less the radio’s own known delay; light goes 0.3 million kilometres a second: find the craft’s distance in million kilometres',
  (p,x)=>qm(x,Q(3,20)),
  (p,x)=>[[qm(x,Q(3,10)),'the round trip is not halved'],[qd(x,Q(3,10)),'the time is divided by the speed of light'],[qm(x,Q(3,40)),'the time is halved twice']]);
/* spreading: the bit rate when the craft is k times as far, a k² share of the power (not walked back) */
T('17·space6.far','17·space6','kilobits a second','kilobits a second','the spreading technique',
  (q,c)=>{ const k=pk([2,3,4].filter(k=>nice(qd(q.v,Q(k*k)))&&qf(q.v)>=1)); return k?{k}:null; },
  p=>'that is the rate a craft’s link can carry, and the craft goes on to '+p.k+' times as far, with the same dishes and receiver; the power caught falls as one over the distance squared, and the rate with it: find the new rate in kilobits a second',
  (p,x)=>qd(x,Q(p.k*p.k)),
  (p,x)=>[[qd(x,Q(p.k)),'the rate is taken to fall as the distance'],[qm(x,Q(p.k*p.k)),'the rate is multiplied instead of divided'],[qd(x,Q(p.k*p.k*p.k)),'the power is taken to fall as the distance cubed']]);
/* network: joining dishes adds their working areas, which go as width squared for dishes of the same working share */
T('17·space6.join','17·space6','kilobits a second','kilobits a second','the network technique',
  q=>{ const c=pk([[1,Q(5,4),Q(3,2)],[2,Q(3,2),Q(2)],[4,Q(2),Q(3)]].filter(([n,r])=>nice(qm(q.v,r)))); return c?{n:c[0],r:c[1],wd:c[2]}:null; },
  p=>'that is the rate a 70 m dish alone can take from a craft; '+(p.n===1?'one dish 35 m across, with the same working share, is':p.n===2?'two dishes 35 m across, with the same working share, are':'four dishes 35 m across, with the same working share, are')+' joined to it, and joined dishes add their working areas: find the rate they take together, in kilobits a second',
  (p,x)=>qm(x,p.r),
  (p,x)=>[[qm(x,p.wd),'the widths are added, not the areas'],[qm(x,Q(p.n+1)),'each dish is taken to add as much as the 70 m one'],[qm(x,Q(p.n,4)),'only the dishes joined are counted']]);
/* link-budget: decibels of signal over hiss per hertz, less 3 dB for the code and a 3 dB margin, are ten times the log of the bit rate */
T('17·space6.rate','17·space6','decibels of signal over hiss','kilobits a second','the link-budget technique',
  (q,c)=>{ const n=[36,46,56,66].indexOf(isInt(q.v)?q.v.p:-1); return n<0?null:{n}; },
  ()=>'that is the power arriving over the receiver’s hiss in each hertz; the code needs 3 dB of it, twice the hiss, and 3 dB is kept as a margin, and what is left is ten times the log of the bit rate: find the rate in kilobits a second',
  (p,x)=>Q(Math.pow(10,p.n)),
  (p,x)=>[[Q(4*Math.pow(10,p.n)),'the code’s 3 dB and the margin are left out, about four times too many'],[Q(Math.pow(10,p.n),2),'the code’s twice the hiss is divided out again after its 3 dB was taken'],[Q(x.p-6,10),'the decibels over ten are taken as the rate, the log not undone']]);
SING['decibels of signal over hiss']='decibel of signal over hiss';
//@src
S('17·space6.s_far','17·space6','million kilometres','a craft’s distance',()=>{ const n=pk([60,90,150,240,300,1500]), w=pk(WHO); return {v:Q(n),story:w+'’s team at '+AT()+' tracks a probe '+n.toLocaleString('en-US')+' million kilometres from the Earth.'}; });
S('17·space6.s_link','17·space6','decibels of signal over hiss','a link budget',()=>{ const n=pk([36,46,56,66]), w=pk(WHO); return {v:Q(n),story:w+' adds up a link budget at '+AT()+': the power reaching the great dish stands '+n+' dB over the receiver’s hiss in each hertz.'}; });
//@rg
/* the rate a link carries against the craft's distance, one over the distance squared */
K({id:'17·space6.fade',step:'17·space6',title:'how the rate falls with distance',make(){
  const R0=pk([144,288,576]), k=pk([2,3,4]), f=d=>R0/(d*d), right=String(R0/(k*k));
  const o=four(right,[R0/k,R0/(2*k),R0/(k*k*k),R0*2/(k*k),R0-R0/(k*k)].filter(v=>Number.isInteger(v)).map(String)); if(!o) return null;
  return card(this,{ix:R0+','+k,fig:plot({x:[0,5],y:[0,R0],sx:1,sy:R0/4,xl:'distance, in units of the first distance',yl:'kilobits a second',parts:[{t:'fn',f,from:0.9,to:5,n:100},{t:'dots',pts:[[1,R0]]}]},'the bit rate a link carries falling as one over the distance squared'),
    ask:'The curve gives the rate a craft’s link carries, '+R0+' kilobits a second at the first distance. What rate does it carry at '+k+' times that distance, with the same dishes?',right,opts:o,
    why:'Spreading technique: the power caught falls as one over the distance squared, 6 dB each doubling, and the rate with it: '+R0+' ÷ '+k+'² = '+right+'. Dividing by '+k+' alone takes the fall as the distance, not its square.'}); }});
