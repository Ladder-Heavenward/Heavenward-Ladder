/* 49·comp9 Where Does the Voice Rise and Fall? (computing, linguistics). Techniques: voice-gap, tone-row, count-back, tune.
   Numbers only from the page: the voice gap is the voice's start less the release ("pa" 178 − 112 = 66 ms, "ba" 105 − 95 = 10 ms);
   bands below zero, 0 to about 30 ms, above about 40 ms; a pitch reading every ten milliseconds; semitones above the floor are
   12 log₂ of pitch over floor (200 over 100 gives 12); tones tied one to one from the left, leftovers crowding on the last
   syllable; a light syllable one beat, a heavy one two. Times of the silence and release are dealt cases.
   All techniques linked. */
//@nl
const W3_r49comp9=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q<1||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* tune: semitones above the floor, 12 log₂ of the ratio, exact for ratios 2, 4, 8 */
nl('49·comp9.semis',{cite:'the tune technique',mk:()=>({}),
  say:(p,x,nm)=>'a pitch on a stressed syllable is '+nm+' times the speaker’s own floor; give how many semitones above the floor it lies, twelve times the logarithm to base two of the ratio',
  f:x=>{ const n=wh(x); return n===2?Q(12):n===4?Q(24):n===8?Q(36):null; },
  w:x=>{ const n=wh(x), k=n===2?1:n===4?2:3; return W3_r49comp9(Q(12*k),[['twelve times the ratio is taken, the logarithm left out',12*n],['the twelve is left out',k],['the rise over the floor is taken as the ratio',12*(n-1)],['seven letter steps an octave are used in place of twelve semitones',7*k]]); },
  ln:(x,p,r)=>'12 log₂ '+qs(x)+' = 12 × '+(wh(x)===2?1:wh(x)===4?2:3)+' = '+r});
/* tone-row: t tones tied one to one from the left on s syllables; leftovers crowd on the last */
nl('49·comp9.crowd',{cite:'the tone-row technique',mk:()=>({s:pick([1,2,3])}),
  say:(p,x,nm)=>'a tune of '+nm+' tones is tied to a word of '+p.s+' syllable'+(p.s===1?'':'s')+', one to one from the left; give how many tones the last syllable carries',
  f:(x,p)=>{ const t=wh(x); return t&&t>p.s&&t<=8?Q(t-p.s+1):null; },
  w:(x,p)=>{ const t=wh(x); return W3_r49comp9(Q(t-p.s+1),[['the last syllable’s own tone is not counted',t-p.s],['every tone is put on the last syllable',t],['the leftover tones are dropped',1],['only the first syllable is taken to keep a tone of its own',t-1]]); },
  ln:(x,p,r)=>(p.s>1?(p.s-1)+' syllable'+(p.s===2?' takes':'s take')+' one each; ':'')+qs(x)+' − '+(p.s-1)+' = '+r});
/* count-back: beats of a word, light one, heavy two */
nl('49·comp9.beats',{cite:'the count-back technique',mk:()=>({h:pick([1,2,3])}),
  say:(p,x,nm)=>'a word has '+nm+' light syllables and '+p.h+' heavy one'+(p.h===1?'':'s')+'; a light syllable is one beat and a heavy one two: give its beats, the count the accent rule counts back in',
  f:(x,p)=>{ const l=wh(x); return l&&l<=40?Q(l+2*p.h):null; },
  w:(x,p)=>{ const l=wh(x); return W3_r49comp9(Q(l+2*p.h),[['every syllable is taken as one beat',l+p.h],['light and heavy are swapped',2*l+p.h],['every syllable is taken as two beats',2*(l+p.h)]]); },
  ln:(x,p,r)=>qs(x)+' + 2 × '+p.h+' = '+r});
sd('49·comp9.counts','49·comp9','pitch ratios and counts of tones and syllables',()=>pick([2,2,4,4,8,3,4,5,6]));
//@st
const DS_r49comp9=v=>{ if(!v||!(v.p>0)) return false; let f=qf(v); if(!isFinite(f)||f<=0) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return Math.abs(f*10-Math.round(f*10))<1e-6; };
/* voice-gap: the time the voice starts to the gap, its start less the release (lips shut at s, released at r) */
T('49·comp9.gap','49·comp9','milliseconds','milliseconds','the voice-gap technique',
  (q,c)=>{ if(q.v.q!==1) return null; const x=q.v.p; if(x<60||x>400) return null; const g=pk([5,10,15,20,25,30,40,50,60,66,70,80].filter(g=>x-g>=50)); if(!g) return null; const r=x-g, s=r-pk([40,50,60,80].filter(d=>r-d>=5)); return {r,s}; },
  p=>'that is the time, from the start of a recording, at which the repeating voice starts after a stop; the lips shut at '+p.s+' ms and the release spike came at '+p.r+' ms: find the voice gap in milliseconds',
  (p,x)=>qa(x,Q(-p.r)),
  (p,x)=>[[qa(x,Q(-p.s)),'the gap is measured from the start of the silence, not the release'],[x,'the gap is measured from the start of the recording'],[qa(x,Q(p.r)),'the release time is added, not taken away']].filter(z=>DS_r49comp9(z[0])),{par:1});
/* tune: milliseconds of speech to pitch readings, one every ten milliseconds */
T('49·comp9.track','49·comp9','milliseconds','readings','the tune technique',
  q=>{ const v=qm(q.v,Q(1,10)); return v.q===1&&v.p>=2&&v.p<=5000?{}:null; },
  ()=>'that is a stretch of speech run through the self-match every ten milliseconds to draw its pitch track: find the pitch readings it gives',
  (p,x)=>qm(x,Q(1,10)),
  (p,x)=>[[qm(x,Q(10)),'the time is multiplied by ten, not divided'],[qm(x,Q(1,100)),'ten milliseconds are taken as a tenth of a second'],[x,'one reading is taken for each millisecond']]);
//@src
S('49·comp9.s_voice','49·comp9','milliseconds','the voice after a stop',()=>{ const n=pk([105,120,150,178,200,240]), w=pk(WHO); return {v:Q(n),story:w+' records a syllable that opens with a stop at '+AT()+': the repeating voice starts '+n+' milliseconds into the recording.'}; });
S('49·comp9.s_speech','49·comp9','milliseconds','a sentence to track',()=>{ const n=pk([600,800,1200,1500,2000]), w=pk(WHO); return {v:Q(n),story:w+' records one sentence said as a question at '+AT()+': it lasts '+n.toLocaleString('en-US')+' milliseconds.'}; });
