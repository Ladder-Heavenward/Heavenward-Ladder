/* 17·strc How Many Cycles Before It Breaks? (structural, rung 17). Techniques: used-share, loop, steady-pull, yield-swing, toughness,
   retire-or-inspect. Numbers only from the page: welded rods last 2 million cycles at a swing of 100 MPa, life line slope −3; a used
   share of 0.100 a year gives 10 years; a half-swing of 250 MPa about zero, breaking at 600, yield 400 (straight line, curve, line to
   yield); solder joints 500 cycles at 2% and 8,000 at 0.5%, slope −2; the size rule 2.5 (K over yield stress)² (30 and 450 give 11 mm);
   a scatter factor of 4; inspection at half the growth count. Other swings, stresses, toughnesses and counts are cases.
   No link: the loop technique works on the order of turning points, not on an amount; the tip load σ√(πa), the length at which a
   crack runs and the growth count by the integral all carry π or roots, so they never come out exact. */
//@nl
const W3_r17strc=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const ok_r17strc=v=>v&&v.p>0&&v.q>=1&&v.p<=999&&v.q<=12?v:null;
/* used-share: the life at a swing off the life line, N = N₀ (S₀ / S)³, in millions of cycles */
nl('17·strc.life',{cite:'the used-share technique',mk:()=>pick([{n:2,s:100},{n:2,s:100},{n:1,s:80},{n:4,s:60}]),
  say:(p,x,nm)=>'welded rods last '+p.n+' million cycles at a stress swing of '+p.s+' MPa, and their lives at other swings lie on a straight line on log paper with slope −3; give the life in millions of cycles at a swing of '+nm+' MPa',
  f:(x,p)=>qpos(x)?ok_r17strc(qm(Q(p.n),qpow(qd(Q(p.s),x),3))):null,
  w:(x,p)=>W3_r17strc(qm(Q(p.n),qpow(qd(Q(p.s),x),3)),[['the slope is taken as −1, so the life goes as one over the swing',qm(Q(p.n),qd(Q(p.s),x))],['the swing ratio is turned over',qm(Q(p.n),qpow(qd(x,Q(p.s)),3))],['the swing ratio is squared, not cubed',qm(Q(p.n),qpow(qd(Q(p.s),x),2))],['the ratio is multiplied by 3, not cubed',qm(Q(3*p.n),qd(Q(p.s),x))]]),
  ln:(x,p,r)=>p.n+' × ('+p.s+' ÷ '+qs(x)+')³ = '+r});
/* used-share: a history that uses a share of the life each year cracks after about one over that share, in years */
nl('17·strc.years',{cite:'the used-share technique',mk:()=>({}),
  say:(p,x,nm)=>'the swings a part sees in a year, each count over the life at its swing and added up, use '+nm+' hundredths of its life; give the years until cracking is expected, at a used share of 1',
  f:x=>{ const n=wh(x); return n&&n<100?ok_r17strc(Q(100,n)):null; },
  w:x=>{ const n=wh(x); return W3_r17strc(Q(100,n),[['the hundredths are read as the years',x],['the share is taken off 100',100-n],['the hundredths are forgotten, so one over the count',Q(1,n)],['the part is taken to crack at half its life',Q(50,n)]]); },
  ln:(x,p,r)=>'1 ÷ ('+qs(x)+'/100) = '+r});
/* yield-swing: life in thousands of cycles from the line through 8 thousand at 5 tenths of a percent, slope −2 */
nl('17·strc.yield',{cite:'the yield-swing technique',mk:()=>({}),
  say:(p,x,nm)=>'solder joints that yield both ways every cycle last 8 thousand cycles at a yield swing of 5 tenths of a percent, and their life against the yield swing is a straight line on log paper with slope −2; give the life in thousands of cycles at a yield swing of '+nm+' tenths of a percent',
  f:x=>{ const n=wh(x); return n&&n<=20?ok_r17strc(Q(200,n*n)):null; },
  w:x=>{ const n=wh(x); return W3_r17strc(Q(200,n*n),[['the swing ratio is the wrong way up',Q(8*n*n,25)],['the slope is taken as −1',Q(40,n)],['the swing ratio is cubed',Q(1000,n*n*n)],['the life of the first test is kept, as if the line were flat',Q(8)]]); },
  ln:(x,p,r)=>'8 × (5 ÷ '+qs(x)+')² = '+r});
