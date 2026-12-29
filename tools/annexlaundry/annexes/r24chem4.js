/* 24·chem4 How Many Stages Does a Separation Need? (chemistry, rung 24). Techniques: wash, counter-flow, tower-height, falling-film,
   flash, bed, filter-and-dry, pot, triangle, scrubbing. Numbers only from the page: oil ratio 4, equal oil and water, n washes leave
   (1/(1 + K/n))ⁿ (1/5, 1/9, 1/16); share left (A − 1)/(A^(N+1) − 1), 1/(N + 1) when A = 1 (99 trays for one part in a hundred); the
   height of rings for one tray's work; filter t = aV + bV², a = b = 10; drying 10 kg of solid from 0.5 to the turning level 0.2 at
   2 kg an hour; a pot from half and half down to 0.2 with a quarter left, cut 0.6; liquid share z/(1 + β(K − 1)); amine 4.9 mol/L,
   swing 0.45 − 0.20 = 0.25; one ammonia (17 g a mole) for each NO. Other ratios, flows, stage counts and strengths are made-up cases.
   No link: the falling film's depth is a cube root of a flow that is not a cube, and its mean speed needs that depth; the bed's lifting
   speed is a root of a quadratic with inexact numbers; the flash's root β itself comes from tangent steps, not exactly; the triangle
   technique draws paths and regions, not amounts; tray counts by logs (ln 101/ln 2) are not exact, so only the A = 1 count is linked. */
//@nl
const W_r24chem4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* counter-flow: with a wash factor of exactly 1, N trays leave one part in N + 1 */
nl('24·chem4.trays',{cite:'the counter-flow technique',mk:()=>({}),
  say:(p,x,nm)=>'a counter-flow tower fed with clean liquid has a wash factor A of exactly 1, so N trays leave one part in N + 1 of the solute in the gas; one part in '+nm+' is to be left: give the trays it needs',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=500?Q(n-1):null; },
  w:x=>{ const n=wh(x); return W_r24chem4(Q(n-1),[['the share left is taken as one over the trays',n],['one tray too few is taken off',n-2],['the trays are halved, as if A were 2',Math.floor(n/2)]]); },
  ln:(x,p,r)=>'1/(N + 1) = 1/'+qs(x)+': N = '+qs(x)+' − 1 = '+r});
/* flash: a part's liquid share z/(1 + β(K − 1)) once the vapour share β is known */
nl('24·chem4.flash',{cite:'the flash technique',mk:()=>pick([{K:3,b:Q(1,2)},{K:5,b:Q(1,4)},{K:2,b:Q(1,2)},{K:3,b:Q(1,4)},{K:4,b:Q(1,3)},{K:7,b:Q(1,2)}]),
  say:(p,x,nm)=>'a feed flashed in a drum leaves '+qs(p.b)+' of itself as vapour; one part makes up '+nm+' of the feed and has split ratio K = '+p.K+': give its share in the liquid, z/(1 + β(K − 1))',
  f:(x,p)=>qpos(x)&&qlt(x,Q(1))?qd(x,qa(Q(1),qm(p.b,Q(p.K-1)))):null,
  w:(x,p)=>{ const r=qd(x,qa(Q(1),qm(p.b,Q(p.K-1)))); return W_r24chem4(r,[['the vapour share, K times the liquid share, is given',qm(r,Q(p.K))],['K is used for K − 1',qd(x,qa(Q(1),qm(p.b,Q(p.K))))],['the vapour share β is left out, as if all were vapour',qd(x,Q(p.K))],['the feed share is taken as the liquid share',x]]); },
  ln:(x,p,r)=>qs(x)+' ÷ (1 + '+qs(p.b)+' × '+(p.K-1)+') = '+r});
