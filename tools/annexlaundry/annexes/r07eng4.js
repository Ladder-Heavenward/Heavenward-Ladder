/* 7·eng4 How Is a Dangerous Job Made Safe? (engineering). Techniques: inherent, control-order, key, permit.
   Numbers only from the page: 200 litres of a solvent rated 3 (hazard load 600), a week's 20 litres (60), a solvent rated 1 (200, 20),
   the label scale 0 to 4; one switch key; with two doors a box releases two door keys; a permit of six steps handed back in reverse.
   Other amounts and door counts are teaching cases.
   New unit: units of hazard load (the page's own measure, amount kept times rating; nothing in the web means it). It leads back out to
   litres by 7·eng4.allow.
   No link: the control-order technique ranks controls (remove, replace, guard, rule, protect) and the grid picks a kind of control,
   neither an amount; live-dead-live testing is an order of tests, not a count. */
//@nl
const W3_r07eng4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>=1?Q(v):null):v; if(!q||Math.abs(q.p)>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* key: one switch key, and a box that holds it and releases one key for each guard door; no spare */
nl('7·eng4.keys',{cite:'the key technique',mk:()=>({}),
  say:(p,x,nm)=>'a machine has '+nm+' guard doors and one power switch; the switch key goes into a box that then releases one key for each door, and there is no spare: give how many keys the set holds',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=40?Q(n+1):null; },
  w:x=>{ const n=wh(x); return n===null?[]:W3_r07eng4(Q(n+1),[['the switch key is forgotten',n],['a spare key is kept, which undoes the proof',n+2],['each door is given its own switch key as well',2*n],['the switch key is counted again for each door',2*n+1]]); },
  ln:(x,p,r)=>'one switch key + '+qs(x)+' door keys = '+r});
/* permit: hand-back runs the list in reverse, so step k of n is undone at place n − k + 1 */
nl('7·eng4.handback',{cite:'the permit technique',mk:()=>({k:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a permit lists '+nm+' steps in order, each signed before the next, and the hand-back runs the list in reverse: give at which place in the hand-back step '+p.k+' is undone',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=p.k+2&&n<=40?Q(n-p.k+1):null; },
  w:(x,p)=>{ const n=wh(x); return n===null?[]:W3_r07eng4(Q(n-p.k+1),[['the hand-back is taken to run in the same order',p.k],['the places are counted with one missing',n-p.k],['the step’s number is added, not taken off',n+p.k-1],['the hand-back is taken to start one step late',n-p.k+2],['the step is taken to be undone last, whatever its number',n]]); },
  ln:(x,p,r)=>'place in the hand-back = '+qs(x)+' − '+p.k+' + 1 = '+r});
sd('7·eng4.counts','7·eng4','counts of guard doors and permit steps',()=>pick([2,3,4,6,8,10]));
//@st
const D3_r07eng4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p/v.q>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
SING['units of hazard load']='unit of hazard load';
/* inherent: litres kept to units of hazard load, times the label rating 1 to 4 */
T('7·eng4.load','7·eng4','litres','units of hazard load','the inherent technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>5000) return null; const r=pk([2,3,4].filter(r=>nice(qm(q.v,Q(r))))); return r?{r}:null; },
  p=>'that is the amount of a solvent kept in a store, rated '+p.r+' for catching fire on a label scale from 0 for none to 4 for most; a store’s hazard load is the amount kept times its hazard rating: find the hazard load',
  (p,x)=>qm(x,Q(p.r)),
  (p,x)=>D3_r07eng4(qm(x,Q(p.r)),[[qa(x,Q(p.r)),'the rating is added to the amount'],[qd(x,Q(p.r)),'the amount is divided by the rating'],[qm(x,Q(4)),'the top of the scale is used, not the solvent’s rating'],[qm(x,Q(p.r+1)),'the scale is counted from 1, not 0']]));
/* inherent: a hazard-load limit to the most litres of a solvent rated r the store may keep */
T('7·eng4.allow','7·eng4','units of hazard load','litres','the inherent technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)<4||qf(q.v)>20000) return null; const r=pk([2,3,4].filter(r=>nice(qd(q.v,Q(r))))); return r?{r}:null; },
  p=>'that is the most hazard load a store may hold, a store’s hazard load being the amount kept times its hazard rating, and the solvent kept is rated '+p.r+' for catching fire on a label scale from 0 for none to 4 for most: find the most litres the store may keep',
  (p,x)=>qd(x,Q(p.r)),
  (p,x)=>D3_r07eng4(qd(x,Q(p.r)),[[qm(x,Q(p.r)),'the limit is multiplied by the rating'],[qa(x,qm(Q(p.r),Q(-1))),'the rating is taken off the limit'],[qd(x,Q(4)),'the top of the scale is used, not the solvent’s rating'],[qd(x,Q(p.r+1)),'the scale is counted from 1, not 0'],[x,'the limit is read as litres, the rating left out']]));
//@src
S('7·eng4.s_store','7·eng4','litres','solvent kept in a store',()=>{ const n=pk([20,50,100,150,200,400]), w=pk(WHO); return {v:Q(n),story:w+' checks the solvent kept in a workshop store at '+AT()+': '+n+' litres.'}; });
S('7·eng4.s_cap','7·eng4','units of hazard load','a store’s hazard-load limit',()=>{ const n=pk([60,120,200,240,400,600]), w=pk(WHO); return {v:Q(n),story:w+' sets a limit for a workshop’s solvent store at '+AT()+': a hazard load of at most '+n+'.'}; });
