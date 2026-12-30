/* 31·stat5 Is There Really a Pattern in the Record? (statistics, rung 31). Techniques: neighbour-difference, departure, short-window,
   swing-index, forecast-correcting, unit-scan. Numbers only from the page: yearly means stepping by 0.6 after a move; normals 12.0 and
   24.0; boxes at 0° and 60°, cos 60° = 0.5, (1 × 0.2 + 0.5 × 1.0)/1.5; Σ(t − t̄)² = n(n² − 1)/12, 82.5 at n = 10; Azores 1025 against
   1021 spread 4, Iceland 995 against 1003 spread 8, index 2.0; width of r about 1/√n, 0.18 at 30; observed ≈ 3.0 + 0.85 × forecast;
   the cosine score near 1 for whole numbers of the unit. Other steps, normals, spreads, counts and fits are made-up cases.
   Temperatures are in degrees (the live web's unit for degrees Celsius). Roots only where they come out exact (n a square).
   All techniques linked. */
//@nl
const W3_r31stat5=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!sm(v)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* departure: two grid boxes, one at the equator (weight cos 0° = 1) and one at 60° (weight cos 60° = 1/2), averaged by area */
nl('31·stat5.boxes',{cite:'the departure technique',mk:()=>({a:pick([Q(1,5),Q(1,2),Q(1),Q(2),Q(3,2),Q(3)])}),
  say:(p,x,nm)=>'a grid box at the equator has an average departure of '+qs(p.a)+' degrees and a box at 60° latitude one of '+nm+' degrees; weighting each box by the cosine of its latitude, cos 0° = 1 and cos 60° = 1/2, give the region’s average departure',
  f:(x,p)=>qpos(x)?qd(qa(p.a,qm(x,Q(1,2))),Q(3,2)):null,
  w:(x,p)=>{ const r=qd(qa(p.a,qm(x,Q(1,2))),Q(3,2)); return W3_r31stat5(r,[['the boxes are averaged plainly, as if each held the same area',qd(qa(p.a,x),Q(2))],['the weighted sum is not divided by the sum of the weights',qa(p.a,qm(x,Q(1,2)))],['the half weight is put on the equator’s box instead',qd(qa(qm(p.a,Q(1,2)),x),Q(3,2))]]); },
  ln:(x,p,r)=>'(1 × '+qs(p.a)+' + 1/2 × '+qs(x)+') ÷ (1 + 1/2) = '+r});
/* short-window: the sum of squared times from their average for n years in a row, n(n² − 1)/12 */
nl('31·stat5.sumsq',{cite:'the short-window technique',mk:()=>({}),
  say:(p,x,nm)=>'a best line is fitted to a window of '+nm+' yearly readings one year apart; give the sum of the squared gaps of the years from their average, the count times one less than its square, over 12',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=21?Q(n*(n*n-1),12):null; },
  w:x=>{ const n=wh(x); return n?W3_r31stat5(Q(n*(n*n-1),12),[['the 1 is left out, so the count is cubed over 12',Q(n*n*n,12)],['the count is squared less one but not multiplied by the count',Q(n*n-1,12)],['the years are counted from 1 instead of from their average, n(n + 1)(2n + 1)/6',Q(n*(n+1)*(2*n+1),6)],['the 12 is left out',Q(n*(n*n-1))]]):[]; },
  ln:(x,p,r)=>qs(x)+' × ('+qs(x)+'² − 1) ÷ 12 = '+r});
