/* 5·econ6 How Do You Share What Cannot Be Cut, or Is Not Enough? (economics, rung 5). Techniques: sealed-bid, points, picking-turns,
   markers, eating, claims, split-the-contested, rank, missing-share, market-share. Money on the page is in dollars.
   Numbers only from the page: bid totals 1200, 900, 1200, a third each; points 30, 35, 20, 15 and 20, 15, 5, 60, Claire's 55 without
   the van and leading by 25 with it, 55 + 30p = 60 + 20(1 − p); 3 · 2 · 1 = 6 orders; claims 100, 200, 300 on estates of 240 (and 100, 200, 300); two claims
   100 and 200 on 150; wages 200 first, plain claims 200 + 300 + 100 sharing 300; fault shares 1/2, 1/3, 1/6 of 1200, 720 and 480 when
   one is gone; market shares the same. Other totals and parties are stated cases.
   No link: picking-turns, markers and eating work on rankings and runs of items, not on amounts. */
//@nl
const W_r05econ6=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const F_r05econ6=n=>n<=1?1:n*F_r05econ6(n-1);
/* eating: a random picking order is one of n · (n − 1) · … · 1 orders */
nl('5·econ6.orders',{cite:'the eating technique',mk:()=>({}),
  say:(p,x,nm)=>'a group of '+nm+' people share rooms by a picking order drawn at random, each order as likely as the others; give how many orders there are',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=6?Q(F_r05econ6(n)):null; },
  w:x=>{ const n=wh(x); return W_r05econ6(Q(F_r05econ6(n)),[['the people are squared',n*n],['two choices are taken at each place',Math.pow(2,n)],['only the first two places are counted',n*(n-1)],['the first picker is left out',F_r05econ6(n-1)],['the people are cubed',n*n*n]]); },
  ln:(x,p,r)=>{ const n=wh(x); const a=[]; for(let i=n;i>=1;i--) a.push(i); return a.join(' · ')+' = '+r; }});
/* points: the one ahead hands over part h of the item, losing u·h and giving v·h, until the lead of L is gone: h = L/(u + v) */
nl('5·econ6.split',{cite:'the points technique',mk:()=>pick([{u:30,v:20},{u:6,v:4},{u:5,v:3},{u:8,v:4},{u:7,v:5}]),
  say:(p,x,nm)=>'two people share items by points, and the one ahead, holding an item worth '+p.u+' of her points and '+p.v+' of the other’s, leads by '+nm+' points, each counting her own; give the part of that item she hands over so the two totals are equal',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&n<p.u+p.v?Q(n,p.u+p.v):null; },
  w:(x,p)=>{ const n=wh(x); return W_r05econ6(Q(n,p.u+p.v),[['the part she keeps is given, not the part handed over',Q(p.u+p.v-n,p.u+p.v)],['only her own points on the item are counted',n<p.u?Q(n,p.u):null],['only the other’s points on the item are counted',n<p.v?Q(n,p.v):null],['the lead is shared in half before it is closed',Q(n,2*(p.u+p.v))],['the whole item is handed over',Q(1)]]); },
  ln:(x,p,r)=>'the lead closes by '+p.u+' + '+p.v+' for the whole item: '+qs(x)+' ÷ '+(p.u+p.v)+' = '+r});
