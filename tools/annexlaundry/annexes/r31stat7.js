/* 31·stat7 How Sure Is the Fitted Line? (statistics, rung 31). Techniques: slope-width, best-straight-rule, height-band, whole-line,
   unequal-spread, remembering-miss, joined-fit, side-condition. Numbers from the page: loads 0 to 4 newtons, S_xx = 10, the line
   10.0 + 1.9x centimetres, squared misses 0.30 over 5 − 2 gives s² = 0.10, width 0.10 and T = 1.9 ÷ 0.10 = 19; the end-readings slope
   with spread 2σ²/16 against σ²/10; the band σ²(1/n + (x₀ − x̄)²/S_xx), plus σ² for a new reading; 40 days times a share of 0.25
   gives 10; rows y_t − φy_{t−1}; three angles adding to 180.6° each shifted by −0.2°. Other designs, shares and φ are cases.
   No station on the cord’s newtons: its fitted length is read off the line, not a step of a technique, so the height-band
   technique rides as the band link. No link: the whole-line technique’s 5.99 is 2 ln 20 and its band has roots; the joined-fit technique works on whole blocks of rows. */
//@nl
const W_r31stat7=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r31stat7=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* slope-width: loads 0, 1, …, n − 1 have S_xx = n(n² − 1)/12 */
nl('31·stat7.sxx',{cite:'the slope-width technique',mk:()=>({}),
  say:(p,x,nm)=>'loads of 0, 1, 2 and so on newtons are hung, one newton apart, '+nm+' of them in all; give S_xx, the sum of the squared distances of the loads from their average',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=22?G_r31stat7(Q(n*(n*n-1),12)):null; },
  w:x=>{ const n=wh(x); return n?W_r31stat7(Q(n*(n*n-1),12),[['the loads themselves are squared, not their distances from the average',Q((n-1)*n*(2*n-1),6)],['the distances are added without squaring, all taken as positive',Q(n%2?(n*n-1)/4:n*n/4)],['the sum is divided by the count, giving the loads’ spread',Q(n*n-1,12)]]):[]; },
  ln:(x,p,r)=>'S_xx = n(n² − 1)/12 = '+qs(x)+'('+qs(x)+'² − 1)/12 = '+r});
/* slope-width: s² is the squared misses over the readings less the columns */
nl('31·stat7.s2',{cite:'the slope-width technique',mk:()=>({n:pick([5,6,7,8,10,12,14])}),
  say:(p,x,nm)=>'a straight line, two columns, is fitted to '+p.n+' readings and its squared misses add to '+nm+'; give s², the estimate of the noise’s spread',
  f:(x,p)=>x.p>0?G_r31stat7(qd(x,Q(p.n-2))):null,
  w:(x,p)=>W_r31stat7(qd(x,Q(p.n-2)),[['the total is divided by the readings, with no directions spent',qd(x,Q(p.n))],['only one column is taken off',qd(x,Q(p.n-1))],['the total is left undivided',x]]),
  ln:(x,p,r)=>'s² = '+qs(x)+' ÷ ('+p.n+' − 2) = '+r});
/* slope-width: the slope's spread is σ²/S_xx */
nl('31·stat7.var',{cite:'the slope-width technique',mk:()=>({S:pick([2,5,10,28])}),
  say:(p,x,nm)=>'the noise of a straight fit has spread '+nm+' and its inputs have S_xx = '+p.S+'; give the spread of the fitted slope',
  f:(x,p)=>x.p>0?G_r31stat7(qd(x,Q(p.S))):null,
  w:(x,p)=>W_r31stat7(qd(x,Q(p.S)),[['the spread is multiplied by S_xx',qm(x,Q(p.S))],['S_xx is squared below',qd(x,Q(p.S*p.S))],['S_xx is left out',x]]),
  ln:(x,p,r)=>'σ²/S_xx = '+qs(x)+' ÷ '+p.S+' = '+r});
