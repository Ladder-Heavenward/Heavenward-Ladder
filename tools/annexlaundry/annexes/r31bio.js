/* 31·bio How Do You Lay One Shape on Another? (biology, rung 31). Techniques: landmark-fit, marker-fit, best-turn, contact-table,
   distances-to-places.
   Numbers from the page: landmark-fit s = L/P and left over Q − L²/P (P = 14, Q = 58, L² = 800 gives 6/7, about 0.86); markers at
   (±1, ±1), spread at (x, y) a quarter of σ² times 1 + x² + y²; best turn: least summed squared gap P + Q − 2(σ₁ + σ₂ ± σ₃)
   (12 + 12 − 2(4 + 4 − 4) = 16), root gap √(16/4) = 2 Å; contact table: links within 8 Å, neighbours 3.8 Å apart, a coil 3.6 links
   to a turn rising 1.5 Å a link, band |i − j| ≤ 4; a stretched chain gains 3.3 Å a link; a hairpin pairs links with i + j fixed (9);
   a square of side 1 gives G_ii = 1/2. Other sizes, stretches and link counts are cases.
   No link: the best angle needs tan θ = S/C and L = √(C² + S²), exact only by luck; the marker error itself, σ/2 times a root, is
   not exact; the count of directions from the stretches above 0 is read, not worked. */
//@nl
const W_r31bio=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r31bio=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
const RT_r31bio=v=>{ if(!v||!(v.p>0)) return null; const a=Math.round(Math.sqrt(v.p)), b=Math.round(Math.sqrt(v.q)); return a*a===v.p&&b*b===v.q?Q(a,b):null; };
/* marker-fit: the spread at a target r from the markers' middle is 1 + r² times the spread at the middle */
nl('31·bio.spread',{cite:'the marker-fit technique',mk:()=>({}),
  say:(p,x,nm)=>'four markers stand at (±1, ±1) about their middle, and a picture is brought into line by a least-squares fit on them; a target lies '+nm+' units from the middle; its placing spread is 1 + x² + y² times the spread at the middle, x² + y² being its squared distance from the middle: give that many times',
  f:x=>x.p>0?G_r31bio(qa(Q(1),qm(x,x))):null,
  w:x=>W_r31bio(qa(Q(1),qm(x,x)),[['the 1 for the fitted shift is left out',qm(x,x)],['the distance is not squared',qa(Q(1),x)],['the 1 is added before squaring',qm(qa(Q(1),x),qa(Q(1),x))]]),
  ln:(x,p,r)=>'spread ratio = 1 + r² = 1 + ('+qs(x)+')² = '+r});
/* landmark-fit: the best scale s = L/P, from setting the slope in s of s²P − 2sL + Q to zero */
nl('31·bio.scale',{cite:'the landmark-fit technique',mk:()=>({P:pick([2,3,4,5,6,8,10,12,14])}),
  say:(p,x,nm)=>'two sets of centred landmarks are laid one on the other; the first set’s summed squared sizes make P = '+p.P+' and the best turn gives L = '+nm+'; give the best scale, where the slope of s²P − 2sL + Q in s is zero',
  f:(x,p)=>x.p>0?G_r31bio(qd(x,Q(p.P))):null,
  w:(x,p)=>W_r31bio(qd(x,Q(p.P)),[['the 2 from the slope of s² is dropped, so L is halved',qd(x,Q(2*p.P))],['the 2 of the middle term is kept on one side only',qd(qm(x,Q(2)),Q(p.P))],['the ratio is turned over',qd(Q(p.P),x)]]),
  ln:(x,p,r)=>'s = L/P = '+qs(x)+' ÷ '+p.P+' = '+r});
/* landmark-fit: what is left over after the best turn and scale, Q − L²/P */
const LP_r31bio=[[800,14],[36,4],[50,5],[48,6],[100,8],[27,3],[64,12]];
nl('31·bio.left',{cite:'the landmark-fit technique',mk:()=>{ const c=pick(LP_r31bio); return {L2:c[0],P:c[1]}; },
  say:(p,x,nm)=>'two sets of centred landmarks have summed squared sizes P = '+p.P+' and Q = '+nm+', and the best turn gives L² = '+p.L2+'; give the summed squared gap left over after the best turn and scale',
  f:(x,p)=>{ const r=qsub(x,Q(p.L2,p.P)); return x.p>0&&r.p>0?G_r31bio(r):null; },
  w:(x,p)=>W_r31bio(qsub(x,Q(p.L2,p.P)),[['P is left out, so L² is taken off whole',qsub(x,Q(p.L2))],['the part the fit explains, L²/P, is given instead',Q(p.L2,p.P)],['the share left over is given, not the gap',qd(qsub(x,Q(p.L2,p.P)),x)]]),
  ln:(x,p,r)=>'left over = Q − L²/P = '+qs(x)+' − '+p.L2+'/'+p.P+' = '+r});
