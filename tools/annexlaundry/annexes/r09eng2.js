/* 9·eng2 What Can One Rule-of-Thumb Formula Predict? (engineering, rung 9). Techniques: fitted-line, network-worth, in-between,
   carry-over, parting. Numbers only from the page: the cricket line T = 10 + (N − 40) ÷ 7 fitted on 40 to 180 chirps a minute;
   pairs n(n − 1) ÷ 2, groups 2ⁿ − n − 1, break-even n ≥ 101 for a pair worth 2 and a radio 100; the in-between share
   a ÷ (a + s) × b ÷ (a + b + s) (10,000, 20,000, 30,000); carry-over speed k√((ρL − ρV) ÷ ρV) with k = 0.1 m a second, 500 and 50 kg a
   cubic metre, 0.6 m³ a second over 0.3 m a second; parting R = √N ÷ 4 × (p − 1) ÷ p × k ÷ (1 + k), a column grows as the square of the
   gain needed. Other towns, densities, preferences and hold numbers are made-up cases, chosen so the roots come out exact.
   Chirps, members and sharpness numbers are counts, so their links are number links; the separator and the towns have stations.
   No new units. All techniques linked. */
//@nl
const W_r09eng2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isFinite(v)?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const R_r09eng2=x=>{ const a=Math.round(Math.sqrt(x.p)), b=Math.round(Math.sqrt(x.q)); return a*a===x.p&&b*b===x.q?Q(a,b):null; };
/* fitted-line: chirps a minute to the temperature, on the line through (40, 10) and (180, 30), and only inside that range */
nl('9·eng2.cricket',{cite:'the fitted-line technique',mk:()=>({}),
  say:(p,x,nm)=>'a tree cricket’s line, fitted through 40 chirps a minute at 10 °C and 180 at 30 °C, is T = 10 + (N − 40) ÷ 7; a cricket of the same kind chirps '+nm+' times a minute: give the temperature in °C',
  f:x=>{ const n=wh(x); return n&&n>=40&&n<=180?qa(Q(10),Q(n-40,7)):null; },
  w:x=>{ const n=wh(x); return W_r09eng2(qa(Q(10),Q(n-40,7)),[['the 10 °C the line starts from is left off',Q(n-40,7)],['the 40 chirps are not taken off first',qa(Q(10),Q(n,7))],['the step is turned over, 7 degrees a chirp',10+7*(n-40)],['the chirps are divided by 7 and nothing else',Q(n,7)]]); },
  ln:(x,p,r)=>'10 + ('+qs(x)+' − 40) ÷ 7 = '+r});
/* network-worth: the pairs among n members, n(n − 1) ÷ 2 */
nl('9·eng2.pairs',{cite:'the network-worth technique',mk:()=>({}),
  say:(p,x,nm)=>'a club has '+nm+' members with a radio each, and any two can talk; give the pairs who can talk',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=45?Q(n*(n-1)/2):null; },
  w:x=>{ const n=wh(x); return W_r09eng2(Q(n*(n-1)/2),[['each pair is counted twice, once from each end',n*(n-1)],['a member is taken to pair with itself too',n*(n+1)/2],['twice the members is taken as twice the pairs, one pair a member',n],['half the square is taken without the one off',Q(n*n,2)]]); },
  ln:(x,p,r)=>qs(x)+' × ('+qs(x)+' − 1) ÷ 2 = '+r});
/* network-worth: the groups of two or more among n members, 2ⁿ − n − 1 */
nl('9·eng2.groups',{cite:'the network-worth technique',mk:()=>({}),
  say:(p,x,nm)=>'a club has '+nm+' members, and every part of them with two or more members is a group that might talk together; give the number of such groups',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=9?Q(Math.pow(2,n)-n-1):null; },
  w:x=>{ const n=wh(x), r=Math.pow(2,n)-n-1; return W_r09eng2(Q(r),[['the empty part and the parts of one member are kept',Math.pow(2,n)],['the empty part is taken off but the parts of one member kept',Math.pow(2,n)-1],['only the pairs are counted',n*(n-1)/2],['the parts of one member are taken off but the empty part kept',Math.pow(2,n)-n],['the groups are taken to double from one member',Math.pow(2,n-1)]]); },
  ln:(x,p,r)=>'2^'+qs(x)+' − '+qs(x)+' − 1 = '+r});
