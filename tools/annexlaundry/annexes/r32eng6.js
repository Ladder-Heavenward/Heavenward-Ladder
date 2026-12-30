/* 32·eng6 How Is a Faint Wave Caught? (engineering, rung 32). Techniques: spreading, band, quiet-first, many-looks.
   Numbers only from the page: a dish twice as wide gathers four times, twice as far a quarter; hiss kTB, cut in proportion to the band
   (10,000 Hz to 100 Hz lifts S/N from about 0.095 to 9.5); chain warmth T₁ + T₂/G₁ + ⋯ (35 K amplifier of gain 100, receiver 290 K,
   a cable keeping half adds (1/G − 1) × 290 K); m lined-up looks lift S/N m times (100 looks). Gains, shares and warmths are cases.
   No station on the spreading and band techniques: the page's powers (10⁻¹⁸ W) and hiss per hertz (4 × 10⁻²¹ W) lie below any
   front part the walk can write, so both ride number links as ratios. */
//@nl
const W_r32eng6=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r32eng6=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* spreading: a catcher k times as wide gathers k² times as much */
nl('32·eng6.wide',{cite:'the spreading technique',mk:()=>({k:pick([2,3,Q(1,2)])}),
  say:(p,x,nm)=>'a dish gathers '+nm+' parts of power from a faint wave sent evenly in every direction; give the parts a dish '+(qe(Q(p.k),Q(1,2))?'half':qs(Q(p.k))+' times')+' as wide gathers in the same place',
  f:(x,p)=>{ if(!x||!(x.p>0)) return null; const r=qm(x,qm(Q(p.k),Q(p.k))); return OK_r32eng6(r)?r:null; },
  w:(x,p)=>{ const k=Q(p.k); return W_r32eng6(qm(x,qm(k,k)),[['the power is taken to grow with the width, not the area',qm(x,k)],['the width is taken to thin the wave, as distance does',qd(x,qm(k,k))],['the width is cubed',qm(x,qm(k,qm(k,k)))]]); },
  ln:(x,p,r)=>'area goes as width²: '+qs(x)+' × '+qs(Q(p.k))+'² = '+r});
/* spreading: the same sender k times as far: the power per area falls with the square of the distance */
nl('32·eng6.far',{cite:'the spreading technique',mk:()=>({k:pick([2,3,Q(1,2)])}),
  say:(p,x,nm)=>'a dish gathers '+nm+' parts of power from a sender that spreads its power evenly over a sphere; give the parts the same dish gathers with the sender '+(qe(Q(p.k),Q(1,2))?'half':qs(Q(p.k))+' times')+' as far away',
  f:(x,p)=>{ if(!x||!(x.p>0)) return null; const r=qd(x,qm(Q(p.k),Q(p.k))); return OK_r32eng6(r)?r:null; },
  w:(x,p)=>{ const k=Q(p.k); return W_r32eng6(qd(x,qm(k,k)),[['the power is taken to fall with the distance, not its square',qd(x,k)],['the distance is multiplied in, not divided',qm(x,qm(k,k))],['the cube of the distance is used',qd(x,qm(k,qm(k,k)))]]); },
  ln:(x,p,r)=>'power per area goes as 1/r²: '+qs(x)+' ÷ '+qs(Q(p.k))+'² = '+r});
/* band: cutting the band k-fold keeps the signal and cuts the hiss k-fold */
nl('32·eng6.narrow',{cite:'the band technique',mk:()=>({k:pick([2,4,5,10,100])}),
  say:(p,x,nm)=>'a slow signal stands '+nm+' times above the hiss of a receiver; a filter cuts the band let in to a '+(p.k===2?'half':p.k===4?'quarter':p.k===5?'fifth':p.k===10?'tenth':'hundredth')+' of it, still wide enough for the whole signal; give how many times above the hiss it now stands',
  f:(x,p)=>{ if(!x||!(x.p>0)) return null; const r=qm(x,Q(p.k)); return OK_r32eng6(r)?r:null; },
  w:(x,p)=>W_r32eng6(qm(x,Q(p.k)),[['the hiss is taken to fall as the square of the band',qm(x,Q(p.k*p.k))],['the signal is taken to be cut with the band, so nothing is gained',x],['the narrow band is taken to let in more hiss',qd(x,Q(p.k))]]),
  ln:(x,p,r)=>'hiss goes as the band: '+qs(x)+' × '+p.k+' = '+r});
