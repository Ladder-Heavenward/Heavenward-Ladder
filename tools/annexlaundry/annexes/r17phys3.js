/* 17·phys3 How Do You Add Up Loud Sounds? (waves and sound, rung 17). Techniques: level-sum, noise-dose, day-average, line, takeover, fading.
   Numbers only from the page: level = 10 log₁₀ of power over the faintest; equal sources add 10 log₁₀ n; allowed time 8 hours at 85 dB,
   halved for every 3 dB above (T(91) = 2, T(82) = 16); dose = time spent over allowed time; event level = steady level + 10 log₁₀ of
   its seconds (80 dB for 10 s is 90); N passes over T seconds add 10 log₁₀ N and take off 10 log₁₀ T; a line falls 10 log₁₀ of the
   distance ratio, a point 20; flow ×n adds 10 log₁₀ n; soaking area = area × share soaked (wood 0.1, soft tiles 0.6, painted block 0.05);
   takeover distance √(A/16π), so four times the area doubles it; air loses 0.3, 5 and 23 dB a km at 125, 1000 and 4000 Hz.
   Logs only where exact: counts and ratios that are powers of ten, levels 85 ± a whole number of 3 dB steps (the rule's own doubling).
   No link: the band rating (a comparison against curves, no amount out); the speech rating (a plain mean of levels, said never to be
   added). The takeover distance itself holds π under a root; only its scaling is linked. No new units. */
//@nl
const W3_r17phys3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* a link answers only when its input is positive and three distinct slips survive */
const NL_r17phys3=(id,o)=>nl(id,Object.assign({},o,{f:(x,p)=>{ if(!x||!(x.p>0)||!(x.q>=1)) return null; let r=null, w=[]; try{ r=o.f(x,p); }catch(e){ return null; } if(r==null) return null; const R=typeof r==='number'?Q(r):r; if(!R||!(R.p>0)||R.p>999||R.q>12) return null; try{ w=o.w(x,p)||[]; }catch(e){ return null; } return w.length>=3?R:null; }}));
/* level-sum: n equal machines, n a power of ten, add 10 log₁₀ n to one machine's level */
NL_r17phys3('17·phys3.sum',{cite:'the level-sum technique',mk:()=>({k:pick([1,2])}),
  say:(p,x,nm)=>Math.pow(10,p.k)+' equal machines each read '+nm+' dB at one bench on their own; their powers add: give the level with all of them running, in dB',
  f:(x,p)=>{ const L=wh(x); return L!==null&&L>=30&&L<=120?Q(L+10*p.k):null; },
  w:(x,p)=>{ const L=wh(x), n=Math.pow(10,p.k); return W3_r17phys3(Q(L+10*p.k),[['20 log₁₀ is taken, as for a pressure',L+20*p.k],['3 dB is added for each tenfold, as for each doubling',L+3*p.k],['the levels are added',L*n],['equal machines are taken to read as one',L]]); },
  ln:(x,p,r)=>qs(x)+' + 10 log₁₀ '+Math.pow(10,p.k)+' = '+qs(x)+' + '+(10*p.k)+' = '+r});
/* noise-dose: hours spent at a level over its allowed time, 8 hours at 85 dB halved for each 3 dB above */
const AL_r17phys3=L=>Q(8*Math.pow(2,Math.max(0,(85-L)/3)),Math.pow(2,Math.max(0,(L-85)/3)));
NL_r17phys3('17·phys3.dose',{cite:'the noise-dose technique',mk:()=>({L:pick([79,82,85,88,91,94])}),
  say:(p,x,nm)=>'a worker spends '+nm+' hours a day at '+p.L+' dB, under a rule that allows 8 hours at 85 dB and halves the allowed time for every 3 dB above; give that level’s share of the day’s dose',
  f:(x,p)=>qpos(x)&&x.p<=24*x.q?qd(x,AL_r17phys3(p.L)):null,
  w:(x,p)=>{ const T=AL_r17phys3(p.L); return W3_r17phys3(qd(x,T),[['the base 8 hours is used for every level',qd(x,Q(8))],['the allowed time is put over the time spent',qd(T,x)],['the allowed time is halved once too often',qd(x,qm(T,Q(1,2)))],['the time is doubled, not halved, for each 3 dB',qd(x,qd(Q(64),T))]]); },
  ln:(x,p,r)=>'allowed at '+p.L+' dB: '+qs(AL_r17phys3(p.L))+' h; share = '+qs(x)+' ÷ '+qs(AL_r17phys3(p.L))+' = '+r});
