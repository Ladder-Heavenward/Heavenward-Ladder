/* 30·stat24 How Does a Computer Roll Any Die You Like? (statistics, rung 30). Techniques: even-check, backward-total, two-step
   table, angle-radius, covering-curve, changing-rate, draw-weight, mirror and known-average, even-spread, learn-and-level.
   Numbers only from the page: a gap of k between marks below 0.1 has chance 0.9ᵏ × 0.1 (1000 marks: 100, 90, 81); Jean's die
   0.1, 0.1, 0.1, 0.1, 0.2, 0.4, running totals 0.1, 0.2, 0.3, 0.4, 0.6, 1; a covering curve 1.5 times the target keeps a try
   with chance 1/1.5; a rate of 20 an hour climbing 10 each hour, drawn from a steady 40 and kept with chance λ(t)/40, average
   count the area under the rate curve (60 in two hours); counts reversed in twos and threes (1, 2, 3 → 1/2, 1/4, 3/4);
   levels with spreads 1, 1/16, 1/256 and costs 1, 4, 16 take runs in proportion to √(V/C), so 8 times fewer a level.
   Station: changing-rate (people a minute at opening to the people expected while the rate climbs steadily). The climb's
   start and end, and the minutes, are dealt as a case.
   No link: angle-radius and the wait −ln U/λ give logs and roots that are not exact; the two-step table fills columns of one
   given die; draw-weight's e^(8 − 4y) and the mirror's spreads are rounded decimals. */
//@nl
const W_r30stat24=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* even-check: of N gaps between marks below 0.1, about N · 0.9ᵏ · 0.1 have length k */
nl('30·stat24.gap',{cite:'the even-check technique',mk:()=>({k:pick([0,1,2])}),
  say:(p,x,nm)=>'a gap test marks each fraction below 0.1 and counts the other fractions between marks; for even fractions a gap of k has chance 0.9 to the k times 0.1: of '+nm+' gaps, give how many are expected to have length '+p.k,
  f:(x,p)=>{ const n=wh(x); return n&&n>=10?qm(x,Q(Math.pow(9,p.k),Math.pow(10,p.k+1))):null; },
  w:(x,p)=>W_r30stat24(qm(x,Q(Math.pow(9,p.k),Math.pow(10,p.k+1))),[['the 0.1 for the mark that ends the gap is left out',qm(x,Q(Math.pow(9,p.k),Math.pow(10,p.k)))],['the miss and hit chances are swapped',qm(x,Q(9,Math.pow(10,p.k+1)))],['the mark that ends the gap is counted as one more miss',qm(x,Q(Math.pow(9,p.k+1),Math.pow(10,p.k+2)))],['every length is taken as equally likely',qm(x,Q(1,10))]]),
  ln:(x,p,r)=>qs(x)+' × 0.9'+(p.k===0?'⁰':p.k===1?'¹':'²')+' × 0.1 = '+r});
/* backward-total: an even fraction U gives the first face whose running total passes U */
nl('30·stat24.face',{cite:'the backward-total technique',mk:()=>({}),
  say:(p,x,nm)=>'a loaded die shows faces one to six with chances 0.1, 0.1, 0.1, 0.1, 0.2 and 0.4, and an even fraction comes out as '+nm+'; run the running total backwards: give the face drawn, the first whose running total reaches it',
  f:x=>{ if(!qpos(x)||!qlt(x,Q(1))) return null; const T=[Q(1,10),Q(1,5),Q(3,10),Q(2,5),Q(3,5),Q(1)]; for(let i=0;i<6;i++) if(!qlt(T[i],x)) return Q(i+1); return null; },
  w:x=>{ const T=[Q(1,10),Q(1,5),Q(3,10),Q(2,5),Q(3,5),Q(1)]; let f=1; while(qlt(T[f-1],x)) f++; const e=Math.ceil(x.p*6/x.q-1e-9); return W_r30stat24(Q(f),[['the die is read as even, one face a sixth',e],['the last face whose total is below the fraction is taken',f-1],['the next face is taken',f<6?f+1:null],['the running total is read from the sixth face down',7-f]]); },
  ln:(x,p,r)=>'totals 0.1, 0.2, 0.3, 0.4, 0.6, 1: the first at least '+qs(x)+' is face '+r});