/* many-looks: m lined-up looks lift the ratio of signal power to hiss m times */
nl('32·eng6.looks',{cite:'the many-looks technique',mk:()=>({m:pick([4,10,16,25,100])}),
  say:(p,x,nm)=>'a repeating call stands '+nm+' times above the hiss in one look; '+p.m+' looks, each lined up with the call’s start, are averaged; give how many times above the hiss the call then stands',
  f:(x,p)=>{ if(!x||!(x.p>0)) return null; const r=qm(x,Q(p.m)); return OK_r32eng6(r)?r:null; },
  w:(x,p)=>W_r32eng6(qm(x,Q(p.m)),[['the average is taken to shrink the call with the hiss',x],['the average is taken to divide the call by the looks',qd(x,Q(p.m))],['the gain is taken as the square of the looks',qm(x,Q(p.m*p.m))]]),
  ln:(x,p,r)=>'the hiss power shrinks m times: '+qs(x)+' × '+p.m+' = '+r});
sd('32·eng6.seed','32·eng6','powers gathered and ratios of signal to hiss',()=>pick([Q(1,10),Q(1,4),Q(1,2),1,2,3,4,5,8,10]));
//@st
const V_r32eng6=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>60000||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* quiet-first: a first stage's noise warmth to the chain warmth, T₁ + T₂/G₁ */
const CH_r32eng6=(x,g,t)=>V_r32eng6(qa(x,Q(t,g)),[[qa(x,Q(t)),'the later stage’s hiss is not divided by the first stage’s gain'],[qa(Q(t),qd(x,Q(g))),'the order is turned round: the first stage is divided by the gain'],[qa(x,Q(t*g)),'the later stage’s hiss is multiplied by the gain']]);
T('32·eng6.chain','32·eng6','kelvin','kelvin','the quiet-first technique',
  (q,c)=>{ if(qf(q.v)>2000) return null; const o=[]; for(const g of [10,20,100]) for(const t of [290,600,1000]) if(nice(qa(q.v,Q(t,g)))&&CH_r32eng6(q.v,g,t).length===3) o.push([g,t]); const k=pk(o); return k?{g:k[0],t:k[1]}:null; },
  p=>'that is the noise warmth of a first stage that multiplies the power '+p.g+' times, set at the catcher; the stage after it hisses at '+p.t+' K, and a later stage’s hiss counts at the input divided by the gains before it: find the chain warmth in kelvin',
  (p,x)=>qa(x,Q(p.t,p.g)),
  (p,x)=>CH_r32eng6(x,p.g,p.t),{par:1});
/* quiet-first: an amplifier set after a lossy cable at room temperature, (1/G − 1) × 290 + T/G */
const CB_r32eng6=(x,s)=>{ const g=Q(s[0],s[1]), own=qm(qa(qd(Q(1),g),Q(-1)),Q(290)); return V_r32eng6(qa(own,qd(x,g)),[[qa(own,x),'the amplifier’s hiss is not divided by the cable’s share'],[qd(x,g),'the cable’s own hiss is forgotten'],[qa(Q(290),qm(x,g)),'the cable is counted as 290 K and the amplifier multiplied by the share']]); };
T('32·eng6.cable','32·eng6','kelvin','kelvin','the quiet-first technique',
  (q,c)=>{ if(qf(q.v)>2000) return null; const s=pk([[1,2],[2,3],[4,5]].filter(s=>{ const g=Q(s[0],s[1]); return nice(qa(qm(qa(qd(Q(1),g),Q(-1)),Q(290)),qd(q.v,g)))&&CB_r32eng6(q.v,s).length===3; })); return s?{a:s[0],b:s[1]}:null; },
  p=>'that is the noise warmth of an amplifier set indoors after a cable at room temperature that keeps '+qs(Q(p.a,p.b))+' of the power; the cable adds (1/G − 1) × 290 K of its own and the amplifier’s warmth is divided by the cable’s share: find the chain warmth counted at the dish, in kelvin',
  (p,x)=>{ const g=Q(p.a,p.b); return qa(qm(qa(qd(Q(1),g),Q(-1)),Q(290)),qd(x,g)); },
  (p,x)=>CB_r32eng6(x,[p.a,p.b]),{par:1});
//@src
S('32·eng6.s_amp','32·eng6','kelvin','a quiet amplifier',()=>{ const n=pk([35,40,50,60,75,90,120]), w=pk(WHO); return {v:Q(n),story:w+' reads the sheet of a small amplifier for a dish at '+AT()+': its noise warmth is '+n+' K.'}; });
