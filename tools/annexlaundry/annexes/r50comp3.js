/* 50·comp3 How Are Chords Named and Swapped? (computing, music). Techniques: chord-symbol, place-number, spread, stack, borrowing.
   No amount with a unit on the page (hours are places on the clock of twelve), so number links only, on what the page counts:
   marks as hours from the root (m 3, dim and m7♭5 6, aug 8, sus4 5, 7 10, maj7 11, 6 9); places 1 to 7 at 0, 2, 4, 5, 7, 9, 11
   above home; a second, fourth and sixth an octave up are a ninth, eleventh and thirteenth; borrowed roots on the lowered second,
   sixth and seventh, 1, 8 and 10 above home, and the fourth place, 5. Roots and homes are dealt cases; hour 0 is not dealt.
   No link: the spread technique moves notes by whole octaves below and above C4, so its pitches leave the counting numbers. */
//@nl
const W3_r50comp3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q<1||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* chord-symbol: the hour of a mark's note, root plus the mark's hours on the clock of twelve */
nl('50·comp3.mark',{cite:'the chord-symbol technique',mk:()=>pick([{m:'m',a:3,what:'third'},{m:'dim',a:6,what:'fifth'},{m:'aug',a:8,what:'fifth'},{m:'sus4',a:5,what:'fourth'},{m:'7',a:10,what:'added note'},{m:'maj7',a:11,what:'added note'},{m:'6',a:9,what:'added note'}]),
  say:(p,x,nm)=>'a chord symbol has its root on hour '+nm+' of the clock of twelve, and its mark '+p.m+' stands for '+(p.what==='added note'?'an':'a')+' '+p.what+' '+p.a+' hours above the root; give the hour of that note on the clock',
  f:(x,p)=>{ const r=wh(x); if(!r||r>11) return null; const h=(r+p.a)%12; return h>0?Q(h):null; },
  w:(x,p)=>{ const r=wh(x), h=(r+p.a)%12; return W3_r50comp3(Q(h),[['the sum is not taken round the clock',r+p.a>11?r+p.a:null],['the root is not added',p.a],['the hours are counted down from the root',(r-p.a+12)%12],['one hour too few is counted',(r+p.a+11)%12],['one hour too many is counted',(r+p.a+1)%12]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.a+(wh(x)+p.a>11?' − 12':'')+' = '+r});
/* place-number: a chord written by place is played by adding the key's home to its root's hours */
nl('50·comp3.place',{cite:'the place-number technique',mk:()=>pick([{n:2,a:2},{n:3,a:4},{n:4,a:5},{n:5,a:7},{n:6,a:9},{n:7,a:11}]),
  say:(p,x,nm)=>'a chart writes a chord by place number '+p.n+', its root '+p.a+' hours above home in a major key; played in the key with home at hour '+nm+', give its root’s hour on the clock of twelve',
  f:(x,p)=>{ const h=wh(x); if(!h||h>11) return null; const v=(h+p.a)%12; return v>0?Q(v):null; },
  w:(x,p)=>{ const h=wh(x), v=(h+p.a)%12; return W3_r50comp3(Q(v),[['the place number is added in place of its hours',(h+p.n)%12],['the sum is not taken round the clock',h+p.a>11?h+p.a:null],['home is not added',p.a],['the place is counted from 0, one place too high',(h+[0,2,4,5,7,9,11,12][p.n])%12]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.a+(wh(x)+p.a>11?' − 12':'')+' = '+r});
/* stack: a gap's extra note above the octave takes its number plus seven */
nl('50·comp3.past',{cite:'the stack technique',mk:()=>({}),
  say:(p,x,nm)=>'a stack lays a colour note a gap numbered '+nm+' above the lower root, then up an octave; give the number it is named by past the octave',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=7?Q(n+7):null; },
  w:x=>{ const n=wh(x); return W3_r50comp3(Q(n+7),[['the octave is counted as eight letters added',n+8],['the twelve hours of the octave are added to the number',n+12],['the number is kept',n]]); },
  ln:(x,p,r)=>qs(x)+' + 7 = '+r});
/* borrowing: the root of a chord borrowed from the minor key on the same home, or built on the lowered second */
nl('50·comp3.borrow',{cite:'the borrowing technique',mk:()=>pick([{d:'the lowered second place',a:1,u:2},{d:'the fourth place, made minor',a:5,u:null},{d:'the lowered sixth place',a:8,u:9},{d:'the lowered seventh place',a:10,u:11}]),
  say:(p,x,nm)=>'a song in the major key with home at hour '+nm+' borrows a chord from the minor key on the same home, or builds one on the lowered second, with its root on '+p.d+', '+p.a+' hour'+(p.a===1?'':'s')+' above home; give the root’s hour on the clock of twelve',
  f:(x,p)=>{ const h=wh(x); if(!h||h>11) return null; const v=(h+p.a)%12; return v>0?Q(v):null; },
  w:(x,p)=>{ const h=wh(x), v=(h+p.a)%12; return W3_r50comp3(Q(v),[['the place is taken unlowered, from the major key',p.u==null?null:(h+p.u)%12],['home is not added',p.a],['the sum is not taken round the clock',h+p.a>11?h+p.a:null],['the hours are counted down from home',(h-p.a+12)%12],['one hour too many is counted',(h+p.a+1)%12]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.a+(wh(x)+p.a>11?' − 12':'')+' = '+r});
sd('50·comp3.hours','50·comp3','hours of roots and homes, and gap numbers',()=>pick([1,2,3,4,5,6,7,8,9,10,11]));
