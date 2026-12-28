/* 17·bio10 How Hard Do Molecules Hold On and Let Go? (cells, rung 17). Techniques: per-atom, lock-rate, melt-shift, V, progress,
   two-clock, pairing. Numbers only from the page: each tenfold drop in holding level worth the same energy, a small piece of 12 heavy atoms
   at a thousandth (3 tenfold steps) against 40 atoms at a hundred-millionth (8 steps), grown to 32 atoms; a top locking rate of 0.20 a minute
   and a holding level of 10 μmol/L, so 1/k = 5 + 50/b (b = 10 gives 10 minutes); a melting point of 52 °C, read where the S rises fastest;
   the settling rate is the sum of folding and unfolding rates; folding slower by 2 and the balance weaker by 2 × 8 = 16 give 1/4; an antidote
   at 4 times the poison, half-lives 20 and 180 minutes, crossing at 45; share single 1/(1 + kc₀t), a half at c₀t = 1/k, 0.9 at 1/9, 0.1 at 9.
   Other atom counts, rates, factors, blockers and half-lives are made-up cases. Energies in kJ/mol need RT ln 10 ≈ 5.71, so the per-atom
   link counts in tenfold steps, which come out exact. */
//@nl
const W_r17bio10=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* per-atom: a small start that holds a tenfold steps tight with A heavy atoms, grown at its energy per atom until it holds n steps */
nl('17·bio10.grow',{cite:'the per-atom technique',mk:()=>pick([{a:3,A:12},{a:2,A:8},{a:4,A:12},{a:3,A:9},{a:5,A:15},{a:2,A:10},{a:4,A:16}]),
  say:(p,x,nm)=>'a small molecule with '+p.A+' heavy atoms holds '+p.a+' tenfold steps below one mole a litre, each tenfold step worth the same holding energy, and a large one holds '+nm+' tenfold steps below; give how many heavy atoms the small one could grow to, keeping its energy per atom, before it matched the large one',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.a&&n<=40&&(n*p.A)%p.a===0?Q(n*p.A/p.a):null; },
  w:(x,p)=>{ const n=wh(x); return W_r17bio10(Q(n*p.A/p.a),[['the energy per atom is turned over',Q(n*p.a,p.A)],['the large molecule’s steps are multiplied by the atoms without sharing',n*p.A],['the steps are taken as the atoms',n],['the small molecule’s atoms are kept as they are',p.A]]); },
  ln:(x,p,r)=>'per atom '+p.a+' ÷ '+p.A+' steps; atoms = '+qs(x)+' × '+p.A+' ÷ '+p.a+' = '+r});
/* V: the measured settling rate is the folding rate plus the unfolding rate */
nl('17·bio10.settle',{cite:'the V technique',mk:()=>({u:pick([Q(1),Q(2),Q(5),Q(10),Q(1,2),Q(1,4),Q(3)])}),
  say:(p,x,nm)=>'at one urea strength a small protein folds at a rate of '+nm+' a second and unfolds at '+qs(p.u)+' a second; give the rate, per second, at which its unfolded share settles',
  f:(x,p)=>qpos(x)&&qlt(x,Q(500))?qa(x,p.u):null,
  w:(x,p)=>W_r17bio10(qa(x,p.u),[['the folding rate alone is taken as the settling rate',x],['the unfolding rate alone is taken',p.u],['the two rates are multiplied',qm(x,p.u)],['the smaller rate is taken from the larger',qlt(p.u,x)?qsub(x,p.u):qsub(p.u,x)]]),
  ln:(x,p,r)=>'settling rate = k_f + k_u = '+qs(x)+' + '+qs(p.u)+' = '+r});
/* V: the arms of a V-plot, in tenfold steps, cross where the gap between them is closed */
nl('17·bio10.cross',{cite:'the V technique',mk:()=>pick([{f:1,u:1},{f:2,u:1},{f:1,u:2},{f:1,u:3},{f:3,u:1}]),
  say:(p,x,nm)=>'with no urea a protein folds '+nm+' tenfold steps faster than it unfolds; each unit of urea strength takes the folding rate down '+p.f+' tenfold step'+(p.f===1?'':'s')+' and the unfolding rate up '+p.u+'; give the urea strength where the two arms of the V cross, half folded',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=40?Q(n,p.f+p.u):null; },
  w:(x,p)=>{ const n=wh(x); return W_r17bio10(Q(n,p.f+p.u),[['only the folding arm is taken to move',Q(n,p.f)],['only the unfolding arm is taken to move',Q(n,p.u)],['the gap is multiplied by the slopes, not divided',n*(p.f+p.u)],['the gap is halved whatever the slopes',Q(n,2)]]); },
  ln:(x,p,r)=>'the gap closes '+p.f+' + '+p.u+' steps a unit: '+qs(x)+' ÷ '+(p.f+p.u)+' = '+r});
