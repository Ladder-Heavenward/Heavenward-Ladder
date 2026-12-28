/* 17·inde3 How Fast Does Fixing Faults Make a New Machine Reliable? (industrial engineering, rung 17). Techniques: growth-line,
   rate-now, burn-in, stress-screen, allocation, warranty. Numbers only from the page: the running average m = t^0.5 (10 h at 100,
   20 at 400, 40 at 1600: hours times 4, average times 2); growth slopes about 0.4 to 0.6 when every cause is chased; the hours a stop
   now are the running average over β = 1 − α (40 h to 80 h); sound boards' mean life 200,000 h, burn-in costs them about b over that;
   a flaw shows with chance q in each swing, (1 − q)ⁿ left, n rounded up; machines in a row: rates add, weights 0.5, 0.2, 0.2, 0.1;
   a two-year warranty, mean life 25 years, 150 a claim: λw = 2/25 claims a unit (400 of 5000, 12 a unit). Other slopes, chances,
   weights, lives and costs are cases. Logs only where exact: slopes from factors that are powers of one base, swings by whole powers.
   No link: the weak share after burn-in p e^(−b/θ), the line's allowed rate −ln R / t and the replace-once share 1 − e^(−λw) never come
   out rational; the burn-in link uses the page's own "about b over the mean life" for the sound units. */
//@nl
const W3_r17inde3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const LG_r17inde3=x=>{ const n=wh(x); if(!(n>1)) return null; for(const b of [2,3,5,10]){ let m=n, i=0; while(m%b===0){ m/=b; i++; } if(m===1) return {b,i}; } return null; };
const SUP_r17inde3=n=>String(n).split('').map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]).join('');
/* growth-line: the hours times H and the running average times x give the slope ln x / ln H */
const GL_r17inde3=(x,p)=>{ const L=LG_r17inde3(x); if(!L) return null; const j=L.i+p.d, H=Math.pow(L.b,j); return H<=1000?{b:L.b,i:L.i,j,H}:null; };
nl('17·inde3.slope',{cite:'the growth-line technique',mk:()=>({d:pick([1,1,2,3])}),
  say:(p,x,nm)=>{ const g=GL_r17inde3(x,p); return 'in a trial where design faults are fixed as they are found, the running hours are multiplied by '+(g?g.H:'a power of the same base')+' while the running average of hours a stop is multiplied by '+nm+'; on log paper the growth slope is the rise in the log of the average over the rise in the log of the hours: give the growth slope'; },
  f:(x,p)=>{ const g=GL_r17inde3(x,p); return g?Q(g.i,g.j):null; },
  w:(x,p)=>{ const g=GL_r17inde3(x,p); if(!g) return []; return W3_r17inde3(Q(g.i,g.j),[['the two factors are divided, not their logs',qd(x,Q(g.H))],['the slope is turned over, the hours’ log over the average’s',Q(g.j,g.i)],['one less the growth slope, the stop count’s power, is given',Q(g.j-g.i,g.j)],['the logs are taken away, not divided',Q(g.j-g.i)],['the average’s factor is read as the slope itself',x]]); },
  ln:(x,p,r)=>{ const g=GL_r17inde3(x,p); return 'ln '+qs(x)+' ÷ ln '+g.H+' = '+g.i+' ln '+g.b+' ÷ '+g.j+' ln '+g.b+' = '+r; }});
