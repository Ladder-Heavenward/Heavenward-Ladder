/* 5·inde5 Which Way Should a Knob Turn, and What Colour Should a Warning Be? (industrial engineering, rung 5: fractions and squares
   allowed). Techniques: matching, turn-ratio, control-coding, safety-sign. Numbers only from the page: nine in ten turning clockwise for
   more; a 100 mm scale swept by 1 turn or 10 turns (and 3 in the timings); 4 shapes × 3 sizes = 12, × 2 places = 24; a sign's area at
   least the reading distance squared over 2000 (10 m: 0.05 m², 20 m: 0.2 m²), up to about 50 m. Trial sizes and other code counts are
   stated cases.
   No link: the timings (run and settle, least total at 3 turns) are read off a table, not worked; the sign shapes and colours are a
   code, not a count. */
//@nl
const W_r05inde5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||qe(q,r)||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* control-coding: codes multiply the controls that can be told apart, choices in stages */
nl('5·inde5.codes',{cite:'the control-coding technique',mk:()=>({s:pick([2,3]),l:pick([2,3])}),
  say:(p,x,nm)=>'the knobs of a panel come in '+nm+' shapes a gloved hand cannot confuse, '+p.s+' sizes told apart by touch and '+p.l+' places on the panel; give how many controls the codes together can tell apart',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=12?Q(n*p.s*p.l):null; },
  w:(x,p)=>{ const n=wh(x); return W_r05inde5(Q(n*p.s*p.l),[['the codes are added, not multiplied',n+p.s+p.l],['the places are left out',n*p.s],['the sizes are left out',n*p.l],['only the shapes are counted',n]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.s+' × '+p.l+' = '+r});
/* matching: a habit of the hand counted as a share of people, nine in ten clockwise for more */
nl('5·inde5.habit',{cite:'the matching technique',mk:()=>({}),
  say:(p,x,nm)=>'in a trial '+nm+' people turn a knob for more without being told, and nine in ten turn it clockwise; give how many turn it clockwise',
  f:x=>{ const n=wh(x); return n&&n>=10&&n%10===0?Q(n*9/10):null; },
  w:x=>{ const n=wh(x); return W_r05inde5(Q(n*9/10),[['the one in ten are counted',n/10],['nine is taken off the people',n-9],['the share is multiplied by ten, not divided',n*9],['everyone is taken to share the habit',n]]); },
  ln:(x,p,r)=>qs(x)+' × 9/10 = '+r});
sd('5·inde5.counts','5·inde5','code counts and people in a trial',()=>pick([pick([2,3,4,5,6]),pick([20,30,40,50,100,200])]));
//@st
const V_r05inde5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p/v.q>99999||v.q>999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* safety-sign: the reading distance to the least area, distance squared over 2000 square metres, given in square centimetres */
T('5·inde5.sign','5·inde5','metres','square centimetres','the safety-sign technique',
  (q,c)=>qf(q.v)>=2&&qf(q.v)<=50&&nice(qm(qm(q.v,q.v),Q(5)))?{}:null,
  ()=>'that is how far a safety sign must be read from, and the rule long used in Europe asks for an area of at least the reading distance squared over 2000, the area in square metres and the distance in metres; a square metre is 10,000 square centimetres: find the least area of the sign, in square centimetres',
  (p,x)=>qm(qm(x,x),Q(5)),
  (p,x)=>V_r05inde5(qm(qm(x,x),Q(5)),[[qm(x,Q(5)),'the distance is not squared'],[qm(x,Q(10)),'the distance is doubled, not squared'],[qm(qm(x,x),Q(50)),'a nought of the 2000 is dropped'],[qd(qm(x,x),Q(2000)),'the square metres are not turned into square centimetres']]));
/* turn-ratio: pointer travel on a 100 mm scale to turns of the knob */
T('5·inde5.turns','5·inde5','millimetres','turns','the turn-ratio technique',
  q=>{ const t=pk([1,3,10].filter(t=>qf(q.v)>0&&qf(q.v)<=100&&nice(qm(q.v,Q(t,100))))); return t?{t}:null; },
  p=>'that is how far a pointer must move along a 100 mm scale, set by a knob that takes '+p.t+' turn'+(p.t===1?'':'s')+' to sweep the whole scale: find the turns of the knob',
  (p,x)=>qm(x,Q(p.t,100)),
  (p,x)=>V_r05inde5(qm(x,Q(p.t,100)),[[qm(x,Q(100,p.t)),'the turn ratio is used upside down'],[qm(x,Q(p.t)),'the 100 mm of the scale is left out'],[qd(x,Q(100*p.t)),'the turns for the scale are divided by, not multiplied']]));
//@src
S('5·inde5.s_sign','5·inde5','metres','a sign to be read across a hall',()=>{ const n=pk([10,20,30,40,50]), w=pk(WHO); return {v:Q(n),story:w+' paces out how far a warning sign must be read from across a warehouse at '+AT()+': '+n+' metres.'}; });
S('5·inde5.s_ptr','5·inde5','millimetres','a pointer to set',()=>{ const n=pk([20,25,40,50,60,75,100]), w=pk(WHO); return {v:Q(n),story:w+' must move the pointer of a dosing pump along its scale at '+AT()+': '+n+' millimetres.'}; });