/* best-turn: the least summed squared gap P + Q − 2(σ₁ + σ₂ ± σ₃), minus when the best length-keeper is a mirror */
const SG_r31bio=[[12,[4,4,4],1],[12,[4,4,4],0],[10,[3,2,1],0],[10,[3,2,1],1],[20,[5,4,2],1],[14,[4,3,1],1],[9,[3,2,2],0]];
nl('31·bio.gap',{cite:'the best-turn technique',mk:()=>{ const c=pick(SG_r31bio); return {Q:c[0],s:c[1],m:c[2]}; },
  say:(p,x,nm)=>'two centred chain models have summed squared sizes P = '+nm+' and Q = '+p.Q+', and their grid of products has stretches '+p.s.join(', ')+'; '+(p.m?'the best length-keeper VUᵀ has determinant −1, a mirror':'the best length-keeper VUᵀ has determinant 1, a true turn')+'; give the least summed squared gap',
  f:(x,p)=>{ const t=p.s[0]+p.s[1]+(p.m?-p.s[2]:p.s[2]), r=qa(x,Q(p.Q-2*t)); return x.p>0&&r.p>0?G_r31bio(r):null; },
  w:(x,p)=>{ const t=p.s[0]+p.s[1]+(p.m?-p.s[2]:p.s[2]), u=p.s[0]+p.s[1]+(p.m?p.s[2]:-p.s[2]); return W_r31bio(qa(x,Q(p.Q-2*t)),[[p.m?'the mirror is used as if it were a turn':'the smallest stretch is flipped though no mirror was found',qa(x,Q(p.Q-2*u))],['the 2 before the middle sum is dropped',qa(x,Q(p.Q-t))],['Q is left out',qsub(x,Q(2*t))]]); },
  ln:(x,p,r)=>'P + Q − 2(σ₁ + σ₂ '+(p.m?'−':'+')+' σ₃) = '+qs(x)+' + '+p.Q+' − 2('+p.s[0]+' + '+p.s[1]+' '+(p.m?'−':'+')+' '+p.s[2]+') = '+r});
/* best-turn: the root gap, √(least summed squared gap ÷ number of points) */
nl('31·bio.root',{cite:'the best-turn technique',mk:()=>({N:pick([4,4,9,16,6,8])}),
  say:(p,x,nm)=>'two chain models of '+p.N+' matching atoms each are laid one on the other by the best turn, leaving a least summed squared gap of '+nm+' square ångströms; give the root gap in ångströms',
  f:(x,p)=>x.p>0?G_r31bio(RT_r31bio(qd(x,Q(p.N)))):null,
  w:(x,p)=>{ const k=RT_r31bio(qd(x,Q(p.N))); if(!k) return []; return W_r31bio(k,[['the square root is left off',qd(x,Q(p.N))],['the gap is multiplied by the number of points, not divided',qm(k,Q(p.N))],['the root of the summed gap is taken and not shared out',RT_r31bio(x)],['the gaps of the two models are counted twice',qm(k,Q(2))]]); },
  ln:(x,p,r)=>'root gap = √('+qs(x)+' ÷ '+p.N+') = '+r});
/* contact-table: shaded boxes of a coil of n links, the band |i − j| ≤ 4 */
nl('31·bio.band',{cite:'the contact-table technique',mk:()=>({}),
  say:(p,x,nm)=>'a protein chain of '+nm+' links winds as one coil, so its contact table is shaded on the diagonal and on every box with |i − j| ≤ 4; give how many boxes are shaded',
  f:x=>{ const n=wh(x); return n&&n>=5&&9*n-20<=999?Q(9*n-20):null; },
  w:x=>{ const n=wh(x); return n?W_r31bio(Q(9*n-20),[['only one side of the diagonal is counted',Q(5*n-10)],['the diagonal is left out',Q(8*n-20)],['the band is taken as full length on every line, as if the table had no edge',Q(9*n)],['the band is taken as |i − j| ≤ 3',Q(7*n-12)]]):[]; },
  ln:(x,p,r)=>qs(x)+' + 2('+[1,2,3,4].map(d=>'('+qs(x)+' − '+d+')').join(' + ')+') = 9 · '+qs(x)+' − 20 = '+r});
/* contact-table: a hairpin of two stretches running opposite ways shades the line i + j = s */
nl('31·bio.partner',{cite:'the contact-table technique',mk:()=>({s:pick([9,11,13,15,17,21,25])}),
  say:(p,x,nm)=>'two stretches of a chain run opposite ways in a hairpin, and its contact table shades the line where i + j = '+p.s+'; give the link that lies beside link '+nm,
  f:(x,p)=>{ const i=wh(x); return i&&i>=1&&i<p.s&&Math.abs(p.s-2*i)>1?Q(p.s-i):null; },
  w:(x,p)=>{ const i=wh(x); return i?W_r31bio(Q(p.s-i),[['the line is read one box out, as i + j = '+(p.s+1),Q(p.s+1-i)],['the line is read one box in, as i + j = '+(p.s-1),Q(p.s-1-i)],['the diagonal is read, so the link is its own partner',Q(i)],['the stretches are taken to run the same way, j − i fixed',Q(i+p.s)]]):[]; },
  ln:(x,p,r)=>'i + j = '+p.s+': j = '+p.s+' − '+qs(x)+' = '+r});