/* yield-swing: the slope of the life line from the factor by which the life grows when the swing is halved */
nl('17·strc.slope',{cite:'the yield-swing technique',mk:()=>({}),
  say:(p,x,nm)=>'halving the yield swing multiplies a part’s life by '+nm+'; the slope of its life line on log paper is the log of the life ratio over the log of the swing ratio: give the size of that slope',
  f:x=>{ let n=wh(x); if(!n||n<4) return null; let k=0; while(n%2===0){ n/=2; k++; } return n===1&&k<=6?Q(k):null; },
  w:x=>{ const n=wh(x); let k=0, m=n; while(m%2===0){ m/=2; k++; } return W3_r17strc(Q(k),[['the life ratio is halved, not logged',Q(n,2)],['the life ratio itself is taken as the slope',x],['the logs are turned over',Q(1,k)],['one too many halvings are counted',k+1]]); },
  ln:(x,p,r)=>'ln '+qs(x)+' ÷ ln 2 = '+r});
sd('17·strc.counts','17·strc','swings, shares and life ratios',()=>pick([pick([20,40,50,100,200]),pick([4,5,8,10,20,25]),pick([1,2,3,4,5,10]),pick([4,8,16,32])]));
//@st
const OK_r17strc=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
  const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.p/v.q<=99999; };