/* covering-curve: of N tries under a cover c times the target, about N/c are kept */
nl('30·stat24.kept',{cite:'the covering-curve technique',mk:()=>pick([{c:Q(3,2),t:'1.5'},{c:Q(2),t:'2'},{c:Q(3),t:'3'},{c:Q(5,4),t:'1.25'},{c:Q(4,3),t:'4/3'}]),
  say:(p,x,nm)=>'draws are made under a covering curve '+p.t+' times a target of total 1, a try kept when it falls under the target; of '+nm+' tries, give how many are kept on average',
  f:(x,p)=>qpos(x)?qd(x,p.c):null,
  w:(x,p)=>W_r30stat24(qd(x,p.c),[['the tries are multiplied by the factor',qm(x,p.c)],['the tries thrown away are counted',qsub(x,qd(x,p.c))],['every try is kept',x]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.t+' = '+r});
/* changing-rate: a stream at 20 + 10t an hour, drawn from a steady 40, keeps an arrival at t with chance λ(t)/40 */
nl('30·stat24.thin',{cite:'the changing-rate technique',mk:()=>({}),
  say:(p,x,nm)=>'arrivals come at 20 an hour at opening and 10 more each hour, for two hours, drawn from a steady stream at 40 an hour; an arrival of the steady stream falls '+nm+' hours after opening: give the chance it is kept',
  f:x=>qpos(x)&&!qlt(Q(2),x)?qd(qa(Q(20),qm(x,Q(10))),Q(40)):null,
  w:x=>W_r30stat24(qd(qa(Q(20),qm(x,Q(10))),Q(40)),[['the chance of throwing it away is given',qsub(Q(1),qd(qa(Q(20),qm(x,Q(10))),Q(40)))],['the opening rate is left out',qd(qm(x,Q(10)),Q(40))],['the average count of 60 is used for the steady rate',qd(qa(Q(20),qm(x,Q(10))),Q(60))]]),
  ln:(x,p,r)=>'(20 + 10 × '+qs(x)+') ÷ 40 = '+r});
/* even-spread: the count written in base b, its digits reversed behind the point */
nl('30·stat24.reverse',{cite:'the even-spread technique',mk:()=>({b:pick([2,3])}),
  say:(p,x,nm)=>'points are laid down by a rule that fills every gap: write the count in '+(p.b===2?'twos':'threes')+', reverse its digits behind the point and read it as a fraction; give the fraction for count '+nm,
  f:(x,p)=>{ const n=wh(x); if(!n||n<1||n>26) return null; let m=n, num=0, den=1; while(m>0){ num=num*p.b+m%p.b; den*=p.b; m=Math.floor(m/p.b); } return Q(num,den); },
  w:(x,p)=>{ const n=wh(x); let den=1; while(den<=n) den*=p.b; let m=n, num=0, d2=1; while(m>0){ num=num*p.b+m%p.b; d2*=p.b; m=Math.floor(m/p.b); } return W_r30stat24(Q(num,d2),[['the digits are put behind the point in order, not reversed',Q(n,den)],['the count is turned upside down',Q(1,n)],['the count is set over one more',Q(n,n+1)]]); },
  ln:(x,p,r)=>{ const n=wh(x); return qs(x)+' = '+n.toString(p.b)+' in '+(p.b===2?'twos':'threes')+', reversed behind the point: '+r; }});
/* learn-and-level: spreads 1/16 and costs 4 times a level, runs ∝ √(V/C), so 8 times fewer runs a level */
nl('30·stat24.level',{cite:'the learn-and-level technique',mk:()=>({l:pick([1,2])}),
  say:(p,x,nm)=>'a model runs on a coarse grid and on finer ones, each level’s correction with a sixteenth of the spread at four times the cost of the level before, and runs go in proportion to the square root of spread over cost; '+nm+' runs are made on the coarse grid: give the runs for '+(p.l===1?'the first':'the second')+' correction',
  f:(x,p)=>{ const n=wh(x); return n&&n>=8&&n%Math.pow(8,p.l)===0?qd(x,Q(Math.pow(8,p.l))):null; },
  w:(x,p)=>W_r30stat24(qd(x,Q(Math.pow(8,p.l))),[['the spread alone sets the runs',qd(x,Q(Math.pow(16,p.l)))],['the cost alone sets the runs',qd(x,Q(Math.pow(4,p.l)))],['the root is taken the wrong way up',qm(x,Q(Math.pow(8,p.l)))],['the square root is left out',qd(x,Q(Math.pow(64,p.l)))]]),
  ln:(x,p,r)=>qs(x)+' × √('+(p.l===1?'1/16 ÷ 4':'1/256 ÷ 16')+') = '+qs(x)+' ÷ '+Math.pow(8,p.l)+' = '+r});
sd('30·stat24.counts','30·stat24','gaps, fractions, tries, hours and counts',()=>pick([pick([100,200,500,800,1000,64,128,512]),pick([Q(1,20),Q(1,4),Q(1,3),Q(9,20),Q(1,2),Q(3,4),Q(19,20)]),pick([3,6,30,60,90]),pick([1,2,3,4,5,6,7,8])]));
//@st
const OK_r30stat24=v=>{ if(!v||!(v.p>0)||!nice(v)||!isFinite(v.p/v.q)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const V_r30stat24=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r30stat24(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* changing-rate: people a minute at opening, climbing steadily to k times that over T minutes, to the people expected: T x (1 + k)/2 */
T('30·stat24.count','30·stat24','people a minute','people','the changing-rate technique',
  q=>{ if(!(qf(q.v)>0&&qf(q.v)<=60)) return null; const c=pk([[30,2],[60,2],[60,3],[90,2],[120,2],[30,3],[120,3/2],[20,2]].filter(([t,k])=>{ const v=qm(q.v,Q(t*(1+k)*2,4)); return OK_r30stat24(v)&&qf(v)>=1&&qf(v)<=999; })); return c?{t:c[0],k:c[1]}:null; },
  p=>'that is the rate at which customers come into a shop at opening, one by one at random; the rate climbs steadily to '+(p.k===2?'twice':p.k===3?'three times':'one and a half times')+' that over the next '+p.t+' minutes, and the average count in a stretch is the area under the rate curve: find the people expected in those minutes',
  (p,x)=>qm(x,Q(p.t*(1+p.k)*2,4)),
  (p,x)=>V_r30stat24(qm(x,Q(p.t*(1+p.k)*2,4)),[[qm(x,Q(p.t)),'the rate is taken as steady at its opening value'],[qm(x,Q(p.t*p.k*2,2)),'the top rate is used all through'],[qm(x,Q(p.t*(1+p.k)*2,2)),'the two ends of the rate are added but not halved']]));
//@src
S('30·stat24.s_open','30·stat24','people a minute','customers at opening',()=>{ const n=pk([1,2,3,4,5,6]), w=pk(WHO); return {v:Q(n),story:w+' counts customers coming into a bakery at opening at '+AT()+': '+n+' a minute, one by one at random.'}; });
