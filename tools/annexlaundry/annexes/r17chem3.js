/* 17·chem3 How Many Protons Does an Acid Give up at Each pH? (chemistry, rung 17). Techniques: share, log-chart, salt, dilution-law,
   pure-water, levelling, solvent-split. Numbers only from the page: marks 6.35 and 10.33, the middle form peaking at their mean (glycine
   (2.34 + 9.60)/2); a weak acid's pH where the lines cross, (mark − log c)/2 (4.74 at 0.01 mol/L, 3.37); a salt's pH 7 + (mark + log c)/2
   (8.72); K = α²c/(1 − α); an acidity reading of mark plus log of the ratio (−1.0 and 1/10 give −2.0); ammonia's ion product 10⁻³³, neutral
   at half of 33. Other marks, strengths, split shares and ratios are made-up cases, kept to whole and half units so the logs come out exact.
   No link: the pure-water technique turns 10⁻⁷ mol/L and the ions' shares into 18.2 million ohm centimetres, past what a link's numbers
   carry and not exact. */
//@nl
const W_r17chem3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* share: a middle form peaks midway between its two marks */
nl('17·chem3.peak',{cite:'the share technique',mk:()=>({d:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a two-step acid has its first mark at '+nm+' and its second '+p.d+' units higher; give the pH where the middle form’s share is greatest',
  f:(x,p)=>qpos(x)&&qlt(x,Q(12))?qa(x,Q(p.d,2)):null,
  w:(x,p)=>W_r17chem3(qa(x,Q(p.d,2)),[['the second mark is given',qa(x,Q(p.d))],['the first mark is given',x],['the two marks’ gap is halved and taken as the pH',Q(p.d,2)],['the sum of the marks is not halved',qa(qm(x,Q(2)),Q(p.d))]]),
  ln:(x,p,r)=>'(' +qs(x)+' + '+qs(qa(x,Q(p.d)))+') ÷ 2 = '+r});
/* log-chart: a weak acid alone; [H⁺] = [A⁻] where the lines of slope −1 and +1 cross, pH = (mark − log c) ÷ 2 */
nl('17·chem3.weak',{cite:'the log-chart technique',mk:()=>({m:pick([1,2,3])}),
  say:(p,x,nm)=>'a weak acid of mark '+nm+' is dissolved alone at 10 to the −'+p.m+' mol/L; on the chart of logs, read the pH where the line of hydrogen ions crosses the line of its charged form',
  f:(x,p)=>qpos(x)&&qlt(Q(p.m+1),x)&&qlt(qa(x,Q(p.m)),Q(14))?qd(qa(x,Q(p.m)),Q(2)):null,
  w:(x,p)=>W_r17chem3(qd(qa(x,Q(p.m)),Q(2)),[['the strength’s log is taken as the pH, as for a strong acid',Q(p.m)],['the mark is taken as the pH',x],['the sum is not halved',qa(x,Q(p.m))],['the strength’s log is taken off, not added',qd(qsub(x,Q(p.m)),Q(2))]]),
  ln:(x,p,r)=>'−pH = −'+qs(x)+' − '+p.m+' + pH, so pH = ('+qs(x)+' + '+p.m+') ÷ 2 = '+r});
/* salt: the ion of a weak acid is a weak base; pH = 7 + (mark − m) ÷ 2 at 10 to the −m mol/L */
nl('17·chem3.salt',{cite:'the salt technique',mk:()=>({m:pick([1,2,3])}),
  say:(p,x,nm)=>'the salt of a weak acid of mark '+nm+' is dissolved alone at 10 to the −'+p.m+' mol/L, its ion a weak base with constant water’s ion product over the acid’s; give its pH',
  f:(x,p)=>qpos(x)&&qlt(Q(p.m+1),x)&&qlt(x,Q(14))?qa(Q(7),qd(qsub(x,Q(p.m)),Q(2))):null,
  w:(x,p)=>W_r17chem3(qa(Q(7),qd(qsub(x,Q(p.m)),Q(2))),[['a salt dissolved alone is taken to be neutral',Q(7)],['the ion is solved as if it were the acid',qd(qa(x,Q(p.m)),Q(2))],['the pOH is given, not the pH',qsub(Q(7),qd(qsub(x,Q(p.m)),Q(2)))],['the half is left off',qa(Q(7),qsub(x,Q(p.m)))]]),
  ln:(x,p,r)=>'pOH = (14 − '+qs(x)+' + '+p.m+') ÷ 2, pH = 14 − pOH = '+r});
/* levelling: the acidity reading is the indicator's mark plus the log of its uncharged over charged form */
nl('17·chem3.acidity',{cite:'the levelling technique',mk:()=>({k:pick([1,2,-1])}),
  say:(p,x,nm)=>'an indicator whose charged form has mark '+nm+' shows its uncharged form at '+(p.k===1?'10 times':p.k===2?'100 times':'a tenth of')+' its charged form, by colour; give the acidity reading',
  f:(x,p)=>qpos(x)&&qlt(x,Q(30))&&qlt(Q(-p.k),x)?qa(x,Q(p.k)):null,
  w:(x,p)=>W_r17chem3(qa(x,Q(p.k)),[['the ratio is put the wrong way up',qsub(x,Q(p.k))],['the log of the ratio is dropped',x],['the ratio itself is added, not its log',qa(x,p.k===1?Q(10):p.k===2?Q(100):Q(1,10))]]),
  ln:(x,p,r)=>qs(x)+' + log '+(p.k===1?'10':p.k===2?'100':'(1/10)')+' = '+r});
/* solvent-split: a solvent's own ion product 10 to the −n; its window is n units wide and neutral sits at half of it */
nl('17·chem3.neutral',{cite:'the solvent-split technique',mk:()=>({}),
  say:(p,x,nm)=>'a liquid splits itself into its two charged forms with an ion product of 10 to the −'+nm+'; give the reading, minus the log of its positive form, at which it is neutral',
  f:x=>{ const n=wh(x); return n&&n>=4&&n<=60?Q(n,2):null; },
  w:x=>W_r17chem3(Q(x.p,2),[['the whole window is taken as neutral',x],['water’s neutral 7 is used for every liquid',Q(7)],['the window is halved twice',Q(x.p,4)],['the power of ten is doubled, not halved',Q(2*x.p)]]),
  ln:(x,p,r)=>qs(x)+' ÷ 2 = '+r});
sd('17·chem3.marks','17·chem3','marks and ion products',()=>pick([pick([4,5,6,9,10,Q(9,2),Q(19,2),Q(11,2)]),pick([14,33,28,16,20])]));
//@st
const SI_r17chem3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r17chem3=v=>nice(v)&&SI_r17chem3(v);
const V_r17chem3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r17chem3(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
SING['millimoles a litre']=SING['millimoles a litre']||'millimole a litre';
/* dilution-law: a weak acid's strength to its acid constant, α²c over 1 − α, α its split share from conductance */
T('17·chem3.dilute','17·chem3','millimoles a litre','millimoles a litre','the dilution-law technique',
  (q,c)=>{ if(!(qf(q.v)<=2000)) return null; const a=pk([Q(1,10),Q(1,5),Q(1,2),Q(1,4),Q(1,3),Q(1,20)].filter(a=>OK_r17chem3(qd(qm(qm(a,a),q.v),qa(Q(1),qn(a)))))); return a?{a}:null; },
  p=>'that is the strength of a weak acid in water, and its conductance per mole is '+qs(p.a)+' of the full value its ions would carry fully split, so that share has split: find its acid constant, α²c over 1 − α, in millimoles a litre',
  (p,x)=>qd(qm(qm(p.a,p.a),x),qa(Q(1),qn(p.a))),
  (p,x)=>V_r17chem3(qd(qm(qm(p.a,p.a),x),qa(Q(1),qn(p.a))),[[qm(p.a,x),'the constant is taken as αc'],[qm(qm(p.a,p.a),x),'the unsplit share 1 − α is left out'],[qd(qm(p.a,x),qa(Q(1),qn(p.a))),'the split share is not squared'],[qd(qm(qm(p.a,p.a),x),qa(Q(1),p.a)),'1 + α is used below the line']]));
//@src
S('17·chem3.s_acid','17·chem3','millimoles a litre','a weak acid made up',()=>{ const n=pk([10,20,40,60,90,100,120,190]), w=pk(WHO); return {v:Q(n),story:w+' makes up a weak acid in water at '+AT()+' to '+n+' millimoles a litre.'}; });
