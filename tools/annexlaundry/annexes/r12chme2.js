/* 12·chme2 How Are a Mixture's Gas and Liquid Properties Predicted? (chemical engineering, rung 12). Techniques: like-minded,
   two-ends, two-corrections, cubic, pretend-substance. Numbers only from the page: each part pushes with its share times its pure push,
   the pushes add, a part's vapour share is its push over the whole; pure pushes of benzene 136.1, 156.9, 180.0 and toluene 54.2, 63.6,
   74.2 kPa; oxygen's own push 21 kPa over water, the dissolved share in proportion to it; the pull term grows as the crowd squared;
   a root trapped and the trap halved at its middle; end temperatures of methane, ethane and propane about 191, 305 and 370 K, blended
   by share. Other shares, whole pushes and stripper pushes are cases.
   No link on the corrected law's constants a and b: they need the gas constant and the end point, with no exact small answer. */
//@nl
const W3_r12chme2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* two-ends: a thin dissolved gas is held in proportion to its own push above the liquid, so a stripper lowers it in the same ratio */
nl('12·chme2.strip',{cite:'the two-ends technique',mk:()=>({p:pick([3,7,14])}),
  say:(p,x,nm)=>'water under air, where oxygen’s own push is 21 kPa, holds '+nm+' mg of oxygen a litre; in a stripper oxygen’s own push above the water falls to '+p.p+' kPa; give the dissolved oxygen then, in mg a litre',
  f:(x,p)=>qpos(x)?qm(x,Q(p.p,21)):null,
  w:(x,p)=>W3_r12chme2(qm(x,Q(p.p,21)),[['the dissolved oxygen is taken to stay, as the whole pressure above it is unchanged',x],['the ratio of the pushes is turned over',qm(x,Q(21,p.p))],['the fall in push is taken off the milligrams',qsub(x,Q(21-p.p))]]),
  ln:(x,p,r)=>qs(x)+' × '+p.p+' ÷ 21 = '+r});
/* cubic: a root trapped between two values; the next test is at the middle of the trap */
nl('12·chme2.mid',{cite:'the cubic technique',mk:()=>pick([{w:Q(1),t:'1'},{w:Q(1,2),t:'1/2'},{w:Q(1,4),t:'1/4'}]),
  say:(p,x,nm)=>'a root of a cubic in the squeeze factor is trapped between '+nm+' and a value '+p.t+' higher, the cubic’s signs differing at the two; give the next value to test, the middle of the trap',
  f:(x,p)=>qpos(x)?qa(x,qd(p.w,Q(2))):null,
  w:(x,p)=>W3_r12chme2(qa(x,qd(p.w,Q(2))),[['the far end is tested again',qa(x,p.w)],['the trap is halved twice',qa(x,qd(p.w,Q(4)))],['the low end and the width are averaged',qd(qa(x,p.w),Q(2))]]),
  ln:(x,p,r)=>qs(x)+' + '+qs(qd(p.w,Q(2)))+' = '+r});
sd('12·chme2.counts','12·chme2','dissolved oxygen in mg a litre, and the low ends of traps',()=>pick([pick([6,7,8,9,12]),pick([Q(1,2),Q(3,4),Q(5,8),Q(7,8),Q(1)])]));
//@st
const SI_r12chme2=(v,e,lo,hi)=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(let E=lo;E<=hi;E+=3){ const k=e-E+1; let n=v.p, d=v.q; if(k>=0) n*=Math.pow(10,k); else d*=Math.pow(10,-k); if(n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const V3_r12chme2=(r,c,si)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||o.some(z=>qe(z[0],v))||(si&&!si(v))) continue; o.push([v,why]); } return o.slice(0,3); };
const kPa_r12chme2=v=>SI_r12chme2(v,3,-3,9), qlt0_r12chme2=(a,b)=>a.p*b.q<b.p*a.q;
/* like-minded: a part's pure vapour push to its push in the mix, times its share of the liquid's molecules */
T('12·chme2.share','12·chme2','kilopascals','kilopascals','the like-minded technique',
  q=>{ const s=pk([[Q(2,5),'4 in 10'],[Q(3,5),'6 in 10'],[Q(1,2),'1 in 2'],[Q(1,4),'1 in 4'],[Q(3,4),'3 in 4']].filter(s=>kPa_r12chme2(qm(q.v,s[0])))); return s?{s:s[0],t:s[1]}:null; },
  p=>'that is the pure vapour push of a liquid at some temperature, and in a mix of alike molecules it makes up '+p.t+' of the liquid’s molecules: find its push in the mix, in kilopascals',
  (p,x)=>qm(x,p.s),
  (p,x)=>V3_r12chme2(qm(x,p.s),[[x,'the pure push is used, the share left out'],[qm(x,qa(Q(1),qn(p.s))),'the other part’s share is used'],[qd(x,p.s),'the push is divided by the share']],kPa_r12chme2));
