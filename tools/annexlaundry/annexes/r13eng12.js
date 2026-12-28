/* 13·eng12 How Does Motion Make a Current? (engineering, rung 13). Techniques: rate-of-change, generator, push-back, speed-reading.
   Numbers only from the page: 200 turns, 0 to 0.002 Wb in 0.1 s to 4 V, out in 0.2 s to −2 V; a bicycle generator of 200 turns, the
   field swinging 0.0003 Wb each way, a change of 0.0006 Wb a half turn, 20 turns a second to 4.8 V and 5 to 1.2 V; a lamp of 3 W on a
   handle moving 1.2 m a second, 2.5 N, and 12 W at 2.4 m a second, 5 N; a speed generator of 0.002 V a turn a minute, 3 V to 1500 turns
   a minute. Other turns, fields, times, speeds and constants are cases.
   All techniques linked. The field through a coil is carried in milliwebers, a new unit: no unit of the web means magnetic flux, and
   0.002 Wb is no amount the walk can show in webers; it leads out to volts by the rate-of-change link, and back from them. */
//@st
const SI_r13eng12=(v,e,lo,hi)=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(let E=lo;E<=hi;E+=3){ const k=e-E+1; let n=v.p, d=v.q; if(k>=0) n*=Math.pow(10,k); else d*=Math.pow(10,-k); if(n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const OK_r13eng12=(v,u)=>u?SI_r13eng12(v,...u):(!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=60000);
const V3_r13eng12=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r13eng12(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const V_r13eng12=[0,-9,9], N_r13eng12=[0,-6,9];
const D_r13eng12=v=>{ const f=v.p/v.q, s=String(+f.toFixed(4)); return Math.abs(+s-f)<1e-12?s:qs(v); };
SING['milliwebers']='milliweber';
/* rate-of-change: the field built up through each turn to the coil's voltage, turns times the change over the time */
const F_r13eng12_rate=(p,x)=>qd(qm(Q(p.N,1000),x),p.t);
T('13·eng12.rate','13·eng12','milliwebers','volts','the rate-of-change technique',
  q=>{ const cs=[]; [200,100,500,50,400].forEach(N=>[Q(1,10),Q(1,5),Q(1,20),Q(1,2),Q(1,4)].forEach(t=>{ const p={N,t}; if(qf(q.v)<=50&&OK_r13eng12(F_r13eng12_rate(p,q.v),V_r13eng12)) cs.push(p); })); return cs.length?pk(cs):null; },
  p=>'that is the field through each turn of a coil, built up steadily from nothing over '+D_r13eng12(p.t)+' s as a magnet is pushed in; the coil has '+p.N+' turns, each turn getting a voltage equal to the rate the field changes, and a weber a second is a volt: find the coil’s voltage while the magnet moves, in volts',
  F_r13eng12_rate,
  (p,x)=>V3_r13eng12(F_r13eng12_rate(p,x),[[qm(Q(p.N,1000),x),'the field is used, not its rate of change: V = NΦ'],[qd(qm(Q(1,1000),x),p.t),'the turns are left out'],[qd(qm(Q(p.N),x),p.t),'the milliwebers are taken as webers'],[qm(qm(Q(p.N,1000),x),p.t),'the change is multiplied by the time, not divided']],V_r13eng12));
/* generator: spin rate to average voltage, turns × the change of field in a half turn (twice the peak) over a half turn's time */
const F_r13eng12_gen=(p,x)=>qm(qm(Q(p.N),qm(Q(2),p.f)),qm(Q(2,60),x));
T('13·eng12.gen','13·eng12','turns a minute','volts','the generator technique',
  q=>{ const cs=[]; [[200,Q(3,10000),'0.0003'],[100,Q(1,2000),'0.0005'],[200,Q(1,1000),'0.001'],[400,Q(1,5000),'0.0002'],[500,Q(1,10000),'0.0001']].forEach(([N,f,t])=>{ const p={N,f,t}; if(qf(q.v)<=6000&&OK_r13eng12(F_r13eng12_gen(p,q.v),V_r13eng12)) cs.push(p); }); return cs.length?pk(cs):null; },
  p=>'that is how fast a magnet spins inside a coil of '+p.N+' turns, and in each half turn the field through the coil swings from '+p.t+' Wb one way to '+p.t+' Wb the other, each half turn taking 30 ÷ the turns a minute seconds: find the average voltage over a half turn, in volts',
  F_r13eng12_gen,
  (p,x)=>V3_r13eng12(F_r13eng12_gen(p,x),[[qm(qm(Q(p.N),qm(Q(1,60),x)),qm(Q(2),p.f)),'a whole turn’s time is used, not a half turn’s'],[qm(qm(Q(p.N),qm(Q(2,60),x)),p.f),'the change is taken as the field one way, not the swing between both'],[qm(qm(Q(2,60),x),qm(Q(2),p.f)),'the turns are left out'],[qm(qm(Q(p.N),qm(Q(2),x)),qm(Q(2),p.f)),'the turns a minute are taken as turns a second']],V_r13eng12));
/* push-back: the power a generator delivers to the drag on what drives it, the power over the speed */
T('13·eng12.drag','13·eng12','watts','newtons','the push-back technique',
  q=>{ const v=pk([[Q(6,5),'a hand generator’s handle moving 1.2'],[Q(12,5),'a hand generator’s handle moving 2.4'],[Q(3,5),'a hand generator’s handle moving 0.6'],[Q(5),'a bicycle tyre turning a lamp generator at 5'],[Q(2),'a hand generator’s handle moving 2']].filter(v=>qf(q.v)<=5000&&OK_r13eng12(qd(q.v,v[0]),N_r13eng12))); return v?{v:v[0],t:v[1]}:null; },
  p=>'that is the electrical power drawn from '+p.t+' metres a second; the drag on the driver times its speed supplies the power drawn: find the drag, in newtons',
  (p,x)=>qd(x,p.v),
  (p,x)=>V3_r13eng12(qd(x,p.v),[[qm(x,p.v),'the power is multiplied by the speed'],[qd(p.v,x),'the speed is divided by the power'],[x,'the drag is taken as the power']],N_r13eng12));
/* speed-reading: a speed generator's voltage to the speed, the voltage over its constant */
T('13·eng12.speed','13·eng12','volts','turns a minute','the speed-reading technique',
  q=>{ const k=pk([[500,'0.002'],[200,'0.005'],[100,'0.01'],[250,'0.004']].filter(k=>qf(q.v)<=60&&OK_r13eng12(qm(q.v,Q(k[0]))))); return k?{k:k[0],t:k[1]}:null; },
  p=>'that is the reading of a small speed generator on a lathe’s spindle, driving almost no current, whose voltage grows in step with the speed at '+p.t+' volts for each turn a minute: find the spindle speed, in turns a minute',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V3_r13eng12(qm(x,Q(p.k)),[[qd(x,Q(p.k)),'the voltage is multiplied by the constant'],[qm(x,Q(p.k,60)),'the speed is given in turns a second'],[qm(x,Q(p.k,10)),'the constant is read ten times too big']]));
//@src
S('13·eng12.s_magnet','13·eng12','milliwebers','a magnet pushed into a coil',()=>{ const n=pk([1,2,3,4,5]), w=pk(WHO); return {v:Q(n),story:w+' pushes a bar magnet into a coil at '+AT()+': once inside, '+n+' milliweber'+(n===1?'':'s')+' of its field pass through each turn.'}; });
S('13·eng12.s_wheel','13·eng12','turns a minute','a bicycle lamp’s generator',()=>{ const n=pk([300,600,900,1200,1500]), w=pk(WHO); return {v:Q(n),story:w+' rides a bicycle with a tyre-driven lamp generator at '+AT()+': its magnet spins '+n.toLocaleString('en-US')+' turns a minute.'}; });