/* day-average: N passes of one event level over 1,000 seconds, N a power of ten */
NL_r17phys3('17·phys3.passes',{cite:'the day-average technique',mk:()=>({k:pick([0,1,2])}),
  say:(p,x,nm)=>'one passing train has an event level of '+nm+' dB; '+(p.k===0?'one train passes':Math.pow(10,p.k)+' such trains pass')+' in 1,000 seconds; give the steady level over those 1,000 seconds, in dB',
  f:(x,p)=>{ const E=wh(x); return E!==null&&E>=60&&E<=140?Q(E+10*p.k-30):null; },
  w:(x,p)=>{ const E=wh(x); return W3_r17phys3(Q(E+10*p.k-30),[['the time is not taken off',E+10*p.k],['the passes are forgotten',p.k?E-30:null],['20 log₁₀ is taken for the time',E+10*p.k-60],['the event level is taken as the steady level',E],['20 log₁₀ is taken for the passes',p.k?E+20*p.k-30:null]]); },
  ln:(x,p,r)=>qs(x)+' + 10 log₁₀ '+Math.pow(10,p.k)+' − 10 log₁₀ 1000 = '+qs(x)+' + '+(10*p.k)+' − 30 = '+r});
/* line: a long road falls 10 log₁₀ of the distance ratio, against 20 for a point */
NL_r17phys3('17·phys3.line',{cite:'the line technique',mk:()=>({k:pick([1,2])}),
  say:(p,x,nm)=>'a long straight road reads '+nm+' dB 10 m from it; give its level '+(10*Math.pow(10,p.k))+' m from it, in dB',
  f:(x,p)=>{ const L=wh(x); return L!==null&&L>20*p.k+10&&L<=120?Q(L-10*p.k):null; },
  w:(x,p)=>{ const L=wh(x); return W3_r17phys3(Q(L-10*p.k),[['the road is spread over spheres, as a point',L-20*p.k],['3 dB is taken off for each tenfold, as for each doubling',L-3*p.k],['the level is divided by the distance ratio',p.k===1&&L%10===0?L/10:null],['the level is taken not to fall',L]]); },
  ln:(x,p,r)=>qs(x)+' − 10 log₁₀ '+Math.pow(10,p.k)+' = '+qs(x)+' − '+(10*p.k)+' = '+r});
/* line: a road's level rises by 10 log₁₀ of its flow */
NL_r17phys3('17·phys3.flow',{cite:'the line technique',mk:()=>({}),
  say:(p,x,nm)=>'a road reads '+nm+' dB at a house; the cars an hour grow tenfold at the same speed; give the new level, in dB',
  f:x=>{ const L=wh(x); return L!==null&&L>=30&&L<=110?Q(L+10):null; },
  w:x=>{ const L=wh(x); return W3_r17phys3(Q(L+10),[['20 log₁₀ is taken, as for a speed',L+20],['3 dB is added, as for twice the traffic',L+3],['the level is multiplied by ten',10*L],['the level is taken not to change',L]]); },
  ln:(x,p,r)=>qs(x)+' + 10 log₁₀ 10 = '+r});
/* takeover: r_c = √(A/16π), so k² times the soaking area moves it out k times */
NL_r17phys3('17·phys3.takeover',{cite:'the takeover technique',mk:()=>({k:pick([2,3])}),
  say:(p,x,nm)=>'a hall’s takeover distance is '+nm+' m; its soaking area is made '+(p.k*p.k)+' times as large; give the new takeover distance, in metres',
  f:(x,p)=>qpos(x)&&qlt(x,Q(40))?qm(x,Q(p.k)):null,
  w:(x,p)=>W3_r17phys3(qm(x,Q(p.k)),[['the distance is taken to grow as the area',qm(x,Q(p.k*p.k))],['more soaking is taken to pull the distance in',qd(x,Q(p.k))],['the distance is taken to be fixed by the voice alone',x],['the area’s factor is added',qa(x,Q(p.k*p.k))]]),
  ln:(x,p,r)=>qs(x)+' × √'+(p.k*p.k)+' = '+r});