/* pot: the collected cut's mean share, what left the pot over how much left */
nl('24·chem4.cut',{cite:'the pot technique',mk:()=>pick([{a:Q(1,2),e:Q(1,5)},{a:Q(1,2),e:Q(1,4)},{a:Q(2,3),e:Q(1,3)}]),
  say:(p,x,nm)=>'a pot still charged at a share '+qs(p.a)+' of the lighter part is boiled down until its pot holds the share '+qs(p.e)+', with '+nm+' of the charge left in it; give the mean share of the lighter part in what was collected',
  f:(x,p)=>qpos(x)&&qlt(x,Q(1))?qd(qsub(p.a,qm(x,p.e)),qsub(Q(1),x)):null,
  w:(x,p)=>{ const r=qd(qsub(p.a,qm(x,p.e)),qsub(Q(1),x)); return W_r24chem4(r,[['what left is not divided by how much left',qsub(p.a,qm(x,p.e))],['the end share is not weighted by what is left',qd(qsub(p.a,p.e),qsub(Q(1),x))],['the mean of the start and end shares is taken',qm(qa(p.a,p.e),Q(1,2))]]); },
  ln:(x,p,r)=>'('+qs(p.a)+' − '+qs(x)+' × '+qs(p.e)+') ÷ (1 − '+qs(x)+') = '+r});
