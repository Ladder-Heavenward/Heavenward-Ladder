/* 4·bio2 How Does a Lab Tell One Germ From Another? (biology, rung 4: whole numbers, powers as the page uses them). Techniques: thinning,
   two-colour, decision-table, ring-key, profile-number, band. Numbers only from the page: four zones, each cutting the count by a
   hundred, a million to about one; two piles from a stain; a three-way first question and k yes-or-no questions, at most 3 · 2ᵏ names;
   twenty-one tests in threes worth 1, 2 and 4, seven digits.
   No link: decision-table keeps the names that fit every answer (membership, not a count); band orders kinds by their needs. */
//@nl
const W3_r04bio2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>=0?Q(v):null):v; if(!q||q.q!==1||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* two-colour: a stain splits the possible names into two piles that add to the whole list */
nl('4·bio2.piles',{cite:'the two-colour technique',mk:()=>({k:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'a two-colour stain splits '+nm+' possible names into two piles, and '+p.k+' of them stain purple; give how many stain pink',
  f:(x,p)=>{ const n=wh(x); return n>0&&n>p.k&&n<=60?Q(n-p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r04bio2(Q(n-p.k),[['the purple pile is given',p.k],['the stain is taken to name nothing, so every name is left',n],['the piles are added, not taken away',n+p.k],['a name is taken to need both colours, so none is pink',0]]); },
  ln:(x,p,r)=>'pink = '+qs(x)+' − '+p.k+' = '+r});
/* ring-key: a three-way first question and k yes-or-no questions on every branch tell apart at most 3 · 2ᵏ names */
nl('4·bio2.key',{cite:'the ring-key technique',mk:()=>({}),
  say:(p,x,nm)=>'a key asks a three-way first question, from the ring, then '+nm+' yes-or-no questions on every branch; give the most names it can tell apart',
  f:x=>{ const k=wh(x); return k>0&&k>=1&&k<=6?Q(3*Math.pow(2,k)):null; },
  w:x=>{ const k=wh(x); return W3_r04bio2(Q(3*Math.pow(2,k)),[['the first question is taken as yes-or-no',Math.pow(2,k+1)],['the three answers are added, not multiplied',3+Math.pow(2,k)],['the power is taken as times',3*2*k],['the first question is left out',Math.pow(2,k)]]); },
  ln:(x,p,r)=>'3 × 2 to the power '+qs(x)+' = '+r});
/* profile-number: yes-or-no results in threes, each three one digit in eights */
nl('4·bio2.digits',{cite:'the profile-number technique',mk:()=>({}),
  say:(p,x,nm)=>'a strip of '+nm+' yes-or-no tests is read in threes, each three worth 1, 2 and 4 and added to one digit; give how many digits the profile number has',
  f:x=>{ const n=wh(x); return n>0&&n%3===0&&n<=90?Q(n/3):null; },
  w:x=>{ const n=wh(x); return W3_r04bio2(Q(n/3),[['each test is taken as a digit',n],['each three is taken to give three digits',3*n],['the tests are read in pairs',n%2===0?n/2:null],['the eight patterns of each three are counted',8*n/3]]); },
  ln:(x,p,r)=>qs(x)+' ÷ 3 = '+r+' digits'});
sd('4·bio2.counts','4·bio2','counts of names, tests and questions',()=>pick([2,3,4,6,8,9,12,15,21]));
//@st
/* thinning: cells in a sample to cells reaching the last zone, each zone after the first cutting the count by d */
const V3_r04bio2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q!==1||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const TH_r04bio2=(x,z,d)=>V3_r04bio2(qd(x,Q(Math.pow(d,z-1))),[[qd(x,Q(Math.pow(d,z))),'every zone is counted as a cut, though the first holds the sample itself'],[qd(x,Q(d*(z-1))),'the cuts are added, not multiplied'],[qd(x,Q(d)),'only one cut is made'],[qd(x,Q(Math.pow(d,z-2))),'one cut is missed']]);
T('4·bio2.thin','4·bio2','cells','cells','the thinning technique',
  (q,c)=>{ if(q.v.q!==1) return null; const o=[[3,10],[3,100],[4,10],[4,100]].filter(([z,d])=>{ const v=qd(q.v,Q(Math.pow(d,z-1))); return v.q===1&&v.p>=1&&nice(v)&&TH_r04bio2(q.v,z,d).length===3; }); const c0=pk(o); return c0?{z:c0[0],d:c0[1]}:null; },
  p=>'that many cells are spread over '+p.z+' zones of a plate, each zone starting from what was left at the end of the one before and carrying on about the count before it divided by '+p.d+': find about how many cells reach the last zone',
  (p,x)=>qd(x,Q(Math.pow(p.d,p.z-1))),
  (p,x)=>TH_r04bio2(x,p.z,p.d));
//@src
S('4·bio2.s_cells','4·bio2','cells','a sample sent to the lab',()=>{ const n=pk([10000,20000,30000,50000]), w=pk(WHO); return {v:Q(n),story:w+'’s lab at '+AT()+' is sent a sample said to hold about '+n.toLocaleString('en-US')+' cells.'}; });
