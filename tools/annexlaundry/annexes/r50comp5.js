/* 50·comp5 How Do Long Cycles of Beats Fit Together? (computing, music). Techniques: mouth-kit, ring-cycle, drum-syllable,
   linear-pattern, beat-pattern, level, unequal-cycle, record-matching. Numbers only from the page: cycles of 8 and 10 meeting after
   lcm = 40; five syllables on six places, 5⁶ parts; k voices on n places, (k + 1)ⁿ linear patterns against 2ᵏⁿ layered; bars of 5 and
   7 beaten as 2 + 3 and 2 + 2 + 3; four levels of two or three, 2⁴ = 16 metres, a three read as two beside a single neighbour;
   a tune of 12 pitches and a rhythm of 5 lengths, every pitch meeting every length only when the counts share no divisor but 1;
   tracks at 120 and 126 beats a minute, played at the ratio of the rates, every frequency moving by that ratio; a key a fifth up
   sharing six notes. Other cycle lengths, rates and frequencies are dealt cases.
   No link: the mouth-kit technique sets one breath in a bar, a matter of where strokes go and not an amount. */
//@nl
const WP_r50comp5=x=>{ const n=wh(x); return n!=null&&n>0?n:null; };
const W3_r50comp5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q<1||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const GCD_r50comp5=(a,b)=>b?GCD_r50comp5(b,a%b):a;
/* ring-cycle: two cycles of m and n places come round together after lcm(m, n) places */
nl('50·comp5.meet',{cite:'the ring-cycle technique',mk:()=>({m:pick([3,4,6,8,10,12])}),
  say:(p,x,nm)=>'a rhythm cycle of '+p.m+' places is laid on a ring against a second cycle of '+nm+' places, both started together; give after how many places they come round together',
  f:(x,p)=>{ const n=WP_r50comp5(x); if(!n||n<2||n>99) return null; const l=n*p.m/GCD_r50comp5(n,p.m); return l<=999?Q(l):null; },
  w:(x,p)=>{ const n=wh(x), l=n*p.m/GCD_r50comp5(n,p.m); return W3_r50comp5(Q(l),[['the two lengths are multiplied, not met at their least common multiple',n*p.m],['the largest shared divisor is taken instead',GCD_r50comp5(n,p.m)],['the two lengths are added',n+p.m]]); },
  ln:(x,p,r)=>'lcm('+p.m+', '+qs(x)+') = '+r});