/* like-minded: a part's push to its share of the vapour, in per cent of the whole push */
T('12·chme2.vapour','12·chme2','kilopascals','percent','the like-minded technique',
  (q,c)=>{ const P=pk([80,100,120,150,200,250].filter(P=>qlt0_r12chme2(q.v,Q(P))&&nice(qm(q.v,Q(100,P))))); return P?{P}:null; },
  p=>'that is one part’s push in a boiling mix of alike molecules whose whole push is '+p.P+' kPa, and each part’s share of the vapour is its push over the whole: find its share of the vapour, in per cent',
  (p,x)=>qm(x,Q(100,p.P)),
  (p,x)=>V3_r12chme2(qm(x,Q(100,p.P)),[[qm(qa(Q(p.P),qn(x)),Q(100,p.P)),'the other part’s share is given'],[qd(Q(100*p.P),x),'the whole is put over the part'],[qd(x,Q(p.P)),'the share is left as a fraction, not turned into per cent']]));
/* two-corrections: the pressure lost to the pull between molecules grows as the crowd squared */
T('12·chme2.pull','12·chme2','kilopascals','kilopascals','the two-corrections technique',
  q=>{ const k=pk([2,3].filter(k=>kPa_r12chme2(qm(q.v,Q(k*k))))); return k?{k}:null; },
  p=>'that is the pressure a gas loses to the pull between its molecules, and the gas is squeezed into a '+(p.k===2?'half':'third')+' of the room, so its crowd is '+p.k+' times as dense: find the pressure lost now, in kilopascals',
  (p,x)=>qm(x,Q(p.k*p.k)),
  (p,x)=>V3_r12chme2(qm(x,Q(p.k*p.k)),[[qm(x,Q(p.k)),'the loss is taken to grow as the crowd, not its square'],[qm(x,Q(p.k*p.k*p.k)),'the crowd is cubed'],[qd(x,Q(p.k*p.k)),'the loss is taken to fall as the gas is squeezed']],kPa_r12chme2));
/* pretend-substance: an end temperature to a mix's pretend end temperature, each part's value weighted by its share */
T('12·chme2.blend','12·chme2','kelvin','kelvin','the pretend-substance technique',
  (q,c)=>{ if(q.v.q!==1||qf(q.v)>600) return null; const s=pk([[Q(1,2),'1 in 2'],[Q(3,4),'3 in 4'],[Q(4,5),'4 in 5'],[Q(9,10),'9 in 10']]), T2=pk([191,305,370].filter(t=>t!==q.v.p)); const v=qa(qm(q.v,s[0]),qm(Q(T2),qa(Q(1),qn(s[0])))); return nice(v)?{s:s[0],t:s[1],T2}:null; },
  p=>'that is the end temperature of a gas that makes up '+p.t+' of a mix’s molecules, the rest a gas whose end temperature is '+p.T2+' K; the mix’s pretend end temperature weights each part’s by its share: find it, in kelvin',
  (p,x)=>qa(qm(x,p.s),qm(Q(p.T2),qa(Q(1),qn(p.s)))),
  (p,x)=>V3_r12chme2(qa(qm(x,p.s),qm(Q(p.T2),qa(Q(1),qn(p.s)))),[[qd(qa(x,Q(p.T2)),Q(2)),'the two are averaged, the shares left out'],[qm(x,p.s),'the other part is left out'],[qa(qm(Q(p.T2),p.s),qm(x,qa(Q(1),qn(p.s)))),'the shares are swapped'],[qa(x,Q(p.T2)),'the two are added']]));
//@src
S('12·chme2.s_pure','12·chme2','kilopascals','a pure vapour push from a table',()=>{ const c=pk([['benzene',90,1361],['benzene',95,1569],['benzene',100,1800],['toluene',90,542],['toluene',95,636],['toluene',100,742]]), w=pk(WHO); return {v:Q(c[2],10),story:w+' reads from a table at '+AT()+' that pure '+c[0]+' at '+c[1]+' °C pushes '+(c[2]/10).toFixed(1)+' kilopascals.'}; });
S('12·chme2.s_end','12·chme2','kelvin','an end temperature from a table',()=>{ const c=pk([['methane',191],['ethane',305],['propane',370]]), w=pk(WHO); return {v:Q(c[1]),story:w+' reads from a table at '+AT()+' that '+c[0]+'’s end temperature is about '+c[1]+' kelvin.'}; });