sd('17·phys3.amounts','17·phys3','levels, hours and distances',()=>pick([pick([70,80,85,90,94,100]),pick([1,2,3,4,6,8]),pick([2,3,4,5])]));
//@st
const B_r17phys3=BigInt, PR_r17phys3=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9],['pico',-12]], BS_r17phys3={watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can show: joules raw (whole, at most 99,999, four figures), an SI unit 1.0 to 999.9 with a front part, any other unit nice() */
const S4_r17phys3=n=>{ let s=String(n).replace(/0+$/,''); return s.length<=4; };
const OK_r17phys3=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; if(u==='joules') return v.q===1&&v.p<=99999&&S4_r17phys3(v.p);
  const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r17phys3){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r17phys3[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000&&(v.q>1||S4_r17phys3(v.p)); const [lo,hi]=BS_r17phys3[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r17phys3(Math.round(v.p)), d=B_r17phys3(v.q); if(k>=0) n*=B_r17phys3(10)**B_r17phys3(k); else d*=B_r17phys3(10)**B_r17phys3(-k); if(n%d!==B_r17phys3(0)) continue; const t=n/d; if(t>=B_r17phys3(10)&&t<B_r17phys3(10000)) return true; } return false; };
const V_r17phys3=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17phys3(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const PK_r17phys3=(cs,F,W,u,q)=>{ if(!q||!q.v||!(q.v.p>0)||!(q.v.q>=1)) return null; const ok=cs.filter(p=>{ try{ return OK_r17phys3(F(p,q.v),u)&&W(p,q.v).length>=3; }catch(e){ return false; } }); return ok.length?pk(ok):null; };
const sub_r17phys3=(a,b)=>qa(a,qn(b)), F_r17phys3=a=>a.p/a.q;
/* noise-dose: a level to its allowed time, 8 hours at 85 dB halved for every 3 dB above */
const F_r17phys3_allow=(p,x)=>AT_r17phys3(p.L),
  W_r17phys3_allow=(p,x)=>{ const n=(p.L-85)/3; return V_r17phys3(AT_r17phys3(p.L),[[AT_r17phys3(85-3*n),'the sign is turned, so the louder level is given more time'],[qm(AT_r17phys3(p.L),Q(1,2)),n>0?'one halving too many is counted':'one doubling too few is counted'],[n>0?Q(8,n):null,'the 8 hours is divided by the steps, not halved for each'],[n>0&&n<8?Q(8-n):null,'an hour is taken off for each step'],[qm(AT_r17phys3(p.L),Q(2)),n>0?'one halving too few is counted':'one doubling too many is counted']].filter(z=>z[0]),'hours'); };
const AT_r17phys3=L=>Q(8*Math.pow(2,Math.max(0,(85-L)/3)),Math.pow(2,Math.max(0,(L-85)/3)));
T('17·phys3.allow','17·phys3','decibels','hours','the noise-dose technique',
  (q,c)=>{ if(q.v.q!==1) return null; const L=q.v.p; return L>=76&&L<=100&&(L-85)%3===0?PK_r17phys3([{L}],F_r17phys3_allow,W_r17phys3_allow,'hours',q):null; },
  p=>'that is the level a worker spends part of a day at; a common rule allows 8 hours at 85 dB and halves the allowed time for every 3 dB above, doubling it for every 3 dB below: find the time allowed at that level, in hours',
  F_r17phys3_allow,W_r17phys3_allow);
/* day-average: a steady level held t seconds to its event level, + 10 log₁₀ t */
const F_r17phys3_event=(p,x)=>qa(x,Q(10*p.k)),
  W_r17phys3_event=(p,x)=>V_r17phys3(qa(x,Q(10*p.k)),[[qa(x,Q(20*p.k)),'20 log₁₀ is taken, as for a pressure'],[qa(x,Q(3*p.k)),'3 dB is added for each tenfold'],[qa(x,Q(Math.pow(10,p.k))),'the seconds are added to the level'],[x,'the event level is taken as the steady level']],'decibels');
T('17·phys3.event','17·phys3','decibels','decibels','the day-average technique',
  (q,c)=>qf(q.v)>=40&&qf(q.v)<=120?PK_r17phys3([{k:1},{k:2}],F_r17phys3_event,W_r17phys3_event,'decibels',q):null,
  p=>'that is the steady level of a sound that passes, held for '+Math.pow(10,p.k)+' seconds and then gone; its event level is ten times the log of the area under its power against time, in units of the faintest power for one second: find the event level in decibels',
  F_r17phys3_event,W_r17phys3_event,{par:1});
/* fading: kilometres of air to the decibels it takes, at the page's rate for the band */
const FB_r17phys3=[[125,Q(3,10),'0.3'],[1000,Q(5),'5'],[4000,Q(23),'23']];
const F_r17phys3_fade=(p,x)=>qm(x,FB_r17phys3[p.i][1]),
  W_r17phys3_fade=(p,x)=>V_r17phys3(qm(x,FB_r17phys3[p.i][1]),[[qd(x,FB_r17phys3[p.i][1]),'the distance is divided by the rate'],[FB_r17phys3[p.i][1],'the distance is left out, as if one kilometre'],[qm(x,FB_r17phys3[(p.i+1)%3][1]),'the rate of another band is read'],[qm(x,qm(FB_r17phys3[p.i][1],Q(4))),'the frequency is taken as doubled, four times the loss']],'decibels');
T('17·phys3.fade','17·phys3','kilometres','decibels','the fading technique',
  (q,c)=>qf(q.v)<=40?PK_r17phys3([0,1,2].map(i=>({i})),F_r17phys3_fade,W_r17phys3_fade,'decibels',q):null,
  p=>'that is a distance a sound crosses through still air, and air takes about '+FB_r17phys3[p.i][2]+' dB a kilometre at '+FB_r17phys3[p.i][0]+' Hz on top of spreading, a fixed share of the power per metre: find the decibels the air takes at that pitch',
  F_r17phys3_fade,W_r17phys3_fade);
/* takeover: a surface's area to its part of the room's soaking area, area × the share it soaks up; the surface rides as q.sub */
const SK_r17phys3=[['a wooden floor',Q(1,10),'a tenth'],['a ceiling of soft tiles',Q(3,5),'0.6'],['a wall of painted block',Q(1,20),'0.05']];
const F_r17phys3_soak=(p,x)=>qm(x,SK_r17phys3[p.i][1]),
  W_r17phys3_soak=(p,x)=>V_r17phys3(qm(x,SK_r17phys3[p.i][1]),[[qm(x,sub_r17phys3(Q(1),SK_r17phys3[p.i][1])),'the share bounced back is used, not the share soaked'],[qd(x,SK_r17phys3[p.i][1]),'the area is divided by the share'],[x,'the whole area is taken as soaking'],[qm(x,SK_r17phys3[(p.i+1)%3][1]),'the share of another surface is read']],'square metres');
T('17·phys3.soak','17·phys3','square metres','square metres','the takeover technique',
  (q,c)=>qf(q.v)<=2000?PK_r17phys3([0,1,2].map(i=>({i})),F_r17phys3_soak,W_r17phys3_soak,'square metres',q):null,
  p=>'that area is of '+SK_r17phys3[p.i][0]+' in a hall, which soaks up '+SK_r17phys3[p.i][2]+' of the sound that hits it; a room’s soaking area is the sum of each area times its share: find this surface’s part of it, in square metres',
  F_r17phys3_soak,W_r17phys3_soak);
//@src
S('17·phys3.s_bench','17·phys3','decibels','a machine at a bench',()=>{ const n=pk([82,85,88,91,94,97,100]), w=pk(WHO); return {v:Q(n),story:w+' reads the noise of a planer at '+AT()+': '+n+' decibels at the bench.'}; });
S('17·phys3.s_storm','17·phys3','kilometres','a far storm',()=>{ const n=pk([2,4,5,8,10]), w=pk(WHO); return {v:Q(n),story:w+' times the thunder of a storm from '+AT()+' and finds it '+n+' kilometres off.'}; });
S('17·phys3.s_hall','17·phys3','square metres','a hall’s surface',()=>{ const n=pk([100,200,300,420]), w=pk(WHO); return {v:Q(n),story:w+' measures the floor of a school hall at '+AT()+': '+n+' square metres.'}; });
