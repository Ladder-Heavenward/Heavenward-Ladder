/* 26·nav4 How Do Phases and Beams Point and Measure? (navigation, rung 26). Techniques: equal-lobe, swung-beam, shaped-fan,
   stand-in-row, beat-unit.
   Numbers from the page: the aerial 3300 m beyond the near end, a gap of 0.155 at 105 m to one side there, the angle off growing in
   proportion to the gap; G proportional to 1/sin²θ; 3 senders and 4 listeners make a filled row of 12, first silence at sin θ = 1/6;
   flickers of 100 and 90 MHz, beat unit c/(2(f₁ − f₂)) = 15 m.
   No link: the swung-beam technique's pulse share 2αes uses α = ln 2 per square degree, and the best squint 1/√(2α), so no answer
   comes out exact. */
//@nl
const W_r26nav4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* stand-in-row: M senders spaced at the listening row's full width and N listeners a half wavelength apart fill a row of M × N */
nl('26·nav4.row',{cite:'the stand-in-row technique',mk:()=>({N:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a radar chip has '+nm+' senders whose signals can be told apart and '+p.N+' listeners a half wavelength apart, the senders spaced at the listening row’s full width; give how many elements the filled stand-in row has',
  f:(x,p)=>{ const m=wh(x); return m&&m>=2&&m<=40?Q(m*p.N):null; },
  w:(x,p)=>W_r26nav4(Q(x.p*p.N),[['the senders and listeners are added, not paired',Q(x.p+p.N)],['the senders are put a half wavelength apart, so the sums repeat and only M + N − 1 places are filled',Q(x.p+p.N-1)],['each pair is counted twice, once out and once back',Q(2*x.p*p.N)],['only the listeners are counted',Q(p.N)]]),
  ln:(x,p,r)=>qs(x)+' senders × '+p.N+' listeners = '+r});
/* stand-in-row: a filled row of n elements a half wavelength apart has its first silence where π sin θ = 2π/n */
nl('26·nav4.null',{cite:'the stand-in-row technique',mk:()=>({}),
  say:(p,x,nm)=>'a filled row of '+nm+' elements stands a half wavelength apart, so each step along it turns an echo by π sin θ, and the first silence comes where the turns across the row make one full turn; give sin θ there',
  f:x=>{ const n=wh(x); return n&&n>=4&&n<=60?Q(2,n):null; },
  w:x=>W_r26nav4(Q(2,x.p),[['the elements are taken a whole wavelength apart',Q(1,x.p)],['the turn is counted out and back again, doubling it',Q(4,x.p)],['the row is counted as one step fewer than its elements',x.p>2?Q(2,x.p-1):null]]),
  ln:(x,p,r)=>qs(x)+' · π sin θ = 2π: sin θ = 2/'+qs(x)+' = '+r});
/* shaped-fan: gain going as 1/sin²θ, from 30° to 90°, 45° or 60° */
nl('26·nav4.fan',{cite:'the shaped-fan technique',mk:()=>pick([{a:90,s:Q(1),t:'1'},{a:45,s:Q(1,2),t:'1/2'},{a:60,s:Q(3,4),t:'3/4'}]),
  say:(p,x,nm)=>'a radar fan is shaped so that its gain goes as one over the sine squared of the angle above level, and its gain at 30° is '+nm+'; sin² 30° = 1/4 and sin² '+p.a+'° = '+p.t+': give its gain at '+p.a+'°',
  f:(x,p)=>qpos(x)?qd(qm(x,Q(1,4)),p.s):null,
  w:(x,p)=>W_r26nav4(qd(qm(x,Q(1,4)),p.s),[['the gain is taken to rise with the angle, as the sine squared',qm(qm(x,Q(4)),p.s)],['the fourth power is used, as for the echo',qd(qm(x,Q(1,16)),qm(p.s,p.s))],['the sines are not squared',p.a===90?qm(x,Q(1,2)):null],['the gain is kept the same at every angle',x]]),
  ln:(x,p,r)=>qs(x)+' × (1/4) ÷ '+p.t+' = '+r});
sd('26·nav4.counts','26·nav4','senders, stand-ins and gains',()=>pick([2,3,4,6,8,12,10,20,24,pick([2,3,4]),pick([4,6,8,12])]));
//@st
const SI_r26nav4=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r26nav4=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r26nav4(v);
const V_r26nav4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r26nav4(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* equal-lobe: distance out from the far-end aerial to metres to the side; full scale 0.155 marks 105 m at 3300 m, angle 7/220 */
const S_r26nav4=[[Q(1),'the whole'],[Q(3,5),'three fifths'],[Q(1,2),'half'],[Q(1,4),'a quarter'],[Q(3,4),'three quarters'],[Q(1,5),'a fifth'],[Q(2,5),'two fifths']];
const WL_r26nav4=(x,s)=>V_r26nav4(qm(qm(x,s[0]),Q(7,220)),[[qm(Q(105),s[0]),'the 105 m at the near end is scaled by the share, whatever the distance out'],[qm(qm(x,s[0]),Q(7,110)),'the full-scale angle is taken across both sides together'],[qm(x,Q(7,220)),'the share of the full-scale gap is left out'],[qd(x,qm(s[0],Q(220,7))),'the share divides the angle instead of multiplying it']]);
T('26·nav4.side','26·nav4','metres','metres','the equal-lobe technique',
  (q,c)=>{ const v=qf(q.v); if(v<500||v>30000) return null; const s=pk(S_r26nav4.filter(s=>OK_r26nav4(qm(qm(q.v,s[0]),Q(7,220)))&&WL_r26nav4(q.v,s).length===3)); return s?{s}:null; },
  p=>'that is how far an aircraft on its approach is from the aerial at the runway’s far end; its needle reads '+p.s[1]+' of the full-scale gap of 0.155, which marks 105 m to one side 3300 m out, and near the course the angle off grows in proportion to the gap, whatever the carrier’s strength: find how far to the side of the course the aircraft is, in metres',
  (p,x)=>qm(qm(x,p.s[0]),Q(7,220)),
  (p,x)=>WL_r26nav4(x,p.s));
/* beat-unit: the difference of two flicker paces in megahertz to the beat unit c/(2Δf) in metres */
const WB_r26nav4=x=>V_r26nav4(qd(Q(150),x),[[qd(Q(300),x),'the light’s trip back is forgotten, so c is divided by the difference alone'],[qd(Q(600),x),'the 2 is put on top instead of below'],[qd(Q(75),x),'the out-and-back 2 is counted twice']]);
T('26·nav4.beat','26·nav4','megahertz','metres','the beat-unit technique',
  (q,c)=>{ const v=qf(q.v); if(v<0.5||v>150) return null; return OK_r26nav4(qd(Q(150),q.v))&&WB_r26nav4(q.v).length===3?{}:null; },
  ()=>'that is the difference between the paces of two close flickers of a laser scanner; multiplying one returned arrow by the flip of the other leaves a turn that wraps once every beat unit, c over twice the difference, with c = 300 million metres a second: find the beat unit in metres',
  (p,x)=>qd(Q(150),x),
  (p,x)=>WB_r26nav4(x));
//@src
S('26·nav4.s_flick','26·nav4','megahertz','two close flickers',()=>{ const n=pk([1,2,3,5,10,15,25,30]), w=pk(WHO); return {v:Q(n),story:w+' sets a phase scanner at '+AT()+' to flicker at two close paces that differ by '+n+' megahertz.'}; });
S('26·nav4.s_range','26·nav4','metres','an aircraft on approach',()=>{ const n=pk([1100,2200,3300,4400,5500,6600]), w=pk(WHO); return {v:Q(n),story:w+' follows an aircraft coming in to land at '+AT()+': it is '+n.toLocaleString('en-US')+' m from the aerial at the runway’s far end.'}; });