/* short-window: the spread of the fitted slope, the year's spread over the sum of squared times */
nl('31·stat5.slopevar',{cite:'the short-window technique',mk:()=>pick([{n:3,s:2},{n:4,s:5},{n:5,s:10},{n:7,s:28}]),
  say:(p,x,nm)=>'each year of a rising series scatters about the rise with spread (squared width) '+nm+', and a best line is fitted to '+p.n+' years in a row, whose squared gaps from their average add to '+p.s+'; give the spread of the fitted slope',
  f:(x,p)=>qpos(x)?qd(x,Q(p.s)):null,
  w:(x,p)=>W3_r31stat5(qd(x,Q(p.s)),[['the spread is divided by the count of years, as for an average',qd(x,Q(p.n))],['the spread is multiplied by the sum of squares',qm(x,Q(p.s))],['the year’s spread is taken as the slope’s',x],['the spread is divided by the count squared',qd(x,Q(p.n*p.n))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.s+' = '+r});
/* swing-index: one station's standard score, its departure over its spread, less the other's (negative) score */
nl('31·stat5.index',{cite:'the swing-index technique',mk:()=>({s:pick([2,4,5,8]),z:pick([Q(1,2),Q(1),Q(3,2),Q(2)])}),
  say:(p,x,nm)=>'one far station’s winter pressure is '+nm+' above its normal, with a spread across winters of '+p.s+', and the other station’s standard score is −'+qs(p.z)+'; give the swing index, the difference of the two standard scores',
  f:(x,p)=>qpos(x)?qa(qd(x,Q(p.s)),p.z):null,
  w:(x,p)=>W3_r31stat5(qa(qd(x,Q(p.s)),p.z),[['the departure is not scaled by the station’s spread',qa(x,p.z)],['the other score is taken off, its minus sign lost',qa(qd(x,Q(p.s)),qn(p.z))],['the other station’s score is left out',qd(x,Q(p.s))],['the departure is multiplied by the spread',qa(qm(x,Q(p.s)),p.z)]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.s+' − (−'+qs(p.z)+') = '+r});
/* swing-index: the bar a correlation over n seasons must pass, two widths of 1/√n */
nl('31·stat5.bar',{cite:'the swing-index technique',mk:()=>({}),
  say:(p,x,nm)=>'the swing index is correlated with a place’s winter weather over '+nm+' seasons; with no link the correlation has a width of one over the root of the count: give the size it must pass, two widths, to stand out',
  f:x=>{ const n=wh(x), r=n?isq(n):null; return r&&r>=2&&r<=24?Q(2,r):null; },
  w:x=>{ const r=isq(wh(x)); return r?W3_r31stat5(Q(2,r),[['one width is taken as the bar',Q(1,r)],['the count is not rooted',Q(2,r*r)],['the root is not turned over',Q(2*r)],['the width is taken as two over the count less one',Q(2,r*r-1)]]):[]; },
  ln:(x,p,r)=>'2 ÷ √'+qs(x)+' = '+r});
/* unit-scan: the cosine score when some lengths are whole numbers of the unit (cos 0 = 1) and the rest fall half-way (cos 180° = −1) */
nl('31·stat5.score',{cite:'the unit-scan technique',mk:()=>({h:pick([1,2,3])}),
  say:(p,x,nm)=>'a trial unit is scored on '+nm+' lengths; '+p.h+' of them '+(p.h===1?'falls':'fall')+' exactly half-way between whole numbers of the unit, a half turn with cosine −1, and the rest are whole numbers of it, cosine 1; give the average cosine, the score',
  f:(x,p)=>{ const n=wh(x); return n&&n>2*p.h&&n<=60?Q(n-2*p.h,n):null; },
  w:(x,p)=>{ const n=wh(x); return n?W3_r31stat5(Q(n-2*p.h,n),[['the half-way lengths are scored 0, not −1',Q(n-p.h,n)],['the half-way lengths are left out of the average altogether',Q(1)],['the half-way lengths are counted, not scored',Q(p.h,n)],['the sum is not divided by the count',Q(n-2*p.h)]]):[]; },
  ln:(x,p,r)=>'('+qs(x)+' − '+p.h+' − '+p.h+') ÷ '+qs(x)+' = '+r});
sd('31·stat5.counts','31·stat5','years, seasons, lengths and departures',()=>pick([pick([5,8,10,12,15,20]),pick([16,25,36,49,64,100,144]),pick([Q(1,5),Q(1,2),Q(1),Q(2),Q(4),Q(8)])]));
//@st
const OK_r31stat5=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; const f=v.p/v.q; if(!isFinite(f)||f<1||f>999.9) return false; return Math.abs(f*10-Math.round(f*10))<1e-6; };
const EQ_r31stat5=(a,b)=>a.p*b.q===b.p*a.q;
const V3_r31stat5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r31stat5(v)||EQ_r31stat5(v,r)||o.some(z=>EQ_r31stat5(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SUB_r31stat5=(a,b)=>qa(a,qn(b));
/* forecast-correcting: tomorrow's forecast in degrees to the corrected forecast, observed ≈ a + b × forecast */
const FC_r31stat5=[{a:Q(3),b:Q(17,20)},{a:Q(2),b:Q(9,10)},{a:Q(4),b:Q(4,5)},{a:Q(5),b:Q(3,4)}];
const W_r31stat5_c=(p,x)=>V3_r31stat5(qa(p.a,qm(p.b,x)),[[qm(p.b,x),'the fitted line’s starting number is left off'],[qa(x,p.a),'the slope is taken as one, so only the steady bias is added'],[qm(p.b,qa(x,p.a)),'the starting number is added before multiplying by the slope'],[qd(SUB_r31stat5(x,p.a),p.b),'the line is run backwards, as if forecast were fitted on observed']]);
T('31·stat5.correct','31·stat5','degrees','degrees','the forecast-correcting technique',
  (q,c)=>{ if(qf(q.v)<2||qf(q.v)>40) return null; const o=pk(FC_r31stat5.filter(o=>{ const r=qa(o.a,qm(o.b,q.v)); return nice(r)&&OK_r31stat5(r)&&W_r31stat5_c(o,q.v).length===3; })); return o?Object.assign({},o):null; },
  p=>'that is a weather model’s noon forecast for a valley town; the best line of observed on forecast, fitted to three years of past forecasts, is observed ≈ '+qs(p.a)+' + '+qs(p.b)+' × forecast: find the corrected forecast in degrees',
  (p,x)=>qa(p.a,qm(p.b,x)),W_r31stat5_c);
/* neighbour-difference: a yearly mean from before a station's move, shifted down by the step found against the neighbours */
const W_r31stat5_s=(p,x)=>V3_r31stat5(SUB_r31stat5(x,p.d),[[qa(x,p.d),'the earlier readings are shifted the wrong way, up by the step'],[SUB_r31stat5(x,qm(p.d,Q(2))),'the step is taken off twice, once for each side of the split'],[SUB_r31stat5(x,qd(p.d,Q(2))),'only half the step is taken off, as if it were shared with the neighbours']]);
T('31·stat5.shift','31·stat5','degrees','degrees','the neighbour-difference technique',
  (q,c)=>{ if(qf(q.v)<3||qf(q.v)>40) return null; const d=pk([Q(3,5),Q(4,5),Q(1),Q(6,5),Q(3,2),Q(2)].filter(d=>{ const r=SUB_r31stat5(q.v,d); return nice(r)&&OK_r31stat5(r)&&W_r31stat5_s({d},q.v).length===3; })); return d?{d}:null; },
  p=>'that is a station’s yearly mean from before it was moved; set against the average of five neighbours, its record steps down by '+qs(p.d)+(EQ_r31stat5(p.d,Q(1))?' degree':' degrees')+' at the move, and the readings before the step are shifted to the new site’s level: find the shifted yearly mean in degrees',
  (p,x)=>SUB_r31stat5(x,p.d),W_r31stat5_s,{par:1});
/* departure: a July reading less its thirty-year normal for July */
const W_r31stat5_d=(p,x)=>V3_r31stat5(SUB_r31stat5(x,p.n),[[qa(x,p.n),'the normal is added, not taken off'],[SUB_r31stat5(x,p.o),'the other station’s normal is used'],[qd(x,p.n),'the reading is divided by its normal'],[x,'the normal is not taken off, the reading given as it stands']]);
T('31·stat5.depart','31·stat5','degrees','degrees','the departure technique',
  (q,c)=>{ const m=pk([{n:Q(12),o:Q(24),s:'mountain'},{n:Q(24),o:Q(12),s:'valley'},{n:Q(18),o:Q(24),s:'hillside'}].filter(m=>{ const r=SUB_r31stat5(q.v,m.n); return nice(r)&&OK_r31stat5(r)&&qf(r)<=10&&W_r31stat5_d(m,q.v).length===3; })); return m?Object.assign({},m):null; },
  p=>'that is a '+p.s+' station’s July mean; its normal for July, the average of thirty Julys, is '+qs(p.n)+' degrees, while a neighbouring station’s is '+qs(p.o)+': find the July departure of the '+p.s+' station in degrees',
  (p,x)=>SUB_r31stat5(x,p.n),W_r31stat5_d,{par:1});
//@src
S('31·stat5.s_mean','31·stat5','degrees','a station’s yearly mean',()=>{ const n=pk([13,14,15,16,25,26,27]), w=pk(WHO); return {v:Q(n),story:w+' reads a weather station’s record at '+AT()+': its July mean this year was '+n+' degrees.'}; });
S('31·stat5.s_fc','31·stat5','degrees','a model’s forecast',()=>{ const n=pk([10,20,30,12,16,24]), w=pk(WHO); return {v:Q(n),story:w+' looks up tomorrow’s noon forecast for a valley town at '+AT()+': the weather model gives '+n+' degrees.'}; });