/* progress: the change in the log of the folding rate over the change in the log of the balance */
const L2_r17bio10=n=>{ let k=0; while(n>1&&n%2===0){ n/=2; k++; } return n===1?k:null; };
nl('17·bio10.phi',{cite:'the progress technique',mk:()=>({u:pick([1,2,4,8,16])}),
  say:(p,x,nm)=>'changing one building block slows a protein’s folding by a factor of '+nm+' and speeds its unfolding by a factor of '+p.u+', so the balance is weakened by both; give the fold-progress ratio',
  f:(x,p)=>{ const n=wh(x); const a=n&&n>=2&&n<=64?L2_r17bio10(n):null; const b=L2_r17bio10(p.u); return a&&b!==null?Q(a,a+b):null; },
  w:(x,p)=>{ const a=L2_r17bio10(wh(x)), b=L2_r17bio10(p.u); return W_r17bio10(Q(a,a+b),[['the factors are divided, not their logs',Q(1,p.u)],['the ratio is turned over',Q(a+b,a)],['the unfolding change is put on top',b>0?Q(b,a+b):null],['the folding change is set against the unfolding change alone',b>0?Q(a,b):null]]); },
  ln:(x,p,r)=>'ln '+qs(x)+' ÷ ln('+qs(x)+' × '+p.u+') = '+L2_r17bio10(wh(x))+' ln 2 ÷ '+(L2_r17bio10(wh(x))+L2_r17bio10(p.u))+' ln 2 = '+r});
/* pairing: the share still single is 1/(1 + kc₀t), with the meeting product counted in units of 1/k */
nl('17·bio10.single',{cite:'the pairing technique',mk:()=>({}),
  say:(p,x,nm)=>'chopped DNA pairs by second-order meeting and is half paired at a meeting product of 1/k; give the share still single when the meeting product is '+nm+' times 1/k',
  f:x=>qpos(x)&&qlt(x,Q(100))?qi(qa(Q(1),x)):null,
  w:x=>{ const n=wh(x); return W_r17bio10(qi(qa(Q(1),x)),[['the share paired is given',qd(x,qa(Q(1),x))],['the 1 is left out of the bottom',qi(x)],['the pairing is taken as first-order, halving at each 1/k',n&&n>=1&&n<=3?Q(1,Math.pow(2,n)):null],['the meeting product is taken as the share',x]]); },
  ln:(x,p,r)=>'share single = 1/(1 + '+qs(x)+') = '+r});
