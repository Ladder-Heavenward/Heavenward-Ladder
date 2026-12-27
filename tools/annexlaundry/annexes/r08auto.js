/* 8·auto Why Do Engines Knock, and What Does Octane Mean? (road vehicles, rung 8). Techniques: exact-ratio, air-share, knock, octane,
   squeeze-lighting, cetane, gas-fuel. Numbers only from the page: exact ratios octane 15.1, petrol 14.7, diesel 14.5, ethanol 9.0;
   octane 95 = 95 parts resistant + 5 prone; North American pumps show the mean of a mild and a harsh test; squeeze ratio
   (swept + left-over) ÷ left-over, 500 swept with 50 or 25 left (other cylinder sizes are made-up cases, said as such).
   No link: knock is a list of what brings the end charge nearer, not an amount; cetane is matched by the same share sum as the octane
   link and adds no new move; the gas-fuel heat number divides by the square root of a non-square, which waits for its floor. */
//@nl
const W3_r08auto=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* air-share: a charge's air-fuel ratio over its fuel's exact ratio; ethanol's exact ratio 9 keeps it exact */
nl('8·auto.share',{cite:'the air-share technique',mk:()=>({}),
  say:(p,x,nm)=>'a charge of ethanol, whose exact ratio is 9 grams of air for each gram of fuel, has an air-fuel ratio of '+nm+'; give its air share',
  f:x=>x.p>0&&x.q<=4&&qlt(Q(4),x)&&qlt(x,Q(18))&&!qe(x,Q(9))&&!qe(x,Q(3))?qd(x,Q(9)):null,
  w:x=>W3_r08auto(qd(x,Q(9)),[['the ratio is turned upside down, exact over the charge’s',qd(Q(9),x)],['the air-fuel ratio is taken as the air share itself',x],['the ratio is multiplied by the exact ratio, not divided',qm(x,Q(9))]]),
  ln:(x,p,r)=>'air share = air-fuel ratio ÷ exact ratio = '+qs(x)+' ÷ 9 = '+r});
/* octane: the share of the resistant reference in the blend that knocks like the fuel, out of 100 */
nl('8·auto.octane',{cite:'the octane technique',mk:()=>({t:pick([20,25,40,50,200])}),
  say:(p,x,nm)=>'a blend that knocks just like a fuel in the test engine holds '+nm+' parts by volume of the resistant reference in every '+p.t+' parts, the rest the prone one; give the fuel’s octane number',
  f:(x,p)=>{ const n=wh(x); return n&&n>0&&n<p.t&&2*n!==p.t?qd(qm(x,Q(100)),Q(p.t)):null; },
  w:(x,p)=>{ const r=qd(qm(x,Q(100)),Q(p.t)); return W3_r08auto(r,[['the prone reference’s share is quoted',qsub(Q(100),r)],['the parts are quoted without turning them into parts in 100',x],['resistant parts are set over prone parts, not over the whole blend',qd(qm(x,Q(100)),qsub(Q(p.t),x))],['the share is left as a fraction of the blend',qd(x,Q(p.t))]]); },
  ln:(x,p,r)=>'octane number = '+qs(x)+' ÷ '+p.t+' × 100 = '+r});
/* octane: North American pumps show the mean of the mild and the harsh test */
nl('8·auto.pump',{cite:'the octane technique',mk:()=>({m:pick([91,95,98,100])}),
  say:(p,x,nm)=>'a fuel scores '+p.m+' in the mild octane test and '+nm+' less in the harsher one; give the number a North American pump shows, the mean of the two',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=20?qsub(Q(p.m),qd(x,Q(2))):null; },
  w:(x,p)=>W3_r08auto(qsub(Q(p.m),qd(x,Q(2))),[['the mild test’s number is shown, as on Europe’s pumps',Q(p.m)],['the harsher test’s number is shown alone',qsub(Q(p.m),x)],['the harsher test is taken to score higher',qa(Q(p.m),qd(x,Q(2)))],['the gap is given, not the mean',x]]),
  ln:(x,p,r)=>'mean = ('+p.m+' + '+qs(qsub(Q(p.m),x))+') ÷ 2 = '+r});
/* squeeze-lighting: the squeeze ratio is the swept volume plus the left-over volume, over the left-over volume */
nl('8·auto.squeeze',{cite:'the squeeze-lighting technique',mk:()=>({s:pick([500,500,400,600])}),
  say:(p,x,nm)=>'a cylinder sweeps '+p.s+' cubic centimetres and leaves '+nm+' cubic centimetres above the piston at the top; give its squeeze ratio',
  f:(x,p)=>x.p>0&&qlt(x,Q(p.s))?qd(qa(Q(p.s),x),x):null,
  w:(x,p)=>W3_r08auto(qd(qa(Q(p.s),x),x),[['the swept volume alone is set over the left-over volume',qd(Q(p.s),x)],['the whole is set over the swept volume, not the left-over',qd(qa(Q(p.s),x),Q(p.s))],['the left-over volume is counted twice on top',qd(qa(Q(p.s),qm(x,Q(2))),x)]]),
  ln:(x,p,r)=>'squeeze ratio = ('+p.s+' + '+qs(x)+') ÷ '+qs(x)+' = '+r});
sd('8·auto.counts','8·auto','air-fuel ratios, test parts, octane numbers and left-over volumes',()=>pick([pick([6,8,12,15,16,18]),pick([5,10,15,19,24,38,190]),pick([4,6,8,10,12]),pick([20,25,40,50,100])]));
//@st
/* exact-ratio: grams of a fuel burned to grams of air at the exact ratio; the fuel rides as q.sub */
T('8·auto.air','8·auto','grams','grams','the exact-ratio technique',
  (q,c)=>{ const F=[['petrol',Q(147,10)],['diesel',Q(29,2)],['ethanol',Q(9)],['pure octane',Q(151,10)]];
    const m=q.sub?F.find(a=>a[0]===q.sub):pk(F.filter(a=>nice(qm(q.v,a[1]))&&qf(qm(q.v,a[1]))<=60000)); if(!m) return null; const v=qm(q.v,m[1]);
    return nice(v)&&qf(v)<=60000?{sub:m[0],k:m[1],o:m[0]==='ethanol'?Q(147,10):Q(9),on:m[0]==='ethanol'?'petrol’s':'ethanol’s',dealt:!q.sub}:null; },
  p=>(p.dealt?'the grams are of '+p.sub+' burned in an engine; ':'')+'balanced burning gives '+p.sub+' an exact ratio of '+(p.k.p/p.k.q)+' grams of air for each gram of fuel: find the grams of air that burn it exactly',
  (p,x)=>qm(x,p.k),
  (p,x)=>[[qd(x,p.k),'the ratio is read as fuel over air and divided'],[qm(x,p.o),p.on+' ratio is used'],[qa(x,p.k),'the ratio is added to the fuel']]);
//@src
S('8·auto.s_fuel','8·auto','grams','fuel for a small engine',()=>{ const n=pk([20,50,100,200,300,500]), s=pk(['petrol','petrol','ethanol','diesel']), w=pk(WHO); return {v:Q(n),sub:s,story:w+' weighs the '+s+' a small engine burns in a test run at '+AT()+': '+n+' grams.'}; });
