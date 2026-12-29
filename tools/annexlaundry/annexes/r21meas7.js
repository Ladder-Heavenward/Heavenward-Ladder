/* 21·meas7 How Is a Frequency Measured? (measuring instruments, rung 21). Techniques: gate-count, reciprocal, timebase, beat,
   down-mixing, comb. Numbers only from the page: f = N/T, good to 1/T, a share 1/(fT) (mains 50 Hz in 1 s: 2%); f = M f_c / K with a
   crystal of ten million ticks a second (50 cycles in 10 000 120 ticks); a crystal slow by a share makes every reading high by it
   (2.3 ppm at 10 MHz is 23 Hz); 29 beats in 10 s is 2.9 Hz, a 440 Hz fork, tightened and slowing means below (437.1); stepping the
   synthesizer by δ moves the difference by nδ, f = n f_s + f_d (1040 MHz, n = 10, 125 MHz); a comb's tooth named by a wavelength
   reading good to less than half the spacing (250 MHz). Synthesizer settings, cycle counts and gate times in links are made-up cases.
   No link: the watch crystal's −0.034 (θ − 25)² ppm gives no short exact seconds a day; the comb's offset as a beat is an identity
   (2(k f_r + f₀) − (2k f_r + f₀) = f₀) with nothing to count. */
//@nl
const W_r21meas7=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const R_r21meas7=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* gate-count: pulses counted in a gate of T seconds, f = N/T */
nl('21·meas7.gate',{cite:'the gate-count technique',mk:()=>pick([{T:Q(1,10),t:'a tenth of a second'},{T:Q(10),t:'10 seconds'},{T:Q(2),t:'2 seconds'},{T:Q(4),t:'4 seconds'}]),
  say:(p,x,nm)=>'a counter’s gate stays open '+p.t+' and lets '+nm+' pulses through, one for each cycle; give the frequency in hertz',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2?R_r21meas7(qd(x,p.T)):null; },
  w:(x,p)=>W_r21meas7(qd(x,p.T),[['the gate is taken as one second',x],['the count is multiplied by the gate time',qm(x,p.T)],['one pulse is added for the slip',qd(qa(x,Q(1)),p.T)]]),
  ln:(x,p,r)=>'f = N/T = '+qs(x)+' ÷ '+qs(p.T)+' = '+r+' Hz'});
/* gate-count: the share of error is 1/(fT), here in percent */
nl('21·meas7.share',{cite:'the gate-count technique',mk:()=>pick([{T:1},{T:10}]),
  say:(p,x,nm)=>'a counter counts cycles of a signal at '+nm+' Hz in a gate of '+p.T+' second'+(p.T===1?'':'s')+', good to one cycle; give the share of error in percent',
  f:(x,p)=>qpos(x)?R_r21meas7(qd(Q(100),qm(x,Q(p.T)))):null,
  w:(x,p)=>W_r21meas7(qd(Q(100),qm(x,Q(p.T))),[['the gate time is left out',qd(Q(100),x)],['the share is not turned into percent',qd(Q(1),qm(x,Q(p.T)))],['the slip is taken as one cycle at each end of the gate',qd(Q(200),qm(x,Q(p.T)))],['the frequency is set over the count error',qd(qm(x,Q(p.T)),Q(100))]]),
  ln:(x,p,r)=>'1/(fT) = 1 ÷ ('+qs(x)+' × '+p.T+') = '+r+'%'});
/* beat: beats counted over ten seconds give the beat rate, the whole difference */
nl('21·meas7.beat',{cite:'the beat technique',mk:()=>({}),
  say:(p,x,nm)=>'two near tones are heard to swell and fade '+nm+' times in 10 seconds; give the difference of their frequencies in hertz',
  f:x=>{ const n=wh(x); return n&&n>=1?R_r21meas7(qd(x,Q(10))):null; },
  w:x=>W_r21meas7(qd(x,Q(10)),[['the beat rate is taken as half the difference, so it is doubled',qd(x,Q(5))],['the outline’s swing is taken as the difference, so it is halved',qd(x,Q(20))],['the ten seconds are forgotten',x]]),
  ln:(x,p,r)=>qs(x)+' beats ÷ 10 s = '+r+' Hz'});
