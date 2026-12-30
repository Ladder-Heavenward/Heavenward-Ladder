/* 32·comp4 How Do You Make the Most of a Noisy Line? (computing, rung 32). Techniques: noise-colour, water-level,
   alternating-capacity, many-antenna, cheapest-path, soft-decision, best-first, wise-resend, mixing.
   Numbers from the page: the density multiplies by 2 to the minus β for each doubling; surf c/x² holds c/(2f) from f to 2f; the water
   level μ = (power + noises of the wet channels) ÷ their number (4 over noises 1, 2, 4 gives 3.5); a pulse missed half the time,
   back-chance q(0 | 0) = 2/3 at p = ½, so 2a/(1 + a); the outage gain t = (2ᴿ − 1)/ρ, and t²/2 for two antennas (1 in n becomes 1 in 2n²); a register's states
   double with each cell, work = steps × states; sureness 2y/σ²; plain resending with failure ½ takes 1 + ½ + ¼ + … = 2 tries; data bits
   sent as 1.2 a data bit, then 0.8 more with chance 0.3, then 1 more with chance 0.01: 1.45 bits a data bit; a relay's mix takes
   3 turns where routing takes 4. Other noises, powers, chances and counts are cases, said as cases.
   One station: the wise-resend technique's average bits sent for each data bit (bits to bits). The page's powers are shares, not
   watts, so no power stations (and power-to-power steps are shut by the power rule).
   No link: the best-first technique's scores, log₂(2 · 0.95) − ½, are not rational for any useful ε; the alternating climb's
   capacity log₂ 1.25 is not rational. */
//@nl
const W_r32comp4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const G_r32comp4=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
const LV_r32comp4=(P,N)=>{ const s=N.slice().sort((a,b)=>a-b); for(let n=s.length;n>=1;n--){ const mu=qd(qa(P,Q(s.slice(0,n).reduce((a,b)=>a+b,0))),Q(n)); if(qlt(Q(s[n-1]),mu)) return {mu,n}; } return null; };
/* noise-colour: the density multiplies by 2 to the minus β for each doubling of frequency */
nl('32·comp4.colour',{cite:'the noise-colour technique',mk:()=>({b:pick([1,2]),d:pick([1,2,3])}),
  say:(p,x,nm)=>'a noise of colour number β = '+p.b+' has density '+nm+' at one frequency; give its density '+(p.d===1?'one doubling':p.d+' doublings')+' higher',
  f:(x,p)=>x.p>0?G_r32comp4(qd(x,Q(Math.pow(2,p.b*p.d)))):null,
  w:(x,p)=>W_r32comp4(qd(x,Q(Math.pow(2,p.b*p.d))),[['the density is taken to rise with frequency',qm(x,Q(Math.pow(2,p.b*p.d)))],['β is left out, halving once a doubling',qd(x,Q(Math.pow(2,p.d)))],['only one doubling is counted',qd(x,Q(Math.pow(2,p.b)))],['β and the doublings are multiplied, not used as a power',qd(x,Q(2*p.b*p.d))]]),
  ln:(x,p,r)=>qs(x)+' × 2 to the power −'+(p.b*p.d)+' = '+r});
/* noise-colour: surf noise c/x² holds c/(2f) from f to 2f, half as much in each doubling */
nl('32·comp4.band',{cite:'the noise-colour technique',mk:()=>({c:pick([12,24,60,120,240,6])}),
  say:(p,x,nm)=>'a surf noise has density '+p.c+'/x² at frequency x; give the power it holds from '+nm+' to twice that',
  f:(x,p)=>x.p>0?G_r32comp4(qd(Q(p.c),qm(Q(2),x))):null,
  w:(x,p)=>W_r32comp4(qd(Q(p.c),qm(Q(2),x)),[['the density at the low edge is taken as the power',qd(Q(p.c),qm(x,x))],['the band is taken as flat noise, c times f',qm(Q(p.c),x)],['the 2 is dropped',qd(Q(p.c),x)]]),
  ln:(x,p,r)=>p.c+'/'+qs(x)+' − '+p.c+'/(2 · '+qs(x)+') = '+r});
/* water-level: the level is the power plus the wet channels' noises, over their number */
nl('32·comp4.level',{cite:'the water-level technique',mk:()=>({N:pick([[1,2,4],[1,3,5],[2,3,7],[1,1,4],[2,4,6],[1,2,3]])}),
  say:(p,x,nm)=>'a total power of '+nm+' is to be shared over channels with noise '+p.N.join(', ')+' for the most bits; give the water level, each channel in use ending with noise plus power at that level',
  f:(x,p)=>{ if(!(x.p>0)) return null; const L=LV_r32comp4(x,p.N); return L?G_r32comp4(L.mu):null; },
  w:(x,p)=>{ const L=LV_r32comp4(x,p.N), s=p.N.reduce((a,b)=>a+b,0); return L?W_r32comp4(L.mu,[['every channel is taken to be in use',qd(qa(x,Q(s)),Q(p.N.length))],['the power is split evenly and the noise left out',qd(x,Q(p.N.length))],['the noises are left out of the level',qd(x,Q(L.n))],['the quietest channel’s share is given',qsub(L.mu,Q(Math.min(...p.N)))]]):[]; },
  ln:(x,p,r)=>{ const L=LV_r32comp4(x,p.N), s=p.N.slice().sort((a,b)=>a-b).slice(0,L.n); return '('+qs(x)+' + '+s.join(' + ')+') ÷ '+L.n+' = '+r; }});