/* stress-screen: n swings leave a share (1 − q)ⁿ of the flaws */
const SL_r17inde3=(x,p)=>{ if(!qpos(x)||!(x.q===1)) return null; let v=x; for(let i=0;i<p.n;i++) v=qm(v,p.s); return v; };
nl('17·inde3.left',{cite:'the stress-screen technique',mk:()=>pick([{s:Q(1,2),n:pick([1,2,3,4])},{s:Q(1,3),n:pick([1,2,3])},{s:Q(1,4),n:pick([1,2,3])},{s:Q(7,10),n:pick([1,2])},{s:Q(2,3),n:pick([1,2])}]),
  say:(p,x,nm)=>'a batch going into a stress screen holds '+nm+' flawed units; in each swing of warmth a flaw shows with chance '+qs(qsub(Q(1),p.s))+', and the swings do not remember each other, so the chances multiply: give how many flaws are expected to be left after '+p.n+' swing'+(p.n===1?'':'s'),
  f:(x,p)=>SL_r17inde3(x,p),
  w:(x,p)=>{ const r=SL_r17inde3(x,p); if(!r) return []; const q=qsub(Q(1),p.s); let a=x; for(let i=0;i<p.n;i++) a=qm(a,q); const lin=qsub(Q(1),qm(q,Q(p.n)));
    return W3_r17inde3(r,[['the chance of showing is kept as the share left',a],['the chances are added over the swings, not multiplied',qpos(lin)?qm(x,lin):null],['one swing only is counted',qm(x,p.s)],['one swing too many is counted',qm(r,p.s)]]); },
  ln:(x,p,r)=>qs(x)+' × ('+qs(p.s)+')'+SUP_r17inde3(p.n)+' = '+r});
/* stress-screen: the swings that bring the flaws to one in x, rounded up, with the order turned */
const SW_r17inde3=(x,k)=>{ const n=wh(x); if(!(n>=2)||n>999) return null; let s=0, v=1; while(v<n){ v*=k; s++; } return s; };
nl('17·inde3.swings',{cite:'the stress-screen technique',mk:()=>({k:pick([2,2,3,4,10])}),
  say:(p,x,nm)=>'a stress screen leaves 1/'+p.k+' of the flaws after each swing; give the fewest swings that leave at most one flaw in '+nm,
  f:(x,p)=>{ const s=SW_r17inde3(x,p.k); return s?Q(s):null; },
  w:(x,p)=>{ const s=SW_r17inde3(x,p.k); if(!s) return []; const n=wh(x); let fl=0, v=p.k; while(v<=n){ v*=p.k; fl++; }
    return W3_r17inde3(Q(s),[['the inequality is not turned, so the swings stop short of the target',fl],['one swing too few is counted, the first taken as free',s-1],['one swing too many is counted',s+1],['the flaws are taken to fall by the same number each swing, not the same factor',Math.ceil(n*(p.k-1)/p.k)]]); },
  ln:(x,p,r)=>{ const s=SW_r17inde3(x,p.k); return '(1/'+p.k+')ⁿ ≤ 1/'+qs(x)+' ⇔ n ≥ ln '+qs(x)+' ÷ ln '+p.k+': '+p.k+SUP_r17inde3(s-1)+' = '+Math.pow(p.k,s-1)+' falls short, '+p.k+SUP_r17inde3(s)+' = '+Math.pow(p.k,s)+', so n = '+r; }});
/* burn-in: sound units with a long mean life lose about the burn-in over their mean life */
nl('17·inde3.lost',{cite:'the burn-in technique',mk:()=>pick([{t:200000,w:'two hundred thousand'},{t:100000,w:'a hundred thousand'},{t:50000,w:'fifty thousand'}]),
  say:(p,x,nm)=>'sound units failing at a steady rate with a mean life of '+p.w+' hours are run '+nm+' hours of burn-in, and lose only about the burn-in over their mean life: give about how many in every 10,000 are lost',
  f:(x,p)=>{ const n=wh(x); return n&&n>0&&n<=5000?Q(n*10000,p.t):null; },
  w:(x,p)=>{ const r=Q(wh(x)*10000,p.t); return W3_r17inde3(r,[['the burn-in hours are taken as the units lost',x],['the share is counted in a thousand, not ten thousand',qd(r,Q(10))],['the share is counted in a hundred thousand',qm(r,Q(10))],['the weak kind’s mean life of 50 hours is used',Q(wh(x)*200)]]); },
  ln:(x,p,r)=>'about b over the mean life, in 10,000: '+qs(x)+' ÷ ('+p.w+' ÷ 10,000) = '+qs(x)+' ÷ '+(p.t/10000)+' = '+r});