/* down-mixing: stepping the synthesizer by δ moves the difference by nδ, so n is the move over the step */
nl('21·meas7.step',{cite:'the down-mixing technique',mk:()=>({d:pick([1,2,5])}),
  say:(p,x,nm)=>'a synthesizer is stepped by '+p.d+' MHz and the counted difference moves by '+nm+' MHz; give the multiple n of the synthesizer that the signal mixed with',
  f:(x,p)=>{ const n=wh(x); return n&&n%p.d===0&&n/p.d>=2?Q(n/p.d):null; },
  w:(x,p)=>W_r21meas7(Q(x.p/p.d),[['the move is taken as the multiple',x],['the move is multiplied by the step',qm(x,Q(p.d))],['one is added for the synthesizer itself',Q(x.p/p.d+1)]]),
  ln:(x,p,r)=>'n = '+qs(x)+' ÷ '+p.d+' = '+r});
/* comb: a rough wavelength reading must be good to less than half the spacing to name the tooth */
nl('21·meas7.half',{cite:'the comb technique',mk:()=>({}),
  say:(p,x,nm)=>'a comb’s teeth are '+nm+' MHz apart; give how close, in MHz, a rough wavelength reading must be to name the right tooth',
  f:x=>qpos(x)?R_r21meas7(qd(x,Q(2))):null,
  w:x=>W_r21meas7(qd(x,Q(2)),[['the whole spacing is taken',x],['a quarter of the spacing is taken',qd(x,Q(4))],['twice the spacing is taken',qm(x,Q(2))]]),
  ln:(x,p,r)=>'half the spacing: '+qs(x)+' ÷ 2 = '+r+' MHz'});
sd('21·meas7.counts','21·meas7','pulses, beats and spacings',()=>pick([pick([20,29,30,40,50]),pick([50,100,200,250,500]),pick([10,20,30,40])]));
//@st
const B_r21meas7=BigInt, PR_r21meas7=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]], BS_r21meas7={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can show: from rung 8 an SI unit is written 1.0 to 999.9 with a front part, any other unit keeps nice() */
const OK_r21meas7=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)||v.q>12) return false; const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r21meas7){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r21meas7[b]){ P={e,b}; break; } }
  if(!P) return v.p<=60000; const [lo,hi]=BS_r21meas7[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r21meas7(Math.round(v.p)), d=B_r21meas7(v.q); if(k>=0) n*=B_r21meas7(10)**B_r21meas7(k); else d*=B_r21meas7(10)**B_r21meas7(-k); if(n%d!==B_r21meas7(0)) continue; const t=n/d; if(t>=B_r21meas7(10)&&t<B_r21meas7(10000)) return true; } return false; };
