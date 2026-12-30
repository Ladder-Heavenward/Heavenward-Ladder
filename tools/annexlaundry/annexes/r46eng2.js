/* 46·eng2 How Does a Machine Keep Working Through Failures It Cannot See? (engineering). Techniques: shape-of-failure, any-k, mode,
   molar-memory. Numbers only from the page: stops cost 2f + 1 copies, lies 3f + 1, and 3f copies are too few; some f + 1 of n copies
   failing is counted by the choosing table (three of five: 10 ways); acting on k of n leaves n − k failures survived and quorums that
   meet in 2k − n; memory = parts × entries × 8 bytes (1000 × 16 × 8, 1000 × 1 × 8 = 8000); n machines watching every other keep about
   n · n records, watching three neighbours 3n; a fading score is halved each period and 1 added on a report.
   Entry sizes, part counts and machine counts in the stations are made-up cases.
   No link: the mode technique picks a fixed way of running by who answers, a choice and not an amount; the chances of 0.1 and 0.01 on
   the page give answers with denominators far past twelve, so the chance of a held quorum is left out. */
//@nl
const W_r46eng2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* shape-of-failure: copies needed to outlast f stops, 2f + 1, or f machines that may lie, 3f + 1 */
nl('46·eng2.copies',{cite:'the shape-of-failure technique',mk:()=>({lie:pick([0,1])}),
  say:(p,x,nm)=>'a store must keep working through '+nm+' failed copies, and its copies '+(p.lie?'may lie, saying different things to different machines':'only stop for good')+'; give how many copies it needs',
  f:(x,p)=>{ const f=wh(x); return f&&f>=1&&f<=300?Q(p.lie?3*f+1:2*f+1):null; },
  w:(x,p)=>{ const f=wh(x); return p.lie?W_r46eng2(Q(3*f+1),[['3f copies are taken as enough, though they are too few',3*f],['the count for parts that only stop is used',2*f+1],['one spare copy a failure is taken as enough',2*f]])
    :W_r46eng2(Q(2*f+1),[['the one copy that makes a majority is forgotten',2*f],['the count for machines that may lie is used',3*f+1],['one spare copy is taken as enough',f+1]]); },
  ln:(x,p,r)=>(p.lie?'3 · ':'2 · ')+qs(x)+' + 1 = '+r});
/* shape-of-failure: the ways some k of n copies can all fail within one repair window, the choosing table */
nl('46·eng2.ways',{cite:'the shape-of-failure technique',mk:()=>({k:pick([2,3])}),
  say:(p,x,nm)=>'a store keeps '+nm+' copies, each able to fail on its own within one repair window; give the number of ways some '+p.k+' of them can fail, the count the chance of '+p.k+' failures is built on',
  f:(x,p)=>{ const n=wh(x); if(!n||n<=p.k||n>18) return null; const c=p.k===2?n*(n-1)/2:n*(n-1)*(n-2)/6; return c<=999?Q(c):null; },
  w:(x,p)=>{ const n=wh(x), c=p.k===2?n*(n-1)/2:n*(n-1)*(n-2)/6; return W_r46eng2(Q(c),[['the order of the failures is counted, though it adds nothing',p.k===2?n*(n-1):n*(n-1)*(n-2)],['the ways for one fewer failure are counted',p.k===2?n:n*(n-1)/2],['each copy is taken to have '+p.k+' ways',n*p.k]]); },
  ln:(x,p,r)=>'choose '+p.k+' of '+qs(x)+': '+(p.k===2?qs(x)+' · '+(wh(x)-1)+' ÷ 2':qs(x)+' · '+(wh(x)-1)+' · '+(wh(x)-2)+' ÷ 6')+' = '+r});
