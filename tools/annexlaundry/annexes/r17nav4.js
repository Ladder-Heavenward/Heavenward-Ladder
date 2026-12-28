/* 17·nav4 How Do You Add Up Decibels? (navigation, rung 17). Techniques: path-loss, echo-sum, crossing, strength-ranging, pattern,
   points. Numbers only from the page: spreading 20 log₁₀ r, absorption about 0.05 dB a metre (other rates are cases); source level 210,
   target −38, noise 70 less a beam gain of 20, threshold 10, spare halved (TL ≤ 56); an echo falls as 1/R⁴ and a beacon as 1/R², so they
   differ by 20 log₁₀ R and cross at R₁ × 10^(∓D/20); loss power n, 2 in open air, 3 or more indoors, distance 10^(drop/(10n));
   patterns scored by the sum of squared differences in dB; points 1 at 93 dB, doubling each 3 dB, the power rounded down (87 dB 1/4 up
   to 101 dB 4; the rule is run on from 84 to 110 dB); separate equal events add 3 dB a doubling. Logs only where exact: ranges and distances that are powers of ten.
   All techniques linked; no new units. */
//@nl
const W3_r17nav4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* a link answers only when three distinct slips survive */
const NL_r17nav4=(id,o)=>nl(id,Object.assign({},o,{f:(x,p)=>{ if(!x||!(x.p>0)||!(x.q>=1)) return null; let r=null, w=[]; try{ r=o.f(x,p); }catch(e){ return null; } if(r==null) return null; const R=typeof r==='number'?Q(r):r; if(!R||!(R.p>0)||R.p>999||R.q>12) return null; try{ w=o.w(x,p)||[]; }catch(e){ return null; } return w.length>=3?R:null; }}));
/* points: a certified level to its points, 2 to the power (L − 93)/3 rounded down */
NL_r17nav4('17·nav4.points',{cite:'the points technique',mk:()=>({}),
  say:(p,x,nm)=>'an aircraft type is certified at '+nm+' dB, and its points are 1 at 93 dB and double for each 3 dB more, the power rounded down; give its points',
  f:x=>{ const n=wh(x); if(n===null||n<84||n>110) return null; const e=Math.floor((n-93)/3); return e>=0?Q(Math.pow(2,e)):Q(1,Math.pow(2,-e)); },
  w:x=>{ const n=wh(x), e=Math.floor((n-93)/3), P=k=>k>=0?Q(Math.pow(2,k)):Q(1,Math.pow(2,-k)); return W3_r17nav4(P(e),[['the points are taken to double every 6 dB',P(Math.floor((n-93)/6))],['the points are halved, not doubled, for each 3 dB more',P(-e)],['the steps are counted from 90 dB',P(Math.floor((n-90)/3))],['the power is rounded up, not down',P(Math.ceil((n-93)/3))],['one point is added for each 3 dB, not doubled',e+1>0?Q(e+1):null],['one doubling too many is counted',P(e+1)],['one doubling too few is counted',P(e-1)]]); },
  ln:(x,p,r)=>'points = 2 to the power ('+qs(x)+' − 93) ÷ 3, rounded down, = 2 to the power '+String(Math.floor((wh(x)-93)/3)).replace('-','−')+' = '+r});
/* points: n equal separate events add by their powers, 3 dB for each doubling of their number */
NL_r17nav4('17·nav4.together',{cite:'the points technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>Math.pow(2,p.k)+' separate events are each '+nm+' dB, and their powers add, not their decibels; give the level of all of them together, in dB, taking 3 dB for each doubling of power',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=40&&n<=120?Q(n+3*p.k):null; },
  w:(x,p)=>{ const n=wh(x), m=Math.pow(2,p.k); return W3_r17nav4(Q(n+3*p.k),[['the decibels are added',m*n],['the level is taken to stay the same',n],['3 dB is added for each event, not each doubling',n+3*m],['6 dB is added for each doubling',n+6*p.k]]); },
  ln:(x,p,r)=>Math.pow(2,p.k)+' equal powers: '+qs(x)+' + 3 × '+p.k+' = '+r});
/* pattern: a reading against a surveyed spot, scored by the sum of squared differences in decibels */
NL_r17nav4('17·nav4.pattern',{cite:'the pattern technique',mk:()=>({a:rint(1,8),b:rint(1,8)}),
  say:(p,x,nm)=>'a reading differs from a surveyed spot’s pattern by '+nm+' dB at one beacon, '+p.a+' dB at another and '+p.b+' dB at a third; give the sum of squared differences that scores the match',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&n<=25?Q(n*n+p.a*p.a+p.b*p.b):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r17nav4(Q(n*n+p.a*p.a+p.b*p.b),[['the differences are added, not squared',n+p.a+p.b],['the sum is squared, not each difference',(n+p.a+p.b)*(n+p.a+p.b)],['the third beacon is left out',n*n+p.a*p.a],['only the first difference is squared',n*n+p.a+p.b]]); },
  ln:(x,p,r)=>qs(x)+'² + '+p.a+'² + '+p.b+'² = '+r});