/* slope-width: T is the slope over its width */
nl('31·stat7.t',{cite:'the slope-width technique',mk:()=>pick([{w:Q(1,10),ws:'0.1'},{w:Q(1,5),ws:'0.2'},{w:Q(1,2),ws:'0.5'},{w:Q(1,4),ws:'0.25'}]),
  say:(p,x,nm)=>'a fitted slope is '+nm+' and its width is '+p.ws+'; give T, the slope over its width, to test whether the slope is 0',
  f:(x,p)=>x.p>0?G_r31stat7(qd(x,p.w)):null,
  w:(x,p)=>W_r31stat7(qd(x,p.w),[['the slope is multiplied by the width',qm(x,p.w)],['the width is squared, so the spread is used',qd(x,qm(p.w,p.w))],['the width is divided by the slope',qd(p.w,x)]]),
  ln:(x,p,r)=>'T = '+qs(x)+' ÷ '+p.ws+' = '+r});
/* best-straight-rule: the end-readings slope against least squares, for loads 0 to n − 1 */
nl('31·stat7.ends',{cite:'the best-straight-rule technique',mk:()=>({}),
  say:(p,x,nm)=>'loads 0, 1, 2 and so on are hung one newton apart, '+nm+' of them; the slope from the two end readings has spread 2σ²/(n − 1)² and least squares σ²/S_xx; give how many times the least-squares spread the end rule’s is',
  f:x=>{ const n=wh(x); return n&&n>=4&&n<=30?G_r31stat7(Q(n*(n+1),6*(n-1))):null; },
  w:x=>{ const n=wh(x); return n?W_r31stat7(Q(n*(n+1),6*(n-1)),[['the 2 in the end rule’s spread is left out',Q(n*(n+1),12*(n-1))],['the ratio is turned over',Q(6*(n-1),n*(n+1))],['the end rule is taken to be just as good',Q(1)]]):[]; },
  ln:(x,p,r)=>{ const n=wh(x); return '2/(n − 1)² ÷ 1/S_xx = 2 · '+(n*(n*n-1)/12)+' ÷ '+((n-1)*(n-1))+' = '+r; }});
/* height-band: the fitted height's spread, in units of σ², at a load x₀ */
nl('31·stat7.band',{cite:'the height-band technique',mk:()=>Object.assign(pick([{n:5,m:2,S:10,top:4},{n:3,m:1,S:2,top:2}]),{nw:pick([0,1])}),
  say:(p,x,nm)=>'a line is fitted to readings at loads 0 to '+p.top+' newtons, one at each whole newton, so S_xx = '+p.S+'; give the spread, in units of σ², of '+(p.nw?'a new reading about the fitted line':'the fitted height')+' at a load of '+nm+' newtons',
  f:(x,p)=>{ if(!(x.p>0)||x.q>2||x.p>24*x.q) return null; const d=qa(x,Q(-p.m)); return G_r31stat7(qa(qa(Q(1,p.n),qd(qm(d,d),Q(p.S))),Q(p.nw))); },
  w:(x,p)=>{ const d=qa(x,Q(-p.m)), b=qa(Q(1,p.n),qd(qm(d,d),Q(p.S))); return W_r31stat7(qa(b,Q(p.nw)),[['the spread of the average, 1/n, is left out',qa(qd(qm(d,d),Q(p.S)),Q(p.nw))],['the distance from the middle is measured from load 0',qa(qa(Q(1,p.n),qd(qm(x,x),Q(p.S))),Q(p.nw))],p.nw?['the reading’s own noise is left out',b]:['the noise of a new reading is added',qa(b,Q(1))],['the distance is not squared',qa(qa(Q(1,p.n),qd(d.p>0?d:qn(d),Q(p.S))),Q(p.nw))]]); },
  ln:(x,p,r)=>(p.nw?'1 + ':'')+'1/'+p.n+' + ('+qs(x)+' − '+p.m+')²/'+p.S+' = '+r});
