/* 36·chem3 Where Does Light’s Energy Go After a Molecule Takes It In? (chemistry, rung 36). Techniques: straight-up, photon-counter,
   visitor, hand-over, cold-light.
   Numbers only from the page: the shares e^(−S)S^v/v! with S = d²/2 (Evita’s S = 1 giving 1, 1, 1/2, 1/6 times e^(−1)); the counter’s
   moles over its yield, the new yield as moles made over photons; I₀/I = 1 + k_qτ₀[Q], slope 0.03 a kPa; E = 1 − 60/100 and
   (r/R₀)⁶ = 1/E − 1; the cold-light total Φ N₀ (0.05 × 2.0 mmol = 0.10 mmol), the ten-degree factor 2 (30 degrees: 8 times),
   a mole of photons carrying 0.1196 J·m over the wavelength (235 kJ at 510 nm). Other yields, slopes, wavelengths and amounts are cases.
   No link: the iron counter’s own 1.21 and 11,100 do not give exact small answers, so the photon-counter links use a counter of stated
   yield; the hand-over share at a given distance, 1/(1 + (r/R₀)⁶), has a denominator past twelve except at r = R₀. */
//@nl
const W_r36chem3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const FA_r36chem3=n=>n<=1?1:n*FA_r36chem3(n-1);
/* straight-up: the share on rung v over the share on rung 0 is S^v/v! */
nl('36·chem3.rungs',{cite:'the straight-up technique',mk:()=>({v:pick([1,2,3])}),
  say:(p,x,nm)=>'two equal springs are offset so that S is '+nm+', and the share of jumps landing on upper rung v is e^(−S)S^v/v!: give the share on rung '+p.v+' as a multiple of the share on rung 0',
  f:(x,p)=>x&&x.p>0?qd(qpow(x,p.v),Q(FA_r36chem3(p.v))):null,
  w:(x,p)=>W_r36chem3(qd(qpow(x,p.v),Q(FA_r36chem3(p.v))),[['the v! is left out',qpow(x,p.v)],['S is divided by v! but not raised to the power v',qd(x,Q(FA_r36chem3(p.v)))],['the factorial of the rung above is used',qd(qpow(x,p.v),Q(FA_r36chem3(p.v+1)))],['the shares are taken to fall by S each rung instead of growing',qi(qpow(x,p.v))]]),
  ln:(x,p,r)=>qs(x)+(p.v>1?'^'+p.v:'')+' ÷ '+p.v+'! = '+r});
/* straight-up: S from the offset d in natural lengths, S = d²/2 */
nl('36·chem3.offset',{cite:'the straight-up technique',mk:()=>({}),
  say:(p,x,nm)=>'an upper curve’s bottom sits '+nm+' natural lengths further out than the lower curve’s, two equal springs; give S, the number the hump of shares peaks near',
  f:x=>x&&x.p>0?qd(qm(x,x),Q(2)):null,
  w:x=>W_r36chem3(qd(qm(x,x),Q(2)),[['the offset is halved but not squared',qd(x,Q(2))],['the square is not halved',qm(x,x)],['the overlap’s power d²/4 is taken, not its square’s',qd(qm(x,x),Q(4))]]),
  ln:(x,p,r)=>'S = d²/2 = '+qs(x)+'² ÷ 2 = '+r});
