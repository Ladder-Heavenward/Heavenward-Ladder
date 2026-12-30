/* 50·comp2 Which Scales and Names Do Musicians Use? (computing, music). Techniques: pitch-name, syllable, gap-name, drill-grid,
   raised-note, five-note, voice-fit. Numbers only from the page: A4 tuned to 440 hertz, an octave up doubles; hours from A4 are
   12(oct − 4) + (hour − 9) with C as hour 0; seven syllables, words of up to five making 7 + 49 + … + 16,807; a gap turned over has
   number nine less it; a drill of twenty plays of each gap, scores 14/20, 15/20; a tune's span inside a voice's span (2 to 19 in
   −15 to 4 gives three slides). Voice spans and tune spans beyond the page's are dealt cases.
   No link: the raised-note and five-note techniques write and rotate rings of steps, whose sums are always twelve. */
//@nl
const W3_r50comp2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q<1||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* pitch-name: hours from A4, above or below, from a note's letter and octave number */
nl('50·comp2.hours',{cite:'the pitch-name technique',mk:()=>pick([{l:'C',h:0,i:0},{l:'D',h:2,i:1},{l:'E',h:4,i:2},{l:'F',h:5,i:3},{l:'G',h:7,i:4},{l:'A',h:9,i:5},{l:'B',h:11,i:6}]),
  say:(p,x,nm)=>'a note is '+p.l+' in octave '+nm+', the octave number going up by one at each C, and C is hour 0, '+p.l+' hour '+p.h+'; give how many hours it lies from A4, above or below',
  f:(x,p)=>{ const o=wh(x); if(!o||o>8) return null; const n=Math.abs(12*(o-4)+p.h-9); return n>0?Q(n):null; },
  w:(x,p)=>{ const o=wh(x), n=Math.abs(12*(o-4)+p.h-9); return W3_r50comp2(Q(n),[['the hours are counted from C4, not A4',Math.abs(12*(o-4)+p.h)],['the octave number is used whole, not less 4',12*o+p.h-9],['letter steps are counted, not hours',Math.abs(7*(o-4)+p.i-5)],['one octave too few is counted',Math.abs(n-12)],['one octave too many is counted',n+12]]); },
  ln:(x,p,r)=>'|12 × ('+qs(x)+' − 4) + ('+p.h+' − 9)| = |'+(12*(wh(x)-4)+p.h-9)+'| = '+r});
/* syllable: words of one to n syllables, each one of seven: 7 + 7² + … + 7ⁿ */
nl('50·comp2.words',{cite:'the syllable technique',mk:()=>({}),
  say:(p,x,nm)=>'a made language builds every word from the seven syllables, words of one up to '+nm+' syllables, each place any of the seven; give the most words it can make',
  f:x=>{ const n=wh(x); return n&&n<=3?Q([7,56,399][n-1]):null; },
  w:x=>{ const n=wh(x), r=[7,56,399][n-1]; return W3_r50comp2(Q(r),[['only the longest words are counted',Math.pow(7,n)],['the choices are added, not multiplied',7*n*(n+1)/2],['a word of no syllables is counted too',r+1],['seven is taken to the power one more',Math.pow(7,n+1)]]); },
  ln:(x,p,r)=>{ const n=wh(x); return [7,49,343].slice(0,n).join(' + ')+' = '+r; }});
/* gap-name: a gap turned over has number nine less it */
nl('50·comp2.turn',{cite:'the gap-name technique',mk:()=>({}),
  say:(p,x,nm)=>'a gap’s number is '+nm+', its letters counted with both ends included; give the number of the gap turned over',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=7?Q(9-n):null; },
  w:x=>{ const n=wh(x); return W3_r50comp2(Q(9-n),[['the rule for hours, twelve less, is used for the number',12-n],['the octave is counted as eight letters less one end',8-n],['the number is kept',n],['neither end is counted',7-n]]); },
  ln:(x,p,r)=>'9 − '+qs(x)+' = '+r});