/* unequal-spread: n times the share the fit of the squared misses explains */
nl('31·stat7.nr2',{cite:'the unequal-spread technique',mk:()=>({r:pick([Q(1,4),Q(1,5),Q(1,10),Q(1,8),Q(3,10)])}),
  say:(p,x,nm)=>'the squared misses of a fit over '+nm+' days are fitted on its columns, and that fit explains a share '+qs(p.r)+' of their spread; give the number judged against χ² to test whether the spreads differ',
  f:(x,p)=>{ const n=wh(x); return n&&n>=8&&n<=400?G_r31stat7(qm(Q(n),p.r)):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r31stat7(qm(Q(n),p.r),[['the share is used alone',p.r],['two columns are taken off the days first',qm(Q(n-2),p.r)],['the days are divided by the share',qd(Q(n),p.r)]]):[]; },
  ln:(x,p,r)=>'n · R² = '+qs(x)+' · '+qs(p.r)+' = '+r});
/* remembering-miss: each row less φ times the row before */
nl('31·stat7.phi',{cite:'the remembering-miss technique',mk:()=>({f:pick([Q(1,2),Q(1,4),Q(3,4)]),y:pick([2,4,6,8,12])}),
  say:(p,x,nm)=>'a week’s reading is '+nm+' and the week before’s was '+p.y+', and each miss carries a share φ = '+qs(p.f)+' of the one before; give the new row’s reading that plain least squares is fed',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qa(x,qn(qm(p.f,Q(p.y)))); return r.p>0?G_r31stat7(r):null; },
  w:(x,p)=>W_r31stat7(qa(x,qn(qm(p.f,Q(p.y)))),[['the whole of the week before is taken off',qa(x,Q(-p.y))],['the share is added, not taken off',qa(x,qm(p.f,Q(p.y)))],['the week’s own reading is scaled by 1 − φ',qm(x,qa(Q(1),qn(p.f)))]]),
  ln:(x,p,r)=>qs(x)+' − '+qs(p.f)+' · '+p.y+' = '+r});
sd('31·stat7.counts','31·stat7','loads, days and readings',()=>pick([pick([4,5,6,7,8]),pick([20,30,40,50]),pick([Q(3,10),Q(1,2),Q(19,10),Q(3)]),pick([1,2,3,4])]));
//@st
const NI_r31stat7=v=>!!(v&&v.p>0&&v.q>=1&&nice(v)&&qf(v)<=999&&Math.abs(qf(v)*10-Math.round(qf(v)*10))<1e-9);
const V3_r31stat7=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!NI_r31stat7(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* side-condition: three angles that must add to 180° are each shifted by the same share of the gap */
const W_r31stat7_ang=(p,x)=>V3_r31stat7(qa(x,qn(qd(p.e,Q(3)))),[[qa(x,qn(p.e)),'the whole gap is put on this one angle'],[qa(x,qd(p.e,Q(3))),'the shift is made the wrong way'],[qa(x,qn(qd(p.e,Q(2)))),'the gap is shared between two angles, not three']]);
T('31·stat7.angle','31·stat7','degrees of angle','degrees of angle','the side-condition technique',
  (q,c)=>{ if(qf(q.v)<10||qf(q.v)>170||!NI_r31stat7(q.v)) return null; const e=pk([Q(3,5),Q(3,10),Q(9,10),Q(6,5),Q(-3,10),Q(-3,5)].filter(e=>{ const r=qa(q.v,qn(qd(e,Q(3)))); return NI_r31stat7(r)&&W_r31stat7_ang({e},q.v).length===3; })); return e?{e,t:qa(Q(180),e)}:null; },
  p=>'that is one angle of a triangle of survey marks as read; the three readings add to '+(Math.round(qf(p.t)*10)/10)+'°, not 180°, and the fit closest in squared misses that obeys the sum shifts each angle by the same share of the gap: find the fitted angle in degrees',
  (p,x)=>qa(x,qn(qd(p.e,Q(3)))),W_r31stat7_ang,{par:1});
//@src
S('31·stat7.s_angle','31·stat7','degrees of angle','an angle of a survey triangle',()=>{ const n=pk([Q(610,10),Q(595,10),Q(601,10),Q(452,10),Q(748,10),Q(903,10)]), w=pk(WHO); return {v:n,story:w+' reads one angle of a triangle of survey marks at '+AT()+': '+(qf(n).toFixed(1))+'°.'}; });
