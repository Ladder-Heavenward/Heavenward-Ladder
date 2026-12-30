/* 42·logi6 How Do You Solve a Big Plan in Pieces? (planning: decomposition). Techniques: seat-price, column-making,
   master-and-proposals, cuts-back, priced-limit. Fares, earnings and costs on the page carry no currency, and its hours are only
   limits that no technique turns into another amount with a unit, so no stations and no sources: number links only.
   Numbers only from the page: seat prices 100 and 50, a trip on both legs pays at least 150; rolls 10 wide, strips 3, 4 and 5
   wide, 12 ÷ 3 = 4 rolls, 98 of width in 10 rolls; chairs earn 3 and tables 2 a crate, the lorry priced 2 an hour,
   (3 − 2) · 4 = 4; 10 jobs, 4 a machine, 2 a job sent out, θ ≥ 20 − 8y; jobs earning 6 in 3 hours, 5 in 2, 4 in 2 and 3 in 3,
   priced ceilings 18, 13, 11, 12.5 for 5 hours at λ = 0, 1, 2, 5/2. Other counts are made-up cases. */
//@nl
const W_r42logi6=(r,c)=>{ const o=[]; for(const [why,v0] of c){ const v=v0==null?null:typeof v0==='number'?(Number.isInteger(v0)?Q(v0):null):v0; if(!v||!(v.p>0)||v.q<1||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r42logi6=(r,L)=>r&&r.p>0&&r.q<=12&&r.p<=999&&W_r42logi6(r,L).length===3?r:null;
/* seat-price: the least fare a trip on two legs must reach, the legs' seat prices added */
const L_r42logi6_fare=(x,k)=>[['only the dearer leg is priced',qlt(x,Q(k))?Q(k):x],['only the first leg is priced',x],['the two legs’ prices are averaged',qd(qa(x,Q(k)),Q(2))],['only the second leg is priced',Q(k)]];
nl('42·logi6.fare',{cite:'the seat-price technique',mk:()=>({k:pick([20,30,40,50,60,70,80])}),
  say:(p,x,nm)=>'a trip uses two flights, whose seats are priced '+nm+' and '+p.k+' by the twin of the network’s best plan; give the least fare at which a booking for it is accepted',
  f:(x,p)=>x&&x.p>0?G_r42logi6(qa(x,Q(p.k)),L_r42logi6_fare(x,p.k)):null,
  w:(x,p)=>W_r42logi6(qa(x,Q(p.k)),L_r42logi6_fare(x,p.k)),
  ln:(x,p,r)=>qs(x)+' + '+p.k+' = '+r});
/* column-making: rolls cut by the pattern that takes as many strips of one width as fit in a roll 10 wide */
const L_r42logi6_rolls=(n,w)=>{ const k=Math.floor(10/w); return [['the width is shared as if strips could join across rolls',Q(n*w,10)],['the strips are multiplied by the pattern',n*k],['one strip is cut from each roll',n],['the rolls are rounded up to whole ones before the plan is solved',Math.ceil(n/k)===n/k?n/k+1:Math.ceil(n/k)]]; };
nl('42·logi6.rolls',{cite:'the column-making technique',mk:()=>({w:pick([2,3,4])}),
  say:(p,x,nm)=>'an order calls for '+nm+' strips '+p.w+' wide, and its pattern cuts as many as fit from one roll 10 wide; give how many rolls the plan cuts by that pattern',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<2) return null; return G_r42logi6(Q(n,Math.floor(10/p.w)),L_r42logi6_rolls(n,p.w)); },
  w:(x,p)=>{ const n=wh(x); return n===null?[]:W_r42logi6(Q(n,Math.floor(10/p.w)),L_r42logi6_rolls(n,p.w)); },
  ln:(x,p,r)=>qs(x)+' ÷ '+Math.floor(10/p.w)+' strips a roll = '+r});
/* column-making: the floor on rolls, the width ordered over 10, rounded up */
const L_r42logi6_floor=n=>[['the floor is rounded down',Math.floor(n/10)],['the width over the roll is left as a share',Q(n,10)],['a roll is added for the waste',Math.ceil(n/10)+1],['the width is taken as the rolls',n]];
nl('42·logi6.floor',{cite:'the column-making technique',mk:()=>({}),
  say:(p,x,nm)=>'strips are ordered from rolls 10 wide, their widths adding to '+nm+'; give the fewest rolls any plan can use by width alone',
  f:x=>{ const n=wh(x); if(n===null||n<=10||n%10===0) return null; return G_r42logi6(Q(Math.ceil(n/10)),L_r42logi6_floor(n)); },
  w:x=>{ const n=wh(x); return n===null?[]:W_r42logi6(Q(Math.ceil(n/10)),L_r42logi6_floor(n)); },
  ln:(x,p,r)=>'⌈'+qs(x)+' ÷ 10⌉ = '+r});
/* master-and-proposals: a workshop's gain at the lorry's price, (earning − price) × crates */
const L_r42logi6_gain=(n,e,l)=>[['the lorry’s price is left out',e*n],['the lorry’s price is added',(e+l)*n],['only the lorry’s charge is given',l*n],['the price is taken off once, not for each crate',e*n-l]];
nl('42·logi6.gain',{cite:'the master-and-proposals technique',mk:()=>{ const c=pick([[3,2],[5,2],[4,1],[6,4],[5,3],[4,3]]); return {e:c[0],l:c[1]}; },
  say:(p,x,nm)=>'a workshop proposes '+nm+' crates, each earning '+p.e+' and taking one hour of a shared lorry the master prices at '+p.l+' an hour; give what the proposal earns at that price',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<1||n*(p.e+p.l)>999) return null; return G_r42logi6(Q((p.e-p.l)*n),L_r42logi6_gain(n,p.e,p.l)); },
  w:(x,p)=>{ const n=wh(x); return n===null?[]:W_r42logi6(Q((p.e-p.l)*n),L_r42logi6_gain(n,p.e,p.l)); },
  ln:(x,p,r)=>'('+p.e+' − '+p.l+') · '+qs(x)+' = '+r});
