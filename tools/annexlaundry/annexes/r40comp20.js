/* 40·comp20 How Do You Keep Untrusted Input From Taking Over a System? (networks and the internet, rung 40). Techniques:
   bound-data, escape-on-output, request-token, separate-and-limit, marking, no-secret-flow, first-match, row-per-level.
   Numbers only from the page: the stand-ins &lt; &gt; &amp; &quot; for less-than, greater-than, ampersand and quote; an answer
   with 2 values gives at most 1 bit, with 2ᵏ values at most k bits, n answers at most nk bits; a list of four rules read from the
   top, the last dropping everything; a slot kept for each unfinished opening. Other counts are made-up cases.
   No amount with a unit on the page, so no stations and no sources: number links only.
   No link: bound-data, request-token, separate-and-limit and marking keep data apart from commands, with nothing to count;
   row-per-level keeps one row a level, a count that only repeats the levels. */
//@nl
const W_r40comp20=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&r.p*q.q===q.p*r.q)||o.some(z=>z[1].p*q.q===q.p*z[1].q)) continue; o.push([why,q]); } return o.slice(0,3); };
/* escape-on-output: each less-than becomes &lt; (3 more characters), each ampersand &amp; (4 more) */
nl('40·comp20.escape',{cite:'the escape-on-output technique',mk:()=>{ const l=pick([1,2,3,4]); return {l,a:pick([1,2,3].filter(a=>a!==l))}; },
  say:(p,x,nm)=>'a reader’s comment is '+nm+' characters long and holds '+p.l+' less-than '+(p.l===1?'mark':'marks')+' and '+p.a+' '+(p.a===1?'ampersand':'ampersands')+'; each is written into the page as its named stand-in, &lt; or &amp;; give the characters written',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=p.l+p.a+2&&n+3*p.l+4*p.a<=999?Q(n+3*p.l+4*p.a):null; },
  w:(x,p)=>{ const n=wh(x); return W_r40comp20(Q(n+3*p.l+4*p.a),[['each stand-in is counted in place of its mark, but the mark is counted too',n+4*p.l+5*p.a],['every stand-in is taken as four characters',n+3*p.l+3*p.a],['the ampersands are left as they are',n+3*p.l],['the stand-ins are counted, not the comment',4*p.l+5*p.a]]); },
  ln:(x,p,r)=>qs(x)+' + 3 × '+p.l+' + 4 × '+p.a+' = '+r});
/* no-secret-flow: an answer with 2ᵏ possible values gives at most k bits */
nl('40·comp20.bits',{cite:'the no-secret-flow technique',mk:()=>({}),
  say:(p,x,nm)=>'a check on a secret answers with one of '+nm+' possible values; give the most bits about the secret one answer can give',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=1048576&&(n&(n-1))===0?Q(Math.round(Math.log2(n))):null; },
  w:x=>{ const n=wh(x), k=Math.round(Math.log2(n)); return W_r40comp20(Q(k),[['the values are counted as bits',n],['every answer is taken as one bit, yes or no',k===1?null:1],['the values are halved, not their log taken',n/2],['one bit too many is counted, for the zero',k+1]]); },
  ln:(x,p,r)=>'2^k = '+qs(x)+', so k = '+r});
/* no-secret-flow: n answers of k bits each give at most nk bits, so the tries are limited */
nl('40·comp20.leak',{cite:'the no-secret-flow technique',mk:()=>({k:pick([1,2,3,4,8])}),
  say:(p,x,nm)=>'a sign-in page lets a stranger make '+nm+' tries, each answered with one of '+Math.pow(2,p.k)+' possible values; give the most bits about the secret that can get out',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=2&&n*p.k<=999?Q(n*p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W_r40comp20(Q(n*p.k),[['the values are multiplied by the tries, not their bits',n*Math.pow(2,p.k)],['each try is taken as one bit',p.k===1?null:n],['the bits of one answer are given',p.k],['the tries and bits are added',n+p.k]]); },
  ln:(x,p,r)=>qs(x)+' tries × '+p.k+' bits = '+r});
/* first-match: every finite thing a stranger can fill needs a limit per sender; the slots over the cap a sender */
nl('40·comp20.senders',{cite:'the first-match technique',mk:()=>({c:pick([2,4,5,8,10])}),
  say:(p,x,nm)=>'a server keeps '+nm+' slots for unfinished openings and lets each sender hold at most '+p.c+'; give the fewest senders that can fill every slot',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=2*p.c&&n%p.c===0&&n/p.c<=999?Q(n/p.c):null; },
  w:(x,p)=>{ const n=wh(x); return W_r40comp20(Q(n/p.c),[['one sender is taken to fill every slot, as with no cap',1],['each sender is taken to hold one slot',n],['the cap is taken off the slots, not divided into them',n-p.c],['one sender too few is counted',n/p.c-1]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.c+' = '+r});
sd('40·comp20.counts','40·comp20','counts of characters, tries and slots',()=>pick([pick([2,4,8,16,32,64,256,1024]),pick([10,20,40,60,100,200]),pick([3,5,6,8,10])]));