/* drill-grid: a gap's score, its row's share right */
nl('50·comp2.score',{cite:'the drill-grid technique',mk:()=>({n:pick([10,12,20])}),
  say:(p,x,nm)=>'a drill plays one gap '+p.n+' times at random among others, and '+nm+' of the answers name it rightly; give that gap’s score, its row’s share right',
  f:(x,p)=>{ const k=wh(x); if(!k||k>p.n) return null; const v=Q(k,p.n); return v.q<=12?v:null; },
  w:(x,p)=>{ const k=wh(x); return W3_r50comp2(Q(k,p.n),[['the share wrong is given',Q(p.n-k,p.n)],['the whole grid of three gaps is taken as the total',Q(k,3*p.n)],['right is set over wrong',Q(k,p.n-k)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.n+' = '+r});
/* voice-fit: slides that put a tune's span inside a voice's span: the voice's span less the tune's, plus one */
nl('50·comp2.slides',{cite:'the voice-fit technique',mk:()=>({v:pick([19,21,24])}),
  say:(p,x,nm)=>'a tune spans '+nm+' hours from its lowest note to its highest, and a voice spans '+p.v+' hours; give how many slides, in whole hours, put the tune’s span inside the voice’s',
  f:(x,p)=>{ const t=wh(x); return t&&t<p.v?Q(p.v-t+1):null; },
  w:(x,p)=>{ const t=wh(x); return W3_r50comp2(Q(p.v-t+1),[['the gap between the spans is taken, the end slide left out',p.v-t],['the spans are added',p.v+t],['both end slides are left out',p.v-t-1]]); },
  ln:(x,p,r)=>p.v+' − '+qs(x)+' + 1 = '+r});
sd('50·comp2.counts','50·comp2','gap numbers, octaves, scores and spans',()=>pick([1,2,3,4,5,6,7,8,9,12,14,15,17,18]));
//@st
const DS_r50comp2=v=>{ if(!v||!(v.p>0)) return false; let f=qf(v); if(!isFinite(f)||f<=0) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return Math.abs(f*10-Math.round(f*10))<1e-6; };
/* pitch-name: a note's frequency to the same letter k octaves away, doubling for each octave up */
T('50·comp2.oct','50·comp2','hertz','hertz','the pitch-name technique',
  q=>{ const k=pk([Q(2),Q(4),Q(1,2)].filter(k=>{ const v=qm(q.v,k); return nice(v)&&DS_r50comp2(v)&&qf(v)>=20&&qf(v)<=8000; })); return k?{k}:null; },
  p=>'take that frequency as the pitch of a note; each octave up doubles it, and the note with the same letter '+(p.k.q===2?'one octave down':p.k.p===2?'one octave up':'two octaves up')+' is wanted: find its frequency in hertz',
  (p,x)=>qm(x,p.k),
  (p,x)=>{ const k=p.k, c=k.q===2?[[qm(x,Q(2)),'the octave is taken upward'],[qm(x,Q(1,12)),'the twelve hours of an octave are taken as a factor of twelve'],[qm(x,Q(2,3)),'the ratio of a fifth is used']]
    :k.p===2?[[qm(x,Q(1,2)),'the octave is taken downward'],[qm(x,Q(3,2)),'the ratio of a fifth is used'],[qa(x,Q(12)),'twelve hertz are added for the twelve hours'],[qm(x,Q(12)),'the twelve hours of an octave are taken as a factor of twelve']]
    :[[qm(x,Q(2)),'one octave is counted, not two'],[qm(x,Q(3)),'two octaves are taken as three times'],[qm(x,Q(1,4)),'the octaves are taken downward'],[qm(x,Q(24)),'the twelve hours of each octave are taken as a factor']];
    return c.filter(z=>DS_r50comp2(z[0])&&nice(z[0])).slice(0,3); });
//@src
S('50·comp2.s_tune','50·comp2','hertz','a tuning note',()=>{ const n=pk([110,220,440,440,880]), w=pk(WHO); return {v:Q(n),story:w+' sounds the tuning note for a choir at '+AT()+': '+n+' hertz.'}; });
