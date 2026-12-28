/* 18·logi4 Which Whole-Number Plan Is Best? (logistics, rung 18). Techniques: cover, reach, cut, guess-and-pack, share-and-round.
   Numbers only from the page: a café needing 2, 4, 3 and 2 people, shifts of two periods in a row, floor 4 + 2 = 6; wood x + 2y ≤ 5 and
   hours 2x + y ≤ 6 added to 3x + 3y ≤ 11, so x + y ≤ 3; jobs 3, 3, 2, 2, 2 on two machines, floor the larger of 12/2 and 3, sure bound
   12, guesses 9 then 7.5; printers loaded 2 and 2 with a shared job of 3, finish 3.5, rounded within twice. Other needs, loads and job
   totals are cases.
   No link: the reach technique picks sites by which villages they reach, a matter of sets, and its count of stations cannot be had from
   a number alone. No new units. */
//@nl
const W3_r18logi4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* a link answers only for a positive amount in hand, and only when three distinct slips survive */
const NL_r18logi4=(id,o)=>nl(id,Object.assign({},o,{f:(x,p)=>{ if(!x||!(x.p>0)||!(x.q>=1)) return null; let r=null, w=[]; try{ r=o.f(x,p); }catch(e){ return null; } if(r==null) return null; const R=typeof r==='number'?Q(r):r; if(!R||!(R.p>0)||!(R.q>=1)||R.p>999||R.q>12) return null; try{ w=o.w(x,p)||[]; }catch(e){ return null; } return w.length>=3?R:null; }}));
const RT_r18logi4=n=>{ if(!(n>=0)||!Number.isInteger(n)) return null; const r=Math.round(Math.sqrt(n)); return r*r===n?r:null; };
/* cover: the floors of two periods that share no shift, midday and evening, added give a floor on the shifts */
NL_r18logi4('18·logi4.cover',{cite:'the cover technique',mk:()=>({a:pick([1,2,3]),b:pick([2,3,4]),c:pick([1,2,3])}),
  say:(p,x,nm)=>'a café needs at least '+p.a+', '+nm+', '+p.b+' and '+p.c+' people on in its morning, midday, afternoon and evening, and each shift covers two periods in a row; give the floor on the number of shifts from midday and evening, which share no shift',
  f:(x,p)=>{ const n=wh(x); return n&&n<=30?Q(n+p.c):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r18logi4(Q(n+p.c),[['every period’s need is added',p.a+n+p.b+p.c],['midday and afternoon are added, though the middle shift covers both',n+p.b],['the largest need alone is taken',Math.max(p.a,n,p.b,p.c)],['the needs are added and halved, as if each shift counted twice',(p.a+n+p.b+p.c)%2?null:(p.a+n+p.b+p.c)/2]]); },
  ln:(x,p,r)=>'midday + evening = '+qs(x)+' + '+p.c+' = '+r});
/* cut: limits added to k x + k y ≤ s give x + y ≤ s/k, rounded down for whole plans */
NL_r18logi4('18·logi4.cut',{cite:'the cut technique',mk:()=>({k:pick([2,3,4])}),
  say:(p,x,nm)=>'two limits are added to give '+p.k+'x + '+p.k+'y ≤ '+nm+', and every plan must be whole; give the largest whole number that x + y can be, the new limit that cuts the fractional corner off',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.k&&n<=200&&n%p.k!==0?Q(Math.floor(n/p.k)):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r18logi4(Q(Math.floor(n/p.k)),[['the right side is not rounded, so the corner sits on the line',qd(x,Q(p.k))],['the right side is rounded up',Math.ceil(n/p.k)],['the sum is not divided by '+p.k,n],['one too many is taken off in the rounding',Math.floor(n/p.k)-1]]); },
  ln:(x,p,r)=>'x + y ≤ '+qs(x)+' ÷ '+p.k+' = '+qs(qd(x,Q(p.k)))+', rounded down: '+r});
/* guess-and-pack: the floor on the finish, the larger of the total over the machines and the longest job */
NL_r18logi4('18·logi4.bound',{cite:'the guess-and-pack technique',mk:()=>({m:pick([2,3]),L:pick([3,4,5,6,8])}),
  say:(p,x,nm)=>'jobs to run on '+p.m+' like machines take '+nm+' hours in all, the longest of them '+p.L+' hours; give the floor on the finish, in hours',
  f:(x,p)=>{ const n=wh(x); return n&&n>=p.L+2&&n<=120?(qlt(qd(x,Q(p.m)),Q(p.L))?Q(p.L):qd(x,Q(p.m))):null; },
  w:(x,p)=>{ const t=qd(x,Q(p.m)), big=qlt(t,Q(p.L)); return W3_r18logi4(big?Q(p.L):t,[[big?'the longest job is forgotten':'the longest job is taken as the floor',big?t:Q(p.L)],['the total is taken as the finish, as on one machine',x],['the smaller of the two is taken',big?t:Q(p.L)],['the longest job is added to the share',qa(t,Q(p.L))],['the total is shared over one machine more',qd(x,Q(p.m+1))]]); },
  ln:(x,p,r)=>'larger of '+qs(x)+' ÷ '+p.m+' = '+qs(qd(x,Q(p.m)))+' and '+p.L+': '+r});
