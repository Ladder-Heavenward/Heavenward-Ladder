/* 17·elec2 How Do Sound Engineers Budget Level and Delay? (electrical engineering, rung 17). Techniques: pad, loudness, feedback,
   delay, picture-score. Numbers only from the page: a power ratio counts as 10 log₁₀, a voltage ratio as 20 log₁₀; a pad keeping k of
   the voltage has R₁ = Z(1 − k) in the row and R₂ = kZ/(1 − k) across; 20 dB keeps k = 1/10; a margin of 6 dB below howling and 3 dB
   more for each doubling of open microphones; 48,000 samples a second, blocks in and out, converters 0.5 ms each, about 2.9 ms a
   metre of air; the picture score falls 6 dB when every miss doubles (20 log₁₀ of the miss factor). Other rates, distances, cuts are
   cases; logs only at powers of ten, so 6 dB and 3 dB steps are used as the page states them, never computed.
   No link: the loudness technique's −0.691 + 10 log₁₀ m and its gates come out exact only by accident, and averaging mean squares
   against averaging decibels cannot be shown without logs of non-powers; the picture score itself, 10 log₁₀(255²/m), is never exact. */
//@nl
const W3_r17elec2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const L10_r17elec2=x=>{ let n=wh(x); if(!(n>=10)) return null; let k=0; while(n%10===0){ n/=10; k++; } return n===1?k:null; };
/* pad: a ratio in decibels, ten times the log for a power ratio, twenty times for a voltage ratio, and back */
nl('17·elec2.db',{cite:'the pad technique',mk:()=>({v:pick([0,1]),b:pick([0,1])}),
  say:(p,x,nm)=>p.b?'a pad cuts a signal by '+nm+' decibels: give the factor by which it divides the signal’s '+(p.v?'voltage, into the same resistance':'power')
    :'a stage multiplies a signal’s '+(p.v?'voltage':'power')+' by '+nm+(p.v?', into the same resistance':'')+': give the gain in decibels',
  f:(x,p)=>{ if(p.b){ const n=wh(x), u=p.v?20:10; return n&&n>0&&n%u===0&&n/u<=2?Q(Math.pow(10,n/u)):null; } const k=L10_r17elec2(x); return k&&k<=9?Q((p.v?20:10)*k):null; },
  w:(x,p)=>{ if(p.b){ const n=wh(x), u=p.v?20:10, k=n/u; return W3_r17elec2(Q(Math.pow(10,k)),[[p.v?'the power rule, ten over the log, is used for a voltage':'the voltage rule, twenty over the log, is used for a power',p.v?(2*k<=2?Q(Math.pow(10,2*k)):null):(n%20===0?Q(Math.pow(10,n/20)):null)],['the decibels are taken as the factor',x],['the decibels over ten are taken as the factor',Q(k)],['one zero too many is written',k<=1?Q(Math.pow(10,k+1)):null]]); }
    const k=L10_r17elec2(x); return W3_r17elec2(Q((p.v?20:10)*k),[[p.v?'the power rule, ten times the log, is used for a voltage':'the voltage rule, twenty times the log, is used for a power',Q((p.v?10:20)*k)],['the log is taken without the factor in front',Q(k)],['the zeros are counted as decibels each, ten times too many',Q((p.v?200:100)*k)],['the ratio is divided by ten instead of logged',k<=3?Q(Math.pow(10,k-1)):null]]); },
  ln:(x,p,r)=>p.b?'10^('+qs(x)+' ÷ '+(p.v?'20':'10')+') = '+r:(p.v?'20':'10')+' log₁₀ '+qs(x)+' = '+(p.v?'20':'10')+' × '+L10_r17elec2(x)+' = '+r});