sd('5·econ6.counts','5·econ6','people sharing, and points held',()=>pick([pick([3,4,5]),pick([5,6,8,10,25])]));
//@st
const V_r05econ6=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r05econ6=(a,b)=>qa(a,qn(b)), le_r05econ6=(a,b)=>a.p*b.q<=b.p*a.q;
/* level gift: equal amounts, nobody more than her claim; the claims listed smallest first */
const G_r05econ6=(E,cs)=>{ const out=[]; let rem=E; for(let i=0;i<cs.length;i++){ const k=cs.length-i, s=qd(rem,Q(k)); if(le_r05econ6(Q(cs[i]),s)){ out.push(Q(cs[i])); rem=sub_r05econ6(rem,Q(cs[i])); } else { for(let j=i;j<cs.length;j++) out.push(s); break; } } return out; };
const CUT_r05econ6=(E,cs)=>{ const tot=cs.reduce((a,b)=>a+b,0), g=G_r05econ6(sub_r05econ6(Q(tot),E),cs); return cs.map((c,i)=>sub_r05econ6(Q(c),g[i])); };
/* sealed-bid: one person's bid total to her fair share, one over the number of people */
T('5·econ6.fair','5·econ6','dollars','dollars','the sealed-bid technique',
  q=>{ const n=pk([3,3,2,4].filter(n=>nice(qd(q.v,Q(n))))); return n?{n}:null; },
  p=>'that is one heir’s bid total, what every item is worth to her added up, and '+p.n+' heirs share the items by sealed bids: find her fair share by her own bids, in dollars',
  (p,x)=>qd(x,Q(p.n)),
  (p,x)=>V_r05econ6(qd(x,Q(p.n)),[[x,'her whole bid total is taken as her share'],[qm(x,Q(p.n)),'the bid total is multiplied by the heirs'],[qd(x,Q(p.n+1)),'the pot is counted as one more share'],[qd(x,Q(p.n-1)),'she is left out of the count of heirs']]));
/* claims: an estate to one claimant's award under share-by-claim, level gift or level cut, claims 100, 200 and 300 */
T('5·econ6.claims','5·econ6','dollars','dollars','the claims technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<=0||q.v.p>=600) return null; const E=q.v, cs=[100,200,300], R={share:cs.map(c=>qm(Q(c),qd(E,Q(600)))),gift:G_r05econ6(E,cs),cut:CUT_r05econ6(E,cs)};
    const opts=[]; ['share','gift','cut'].forEach(r=>[0,1,2].forEach(i=>{ const v=R[r][i]; if(v.p>0&&v.q<=12&&!qe(v,E)) opts.push({r,i}); })); const o=pk(opts); return o?{r:o.r,i:o.i,c:cs[o.i],R}:null; },
  p=>'that is an estate that must meet three claims of 100, 200 and 300 dollars, too little to pay them all; by the '+(p.r==='share'?'share-by-claim rule, everyone the same fraction of her claim':p.r==='gift'?'level-gift rule, everyone the same amount but nobody more than her claim':'level-cut rule, the same amount off every claim but nobody below nothing')+': find the award on the claim of '+p.c+', in dollars',
  (p,x)=>p.R[p.r][p.i],
  (p,x)=>V_r05econ6(p.R[p.r][p.i],[...['share','gift','cut'].filter(r=>r!==p.r).map(r=>[p.R[r][p.i],'the '+(r==='share'?'share-by-claim':r==='gift'?'level-gift':'level-cut')+' rule is used']),[qd(x,Q(3)),'the estate is split equally, claims or not'],[Q(p.c),'the claim is paid in full']]));
/* split-the-contested: an estate between claims of 100 and 200, each given what the other does not claim and the rest halved */
T('5·econ6.contest','5·econ6','dollars','dollars','the split-the-contested technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<=0||q.v.p>=300) return null; const E=q.v.p, a=Math.max(0,E-200), b=Math.max(0,E-100), h=(E-a-b)/2; const w=pk([0,1]); return {E,a,b,h,w}; },
  p=>'that is an estate claimed by two, one claiming 100 dollars and the other 200; each first takes what the other does not claim, and what both claim is split in half: find the award to the one claiming '+(p.w?'200':'100')+', in dollars',
  (p,x)=>p.w?qa(Q(p.b),Q(2*p.h,2)):qa(Q(p.a),Q(2*p.h,2)),
  (p,x)=>{ const r=p.w?qa(Q(p.b),Q(2*p.h,2)):qa(Q(p.a),Q(2*p.h,2)); return V_r05econ6(r,[[qm(x,Q(p.w?2:1,3)),'the estate is shared by claim'],[qd(x,Q(2)),'the whole estate is split in half'],[Q(p.w?p.b:p.a),'the contested part is forgotten'],[Q((p.w?p.b:p.a)+2*p.h),'the contested part all goes to this claimant']]); });