/* alternating-capacity: a line that misses a pulse half the time, input 0 sent with chance a: q(0 | 0) = 2a/(1 + a) */
nl('32·comp4.back',{cite:'the alternating-capacity technique',mk:()=>({}),
  say:(p,x,nm)=>'a light link sends darkness for 0 with chance '+nm+' and a pulse for 1 otherwise; darkness is never seen as a pulse, but a pulse is missed half the time; give the back-chance that darkness was sent, given darkness arrived',
  f:x=>x.p>0&&x.p<x.q?G_r32comp4(qd(qm(Q(2),x),qa(Q(1),x))):null,
  w:x=>W_r32comp4(qd(qm(Q(2),x),qa(Q(1),x)),[['the chance sent is kept as the back-chance',x],['the missed pulses are left out of the darkness',Q(1)],['the 2 is dropped',qd(x,qa(Q(1),x))],['the missed pulses are counted twice over, not half',qd(x,qa(x,qm(Q(2),qsub(Q(1),x))))]]),
  ln:(x,p,r)=>qs(x)+' ÷ ('+qs(x)+' + ½(1 − '+qs(x)+')) = '+r});
/* many-antenna: a rate R fails when the gain falls below t = (2ᴿ − 1)/ρ */
nl('32·comp4.outage',{cite:'the many-antenna technique',mk:()=>({r:pick([2,3,4,5,6,7,9,10,12])}),
  say:(p,x,nm)=>'a fading link has average signal-to-noise ratio '+p.r+' and sends at '+nm+' bits a use; give the gain below which it fails',
  f:(x,p)=>{ const R=wh(x); return R&&R>=1&&R<=9?G_r32comp4(Q(Math.pow(2,R)-1,p.r)):null; },
  w:(x,p)=>{ const R=wh(x); return R?W_r32comp4(Q(Math.pow(2,R)-1,p.r),[['the 1 is not taken off',Q(Math.pow(2,R),p.r)],['the rate is divided by the ratio, with no power of 2',Q(R,p.r)],['the ratio multiplies',Q((Math.pow(2,R)-1)*p.r)]]):[]; },
  ln:(x,p,r)=>'(2 to the power '+qs(x)+' − 1) ÷ '+p.r+' = '+r});
/* many-antenna: two receiving antennas, gains added, turn the small chance t into about t²/2: 1 in n becomes about 1 in 2n² */
nl('32·comp4.two',{cite:'the many-antenna technique',mk:()=>({}),
  say:(p,x,nm)=>'a fading link with one receiving antenna fails with the small chance 1 in '+nm+'; with two receiving antennas whose independent gains are added it fails with about 1 in how many? Give that number',
  f:x=>{ const n=wh(x); return n&&n>=4&&2*n*n<=999?Q(2*n*n):null; },
  w:x=>{ const n=wh(x); return n?W_r32comp4(Q(2*n*n),[['the chance is squared and not halved',n*n],['the chance is halved, not squared',2*n],['the chances of the two antennas are added',n%2===0?n/2:null],['the chance is squared and doubled, not halved',n*n%2===0?n*n/2:null]]):[]; },
  ln:(x,p,r)=>'(1/'+qs(x)+')² ÷ 2 = 1/(2 · '+qs(x)+'²) = 1/'+r});
/* cheapest-path: work grows as the steps times the states, 2 to the cells */
nl('32·comp4.states',{cite:'the cheapest-path technique',mk:()=>({n:pick([6,8,9,10,12,20])}),
  say:(p,x,nm)=>'a code feeds bits through a shift register of '+nm+' cells; give the work of decoding '+p.n+' steps by keeping the cheapest path into each state, counted as steps times states',
  f:(x,p)=>{ const c=wh(x); return c&&c>=1&&c<=6&&p.n*Math.pow(2,c)<=999?Q(p.n*Math.pow(2,c)):null; },
  w:(x,p)=>{ const c=wh(x); return c?W_r32comp4(Q(p.n*Math.pow(2,c)),[['the cells are counted, not the states',p.n*c],['every path is kept, 2 to the steps',Math.pow(2,p.n)],['one step is counted',Math.pow(2,c)],['the states are taken as twice the cells',2*c*p.n]]):[]; },
  ln:(x,p,r)=>p.n+' · 2 to the power '+qs(x)+' = '+r});