/* feedback: the gain before howling is 20 log₁₀ of the distance ratio, less a 6 dB margin */
nl('17·elec2.howl',{cite:'the feedback technique',mk:()=>({s:pick([Q(1,2),Q(1),Q(1,4)]),d:pick([4,5,8,10]),R:pick([10,10,100])}),
  say:(p,x,nm)=>{ const D=qd(qm(Q(p.R),qm(p.s,Q(p.d))),x); return 'in a hall the microphone is '+nm+' metres from the loudspeaker, the talker '+qs(p.s)+' m from the microphone, the loudspeaker '+p.d+' m from the back row and the talker '+qs(D)+' m from the back row; the gain before howling is twenty times the log of talker-to-listener times microphone-to-loudspeaker over talker-to-microphone times loudspeaker-to-listener: give the gain in decibels the system may add with one open microphone, keeping 6 dB of margin'; },
  f:(x,p)=>{ if(!qpos(x)) return null; const D=qd(qm(Q(p.R),qm(p.s,Q(p.d))),x); return D.q===1&&D.p>=2&&D.p<=60?Q(20*(p.R===100?2:1)-6):null; },
  w:(x,p)=>{ const k=p.R===100?2:1; return W3_r17elec2(Q(20*k-6),[['the margin is left out, so the system rings on the edge',Q(20*k)],['the power rule, ten times the log, is used for a ratio of distances',10*k>6?Q(10*k-6):null],['the margin is added, not taken off',Q(20*k+6)],['three decibels are taken off as if two microphones were open',Q(20*k-9)]]); },
  ln:(x,p,r)=>{ const D=qd(qm(Q(p.R),qm(p.s,Q(p.d))),x); return '20 log₁₀ ('+qs(D)+' × '+qs(x)+' ÷ ('+qs(p.s)+' × '+p.d+')) − 6 = 20 log₁₀ '+p.R+' − 6 = '+r; }});
/* picture-score: every miss multiplied by a factor multiplies the mean square by its square, so the score falls 20 log₁₀ of it */
nl('17·elec2.score',{cite:'the picture-score technique',mk:()=>({b:pick([0,1])}),
  say:(p,x,nm)=>p.b?'a squeezed picture’s score against its original falls by '+nm+' decibels when it is squeezed harder; the score is ten times the log of the largest brightness squared over the mean square miss: give the factor by which every miss grew, all growing alike'
    :'a squeezed picture is squeezed harder, so that every miss from the original is '+nm+' times as large; the score is ten times the log of the largest brightness squared over the mean square miss: give how many decibels the score falls',
  f:(x,p)=>{ if(p.b){ const n=wh(x); return n&&n>0&&n%20===0&&n<=40?Q(Math.pow(10,n/20)):null; } const k=L10_r17elec2(x); return k&&k<=4?Q(20*k):null; },
  w:(x,p)=>{ if(p.b){ const k=wh(x)/20; return W3_r17elec2(Q(Math.pow(10,k)),[['the misses are not squared, so the fall is read as ten times the log',k===1?Q(100):null],['the fall in decibels is taken as the factor',x],['the fall over ten is taken as the factor',Q(2*k)],['one zero too many is written',Q(Math.pow(10,k+1))]]); }
    const k=L10_r17elec2(x); return W3_r17elec2(Q(20*k),[['the misses are not squared before they are averaged',Q(10*k)],['the factor itself is taken as the fall',k<=2?x:null],['the misses are squared twice',Q(40*k)],['the log is taken without the factor in front',k>1?Q(k):Q(2)]]); },
  ln:(x,p,r)=>p.b?'20 log₁₀ f = '+qs(x)+', f = 10^('+qs(x)+' ÷ 20) = '+r:'mean square × '+qs(x)+'², so the score falls 10 log₁₀ '+qs(x)+'² = 20 × '+L10_r17elec2(x)+' = '+r});