/* network-worth: the break-even size, v × n(n − 1) ÷ 2 ≥ c × n, so n ≥ 2c ÷ v + 1 */
nl('9·eng2.even',{cite:'the network-worth technique',mk:()=>({v:pick([1,2,4,5,10])}),
  say:(p,x,nm)=>'each pair of members who can talk is worth '+p.v+' to a club, and each radio costs '+nm+'; counting pairs, give the smallest number of members at which the pairs’ worth reaches the radios’ cost',
  f:(x,p)=>{ if(!qpos(x)) return null; const n=qa(qd(qm(x,Q(2)),Q(p.v)),Q(1)); return n.q===1&&n.p>=3&&n.p<=999?n:null; },
  w:(x,p)=>W_r09eng2(qa(qd(qm(x,Q(2)),Q(p.v)),Q(1)),[['the one is not added after dividing by the members',qd(qm(x,Q(2)),Q(p.v))],['the pairs are taken as n(n − 1), not halved',qa(qd(x,Q(p.v)),Q(1))],['the cost of a radio is set against the worth of one pair',qd(x,Q(p.v))],['the worth is taken to grow in step with the members, so the cost over the worth is doubled',qd(qm(x,Q(4)),Q(p.v))]]),
  ln:(x,p,r)=>p.v+' × n(n − 1) ÷ 2 ≥ '+qs(x)+' × n ⇔ n ≥ 2 × '+qs(x)+' ÷ '+p.v+' + 1 = '+r});
/* carry-over: the density gap over the gas density to the carry-over speed, 0.1 × its square root, in metres a second */
nl('9·eng2.speed',{cite:'the carry-over technique',mk:()=>({}),
  say:(p,x,nm)=>'in a separator with a mesh pad, the fitted constant is 0.1 metres a second, and the gap between the liquid’s and the gas’s densities over the gas’s density is '+nm+'; give the carry-over speed in metres a second',
  f:x=>{ if(!qpos(x)) return null; const r=R_r09eng2(x); return r&&r.p<=60&&r.q<=3?qm(r,Q(1,10)):null; },
  w:x=>{ const r=R_r09eng2(x); return W_r09eng2(qm(r,Q(1,10)),[['the square root is forgotten',qm(x,Q(1,10))],['the fitted constant is left out',r],['the root is divided by the constant, not multiplied',qm(r,Q(10))],['the root is halved, not taken',qm(x,Q(1,20))]]); },
  ln:(x,p,r)=>'0.1 × √'+qs(x)+' = '+r});
/* parting: R = √N ÷ 4 × (p − 1) ÷ p × k ÷ (1 + k), carried on the hold number k (a whole count here) */
nl('9·eng2.part',{cite:'the parting technique',mk:()=>{ const P=pick([[Q(3,2),'1.5'],[Q(2),'2'],[Q(5,4),'1.25'],[Q(6,5),'1.2'],[Q(11,10),'1.1']]); return {p:P[0],t:P[1],N:pick([100,400,1600,2500,10000])}; },
  say:(p,x,nm)=>'a column has sharpness number '+p.N.toLocaleString('en-US')+', the preference between two substances is '+p.t+' and the hold number is '+nm+'; give how well the two peaks are parted, R',
  f:(x,p)=>{ const k=wh(x); if(!k||k<1||k>11) return null; const v=qm(qm(Q(Math.sqrt(p.N),4),qd(qa(p.p,Q(-1)),p.p)),Q(k,k+1)); return v.q<=12&&v.p<=999?v:null; },
  w:(x,p)=>{ const k=wh(x), r=Q(Math.sqrt(p.N)), A=qd(qa(p.p,Q(-1)),p.p), B=Q(k,k+1), v=qm(qm(qd(r,Q(4)),A),B); return W_r09eng2(v,[['the quarter is left off',qm(qm(r,A),B)],['the hold factor is left out',qm(qd(r,Q(4)),A)],['the preference less one is not put over the preference',qm(qm(qd(r,Q(4)),qa(p.p,Q(-1))),B)],['the hold number is used as it stands, not over one more than it',qm(qm(qd(r,Q(4)),A),x)],['the hold number is put over one less than it',k>1?qm(qm(qd(r,Q(4)),A),Q(k,k-1)):null]]); },
  ln:(x,p,r)=>'√'+p.N+' ÷ 4 × ('+p.t+' − 1) ÷ '+p.t+' × '+qs(x)+' ÷ ('+qs(x)+' + 1) = '+r});
/* parting: a parting gain g needs a column g² times as long, since sharpness enters by its root */
nl('9·eng2.longer',{cite:'the parting technique',mk:()=>({}),
  say:(p,x,nm)=>'a column must part two peaks '+nm+' times as well as it does now, by sharpness alone; give how many times as long the column must be',
  f:x=>qpos(x)&&qlt(Q(1),x)&&x.q<=3&&qlt(x,Q(30))?qm(x,x):null,
  w:x=>W_r09eng2(qm(x,x),[['twice the column is taken as twice the parting',x],['the gain is doubled, not squared',qm(x,Q(2))],['the gain is cubed',qpow(x,3)]]),
  ln:(x,p,r)=>qs(x)+'² = '+r});
