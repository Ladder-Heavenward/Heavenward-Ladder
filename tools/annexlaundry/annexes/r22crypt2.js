/* 22·crypt2 Can a Recorder or a Scrambler Stop a Copy? (cryptography, rung 22). Techniques: copy-flag, line-scramble, neighbour,
   key-ladder, plain-output, one-break. Numbers from the page: a line of six samples cut after the third and the pieces swapped;
   256 turns of 256 distances a line; a picture key every ten seconds, about 260,000 a month; a million cards: 10⁶ × 260,000
   messages without a ladder, 10⁶ + 260,000 with; q = 10⁻⁵, n = 10⁶, nq = 10.
   No link: the copy-flag (states rewritten copy by copy) and plain-output (a player must give out plain content) work on rules,
   not amounts; the one-break bound 1 − e^(−nq) is exact only at powers of e, so its link stops at nq. */
//@nl
const W_r22crypt2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* line-scramble: where sample i is sent when a line of n samples is cut after sample k and the pieces swapped */
nl('22·crypt2.cut',{cite:'the line-scramble technique',mk:()=>{ const n=pick([6,8,10,12]); return {n,k:rint(2,n-2)}; },
  say:(p,x,nm)=>'a line of '+p.n+' brightness samples is cut after sample '+p.k+' and the two pieces swapped, so the end of the line is sent first; give the place, counted from the left, at which sample '+nm+' is sent',
  f:(x,p)=>{ const i=wh(x); return i!==null&&i>=1&&i<=p.n?Q(i<=p.k?i+p.n-p.k:i-p.k):null; },
  w:(x,p)=>{ const i=wh(x), r=i<=p.k?i+p.n-p.k:i-p.k; return W_r22crypt2(Q(r),[['the cut point is added, as if the first piece were sent first',Q(i+p.k)],['the line is taken as turned end to end, not cut',Q(p.n+1-i)],['the sample is taken as left in place',Q(i)],['the pieces’ lengths are mixed up',Q(i<=p.k?i+p.k:i-(p.n-p.k))]]); },
  ln:(x,p,r)=>{ const i=wh(x); return i<=p.k?'in the first piece: '+i+' + ('+p.n+' − '+p.k+') = '+r:'in the second piece: '+i+' − '+p.k+' = '+r; }});
/* neighbour: distances worked out to undo one line by trying every turn, n turns of n distances */
nl('22·crypt2.tries',{cite:'the neighbour technique',mk:()=>({}),
  say:(p,x,nm)=>'a scrambled line of '+nm+' samples is undone without the key by trying every turn of it, the turn by none included, and summing the distances to the line above place by place; give how many distances are worked out',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=31?Q(n*n):null; },
  w:x=>{ const n=wh(x); return W_r22crypt2(Q(n*n),[['only one turn’s distances are counted',Q(n)],['the turn by none is left out',Q(n*(n-1))],['the turns and distances are added, not multiplied',Q(2*n)]]); },
  ln:(x,p,r)=>qs(x)+' turns × '+qs(x)+' distances = '+r});
/* key-ladder: messages with a ladder, members plus changes, both in thousands */
nl('22·crypt2.ladder',{cite:'the key-ladder technique',mk:()=>({c:pick([26,52,130,260])}),
  say:(p,x,nm)=>'a broadcaster serves '+nm+' thousand paid cards and changes the picture key '+p.c+' thousand times; with a key ladder each card gets the shared key once, locked under its own, and each picture key goes once to all: give the messages, in thousands',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1?Q(n+p.c):null; },
  w:(x,p)=>{ const n=wh(x); return W_r22crypt2(Q(n+p.c),[['every card is sent every picture key, the product',Q(n*p.c)],['the picture keys are forgotten',Q(n)],['the cards’ messages are forgotten',Q(p.c)],['the picture keys are counted twice',Q(n+2*p.c)]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.c+' = '+r+' thousand'});
/* key-ladder: picture keys in an hour from the seconds between changes */
nl('22·crypt2.keys',{cite:'the key-ladder technique',mk:()=>({}),
  say:(p,x,nm)=>'a broadcaster changes its picture key every '+nm+' seconds, so a key copied from one card is soon stale; give the picture keys sent in an hour',
  f:x=>{ const s=wh(x); return s!==null&&s>=5&&3600%s===0?Q(3600/s):null; },
  w:x=>{ const s=wh(x); return W_r22crypt2(Q(3600/s),[['the keys in a minute are given',60%s===0?Q(60/s):null],['the hour is multiplied by the seconds',Q(3600*s)],['an hour is taken as 100 minutes',6000%s===0?Q(6000/s):null],['an hour is taken as 360 seconds',360%s===0?Q(360/s):null]]); },
  ln:(x,p,r)=>'3600 ÷ '+qs(x)+' = '+r});
/* one-break: the expected breaks nq, n boxes in thousands, q one in k thousand */
nl('22·crypt2.breaks',{cite:'the one-break technique',mk:()=>({k:pick([2,5,10,50,100])}),
  say:(p,x,nm)=>'boxes holding the same kind of card number '+nm+' thousand, and each owner alone breaks it with a chance of one in '+p.k+' thousand; give nq, the expected number of breaks, whose zero term e to the minus nq bounds the chance all fail',
  f:(x,p)=>qpos(x)?qd(x,Q(p.k)):null,
  w:(x,p)=>W_r22crypt2(qd(x,Q(p.k)),[['the chance is turned over',qm(x,Q(p.k))],['the boxes are put under the chance',qd(Q(p.k),x)],['one break is taken as all there is',Q(1)]]),
  ln:(x,p,r)=>'nq = '+qs(x)+' 000 × 1/('+p.k+' 000) = '+r});
sd('22·crypt2.counts','22·crypt2','samples, seconds and cards',()=>pick([1,2,3,4,5,6,7,8,10,12,15,20,30,60,100,1000]));
//@st
/* key-ladder: seconds of broadcast to picture keys sent, a key every k seconds */
T('22·crypt2.changes','22·crypt2','seconds','plain numbers','the key-ladder technique',
  (q,c)=>{ if(q.v.q!==1) return null; const k=pk([5,10,20,30,60].filter(k=>q.v.p%k===0&&q.v.p/k>=2&&q.v.p/k<=9999)); return k?{k}:null; },
  p=>'that is a stretch of a paid channel, and its picture key is changed every '+p.k+' seconds, each new key sent once for all paid cards, locked under the month key: find the number of picture keys sent',
  (p,x)=>qd(x,Q(p.k)),
  (p,x)=>{ const r=qd(x,Q(p.k)), o=[]; for(const [v,why] of [[qm(x,Q(p.k)),'the seconds are multiplied by the gap'],[qd(x,Q(60*p.k)),'the seconds are taken as minutes'],[qm(r,Q(2)),'each key is counted twice, once sent and once unlocked'],[qa(r,Q(1)),'the first key is counted again at the end']]){ if(v.q===1&&v.p>0&&v.p<=99999&&!qe(v,r)&&!o.some(z=>qe(z[0],v))) o.push([v,why]); } return o.slice(0,3); });
//@src
S('22·crypt2.s_watch','22·crypt2','seconds','a stretch of a paid channel',()=>{ const n=pk([60,120,300,600,900,1200,3600]), w=pk(WHO); return {v:Q(n),story:w+' records a stretch of a paid channel at '+AT()+': '+n.toLocaleString('en-US')+' seconds.'}; });
