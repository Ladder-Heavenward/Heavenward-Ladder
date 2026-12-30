/* 50·comp7 How Does an Instrument's Layout Shape What It Plays? (computing, music). Techniques: retuning, reed-layout,
   best-fingering, same-shape, groove. Numbers only from the page: the fret for a wanted note is (wanted − open) mod 12, strings
   open on 4, 9, 2, 7, 11, 4 or 2, 9, 2, 7, 11, 4; a hole's bends reach each hour strictly between its two notes (4 and 7 give 6, 5);
   five fingers on n notes, 5ⁿ fingerings, 8 × 5 dots and 7 × 25 links; a grid note 2a + 7b; grooves d apart crossed at v sound at
   f = v/d, and at another speed every note moves by the ratio of the speeds (50 over 60). Speeds, spacings and notes beyond the
   page's are dealt cases. All techniques linked. */
//@nl
const WP_r50comp7=x=>{ const n=wh(x); return n!=null&&n>0?n:null; };
const W3_r50comp7=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q<1||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* retuning: a wanted note on a string open on hour o is fretted at (wanted − open) mod 12 */
nl('50·comp7.fret',{cite:'the retuning technique',mk:()=>pick([{o:2,d:'turned down to D, hour 2'},{o:4,d:'tuned to E, hour 4'},{o:7,d:'tuned to G, hour 7'},{o:9,d:'tuned to A, hour 9'},{o:11,d:'tuned to B, hour 11'}]),
  say:(p,x,nm)=>'a guitar string is '+p.d+', and each fret raises it one hour on the clock of twelve; the wanted note is on hour '+nm+': give the fret that plays it on that string',
  f:(x,p)=>{ const w=WP_r50comp7(x); if(!w||w>11) return null; const k=(w-p.o+12)%12; return k>0?Q(k):null; },
  w:(x,p)=>{ const w=wh(x), k=(w-p.o+12)%12; return W3_r50comp7(Q(k),[['the open note is taken from the wanted one the wrong way round',(p.o-w+12)%12],['the open note is not taken off',w],['the open note is added, not taken off',(w+p.o)%12],['the usual tuning’s open note is used on the turned-down string',p.o===2?(w-4+12)%12:null]]); },
  ln:(x,p,r)=>'('+qs(x)+' − '+p.o+') mod 12 = '+r});
/* reed-layout: a hole whose notes are hours lo and hi gives a bend on each hour strictly between */
nl('50·comp7.bends',{cite:'the reed-layout technique',mk:()=>pick([{lo:0,d:'0'},{lo:2,d:'2'},{lo:4,d:'4'}]),
  say:(p,x,nm)=>'a harmonica hole has its lower note on hour '+p.d+' and its higher note on hour '+nm+' of the same octave; bending pulls the higher note down to each hour strictly between the two: give how many bent notes the hole gives',
  f:(x,p)=>{ const h=WP_r50comp7(x); return h&&h<=12&&h-p.lo>=2?Q(h-p.lo-1):null; },
  w:(x,p)=>{ const h=wh(x); return W3_r50comp7(Q(h-p.lo-1),[['the lower note is counted as a bend',h-p.lo],['both notes are counted as bends',h-p.lo+1],['the deepest bend, one hour above the lower note, is left out',h-p.lo-2]]); },
  ln:(x,p,r)=>qs(x)+' − '+p.lo+' − 1 = '+r});
/* best-fingering: five fingers on n notes, 5ⁿ fingerings */
nl('50·comp7.routes',{cite:'the best-fingering technique',mk:()=>({}),
  say:(p,x,nm)=>'a run of '+nm+' notes is played with one hand, each note on one of its five fingers; give how many fingerings there are to choose from',
  f:x=>{ const n=WP_r50comp7(x); if(!n||n<2) return null; const r=Math.pow(5,n); return r<=999?Q(r):null; },
  w:x=>{ const n=wh(x); return W3_r50comp7(Q(Math.pow(5,n)),[['the power is turned round',Math.pow(n,5)],['the fingers are added, not multiplied',5*n],['the first note is taken as fixed to the thumb',Math.pow(5,n-1)]]); },
  ln:(x,p,r)=>'5 to the power '+qs(x)+' = '+r});
/* best-fingering: n layers of five dots, 25 links between each layer and the next */
nl('50·comp7.links',{cite:'the best-fingering technique',mk:()=>({}),
  say:(p,x,nm)=>'a run of '+nm+' notes becomes a graph with one dot for each note and each of five fingers, and a link from every dot of one note to every dot of the next; give how many links one forward pass looks at',
  f:x=>{ const n=WP_r50comp7(x); return n&&n>=2&&n<=40?Q(25*(n-1)):null; },
  w:x=>{ const n=wh(x); return W3_r50comp7(Q(25*(n-1)),[['a link is counted for every note, not between notes',25*n],['one link a finger is counted',5*(n-1)],['the dots are counted, not the links',5*n]]); },
  ln:(x,p,r)=>'('+qs(x)+' − 1) × 25 = '+r});