const V_r17strc=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17strc(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r17strc=(a,b)=>qa(a,qn(b)), qlt_r17strc=(a,b)=>a.p*b.q<b.p*a.q;
/* steady-pull: the steady pull in megapascals to the half-swing allowed, by one of three rules between zero pull and failure */
T('17·strc.pull','17·strc','megapascals','megapascals','the steady-pull technique',
  (q,c)=>{ const R=[[250,600,'line'],[250,600,'curve'],[250,400,'yield'],[300,900,'line'],[200,500,'line'],[240,480,'curve'],[300,600,'yield'],[300,600,'curve']];
    const C=pk(R.filter(([a,u,k])=>{ if(!qlt_r17strc(q.v,Q(u))) return false; const s=qd(q.v,Q(u)), v=qm(Q(a),sub_r17strc(Q(1),k==='curve'?qm(s,s):s)); return OK_r17strc(v,'megapascals'); })); return C?{a:C[0],u:C[1],k:C[2]}:null; },
  p=>'that is the steady pull in a steel part that is also swung about it; swung evenly about zero the steel lasts indefinitely at a half-swing of '+p.a+' megapascals, and it '+(p.k==='yield'?'yields at '+p.u+' megapascals; by the cautious rule the allowed half-swing falls along a straight line from '+p.a+' at zero pull to nothing at the yield stress':'breaks at once at '+p.u+' megapascals; by the '+(p.k==='line'?'usual rule the allowed half-swing falls along a straight line':'bolder rule the allowed half-swing falls along a curve, one less the square of the pull over the breaking stress,')+' from '+p.a+' at zero pull to nothing at the breaking stress')+': find the allowed half-swing in megapascals',
  (p,x)=>{ const s=qd(x,Q(p.u)); return qm(Q(p.a),sub_r17strc(Q(1),p.k==='curve'?qm(s,s):s)); },
  (p,x)=>{ const s=qd(x,Q(p.u)), r=qm(Q(p.a),sub_r17strc(Q(1),p.k==='curve'?qm(s,s):s)); return V_r17strc(r,'megapascals',[[Q(p.a),'the steady pull is taken not to matter, only the swing'],[qm(Q(p.a),s),'the share of strength the pull uses is kept, not the share left'],[sub_r17strc(Q(p.a),x),'the pull is taken straight off the half-swing'],[qm(Q(p.a),sub_r17strc(Q(1),p.k==='curve'?s:qm(s,s))),p.k==='curve'?'the straight line is used, not the curve':'the curve is used, not the straight line']]); },{par:1});
/* toughness: the yield stress in megapascals to the least block size in millimetres, 2.5 (K / yield stress)² metres */
T('17·strc.block','17·strc','megapascals','millimetres','the toughness technique',
  (q,c)=>{ const K=pk([10,15,20,25,30,40,50,60].filter(K=>{ const v=qm(Q(2500*K*K),qd(Q(1),qm(q.v,q.v))); return qf(q.v)>=50&&qf(q.v)<=2000&&OK_r17strc(v,'millimetres')&&qf(v)>=1&&qf(v)<=1000; })); return K?{K}:null; },
  p=>'that is the yield stress of a metal whose toughness is '+p.K+' megapascals times root metres; a test of it on a cracked block holds only if the block’s thickness and its crack are each at least 2.5 times the square of the toughness over the yield stress, in metres: find that least size in millimetres',
  (p,x)=>qm(Q(2500*p.K*p.K),qd(Q(1),qm(x,x))),
  (p,x)=>{ const r=qm(Q(2500*p.K*p.K),qd(Q(1),qm(x,x))); return V_r17strc(r,'millimetres',[[qm(Q(2500*p.K),qd(Q(1),x)),'the ratio is not squared'],[qm(Q(1000*p.K*p.K),qd(Q(1),qm(x,x))),'the 2.5 is left out'],[qm(Q(5000*p.K*p.K),qd(Q(1),qm(x,x))),'2.5 is doubled, as if both thickness and crack were added'],[qm(Q(250*p.K*p.K),qd(Q(1),qm(x,x))),'the metres are turned into millimetres by a hundred, not a thousand']]); });
/* retire-or-inspect: a fitting's usual tested life in flights to its retirement count, over a scatter factor */
T('17·strc.retire','17·strc','flights','flights','the retire-or-inspect technique',
  q=>{ const s=pk([3,4,4,5].filter(s=>q.v.q===1&&qf(q.v)<=99999&&OK_r17strc(qd(q.v,Q(s)),'flights')&&qd(q.v,Q(s)).q===1)); return s?{s}:null; },
  p=>'that is the usual life, in flights, of a wing fitting tested to cracking; to allow for the weakest fittings and the worst use it is retired at that life divided by a scatter factor of '+p.s+': find its retirement count in flights',
  (p,x)=>qd(x,Q(p.s)),
  (p,x)=>V_r17strc(qd(x,Q(p.s)),'flights',[[qm(x,Q(p.s)),'the life is multiplied by the scatter factor'],[sub_r17strc(x,Q(p.s)),'the scatter factor is taken off, not divided'],[qd(x,Q(2*p.s)),'the scatter factor is counted twice'],[qd(x,Q(2)),'the life is only halved']]));
/* retire-or-inspect: the flights for a crack to grow from just visible to running, to the flights between inspections */
T('17·strc.inspect','17·strc','flights','flights','the retire-or-inspect technique',
  q=>{ const n=pk([2,2,3].filter(n=>q.v.q===1&&qf(q.v)<=99999&&OK_r17strc(qd(q.v,Q(n)),'flights')&&qd(q.v,Q(n)).q===1)); return n?{n}:null; },
  p=>'that is the count of flights in which a crack too small to see grows to the length at which it runs; the part is inspected every '+(p.n===2?'half':'third')+' of that count, so the crack has '+p.n+' chances to be found before it runs: find the flights between inspections',
  (p,x)=>qd(x,Q(p.n)),
  (p,x)=>V_r17strc(qd(x,Q(p.n)),'flights',[[x,'the part is inspected once per growth count'],[qm(x,Q(p.n)),'the count is multiplied by the chances'],[qd(x,Q(p.n*p.n)),'the fraction is squared'],[qd(qm(x,Q(p.n-1)),Q(p.n)),'the flights after the first look are given, not between looks']]));
//@src
S('17·strc.s_pull','17·strc','megapascals','the steady pull in a bar',()=>{ const n=pk([60,100,120,150,200,240,300]), w=pk(WHO); return {v:Q(n),story:w+' works out the steady pull from the weight of a shop sign on its steel bar at '+AT()+': '+n+' megapascals.'}; });
S('17·strc.s_yield','17·strc','megapascals','a plate’s yield stress',()=>{ const n=pk([200,250,300,400,500,600]), w=pk(WHO); return {v:Q(n),story:w+' reads the yield stress of a metal plate off a maker’s sheet at '+AT()+': '+n+' megapascals.'}; });
S('17·strc.s_life','17·strc','flights','a fitting’s tested life',()=>{ const n=pk([12000,24000,36000,48000,60000,72000]), w=pk(WHO); return {v:Q(n),story:w+' looks up how many flights a tested wing fitting lasted before cracking at '+AT()+': '+n.toLocaleString('en-US')+' flights.'}; });
