/* 41·comp5 Can a Program Write, Run or Rewrite Another? (theory of computing). Techniques: code-as-lists, clean-expansion,
   T-drawing, hidden-change, specialising, pile-machine, busy-path, remembered-lookup, reach-and-drop. No amount with a real unit
   on the page (its costs are in units of time), so no stations and no sources: number links on the counts the page works with.
   Numbers only from the page: (+ 1 (× 2 3)) = 7; power(n, x) with n = 3; the pile machine's feed, take and look-up on
   ((λx.λy.x) a) b; 50 a turn interpreted, 5 compiled, 9000 to compile, so 200 turns; one test at a remembered call; a library of
   five hundred functions with four kept. The other costs and counts are made-up teaching cases.
   No link: clean-expansion renames names, T-drawing fits compilers together and hidden-change compares two compilations; each is a
   construction or a check, not an amount. */
//@nl
const W_r41comp5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* code-as-lists: a list is the operation named first applied to the values of the rest, inner lists first */
nl('41·comp5.eval',{cite:'the code-as-lists technique',mk:()=>({a:pick([1,2,3,5]),b:pick([2,3,4])}),
  say:(p,x,nm)=>'an evaluator is given the nested list (+ '+p.a+' (× '+p.b+' n)), with n standing for '+nm+'; give its value',
  f:(x,p)=>{ if(!x||!(x.p>0)) return null; const v=qa(Q(p.a),qm(Q(p.b),x)); return v.q<=12&&v.p<=999?v:null; },
  w:(x,p)=>W_r41comp5(qa(Q(p.a),qm(Q(p.b),x)),[['the list is worked left to right, the add first',qm(Q(p.a+p.b),x)],['every number is added',qa(Q(p.a+p.b),x)],['the inner list is skipped and only its last entry used',qa(Q(p.a),x)],['every number is multiplied',qm(Q(p.a*p.b),x)]]),
  ln:(x,p,r)=>'(× '+p.b+' '+qs(x)+') = '+qs(qm(Q(p.b),x))+', then (+ '+p.a+' '+qs(qm(Q(p.b),x))+') = '+r});
/* specialising: with n fixed, every test n = 0 is done ahead, one for each call and one at the bottom */
nl('41·comp5.tests',{cite:'the specialising technique',mk:()=>({}),
  say:(p,x,nm)=>'a specialiser is given power(n, x), which tests n = 0 and otherwise multiplies x by power(n − 1, x), with n fixed at '+nm+'; give how many tests of n it does ahead of time, leaving none in the new program',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=900?Q(n+1):null; },
  w:x=>{ const n=wh(x); return W_r41comp5(Q(n+1),[['the last test, where n is 0, is forgotten',n],['the multiplications left are counted instead',n-1],['two tests are counted for each call',2*n],['the tests are taken to stay in the new program, so none are done ahead',null]]); },
  ln:(x,p,r)=>'tests at n = '+qs(x)+', … , 1 and 0: '+qs(x)+' + 1 = '+r});
/* pile-machine: a term of k λs ending in one of its placeholders, fed k inputs: k feeds, k takes, one look-up */
nl('41·comp5.pile',{cite:'the pile-machine technique',mk:()=>({}),
  say:(p,x,nm)=>'the pile machine runs a function of '+nm+' placeholders, λ after λ, whose body is one of them, fed as many inputs as it has placeholders; give how many rule steps it takes until the look-up hands back an input',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=400?Q(2*n+1):null; },
  w:x=>{ const n=wh(x); return W_r41comp5(Q(2*n+1),[['the look-up is not counted',2*n],['the feeds are not counted, only takes and the look-up',n+1],['each input is counted as three steps',3*n],['a look-up is counted for every placeholder',3*n]]); },
  ln:(x,p,r)=>qs(x)+' feeds + '+qs(x)+' takes + 1 look-up = '+r});
/* busy-path: compiling pays once C + F r is no more than I r, so after C ÷ (I − F) turns */
nl('41·comp5.payoff',{cite:'the busy-path technique',mk:()=>pick([{I:50,F:5},{I:20,F:8},{I:30,F:6},{I:14,F:2},{I:40,F:4}]),
  say:(p,x,nm)=>'a loop costs '+p.I+' units of time a turn interpreted and '+p.F+' compiled, and compiling it costs '+nm+' units once; give after how many turns compiling has cost exactly as much as interpreting',
  f:(x,p)=>{ if(!x||!(x.p>0)) return null; const v=qd(x,Q(p.I-p.F)); return v.q<=12&&v.p<=999?v:null; },
  w:(x,p)=>W_r41comp5(qd(x,Q(p.I-p.F)),[['the compiled turns are left out',qd(x,Q(p.I))],['the costs a turn are added',qd(x,Q(p.I+p.F))],['the compiled cost is set against the compiling cost alone',qd(x,Q(p.F))]]),
  ln:(x,p,r)=>qs(x)+' + '+p.F+'r = '+p.I+'r: r = '+qs(x)+' ÷ '+(p.I-p.F)+' = '+r});
/* remembered-lookup: at a call site that always sees one kind, one look-up and then one test for every later call */
nl('41·comp5.calls',{cite:'the remembered-lookup technique',mk:()=>({}),
  say:(p,x,nm)=>'a call site that remembers where its lookup landed is reached '+nm+' times, always with a shape of the same kind; give how many calls jump straight to the routine after one test',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=999?Q(n-1):null; },
  w:x=>{ const n=wh(x); return W_r41comp5(Q(n-1),[['the first call is taken to jump too',n],['only the first call is counted',1],['the look-ups are counted, one a call',n],['two calls are taken to look up before it remembers',n-2]]); },
  ln:(x,p,r)=>'one look-up, then '+qs(x)+' − 1 = '+r});
/* reach-and-drop: the unmarked functions are dropped */
nl('41·comp5.drop',{cite:'the reach-and-drop technique',mk:()=>({k:pick([3,4,5,6])}),
  say:(p,x,nm)=>'a library of '+nm+' functions is searched from the start function, marking every function a marked one calls by a written call, and '+p.k+' are marked, the start among them; give how many are dropped',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>p.k+1&&n-p.k<=999?Q(n-p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W_r41comp5(Q(n-p.k),[['the start function is dropped too',n-p.k+1],['the marked functions are given as the dropped',p.k],['the start is counted twice among the kept',n-p.k-1],['nothing is dropped',n]]); },
  ln:(x,p,r)=>qs(x)+' − '+p.k+' = '+r});
sd('41·comp5.counts','41·comp5','counts of placeholders, calls and costs',()=>pick([pick([1,2,3,4,5,6,8,10,12]),pick([90,180,360,450,500,540,900,1800,9000])]));
