/* 31·mech Why Does a Fast Shaft Shake? (vibration and balance, rung 31). Techniques: two-plane, shape-guess, each-alone, twist-table,
   speed-chart, floor-pace, four-pad. Numbers only from the page: floor pace about 18 over the root of the sag in mm, sags of beam and
   girder adding (5 + 3); parts of the walking load at whole multiples of the step pace (2, 3, 4); pushes once and three times a turn;
   discs of spin sum 2, 0.5 and 1 kg m² on lengths of twist stiffness 3000 and 600 N m a radian, each disc adding J ω² θ; one over the
   lowest pace squared at most the sum of one over each alone; pad readings along bounce, pitch, roll and twist divided by 4.
   Other sags, speeds and pad motions are made-up cases.
   No link: the shape-guess technique (its ratio needs g or a whole stiffness grid, never exact in a sentence). */
//@nl
const PQ_r31mech=v=>v.q===1&&v.p>=0?qs(v):'('+qs(v)+')';
const W3_r31mech=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!sm(v)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* four-pad: pad motions read along a pattern of ±1s, divided by its length squared, 4 */
const PAD_r31mech={bounce:[1,1,1,1],pitch:[1,1,-1,-1],roll:[1,-1,1,-1],twist:[1,-1,-1,1]};
const PR_r31mech=(x,p,k)=>{ const s=PAD_r31mech[k]; return qd(qa(qm(x,Q(s[0])),Q(s[1]*p.b+s[2]*p.c+s[3]*p.d)),Q(4)); };
nl('31·mech.pads',{cite:'the four-pad technique',mk:()=>({b:pick([0,1,2,3]),c:pick([0,1,2]),d:pick([0,1,2]),k:pick(['bounce','pitch','roll','twist'])}),
  say:(p,x,nm)=>'the four pads of a test rig move by '+nm+' mm front left, '+p.b+' front right, '+p.c+' back left and '+p.d+' back right; give the reading along the '+p.k+' pattern, '+({bounce:'all up together',pitch:'front up, back down',roll:'left up, right down',twist:'one diagonal up, the other down'})[p.k]+', in mm',
  f:(x,p)=>{ const r=PR_r31mech(x,p,p.k); return qpos(x)&&qpos(r)?r:null; },
  w:(x,p)=>{ const r=PR_r31mech(x,p,p.k); return W3_r31mech(r,[['the dot product is not divided by the pattern’s length squared',qm(r,Q(4))],['the dot product is divided by the length, 2, not its square',qm(r,Q(2))],...Object.keys(PAD_r31mech).filter(k=>k!==p.k).map(k=>['the '+k+' pattern is read instead',PR_r31mech(x,p,k)])]); },
  ln:(x,p,r)=>{ const s=PAD_r31mech[p.k], v=[qs(x),p.b,p.c,p.d]; return '('+v.map((a,i)=>(i?(s[i]>0?' + ':' − '):(s[i]>0?'':'−'))+a).join('')+') ÷ 4 = '+r; }});
/* each-alone: one over the lowest pace squared is at most the sum of one over each pace squared alone */
nl('31·mech.alone',{cite:'the each-alone technique',mk:()=>({a:pick([2,3,4,6,12])}),
  say:(p,x,nm)=>'on a weightless shaft one disc alone would have pace squared '+nm+' and the other alone '+p.a+'; one over the lowest pace squared is at most the sum of one over each: give the pace squared this bounds from below',
  f:(x,p)=>qpos(x)?qd(Q(1),qa(qd(Q(1),x),Q(1,p.a))):null,
  w:(x,p)=>W3_r31mech(qd(Q(1),qa(qd(Q(1),x),Q(1,p.a))),[['the paces squared are added, not one over them',qa(x,Q(p.a))],['the two are averaged',qd(qa(x,Q(p.a)),Q(2))],['the lower of the two alone is taken',qlt(x,Q(p.a))?x:Q(p.a)],['the sum of one over each is given, not turned back over',qa(qd(Q(1),x),Q(1,p.a))]]),
  ln:(x,p,r)=>'1/ω² ≤ 1/'+qs(x)+' + 1/'+p.a+', so ω² ≥ '+r});