/* photon-counter: photons = product made ÷ the counter’s yield */
nl('36·chem3.count',{cite:'the photon-counter technique',mk:()=>({y:pick([Q(5,4),Q(3,2),Q(6,5),Q(1,2),Q(2)])}),
  say:(p,x,nm)=>'a photon counter whose known yield is '+qs(p.y)+' takes every photon of a lamp and makes '+nm+' micromoles of product: give the micromoles of photons it took',
  f:(x,p)=>x&&x.p>0?qd(x,p.y):null,
  w:(x,p)=>W_r36chem3(qd(x,p.y),[['the product is multiplied by the yield',qm(x,p.y)],['each photon is taken to make one product',x],['the yield is turned over and used as given',qd(x,qi(p.y))],['two products are taken to come from every photon',qd(x,Q(2))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(p.y)+' = '+r});
/* photon-counter: a reaction lit the same way has yield = moles made ÷ photons */
nl('36·chem3.yield',{cite:'the photon-counter technique',mk:()=>({P:pick([2,3,4,5,6,8,10,12])}),
  say:(p,x,nm)=>'a lamp counted with a photon counter delivers '+p.P+' micromoles of photons, and a reaction lit the same way for the same time makes '+nm+' micromoles of product: give its yield',
  f:(x,p)=>x&&x.p>0?qd(x,Q(p.P)):null,
  w:(x,p)=>W_r36chem3(qd(x,Q(p.P)),[['the photons are put over the product',qd(Q(p.P),x)],['the product made is given as the yield',x],['the product is multiplied by the photons',qm(x,Q(p.P))],['the photons are taken off the product',qsub(x,Q(p.P))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.P+' = '+r});
/* visitor: I₀/I = 1 + (slope)[Q] */
nl('36·chem3.visitor',{cite:'the visitor technique',mk:()=>({k:pick([Q(1,10),Q(1,20),Q(3,100),Q(1,5),Q(1,4)])}),
  say:(p,x,nm)=>'a glowing dye’s line of unvisited over visited glow against oxygen has slope '+qs(p.k)+' a kPa, and the oxygen is at '+nm+' kPa: give the ratio I₀/I',
  f:(x,p)=>x&&x.p>0?qa(Q(1),qm(p.k,x)):null,
  w:(x,p)=>W_r36chem3(qa(Q(1),qm(p.k,x)),[['the line is taken to start at 0, not at 1',qm(p.k,x)],['the ratio is turned over, I/I₀ given',qi(qa(Q(1),qm(p.k,x)))],['the pressure is divided by the slope',qa(Q(1),qd(x,p.k))]]),
  ln:(x,p,r)=>'1 + '+qs(p.k)+' × '+qs(x)+' = '+r});
/* visitor, read back: [Q] = (I₀/I − 1) ÷ slope */
nl('36·chem3.oxygen',{cite:'the visitor technique',mk:()=>({k:pick([Q(1,10),Q(1,20),Q(1,5),Q(1,4),Q(1,2)])}),
  say:(p,x,nm)=>'a glowing dye’s line of unvisited over visited glow against oxygen has slope '+qs(p.k)+' a kPa, and a reading of I₀/I is '+nm+': give the oxygen pressure in kPa',
  f:(x,p)=>x&&qlt(Q(1),x)?qd(qsub(x,Q(1)),p.k):null,
  w:(x,p)=>W_r36chem3(qd(qsub(x,Q(1)),p.k),[['the 1 the line starts at is not taken off',qd(x,p.k)],['the reading less 1 is multiplied by the slope',qm(qsub(x,Q(1)),p.k)],['1 is added instead of taken off',qd(qa(x,Q(1)),p.k)]]),
  ln:(x,p,r)=>'('+qs(x)+' − 1) ÷ '+qs(p.k)+' = '+r});
/* hand-over: the share handed over is one less the glow with the second dye over the glow alone */
nl('36·chem3.handshare',{cite:'the hand-over technique',mk:()=>({}),
  say:(p,x,nm)=>'a blue dye’s glow with a second dye near it is a share '+nm+' of its glow alone; give the share of its energy handed to the second dye',
  f:x=>x&&x.p>0&&qlt(x,Q(1))?qsub(Q(1),x):null,
  w:x=>W_r36chem3(qsub(Q(1),x),[['the glow share is taken as the share handed over',x],['the glow alone over the glow with is taken, less 1',qsub(qi(x),Q(1))],['the glow alone over the glow with is taken',qi(x)]]),
  ln:(x,p,r)=>'E = 1 − '+qs(x)+' = '+r});
/* hand-over, turned round: (r/R₀)⁶ = 1/E − 1 */
nl('36·chem3.sixth',{cite:'the hand-over technique',mk:()=>({}),
  say:(p,x,nm)=>'the share of energy handed from one dye to another is '+nm+'; give the sixth power of their distance over the hand-over distance R₀',
  f:x=>x&&x.p>0&&qlt(x,Q(1))?qsub(qi(x),Q(1)):null,
  w:x=>W_r36chem3(qsub(qi(x),Q(1)),[['one less the share is given',qsub(Q(1),x)],['the share is turned over, but 1 is not taken off',qi(x)],['the share itself is taken as the sixth power',x]]),
  ln:(x,p,r)=>'(r/R₀)⁶ = 1/'+qs(x)+' − 1 = '+r});
sd('36·chem3.cases','36·chem3','offsets, shares, readings and micromoles',()=>pick([pick([1,2,3,Q(1,2),Q(3,2)]),pick([Q(2,5),Q(3,5),Q(1,2),Q(3,4),Q(1,4),Q(1,5)]),pick([5,10,15,20,6,12,24]),pick([Q(3,2),2,Q(5,4),3])]));
//@st
const D_r36chem3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let m=v.p/v.q; if(!isFinite(m)) return false; while(m>=1000) m/=1000; while(m<1) m*=1000; return Math.abs(m*10-Math.round(m*10))<1e-7; };
const V_r36chem3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!D_r36chem3(v)||!nice(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
SING['millimoles of photons']='millimole of photons';
/* cold-light: millimoles of ester reacted to millimoles of photons, times the yield, however warm */
const GW_r36chem3=(x,Y)=>V_r36chem3(qm(x,Y),[[x,'every molecule reacted is taken to give a photon'],[qd(x,Y),'the amount is divided by the yield'],[qm(qm(x,Y),Q(8)),'warming eightfold is taken to give eight times the light in all'],[qd(qm(x,Y),Q(8)),'the cold glow is taken to give an eighth of the light in all']]);
T('36·chem3.glow','36·chem3','millimoles','millimoles of photons','the cold-light technique',
  q=>{ const Y=pk([Q(1,20),Q(1,10),Q(1,25),Q(1,50)].filter(Y=>{ const v=qm(q.v,Y); return nice(v)&&D_r36chem3(v)&&GW_r36chem3(q.v,Y).length===3; })); return Y?{Y}:null; },
  p=>'that much ester reacts in a light-making reaction whose yield, the product of the shares at each stage, is '+qs(p.Y)+' of a photon for each molecule; warm or cold, the light in all is the yield times the molecules reacted: find the photons in millimoles',
  (p,x)=>qm(x,p.Y),
  (p,x)=>GW_r36chem3(x,p.Y));
/* cold-light: millimoles of photons to joules, a mole of photons carrying 0.1196 J·m over the wavelength */
const LW_r36chem3=(x,E)=>V_r36chem3(qm(x,Q(E)),[[qm(x,Q(1000*E)),'millimoles are taken as moles'],[qd(qm(x,Q(E)),Q(1000)),'the answer is taken to be in kilojoules and divided by a thousand to make joules'],[qd(Q(E),x),'the energy of a mole is divided by the photons'],[qm(x,Q(235)),'the 235 kJ of 510 nm is used whatever the colour']]);
T('36·chem3.light','36·chem3','millimoles of photons','joules','the cold-light technique',
  (q,c)=>{ const o=pk([[598,200],[520,230],[460,260],[650,184]].filter(([l,E])=>{ const v=qm(q.v,Q(E)); return nice(v)&&D_r36chem3(v)&&qf(v)<=99999&&LW_r36chem3(q.v,E).length===3; })); return o?{l:o[0],E:o[1]}:null; },
  p=>'those photons are of light at '+p.l+' nm, and a mole of photons there carries 0.1196 J·m over the wavelength, '+p.E+' kJ: find the light’s energy in joules',
  (p,x)=>qm(x,Q(p.E)),
  (p,x)=>LW_r36chem3(x,p.E));
/* cold-light: hours a glow lasts, cold to warm, the rate doubling for each ten degrees */
const HW_r36chem3=(x,n)=>V_r36chem3(qd(x,Q(Math.pow(2,n))),[[qm(x,Q(Math.pow(2,n))),'the warm stick is taken to last longer'],[qd(x,Q(2*n)),'the doublings are added, not multiplied'],[x,'the same total light is taken to mean the same time'],[qd(x,Q(10*n)),'the rate is taken to grow by one for each degree']]);
T('36·chem3.warm','36·chem3','hours','hours','the cold-light technique',
  q=>{ const n=pk([1,2,3].filter(n=>{ const v=qd(q.v,Q(Math.pow(2,n))); return nice(v)&&D_r36chem3(v)&&HW_r36chem3(q.v,n).length===3; })); return n?{n}:null; },
  p=>'that is how long a glow stick’s light lasts in iced water at 5 °C; warmed by '+(10*p.n)+' degrees, its rate constant doubles for each ten degrees, so it starts '+Math.pow(2,p.n)+' times brighter and lasts one over that as long: find how long it lasts, in hours',
  (p,x)=>qd(x,Q(Math.pow(2,p.n))),
  (p,x)=>HW_r36chem3(x,p.n));
//@src
S('36·chem3.s_stick','36·chem3','millimoles','a glow stick’s ester',()=>{ const n=pk([1,2,4,5,10,20]), w=pk(WHO); return {v:Q(n),story:w+' snaps a glow stick at '+AT()+': it holds '+n+' millimole'+(n===1?'':'s')+' of oxalate ester.'}; });
S('36·chem3.s_cold','36·chem3','hours','a glow stick in iced water',()=>{ const n=pk([8,12,16,24]), w=pk(WHO); return {v:Q(n),story:w+'’s glow stick, kept in iced water at '+AT()+', glows for '+n+' hours.'}; });
