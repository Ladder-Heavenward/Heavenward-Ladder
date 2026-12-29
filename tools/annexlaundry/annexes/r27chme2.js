/* 27·chme2 Which Valve Should Control Which Reading? (chemical engineering, rung 27). Techniques: open-and-closed, ratio-grid,
   pairing-rule, column-scheme, two-ends, step-list, planning.
   Numbers from the page: a blender mixes a stream at half strength with water to send out 10 m³/h at a tenth strength, 2 of strong
   and 8 of water; gains 1, 1, 0.04 and −0.01; open 1 and closed 5, so a pairing ratio of 0.2, and 0.8 for the other pair; the
   ratio λ₁₁ = k₁₁k₂₂ over the determinant, every row of the ratio grid adding to 1; the split D/F = (z − x_B) over (x_D − x_B);
   the step list 0.2, 0.5, 0.8, 0.9, 1.0 with a move of 2 one minute old; target 3.0, free future 1.8, share 0.8, move 1.5.
   Other gains, purities and strengths are made-up cases.
   No link: the pairing-rule technique picks pairs by the sign and size of a ratio, a verdict rather than an amount; the two-ends
   technique is the ratio-grid sum on a column's gains (2.01 and −1.01), already linked. */
//@nl
const W_r27chme2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r27chme2=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* ratio-grid: λ₁₁ = k₁₁k₂₂ over k₁₁k₂₂ − k₁₂k₂₁, with k₂₁ negative so the determinant is a sum */
nl('27·chme2.ratio',{cite:'the ratio-grid technique',mk:()=>{ const c=pick([[1,1,4],[1,1,1],[2,1,3],[1,2,1],[3,1,2],[1,3,1]]); return {a:c[0],b:c[1],c:c[2]}; },
  say:(p,x,nm)=>'a two-by-two grid of steady gains has k₁₁ = '+p.a+', k₁₂ = '+p.b+', k₂₁ = −'+p.c+' and k₂₂ equal to '+nm+'; give the pairing ratio λ₁₁, which is k₁₁k₂₂ over the determinant k₁₁k₂₂ − k₁₂k₂₁',
  f:(x,p)=>x.p>0?G_r27chme2(qd(qm(Q(p.a),x),qa(qm(Q(p.a),x),Q(p.b*p.c)))):null,
  w:(x,p)=>{ const ax=qm(Q(p.a),x), d=qa(ax,Q(p.b*p.c)), m=qsub(ax,Q(p.b*p.c)); return W_r27chme2(qd(ax,d),[['the minus sign of k₂₁ is lost, so k₁₂k₂₁ is taken off',m.p>0?qd(ax,m):null],['the other ratio of the row, 1 − λ₁₁, is given',qd(Q(p.b*p.c),d)],['the determinant is left out, so the ratio is the product of the paired gains',ax],['k₂₂ is left out of the top',qd(Q(p.a),d)]]); },
  ln:(x,p,r)=>'λ₁₁ = '+p.a+' · '+qs(x)+' ÷ ('+p.a+' · '+qs(x)+' + '+p.b+' · '+p.c+') = '+r});
/* ratio-grid: every row of the ratio grid adds to 1, so in a two-by-two grid λ₁₂ = 1 − λ₁₁ */
nl('27·chme2.rowsum',{cite:'the ratio-grid technique',mk:()=>({}),
  say:(p,x,nm)=>'in a two-by-two grid of pairing ratios, λ₁₁ is '+nm+', a value between 0 and 1; every row and every column adds to 1: give λ₁₂, the other ratio in its row',
  f:x=>x.p>0&&x.p<x.q?G_r27chme2(qsub(Q(1),x)):null,
  w:x=>W_r27chme2(qsub(Q(1),x),[['the ratio is copied along the row, as if the grid were all the same',x],['the ratio is turned upside down',qd(Q(1),x)],['the ratio is added to 1, not taken from it',qa(Q(1),x)],['the row is taken to add to 2',qsub(Q(2),x)]]),
  ln:(x,p,r)=>'λ₁₂ = 1 − λ₁₁ = 1 − '+qs(x)+' = '+r});
