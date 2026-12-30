/* 49·comp5 Can a Script or a Language Be Designed? (data and databases, rung 49). Techniques: letter-map, shape-code, sound-code,
   shorthand, go-between, no-exceptions, logic-grammar, stem-rule. No amount with a unit on the page, so no stations and no sources:
   number links on the page's counts. Numbers only from the page: codes of one to five keys on 24 keys, 24 + 24² + …; about 3500
   common characters on about 400 syllables, about 9 a syllable; a chord writes a syllable's start, vowel and end in one press;
   n(n − 1) translators straight, 2n through a go-between, 2(n − 1) when one of the n is the go-between (5: 20, 10, 8); klama has
   five numbered gaps and "mi klama le zarci" fills two; one verb gives a noun in -ion, a doer in -or and an adjective in -iv.
   No link: letter-map asks whether a map is one-to-one, and no-exceptions gives one mark a job, neither an amount. */
//@nl
const W_r49comp5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* shape-code: codes of one or two keys on n keys, n + n² */
nl('49·comp5.codes',{cite:'the shape-code technique',mk:()=>({}),
  say:(p,x,nm)=>'a code by shape puts each part of a character on one of '+nm+' keys and writes a character in one key or two; give how many codes there are room for',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n+n*n<=999?Q(n+n*n):null; },
  w:x=>{ const n=wh(x); return W_r49comp5(Q(n+n*n),[['only the two-key codes are counted',n*n],['the keys are doubled, not squared',3*n],['a two-key code is taken as an unordered pair',n+n*(n-1)/2],['only the one-key codes are counted',n]]); },
  ln:(x,p,r)=>qs(x)+' + '+qs(x)+'² = '+r});
/* sound-code: characters shared among syllables, on average */
nl('49·comp5.share',{cite:'the sound-code technique',mk:()=>({s:pick([2,3,4,5,6,8,10])}),
  say:(p,x,nm)=>'in a case like typing by sound, '+nm+' characters are said with '+p.s+' syllables, tones left out; give the characters a syllable on average, the list a typist would pick from with no word-chance model',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<=p.s||n>999) return null; const r=Q(n,p.s); return r.q<=12?r:null; },
  w:(x,p)=>{ const n=wh(x); return W_r49comp5(Q(n,p.s),[['the share is turned over',Q(p.s,n)],['the syllables are taken off, not divided into',n-p.s],['each syllable is taken to have one character',1],['the syllables are added',n+p.s]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.s+' = '+r});
/* shorthand: a chord writes start, vowel and end in one press, where a key a letter takes three */
nl('49·comp5.chord',{cite:'the shorthand technique',mk:()=>({}),
  say:(p,x,nm)=>'a passage of '+nm+' syllables, each a start, a vowel and an end of one letter each, is taken down on a chord keyboard that presses a syllable’s parts at once; give how many presses it saves over one key a letter',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&3*n<=999?Q(2*n):null; },
  w:x=>{ const n=wh(x); return W_r49comp5(Q(2*n),[['the presses of one key a letter are given, not the saving',3*n],['the chord presses are given, not the saving',n],['one press is taken to save one key',n===1?null:n-1],['each syllable is taken to save all three keys',3*n]]); },
  ln:(x,p,r)=>'3 × '+qs(x)+' − '+qs(x)+' = '+r});
/* go-between: a separate go-between language needs 2n translators */
nl('49·comp5.between',{cite:'the go-between technique',mk:()=>({}),
  say:(p,x,nm)=>'a meeting has speakers of '+nm+' languages, and every speech goes into a further go-between language and out of it again; give how many translators are needed, one for each language each way',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n*(n-1)<=999?Q(2*n):null; },
  w:x=>{ const n=wh(x); return W_r49comp5(Q(2*n),[['every ordered pair gets its own translator',n*(n-1)],['one of the languages is taken as the go-between',2*(n-1)],['one translator a language is counted, in only',n],['the go-between is counted as one of the languages too',2*(n+1)]]); },
  ln:(x,p,r)=>'2 × '+qs(x)+' = '+r});
/* go-between: when one of the n is the go-between, 2(n − 1) */
nl('49·comp5.inside',{cite:'the go-between technique',mk:()=>({}),
  say:(p,x,nm)=>'a meeting has speakers of '+nm+' languages, and one of them serves as the go-between: every speech goes into it and out again; give how many translators are needed',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n*(n-1)<=999?Q(2*(n-1)):null; },
  w:x=>{ const n=wh(x); return W_r49comp5(Q(2*(n-1)),[['the go-between is counted as a further language',2*n],['every ordered pair gets its own translator',n*(n-1)],['each other language gets one translator only',n-1],['the go-between’s own speakers are given a translator too',2*n-1]]); },
  ln:(x,p,r)=>'2 × ('+qs(x)+' − 1) = '+r});
/* logic-grammar: gaps a sentence leaves open */
nl('49·comp5.gaps',{cite:'the logic-grammar technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'a content word of a language parsed like logic is a relation with '+nm+' numbered gaps, and a sentence fills '+p.k+' of them; give how many it leaves open',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>p.k&&n<=12?Q(n-p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W_r49comp5(Q(n-p.k),[['the filled gaps are given',p.k],['every gap is taken as open',n],['the word itself is counted as a filled gap',n-p.k-1],['the filled and open gaps are added',n+p.k]]); },
  ln:(x,p,r)=>qs(x)+' − '+p.k+' = '+r});
/* stem-rule: each regular verb gives a noun in -ion, a doer in -or and an adjective in -iv */
nl('49·comp5.family',{cite:'the stem-rule technique',mk:()=>({e:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a word list of a built language holds '+nm+' verbs, and '+p.e+' of them '+(p.e===1?'is listed as an exception':'are listed as exceptions')+'; from each other verb’s second stem come a noun in -ion, a doer in -or and an adjective in -iv: give how many words the rules build',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>p.e&&3*n<=999?Q(3*(n-p.e)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r49comp5(Q(3*(n-p.e)),[['the exceptions are run through the rules too',3*n],['the verb itself is counted in its family',4*(n-p.e)],['each verb is taken to give one word',n-p.e],['the exceptions are taken off after multiplying',3*n-p.e]]); },
  ln:(x,p,r)=>'3 × ('+qs(x)+' − '+p.e+') = '+r});
sd('49·comp5.counts','49·comp5','counts of keys, languages and verbs',()=>pick([pick([3,4,5,6,10]),pick([5,8,12,24,26]),pick([10,20,40,100])]));