/* same-shape: on a grid of steps 2 and 7, the button a right and b up-right is 2a + 7b on the clock of twelve */
nl('50·comp7.grid',{cite:'the same-shape technique',mk:()=>({b:pick([1,2,3])}),
  say:(p,x,nm)=>'on a button keyboard one step right raises the note 2 hours and one step up and to the right raises it 7; starting from hour 0, a button '+nm+' steps right and '+p.b+' step'+(p.b===1?'':'s')+' up and right is pressed: give its note on the clock of twelve',
  f:(x,p)=>{ const a=WP_r50comp7(x); if(!a||a>12) return null; const h=(2*a+7*p.b)%12; return h>0?Q(h):null; },
  w:(x,p)=>{ const a=wh(x), h=(2*a+7*p.b)%12; return W3_r50comp7(Q(h),[['the two steps are swapped',(7*a+2*p.b)%12],['the sum is not taken round the clock',2*a+7*p.b>11?2*a+7*p.b:null],['each step is taken as one hour',(a+p.b)%12],['the up-and-right step is taken as 5 hours',(2*a+5*p.b)%12]]); },
  ln:(x,p,r)=>'2 × '+qs(x)+' + 7 × '+p.b+' = '+(2*wh(x)+7*p.b)+(2*wh(x)+7*p.b>11?', round the clock '+r:' = '+r)});
sd('50·comp7.counts','50·comp7','hours of notes and counts of notes',()=>pick([pick([1,3,5,6,8,10,11]),pick([2,3,4,5,6,7,8]),pick([2,3,4])]));
//@st
const DS_r50comp7=v=>{ if(!v||!(v.p>0)) return false; let f=qf(v); if(!isFinite(f)||f<=0) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return Math.abs(f*10-Math.round(f*10))<1e-6; };
const V3_r50comp7=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!DS_r50comp7(v)||!nice(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* groove: a note's frequency to the groove spacing in centimetres for a car at v metres a second, d = v/f */
T('50·comp7.space','50·comp7','hertz','centimetres','the groove technique',
  (q,c)=>{ const v=pk([10,15,20,25,30].filter(v=>{ const d=qd(Q(100*v),q.v); return nice(d)&&DS_r50comp7(d)&&qf(d)>=1&&qf(d)<=99; })); return v?{v}:null; },
  p=>'that is the note a road should sing when a car crosses its grooves at '+p.v+' metres a second, '+(p.v*36/10)+' km an hour; each groove gives one bump, so the spacing is the speed over the frequency: find the spacing in centimetres',
  (p,x)=>qd(Q(100*p.v),x),
  (p,x)=>V3_r50comp7(qd(Q(100*p.v),x),[[qd(Q(p.v),x),'the metres are not turned into centimetres'],[qd(Q(100*p.v*36/10),x),'the speed in km an hour is put in as if it were metres a second'],[qd(x,Q(p.v)),'the spacing is taken as frequency over speed'],[qd(Q(200*p.v),x),'two bumps are counted for each groove']]));
/* groove: a car's speed in metres a second to the note sounded by grooves d centimetres apart, f = v/d */
T('50·comp7.hum','50·comp7','metres a second','hertz','the groove technique',
  q=>{ const d=pk([4,5,6,8,10].filter(d=>{ const f=qd(qm(q.v,Q(100)),Q(d)); return nice(f)&&DS_r50comp7(f)&&qf(f)>=20&&qf(f)<=4000; })); return d?{d}:null; },
  p=>'that is the speed of a car crossing grooves cut '+p.d+' cm apart across a road, each groove giving one bump: find the frequency of the note it hears, in hertz',
  (p,x)=>qd(qm(x,Q(100)),Q(p.d)),
  (p,x)=>V3_r50comp7(qd(qm(x,Q(100)),Q(p.d)),[[qd(x,Q(p.d)),'the centimetres are not turned into metres'],[qd(Q(p.d),x),'the spacing is divided by the speed'],[qm(x,Q(p.d)),'the speed is multiplied by the spacing'],[qd(qm(x,Q(50)),Q(p.d)),'each groove is taken to give half a bump']]));
/* groove: a note heard at the posted speed to the note heard at another speed, every frequency times the ratio of speeds */
T('50·comp7.slow','50·comp7','hertz','hertz','the groove technique',
  q=>{ const c=pk([[60,50],[60,40],[60,45],[50,40],[80,60],[100,80],[60,80]].filter(([a,b])=>{ const v=qm(q.v,Q(b,a)); return nice(v)&&DS_r50comp7(v)&&qf(v)>=20&&qf(v)<=8000; })); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is a note a road’s grooves sound for a car at the posted '+p.a+' km an hour; a car crosses them at '+p.b+' km an hour instead, and every note moves by the ratio of the speeds: find the note it hears, in hertz',
  (p,x)=>qm(x,Q(p.b,p.a)),
  (p,x)=>V3_r50comp7(qm(x,Q(p.b,p.a)),[[qm(x,Q(p.a,p.b)),'the ratio of the speeds is turned upside down'],[qa(x,Q(p.b-p.a)),'the gap in speeds is put on the frequency in hertz'],[x,'the note is taken not to change with speed'],[qa(x,Q(p.a-p.b)),'the gap in speeds is put on the frequency the wrong way']]));
//@src
S('50·comp7.s_note','50·comp7','hertz','a note for a singing road',()=>{ const n=pk([250,300,400,500,600]), w=pk(WHO); return {v:Q(n),story:w+' plans a road that sings a tune near '+AT()+': its first note is '+n+' hertz.'}; });
S('50·comp7.s_car','50·comp7','metres a second','a car on a grooved road',()=>{ const n=pk([10,15,20,25,30]), w=pk(WHO); return {v:Q(n),story:w+' drives over a grooved stretch of road near '+AT()+' at '+n+' metres a second.'}; });
