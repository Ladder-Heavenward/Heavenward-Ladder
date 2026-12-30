/* 30·comp3 How Short Can a Message Be Written? (computing, rung 30). Techniques: rate, guess-surprise, pair-score, fail-floor,
   allowed-error, apart-senders, shortest-total, telling-ruler.
   Numbers only from the page: a million pairs, 1000 × 500 over a million is half a time, 40 seen, log₂ 80; the 60 against 30 is 1 bit;
   3-bit readings that differ in at most one place cost 3 + 2 = 5 bits; a knob costs ½ log₂ n bits; P ≥ from H(X | Y) ≤ h(P) + P log₂(m − 1),
   with h(½) = 1; fair bits copied with a share 0.11 wrong need about half a bit each; 2^(nH) typical blocks.
   No link: the rate technique needs the surprise of uneven chances (0.469, 0.971), which is not exact; the telling ruler measures by
   angles and π. Surprises per letter in the typical link are made-up cases. */
//@nl
const W_r30comp3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const L2_r30comp3=v=>{ if(!v||v.q!==1||!(v.p>=1)) return null; let k=0; while(Math.pow(2,k)<v.p) k++; return Math.pow(2,k)===v.p?k:null; };
/* pair-score: log₂ of the count together over the count expected by chance */
nl('30·comp3.score',{cite:'the pair-score technique',mk:()=>({e:pick([Q(1,2),Q(1),Q(2),Q(5),Q(10),Q(30)])}),
  say:(p,x,nm)=>'two words come together '+nm+' times, where chance alone would bring them together '+(qe(p.e,Q(1,2))?'half a time':qe(p.e,Q(1))?'once':qs(p.e)+' times')+'; give their pair score in bits',
  f:(x,p)=>{ const n=wh(x); if(!n||n<2) return null; const k=L2_r30comp3(qd(x,p.e)); return k&&k>=1?Q(k):null; },
  w:(x,p)=>{ const k=L2_r30comp3(qd(x,p.e)); return W_r30comp3(Q(k),[['the ratio is given without its log',qd(x,p.e)],['the expected count is left out',L2_r30comp3(x)],['the log is taken of the difference',L2_r30comp3(qa(x,qn(p.e)))],['one bit too many is counted',k+1],['the ratio is turned upside down, then the sign dropped',k-1]]); },
  ln:(x,p,r)=>'log₂ ('+qs(x)+' ÷ '+qs(p.e)+') = log₂ '+qs(qd(x,p.e))+' = '+r});
/* pair-score: the count expected by chance, the two shares times the number of pairs */
nl('30·comp3.expect',{cite:'the pair-score technique',mk:()=>({b:pick([1,2,5])}),
  say:(p,x,nm)=>'in a million pairs of words one word starts '+nm+' thousand of the pairs and another ends '+p.b+' hundred; give how many times the pair would turn up if words were thrown together at random',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=200?qm(Q(n*p.b),Q(1,10)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r30comp3(Q(n*p.b,10),[['the product is not divided by the million pairs',Q(n*p.b*100)],['the shares are added, not multiplied',Q(n*10+p.b,10)],['a thousand and a hundred are mixed up',Q(n*p.b,100)],['a thousand and a hundred are mixed up the other way',Q(n*p.b)]]); },
  ln:(x,p,r)=>qs(x)+' thousand × '+p.b+' hundred ÷ a million = '+r});
/* guess-surprise: the chance two independent picks agree, for equally likely values */
nl('30·comp3.match',{cite:'the guess-surprise technique',mk:()=>({}),
  say:(p,x,nm)=>'a value is one of '+nm+' equally likely values; give the chance that two independent picks agree, the sum of the chances squared',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=12?Q(1,n):null; },
  w:x=>{ const n=wh(x); return W_r30comp3(Q(1,n),[['the chance of one pick landing on a given value twice over is squared',n*n<=144?Q(1,n*n):null],['the two picks are added',Q(2,n)],['the chances are added, not squared',1],['each chance is doubled, not squared',Q(2,n)],['agreement is taken as even odds',Q(1,2)]]); },
  ln:(x,p,r)=>qs(x)+' · (1/'+qs(x)+')² = 1/'+qs(x)+' = '+r});
/* guess-surprise: the best-guess surprise is −log₂ of the largest chance */
nl('30·comp3.best',{cite:'the guess-surprise technique',mk:()=>({}),
  say:(p,x,nm)=>'the likeliest value of a lock code has chance 1 in '+nm+'; give the best-guess surprise in bits',
  f:x=>{ const k=L2_r30comp3(x); return k&&k>=1&&k<=12?Q(k):null; },
  w:x=>{ const k=L2_r30comp3(x); return W_r30comp3(Q(k),[['the chance is turned into a count, not a log',x],['half the count is taken',qm(x,Q(1,2))],['one bit is added for the miss',k+1],['the log is halved, as for the match surprise of two picks',Q(k,2)]]); },
  ln:(x,p,r)=>'−log₂ (1/'+qs(x)+') = '+r});