/* guess-and-pack: the next guess, halfway between the floor and the upper bound */
NL_r18logi4('18·logi4.guess',{cite:'the guess-and-pack technique',mk:()=>({L:pick([4,5,6,8,10])}),
  say:(p,x,nm)=>'a guess-and-pack search has a floor of '+p.L+' hours on the finish and an upper bound of '+nm+' hours; give the next guess, halfway between, in hours',
  f:(x,p)=>qlt(Q(p.L),x)&&qlt(x,Q(100))&&x.q<=2?qd(qa(x,Q(p.L)),Q(2)):null,
  w:(x,p)=>W3_r18logi4(qd(qa(x,Q(p.L)),Q(2)),[['the floor is forgotten and the bound halved',qd(x,Q(2))],['the gap itself is given',qsub(x,Q(p.L))],['half the gap is given, not added to the floor',qd(qsub(x,Q(p.L)),Q(2))]]),
  ln:(x,p,r)=>'('+p.L+' + '+qs(x)+') ÷ 2 = '+r});
/* share-and-round: a job shared between two machines so both finish together, (a + b + job) ÷ 2 */
NL_r18logi4('18·logi4.balance',{cite:'the share-and-round technique',mk:()=>pick([{a:2,b:2},{a:2,b:4},{a:1,b:3},{a:3,b:4},{a:4,b:6}]),
  say:(p,x,nm)=>'one printer is already loaded with '+p.a+' hours of jobs and the other with '+p.b+', and a job of '+nm+' hours on either is shared between them so both finish together; give the shared finish, in hours',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.b-p.a&&n<=40?Q(p.a+p.b+n,2):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r18logi4(Q(p.a+p.b+n,2),[['the job is not shared but put whole on the less-loaded printer',p.a+n],['the job is put whole on the busier printer',p.b+n],['the loads and the job are shared over three',Q(p.a+p.b+n,3)],['the job is halved but the loads are not shared',Q(2*p.b+n,2)]]); },
  ln:(x,p,r)=>'('+p.a+' + '+p.b+' + '+qs(x)+') ÷ 2 = '+r});
sd('18·logi4.counts','18·logi4','needs, limits and hours',()=>pick([pick([2,3,4,5,6]),pick([11,13,14,17,19,22]),pick([12,15,18,20,24,9])]));
//@st
const B_r18logi4=BigInt, PR_r18logi4=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]], BS_r18logi4={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can show: an SI unit 1.0 to 999.9 with a front part, any other unit nice() and four figures at most */
const S4_r18logi4=v=>{ if(v.q!==1) return true; return String(v.p).replace(/0+$/,'').length<=4; };
const OK_r18logi4=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r18logi4){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r18logi4[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000&&S4_r18logi4(v); const [lo,hi]=BS_r18logi4[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r18logi4(Math.round(v.p)), d=B_r18logi4(v.q); if(k>=0) n*=B_r18logi4(10)**B_r18logi4(k); else d*=B_r18logi4(10)**B_r18logi4(-k); if(n%d!==B_r18logi4(0)) continue; const t=n/d; if(t>=B_r18logi4(10)&&t<B_r18logi4(10000)) return true; } return false; };
const V_r18logi4=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r18logi4(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const PK_r18logi4=(cs,F,W,u,q)=>{ if(!q||!q.v||!(q.v.p>0)||!(q.v.q>=1)) return null; const ok=cs.filter(p=>{ try{ return OK_r18logi4(F(p,q.v),u)&&W(p,q.v).length>=3; }catch(e){ return false; } }); return ok.length?pk(ok):null; };
const sub_r18logi4=(a,b)=>qa(a,qn(b)), DS_r18logi4=v=>String(+(v.p/v.q).toFixed(4));
/* guess-and-pack: the jobs' total hours over the machines, the floor on the finish when no job is longer */
const F_r18logi4_floor=(p,x)=>qd(x,Q(p.m)),
  W_r18logi4_floor=(p,x)=>V_r18logi4(F_r18logi4_floor(p,x),[[x,'the total is taken as the finish, as on one machine'],[qm(x,Q(p.m)),'the total is multiplied by the machines'],[qd(x,Q(p.m+1)),'the total is shared over one machine more'],[qd(x,Q(2*p.m)),'the share is halved again, as if the guess were the floor']],'hours');
T('18·logi4.floor','18·logi4','hours','hours','the guess-and-pack technique',
  q=>qf(q.v)>=4&&qf(q.v)<=600?PK_r18logi4([2,3,4,5].map(m=>({m})),F_r18logi4_floor,W_r18logi4_floor,'hours',q):null,
  p=>'that is the total of the job times to run on '+p.m+' like machines, no job longer than its share; no finish can beat the total over the machines: find that floor on the finish, in hours',
  F_r18logi4_floor,W_r18logi4_floor);
/* share-and-round: the shared finish T to the promise for the rounded plan, at most T plus one job, so twice T */
const F_r18logi4_twice=(p,x)=>qm(x,Q(2)),
  W_r18logi4_twice=(p,x)=>V_r18logi4(F_r18logi4_twice(p,x),[[x,'the rounding is taken to cost nothing'],[qm(x,Q(3)),'two shared jobs are let pile onto one machine'],[qm(x,Q(3,2)),'the shared job is taken to add only half of T']],'hours');
T('18·logi4.twice','18·logi4','hours','hours','the share-and-round technique',
  q=>qf(q.v)>0&&qf(q.v)<=300?PK_r18logi4([{}],F_r18logi4_twice,W_r18logi4_twice,'hours',q):null,
  ()=>'that is the finish of a plan in which jobs may be shared between unequal machines, each job let run only where it takes at most that long; at a corner at most one job is shared for each machine, and giving each machine one of them adds at most one job: find the most the rounded finish can be, in hours',
  F_r18logi4_twice,W_r18logi4_twice);
//@src
S('18·logi4.s_jobs','18·logi4','hours','jobs for like machines',()=>{ const n=pk([12,16,18,20,24,30,36]), w=pk(WHO); return {v:Q(n),story:w+' lists the jobs for the machines at '+AT()+': '+n+' hours of work in all.'}; });
