/* 49·comp10 What Do Slips, Games and Accents Reveal About Sounds? (computing, rung 49). Techniques: slip, game, accent, load,
   sound-shape, sign-part, span.
   No amount with a unit on the page, so no stations and no sources: number links only, on the counts the page works with.
   Numbers from the page: the start-moving game adds "ay" (a vowel start takes "way"); the Swedish game turns each consonant letter c
   into c o c; merging two sounds merges words and the surprise H falls (with chances 3/8, 3/8, 1/8, 1/8 the loss is 0.75 and 0.25
   bits); a class of 24 tossed as fair coins, C(24, 22) = 276; a sign is a handshape, a place and a movement made at once; a sound in
   list i of the fourteen takes 15 − i markers. Word lengths, class sizes and counts of sounds are cases, said as cases.
   No link: the slip technique sorts slips by unit, direction and partner, which are kinds, not counts. */
//@nl
const W_r49comp10=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const PW_r49comp10=x=>{ const n=wh(x); return n!==null&&n>0?n:null; };
const L2_r49comp10=n=>{ let k=0; while((1<<k)<n) k++; return (1<<k)===n?k:null; };
/* span: a sound of list i takes 15 − i markers, those at or after its list */
nl('49·comp10.span',{cite:'the span technique',mk:()=>({}),
  say:(p,x,nm)=>'the Sanskrit grammar’s fourteen lists each end in a marker, and a span name is a sound followed by a marker at or after its own list; give how many span names start with a sound of list '+nm,
  f:x=>{ const i=PW_r49comp10(x); return i&&i<=14?Q(15-i):null; },
  w:x=>{ const i=PW_r49comp10(x); return W_r49comp10(Q(15-i),[['the markers before its list are counted instead',i-1],['its own list’s marker is left out',14-i],['every marker is counted',14]]); },
  ln:(x,p,r)=>'15 − '+qs(x)+' = '+r});
/* game: the start-moving game moves the start to the end and adds "ay"; a vowel start just takes "way" */
nl('49·comp10.game',{cite:'the game technique',mk:()=>({v:pick([0,0,1])}),
  say:(p,x,nm)=>'a word of '+nm+' letters '+(p.v?'starting with a vowel':'starting with a consonant')+' is put through the game that moves the start of the word to its end and adds “ay”, a vowel start just taking “way”; give the letters of the game form',
  f:(x,p)=>{ const n=PW_r49comp10(x); return n&&n>=2&&n<=40?Q(n+(p.v?3:2)):null; },
  w:(x,p)=>{ const n=PW_r49comp10(x); return W_r49comp10(Q(n+(p.v?3:2)),[[p.v?'“ay” is added as for a consonant start':'“way” is added as for a vowel start',n+(p.v?2:3)],['the start is taken to be moved and nothing added',n],['only one letter of the ending is counted',n+1]]); },
  ln:(x,p,r)=>qs(x)+' + '+(p.v?3:2)+' = '+r});
/* game: the Swedish game doubles each consonant letter round an "o": c letters of consonant and v of vowel give 3c + v */
nl('49·comp10.robber',{cite:'the game technique',mk:()=>({v:pick([1,2,3])}),
  say:(p,x,nm)=>'a word spelt with '+nm+' consonant letters and '+p.v+' vowel letter'+(p.v===1?'':'s')+' is put through the Swedish game, each consonant letter c written c o c; give the letters of the game form',
  f:(x,p)=>{ const c=PW_r49comp10(x); return c&&3*c+p.v<=999?Q(3*c+p.v):null; },
  w:(x,p)=>{ const c=PW_r49comp10(x); return W_r49comp10(Q(3*c+p.v),[['only the added “o” is counted, not the second consonant',2*c+p.v],['the vowels are left out',3*c],['the vowels are tripled too',3*(c+p.v)]]); },
  ln:(x,p,r)=>'3 · '+qs(x)+' + '+p.v+' = '+r});