/* distances-to-places: four points at the corners of a square, G_ii = −½(0 − row average − column average + overall average) = side²/2 */
nl('31·bio.gram',{cite:'the distances-to-places technique',mk:()=>({}),
  say:(p,x,nm)=>'four points stand at the corners of a square, each side’s squared distance '+nm+' and each diagonal’s twice that; give the diagonal entry G_ii of the grid of products got by double centring',
  f:x=>x.p>0?G_r31bio(qm(x,Q(1,2))):null,
  w:x=>W_r31bio(qm(x,Q(1,2)),[['the −½ is dropped, so the side squared is given',x],['the half is taken twice',qm(x,Q(1,4))],['the diagonal’s squared distance is used',qm(x,Q(2))]]),
  ln:(x,p,r)=>'row averages ('+qs(x)+' + '+qs(x)+' + 2 · '+qs(x)+')/4 = '+qs(x)+': G_ii = −½(0 − '+qs(x)+' − '+qs(x)+' + '+qs(x)+') = '+r});
sd('31·bio.vals','31·bio','link counts, sizes and gaps',()=>pick([pick([2,3,4,5,6,8,10]),pick([16,36,64,100,144,48]),pick([10,12,16,20,24,30,58]),pick([1,2,3,4,5,6,7,8])]));
//@st
SING['links of a protein chain']='link of a protein chain';
SING['ångströms']='ångström';
/* contact-table: links of a coil or of a stretched chain to the length it reaches, 1.5 Å a link coiled, 3.3 Å stretched */
T('31·bio.rise','31·bio','links of a protein chain','ångströms','the contact-table technique',
  q=>{ if(q.v.q!==1||q.v.p<1||q.v.p>300) return null; const c=pk([['coil',Q(3,2)],['stretched',Q(33,10)]]); return {sub:c[0],k:c[1]}; },
  p=>'those links form one '+(p.sub==='coil'?'coil of the chain, which rises 1.5 ångströms a link along its axis':'stretched stretch of the chain, which gains 3.3 ångströms a link')+', while neighbours along the chain lie 3.8 ångströms apart: find how far '+(p.sub==='coil'?'the coil rises':'the stretch reaches')+' in ångströms',
  (p,x)=>qm(x,p.k),
  (p,x)=>[[qm(x,Q(19,5)),'the 3.8 ångströms between neighbours along the chain is taken as the gain a link'],[qm(x,p.sub==='coil'?Q(33,10):Q(3,2)),'the gain a link of the other form is used'],[qd(x,p.k),'the links are divided by the gain a link']]);
/* contact-table: turns of a coil to its rise, 3.6 links a turn at 1.5 Å a link */
T('31·bio.pitch','31·bio','turns','ångströms','the contact-table technique',
  q=>q.v.p>0&&q.v.q<=4&&q.v.p<=200*q.v.q?{}:null,
  ()=>'those are the turns of one coil of a protein chain, which winds about 3.6 links to a turn and rises 1.5 ångströms a link: find how far the coil rises in ångströms',
  (p,x)=>qm(x,Q(27,5)),
  (p,x)=>[[qm(x,Q(18,5)),'the links a turn are given, not the rise'],[qm(x,Q(3,2)),'one turn is taken as one link'],[qd(qm(x,Q(3,2)),Q(18,5)),'the rise a link is divided by the links a turn']]);
/* best-turn: nanometres to ångströms, the unit of the root gap, ten ångströms a nanometre (walked one way only: the way back
   from ångströms was never dealt in tests) */
T('31·bio.nm','31·bio','nanometres','ångströms','the best-turn technique',
  (q,c)=>q.v.p>0&&q.v.p<=60*q.v.q?{}:null,
  ()=>'that length is to be set beside the gaps of a protein model, which are given in ångströms, and one nanometre is ten ångströms: find the length in ångströms',
  (p,x)=>qm(x,Q(10)),
  (p,x)=>[[qm(x,Q(1,10)),'the length is divided by ten, not multiplied'],[qm(x,Q(100)),'a nanometre is taken as a hundred ångströms'],[qm(x,Q(1000)),'an ångström is taken as a picometre']]);
//@src
S('31·bio.s_coil','31·bio','links of a protein chain','a stretch of a protein model',()=>{ const n=pk([8,10,12,14,16,18,20,24,30,36]), w=pk(WHO); return {v:Q(n),story:w+' counts the links of one stretch of a protein model at '+AT()+': '+n+' links.'}; });
S('31·bio.s_gap','31·bio','ångströms','two protein models laid together',()=>{ const n=pk([3,4,6,8,10,15,20,25,30,40,50,60,80]), w=pk(WHO); return {v:Q(n),story:w+' lays a computed protein model on a measured one at '+AT()+' and reads how far apart two marked atoms lie: '+n+' ångströms.'}; });
S('31·bio.s_turns','31·bio','turns','a coil in a protein model',()=>{ const n=pk([2,3,4,5,10,15,20]), w=pk(WHO); return {v:Q(n),story:w+' counts the turns of one coil in a protein model at '+AT()+': '+n+' turns.'}; });
