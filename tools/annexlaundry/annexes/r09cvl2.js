/* 9·cvl2 How Does Plumbing Keep Clean Water Clean? (civil engineering, rung 9). Techniques: clear-drop, seal, joint, valve, mixing,
   lift-and-drop, gentle-fall. Numbers only from the page: clear drop at least twice the bore and never less than about 25 mm (a 15 mm
   bore, 30 mm); water 1,000 kg a cubic metre, 10 newtons a kilogram, a 50 mm seal standing 500 N/m²; 1.8 mm of thread a turn, three
   quarters of a turn; a leakage class of a hundredth of a percent (20 litres a second open, 0.002 shut); hot 60 and cold 10 degrees,
   40 wanted; a pole with arms 1 m and 3 m, 300 N; a fall of 1 in 1,000, shafts 50 m apart, ground 3 m lower, 20 m deep.
   Other bores, seals, threads, classes, flows, arms and spacings are made-up cases. No new units. All techniques linked. */
//@st
const qsub_r09cvl2=(a,b)=>qa(a,qn(b)), F_r09cvl2=a=>a.p/a.q;
const V_r09cvl2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q>12||F_r09cvl2(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* clear-drop: a spout's bore to the least clear drop, twice the bore and never under 25 mm */
T('9·cvl2.drop','9·cvl2','millimetres','millimetres','the clear-drop technique',
  (q,c)=>F_r09cvl2(q.v)>=5&&F_r09cvl2(q.v)<=60&&q.v.q<=4?{}:null,
  ()=>'that is the bore of a tap’s spout over a basin; the clear drop of open air from the spout’s end down to the spill level must be at least twice the bore, and never less than about 25 mm: find the least clear drop, in millimetres',
  (p,x)=>F_r09cvl2(x)*2>=25?qm(x,Q(2)):Q(25),
  (p,x)=>{ const r=F_r09cvl2(x)*2>=25?qm(x,Q(2)):Q(25); return V_r09cvl2(r,[[x,'the bore itself is taken as the drop'],[qm(x,Q(2)),'the floor of 25 mm is forgotten'],[Q(25),'25 mm is taken as always enough'],[qa(x,Q(25)),'the bore is added to the 25 mm'],[qm(x,Q(4)),'twice the bore is counted on each side']]); });
/* seal: a trap's seal depth to the most pull it stands, a water column that tall: 1000 × 10 × depth */
T('9·cvl2.seal','9·cvl2','millimetres','kilopascals','the seal technique',
  q=>nice(qd(q.v,Q(100)))&&F_r09cvl2(q.v)<=500?{}:null,
  ()=>'that is the seal depth of a trap under a basin; water is 1,000 kg a cubic metre and weighs 10 newtons a kilogram, and the trap holds while the pull across it is less than the pressure of a water column that tall: find the most pull it stands, in kilopascals',
  (p,x)=>qd(x,Q(100)),
  (p,x)=>V_r09cvl2(qd(x,Q(100)),[[qm(x,Q(10)),'the millimetres are taken as metres'],[qd(x,Q(1000)),'the 10 newtons a kilogram is left out'],[qd(x,Q(10)),'the depth is taken in centimetres'],[x,'the depth in millimetres is taken as the kilopascals']]));
/* joint: turns past hand-tight to how far the squeeze ring is pressed, the thread's travel a turn */
const PITCH_r09cvl2=[[Q(9,5),'1.8'],[Q(1),'1'],[Q(3,2),'1.5'],[Q(2),'2'],[Q(1,2),'0.5'],[Q(5,4),'1.25'],[Q(3,4),'0.75']];
T('9·cvl2.squeeze','9·cvl2','turns','millimetres','the joint technique',
  q=>{ const i=pk([0,1,2,3,4,5,6].filter(i=>nice(qm(q.v,PITCH_r09cvl2[i][0]))&&F_r09cvl2(q.v)<=4)); return i==null?null:{i}; },
  p=>'that is how far a nut is turned past hand-tight on a squeeze-ring joint, and each whole turn moves it '+PITCH_r09cvl2[p.i][1]+' mm along the thread: find how far the ring is pressed, in millimetres',
  (p,x)=>qm(x,PITCH_r09cvl2[p.i][0]),
  (p,x)=>{ const t=PITCH_r09cvl2[p.i][0]; return V_r09cvl2(qm(x,t),[[x,'each turn is taken as one millimetre'],[qd(x,t),'the turns are divided by the thread’s travel'],[qm(qa(x,Q(1)),t),'the turn to hand-tight is counted too'],[t,'one whole turn is taken, whatever the fraction']]); });
/* valve: a valve's full flow to the most it may leak shut in a day, by its leakage class (a share of the full flow) */
const LEAK_r09cvl2=[[Q(1,10000),'a hundredth of a percent'],[Q(1,1000),'a tenth of a percent'],[Q(1,200),'half a percent']];
T('9·cvl2.leak','9·cvl2','litres a minute','litres a day','the valve technique',
  q=>{ const i=pk([0,1,2].filter(i=>{ const v=qm(qm(q.v,LEAK_r09cvl2[i][0]),Q(1440)); return nice(v)&&F_r09cvl2(v)>=1&&F_r09cvl2(v)<=9000; })); return i==null?null:{i}; },
  p=>'that is the flow a valve passes fully open, and its leakage class lets it pass at most '+LEAK_r09cvl2[p.i][1]+' of that when shut; a day is 1,440 minutes: find the most it may leak shut in a day, in litres',
  (p,x)=>qm(qm(x,LEAK_r09cvl2[p.i][0]),Q(1440)),
  (p,x)=>{ const s=LEAK_r09cvl2[p.i][0]; return V_r09cvl2(qm(qm(x,s),Q(1440)),[[qm(qm(x,s),Q(60)),'an hour is taken for the day'],[qm(qm(x,s),Q(144000)),'the percent is read as a plain share'],[qm(qm(x,s),Q(24)),'the hours of the day are counted, not the minutes'],[qm(qm(x,s),Q(86400)),'the day is counted in seconds, though the flow is a minute’s'],[qm(x,Q(1440)),'the leakage class is left out'],[qm(x,s),'a minute’s leak is given for the day']]); });
/* mixing: a shower's whole flow to its hot flow, the hot share (T − 10) ÷ (60 − 10) */
T('9·cvl2.hot','9·cvl2','litres a minute','litres a minute','the mixing technique',
  q=>{ const T0=pk([20,25,30,35,40,45].filter(T0=>nice(qm(q.v,Q(T0-10,50)))&&F_r09cvl2(q.v)<=60)); return T0?{T0}:null; },
  p=>'that is the whole flow of a shower that mixes hot water at 60 degrees with cold at 10 to give '+p.T0+' degrees, the mix being the mean of the two weighted by their flows: find the hot flow, in litres a minute',
  (p,x)=>qm(x,Q(p.T0-10,50)),
  (p,x)=>V_r09cvl2(qm(x,Q(p.T0-10,50)),[[qm(x,Q(60-p.T0,50)),'the cold flow is given, not the hot'],[qm(x,Q(1,2)),'the hot and cold are taken in equal shares'],[qm(x,Q(p.T0,60)),'the wanted temperature is put over the hot one']]));
/* mixing: a hot flow with c litres a minute of cold to the mixed temperature, the flow-weighted mean */
T('9·cvl2.mix','9·cvl2','litres a minute','degrees','the mixing technique',
  (q,c)=>{ if(F_r09cvl2(q.v)>60) return null; const k=pk([1,2,3,4,5,6,8,10,12,15,20].filter(k=>nice(qd(qa(qm(q.v,Q(60)),Q(10*k)),qa(q.v,Q(k)))))); return k?{k}:null; },
  p=>'that is the hot flow into a shower, at 60 degrees, joined by '+p.k+' litre'+(p.k===1?'':'s')+' a minute of cold at 10 degrees: find the temperature of the mix, in degrees',
  (p,x)=>qd(qa(qm(x,Q(60)),Q(10*p.k)),qa(x,Q(p.k))),
  (p,x)=>V_r09cvl2(qd(qa(qm(x,Q(60)),Q(10*p.k)),qa(x,Q(p.k))),[[Q(35),'the plain mean of the two temperatures is taken'],[qd(qa(qm(x,Q(10)),Q(60*p.k)),qa(x,Q(p.k))),'the hot and cold flows are swapped'],[qd(qa(qm(x,Q(60)),Q(10*p.k)),x),'the sum is divided by the hot flow alone'],[qd(qa(qm(x,Q(60)),Q(10*p.k)),Q(2)),'the sum is halved, not divided by the whole flow'],[Q(60),'the small cold flow is taken to change nothing'],[qd(qa(qm(x,Q(60)),Q(10*p.k)),Q(p.k)),'the sum is divided by the cold flow alone']]));
/* lift-and-drop: a pipe's weight to the pull that holds it on a pole, weight × its arm = pull × the other arm */
const ARM_r09cvl2=[[1,3],[1,2],[1,4],[2,3],[2,5]];
T('9·cvl2.pole','9·cvl2','newtons','newtons','the lift-and-drop technique',
  q=>{ const i=pk([0,1,2,3,4].filter(i=>nice(qm(q.v,Q(ARM_r09cvl2[i][0],ARM_r09cvl2[i][1])))&&F_r09cvl2(q.v)<=20000)); return i==null?null:{a:ARM_r09cvl2[i][0],b:ARM_r09cvl2[i][1]}; },
  p=>'that is the weight of a drilling pipe and its bit, hung '+p.a+' m from the post of a long pole, and the pull is made '+p.b+' m out on the other side; the pole balances when weight times distance from the post is the same both sides: find the pull, in newtons',
  (p,x)=>qm(x,Q(p.a,p.b)),
  (p,x)=>V_r09cvl2(qm(x,Q(p.a,p.b)),[[qm(x,Q(p.b,p.a)),'the two arms are swapped'],[x,'the pole is taken to give no advantage'],[qm(x,Q(p.a,p.a+p.b)),'the pole’s whole length is used for the pull’s arm']]));
/* gentle-fall: the distance between shafts to the fall over that piece, 1 in 1,000, in centimetres */
T('9·cvl2.fall','9·cvl2','metres','centimetres','the gentle-fall technique',
  q=>nice(qd(q.v,Q(10)))&&F_r09cvl2(q.v)>=10&&F_r09cvl2(q.v)<=2000?{}:null,
  ()=>'that is the distance between two shafts of a tunnel that must fall about 1 m in every 1,000 m: find how much lower the piece between them must end, in centimetres',
  (p,x)=>qd(x,Q(10)),
  (p,x)=>V_r09cvl2(qd(x,Q(10)),[[qd(x,Q(1000)),'the fall is left in metres'],[x,'the fall is worked in millimetres and called centimetres'],[qd(x,Q(100)),'a metre is taken as 10 centimetres'],[qd(x,Q(5)),'the fall is counted twice, once at each shaft'],[qd(x,Q(20)),'the fall is shared between the two shafts']]));
/* gentle-fall: the last shaft's depth to the next one's, less how much lower its ground stands, plus the fall over the spacing */
T('9·cvl2.shaft','9·cvl2','metres','metres','the gentle-fall technique',
  (q,c)=>{ const L=pk([100,200,250,500]), d=pk([1,2,3,4,5]); if(F_r09cvl2(q.v)>60||F_r09cvl2(q.v)<d+2||q.v.q>4) return null; return {L,d}; },
  p=>'that is the depth of one shaft of a tunnel that must fall 1 m in every 1,000 m; the next shaft stands '+p.L+' m on, where the ground is '+p.d+' m lower by a levelled line: find how deep the next shaft must be dug, in metres',
  (p,x)=>qa(qsub_r09cvl2(x,Q(p.d)),Q(p.L,1000)),
  (p,x)=>V_r09cvl2(qa(qsub_r09cvl2(x,Q(p.d)),Q(p.L,1000)),[[qa(qa(x,Q(p.d)),Q(p.L,1000)),'the lower ground is added, not taken off'],[qsub_r09cvl2(qsub_r09cvl2(x,Q(p.d)),Q(p.L,1000)),'the fall is taken off, not added'],[qsub_r09cvl2(x,Q(p.d)),'the fall is forgotten']]),{par:1});
//@src
S('9·cvl2.s_shower','9·cvl2','litres a minute','a shower’s flow',()=>{ const n=pk([5,6,8,10,12,15]), w=pk(WHO); return {v:Q(n),story:w+' times a shower at '+AT()+': it gives '+n+' litres a minute.'}; });
S('9·cvl2.s_valve','9·cvl2','litres a minute','a valve fully open',()=>{ const n=pk([60,120,300,600,1200]), w=pk(WHO); return {v:Q(n),story:w+' reads from a maker’s sheet at '+AT()+' that a valve passes '+n.toLocaleString('en-US')+' litres a minute fully open.'}; });
S('9·cvl2.s_bore','9·cvl2','newtons','a drilling pipe and bit',()=>{ const n=pk([200,300,450,600,900]), w=pk(WHO); return {v:Q(n),story:w+' weighs a steel drilling pipe with its bit at '+AT()+': '+n+' newtons.'}; });