/* drum-syllable: k syllables on n places give kⁿ parts */
nl('50·comp5.parts',{cite:'the drum-syllable technique',mk:()=>({k:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a drum part is a string over a fixed alphabet of '+p.k+' syllables, one syllable on each of '+nm+' places; give how many parts there are',
  f:(x,p)=>{ const n=WP_r50comp5(x); if(!n||n<2) return null; const r=Math.pow(p.k,n); return r<=999?Q(r):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r50comp5(Q(Math.pow(p.k,n)),[['the power is turned round',Math.pow(n,p.k)],['the choices are added, not multiplied',p.k*n],['the first place is taken as fixed',Math.pow(p.k,n-1)]]); },
  ln:(x,p,r)=>p.k+' to the power '+qs(x)+' = '+r});
/* linear-pattern: k voices and a rest on each of n places, (k + 1)ⁿ patterns */
nl('50·comp5.linear',{cite:'the linear-pattern technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'a drum pattern on '+nm+' places has '+p.k+' voice'+(p.k===1?'':'s')+', and no two voices ever strike together, so each place holds one voice or a rest; give how many such patterns there are',
  f:(x,p)=>{ const n=WP_r50comp5(x); if(!n||n<2) return null; const r=Math.pow(p.k+1,n); return r<=999?Q(r):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r50comp5(Q(Math.pow(p.k+1,n)),[['the rest is forgotten',Math.pow(p.k,n)],['the patterns are counted as layered, any set of voices at a place',Math.pow(2,p.k*n)],['the choices are added, not multiplied',(p.k+1)*n]]); },
  ln:(x,p,r)=>'('+p.k+' + 1) to the power '+qs(x)+' = '+r});
/* beat-pattern: a quick bar of n beats built of twos and one three is beaten with one stroke a group */
nl('50·comp5.strokes',{cite:'the beat-pattern technique',mk:()=>({}),
  say:(p,x,nm)=>'a bar of '+nm+' beats goes too quickly for a stroke on every beat and is built of twos, with a single three if the count is odd; one stroke is given to each group: give the strokes in the bar',
  f:x=>{ const n=WP_r50comp5(x); return n&&n>=4&&n<=41?Q(Math.floor(n/2)):null; },
  w:x=>{ const n=wh(x); return W3_r50comp5(Q(Math.floor(n/2)),[['a stroke is given to every beat',n],[n%2?'the three is split into a two and a one':'a three is forced in where none is needed',n%2?(n+1)/2:n/2-1],['the bar is beaten as threes only, with what is left over ignored',Math.floor(n/3)],['a stroke is given to every beat but the last',n-1]]); },
  ln:(x,p,r)=>{ const n=wh(x); return n%2?qs(x)+' = 3 + 2 × '+((n-3)/2)+': 1 + '+((n-3)/2)+' = '+r:qs(x)+' = 2 × '+(n/2)+': '+r; }});
/* level: k levels, each a two or a three, give 2ᵏ metres */
nl('50·comp5.metres',{cite:'the level technique',mk:()=>({}),
  say:(p,x,nm)=>'old notes come in shapes over '+nm+' levels, and a sign sets each level to two or to three of the next shorter shape; give how many metres the signs can set',
  f:x=>{ const n=WP_r50comp5(x); return n&&n>=1&&n<=9?Q(Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x); return W3_r50comp5(Q(Math.pow(2,n)),[['the choices are added, not multiplied',2*n],['the power is turned round',n*n],['the values two and three are multiplied for each level',Math.pow(6,n)]]); },
  ln:(x,p,r)=>'2 to the power '+qs(x)+' = '+r});
/* level: a note that should be worth three is read as two beside a single shorter note that completes its group */
nl('50·comp5.short',{cite:'the level technique',mk:()=>({}),
  say:(p,x,nm)=>'a note that should be worth three of the next shorter kind, each of those lasting '+nm+' of the shortest notes, stands beside a single note of that next shorter kind, which must complete a group of three; give its length in the shortest notes',
  f:x=>{ const n=WP_r50comp5(x); return n&&n<=300?Q(2*n):null; },
  w:x=>{ const n=wh(x); return W3_r50comp5(Q(2*n),[['the neighbour rule is ignored, so it is read as three',3*n],['the note is read as one of the next shorter kind',n],['the neighbour is taken off in shortest notes, not in its own kind',3*n-1]]); },
  ln:(x,p,r)=>'read as two: 2 × '+qs(x)+' = '+r});
/* unequal-cycle: over lcm(n, m) notes each pitch meets m ÷ gcd(n, m) of the m lengths */
nl('50·comp5.lengths',{cite:'the unequal-cycle technique',mk:()=>({n:pick([12,7,8,6,10])}),
  say:(p,x,nm)=>'a tune of '+p.n+' pitches and a rhythm of '+nm+' lengths are repeated together, note k taking pitch k on a clock of '+p.n+' and length k on a clock of the rhythm’s count; give how many different lengths each pitch ever meets',
  f:(x,p)=>{ const m=WP_r50comp5(x); return m&&m>=2&&m<=60?Q(m/GCD_r50comp5(m,p.n)):null; },
  w:(x,p)=>{ const m=wh(x); return W3_r50comp5(Q(m/GCD_r50comp5(m,p.n))||null,[['every pitch is taken to meet every length',m],['the largest shared divisor is given',GCD_r50comp5(m,p.n)],['the notes until both restart are given',m*p.n/GCD_r50comp5(m,p.n)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ gcd('+p.n+', '+qs(x)+') = '+qs(x)+' ÷ '+GCD_r50comp5(wh(x),p.n)+' = '+r});
/* record-matching: a key k fifths up shares 7 − k of the seven notes, for k up to 5 */
nl('50·comp5.shared',{cite:'the record-matching technique',mk:()=>({}),
  say:(p,x,nm)=>'the next track’s key has its home '+nm+' fifths up from the key now playing, each fifth up changing one more of the seven notes, up to five fifths; give how many notes the two keys share',
  f:x=>{ const k=WP_r50comp5(x); return k&&k<=5?Q(7-k):null; },
  w:x=>{ const k=wh(x); return W3_r50comp5(Q(7-k),[['each fifth is taken to change two notes',7-2*k],['the keys are taken to share all seven',7],['the changed notes are given, not the shared',k]]); },
  ln:(x,p,r)=>'7 − '+qs(x)+' = '+r});
sd('50·comp5.counts','50·comp5','cycle lengths, places and levels',()=>pick([pick([2,3,4,5,6]),pick([5,7,9,11]),pick([4,5,6,8,9,10,12,15])]));
//@st
const DS_r50comp5=v=>{ if(!v||!(v.p>0)) return false; let f=qf(v); if(!isFinite(f)||f<=0) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return Math.abs(f*10-Math.round(f*10))<1e-6; };
/* record-matching: a frequency in the next track to the frequency once it is played at the ratio of the beat rates, old ÷ new */
T('50·comp5.match','50·comp5','hertz','hertz','the record-matching technique',
  q=>{ const c=pk([[120,128],[120,125],[120,126],[124,128],[128,120],[125,120],[126,120],[96,100]].filter(([a,b])=>{ const v=qm(q.v,Q(a,b)); return nice(v)&&DS_r50comp5(v)&&qf(v)>=20&&qf(v)<=8000; })); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is the frequency of a note in a track that runs at '+p.b+' beats a minute; to match its beats to a track at '+p.a+' beats a minute it is played at the ratio of the rates, '+p.a+' over '+p.b+', on a plain turntable that does not hold the pitch: find the note’s new frequency in hertz',
  (p,x)=>qm(x,Q(p.a,p.b)),
  (p,x)=>[[qm(x,Q(p.b,p.a)),'the ratio of the rates is turned upside down'],[qa(x,Q(p.a-p.b)),'the gap in beat rates is put on the frequency in hertz, not the ratio used'],[x,'the pitch is taken to hold while the speed changes'],[qa(x,Q(p.b-p.a)),'the gap in beat rates is put on the frequency, and the wrong way']].filter(z=>z[0].p>0&&DS_r50comp5(z[0])&&nice(z[0])&&!qe(z[0],qm(x,Q(p.a,p.b)))).slice(0,3));
//@src
S('50·comp5.s_note','50·comp5','hertz','a note in the next track',()=>{ const n=pk([240,320,400,480,500,600,640]), w=pk(WHO); return {v:Q(n),story:w+' cues up the next track for a party at '+AT()+': its bass note sounds at '+n+' hertz.'}; });