/* two-plane: two m r pulls at right angles in one plane; the plain sum closes with one mass of size √(a² + b²) */
nl('31·mech.plane',{cite:'the two-plane technique',mk:()=>pick([{a:3,b:4,c:5},{a:4,b:3,c:5},{a:5,b:12,c:13},{a:12,b:5,c:13},{a:8,b:15,c:17}]),
  say:(p,x,nm)=>'two masses in one plane of a shaft pull at right angles, with m r of '+nm+' kg mm and a second in the ratio '+p.b+' to '+p.a+' to it; one mass in that plane can close the plain sum: give its m r in kg mm',
  f:(x,p)=>qpos(x)?qm(x,Q(p.c,p.a)):null,
  w:(x,p)=>W3_r31mech(qm(x,Q(p.c,p.a)),[['the two pulls are added as if in line',qm(x,Q(p.a+p.b,p.a))],['the larger pull alone is matched',qm(x,Q(Math.max(p.a,p.b),p.a))],['the pulls are taken as opposite',qm(x,Q(Math.abs(p.b-p.a),p.a))]]),
  ln:(x,p,r)=>'second = '+qs(x)+' × '+p.b+'/'+p.a+'; √('+PQ_r31mech(x)+'² + '+PQ_r31mech(qm(x,Q(p.b,p.a)))+'²) = '+r});
