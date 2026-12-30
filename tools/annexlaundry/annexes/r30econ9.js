/* 30·econ9 How Likely Is One Vote to Decide It? (economics, rung 30). Techniques: decisive-vote, square-root, tight-group,
   many-judges, rule-trial, shortest-cut, outlier.
   Numbers only from the page: a tie among 100 others is C(100, 50) of the 2¹⁰⁰ patterns; clubs of 100, 400 and 900 members get
   weights 10, 20 and 30, not 1, 4 and 9; a majority of three judges needs two right; the run-count width is at most 1/√(4n);
   five districts split 3 to 2 first, never 4 to 1, in a town of 3 km by 2 km.
   No link: tight-group shares are counted from lists of groups; the outlier share is a count out of 1,000 maps, past what a
   card shows as a fraction; a large panel's chance is read from the bell. */
//@nl
const W_r30econ9=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const C_r30econ9=(n,k)=>{ let c=1; for(let i=1;i<=k;i++) c=c*(n-k+i)/i; return Math.round(c); };
/* decisive-vote: the patterns of n others' votes that tie, C(n, n/2) */
nl('30·econ9.ties',{cite:'the decisive-vote technique',mk:()=>({}),
  say:(p,x,nm)=>'one vote decides only when '+nm+' other voters split exactly evenly between yes and no; give how many patterns of their votes are ties',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=10&&n%2===0?Q(C_r30econ9(n,n/2)):null; },
  w:x=>{ const n=wh(x), r=C_r30econ9(n,n/2); return W_r30econ9(Q(r),[['every pattern of the votes is counted',Math.pow(2,n)],['the even split is taken as one pattern',1],['the yeses are counted, not the patterns',n/2],['the patterns with one more yes are counted too',r+C_r30econ9(n,n/2+1)]]); },
  ln:(x,p,r)=>{ const n=wh(x); return 'C('+n+', '+(n/2)+') = '+r; }});
/* square-root: a body of n members gets a weight in proportion to √n */
nl('30·econ9.root',{cite:'the square-root technique',mk:()=>({}),
  say:(p,x,nm)=>'a club of '+nm+' members sends one delegate to a council, casting its weight as one bloc; a member’s chance of deciding at home falls as one over the root of the membership: give the club’s weight under the square-root rule, one unit a root',
  f:x=>{ const n=wh(x); if(!n||n<4) return null; const s=Math.round(Math.sqrt(n)); return s*s===n?Q(s):null; },
  w:x=>{ const n=wh(x), s=Math.round(Math.sqrt(n)), t=Math.round(Math.sqrt(s)); return W_r30econ9(Q(s),[['the weight is set in proportion to the members',n],['the members are counted in hundreds',n%100===0?n/100:null],['the chance of deciding at home is given instead of the weight',Q(1,s)],['the root is taken twice',t*t===s?t:null],['the root is doubled',2*s]]); },
  ln:(x,p,r)=>'√'+qs(x)+' = '+r});
/* many-judges: a panel of n judges, n odd, is right by majority when more than half are right */
nl('30·econ9.major',{cite:'the many-judges technique',mk:()=>({}),
  say:(p,x,nm)=>'a panel of '+nm+' judges, an odd number, decides by majority; give the fewest judges who must be right for the panel to be right',
  f:x=>{ const n=wh(x); return n&&n>=3&&n%2===1&&n<=999?Q((n+1)/2):null; },
  w:x=>{ const n=wh(x); return W_r30econ9(Q((n+1)/2),[['half the panel, rounded down, is taken',(n-1)/2],['every judge is taken to need to be right',n],['one more than half is rounded up again',(n+3)/2]]); },
  ln:(x,p,r)=>'('+qs(x)+' + 1) ÷ 2 = '+r});
/* rule-trial: the run-count width of a share is at most 1/√(4n) */
nl('30·econ9.width',{cite:'the rule-trial technique',mk:()=>({}),
  say:(p,x,nm)=>'a computer draws '+nm+' clubs and counts how often a voting rule picks the pair winner; give the most the run-count width of that share can be, one over the root of four times the clubs',
  f:x=>{ const n=wh(x); if(!n||n<4) return null; const s=Math.round(Math.sqrt(n)); return s*s===n&&2*s<=12?Q(1,2*s):null; },
  w:x=>{ const n=wh(x), s=Math.round(Math.sqrt(n)); return W_r30econ9(Q(1,2*s),[['the four is left out',Q(1,s)],['the root is left off',Q(1,4*n)],['the four is taken outside the root',Q(1,4*s)]]); },
  ln:(x,p,r)=>'1/√(4 × '+qs(x)+') = '+r});
/* shortest-cut: k districts are cut first in the ratio of the larger half of k to the smaller */
nl('30·econ9.split',{cite:'the shortest-cut technique',mk:()=>({}),
  say:(p,x,nm)=>'a region is to be cut into '+nm+' districts of equal population by the shortest-cut rule; give how many districts lie on the larger side of the first cut',
  f:x=>{ const k=wh(x); return k&&k>=3&&k<=99?Q(Math.ceil(k/2)):null; },
  w:x=>{ const k=wh(x); return W_r30econ9(Q(Math.ceil(k/2)),[['one district is cut off first',k-1],['the smaller side is given',Math.floor(k/2)],['the region is halved as if the count were even',k%2?null:k/2+1]]); },
  ln:(x,p,r)=>'the larger half of '+qs(x)+' = '+r});
sd('30·econ9.counts','30·econ9','voters, members, judges and districts',()=>pick([pick([2,4,6,8,10]),pick([16,25,36,100,400,900]),pick([3,5,7,9,11,101]),pick([4,9,16,25,36])]));
//@st
const ok_r30econ9=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(Math.round(f*10)-f*10)<1e-6; };
const V_r30econ9=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!ok_r30econ9(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* shortest-cut: a town's area to the area on the larger side of the first cut, homes spread evenly */
T('30·econ9.cut','30·econ9','square kilometres','square kilometres','the shortest-cut technique',
  q=>{ const k=pk([3,5,7].filter(k=>{ const r=qm(q.v,Q((k+1)/2,k)); return ok_r30econ9(r)&&nice(r)&&qf(q.v)<=999; })); return k?{k,a:(k+1)/2}:null; },
  p=>'that is the area of a town with its homes spread evenly, to be cut into '+p.k+' districts of equal population by the shortest-cut rule, so the first cut leaves the homes '+p.a+' to '+(p.k-p.a)+': find the area on the larger side in square kilometres',
  (p,x)=>qm(x,Q(p.a,p.k)),
  (p,x)=>V_r30econ9(qm(x,Q(p.a,p.k)),[[qm(x,Q(1,2)),'the town is halved'],[qm(x,Q(p.k-1,p.k)),'one district is cut off first'],[qm(x,Q(1,p.k)),'one district’s area is given']]));
//@src
S('30·econ9.s_town','30·econ9','square kilometres','a town to cut into districts',()=>{ const n=pk([6,10,14,15,20,21,30,35,42]), w=pk(WHO); return {v:Q(n),story:w+' maps a town for its council districts at '+AT()+': it covers '+n+' square kilometres.'}; });
