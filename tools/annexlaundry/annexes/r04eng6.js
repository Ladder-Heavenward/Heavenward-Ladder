/* 4·eng6 How Do Detents Hold a Setting in Steps? (engineering, rung 4: whole numbers only). Techniques: counted-step, key,
   multiplying-step, pitch. Numbers only from the page: a beam notched every 10 g from 0 g to 500 g (51 notches); 36 teeth round a
   turn (a swing of 40 rests at 4); a square block goes in 4 ways, a keyed one in 1; two knobs of ten stops give 100 settings; six
   stations (15 steps rest at 3); an 800 mm strip slotted every 32 mm (26 slots) or 30 mm (27 slots, 20 mm left). Other pitches and
   ranges are made-up cases, said as such. Stations go into the web's existing unit settings (the slots and notches are the settings).
   All techniques linked. */
//@nl
const W3_r04eng6=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!(Number.isInteger(v)&&v>0&&v<=999)||(r&&v===r)||o.some(z=>z[1].p===v)) continue; o.push([why,Q(v)]); } return o.slice(0,3); };
/* counted-step: k steps round a turn of n catches rest at the remainder of k by n */
nl('4·eng6.turn',{cite:'the counted-step technique',mk:()=>({n:pick([36,36,6,12])}),
  say:(p,x,nm)=>'a part held by a ring of '+p.n+' catches round a turn, numbered 0 to '+(p.n-1)+', starts at catch 0 and is stepped '+nm+' catches on; give the catch it rests at',
  f:(x,p)=>{ const k=wh(x); if(k===null||k<=p.n||k>999||k%p.n===0) return null; const r=k%p.n; return W3_r04eng6(r,[['',k-p.n],['',Math.floor(k/p.n)],['',p.n-r],['',r+1]]).length===3?Q(r):null; },
  w:(x,p)=>{ const k=wh(x), r=k%p.n; return W3_r04eng6(r,[['only one whole turn is taken off',k-p.n],['the whole turns are counted, not where it rests',Math.floor(k/p.n)],['the steps are counted back from the next whole turn',p.n-r],['the catches are counted from 1',r+1]]); },
  ln:(x,p,r)=>qs(x)+' = '+p.n+' · '+Math.floor(wh(x)/p.n)+' + '+r+', so it rests at catch '+r});
/* key: a key cuts the ways a part goes in to the one right way; the rest are refused */
nl('4·eng6.key',{cite:'the key technique',mk:()=>({}),
  say:(p,x,nm)=>'a part goes into its place '+nm+' ways, one for each turn that brings its shape back to the same; a key on the part and its place lets in only the right way; give how many ways the key refuses',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=24?Q(n-1):null; },
  w:x=>{ const n=wh(x); return W3_r04eng6(n-1,[['the ways are counted, not the ways refused',n],['the one right way is counted',1],['the right way is refused as well',n+1],['two right ways are kept',n-2]]); },
  ln:(x,p,r)=>qs(x)+' ways, 1 kept: '+qs(x)+' − 1 = '+r});
/* multiplying-step: a knob of a catches and a knob of b catches set one after another give a times b settings */
nl('4·eng6.knobs',{cite:'the multiplying-step technique',mk:()=>({b:pick([10,10,6,12,2])}),
  say:(p,x,nm)=>'a dial has one knob of '+nm+' click stops and a second knob of '+p.b+' click stops, set one after the other; give the settings the two knobs give',
  f:(x,p)=>{ const a=wh(x); return a!==null&&a>=3&&a*p.b<=999?Q(a*p.b):null; },
  w:(x,p)=>{ const a=wh(x); return W3_r04eng6(a*p.b,[['the two knobs’ stops are added',a+p.b],['the second knob is forgotten',a],['only the second knob is counted',p.b],['the setting with both knobs at 0 is left out',a*p.b-1]]); },
  ln:(x,p,r)=>qs(x)+' · '+p.b+' = '+r});
sd('4·eng6.counts','4·eng6','steps, stops and ways',()=>pick([4,5,6,8,10,15,40,50,47,100]));
//@st
const V3_r04eng6=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q!==1||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* counted-step: grams of a beam's range to settings, a notch every s grams from 0 up to the top */
T('4·eng6.notch','4·eng6','grams','settings','the counted-step technique',
  (q,c)=>{ if(q.v.q!==1) return null; const g=q.v.p, s=pk([10,5,20,25,50].filter(s=>g%s===0&&g/s>=2&&g/s<=300)); return s?{s}:null; },
  p=>'that is the top of a beam scale’s range, and its sliding weight drops into a notch every '+p.s+' grams from 0 grams up to the top, so it can rest only at a notch: find how many settings it can rest at',
  (p,x)=>Q(x.p/p.s+1),
  (p,x)=>V3_r04eng6(Q(x.p/p.s+1),[[Q(x.p/p.s),'the gaps between notches are counted, and the notch at 0 is forgotten'],[Q(x.p/p.s+2),'a notch is counted at each end on top of the gaps and the one more'],[Q(x.p/p.s-1),'the notches at both ends are left out'],[x,'every gram is taken as a setting']]));
/* pitch: millimetres of a track to settings, a slot every pitch from one end; a remainder at the far end holds no slot */
T('4·eng6.slots','4·eng6','millimetres','settings','the pitch technique',
  (q,c)=>{ if(q.v.q!==1) return null; const L=q.v.p, s=pk([32,30,25,20,50].filter(s=>L/s>=3&&L/s<=150)); return s?{s}:null; },
  p=>'that is the length of a shelf strip with a slot for the brackets every '+p.s+' mm, the first slot at the bottom end, and a shelf can sit only at a slot: find how many settings the strip gives',
  (p,x)=>Q(Math.floor(x.p/p.s)+1),
  (p,x)=>{ const g=Math.floor(x.p/p.s), rem=x.p%p.s; return V3_r04eng6(Q(g+1),[[Q(g),'the length is divided by the pitch and the one more is forgotten: that counts the gaps'],[Q(g+2),rem?'the stretch left over at the top is taken to hold a slot':'a slot is counted at each end on top of the gaps'],[Q(g-1),'the slots at both ends are left out'],[Q(Math.ceil(x.p/p.s)+1),'the division is rounded up']]); });
//@src
S('4·eng6.s_beam','4·eng6','grams','a beam scale’s range',()=>{ const n=pk([200,250,500,500,1000]), w=pk(WHO); return {v:Q(n),story:w+' finds an old beam scale at '+AT()+' that weighs up to '+n.toLocaleString('en-US')+' grams.'}; });
S('4·eng6.s_strip','4·eng6','millimetres','a shelf strip',()=>{ const n=pk([600,800,800,1000,1200,1500]), w=pk(WHO); return {v:Q(n),story:w+' buys a shelf strip at '+AT()+': it is '+n.toLocaleString('en-US')+' mm long.'}; });
