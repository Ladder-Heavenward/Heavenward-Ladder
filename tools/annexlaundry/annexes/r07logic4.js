/* 7·logic4 Can Evidence Ever Prove a Rule? (proof and deduction). Techniques: sorting-rule, probe, tilt, flip-word, path-first,
   there-is, end-of-reasons. No amount with a unit on the page, so no stations and no sources: number links only, on what the page
   counts (twelve pictures, six each side; 10 ravens and 1,000 things not black, tilts 10/9 and 1001/1000; a real fivefold day once in
   1,000 days against a fault once in 100, ten to one). The tilt links keep the counts small so the tilts stay fractions a learner reads.
   No link: the probe technique picks which case to test among live rules, the flip-word and there-is techniques rebuild words and
   theories, and the end-of-reasons technique splits a chain three ways; none of them turns a count into a count. */
//@nl
const W3_r07logic4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>=1?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* sorting-rule: whether a stated rule sorts two finite sets is settled by looking at each picture once */
nl('7·logic4.look',{cite:'the sorting-rule technique',mk:()=>({}),
  say:(p,x,nm)=>'two sets of pictures, '+nm+' on each side, are to be sorted by a stated rule that must hold for every picture on one side and fail for every picture on the other; give how many pictures must be looked at to settle whether it sorts them',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=400?Q(2*n):null; },
  w:x=>{ const n=wh(x); return n===null?[]:W3_r07logic4(Q(2*n),[['only one side is looked at',n],['one near miss each way is taken to settle it',2],['every picture is paired with every picture on the other side',n*n],['one picture is taken as enough to break or keep the rule',1]]); },
  ln:(x,p,r)=>'every picture on both sides: '+qs(x)+' + '+qs(x)+' = '+r});
/* tilt: a black raven among n ravens, one of them white under the rival: tilt 1 ÷ (n − 1)/n = n/(n − 1);
   a thing that is not a raven among n things not black, which the white raven joins under the rival: tilt (n + 1)/n */
nl('7·logic4.tilt',{cite:'the tilt technique',mk:()=>({a:pick([0,1])}),
  say:(p,x,nm)=>p.a?'a park holds '+nm+' things that are not black and are not ravens; a rival to “every raven is black” says one raven is white, and so joins them; a thing picked at random from those that are not black is not a raven: give the tilt of that sighting, its share under the rule over its share under the rival'
    :'a park holds '+nm+' ravens; a rule says every raven is black, and a rival says one of them is white; a raven picked at random is black: give the tilt of that sighting, its share under the rule over its share under the rival',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=2&&n<=(p.a?12:13)?(p.a?Q(n+1,n):Q(n,n-1)):null; },
  w:(x,p)=>{ const n=wh(x); if(n===null) return []; return p.a?W3_r07logic4(Q(n+1,n),[['the shares are divided the wrong way round',Q(n,n+1)],['the white raven is taken out of the count, not added',Q(n,n-1)],['a thing that is not a raven is taken to say nothing about ravens',1],['the whole class is taken as the tilt',n+1]])
    :W3_r07logic4(Q(n,n-1),[['the shares are divided the wrong way round',Q(n-1,n)],['a sighting that fits both rules is taken to back neither',1],['the rival’s share is taken as the one white raven in '+n+', not the black ones',n],['the white raven is counted on top of the '+n,Q(n+1,n)]]); },
  ln:(x,p,r)=>{ const n=wh(x); return p.a?'not a raven: 1 against '+n+'/'+(n+1)+', tilt = 1 ÷ '+n+'/'+(n+1)+' = '+r:'black raven: 1 against '+(n-1)+'/'+n+', tilt = 1 ÷ '+(n-1)+'/'+n+' = '+r; }});
/* path-first: a real jump once in a days, a fault once in b days: faults to real days = (1/b) ÷ (1/a) = a/b */
nl('7·logic4.path',{cite:'the path-first technique',mk:()=>({b:pick([10,20,50,100])}),
  say:(p,x,nm)=>'a real jump in a daily figure comes about once in '+nm+' days, and a fault on the path that makes the same jump about once in '+p.b+' days; give how many faulty days there are to each real one among the days that show the jump',
  f:(x,p)=>{ const a=wh(x); return a!==null&&a>=2&&a<=99999?Q(a,p.b):null; },
  w:(x,p)=>{ const a=wh(x); return a===null?[]:W3_r07logic4(Q(a,p.b),[['the two rates are divided the wrong way round',Q(p.b,a)],['the days are taken away, not divided',a-p.b],['the two rates are multiplied',a*p.b],['the fault is taken to be as rare as the real jump',1]]); },
  ln:(x,p,r)=>'faults to real days = 1/'+p.b+' ÷ 1/'+qs(x)+' = '+qs(x)+'/'+p.b+' = '+r});
sd('7·logic4.counts','7·logic4','counts of pictures, ravens and days',()=>pick([pick([3,4,6,9,10,12]),pick([100,200,500,1000])]));