sd('17·nav4.levels','17·nav4','levels and differences in decibels',()=>pick([pick([87,88,90,91,93,94,96,97,99,100,101]),pick([3,4,6,8,12,16]),pick([60,70,80,94])]));
//@st
const B_r17nav4=BigInt, PR_r17nav4=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9],['pico',-12]], BS_r17nav4={watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can show: joules raw (whole, at most 99,999, four figures), an SI unit 1.0 to 999.9 with a front part, any other unit nice() */
const S4_r17nav4=n=>{ let s=String(n).replace(/0+$/,''); return s.length<=4; };
const OK_r17nav4=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; if(u==='joules') return v.q===1&&v.p<=99999&&S4_r17nav4(v.p);
  const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r17nav4){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r17nav4[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000&&(v.q>1||S4_r17nav4(v.p)); const [lo,hi]=BS_r17nav4[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r17nav4(Math.round(v.p)), d=B_r17nav4(v.q); if(k>=0) n*=B_r17nav4(10)**B_r17nav4(k); else d*=B_r17nav4(10)**B_r17nav4(-k); if(n%d!==B_r17nav4(0)) continue; const t=n/d; if(t>=B_r17nav4(10)&&t<B_r17nav4(10000)) return true; } return false; };
const V_r17nav4=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17nav4(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const PK_r17nav4=(cs,F,W,u,q)=>{ if(!q||!q.v||!(q.v.p>0)||!(q.v.q>=1)) return null; const ok=cs.filter(p=>{ try{ return OK_r17nav4(F(p,q.v),u)&&W(p,q.v).length>=3; }catch(e){ return false; } }); return ok.length?pk(ok):null; };
const sub_r17nav4=(a,b)=>qa(a,qn(b));
/* path-loss: a range in metres to the one-way loss, 20 log₁₀ r + αr, ranges that are powers of ten */
const LG_r17nav4=v=>{ if(!v||v.q!==1) return null; let n=v.p, k=0; while(n>1&&n%10===0){ n/=10; k++; } return n===1&&k>=1?k:null; };
const F_r17nav4_loss=(p,x)=>qa(Q(20*LG_r17nav4(x)),qm(p.a,x)),
  W_r17nav4_loss=(p,x)=>{ const k=LG_r17nav4(x); return V_r17nav4(F_r17nav4_loss(p,x),[[qa(Q(10*k),qm(p.a,x)),'spreading over a sphere is taken as 10 log₁₀ r, not 20'],[Q(20*k),'the absorption is left out'],[sub_r17nav4(Q(20*k),qm(p.a,x)),'the absorption is taken off, as if it were a gain'],[qm(Q(2),F_r17nav4_loss(p,x)),'the loss out and back is given, not one way']],'decibels'); };
T('17·nav4.loss','17·nav4','metres','decibels','the path-loss technique',
  (q,c)=>LG_r17nav4(q.v)?PK_r17nav4([{a:Q(1,20),s:'0.05'},{a:Q(1,10),s:'0.1'},{a:Q(1,50),s:'0.02'},{a:Q(1,5),s:'0.2'}],F_r17nav4_loss,W_r17nav4_loss,'decibels',q):null,
  p=>'that is the range from a sounder’s hull out to a target in sea water; spreading over a sphere costs 20 log₁₀ of the range in metres, and absorption costs '+p.s+' dB a metre: find the one-way path loss in decibels',
  F_r17nav4_loss,W_r17nav4_loss);
/* echo-sum: a source level to the most one-way path loss, half of SL + TS − (NL − DI) − DT */
const F_r17nav4_spare=(p,x)=>qm(qa(x,Q(p.ts-(p.nl-p.di)-10)),Q(1,2)),
  W_r17nav4_spare=(p,x)=>V_r17nav4(F_r17nav4_spare(p,x),[[qa(x,Q(p.ts-(p.nl-p.di)-10)),'the spare is not halved, though the sound makes the trip twice'],[qm(qa(x,Q(p.ts-p.nl-p.di-10)),Q(1,2)),'the beam’s gain is taken off with the noise instead of added back'],[qm(qa(x,Q(-p.ts-(p.nl-p.di)-10)),Q(1,2)),'the target strength is counted as a gain'],[qm(qa(x,Q(p.ts-(p.nl-p.di))),Q(1,2)),'the threshold is left out']],'decibels');
T('17·nav4.spare','17·nav4','decibels','decibels','the echo-sum technique',
  (q,c)=>q.v.q===1&&q.v.p>=150&&q.v.p<=260?PK_r17nav4([{ts:-38,nl:70,di:20},{ts:-30,nl:70,di:20},{ts:-20,nl:60,di:10},{ts:-38,nl:60,di:20},{ts:-24,nl:70,di:10}],F_r17nav4_spare,W_r17nav4_spare,'decibels',q):null,
  p=>'that is a sounder’s source level at 1 m; the target’s strength is −'+(-p.ts)+' dB, the noise is '+p.nl+' dB less a beam gain of '+p.di+' dB, and the echo must stand 10 dB clear: find the most one-way path loss it can stand, half its spare, in decibels',
  F_r17nav4_spare,W_r17nav4_spare);
/* crossing: an echo (1/R⁴) against a beacon (1/R²) differ by 20 log₁₀ R; D dB apart at R₁, they are equal at R₁ × 10^(∓D/20) */
const F_r17nav4_cross=(p,x)=>qm(x,p.f),
  W_r17nav4_cross=(p,x)=>V_r17nav4(F_r17nav4_cross(p,x),[[qm(x,p.g),'the difference is taken as 10 log₁₀ R, as if the powers differed by one'],[qd(x,p.f),'the factor is used the wrong way round'],[p.h?qm(x,p.h):null,'the echo’s 40 log₁₀ R is used alone, not its difference from the beacon’s'],[x,'the two are taken to be equal at that range'],[p.b?qd(x,Q(p.D/20)):qm(x,Q(p.D/20)),'the decibels over 20 are used as the factor, not as a power of ten']],'metres');
T('17·nav4.cross','17·nav4','metres','metres','the crossing technique',
  q=>PK_r17nav4([{D:20,b:1,f:Q(1,10),g:Q(1,100),h:null},{D:40,b:1,f:Q(1,100),g:Q(1,10000),h:Q(1,10)},{D:20,b:0,f:Q(10),g:Q(100),h:null},{D:40,b:0,f:Q(100),g:Q(10000),h:Q(10)}],F_r17nav4_cross,W_r17nav4_cross,'metres',q),
  p=>'that is a range at which a buoy’s ordinary echo, falling as 1/R⁴, is '+p.D+' dB '+(p.b?'below':'above')+' its beacon’s answer, falling as 1/R²; the two differ by 20 log₁₀ R plus a constant: find the range at which they are equal, in metres',
  F_r17nav4_cross,W_r17nav4_cross);
/* strength-ranging: a drop in decibels from the one-metre strength to a distance, 10^(drop/(10n)) metres */
const F_r17nav4_range=(p,x)=>Q(Math.pow(10,x.p/(10*p.n))),
  W_r17nav4_range=(p,x)=>{ const k=x.p/(10*p.n), o=[]; [[1,'the loss power is left out, as if the loss were 10 log₁₀ d'],[2,'the open-air loss power 2 is used']].forEach(([n,why])=>{ if(n!==p.n&&x.p%(10*n)===0&&x.p/(10*n)<=3) o.push([Q(Math.pow(10,x.p/(10*n))),why]); }); return V_r17nav4(F_r17nav4_range(p,x),o.concat([[Q(k),'the drop over 10n is given without undoing the log'],[Q(Math.pow(10,k+1)),'the one-metre strength is counted as a step of its own'],[Q(Math.pow(10,k-1)),'one power of ten is lost in undoing the log']]),'metres'); };
T('17·nav4.range','17·nav4','decibels','metres','the strength-ranging technique',
  (q,c)=>q.v.q===1?PK_r17nav4([{n:2,w:'open air'},{n:3,w:'a room with walls and furniture'},{n:4,w:'a crowded hall'}].filter(p=>q.v.p%(10*p.n)===0&&q.v.p/(10*p.n)>=1&&q.v.p/(10*p.n)<=3),F_r17nav4_range,W_r17nav4_range,'metres',q):null,
  p=>'that is the drop in a beacon’s strength from its one-metre reading to the reading now, in '+p.w+', where the loss power is '+p.n+', so the loss is '+(10*p.n)+' log₁₀ of the distance in metres: find the distance in metres',
  F_r17nav4_range,W_r17nav4_range);
//@src
S('17·nav4.s_drop','17·nav4','decibels','a beacon’s fall in strength',()=>{ const n=pk([20,30,40,60,80]), w=pk(WHO); return {v:Q(n),story:w+' walks away from a small radio beacon at '+AT()+': the reading falls by '+n+' decibels from its one-metre strength.'}; });
S('17·nav4.s_sounder','17·nav4','decibels','an echo sounder’s source level',()=>{ const n=pk([190,200,210,220,230]), w=pk(WHO); return {v:Q(n),story:w+' reads an echo sounder’s sheet at '+AT()+': its source level is '+n+' decibels at 1 m.'}; });