/* open-and-closed: the pairing ratio is open over closed, so the closed gain is the open gain over the ratio */
nl('27·chme2.closed',{cite:'the open-and-closed technique',mk:()=>({r:pick([Q(1,5),Q(4,5),Q(1,2),Q(2),Q(5,4),Q(2,3)])}),
  say:(p,x,nm)=>'a loop’s gain with every other loop open is '+nm+', and its pairing ratio, open gain over closed gain, is '+qs(p.r)+'; give its gain with the other loops closed and holding their readings',
  f:(x,p)=>x.p>0?G_r27chme2(qd(x,p.r)):null,
  w:(x,p)=>W_r27chme2(qd(x,p.r),[['the open gain is multiplied by the ratio',qm(x,p.r)],['the ratio is taken as closed over open, so it is divided by the gain',qd(p.r,x)],['the other loops are taken to leave the gain alone',x]]),
  ln:(x,p,r)=>'closed = open ÷ λ = '+qs(x)+' ÷ '+qs(p.r)+' = '+r});
/* step-list: a move made a minute ago, read k minutes from now, is scaled by the step list's entry at age k + 1 */
nl('27·chme2.free',{cite:'the step-list technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'a reading’s step list for one valve is 0.2, 0.5, 0.8, 0.9, 1.0 at minutes 1 to 5 after a unit step, and the valve was moved by '+nm+' a minute ago, with no move since; give the reading’s free future '+p.k+' minute'+(p.k===1?'':'s')+' from now',
  f:(x,p)=>x.p>0?G_r27chme2(qm(x,[Q(1,5),Q(1,2),Q(4,5),Q(9,10),Q(1)][p.k])):null,
  w:(x,p)=>{ const s=[Q(1,5),Q(1,2),Q(4,5),Q(9,10),Q(1)]; return W_r27chme2(qm(x,s[p.k]),[['the move’s age is not added, so the list is read at minute '+p.k,qm(x,s[p.k-1])],['the list is read one minute too far on',qm(x,s[p.k+1])],['the step list is read for a unit move, the size forgotten',s[p.k]],['the reading is taken as settled already',x]]); },
  ln:(x,p,r)=>'age '+(p.k+1)+' minutes: '+qs(x)+' × '+['0.2','0.5','0.8','0.9','1.0'][p.k]+' = '+r});
/* planning: one move now puts the reading on target at one point: free + s·Δu = target */
nl('27·chme2.plan',{cite:'the planning technique',mk:()=>{ const c=pick([[Q(9,5),Q(4,5)],[Q(1),Q(1,2)],[Q(2),Q(4,5)],[Q(1,2),Q(1,2)],[Q(3,2),Q(9,10)]]); return {fr:c[0],s:c[1]}; },
  say:(p,x,nm)=>'a planning controller wants a reading at '+nm+' at one point ahead, where the free future is '+qs(p.fr)+' and a move made now reaches it through the step list’s entry '+qs(p.s)+'; give the one move that puts the reading on target there',
  f:(x,p)=>qlt(p.fr,x)?G_r27chme2(qd(qsub(x,p.fr),p.s)):null,
  w:(x,p)=>W_r27chme2(qd(qsub(x,p.fr),p.s),[['the free future is forgotten, so the whole target is divided by the share',qd(x,p.s)],['the gap is multiplied by the share, not divided',qm(qsub(x,p.fr),p.s)],['the gap itself is taken as the move',qsub(x,p.fr)]]),
  ln:(x,p,r)=>qs(p.fr)+' + '+qs(p.s)+' Δu = '+qs(x)+': Δu = ('+qs(x)+' − '+qs(p.fr)+') ÷ '+qs(p.s)+' = '+r});
