/* 40·comp15 How Do You Keep a Large Program Easy to Change? (programming languages, rung 40). Techniques: plain-step,
   picture-to-tables, states, hiding, five-rules, tidy-up, talk-to-neighbours, named-fault, package-count, cards, essay.
   No amount with a unit on the page, so no stations and no sources: number links only, on the counts the page works with.
   Numbers only from the page: kinds of thing become tables, a many-to-many link a table of its own; every pair of a state and
   an event must be decided; I = out/(in + out), D = |A + I − 1| (dates: in 3, out 0, A 1/2, D 1/2; fines: in 1, out 2, I 2/3).
   The counts of kinds, links, states and events in the links are made-up cases.
   No link: plain-step, hiding, five-rules, tidy-up, talk-to-neighbours, named-fault, cards and essay work on shapes, promises
   and readings of code, not on amounts. */
//@nl
const W_r40comp15=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&r.p*q.q===q.p*r.q)||o.some(z=>z[1].p*q.q===q.p*z[1].q)) continue; o.push([why,q]); } return o.slice(0,3); };
/* picture-to-tables: each kind of thing a table, the one side's key into the many side, each many-to-many link a table of its own */
nl('40·comp15.tables',{cite:'the picture-to-tables technique',mk:()=>{ const m=pick([1,2,3]); return {m,o:pick([1,2,3,4].filter(o=>o!==m))}; },
  say:(p,x,nm)=>'a things-and-links picture has '+nm+' kinds of thing, '+p.o+' one-to-many '+(p.o===1?'link':'links')+' and '+p.m+' many-to-many '+(p.m===1?'link':'links')+'; give how many tables it becomes',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=2&&n<=60?Q(n+p.m):null; },
  w:(x,p)=>{ const n=wh(x); return W_r40comp15(Q(n+p.m),[['each many-to-many link is kept as a column in one of the tables',n],['every link is given a table of its own',n+p.m+p.o],['the one-to-many links get tables and the many-to-many ones do not',n+p.o],['each many-to-many link is given a table at each end',n+2*p.m]]); },
  ln:(x,p,r)=>'one table a kind of thing, one a many-to-many link: '+qs(x)+' + '+p.m+' = '+r});
/* states: every pair of a state and an event must say which state follows or that the event cannot happen there */
nl('40·comp15.pairs',{cite:'the states technique',mk:()=>({e:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a picture of states has '+nm+' states and '+p.e+' events, one state with no arrow out; give how many state-and-event pairs must each be decided',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=3&&n*p.e<=999?Q(n*p.e):null; },
  w:(x,p)=>{ const n=wh(x); return W_r40comp15(Q(n*p.e),[['the states and events are added, not paired',n+p.e],['the state with no arrow out is left out, though its pairs must be said too',(n-1)*p.e],['one answer is given for each state',n],['one answer is given for each event',p.e]]); },
  ln:(x,p,r)=>'states × events = '+qs(x)+' × '+p.e+' = '+r});
/* package-count: a package's share out I = out/(in + out) */
nl('40·comp15.shareout',{cite:'the package-count technique',mk:()=>({i:pick([1,2,3,4,5,6])}),
  say:(p,x,nm)=>'a package has '+p.i+' '+(p.i===1?'arrow':'arrows')+' in from packages that use it and '+nm+' arrows out to packages it uses; give its share out I',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<1||n>999) return null; const r=Q(n,n+p.i); return r.q<=12?r:null; },
  w:(x,p)=>{ const n=wh(x); return W_r40comp15(Q(n,n+p.i),[['the arrows in are put over all the arrows',Q(p.i,n+p.i)],['the arrows out are put over the arrows in',Q(n,p.i)],['the arrows in are put over the arrows out',Q(p.i,n)],['the arrows are added, not shared',n+p.i]]); },
  ln:(x,p,r)=>'I = out/(in + out) = '+qs(x)+'/('+p.i+' + '+qs(x)+') = '+r});
/* package-count: a package's distance from the line, D = |A + I − 1| */
nl('40·comp15.dist',{cite:'the package-count technique',mk:()=>pick([{i:1,a:Q(0)},{i:2,a:Q(0)},{i:3,a:Q(1,2)},{i:1,a:Q(1,2)},{i:2,a:Q(1,3)},{i:4,a:Q(1,4)},{i:3,a:Q(1)}]),
  say:(p,x,nm)=>'a package has '+p.i+' '+(p.i===1?'arrow':'arrows')+' in and '+nm+' arrows out, and a share '+qs(p.a)+' of its kinds are promises only; give its distance D = |A + I − 1| from the line A + I = 1',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<1||n+p.i>12) return null; const s=qa(qa(p.a,Q(n,n+p.i)),Q(-1)), d=s.p<0?Q(-s.p,s.q):s; return d.p>0?d:null; },
  w:(x,p)=>{ const n=wh(x), I=Q(n,n+p.i), ab=v=>v.p<0?Q(-v.p,v.q):v, s=qa(qa(p.a,I),Q(-1)), r=ab(s); return W_r40comp15(r,[['the 1 is left out',qa(p.a,I)],['the share out is taken as in over all the arrows',ab(qa(qa(p.a,Q(p.i,n+p.i)),Q(-1)))],['the promise share is taken away, not added',ab(qa(qa(I,qm(p.a,Q(-1))),Q(-1)))],['the share out is taken as out over in',ab(qa(qa(p.a,Q(n,p.i)),Q(-1)))]]); },
  ln:(x,p,r)=>'I = '+qs(x)+'/('+p.i+' + '+qs(x)+'); D = |'+qs(p.a)+' + I − 1| = '+r});
sd('40·comp15.counts','40·comp15','counts of kinds, states and arrows',()=>pick([pick([1,2,3,4,5,6]),pick([2,3,4,5,6,8]),pick([3,4,5,6,7,9,10])]));
