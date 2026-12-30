/* 30·stat13 Where Do You Draw the Line Between a Match and a Miss? (testing, rung 30). Techniques: look-alike, match-weight,
   column-pairing, weighted-truth, template, gene-gap. Numbers from the page: the share of three-letter runs in common, shared over
   the runs in either (3 of 9, 4 of 10); a field's weight log₂(m/u) when it agrees; a column overlap, shared values over values in
   either; a source's weight its share of agreement with the winners (4 of 5 is 0.8); a typing's distance the sum of the sizes of its
   differences from the template (holds 95, 110, 88 ms, gaps 140, 120 ms; 6 + 12 + 3 + 25 + 11 = 57); a marker of about 600 letters,
   3 of 600 differing being 0.5%. The run counts, the other differences and the ratios in the weight link are made-up cases.
   No link: the sound code and the count of single-letter changes work on spellings, not amounts; the equal-error point is read off
   a table of rates the page states, and whether a share lies in the gene gap is a verdict, not an amount. */
//@nl
const W_r30stat13=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* look-alike: share of three-letter runs in common, shared over the runs in either name */
nl('30·stat13.runs',{cite:'the look-alike technique',mk:()=>pick([{a:7,b:7},{a:6,b:6},{a:5,b:6},{a:7,b:8},{a:6,b:7}]),
  say:(p,x,nm)=>'two spellings of a name, padded with blanks, are cut into runs of three letters, '+p.a+' runs from one and '+p.b+' from the other, and '+nm+' runs are shared; give the share of runs the two have in common, shared over the runs in either',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<1||n>Math.min(p.a,p.b)) return null; const r=Q(n,p.a+p.b-n); return r.q<=12?r:null; },
  w:(x,p)=>{ const n=wh(x); return W_r30stat13(Q(n,p.a+p.b-n),[['the shared runs are put over all runs of both, counted twice',Q(n,p.a+p.b)],['the shared runs are put over one name’s runs only',Q(n,p.a)],['the shared runs are put over the average of the two names’ runs',Q(2*n,p.a+p.b)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ ('+p.a+' + '+p.b+' − '+qs(x)+') = '+r});
/* match-weight: an agreeing field adds log₂(m/u) bits */
nl('30·stat13.weight',{cite:'the match-weight technique',mk:()=>({}),
  say:(p,x,nm)=>'a field of two records agrees '+nm+' times as often when they are the same person as when they are a chance pair, so m ÷ u is that many; give the weight its agreement adds to the match weight, log₂(m ÷ u), in bits',
  f:x=>{ const n=wh(x); if(n===null||n<2||n>1024||(n&(n-1))!==0) return null; return Q(Math.round(Math.log2(n))); },
  w:x=>{ const n=wh(x); const k=Math.round(Math.log2(n)); return W_r30stat13(Q(k),[['the ratio is not logged',x],['the ratio is halved',Q(n/2)],['the weight is doubled, as if the field counted for both records',Q(2*k)],['the weight is counted from 1, not 0',Q(k+1)]]); },
  ln:(x,p,r)=>'2 to the power '+r+' = '+qs(x)+', so the weight is '+r});
/* column-pairing: overlap = shared values over the values in either column */
nl('30·stat13.overlap',{cite:'the column-pairing technique',mk:()=>({n:pick([6,8,10,12])}),
  say:(p,x,nm)=>'two columns from two tables of the same shops share '+nm+' values, and '+p.n+' different values appear in one column or the other; give the overlap of the two columns',
  f:(x,p)=>{ const s=wh(x); return s!==null&&s>=1&&s<p.n?Q(s,p.n):null; },
  w:(x,p)=>{ const s=wh(x); return W_r30stat13(Q(s,p.n),[['the values not shared are counted',Q(p.n-s,p.n)],['the shared values are added to the values in either',Q(s,p.n+s)],['the ratio is turned over',Q(p.n,s)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.n+' = '+r});
/* weighted-truth: a source's next weight is its share of agreement with the current winners */
nl('30·stat13.trust',{cite:'the weighted-truth technique',mk:()=>({n:pick([4,5,6,8,10,12])}),
  say:(p,x,nm)=>'a source agrees with the current winning answers on '+nm+' of '+p.n+' facts; give its weight in the next round of the vote',
  f:(x,p)=>{ const s=wh(x); return s!==null&&s>=1&&s<p.n?Q(s,p.n):null; },
  w:(x,p)=>{ const s=wh(x); return W_r30stat13(Q(s,p.n),[['each source is counted once, a plain vote',Q(1)],['the disagreements are counted',Q(p.n-s,p.n)],['the count is not made a share',x]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.n+' = '+r});
/* gene-gap: d letters of 600 differing is d/6 percent */
nl('30·stat13.gap',{cite:'the gene-gap technique',mk:()=>({}),
  say:(p,x,nm)=>'a larva’s marker stretch of 600 letters differs from its nearest named reference at '+nm+' places; give the share of letters that differ, in percent',
  f:x=>{ const d=wh(x); return d!==null&&d>=1&&d<=600?Q(d,6):null; },
  w:x=>{ const d=wh(x); return W_r30stat13(Q(d,6),[['the share is not made a percent',Q(d,600)],['the point is slipped one place',Q(d,60)],['the places are taken out of 100 letters',Q(d)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ 600 × 100 = '+r});
sd('30·stat13.counts','30·stat13','counts of runs, values, facts and places',()=>pick([pick([1,2,3,4,5]),pick([2,4,8,16,32,64,128]),pick([3,6,7,12,18,20,30])]));
//@st
const OK_r30stat13=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!nice(v)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return f>=1&&f<=999.9&&Math.abs(Math.round(f*10)-f*10)<1e-6; };
const V_r30stat13=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r30stat13(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const ABS_r30stat13=v=>v.p<0?Q(-v.p,v.q):v;
/* template: a key's hold in a new typing to the typing's distance, the size of its difference plus the others' sizes */
T('30·stat13.dist','30·stat13','milliseconds','milliseconds','the template technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)<20||qf(q.v)>400) return null; const m=pk([[95,25],[110,32],[88,41],[95,46],[110,20]].filter(([t,r])=>qf(q.v)!==t&&OK_r30stat13(qa(ABS_r30stat13(qa(q.v,Q(-t))),Q(r))))); return m?{t:m[0],r:m[1]}:null; },
  p=>'that is how long a key is held in a new typing of a pass phrase; the owner’s template holds that key '+p.t+' ms, and the sizes of the differences at the other keys and gaps add to '+p.r+' ms: find the typing’s distance from the template, the sum of the sizes of all the differences, in milliseconds',
  (p,x)=>qa(ABS_r30stat13(qa(x,Q(-p.t))),Q(p.r)),
  (p,x)=>V_r30stat13(qa(ABS_r30stat13(qa(x,Q(-p.t))),Q(p.r)),[[qa(qa(x,Q(-p.t)),Q(p.r)),'the difference is added with its sign, not its size'],[qa(x,Q(p.r)),'the template is not taken off'],[ABS_r30stat13(qa(x,Q(-p.t))),'the other keys are left out'],[qa(qa(x,Q(p.t)),Q(p.r)),'the template is added, not taken off']]),{par:1});
//@src
S('30·stat13.s_key','30·stat13','milliseconds','a key held in a typing',()=>{ const n=pk([90,98,101,104,115,123]), w=pk(WHO); return {v:Q(n),story:w+' tests a typing-rhythm check at '+AT()+': one key is held '+n+' ms.'}; });
