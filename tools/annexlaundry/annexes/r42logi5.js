/* 42·logi5 How Does the Simplex Walk Get Faster? (planning: the revised and twin walks). Techniques: undoing-grid, twin-walk,
   smallest-names, squashed-cube. No amount with a unit on the page (earnings and costs carry none), so no stations and no
   sources: number links only. Numbers only from the page: about m × n + m numbers a step when the whole table is rewritten;
   r_j = c_j − y · A_j with prices such as 5/2, 3/2 and 1; twin ratios 2/1, 3/3, 3/2; the squashed cube in n unknowns visits all
   2ⁿ corners in 2ⁿ − 1 steps, ending at 5ⁿ (25 for two unknowns, 125 for three). Other counts and prices are made-up cases.
   No link: the smallest-names technique picks unknowns by an order of names, not by an amount. */
//@nl
const W_r42logi5=(r,c)=>{ const o=[]; for(const [why,v0] of c){ const v=v0==null?null:typeof v0==='number'?(Number.isInteger(v0)?Q(v0):null):v0; if(!v||!(v.p>0)||v.q<1||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* squashed-cube: the plain walk takes 2ⁿ − 1 steps on the cube in n unknowns */
const L_r42logi5_steps=n=>[['the corners are counted, not the steps between them',Math.pow(2,n)],['one step is taken for each unknown',n],['the count is taken to double from 1 with each unknown after the first',Math.pow(2,n-1)],['the steps are taken to grow by two with each unknown',2*n-1]];
nl('42·logi5.steps',{cite:'the squashed-cube technique',mk:()=>({}),
  say:(p,x,nm)=>'the plain walk, entering the unknown with the largest coefficient in z, starts from 0 on the squashed cube in '+nm+' unknowns; give how many steps it takes',
  f:x=>{ const n=wh(x); if(n===null||n<2||n>9) return null; const r=Q(Math.pow(2,n)-1); return W_r42logi5(r,L_r42logi5_steps(n)).length===3?r:null; },
  w:x=>{ const n=wh(x); return n===null?[]:W_r42logi5(Q(Math.pow(2,n)-1),L_r42logi5_steps(n)); },
  ln:(x,p,r)=>'2^'+qs(x)+' − 1 = '+r});
/* squashed-cube: the last corner, (0, … , 0, 5ⁿ), earns 5ⁿ */
const L_r42logi5_top=n=>[['the bound is taken as 5 times the unknowns',5*n],['the bound of the cube one unknown smaller is given',Math.pow(5,n-1)],['the earnings are taken as the count of corners',Math.pow(2,n)],['the last unknown’s earning is taken as 2ⁿ⁻¹ on top',Math.pow(5,n)*Math.pow(2,n-1)]];
nl('42·logi5.top',{cite:'the squashed-cube technique',mk:()=>({}),
  say:(p,x,nm)=>'the squashed cube has '+nm+' unknowns, its last limit at most 5 to that power, and earns 1 on its last unknown; give what the walk earns at its last corner, every other unknown 0',
  f:x=>{ const n=wh(x); if(n===null||n<2||n>4) return null; const r=Q(Math.pow(5,n)); return W_r42logi5(r,L_r42logi5_top(n)).length===3?r:null; },
  w:x=>{ const n=wh(x); return n===null?[]:W_r42logi5(Q(Math.pow(5,n)),L_r42logi5_top(n)); },
  ln:(x,p,r)=>'5^'+qs(x)+' = '+r});
/* undoing-grid: rewriting the whole table touches about m × n + m numbers a step */
const L_r42logi5_work=(n,m)=>[['the constants are left out',m*n],['the short form’s m by m grid is counted instead',m*m],['the limits and unknowns are added, not multiplied',m+n],['the slack columns are counted twice',m*(n+2)]];
nl('42·logi5.work',{cite:'the undoing-grid technique',mk:()=>({m:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a plan has '+p.m+' limits and '+nm+' unknowns; give about how many numbers one step touches when the whole table is rewritten, m times n plus m',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<2||p.m*(n+2)>999) return null; const r=Q(p.m*(n+1)); return W_r42logi5(r,L_r42logi5_work(n,p.m)).length===3?r:null; },
  w:(x,p)=>{ const n=wh(x); return n===null?[]:W_r42logi5(Q(p.m*(n+1)),L_r42logi5_work(n,p.m)); },
  ln:(x,p,r)=>p.m+' × '+qs(x)+' + '+p.m+' = '+r});
/* undoing-grid: one column priced, r = c − y · A, from two prices and the column's two entries */
const C_r42logi5=[[Q(5,2),Q(0),1,2],[Q(3,2),Q(1),2,3],[Q(1,2),Q(1,2),1,3],[Q(1),Q(2),1,1],[Q(3,2),Q(1,2),2,2],[Q(1,3),Q(2,3),3,3]];
const R_r42logi5=(x,p)=>qa(x,qm(Q(-1),qa(qm(p.y1,Q(p.a1)),qm(p.y2,Q(p.a2)))));
nl('42·logi5.price',{cite:'the undoing-grid technique',mk:()=>{ const c=pick(C_r42logi5); return {y1:c[0],y2:c[1],a1:c[2],a2:c[3]}; },
  say:(p,x,nm)=>'a column earns '+nm+' and has entries '+p.a1+' and '+p.a2+' in two limits, whose prices from the undoing grid are '+qs(p.y1)+' and '+qs(p.y2)+'; give its price, r = c − y · A',
  f:(x,p)=>{ if(!x||!(x.p>0)) return null; const r=R_r42logi5(x,p); if(!(r.p>0)||r.q>12||r.p>999) return null; return W_r42logi5(r,[['the prices are added to the earning',qa(qa(x,qm(p.y1,Q(p.a1))),qm(p.y2,Q(p.a2)))],['the entries are left out, the prices taken off alone',qa(x,qm(Q(-1),qa(p.y1,p.y2)))],['only the first limit is priced',qa(x,qm(Q(-1),qm(p.y1,Q(p.a1))))],['the prices are taken off the earning, the earning off the prices',qa(qa(qm(p.y1,Q(p.a1)),qm(p.y2,Q(p.a2))),qm(Q(-1),x))]]).length===3?r:null; },
  w:(x,p)=>W_r42logi5(R_r42logi5(x,p),[['the prices are added to the earning',qa(qa(x,qm(p.y1,Q(p.a1))),qm(p.y2,Q(p.a2)))],['the entries are left out, the prices taken off alone',qa(x,qm(Q(-1),qa(p.y1,p.y2)))],['only the first limit is priced',qa(x,qm(Q(-1),qm(p.y1,Q(p.a1))))],['the prices are taken off the earning, the earning off the prices',qa(qa(qm(p.y1,Q(p.a1)),qm(p.y2,Q(p.a2))),qm(Q(-1),x))]]),
  ln:(x,p,r)=>'r = '+qs(x)+' − ('+qs(p.y1)+' · '+p.a1+' + '+qs(p.y2)+' · '+p.a2+') = '+r});
/* twin-walk: the ratio of the size of z's coefficient over the leaving row's positive coefficient */
nl('42·logi5.twin',{cite:'the twin-walk technique',mk:()=>({k:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'in a twin walk, an unknown on the right has a z coefficient of size '+nm+' and a coefficient of '+p.k+' in the leaving row; give the ratio the twin walk compares, the size of z’s coefficient over the row’s',
  f:(x,p)=>{ if(!x||!(x.p>0)) return null; const r=qd(x,Q(p.k)); return r.q<=12&&r.p<=999&&W_r42logi5(r,[['the ratio is turned over',qd(Q(p.k),x)],['the row coefficient is multiplied in, not divided',qm(x,Q(p.k))],['the row coefficient is left out',x]]).length===3?r:null; },
  w:(x,p)=>W_r42logi5(qd(x,Q(p.k)),[['the ratio is turned over',qd(Q(p.k),x)],['the row coefficient is multiplied in, not divided',qm(x,Q(p.k))],['the row coefficient is left out',x]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.k+' = '+r});
sd('42·logi5.counts','42·logi5','counts of unknowns, earnings and coefficients',()=>pick([pick([2,3,4,5,6,7,8]),pick([3,4,6,8,10,12,15,20])]));
