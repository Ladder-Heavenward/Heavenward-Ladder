/* 42·inde4 How Do You Plan Stock Down a Chain of Warehouses? (industrial engineering: supply chain). Techniques: tree-planning,
   placement, swing, supplier. Numbers only from the page: each planned arrival is set earlier by its link's travel time (2 weeks
   C to R, 1 week R to a branch); lots of 60, 50 and 120; four branches of spread 30 pool to 30√4 = 60; a covered wait is the
   supplier's promise plus travel in less the dot's own promise (centre 4 weeks, branches 1); orders are sales plus the change of
   a target of two weeks of last week's sales (110 + (220 − 200) = 130); a band of 4 to 10 days of 500 sales, stock 3600 less 2
   days of sales on arrival. Other travel times, lot sizes, targets and stocks are made-up cases.
   Square roots are used only for a square number of branches, so the pooled spread stays exact. The cover factor 1.65 is left out:
   it is read from the bell and gives twentieths. */
//@nl
const W_r42inde4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const N_r42inde4=(x,lo,hi)=>{ const n=x?wh(x):null; return n!==null&&n>=lo&&n<=hi?n:null; };
/* tree-planning: a planned arrival week to its release week, earlier by the link's travel time */
nl('42·inde4.release',{cite:'the tree-planning technique',mk:()=>({t:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a warehouse plans a lot to arrive in week '+nm+', and the lorry from its supplier takes '+p.t+(p.t===1?' week':' weeks')+'; give the week the order must be released',
  f:(x,p)=>{ const w=N_r42inde4(x,1,52); return w===null||w<=p.t?null:Q(w-p.t); },
  w:(x,p)=>{ const w=wh(x); return W_r42inde4(Q(w-p.t),[['the travel time is added, so the order goes later',w+p.t],['the order is set in the week the goods are needed',w],['the travel time is taken off twice',w-2*p.t],['one week too few is taken off',w-p.t+1]]); },
  ln:(x,p,r)=>'release = week '+qs(x)+' − '+p.t+' = week '+r});
/* tree-planning: a dot's need to the lots it orders, a whole lot for any part */
nl('42·inde4.lots',{cite:'the tree-planning technique',mk:()=>({L:pick([50,60,100,120])}),
  say:(p,x,nm)=>'a warehouse must cover a shortfall of '+nm+' tins and orders only in full lorry loads of '+p.L+' tins; give how many lots it plans',
  f:(x,p)=>{ const n=N_r42inde4(x,1,999); return n===null?null:Q(Math.ceil(n/p.L)); },
  w:(x,p)=>{ const n=wh(x), r=Math.ceil(n/p.L); return W_r42inde4(Q(r),[['the part lot is dropped, so the stock falls short',Math.floor(n/p.L)],['one lot more than needed is ordered',r+1],['the shortfall is shared exactly, as if part lots were sent',Q(n,p.L)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.L+', rounded up to a whole lot: '+r});
/* placement: branches' spreads pool as squares, so n branches of spread s pool to s × √n */
nl('42·inde4.pool',{cite:'the placement technique',mk:()=>({n:pick([4,9,16])}),
  say:(p,x,nm)=>p.n+' branches each sell with a weekly spread of '+nm+' tins, rising and falling independently; spreads add as squares: give the spread of their pooled weekly sales, in tins',
  f:(x,p)=>{ const s=N_r42inde4(x,1,999); return s===null||s*Math.sqrt(p.n)>999?null:Q(s*Math.sqrt(p.n)); },
  w:(x,p)=>{ const s=wh(x), k=Math.sqrt(p.n); return W_r42inde4(Q(s*k),[['the spreads are added as they are',s*p.n],['one branch’s spread is taken',s],['the square root is forgotten after adding the squares',s*s*p.n],['the spread is divided by the root, not multiplied',Q(s,k)]]); },
  ln:(x,p,r)=>qs(x)+' × √'+p.n+' = '+qs(x)+' × '+Math.sqrt(p.n)+' = '+r});
/* swing: this week's order is the sales plus the change of a target of k weeks of last week's sales */
nl('42·inde4.swing',{cite:'the swing technique',mk:()=>({p0:pick([90,100,110,120]),k:pick([1,2,3])}),
  say:(p,x,nm)=>'a shop sold '+p.p0+' tins last week and '+nm+' this week, and orders what sold plus the change of its target shelf of '+p.k+(p.k===1?' week':' weeks')+' of last week’s sales; give this week’s order, in tins',
  f:(x,p)=>{ const s=N_r42inde4(x,1,500); if(s===null) return null; const v=s+p.k*(s-p.p0); return v>0&&v<=999?Q(v):null; },
  w:(x,p)=>{ const s=wh(x), r=s+p.k*(s-p.p0); return W_r42inde4(Q(r),[['only the sales are replaced',s],['the target is taken as the order',p.k*s],['the change of target is taken the wrong way round',s-p.k*(s-p.p0)],['the change is counted for one week only',2*s-p.p0]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.k+' × ('+qs(x)+' − '+p.p0+') = '+r});
/* supplier: daily sales to the stock when a lorry sent now arrives, d days of sales later */
nl('42·inde4.arrive',{cite:'the supplier technique',mk:()=>pick([{S:900,d:2},{S:800,d:3},{S:600,d:2},{S:960,d:4}]),
  say:(p,x,nm)=>'a warehouse holds '+p.S+' tins and sells '+nm+' a day, and a lorry sent now arrives in '+p.d+' days; give the stock when it arrives, in tins',
  f:(x,p)=>{ const s=N_r42inde4(x,1,999); return s===null||p.S-p.d*s<=0?null:Q(p.S-p.d*s); },
  w:(x,p)=>{ const s=wh(x), r=p.S-p.d*s; return W_r42inde4(Q(r),[['the days on the road are forgotten',p.S],['one day’s sales are taken off',p.S-s],['one day too many is taken off',r-s],['the sales are added, not taken off',p.S+p.d*s]]); },
  ln:(x,p,r)=>p.S+' − '+p.d+' × '+qs(x)+' = '+r});
sd('42·inde4.counts','42·inde4','weeks, tins sold and spreads',()=>pick([pick([3,4,5,6,8,10]),pick([80,90,100,110,120,150]),pick([20,30,40,60])]));
//@st
const D_r42inde4=v=>{ if(!v||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)||f<1) return false; while(f>=1000) f/=1000; return Math.abs(Math.round(f*10)-f*10)<1e-6; };
const OK_r42inde4=a=>a.every(v=>D_r42inde4(v)&&nice(v))&&a.every((v,i)=>a.findIndex(u=>qe(u,v))===i);
/* placement: a supplier's promised time to a dot's covered wait, plus travel in, less the dot's own promise */
T('42·inde4.cover','42·inde4','weeks','weeks','the placement technique',
  (q,c)=>{ const m=pk([[1,0],[2,0],[3,0],[4,1],[3,1],[1,2]].filter(([t,r])=>{ const v=qa(q.v,Q(t-r)); return qf(q.v)<=52&&OK_r42inde4([v,qa(q.v,Q(t+r)),q.v,qa(q.v,Q(-r))]); })); return m?{t:m[0],r:m[1]}:null; },
  p=>'that is the time a warehouse’s supplier promises to have goods ready; the goods then travel '+p.t+(p.t===1?' week':' weeks')+' to it, and it promises its own branches '+(p.r===0?'nothing, sending at once':p.r+(p.r===1?' week':' weeks'))+': find the wait it must cover from its own stock, in weeks',
  (p,x)=>qa(x,Q(p.t-p.r)),
  (p,x)=>[[qa(x,Q(p.t+p.r)),'its own promise is added, not taken off'],[x,'the travel and its own promise are left out'],[qa(x,Q(-p.r)),'the travel in is forgotten']],{par:1});
//@src
S('42·inde4.s_promise','42·inde4','weeks','a supplier’s promise',()=>{ const n=pk([1,2,3,4,5,6]), w=pk(WHO); return {v:Q(n),story:w+' reads the factory’s promised time for paint at '+AT()+': '+n+(n===1?' week.':' weeks.')}; });