sd('17·bio10.counts','17·bio10','tenfold steps, rates and factors',()=>pick([pick([2,4,8,16,32]),pick([3,5,6,8,9,10,12]),pick([1,Q(1,3),Q(1,2),Q(1,9),9,3])]));
//@st
const F_r17bio10=a=>a.p/a.q;
const SI_r17bio10=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r17bio10=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r17bio10(v);
const V_r17bio10=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17bio10(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const D_r17bio10=v=>{ for(let k=0;k<=4;k++){ const n=v.p*Math.pow(10,k); if(n%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
const T0_r17bio10=T;
{ /* stations dealt only when three slips survive */
const T=(id,step,i,o,cite,mk,say,f,w,ex)=>T0_r17bio10(id,step,i,o,cite,mk.length>1?(q,c)=>{ const p=mk(q,c); return p&&w(p,q.v).length>=3?p:null; }:q=>{ const p=mk(q); return p&&w(p,q.v).length>=3?p:null; },say,f,w,ex);
/* lock-rate: a blocker level to the mean minutes before an enzyme is locked, 1/k = 1/k_max + (K/k_max)/b */
T('17·bio10.lock','17·bio10','μmol/L','minutes','the lock-rate technique',
  (q,c)=>{ if(!OK_r17bio10(q.v)||F_r17bio10(q.v)<1||F_r17bio10(q.v)>400) return null; const m=pk([[5,10],[4,20],[10,5],[5,20],[8,10]].filter(([t,K])=>OK_r17bio10(qa(Q(t),qd(Q(t*K),q.v))))); return m?{t:m[0],K:m[1]}:null; },
  p=>'that is the level of a one-way blocker over an enzyme; it locks enzymes at a top rate of 1/'+p.t+' a minute and reaches half of that at a holding level of '+p.K+' μmol/L, so on the reciprocal plot 1/k = '+p.t+' + '+(p.t*p.K)+' ÷ the level: find 1/k, the mean minutes an enzyme stays active',
  (p,x)=>qa(Q(p.t),qd(Q(p.t*p.K),x)),
  (p,x)=>V_r17bio10(qa(Q(p.t),qd(Q(p.t*p.K),x)),[[qd(Q(p.t*p.K),x),'the start of the line, 1 over the top rate, is left off'],[Q(p.t),'the blocker is taken to fill the pocket, so the top rate is used'],[qa(Q(p.t),qd(qm(Q(p.t),x),Q(p.K))),'the level and the holding level are swapped'],[qm(Q(p.t*p.K),x),'the level is multiplied in, not divided']]));
/* two-clock: an antidote's half-life to the minutes until free poison appears, log₂ of the ratio over the difference of the decay rates */
T('17·bio10.timer','17·bio10','minutes','minutes','the two-clock technique',
  (q,c)=>{ if(!OK_r17bio10(q.v)||F_r17bio10(q.v)<2||F_r17bio10(q.v)>120) return null; const m=pk([[9,2],[9,1],[3,1],[5,2],[3,2],[5,1],[9,3],[5,3]].filter(([m,n])=>OK_r17bio10(qm(q.v,Q(n*m,m-1)))&&OK_r17bio10(qm(q.v,Q(m))))); return m?{m:m[0],n:m[1],r:Math.pow(2,m[1])}:null; },
  p=>'that is the half-life of a short-lived antidote made one to one with a poison whose half-life is '+p.m+' times as long; when a cell loses the plasmid the antidote stands at '+p.r+' times the poison, and free poison appears once the antidote’s faster decay brings it below the poison: find when, in minutes',
  (p,x)=>qm(x,Q(p.n*p.m,p.m-1)),
  (p,x)=>V_r17bio10(qm(x,Q(p.n*p.m,p.m-1)),[[qm(x,Q(p.n)),'the poison is taken not to decay at all'],[qm(x,Q(p.r*p.m,p.m-1)),'the starting ratio is used, not its log to base 2'],[qm(x,Q(p.n*p.m,p.m+1)),'the decay rates are added, not taken apart'],[qm(x,Q(p.n*p.m)),'the poison’s half-life is used alone']]));
}
//@src
S('17·bio10.s_block','17·bio10','μmol/L','a blocker in an assay',()=>{ const n=pk([5,10,20,40,25,50]), w=pk(WHO); return {v:Q(n),story:w+' mixes a one-way blocker into an enzyme assay at '+AT()+' at a level of '+n+' micromoles a litre.'}; });
S('17·bio10.s_anti','17·bio10','minutes','an antidote’s half-life',()=>{ const n=pk([10,15,20,30,40]), w=pk(WHO); return {v:Q(n),story:w+' reads in a paper at '+AT()+' that a plasmid’s antidote has a half-life of '+n+' minutes.'}; });
//@rg
/* melt-shift: the melting point is read at the middle of the dye's S-curve, where it rises fastest */
K({id:'17·bio10.melt',step:'17·bio10',title:'a protein’s melting point',make(){
  const Tm=pk([46,48,50,52,54,56,58,60]), w=pk([2,3]), f=T=>1/(1+Math.exp(-(T-Tm)/w));
  const right=String(Tm), o=four(right,[String(Tm-3*w),String(Tm+3*w),String(Tm-2*w),String(Tm+2*w)]); if(!o) return null;
  return card(this,{ix:Tm+'/'+w,fig:plot({x:[36,72],y:[0,1],sx:4,sy:0.25,ly:1,xl:'temperature, °C',yl:'glow, share of its greatest',parts:[{t:'fn',f,from:36,to:72,n:120}]},'the glow of a dye against temperature as a protein unfolds'),
    ask:'The curve is the glow of a dye as a protein is warmed, read as a share of its greatest. What is the protein’s melting point, in °C?',right,opts:o,
    why:'Melt-shift technique: the melting point is where the protein is half unfolded, the middle of the S, where the glow rises fastest: '+right+' °C. '+(Tm-3*w)+' °C is only where the glow first starts to rise, and '+(Tm+3*w)+' °C is near the top.'}); }});