sd('31·mech.cases','31·mech','pad motions, paces squared and m r',()=>pick([1,2,3,4,5,6,8,9,12,15,16,20]));
//@st
const OK_r31mech=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)||f>99999) return false; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(f*10-Math.round(f*10))<1e-6; };
const EQ_r31mech=(a,b)=>a.p*b.q===b.p*a.q;
const V3_r31mech=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r31mech(v)||EQ_r31mech(v,r)||o.some(z=>EQ_r31mech(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const qsub_r31mech=(a,b)=>qa(a,qn(b));
const SQ_r31mech=n=>{ const r=Math.round(Math.sqrt(n)); return r*r===n?r:null; };
const RT_r31mech=v=>{ if(!v||!(v.p>0)) return null; const a=SQ_r31mech(v.p), b=SQ_r31mech(v.q); return a!==null&&b!==null?Q(a,b):null; };
/* floor-pace: millimetres of sag to the floor's lowest pace, about 18 over the root of the sag */
const W_r31mech_floor=(p,x)=>{ const s=RT_r31mech(x); return s?V3_r31mech(qd(Q(18),s),[[qd(Q(18),x),'the square root of the sag is not taken'],[qd(Q(324),x),'no root is taken at all, so the pace squared is given'],[qm(Q(18),s),'the root of the sag is put on top']]):[]; };
T('31·mech.floor','31·mech','millimetres','hertz','the floor-pace technique',
  (q,c)=>{ const s=RT_r31mech(q.v); if(!s||qf(q.v)<1||qf(q.v)>64) return null; const r=qd(Q(18),s); return nice(r)&&OK_r31mech(r)&&W_r31mech_floor({},q.v).length===3?{}:null; },
  ()=>'that is how far the middle of a floor of beams sags under its own weight and its usual contents, and the floor’s lowest pace is about 18 over the square root of that sag in millimetres: find the pace in hertz',
  (p,x)=>qd(Q(18),RT_r31mech(x)),W_r31mech_floor);
/* floor-pace: the sags of beams and of the girders they rest on add */
T('31·mech.sags','31·mech','millimetres','millimetres','the floor-pace technique',
  (q,c)=>{ if(qf(q.v)<1||qf(q.v)>40) return null; const all=[1,2,3,4,5].filter(g=>{ const t=qa(q.v,Q(g)); return nice(t)&&OK_r31mech(t); }), sq=all.filter(g=>RT_r31mech(qa(q.v,Q(g)))); const g=pk(sq.length?sq:all); return g?{g}:null; },
  p=>'that is the sag of the beams of a floor at their middle, and they rest on girders that themselves sag '+p.g+' mm under the same load; the sags of beams and their supports add: find the total sag in millimetres',
  (p,x)=>qa(x,Q(p.g)),
  (p,x)=>V3_r31mech(qa(x,Q(p.g)),[[x,'the girders’ sag is left out'],[Q(p.g),'the beams’ own sag is left out'],[qd(qa(x,Q(p.g)),Q(2)),'the two sags are averaged, not added'],[qm(x,Q(p.g)),'the two sags are multiplied']]),{par:1});
/* floor-pace: the walking load has parts at whole multiples of the step pace */
T('31·mech.foot','31·mech','hertz','hertz','the floor-pace technique',
  q=>{ if(qf(q.v)>12) return null; const k=pk([2,3,4].filter(k=>{ const r=qm(q.v,Q(k)); return nice(r)&&OK_r31mech(r); })); return k?{k}:null; },
  p=>'that is the pace of a push made of sharp knocks, as footsteps are, so the load has parts at every whole multiple of it, each weaker than the one before: find the pace of the part at '+p.k+' times it, in hertz',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V3_r31mech(qm(x,Q(p.k)),[[x,'only the step pace itself is taken'],[qa(x,Q(p.k)),p.k+' is added, not multiplied'],[qd(x,Q(p.k)),'the step pace is divided by '+p.k],[qm(x,Q(p.k+1)),'the multiples are counted from the step pace as the first']]));
/* speed-chart: turns a minute to the pace of a push that comes k times a turn */
T('31·mech.order','31·mech','turns a minute','hertz','the speed-chart technique',
  q=>{ const k=pk([1,3].filter(k=>{ const r=qm(q.v,Q(k,60)); return nice(r)&&OK_r31mech(r); })); return k?{k}:null; },
  p=>'that is the running speed of a rotor with three blades, and a push that comes '+(p.k===1?'once a turn, from unevenness in one blade,':'three times a turn, from each blade passing the tower,')+' has a pace equal to '+(p.k===1?'the':'three times the')+' turns a second: find that pace in hertz',
  (p,x)=>qm(x,Q(p.k,60)),
  (p,x)=>V3_r31mech(qm(x,Q(p.k,60)),[[qm(x,Q(p.k)),'the minute is not turned into seconds'],[p.k===1?qm(x,Q(3,60)):qd(x,Q(60)),p.k===1?'the three blades are counted, though this push comes once a turn':'the push is taken once a turn, not three times'],[qd(x,Q(60*p.k)),'the turns a second are divided by '+p.k+', not multiplied'],[qd(x,Q(3600)),'the turns are divided by the seconds in an hour']]));
/* twist-table: a guessed pace to the turning effect J ω² θ that the first disc, swung by 1 radian, needs */
T('31·mech.swing','31·mech','radians a second','newton metres of turning push','the twist-table technique',
  (q,c)=>{ if(qf(q.v)>100) return null; const J=pk([Q(2),Q(1,2),Q(1)].filter(J=>{ const r=qm(J,qm(q.v,q.v)); return nice(r)&&OK_r31mech(r)&&qf(r)<=60000; })); return J?{J}:null; },
  p=>'take that as a guessed pace ω of a chain of discs on a twisting shaft; the first disc has a spin sum of '+qs(p.J)+(qs(p.J)==='1'?' kilogram square metre':' kilogram square metres')+' and is given a swing θ of 1 radian, and swinging it needs a turning effect J ω² θ: find that turning effect in newton metres',
  (p,x)=>qm(p.J,qm(x,x)),
  (p,x)=>V3_r31mech(qm(p.J,qm(x,x)),[[qm(p.J,x),'the pace is not squared'],[qm(x,x),'the spin sum is left out'],[qd(qm(p.J,qm(x,x)),Q(2)),'a half is put in, as for the energy of the swing'],[qm(qm(p.J,p.J),qm(x,x)),'the spin sum is squared too']]));
/* twist-table: a turning effect passed along a length of shaft to the twist of that length, effect over stiffness */
T('31·mech.give','31·mech','newton metres of turning push','radians','the twist-table technique',
  q=>{ const k=pk([600,3000].filter(k=>{ const r=qd(q.v,Q(k)); return nice(r)&&OK_r31mech(r)&&qf(r)<=50; })); return k?{k}:null; },
  p=>'that is the turning effect passed along a length of shaft of twist stiffness '+p.k.toLocaleString('en-US')+' newton metres a radian, and the length twists by the effect over its stiffness: find the twist in radians',
  (p,x)=>qd(x,Q(p.k)),
  (p,x)=>V3_r31mech(qd(x,Q(p.k)),[[qd(x,Q(p.k===600?3000:600)),'the other length’s stiffness is used'],[qd(x,Q(2*p.k)),'the twist is shared between the two discs it joins'],[qsub_r31mech(Q(1),qd(x,Q(p.k))),'the next disc’s swing, 1 less the twist, is given, not the twist'],[qd(x,Q(p.k/10)),'the stiffness is read a place short']]));
//@src
S('31·mech.s_floor','31·mech','millimetres','a floor’s sag',()=>{ const n=pk([4,9,36,3,5,6,1,2]), w=pk(WHO); return {v:Q(n),story:w+' measures how far the middle of an office floor sags under its usual load at '+AT()+': '+n+' mm.'}; });
S('31·mech.s_rotor','31·mech','turns a minute','a turbine’s running speed',()=>{ const n=pk([6,10,12,30,60,90,120]), w=pk(WHO); return {v:Q(n),story:w+' times the rotor of a small wind turbine at '+AT()+': '+n+' turns a minute.'}; });
S('31·mech.s_pace','31·mech','radians a second','a guessed twisting pace',()=>{ const n=pk([10,20,25,30,40]), w=pk(WHO); return {v:Q(n),story:w+' guesses a twisting pace for a boat’s engine and propeller shaft at '+AT()+': '+n+' radians a second.'}; });