sd('17·elec2.ratios','17·elec2','ratios of power, voltage and distance',()=>pick([10,100,1000,10,100,10000,1000000]));
//@st
const OK_r17elec2=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const m=/^([a-z-]+)/.exec(String(u||'')), T=BigInt(10); if(m) for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    if(nice(v)&&v.q===1&&v.p>99999) return false;
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return nice(v)&&v.p<=60000; };
const V_r17elec2=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17elec2(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r17elec2=(a,b)=>qa(a,qn(b));
/* pad: volts in to volts out of a pad that cuts by 20 or 40 dB, keeping 10 to the minus A over 20 */
T('17·elec2.pad','17·elec2','volts','volts','the pad technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>100000) return null; const A=pk([20,40].filter(A=>{ const k=Math.pow(10,A/20), r=qd(q.v,Q(k)); return OK_r17elec2(r,'volts')&&V_r17elec2(r,'volts',[[qd(q.v,Q(k*k)),''],[qd(q.v,Q(A)),''],[qm(q.v,Q(k)),'']]).length>=3; })); return A?{A}:null; },
  p=>'that is a signal’s voltage going into a pad that cuts it by '+p.A+' decibels while each side sees the same resistance; a voltage ratio counts twice in decibels, so the pad keeps 10 to the minus '+p.A+' over 20 of the voltage: find the voltage out, in volts',
  (p,x)=>qd(x,Q(Math.pow(10,p.A/20))),
  (p,x)=>{ const k=Math.pow(10,p.A/20); return V_r17elec2(qd(x,Q(k)),'volts',[[qd(x,Q(k*k)),'the power rule is used: 10 to the minus '+p.A+' over 10'],[qd(x,Q(p.A)),'the decibels are taken as the factor'],[qm(x,Q(k)),'the voltage is raised, not cut']]); });
/* pad: ohms the amplifier must see to the ohms of one arm of a two-resistor pad keeping a tenth of the voltage (20 dB) */
T('17·elec2.arm','17·elec2','ohms','ohms','the pad technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>100000) return null; const a=pk([0,1].filter(a=>{ const r=a?qd(q.v,Q(9)):qm(q.v,Q(9,10)); return OK_r17elec2(r,'ohms')&&V_r17elec2(r,'ohms',a?[[qm(q.v,Q(9,10)),''],[qd(q.v,Q(10)),''],[qm(q.v,Q(9)),''],[q.v,'']]:[[qd(q.v,Q(10)),''],[qd(q.v,Q(9)),''],[qm(q.v,Q(11,10)),''],[q.v,'']]).length>=3; })); return a===undefined||a===null?null:{a}; },
  p=>'that is the resistance a load shows, and the source must still see it; a two-resistor pad cutting 20 decibels keeps k = 1/10 of the voltage, with Z(1 − k) in the row and kZ/(1 − k) across the load: find the resistor '+(p.a?'across the load':'in the row')+', in ohms',
  (p,x)=>p.a?qd(x,Q(9)):qm(x,Q(9,10)),
  (p,x)=>p.a?V_r17elec2(qd(x,Q(9)),'ohms',[[qm(x,Q(9,10)),'the row resistor is given instead'],[qd(x,Q(10)),'the share kept times the resistance is given, without dividing by 1 − k'],[qm(x,Q(9)),'the share is turned upside down'],[x,'the resistor across is taken to equal the load']])
    :V_r17elec2(qm(x,Q(9,10)),'ohms',[[qd(x,Q(10)),'the share kept is used for the row, not the share lost'],[qd(x,Q(9)),'the resistor across the load is given instead'],[qm(x,Q(11,10)),'the share lost is added, not taken off'],[x,'the row resistor is taken as the whole resistance']]));
/* feedback: decibels of gain before howling with one microphone to that with n open microphones, 3 dB a doubling */
T('17·elec2.mics','17·elec2','decibels','decibels','the feedback technique',
  q=>{ if(q.v.q!==1||!(q.v.p>0)||q.v.p>200) return null; const n=pk([2,4,8].filter(n=>{ const j=Math.log2(n); return q.v.p-3*n>0; })); return n?{n,j:Math.log2(n)}:null; },
  p=>'that is the gain a hall’s system may add before howling, margin kept, with one microphone open; with '+p.n+' open microphones twice as many paths per doubling send sound round, and each doubling takes 3 decibels more: find the gain left, in decibels',
  (p,x)=>sub_r17elec2(x,Q(3*p.j)),
  (p,x)=>V_r17elec2(sub_r17elec2(x,Q(3*p.j)),'decibels',[[sub_r17elec2(x,Q(3*p.n)),'3 decibels are taken off for every microphone, not every doubling'],[sub_r17elec2(x,Q(6*p.j)),'6 decibels a doubling are taken, as for a voltage'],[qd(x,Q(p.n)),'the gain is shared among the microphones'],[sub_r17elec2(x,Q(3)),'3 decibels are taken off once, whatever the count']]),{par:1});
/* delay: samples in a block to milliseconds of delay at a sample rate */
T('17·elec2.block','17·elec2','samples','milliseconds','the delay technique',
  q=>{ if(q.v.q!==1||!(q.v.p>0)) return null; const R=pk([48000,96000,32000,16000].filter(R=>{ const r=qm(q.v,Q(1000,R)); return qf(r)<=1000&&OK_r17elec2(r,'milliseconds')&&V_r17elec2(r,'milliseconds',[[qm(r,Q(2)),''],[qa(r,Q(1)),''],[qd(r,Q(2)),''],[qm(r,Q(1000)),'']]).length>=3; })); return R?{R}:null; },
  p=>'that is the block of samples a computer gathers before it works on it, at '+p.R.toLocaleString('en-US')+' samples a second; each block waits to be filled: find the delay one block adds, in milliseconds',
  (p,x)=>qm(x,Q(1000,p.R)),
  (p,x)=>{ const r=qm(x,Q(1000,p.R)); return V_r17elec2(r,'milliseconds',[[qm(r,Q(2)),'the input and output blocks are both counted, though one block is asked'],[qa(r,Q(1)),'the converters’ millisecond is added in'],[qd(r,Q(2)),'the rate is taken as twice what it is, as for two channels'],[qm(r,Q(1000)),'the seconds are taken as milliseconds']]); });
/* delay: one block's delay to the delay the player hears, a block in, a block out and two converters of 0.5 ms */
T('17·elec2.total','17·elec2','milliseconds','milliseconds','the delay technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>200) return null; const r=qa(qm(q.v,Q(2)),Q(1)); return OK_r17elec2(r,'milliseconds')&&V_r17elec2(r,'milliseconds',[[qa(q.v,Q(1)),''],[qm(q.v,Q(2)),''],[qa(qm(q.v,Q(2)),Q(1,2)),'']]).length>=3?{}:null; },
  ()=>'that is the delay of one block of samples; the sound waits one block coming in and one going out, and the converters from sound to numbers and back add 0.5 ms each: find the delay the player hears, in milliseconds',
  (p,x)=>qa(qm(x,Q(2)),Q(1)),
  (p,x)=>V_r17elec2(qa(qm(x,Q(2)),Q(1)),'milliseconds',[[qa(x,Q(1)),'only one block is counted'],[qm(x,Q(2)),'the converters are left out'],[qa(qm(x,Q(2)),Q(1,2)),'only one converter is counted']]));
/* delay: metres of air to milliseconds, about 2.9 ms a metre */
T('17·elec2.air','17·elec2','metres','milliseconds','the delay technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>100) return null; const r=qm(q.v,Q(29,10)); return OK_r17elec2(r,'milliseconds')&&V_r17elec2(r,'milliseconds',[[qm(q.v,Q(29,5)),''],[qm(q.v,Q(29)),''],[qa(q.v,Q(29,10)),''],[qd(q.v,Q(29,10)),'']]).length>=3?{}:null; },
  ()=>'that is the distance a listener stands from a loudspeaker or amplifier; sound in air takes about 2.9 milliseconds to go a metre: find the delay the air adds, in milliseconds',
  (p,x)=>qm(x,Q(29,10)),
  (p,x)=>V_r17elec2(qm(x,Q(29,10)),'milliseconds',[[qm(x,Q(29,5)),'the sound is counted there and back, as for an echo'],[qm(x,Q(29)),'2.9 is read as 29'],[qa(x,Q(29,10)),'2.9 is added to the metres, not multiplied'],[qd(x,Q(29,10)),'the metres are divided by 2.9 instead of multiplied']]));
//@src
S('17·elec2.s_block','17·elec2','samples','a block of samples in an interface',()=>{ const n=pk([48,96,192,240,480,960]), w=pk(WHO); return {v:Q(n),story:w+' sets the audio interface at '+AT()+' to gather sound in blocks of '+n+' samples.'}; });
S('17·elec2.s_gain','17·elec2','decibels','the gain before howling',()=>{ const n=pk([20,24,26,30,34]), w=pk(WHO); return {v:Q(n),story:w+' works out at '+AT()+' how much gain a hall’s system may add before it howls, margin kept: '+n+' decibels.'}; });
S('17·elec2.s_stand','17·elec2','metres','a player standing off from an amplifier',()=>{ const n=pk([1,2,3,4,5,10]), w=pk(WHO); return {v:Q(n),story:w+' plays guitar at '+AT()+', standing '+n+' metre'+(n===1?'':'s')+' from the amplifier.'}; });
S('17·elec2.s_load','17·elec2','ohms','a load to be padded',()=>{ const n=pk([8,600,90,180,450]), w=pk(WHO); return {v:Q(n),story:w+' measures the input of a recorder at '+AT()+': it shows '+n+' ohms.'}; });