/* any-k: n copies, act once a majority has answered: n − k failures survived, k the smallest majority */
nl('46·eng2.survive',{cite:'the any-k technique',mk:()=>({}),
  say:(p,x,nm)=>'a design sends each request to '+nm+' copies and acts as soon as a majority of them has answered, so that any two answering sets meet; give how many copies may fail with a quorum still alive',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=999?Q(n-Math.floor(n/2)-1):null; },
  w:x=>{ const n=wh(x), k=Math.floor(n/2)+1; return W_r46eng2(Q(n-k),[['the majority itself is given as the failures survived',k],['half the copies are taken to fail',Q(n,2)],['all but one copy are taken to fail',n-1],['one more failure is taken as survived, the last answer left out',n-k+1]]); },
  ln:(x,p,r)=>{ const n=wh(x), k=Math.floor(n/2)+1; return 'smallest majority of '+qs(x)+' = '+k+'; failures survived = '+qs(x)+' − '+k+' = '+r; }});
/* any-k: two answering sets of k among n copies share at least 2k − n; here k = n − f */
nl('46·eng2.overlap',{cite:'the any-k technique',mk:()=>({f:pick([1,2,3])}),
  say:(p,x,nm)=>'a design keeps '+nm+' copies and acts once all but '+p.f+' of them have answered; give the fewest copies two answering sets must share',
  f:(x,p)=>{ const n=wh(x); return n&&n>2*p.f&&n<=999?Q(n-2*p.f):null; },
  w:(x,p)=>{ const n=wh(x); return W_r46eng2(Q(n-2*p.f),[['the copies left out of one set are taken off once only',n-p.f],['the failures survived are given',p.f],['the two sets are added without taking off the copies there are',2*(n-p.f)]]); },
  ln:(x,p,r)=>'k = '+qs(x)+' − '+p.f+'; 2k − n = 2 · '+(wh(x)-p.f)+' − '+qs(x)+' = '+r});
/* molar-memory: a fading score, halved each period, plus 1 on a reported fault */
nl('46·eng2.fade',{cite:'the molar-memory technique',mk:()=>({rep:pick([0,1,1])}),
  say:(p,x,nm)=>'a fading score kept about one part stands at '+nm+'; each period it is halved, and 1 is added if a fault was reported; this period a fault '+(p.rep?'is':'is not')+' reported: give the new score',
  f:(x,p)=>x&&x.p>0&&x.q<=6&&x.p<=40*x.q?(p.rep?qa(qm(x,Q(1,2)),Q(1)):qm(x,Q(1,2))):null,
  w:(x,p)=>p.rep?W_r46eng2(qa(qm(x,Q(1,2)),Q(1)),[['the halving is forgotten',qa(x,Q(1))],['the 1 is added before halving',qm(qa(x,Q(1)),Q(1,2))],['the report is left out',qm(x,Q(1,2))]])
    :W_r46eng2(qm(x,Q(1,2)),[['1 is added though no fault was reported',qa(qm(x,Q(1,2)),Q(1))],['the score is left as it was',x],['the score is halved twice',qm(x,Q(1,4))]]),
  ln:(x,p,r)=>qs(x)+' ÷ 2'+(p.rep?' + 1':'')+' = '+r});
/* molar-memory: records kept when machines watch each other, all others or three neighbours */
nl('46·eng2.records',{cite:'the molar-memory technique',mk:()=>({all:pick([0,1])}),
  say:(p,x,nm)=>'in a group of '+nm+' machines each keeps one record about '+(p.all?'every other machine':'each of its three neighbours')+'; give how many records the group keeps',
  f:(x,p)=>{ const n=wh(x); return n&&n>=4&&n<=31?Q(p.all?n*(n-1):3*n):null; },
  w:(x,p)=>{ const n=wh(x); return p.all?W_r46eng2(Q(n*(n-1)),[['each machine keeps a record about itself too',n*n],['each pair is taken to share one record',n*(n-1)/2],['one record a machine',n]])
    :W_r46eng2(Q(3*n),[['every machine watches every other',n*(n-1)],['each pair of neighbours is taken to share one record',3*n/2],['three records in all',3]]); },
  ln:(x,p,r)=>p.all?qs(x)+' · ('+qs(x)+' − 1) = '+r:'3 · '+qs(x)+' = '+r});