sd('24·chem4.counts','24·chem4','parts left, shares and charges',()=>pick([pick([10,20,50,100,101,25]),pick([Q(1,2),Q(1,4),Q(1,3),Q(2,5),Q(3,5),Q(1,5),Q(3,4)])]));
//@st
const SI_r24chem4=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r24chem4=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r24chem4(v);
const V_r24chem4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r24chem4(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const PW_r24chem4=(a,n)=>{ let r=Q(1); for(let i=0;i<n;i++) r=qm(r,a); return r; };
const SB_r24chem4=(a,b)=>qa(a,qn(b));
/* wash: n fresh washes with oil as much as the water in all leave (1/(1 + K/n))ⁿ */
T('24·chem4.wash','24·chem4','milligrams','milligrams','the wash technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)<1) return null; const o=pk([[4,1],[4,2],[4,4],[2,1],[2,2],[3,3],[3,1],[6,2]].filter(([K,n])=>OK_r24chem4(qm(q.v,PW_r24chem4(Q(n,n+K),n))))); return o?{K:o[0],n:o[1]}:null; },
  p=>'that is the dye in some water, shaken with an oil that does not mix with it, the dye’s oil ratio '+p.K+'; oil as much as the water is used in all, '+(p.n===1?'in one wash':'split into '+p.n+' equal washes')+', and each wash leaves the share V_w/(V_w + K V_o) of the dye in the water: find the dye left in the water, in milligrams',
  (p,x)=>qm(x,PW_r24chem4(Q(p.n,p.n+p.K),p.n)),
  (p,x)=>V_r24chem4(qm(x,PW_r24chem4(Q(p.n,p.n+p.K),p.n)),[[qm(x,Q(1,1+p.K)),'all the oil is taken as one wash'],[qm(x,Q(p.n,p.n+p.K)),'the share of one wash is not raised to the power n'],[qm(x,SB_r24chem4(Q(1),PW_r24chem4(Q(p.n,p.n+p.K),p.n))),'the dye taken out is given, not the dye left'],[qm(x,PW_r24chem4(Q(1,1+p.K),p.n)),'each wash is taken to use all the oil']]));
/* counter-flow: N trays at wash factor A leave the share (A − 1)/(A^(N+1) − 1) */
T('24·chem4.counter','24·chem4','grams','grams','the counter-flow technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)<1) return null; const o=pk([[2,1],[2,2],[2,3],[3,1],[3,2],[1,1],[1,3],[1,4]].filter(([A,N])=>OK_r24chem4(qm(q.v,A===1?Q(1,N+1):Q(A-1,Math.pow(A,N+1)-1))))); return o?{A:o[0],N:o[1]}:null; },
  p=>'that is the solvent vapour carried into a washing tower by a batch of air; oil fed clean at the top meets it on '+p.N+' tray'+(p.N===1?'':'s')+', with wash factor A = L/(mG) of '+p.A+', so the share left in the gas is one over 1 + A + ⋯ + A^N: find the vapour left in the air, in grams',
  (p,x)=>qm(x,p.A===1?Q(1,p.N+1):Q(p.A-1,Math.pow(p.A,p.N+1)-1)),
  (p,x)=>V_r24chem4(qm(x,p.A===1?Q(1,p.N+1):Q(p.A-1,Math.pow(p.A,p.N+1)-1)),[[qm(x,Q(1,Math.pow(p.A,p.N))),'only the top power of A is counted, not the whole sum'],[qm(x,Q(1,1+p.A)),'the trays are taken to work as one'],[qm(x,Q(1,1+p.N*p.A)),'the powers of A are added as A once a tray'],[qm(x,SB_r24chem4(Q(1),p.A===1?Q(1,p.N+1):Q(p.A-1,Math.pow(p.A,p.N+1)-1))),'the vapour taken out is given, not the vapour left']]));
/* tower-height: the ideal trays times the height of rings that does one tray's work */
T('24·chem4.packed','24·chem4','metres','metres','the tower-height technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)<0.2||qf(q.v)>1) return null; const n=pk([4,5,6,8,10,12].filter(n=>OK_r24chem4(qm(q.v,Q(n))))); return n?{n}:null; },
  p=>'that is the height of loose rings that does one ideal tray’s work in a packed tower, and the job needs '+p.n+' ideal trays: find the height of rings the tower needs, in metres',
  (p,x)=>qm(x,Q(p.n)),
  (p,x)=>V_r24chem4(qm(x,Q(p.n)),[[qd(x,Q(p.n)),'the height is divided by the trays'],[qm(x,Q(p.n+1)),'one tray more is counted, as for the bottom'],[qa(x,Q(p.n)),'the trays are added to the height']]));
/* filter-and-dry: litres of filtrate to seconds, t = aV + bV² at fixed pressure */
T('24·chem4.filter','24·chem4','litres','seconds','the filter-and-dry technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)<1||qf(q.v)>30) return null; const o=pk([[10,10],[20,5],[5,10],[10,20],[30,10]].filter(([a,b])=>OK_r24chem4(qa(qm(q.v,Q(a)),qm(qm(q.v,q.v),Q(b)))))); return o?{a:o[0],b:o[1]}:null; },
  p=>'that is the filtrate collected from a slurry filtered at a fixed pressure; time over volume is a straight line, t/V = a + bV, with a = '+p.a+' seconds a litre for the cloth and b = '+p.b+' seconds a litre squared for the cake: find the time to collect it, in seconds',
  (p,x)=>qa(qm(x,Q(p.a)),qm(qm(x,x),Q(p.b))),
  (p,x)=>V_r24chem4(qa(qm(x,Q(p.a)),qm(qm(x,x),Q(p.b))),[[qm(x,Q(p.a)),'the cake is left out'],[qm(x,Q(p.a+p.b)),'the cake’s term is not multiplied by the volume again'],[qa(Q(p.a),qm(x,Q(p.b))),'t/V is given, not t'],[qm(qm(x,x),Q(p.b)),'the cloth is left out']]));
/* filter-and-dry: kilograms of dry solid to the hours of drying at the steady rate down to the turning level */
T('24·chem4.dry','24·chem4','kilograms','hours','the filter-and-dry technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)<1||qf(q.v)>500) return null; const o=pk([[Q(1,2),Q(1,5),2],[Q(2,5),Q(1,5),1],[Q(3,5),Q(1,5),4],[Q(1,2),Q(1,4),5],[Q(3,4),Q(1,4),10]].filter(([a,b,r])=>OK_r24chem4(qd(qm(q.v,SB_r24chem4(a,b)),Q(r))))); return o?{a:o[0],b:o[1],r:o[2]}:null; },
  p=>'that is the dry solid in a wet filter cake holding '+qs(p.a)+' kilogram of water for each kilogram of solid; in warm air it dries at a steady '+p.r+' kilogram'+(p.r===1?'':'s')+' of water an hour until it reaches its turning level of '+qs(p.b)+': find the hours that steady stretch takes',
  (p,x)=>qd(qm(x,SB_r24chem4(p.a,p.b)),Q(p.r)),
  (p,x)=>V_r24chem4(qd(qm(x,SB_r24chem4(p.a,p.b)),Q(p.r)),[[qd(qm(x,p.a),Q(p.r)),'all the water is taken off at the steady rate'],[qd(qm(x,p.b),Q(p.r)),'the water left at the turning level is used'],[qm(qm(x,SB_r24chem4(p.a,p.b)),Q(p.r)),'the water is multiplied by the rate, not divided']]));
/* scrubbing: moles of carbon dioxide to remove to the litres of solvent that carry it, n/(strength × swing) */
T('24·chem4.scrub','24·chem4','moles','litres','the scrubbing technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)<1) return null; const o=pk([[4,Q(9,20),Q(1,5)],[5,Q(9,20),Q(1,5)],[4,Q(1,2),Q(1,4)],[2,Q(2,5),Q(1,5)],[5,Q(1,2),Q(3,10)]].filter(([c,h,l])=>OK_r24chem4(qd(q.v,qm(Q(c),SB_r24chem4(h,l)))))); return o?{c:o[0],h:o[1],l:o[2]}:null; },
  p=>'that is the carbon dioxide to be taken out of a batch of gas by an amine solvent of '+p.c+' moles of amine a litre, loaded in the absorber to '+qs(p.h)+' mole of carbon dioxide a mole of amine and stripped back to '+qs(p.l)+': find the litres of solvent that must go round to carry it',
  (p,x)=>qd(x,qm(Q(p.c),SB_r24chem4(p.h,p.l))),
  (p,x)=>V_r24chem4(qd(x,qm(Q(p.c),SB_r24chem4(p.h,p.l))),[[qd(x,qm(Q(p.c),p.h)),'the rich loading is used, not the swing'],[qd(x,Q(p.c)),'the solvent is taken to carry a mole for each mole of amine'],[qd(x,qm(Q(p.c),p.l)),'the lean loading is used, not the swing']]));
/* scrubbing: moles of nitric oxide to grams of ammonia, one to one, 17 grams a mole */
T('24·chem4.ammonia','24·chem4','moles','grams','the scrubbing technique',
  q=>q.v.p>0&&qf(q.v)>=0.1&&OK_r24chem4(qm(q.v,Q(17)))?{}:null,
  ()=>'that is the nitric oxide in a flue gas to be turned to nitrogen with ammonia over a catalyst, 4NO + 4NH₃ + O₂ → 4N₂ + 6H₂O, one ammonia for each NO, and ammonia is 17 grams a mole: find the ammonia needed, in grams',
  (p,x)=>qm(x,Q(17)),
  (p,x)=>V_r24chem4(qm(x,Q(17)),[[qm(x,Q(30)),'the molar mass of NO, 30, is used'],[qm(x,Q(68)),'the 4 of the equation is counted again'],[qm(x,Q(17,4)),'the moles are divided by the 4 of the equation']]));
//@src
S('24·chem4.s_dye','24·chem4','milligrams','dye in a flask of water',()=>{ const n=pk([90,100,180,200,270,450]), w=pk(WHO); return {v:Q(n),story:w+' weighs the dye stirred into a flask of water at '+AT()+': '+n+' milligrams.'}; });
S('24·chem4.s_cake','24·chem4','kilograms','solid in a filter cake',()=>{ const n=pk([5,10,20,40,50]), w=pk(WHO); return {v:Q(n),story:w+' finds the dry solid in a batch of filter cake at '+AT()+': '+n+' kilograms.'}; });