/* accent: two new sounds that match one old sound merge, so each such pair costs the learner one */
nl('49·comp10.accent',{cite:'the accent technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'a new language has '+nm+' sounds, and laid beside the learner’s first language '+p.k+' pair'+(p.k===1?'':'s')+' of them '+(p.k===1?'matches':'match')+' one old sound each; give how many of the new sounds the charts predict the learner will hold apart',
  f:(x,p)=>{ const n=PW_r49comp10(x); return n&&n>2*p.k+2&&n<=999?Q(n-p.k):null; },
  w:(x,p)=>{ const n=PW_r49comp10(x); return W_r49comp10(Q(n-p.k),[['both sounds of each pair are taken as lost',n-2*p.k],['each merged pair is counted as a new sound as well',n+p.k],['the merges are taken to cost nothing',n]]); },
  ln:(x,p,r)=>qs(x)+' − '+p.k+' = '+r});
/* load: n equally likely words, n a power of two, carry log₂ n bits a word */
nl('49·comp10.bits',{cite:'the load technique',mk:()=>({}),
  say:(p,x,nm)=>'a small language has '+nm+' words, all said equally often; give the average surprise H a word carries, in bits',
  f:x=>{ const n=PW_r49comp10(x), k=n&&n>=2&&n<=1024?L2_r49comp10(n):null; return k?Q(k):null; },
  w:x=>{ const n=PW_r49comp10(x), k=L2_r49comp10(n); return W_r49comp10(Q(k),[['the count of words is taken as the bits',n],['the surprise is taken as half the words',n/2],['one bit too many is counted, as if from 1 word',k+1]]); },
  ln:(x,p,r)=>'H = log₂ '+qs(x)+' = '+r});
/* load: merging two of n equally likely words loses 2/n of a bit */
nl('49·comp10.lost',{cite:'the load technique',mk:()=>({}),
  say:(p,x,nm)=>'a small language has '+nm+' words, all said equally often, and two of them differ only by one contrast; give the bits of surprise a word loses if the contrast merges',
  f:x=>{ const n=PW_r49comp10(x); return n&&n>=2&&n<=16&&L2_r49comp10(n)!==null?Q(2,n):null; },
  w:x=>{ const n=PW_r49comp10(x); return W_r49comp10(Q(2,n),[['a whole bit is taken as lost',1],['one word’s chance is taken as the loss',Q(1,n)],['the pair is counted, not weighed',2]]); },
  ln:(x,p,r)=>'two words of chance 1/'+qs(x)+' become one of 2/'+qs(x)+', costing 1 bit each time it is said: 2/'+qs(x)+' = '+r});
/* sound-shape: ways for all but two of n pupils to match, C(n, 2) */
nl('49·comp10.ways',{cite:'the sound-shape technique',mk:()=>({}),
  say:(p,x,nm)=>'a class of '+nm+' pupils is tested against a fair coin; give how many ways exactly two of them can call the round shape “kiki”, the rest matching it to “bouba”',
  f:x=>{ const n=PW_r49comp10(x); return n&&n>=4&&n*(n-1)/2<=999?Q(n*(n-1)/2):null; },
  w:x=>{ const n=PW_r49comp10(x); return W_r49comp10(Q(n*(n-1)/2),[['the order of the two is counted',n*(n-1)],['each pupil is counted once',n],['the two are taken from the whole class twice over',n*n]]); },
  ln:(x,p,r)=>'C('+qs(x)+', 2) = '+qs(x)+' · '+(PW_r49comp10(x)-1)+' ÷ 2 = '+r});
/* sign-part: a sign is a handshape, a place and a movement made at once, so the possible signs are the product */
nl('49·comp10.signs',{cite:'the sign-part technique',mk:()=>({pl:pick([3,4,5,6]),mv:pick([2,3,4])}),
  say:(p,x,nm)=>'a sign language is cut into '+nm+' handshapes, '+p.pl+' places and '+p.mv+' movements, made at once; give how many signs that many parts could tell apart',
  f:(x,p)=>{ const n=PW_r49comp10(x); return n&&n*p.pl*p.mv<=999?Q(n*p.pl*p.mv):null; },
  w:(x,p)=>{ const n=PW_r49comp10(x); return W_r49comp10(Q(n*p.pl*p.mv),[['the parts are added, as if made one after another',n+p.pl+p.mv],['the movements are left out',n*p.pl],['the handshapes are left out',p.pl*p.mv]]); },
  ln:(x,p,r)=>qs(x)+' · '+p.pl+' · '+p.mv+' = '+r});
sd('49·comp10.counts','49·comp10','counts of letters, words and pupils',()=>pick([pick([1,2,3,5,7,9,12,14]),pick([2,4,8,16,32]),pick([2,4,8,16]),pick([5,6,7,10,20,24,30])]));