/* warranty: a repair-every-time promise brings λw = w/θ claims a unit */
nl('17·inde3.claims',{cite:'the warranty technique',mk:()=>pick([{w:2,t:25},{w:3,t:25},{w:1,t:10},{w:2,t:20},{w:1,t:5},{w:2,t:15}]),
  say:(p,x,nm)=>'a firm sells '+nm+' units that fail at a steady rate with a mean life of '+p.t+' years, and promises to repair every failure inside a '+p.w+'-year warranty: give the claims to expect',
  f:(x,p)=>{ const n=wh(x); return n&&n>0?Q(n*p.w,p.t):null; },
  w:(x,p)=>W3_r17inde3(qm(x,Q(p.w,p.t)),[['every unit is taken to claim once',x],['the mean life is put over the warranty',qm(x,Q(p.t,p.w))],['the mean life is left out, one claim a unit a year',qm(x,Q(p.w))],['the warranty is taken as one year',qd(x,Q(p.t))]]),
  ln:(x,p,r)=>qs(x)+' × '+p.w+'/'+p.t+' = '+r});
sd('17·inde3.counts','17·inde3','factors, flaws, hours and units sold',()=>pick([pick([2,4,8,3,9,10,16,100]),pick([16,27,64,81,100,128,200]),pick([20,40,100,200,250,500,1000,5000])]));
//@st
const B_r17inde3=BigInt, PR_r17inde3=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]], BS_r17inde3={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can show: from rung 8 an SI unit is written 1.0 to 999.9 with a front part, any other unit keeps nice() */
const OK_r17inde3=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r17inde3){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r17inde3[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000; const [lo,hi]=BS_r17inde3[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r17inde3(Math.round(v.p)), d=B_r17inde3(v.q); if(k>=0) n*=B_r17inde3(10)**B_r17inde3(k); else d*=B_r17inde3(10)**B_r17inde3(-k); if(n%d!==B_r17inde3(0)) continue; const t=n/d; if(t>=B_r17inde3(10)&&t<B_r17inde3(10000)) return true; } return false; };
const V_r17inde3=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17inde3(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const PK_r17inde3=(cs,F,W,u,q)=>{ if(!q||!q.v||!(q.v.p>0)) return null; const ok=cs.filter(p=>{ try{ return OK_r17inde3(F(p,q.v),u)&&W(p,q.v).length>=3; }catch(e){ return false; } }); return ok.length?pk(ok):null; };
const sub_r17inde3=(a,b)=>qa(a,qn(b));
/* rate-now: the running average to the hours a stop now, over β = 1 − α */
const F_r17inde3_now=(p,x)=>qd(x,sub_r17inde3(Q(1),p.a)),
  W_r17inde3_now=(p,x)=>V_r17inde3(F_r17inde3_now(p,x),[[qd(x,p.a),'the running average is divided by the growth slope itself'],[qm(x,sub_r17inde3(Q(1),p.a)),'the average is multiplied by one less the slope, not divided'],[x,'the running average is taken as the hours a stop now'],[qm(x,Q(2)),'the hours now are taken as always twice the average, whatever the slope']],'hours');
T('17·inde3.now','17·inde3','hours','hours','the rate-now technique',
  q=>PK_r17inde3([{a:Q(1,2)},{a:Q(2,5)},{a:Q(3,5)},{a:Q(1,3)},{a:Q(1,4)}],F_r17inde3_now,W_r17inde3_now,'hours',q),
  p=>'that is the running average of hours a stop so far in a trial where design faults are traced and fixed as they come, with growth slope '+qs(p.a)+'; the stop count goes as the hours to the power β, one less the growth slope, and the hours a stop now are the running average over β: find the hours a stop now',
  F_r17inde3_now,W_r17inde3_now);
/* growth-line: the running average when the trial runs on to k times its hours, times k to the growth slope */
const F_r17inde3_grow=(p,x)=>qm(x,Q(p.g)),
  W_r17inde3_grow=(p,x)=>V_r17inde3(F_r17inde3_grow(p,x),[[qm(x,Q(p.k)),'the average is taken to grow in step with the hours'],[qm(x,qm(Q(p.k),p.a)),'the hours’ factor is multiplied by the slope instead of raised to it'],[x,'the average is taken as fixed once the trial is running'],[qd(x,Q(p.g)),'the average is taken to fall as the hours grow']],'hours');
T('17·inde3.grow','17·inde3','hours','hours','the growth-line technique',
  q=>PK_r17inde3([{a:Q(1,2),k:4,g:2},{a:Q(1,2),k:9,g:3},{a:Q(1,2),k:16,g:4},{a:Q(1,3),k:8,g:2},{a:Q(1,3),k:27,g:3},{a:Q(2,5),k:32,g:4}],F_r17inde3_grow,W_r17inde3_grow,'hours',q),
  p=>'that is the running average of hours a stop so far in a fixing trial whose growth slope is '+qs(p.a)+'; the average grows as the running hours to the power of the slope, a straight line on log paper, and the trial runs on to '+p.k+' times its hours: find the running average then, in hours',
  F_r17inde3_grow,W_r17inde3_grow);
/* allocation: a line's hours a stop to one machine's, its weight a share of the line's rate */
const F_r17inde3_allot=(p,x)=>qd(x,p.w),
  W_r17inde3_allot=(p,x)=>V_r17inde3(F_r17inde3_allot(p,x),[[qm(x,p.w),'the weight is applied to the hours, not to the rate'],[x,'each machine is given the line’s whole allowance'],[qm(x,Q(4)),'the weights are ignored and four machines share the rate equally'],[qd(x,sub_r17inde3(Q(1),p.w)),'the weight is taken off the rate, not given to the machine']],'hours');
T('17·inde3.allot','17·inde3','hours','hours','the allocation technique',
  q=>PK_r17inde3([{w:Q(1,2)},{w:Q(1,5)},{w:Q(1,10)},{w:Q(2,5)},{w:Q(3,10)},{w:Q(1,4)}],F_r17inde3_allot,W_r17inde3_allot,'hours',q),
  p=>'that is the hours a stop allowed for a whole line of machines in a row, each needed; with steady rates the machines’ rates add, and one machine’s weight, its share of the line’s present rate, is '+qs(p.w)+', so it is allowed that share of the line’s allowed rate: find the hours a stop allowed for that machine',
  F_r17inde3_allot,W_r17inde3_allot);
/* warranty: the cost of one claim to the money held aside a unit sold, λw claims a unit */
const F_r17inde3_hold=(p,x)=>qm(x,Q(p.w,p.t)),
  W_r17inde3_hold=(p,x)=>V_r17inde3(F_r17inde3_hold(p,x),[[qm(x,Q(p.t,p.w)),'the mean life is put over the warranty'],[x,'each unit is taken to bring one claim'],[qm(x,Q(p.w)),'the mean life is left out, one claim a unit a year'],[qd(x,Q(p.t)),'the warranty is taken as one year']],'dollars');
T('17·inde3.hold','17·inde3','dollars','dollars','the warranty technique',
  q=>PK_r17inde3([{w:2,t:25},{w:3,t:25},{w:1,t:10},{w:2,t:20},{w:1,t:5},{w:2,t:15}],F_r17inde3_hold,W_r17inde3_hold,'dollars',q),
  p=>'that is what one warranty claim costs to collect, repair and return; the units fail at a steady rate with a mean life of '+p.t+' years, and a promise to repair every failure inside a '+p.w+'-year warranty brings the warranty over the mean life in claims a unit: find what to hold aside for each unit sold, in dollars',
  F_r17inde3_hold,W_r17inde3_hold);
//@src
S('17·inde3.s_trial','17·inde3','hours','a fixing trial’s running average',()=>{ const n=pk([10,20,30,40,50,60,80]), w=pk(WHO); return {v:Q(n),story:w+' logs the trial of a new machine at '+AT()+': so far it has run '+n+' hours a stop on average.'}; });
S('17·inde3.s_claim','17·inde3','dollars','the cost of one warranty claim',()=>{ const n=pk([100,150,200,250,300,500]), w=pk(WHO); return {v:Q(n),story:w+' prices a warranty claim at '+AT()+': collecting, repairing and returning one failed unit costs '+n+' dollars.'}; });
