/* 21·logi Where Should the Depots Go, and Whom Should They Serve? (logistics, rung 21). Techniques: centre, street-centre,
   weighted-region, junction, cheapest-tree, junction-network. Numbers only from the page: the street trip |a| + |b| = max(|a + b|, |a − b|),
   farthest trip half the larger range of u = x + y and v = x − y (ranges 12 and 6: 6 km); border x = d/2 + (w_A − w_B)/(2d)
   (d = 10, 36 and 4: 6.6 km); a cheapest tree of n towns; at most n − 2 junctions. Other distances, ranges and head starts are cases;
   shops off the depot are taken 3-4-5 so the crow-flies slip is exact.
   No link: the centre of the smallest circle needs the rim's two or three shops, a shape not a number, and its radius √19.72 is not exact;
   the junction technique's lengths go with √3 (10√3, 10/√3), never exact; the cheapest-tree technique picks links, linked here only
   through the count of links a tree of n towns takes. */
//@nl
const W_r21logi=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* street-centre: a shop x km east and 3x/4 km north of a depot; the street trip is across plus up */
nl('21·logi.street',{cite:'the street-centre technique',mk:()=>pick([{k:Q(3,4),c:Q(5,4)},{k:Q(4,3),c:Q(5,3)}]),
  say:(p,x,nm)=>'a shop lies '+nm+' km east of a depot and '+qs(p.k)+' of that north of it, and a van drives a grid of streets running east and north; give the van’s trip in kilometres',
  f:(x,p)=>qpos(x)&&x.p<=200?qm(x,qa(Q(1),p.k)):null,
  w:(x,p)=>W_r21logi(qm(x,qa(Q(1),p.k)),[['the distance as the crow flies is taken',qm(x,p.c)],['the gap in x − y alone is taken, the wrong one of the two diagonal gaps',qm(x,qlt(p.k,Q(1))?qa(Q(1),qn(p.k)):qa(p.k,Q(-1)))],['only the longer leg is counted',qm(x,qlt(p.k,Q(1))?Q(1):p.k)]]),
  ln:(x,p,r)=>'|a| + |b| = '+qs(x)+' + '+qs(qm(x,p.k))+' = '+r});
/* street-centre: farthest trip from the best site, half the larger of the u and v ranges */
nl('21·logi.far',{cite:'the street-centre technique',mk:()=>({k:pick([Q(1,2),Q(2,3),Q(3,4),Q(1,3)])}),
  say:(p,x,nm)=>'customers on a street grid span '+nm+' km in x + y and '+qs(p.k)+' of that in x − y; give the farthest trip in kilometres from the best site',
  f:(x,p)=>qpos(x)&&x.p<=400?qd(x,Q(2)):null,
  w:(x,p)=>W_r21logi(qd(x,Q(2)),[['the whole range is taken, not its half',x],['the smaller range is used',qd(qm(x,p.k),Q(2))],['the two half ranges are added',qd(qm(x,qa(Q(1),p.k)),Q(2))]]),
  ln:(x,p,r)=>'half the larger range: '+qs(x)+' ÷ 2 = '+r});
/* cheapest-tree: a tree joining n towns takes n − 1 links */
nl('21·logi.tree',{cite:'the cheapest-tree technique',mk:()=>({}),
  say:(p,x,nm)=>'a cheapest tree joins '+nm+' towns, taking links shortest first and skipping any that closes a loop; give how many links it ends with',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=60?Q(n-1):null; },
  w:x=>{ const n=wh(x); return W_r21logi(Q(n-1),[['a link is counted for every town',n],['every pair of towns is linked',n*(n-1)/2],['the junction count, n − 2, is given',n-2]]); },
  ln:(x,p,r)=>qs(x)+' towns − 1 = '+r});
/* junction-network: n towns need at most n − 2 junctions */
nl('21·logi.junc',{cite:'the junction-network technique',mk:()=>({}),
  say:(p,x,nm)=>'a road network is to join '+nm+' towns, adding junctions where three links meet at 120°; give the most junctions worth adding',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=60?Q(n-2):null; },
  w:x=>{ const n=wh(x); return W_r21logi(Q(n-2),[['a junction is allowed for every town',n],['the links of a tree, n − 1, are counted',n-1],['a junction is taken for every three towns',n%3===0?n/3:null],['a junction is taken where four links meet, halving the count',n%2===0&&n>=6?n/2-1:null]]); },
  ln:(x,p,r)=>qs(x)+' − 2 = '+r});
sd('21·logi.counts','21·logi','towns, ranges and distances',()=>pick([pick([3,4,5,6,8,10]),pick([4,8,12,16,20])]));
//@st
const PR_r21logi=[['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]], BS_r21logi={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9]};
const OK_r21logi=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of PR_r21logi){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!BS_r21logi[b]) continue; const [lo,hi]=BS_r21logi[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21logi=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21logi(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const qlt_r21logi=(a,b)=>a.p*b.q<b.p*a.q, F_r21logi=a=>a.p/a.q, sub_r21logi=(a,b)=>qa(a,qn(b));
/* weighted-region: kilometres between two depots to kilometres from the first to the border, d/2 + (w_A − w_B)/(2d) */
T('21·logi.border','21·logi','kilometres','kilometres','the weighted-region technique',
  (q,c)=>{ const d=F_r21logi(q.v); if(d<2||d>200) return null; const C=pk([[36,4],[16,4],[25,9],[64,16],[49,1],[100,36],[9,1]].filter(([a,b])=>{ const x=qa(qd(q.v,Q(2)),qd(Q(a-b),qm(Q(2),q.v))); return qlt_r21logi(x,q.v)&&OK_r21logi(x,'kilometres'); }));
    return C?{a:C[0],b:C[1]}:null; },
  p=>'that is the distance between two depots, the first given a head start of '+p.a+' square kilometres and the second '+p.b+'; each customer goes where the squared distance less the head start is least, so the squares cancel and the border is a straight line square to the line joining them, at half the distance plus the difference of the head starts over twice the distance: find how far the border lies from the first depot, in kilometres',
  (p,x)=>qa(qd(x,Q(2)),qd(Q(p.a-p.b),qm(Q(2),x))),
  (p,x)=>V_r21logi(qa(qd(x,Q(2)),qd(Q(p.a-p.b),qm(Q(2),x))),'kilometres',[[qd(x,Q(2)),'the border is put halfway, the head starts left out'],[sub_r21logi(qd(x,Q(2)),qd(Q(p.a-p.b),qm(Q(2),x))),'the border is moved toward the bigger head start'],[qa(qd(x,Q(2)),qd(Q(p.a-p.b),x)),'the difference is divided by the distance, not twice it'],[qa(qd(x,Q(2)),qd(Q(p.a-p.b),Q(2))),'the difference is halved but not divided by the distance']]));
//@src
S('21·logi.s_depots','21·logi','kilometres','two depots on a road',()=>{ const n=pk([6,8,10,12,15,20,25]), w=pk(WHO); return {v:Q(n),story:w+' plans deliveries from two depots on a coast road at '+AT()+': they are '+n+' km apart.'}; });