const V_r21meas7=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21meas7(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const PK_r21meas7=(cs,F,W,u,q)=>{ if(!q||!q.v||!(q.v.p>0)||!(q.v.q>=1)) return null; const ok=cs.filter(p=>{ try{ return OK_r21meas7(F(p,q.v),u)&&W(p,q.v).length>=3; }catch(e){ return false; } }); return ok.length?Object.assign({},pk(ok)):null; };
const sub_r21meas7=(a,b)=>qa(a,qn(b)), gt_r21meas7=(a,b)=>a.p*b.q>b.p*a.q;
/* reciprocal: M whole input cycles timed by K ticks of a ten-million-a-second crystal, f = M f_c / K */
const CW_r21meas7=(p,x)=>V_r21meas7(qd(Q(p.M*10000000),x),[[qd(Q(10000000),x),'the cycles are forgotten, as if one cycle were timed'],[qd(Q(p.M*1000000),x),'the crystal is taken as a million ticks a second'],[qd(Q(10000000),qm(x,Q(p.M))),'the ticks are multiplied by the cycles, not divided into them']],'hertz');
T('21·meas7.recip','21·meas7','ticks','hertz','the reciprocal technique',
  (q,c)=>PK_r21meas7([{M:1},{M:5},{M:10},{M:50}],(p,x)=>qd(Q(p.M*10000000),x),CW_r21meas7,'hertz',q),
  p=>'that is how many ticks of a crystal running ten million ticks a second fit in a gate opened and closed on rising edges of a slow input, so the gate holds '+p.M+' whole cycle'+(p.M===1?'':'s')+' of it: find the input’s frequency in hertz',
  (p,x)=>qd(Q(p.M*10000000),x), CW_r21meas7);
/* timebase: a crystal slow by k parts in a million makes a reading of f MHz high by k f hertz */
const BW_r21meas7=(p,x)=>V_r21meas7(qm(x,Q(p.k)),[[Q(p.k),'the parts in a million are read as hertz'],[qm(x,Q(1000*p.k)),'parts in a million are taken as parts in a thousand'],[qd(x,Q(p.k)),'the reading is divided by the share']],'hertz');
T('21·meas7.base','21·meas7','megahertz','hertz','the timebase technique',
  q=>PK_r21meas7([{k:1},{k:2},{k:5},{k:10}],(p,x)=>qm(x,Q(p.k)),BW_r21meas7,'hertz',q),
  p=>'that is a counter’s reading, and its crystal runs slow by '+p.k+' part'+(p.k===1?'':'s')+' in a million, so its gate is long and every reading is high by that share: find how many hertz too high it reads',
  (p,x)=>qm(x,Q(p.k)), BW_r21meas7);
/* beat: tightened, the beats slow, so the string is below the 440 Hz fork by the beat rate */
const KW_r21meas7=(p,x)=>V_r21meas7(sub_r21meas7(Q(440),x),[[qa(Q(440),x),'the string is put above the fork, though tightening slowed the beats'],[sub_r21meas7(Q(440),qd(x,Q(2))),'the beat rate is taken as half the difference'],[sub_r21meas7(Q(440),qm(x,Q(2))),'the beat rate is taken twice']],'hertz');
T('21·meas7.below','21·meas7','hertz','hertz','the beat technique',
  (q,c)=>gt_r21meas7(Q(30),q.v)?PK_r21meas7([{}],(p,x)=>sub_r21meas7(Q(440),x),KW_r21meas7,'hertz',q):null,
  p=>'that is how many times a second a string beats against a tuning fork stamped 440 Hz; tightening the string raises its pitch, and the beats slow: find the string’s frequency in hertz',
  (p,x)=>sub_r21meas7(Q(440),x), KW_r21meas7,{par:1});
/* down-mixing: f = n f_s + f_d, the side found by the step */
const MW_r21meas7=(p,x)=>V_r21meas7(qa(qm(x,Q(p.n)),Q(p.d)),[[sub_r21meas7(qm(x,Q(p.n)),Q(p.d)),'the difference is taken off, the side guessed wrong'],[qm(x,Q(p.n)),'the counted difference is left out'],[qa(x,Q(p.d)),'the multiple is forgotten']],'megahertz');
T('21·meas7.mix','21·meas7','megahertz','megahertz','the down-mixing technique',
  (q,c)=>PK_r21meas7([5,8,10,12].flatMap(n=>[50,100,125,200,250].map(d=>({n,d}))),(p,x)=>qa(qm(x,Q(p.n)),Q(p.d)),MW_r21meas7,'megahertz',q),
  p=>'that is the setting of a synthesizer whose '+p.n+'th multiple mixes with a microwave signal; the counted difference is '+p.d+' MHz, and stepping the synthesizer up made the difference fall, so the signal lies above: find the signal’s frequency in megahertz',
  (p,x)=>qa(qm(x,Q(p.n)),Q(p.d)), MW_r21meas7);
//@src
S('21·meas7.s_synth','21·meas7','megahertz','a synthesizer setting',()=>{ const n=pk([800,1000,1040,1200,1500]), w=pk(WHO); return {v:Q(n),story:w+' sets a synthesizer at '+AT()+' to '+n.toLocaleString('en-US')+' megahertz.'}; });
S('21·meas7.s_beats','21·meas7','hertz','a string beating against a fork',()=>{ const n=pk([Q(1),Q(2),Q(3),Q(29,10),Q(3,2),Q(5,2)]), w=pk(WHO); return {v:n,story:w+' tunes a string against a fork at '+AT()+' and hears it beat '+(n.p/n.q)+' times a second.'}; });
S('21·meas7.s_ticks','21·meas7','ticks','ticks in a timed gate',()=>{ const n=pk([2000,4000,5000,10000,20000,25000,50000]), w=pk(WHO); return {v:Q(n),story:w+' reads a counter at '+AT()+': '+n.toLocaleString('en-US')+' ticks of its crystal in the gate.'}; });
