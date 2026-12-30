/* 50·comp4 How Does a Bass Line Carry the Harmony? (computing, music). Techniques: bass-pattern, figure, passing-chord, held-bass,
   harmonising, repeated-bass, rule-voice. No amount with a unit on the page (hours are places on the clock of twelve), so number
   links only, on what the page counts: a chord's fifth 7 hours above its root; figures as gap numbers counted in letters up from the
   bass on places 1 to 7 of the white keys 0, 2, 4, 5, 7, 9, 11; a bass walking down the key 0, 11, 9, 7, 5 with a chord on each step between;
   tune notes each held by two or three of the key's chords, the last two bars fixed as way back then home; a bass of 4 bars and a
   tune of 5 meeting after lcm(4, 5) = 20; a second voice set on the nearest of 0, 4, 7 strictly below each tune note.
   Roots, bass notes and tune notes are dealt cases; hour 0 is not dealt.
   No link: the held-bass technique marks each chord as holding the held note or not, a yes or no and not an amount. */
//@nl
const WP_r50comp4=x=>{ const n=wh(x); return n!=null&&n>0?n:null; };
const W3_r50comp4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q<1||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const WK_r50comp4=[0,2,4,5,7,9,11];
const GCD_r50comp4=(a,b)=>b?GCD_r50comp4(b,a%b):a;
/* bass-pattern: the fifth of a chord, 7 hours above its root, goes on the next strong place */
nl('50·comp4.fifth',{cite:'the bass-pattern technique',mk:()=>({}),
  say:(p,x,nm)=>'a bass part by rule puts a chord’s root, on hour '+nm+' of the clock of twelve, on the strongest place of its stretch and the chord’s fifth, 7 hours above the root, on the next strong place; give the hour of that fifth',
  f:x=>{ const r=WP_r50comp4(x); if(!r||r>11) return null; const h=(r+7)%12; return h>0?Q(h):null; },
  w:x=>{ const r=wh(x), h=(r+7)%12; return W3_r50comp4(Q(h),[['the sum is not taken round the clock',r+7>11?r+7:null],['a fifth is taken as five hours',(r+5)%12],['the third, 4 hours up, is played instead',(r+4)%12],['the hours are counted down from the root',(r-7+12)%12]]); },
  ln:(x,p,r)=>qs(x)+' + 7'+(wh(x)+7>11?' − 12':'')+' = '+r});
/* figure: a figure over a bass note is a gap number counted in letters up from it, among the key's notes (here the white keys) */
nl('50·comp4.figure',{cite:'the figure technique',mk:()=>pick([{g:3,n:'third'},{g:4,n:'fourth'},{g:5,n:'fifth'},{g:6,n:'sixth'}]),
  say:(p,x,nm)=>'in the key with home at hour 0, whose places 1 to 7 are the white keys 0, 2, 4, 5, 7, 9 and 11, a bass note on place '+nm+' carries the figure '+p.g+', a '+p.n+' counted in letters up from the bass with the bass letter as 1; give the hour of the note that figure calls for, on the clock of twelve',
  f:(x,p)=>{ const b=WP_r50comp4(x); if(!b||b>7) return null; const h=WK_r50comp4[(b-1+p.g-1)%7]; return h>0?Q(h):null; },
  w:(x,p)=>{ const b=wh(x), i=b-1, h=WK_r50comp4[(i+p.g-1)%7]; return W3_r50comp4(Q(h),[['the figure is counted in hours above the bass, not letters',(WK_r50comp4[i]+p.g)%12],['the letters are counted from the one above the bass, one letter too far',WK_r50comp4[(i+p.g)%7]],['the letters are counted down from the bass',WK_r50comp4[(i-p.g+1+14)%7]],['the place number is taken as the bass note’s hour',(b+WK_r50comp4[p.g-1])%12]]); },
  ln:(x,p,r)=>'place '+qs(x)+' is hour '+WK_r50comp4[((((wh(x)||1)-1)%7)+7)%7]+'; count '+p.g+' letters up the white keys from it, the bass as 1: '+r});