/* apart-senders: n-bit readings differing in at most one place: one sends n bits, the other a bin of log₂(n + 1) bits */
nl('30·comp3.bins',{cite:'the apart-senders technique',mk:()=>({}),
  say:(p,x,nm)=>'two sensors each read a value of '+nm+' bits, the two values differ in at most one place, and all such pairs are equally likely; one sends its bits in full and the other a bin number: give the total bits the two send',
  f:x=>{ const n=wh(x); const k=n?L2_r30comp3(Q(n+1)):null; return k&&n>=3?Q(n+k):null; },
  w:x=>{ const n=wh(x), k=L2_r30comp3(Q(n+1)); return W_r30comp3(Q(n+k),[['both send in full, as if their surprises simply added',2*n],['the second is taken to send nothing',n],['the bin is taken as a single bit',n+1],['the bin is taken to need as many bits as there are places',n+n]]); },
  ln:(x,p,r)=>{ const n=wh(x); return qs(x)+' + log₂ ('+qs(x)+' + 1) = '+qs(x)+' + '+L2_r30comp3(Q(n+1))+' = '+r; }});
/* shortest-total: a knob stated to its spread width costs ½ log₂ n bits */
nl('30·comp3.knob',{cite:'the shortest-total technique',mk:()=>({}),
  say:(p,x,nm)=>'a model of '+nm+' tosses states one knob, the share of heads, to its spread width; give the bits that knob costs',
  f:x=>{ const k=L2_r30comp3(x); return k&&k>=2&&k<=16?Q(k,2):null; },
  w:x=>{ const k=L2_r30comp3(x); return W_r30comp3(Q(k,2),[['the half is left off',k],['the square root of the tosses is given, not its log',k%2===0?Math.pow(2,k/2):null],['one bit a toss is spent',x],['a bit is added for the sign',Q(k+2,2)]]); },
  ln:(x,p,r)=>'½ log₂ '+qs(x)+' = ½ · '+L2_r30comp3(x)+' = '+r});
/* fail-floor: with chance ½ of a wrong guess, the most surprise left is h(½) + ½ log₂(m − 1) */
nl('30·comp3.floor',{cite:'the fail-floor technique',mk:()=>({}),
  say:(p,x,nm)=>'a value is one of '+nm+' and the best guess from what was seen is wrong with chance ½; give the most surprise, in bits, that can be left about it, h(½) + ½ log₂ of one less the count',
  f:x=>{ const n=wh(x); const k=n?L2_r30comp3(Q(n-1)):null; return k&&n>=3?Q(k+2,2):null; },
  w:x=>{ const n=wh(x), k=L2_r30comp3(Q(n-1)); return W_r30comp3(Q(k+2,2),[['the chance of a miss is left off the log',k+1],['h(½) is left out',Q(k,2)],['h(½) is taken as ½',Q(k+1,2)],['the log is taken of the count, not one less',null]]); },
  ln:(x,p,r)=>'1 + ½ log₂ ('+qs(x)+' − 1) = 1 + ½ · '+L2_r30comp3(qa(x,Q(-1)))+' = '+r});
/* allowed-error: typical blocks of n letters number about 2 to the n H; give that power */
nl('30·comp3.typical',{cite:'the allowed-error technique',mk:()=>({h:pick([Q(1,2),Q(1,4),Q(3,4)])}),
  say:(p,x,nm)=>'a source has surprise '+qs(p.h)+' bit a letter, and its blocks are '+nm+' letters long; the typical blocks number about 2 to a power: give that power',
  f:(x,p)=>{ const n=wh(x); return n&&n>=4&&n<=400?qm(x,p.h):null; },
  w:(x,p)=>W_r30comp3(qm(x,p.h),[['every string is counted, not only the typical ones',x],['one less the surprise is used',qm(x,qa(Q(1),qn(p.h)))],['the length is divided by the surprise',qd(x,p.h)],['the surprise of one letter is used for the block',p.h]]),
  ln:(x,p,r)=>qs(x)+' · '+qs(p.h)+' = '+r});
sd('30·comp3.counts','30·comp3','counts of bits, tosses and values',()=>pick([pick([3,7,15,31,63]),pick([4,8,16,64,256,1024]),pick([5,9,17,33,65]),pick([20,40,60,80,100])]));
//@st
const ok_r30comp3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(Math.round(f*10)-f*10)<1e-6; };
const W_r30comp3s=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!ok_r30comp3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* allowed-error: fair coin bits copied with a share 0.11 wrong need about 1 − h(0.11), half a bit each */
T('30·comp3.lossy','30·comp3','bits','bits','the allowed-error technique',
  q=>{ const r=qm(q.v,Q(1,2)); return ok_r30comp3(r)&&nice(r)?{}:null; },
  ()=>'those are fair coin bits, to be stored so that about 11 in every 100 may come back wrong; each then needs 1 − h(0.11), about half a bit: find the bits the best code stores',
  (p,x)=>qm(x,Q(1,2)),
  (p,x)=>W_r30comp3s(qm(x,Q(1,2)),[[x,'the errors are taken to save nothing'],[qm(x,Q(89,100)),'the share of errors is taken off, one less 0.11'],[qm(x,Q(1,4)),'the plain way’s share of errors, 0.25, is used as the rate'],[qm(x,Q(2)),'the rate is divided by instead of multiplied']]));
//@src
S('30·comp3.s_log','30·comp3','bits','a log of fair random bits',()=>{ const n=pk([1000,2000,4000,6000,8000,10000,20000]), w=pk(WHO); return {v:Q(n),story:w+' keeps a log of fair random bits from a test at '+AT()+': '+n.toLocaleString('en-US')+' bits.'}; });