/* rank: a closing firm's cash, after its workers' 200 in wages, shared by plain claims of 600 in all, to what one plain claim gets */
T('5·econ6.rank','5·econ6','dollars','dollars','the rank technique',
  (q,c)=>{ if(qf(q.v)<=200||qf(q.v)>=800) return null; const k=pk([[200,'a paper supplier owed 200 dollars'],[300,'an ink supplier owed 300 dollars'],[100,'a lender whose pledged press left 100 dollars of its claim unpaid']].filter(k=>nice(qm(sub_r05econ6(q.v,Q(200)),Q(k[0],600)))));
    return k?{c:k[0],s:k[1]}:null; },
  p=>'that is the cash of a closing firm once a pledged item has paid its own claim; workers are owed 200 dollars in wages, which rank first, and plain claims of 600 dollars in all share the rest by claim: find the payment to '+p.s+', in dollars',
  (p,x)=>qm(sub_r05econ6(x,Q(200)),Q(p.c,600)),
  (p,x)=>V_r05econ6(qm(sub_r05econ6(x,Q(200)),Q(p.c,600)),[[qm(x,Q(p.c,600)),'the wages are not paid first'],[qm(x,Q(p.c,800)),'the wages share by claim with the plain claims'],[qd(sub_r05econ6(x,Q(200)),Q(3)),'the plain claims share the rest equally']]),{par:1});
/* missing-share: damage to what one party pays when the party at fault for a sixth has closed and the rest re-split it by fault */
T('5·econ6.fault','5·econ6','dollars','dollars','the missing-share technique',
  q=>{ const c=pk([['the builder, half at fault',Q(1,2),Q(3,5)],['the designer, a third at fault',Q(1,3),Q(2,5)]].filter(c=>nice(qm(q.v,c[2]))&&nice(qm(q.v,Q(1,6))))); return c?{s:c[0],f:c[1],k:c[2]}:null; },
  p=>'that is the damage when a wall falls; the builder was half at fault, the designer a third and the block supplier a sixth, the supplier has closed, and the two left re-split its part in proportion to their fault shares: find the part '+p.s+', pays, in dollars',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r05econ6(qm(x,p.k),[[qm(x,p.f),'only its own fault share is paid'],[qm(x,qa(p.f,Q(1,6))),'it takes the whole missing sixth on top of its own share'],[qm(x,qa(Q(1),qn(p.k))),'the other party’s re-split part is given'],[qd(x,Q(2)),'the two left split the damage in half']]));
/* market-share: damage to what one maker pays, its share of the market times the damage */
T('5·econ6.market','5·econ6','dollars','dollars','the market-share technique',
  q=>{ const s=pk([Q(1,2),Q(1,3),Q(1,6)].filter(s=>nice(qm(q.v,s)))); return s?{s}:null; },
  p=>'that is the damage from a faulty tin of sealant that cannot be traced to one of three makers, who sold a half, a third and a sixth of the tins in the town: find the part paid by the maker that sold '+(p.s.q===2?'a half':p.s.q===3?'a third':'a sixth')+', in dollars',
  (p,x)=>qm(x,p.s),
  (p,x)=>V_r05econ6(qm(x,p.s),[[qd(x,Q(3)),'the three makers pay equal parts'],[qm(x,qa(Q(1),qn(p.s))),'the other makers’ part is given'],[x,'the one maker is made to pay the whole damage'],[qm(x,qd(p.s,Q(2))),'the share is halved, as if each tin were shared by two makers']]));
//@src
S('5·econ6.s_estate','5·econ6','dollars','an estate too small for its claims',()=>{ const n=pk([60,120,150,240,300,360,450]), w=pk(WHO); return {v:Q(n),story:w+' settles a small estate at '+AT()+': '+n+' dollars are left to meet the claims on it.'}; });
S('5·econ6.s_damage','5·econ6','dollars','damage to be shared',()=>{ const n=pk([600,1200,1800,2400,3000]), w=pk(WHO); return {v:Q(n),story:w+' has a builder price the damage to a shed at '+AT()+': '+n.toLocaleString('en-US')+' dollars.'}; });