/* soft-decision: a level y in bell noise of spread σ² has sureness 2y/σ² */
nl('32·comp4.sure',{cite:'the soft-decision technique',mk:()=>({s:pick([Q(1,2),Q(1),Q(2),Q(1,4),Q(3)])}),
  say:(p,x,nm)=>'a 1 is sent as +1 and a 0 as −1 through bell noise of spread σ² = '+qs(p.s)+', and the level '+nm+' arrives; give its sureness, the log of its odds of being 1',
  f:(x,p)=>x.p>0?G_r32comp4(qd(qm(Q(2),x),p.s)):null,
  w:(x,p)=>W_r32comp4(qd(qm(Q(2),x),p.s),[['the 2 is dropped',qd(x,p.s)],['the spread multiplies',qm(qm(Q(2),x),p.s)],['the level is rounded to a bit first, so sureness is lost',Q(1)],['the 4 of a spread of ½ is used whatever the spread',qm(Q(4),x)]]),
  ln:(x,p,r)=>'2 · '+qs(x)+' ÷ '+qs(p.s)+' = '+r});
/* wise-resend: each try fails with chance 1/n, so the average tries are 1 + 1/n + 1/n² + … = n/(n − 1) */
nl('32·comp4.tries',{cite:'the wise-resend technique',mk:()=>({}),
  say:(p,x,nm)=>'a block is sent again and again until it arrives, each try failing with chance 1 in '+nm+', and each spoiled copy is thrown away; give the average number of tries',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=13?G_r32comp4(Q(n,n-1)):null; },
  w:x=>{ const n=wh(x); return n?W_r32comp4(Q(n,n-1),[['only one resend is counted',Q(n+1,n)],['the tries are taken as the odds against',n],['the chance of failing is turned over',Q(n-1,n)]]):[]; },
  ln:(x,p,r)=>'1 + 1/'+qs(x)+' + 1/'+qs(x)+'² + … = '+qs(x)+'/('+qs(x)+' − 1) = '+r});
/* mixing: a relay that sends a ⊕ b swaps two blocks in 3 turns where routing takes 4 */
nl('32·comp4.relay',{cite:'the mixing technique',mk:()=>({}),
  say:(p,x,nm)=>'two rooms reach each other only through a relay, and they swap '+nm+' blocks each way, one block a turn; give the turns it takes when the relay sends each pair mixed by ⊕',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=300?Q(3*n):null; },
  w:x=>{ const n=wh(x); return n?W_r32comp4(Q(3*n),[['the blocks are routed, not mixed',4*n],['the relay’s turn is forgotten',2*n],['the relay is taken to send each block in turn as well as the mix',5*n]]):[]; },
  ln:(x,p,r)=>'3 · '+qs(x)+' = '+r});
sd('32·comp4.vals','32·comp4','powers, levels, counts and chances',()=>pick([pick([2,3,4,6,8]),pick([Q(1,2),Q(1,3),Q(1,4),Q(1,10)]),pick([1,2,3,4,5]),pick([10,12,20,30])]));
//@st
const ok_r32comp4=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)||f>99999) return false; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(Math.round(f*10)-f*10)<1e-6; };
const EQ_r32comp4=(a,b)=>a.p*b.q===b.p*a.q;
const V_r32comp4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!ok_r32comp4(v)||!nice(v)||EQ_r32comp4(v,r)||o.some(z=>EQ_r32comp4(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* wise-resend: data bits to bits sent on average, 1.2 + 0.3 × 0.8 + 0.01 × 1 = 1.45 a data bit */
const WR_r32comp4=(p,x)=>V_r32comp4(qm(x,Q(29,20)),[[qm(x,Q(3)),'every try is counted as always sent'],[qm(x,Q(6,5)),'only the first try is counted'],[qm(x,Q(36,25)),'the third try is forgotten'],[qm(x,Q(2)),'the first and second tries are counted as always sent, the third never']]);
T('32·comp4.resend','32·comp4','bits','bits','the wise-resend technique',
  q=>{ const r=qm(q.v,Q(29,20)); return q.v.q===1&&q.v.p%100===0&&q.v.p<=60000&&ok_r32comp4(r)&&WR_r32comp4({},q.v).length===3?{}:null; },
  ()=>'those are data bits sent by a code that grows stronger with each failed try: first 1.2 bits for each data bit, failing 3 times in 10; then 0.8 more for each data bit, failing 1 time in 100; then 1 more for each: find the bits sent on average',
  (p,x)=>qm(x,Q(29,20)),WR_r32comp4);
//@src
S('32·comp4.s_block','32·comp4','bits','a block of data on a weak link',()=>{ const n=pk([1000,2000,3000,4000,6000,10000]), w=pk(WHO); return {v:Q(n),story:w+' streams video over a weak phone signal at '+AT()+'; one block holds '+n.toLocaleString('en-US')+' data bits.'}; });