/* cuts-back: the cost of sending out the jobs y machines cannot do, 2 a job, the cut's value at that choice */
const L_r42logi6_cut=(n,y)=>[['the machines are left out',2*n],['the price of 2 a job is left out',n-4*y],['each machine is taken to do one job',2*(n-y)],['the machines’ jobs are added, not taken off',2*(n+4*y)]];
nl('42·logi6.cut',{cite:'the cuts-back technique',mk:()=>({y:pick([1,2,3])}),
  say:(p,x,nm)=>'a master buys '+(p.y===1?'1 machine, which does':p.y+' machines, each doing')+' up to 4 of '+nm+' jobs, and every job left over is sent out at 2 a job; give what sending out costs, the value the cut sends back at that choice',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<=4*p.y||n>400) return null; return G_r42logi6(Q(2*(n-4*p.y)),L_r42logi6_cut(n,p.y)); },
  w:(x,p)=>{ const n=wh(x); return n===null?[]:W_r42logi6(Q(2*(n-4*p.y)),L_r42logi6_cut(n,p.y)); },
  ln:(x,p,r)=>'2 · ('+qs(x)+' − 4 · '+p.y+') = '+r});
/* priced-limit: the priced ceiling for H hours at price λ, jobs 6 in 3, 5 in 2, 4 in 2 and 3 in 3 */
const J_r42logi6=[[6,3],[5,2],[4,2],[3,3]];
const P_r42logi6=l=>J_r42logi6.reduce((s,[e,h])=>{ const g=qa(Q(e),qm(l,Q(-h))); return g.p>0?qa(s,g):s; },Q(0));
nl('42·logi6.ceil',{cite:'the priced-limit technique',mk:()=>({l:pick([Q(1),Q(2),Q(5,2),Q(3,2),Q(1,2)])}),
  say:(p,x,nm)=>'four jobs, each whole or not at all, earn 6 in 3 hours, 5 in 2, 4 in 2 and 3 in 3, and '+nm+' hours are free; each hour is priced '+qs(p.l)+', every job that gains is taken, and the hours are paid back at that price: give the priced ceiling',
  f:(x,p)=>{ if(!x||!(x.p>0)) return null; const s=P_r42logi6(p.l); return G_r42logi6(qa(s,qm(p.l,x)),[['the hours are not paid back',s],['the hours are paid back at 1 each, not at the price',qa(s,x)],['the price is ignored and every job taken',Q(18)],['the pay-back is taken off, not added',qa(s,qm(Q(-1),qm(p.l,x)))]]); },
  w:(x,p)=>{ const s=P_r42logi6(p.l); return W_r42logi6(qa(s,qm(p.l,x)),[['the hours are not paid back',s],['the hours are paid back at 1 each, not at the price',qa(s,x)],['the price is ignored and every job taken',Q(18)],['the pay-back is taken off, not added',qa(s,qm(Q(-1),qm(p.l,x)))]]); },
  ln:(x,p,r)=>'gains '+qs(P_r42logi6(p.l))+' + '+qs(p.l)+' × '+qs(x)+' = '+r});
sd('42·logi6.counts','42·logi6','seat prices, counts of strips, crates and jobs, and hours',()=>pick([pick([4,5,6,7,8,10]),pick([12,14,15,18,20,24,30,50,98,100])]));