sd('9·eng2.counts','9·eng2','chirps, members, density ratios, hold numbers and gains',()=>pick([pick([47,54,61,75,96,110,124,152,180]),pick([2,3,4,5,6,8,10,12,20]),pick([4,9,16,25,36,Q(9,4)]),pick([1,2,3,4,5,9]),pick([Q(3,2),Q(2),Q(4,3),Q(5,2),Q(3)])]));
//@st
const F_r09eng2=a=>a.p/a.q;
const V_r09eng2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q>12||F_r09eng2(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* in-between: a town's travelling workers to those who go to another town, a ÷ (a + s) × b ÷ (a + b + s), counts in thousands */
T('9·eng2.between','9·eng2','people','people','the in-between technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<12) return null; const k=pk([[10,20,30],[10,30,10],[10,20,10],[20,10,20],[30,30,30],[20,20,40],[10,10,10]].filter(k=>qm(q.v,qm(Q(k[0],k[0]+k[2]),Q(k[1],k[0]+k[1]+k[2]))).q===1)); return k?{a:k[0],b:k[1],s:k[2]}:null; },
  p=>'those are the workers of a town of '+p.a+',000 people who work in other towns; a far town has '+p.b+',000 people, and '+p.s+',000 people live nearer the home town than the far town does; the in-between rule sends the share a ÷ (a + s) × b ÷ (a + b + s) of them there: find how many go, in people',
  (p,x)=>qm(x,qm(Q(p.a,p.a+p.s),Q(p.b,p.a+p.b+p.s))),
  (p,x)=>V_r09eng2(qm(x,qm(Q(p.a,p.a+p.s),Q(p.b,p.a+p.b+p.s))),[[qm(x,Q(p.b,p.a+p.b)),'the people in between are left out'],[qm(x,Q(p.a,p.a+p.s)),'only the first factor is used'],[qm(x,Q(p.b,p.a+p.b+p.s)),'only the second factor is used'],[qm(x,Q(p.b,p.b+p.s)),'the far town is put in the first factor in place of home']]));
/* carry-over: a gas flow to the area across the tank, flow over the carry-over speed k√((ρL − ρV) ÷ ρV) */
T('9·eng2.area','9·eng2','cubic metres a second','square metres','the carry-over technique',
  q=>{ if(!(q.v.p>0)) return null; const c=pk([[500,50,Q(3,10)],[850,50,Q(2,5)],[250,50,Q(1,5)],[520,20,Q(1,2)],[370,10,Q(3,5)]].filter(c=>nice(qd(q.v,c[2]))&&F_r09eng2(q.v)<=200)); return c?{L:c[0],V:c[1],v:c[2]}:null; },
  p=>'that is the gas flow rising through an upright separator with a mesh pad, whose fitted constant is 0.1 metres a second; the liquid weighs '+p.L+' and the gas '+p.V+' kilograms a cubic metre, the carry-over speed is the constant times the square root of the density gap over the gas density, and the area across is the flow over that speed: find the area in square metres',
  (p,x)=>qd(x,p.v),
  (p,x)=>V_r09eng2(qd(x,p.v),[[qm(x,p.v),'the flow is multiplied by the speed, not divided'],[qd(x,Q((p.L-p.V)/p.V,10)),'the square root is forgotten'],[qd(x,Q(1,10)),'the constant is taken as the speed and the densities left out'],[qd(x,Q(Math.round(Math.sqrt(p.L/p.V)*100)===Math.sqrt(p.L/p.V)*100?Math.sqrt(p.L/p.V)*100:1,1000)),'the liquid density is put over the gas density without the gap']]));
//@src
S('9·eng2.s_gas','9·eng2','cubic metres a second','a gas well’s flow',()=>{ const n=pk([[Q(3,5),'0.6'],[Q(6,5),'1.2'],[Q(3,10),'0.3'],[Q(2),'2'],[Q(1),'1'],[Q(9,10),'0.9']]), w=pk(WHO); return {v:n[0],story:w+' reads the gas flow from a well at '+AT()+': '+n[1]+' cubic metres a second.'}; });
S('9·eng2.s_workers','9·eng2','people','a town’s travelling workers',()=>{ const n=pk([600,1000,1200,2400,3000,6000]), w=pk(WHO); return {v:Q(n),story:w+' counts the workers of a town who work in other towns, at '+AT()+': '+n.toLocaleString('en-US')+' people.'}; });