/* passing-chord: a bass walking by steps of the key from one root to the next sets a passing chord on each note strictly between */
nl('50·comp4.pass',{cite:'the passing-chord technique',mk:()=>({}),
  say:(p,x,nm)=>'a bass walks by steps of the key from one chord’s root to the next chord’s root, '+nm+' steps in all, and a passing chord is set on each bass note strictly between the two roots; give how many passing chords it takes',
  f:x=>{ const n=WP_r50comp4(x); return n&&n>=2&&n<=40?Q(n-1):null; },
  w:x=>{ const n=wh(x); return W3_r50comp4(Q(n-1),[['the arriving root is counted as a passing chord',n],['both roots are counted as passing chords',n+1],['a passing chord is set only on every other step',Math.floor(n/2)]]); },
  ln:(x,p,r)=>'notes strictly between: '+qs(x)+' − 1 = '+r});
/* harmonising: each strong note held by k chords, the last two bars fixed way back then home: k to the power (n − 2) paths */
nl('50·comp4.paths',{cite:'the harmonising technique',mk:()=>({k:pick([2,3])}),
  say:(p,x,nm)=>'a tune has '+nm+' strong notes, one a bar, and each is held by '+p.k+' of the key’s chords; the last two bars are fixed as way back, then home, and the bars before are free; give how many chord paths fit',
  f:(x,p)=>{ const n=WP_r50comp4(x); if(!n||n<3) return null; const r=Math.pow(p.k,n-2); return r<=999?Q(r):null; },
  w:(x,p)=>{ const n=wh(x), r=Math.pow(p.k,n-2); return W3_r50comp4(Q(r),[['the fixed ending is not used, so every bar is free',Math.pow(p.k,n)],['the choices are added, not multiplied',p.k*(n-2)],['only the last bar is fixed',Math.pow(p.k,n-1)]]); },
  ln:(x,p,r)=>p.k+' to the power ('+qs(x)+' − 2) = '+r});
/* repeated-bass: a bass of b bars and a tune of n bars start together again after lcm(b, n) bars */
nl('50·comp4.ground',{cite:'the repeated-bass technique',mk:()=>({b:pick([2,3,4,5,6,8])}),
  say:(p,x,nm)=>'a repeated bass is '+p.b+' bars long and the tune above it is '+nm+' bars long, both starting together; give after how many bars they start together again',
  f:(x,p)=>{ const n=WP_r50comp4(x); if(!n||n<2||n>60) return null; const l=n*p.b/GCD_r50comp4(n,p.b); return l<=999?Q(l):null; },
  w:(x,p)=>{ const n=wh(x), l=n*p.b/GCD_r50comp4(n,p.b); return W3_r50comp4(Q(l),[['the two lengths are multiplied',n*p.b],['the two lengths are added',n+p.b],['the passes of the bass are counted, not the bars',l/p.b]]); },
  ln:(x,p,r)=>'lcm('+p.b+', '+qs(x)+') = '+r});
/* rule-voice: under each tune note, the nearest of 0, 4, 7 strictly below it; the gap between them in hours */
nl('50·comp4.below',{cite:'the rule-voice technique',mk:()=>({}),
  say:(p,x,nm)=>'a second voice is made by rule: under a tune note on hour '+nm+', between 1 and 11, it sets the nearest note of the home chord 0, 4, 7 strictly below; give the gap between the two voices in hours',
  f:x=>{ const t=WP_r50comp4(x); if(!t||t>11) return null; const b=t>7?7:t>4?4:0; return Q(t-b); },
  w:x=>{ const t=wh(x), b=t>7?7:t>4?4:0, a=t>=7?12:t>=4?7:4; return W3_r50comp4(Q(t-b),[['the nearest chord note above is taken',a-t],['the voice’s note is given, not the gap',b],['the gap is counted from the chord’s root, 0, every time',t]]); },
  ln:(x,p,r)=>{ const t=wh(x), b=t>7?7:t>4?4:0; return 'nearest of 0, 4, 7 below '+qs(x)+' is '+b+': '+qs(x)+' − '+b+' = '+r; }});
sd('50·comp4.counts','50·comp4','hours of notes, and counts of bars',()=>pick([pick([2,4,5,7,9,11]),pick([1,3,6,8,10]),pick([3,4,5,6,7])]));