sd('46·eng2.counts','46·eng2','counts of copies, failures and machines',()=>pick([pick([1,2,3,4]),pick([5,7,9,11]),pick([6,10,12,20])]));
//@st
const OK_r46eng2=v=>{ if(!v||!(v.p>0)||!nice(v)) return false; let f=qf(v); if(!isFinite(f)||f>99999) return false; if(Math.abs(f-Math.round(f))>1e-9) return false; while(f>=1000) f/=1000; return f>=1&&Math.abs(f*10-Math.round(f*10))<1e-6; };
const V_r46eng2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r46eng2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* molar-memory: bytes of one entry to the bytes a watcher keeps, parts × entries × size */
T('46·eng2.mem','46·eng2','bytes','bytes','the molar-memory technique',
  q=>{ const c=pk([[1000,1],[100,16],[500,16],[200,10],[1000,4],[50,100]].filter(([P,E])=>{ const v=qm(q.v,Q(P*E)); return OK_r46eng2(v)&&V_r46eng2(v,[[qm(q.v,Q(P)),''],[qm(q.v,Q(E)),''],[qa(q.v,Q(P*E)),''],[qm(q.v,Q(P*E*8)),'']]).length===3; })); return c?{P:c[0],E:c[1]}:null; },
  p=>'that is the size of one entry a watcher keeps about a part; it keeps '+(p.E===1?'one fading score':'the last '+p.E+' entries, in a ring,')+' for each of '+p.P.toLocaleString('en-US')+' parts: find the memory it needs in bytes',
  (p,x)=>qm(x,Q(p.P*p.E)),
  (p,x)=>V_r46eng2(qm(x,Q(p.P*p.E)),[[qm(x,Q(p.P)),'the entries kept for each part are left out'],[qm(x,Q(p.E)),'the parts are left out, as if one part were watched'],[qa(x,Q(p.P*p.E)),'the entries are added to the size, not multiplied'],[qm(x,Q(p.P*p.E*8)),'the size is taken as bits and turned to bytes the wrong way']]));
/* molar-memory: bytes of one record to the bytes a group keeps when each machine watches others */
T('46·eng2.watch','46·eng2','bytes','bytes','the molar-memory technique',
  q=>{ const c=pk([[10,1],[20,1],[50,1],[100,0],[200,0],[1000,0]].filter(([n,a])=>{ const v=qm(q.v,Q(a?n*(n-1):3*n)); return OK_r46eng2(v)&&V_r46eng2(v,[[qm(q.v,Q(n*n)),''],[qm(q.v,Q(n)),''],[qm(q.v,Q(a?3*n:n*(n-1))),''],[qm(q.v,Q(a?n*(n-1)/2:3*n/2)),'']]).length===3; })); return c?{n:c[0],a:c[1]}:null; },
  p=>'that is the size of one record a machine keeps about another; in a group of '+p.n.toLocaleString('en-US')+' machines each keeps a record about '+(p.a?'every other machine':'each of three neighbours')+': find the memory the group needs in bytes',
  (p,x)=>qm(x,Q(p.a?p.n*(p.n-1):3*p.n)),
  (p,x)=>V_r46eng2(qm(x,Q(p.a?p.n*(p.n-1):3*p.n)),p.a?[[qm(x,Q(p.n*p.n)),'each machine keeps a record about itself too'],[qm(x,Q(p.n*(p.n-1)/2)),'each pair is taken to share one record'],[qm(x,Q(p.n)),'one record a machine'],[qm(x,Q(3*p.n)),'three neighbours are counted instead of all']]
    :[[qm(x,Q(p.n*(p.n-1))),'every machine is taken to watch every other'],[qm(x,Q(p.n)),'one record a machine'],[qm(x,Q(3*p.n/2)),'each pair of neighbours is taken to share one record'],[qm(x,Q(p.n*p.n)),'every machine watches all, itself too']]));
//@src
S('46·eng2.s_entry','46·eng2','bytes','one entry a watcher keeps',()=>{ const n=pk([8,8,16,24,32,40]), w=pk(WHO); return {v:Q(n),story:w+' sets out the record a fault watcher keeps at '+AT()+': one entry about one part takes '+n+' bytes.'}; });