sd('27·chme2.gains','27·chme2','gains, ratios, moves and targets',()=>pick([Q(1,5),Q(4,5),Q(1,2),Q(1),Q(2),Q(3),Q(4),Q(5),Q(1,4),Q(3,4),Q(5,2),Q(3,2)]));
//@st
const SI_r27chme2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r27chme2=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r27chme2(v);
const V_r27chme2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r27chme2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r27chme2=v=>v.p/v.q;
const S_r27chme2=(a,b)=>qa(a,qn(b));
/* open-and-closed: a blender's output to its strong stream, the strong share being the out strength over the strong strength */
const BL_r27chme2=[[Q(1,2),Q(1,10),'half','a tenth'],[Q(1,2),Q(1,4),'half','a quarter'],[Q(1,2),Q(1,5),'half','a fifth'],[Q(3,5),Q(1,5),'three fifths','a fifth']];
const WB_r27chme2=(x,c)=>{ const sh=qd(c[1],c[0]); return V_r27chme2(qm(x,sh),[[qm(x,qd(c[0],c[1])),'the strengths are divided the wrong way up'],[qm(x,c[1]),'only the out strength is used'],[qm(x,S_r27chme2(Q(1),sh)),'the water is given, not the strong stream']]); };
T('27·chme2.strong','27·chme2','cubic metres','cubic metres','the open-and-closed technique',
  q=>{ const v=F_r27chme2(q.v); if(v<1||v>5000) return null; const c=pk(BL_r27chme2.filter(c=>OK_r27chme2(qm(q.v,qd(c[1],c[0])))&&WB_r27chme2(q.v,c).length===3)); return c?{c}:null; },
  p=>'that is the volume a blender sends out at '+p.c[3]+' strength, mixed from a stream at '+p.c[2]+' strength and water; the strong stream’s share is the out strength over its own: find the strong stream in cubic metres',
  (p,x)=>qm(x,qd(p.c[1],p.c[0])),
  (p,x)=>WB_r27chme2(x,p.c));
/* column-scheme: the feed to the top product by the balance of the whole column, D/F = (z − x_B) over (x_D − x_B) */
const CS_r27chme2=[[Q(1,2),Q(9,10),Q(1,10)],[Q(2,5),Q(9,10),Q(1,10)],[Q(3,10),Q(9,10),Q(1,10)],[Q(3,5),Q(9,10),Q(1,10)],[Q(1,2),Q(19,20),Q(1,20)],[Q(1,3),Q(5,6),Q(1,6)]];
const DF_r27chme2=c=>qd(S_r27chme2(c[0],c[2]),S_r27chme2(c[1],c[2]));
const WC_r27chme2=(x,c)=>V_r27chme2(qm(x,DF_r27chme2(c)),[[qm(x,c[0]),'the feed’s light share is taken as the share drawn at the top'],[qm(x,qd(S_r27chme2(c[1],c[0]),S_r27chme2(c[1],c[2]))),'the foot’s share, (x_D − z) over (x_D − x_B), is given'],[qm(x,qd(S_r27chme2(c[0],c[2]),c[1])),'the foot purity is left out of the bottom'],[qm(x,qd(c[0],c[1])),'the light part is all taken to leave at the top']]);
T('27·chme2.top','27·chme2','moles','moles','the column-scheme technique',
  q=>{ const v=F_r27chme2(q.v); if(v<1||v>5000) return null; const c=pk(CS_r27chme2.filter(c=>OK_r27chme2(qm(q.v,DF_r27chme2(c)))&&WC_r27chme2(q.v,c).length===3)); return c?{c}:null; },
  p=>'that is the feed to a column, '+qs(p.c[0])+' of it the light part; the top product is '+qs(p.c[1])+' light and the foot product '+qs(p.c[2])+', and the balance of the whole column fixes the split, top over feed = (z − x_B) ÷ (x_D − x_B): find the moles drawn at the top',
  (p,x)=>qm(x,DF_r27chme2(p.c)),
  (p,x)=>WC_r27chme2(x,p.c));
//@src
S('27·chme2.s_blend','27·chme2','cubic metres','a blender’s batch',()=>{ const n=pk([10,20,40,50,100,200]), w=pk(WHO); return {v:Q(n),story:w+' logs a blender’s output for one batch at '+AT()+': '+n+' cubic metres.'}; });
S('27·chme2.s_feed','27·chme2','moles','the feed to a column',()=>{ const n=pk([100,200,400,500,800]), w=pk(WHO); return {v:Q(n),story:w+' meters the feed to a still at '+AT()+' over one run: '+n+' moles.'}; });
