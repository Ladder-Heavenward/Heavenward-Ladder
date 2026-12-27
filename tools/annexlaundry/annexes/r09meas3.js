/* 9·meas3 How Do Gauge Blocks Make a Length? (measuring instruments). Techniques: wringing, stack, comparator, gauge-limit,
   twenty-degree. Numbers only from the page: a wrung stack's length is the sum of the stated lengths (20 + 1.5 = 21.5); blocks of
   1.005, 1.01 to 1.49, 0.5 to 24.5 by halves, 25, 50, 75, 100; up to a tenth of a micrometre error a block; gauge tolerance about a
   tenth of the hole's (21 µm hole, gauges of 2), go plug with wear room (1 µm), band always passed 3 to 19; steel grows 11.5 millionths
   a degree, aluminium 23; 100 mm warmed 5 degrees grows 5.75 µm; aluminium on steel at 26 degrees reads long by 100 × 11.5 × 6
   millionths. Other lengths and warmths are made-up cases.
   No link: the stack technique's choice of blocks (it picks blocks digit by digit, not an amount; its error count is linked) and the
   comparator (master and difference are in hundred-thousandths of a millimetre, too fine for the web’s sizes). */
//@nl
const D_r09meas3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!qpos(v)||v.q>12||v.p>999||qe(v,r)||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* stack: each block can be out by up to a tenth of a micrometre, and the errors add along the stack */
nl('9·meas3.err',{cite:'the stack technique',mk:()=>({}),
  say:(p,x,nm)=>'a length is built from a stack of '+nm+' gauge blocks, each out by up to a tenth of a micrometre: give in micrometres how far out the stack can be',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=40?Q(n,10):null; },
  w:x=>D_r09meas3(Q(x.p,10),[['the errors are taken not to add, so the stack is out as one block',Q(1,10)],['each wrung join is given a tenth as well',Q(2*x.p-1,10)],['the error is taken as a whole micrometre a block',x]]),
  ln:(x,p,r)=>qs(x)+' × 1/10 = '+r});
/* gauge-limit: the band of holes always passed, the hole's tolerance less the wear room less a tenth of it for each gauge */
nl('9·meas3.band',{cite:'the gauge-limit technique',mk:()=>({w:pick([1,2])}),
  say:(p,x,nm)=>'a hole’s tolerance is '+nm+' micrometres; the go and no-go gauges each get a tolerance of a tenth of that, inside the hole’s limits, and the go gauge also gets '+p.w+' micrometre'+(p.w===1?'':'s')+' of wear room: give the width of the band of holes any good pair always passes, in micrometres',
  f:(x,p)=>{ const n=wh(x); return n&&n>=10&&n<=200&&n%5===0?Q(4*n/5-p.w):null; },
  w:(x,p)=>{ const n=x.p; return D_r09meas3(Q(4*n/5-p.w),[['the wear room is forgotten',Q(4*n/5)],['the gauges’ own tolerances are forgotten',Q(n-p.w)],['only one gauge’s tolerance is taken off',Q(9*n/10-p.w)]]); },
  ln:(x,p,r)=>qs(x)+' − '+p.w+' − 2 × '+qs(x)+'/10 = '+r});
sd('9·meas3.counts','9·meas3','blocks in a stack and tolerances in micrometres',()=>pick([pick([2,3,4,5,6]),pick([20,21,25,30,40,50])]));
//@st
/* wringing: a stack's length plus one more block wrung on, with no film to add */
T('9·meas3.wring','9·meas3','millimetres','millimetres','the wringing technique',
  q=>{ const b=q.sub==='aluminium'?null:pk([Q(3,2),Q(2),Q(5),Q(10),Q(25),Q(50)].filter(b=>(v=>nice(v)&&v.q<=12)(qa(q.v,b)))); return b&&qf(q.v)<=200?{b}:null; },
  p=>'that is the length of a stack of gauge blocks, and a block of '+qs(p.b)+' mm, its faces clean, is wrung onto it; each block’s stated length already counts one wringing film: find the new length in millimetres',
  (p,x)=>qa(x,p.b),
  (p,x)=>[[qa(x,qm(p.b,Q(2))),'the block is counted twice, once for its own film'],[p.b,'the stack is forgotten and only the new block counted'],[qa(x,qa(p.b,Q(1))),'a whole millimetre is added for the join']],{par:1});
/* twenty-degree: a block's length to how much it grows when warmed, length × growth a degree × degrees; the metal rides as q.sub */
T('9·meas3.warm','9·meas3','millimetres','micrometres','the twenty-degree technique',
  (q,c)=>{ const M=[['steel',Q(23,2000)],['aluminium',Q(23,1000)]], m=q.sub?M.find(a=>a[0]===q.sub):pk(M); if(!m||qf(q.v)>500) return null;
    const t=pk([1,2,4,5,6,8,10].filter(t=>(v=>nice(v)&&v.q<=12)(qm(q.v,qm(m[1],Q(t)))))); return t?{sub:m[0],g:m[1],t,dealt:!q.sub}:null; },
  p=>'that is the length of '+(p.sub==='steel'?'a steel gauge block':'an aluminium part')+' warmed '+p.t+' degree'+(p.t===1?'':'s')+' above twenty, and '+p.sub+' grows by '+(p.sub==='steel'?'11.5':'23')+' millionths of its length for each degree: find how much it grows, in micrometres',
  (p,x)=>qm(x,qm(p.g,Q(p.t))),
  (p,x)=>[[qm(x,p.g),'the degrees are left out'],[qm(x,qm(p.g,Q(p.t,1000))),'the growth is left in millimetres'],[qm(x,qm(p.sub==='steel'?Q(23,1000):Q(23,2000),Q(p.t))),'the other metal’s growth is used']]);
/* twenty-degree: an aluminium part checked against steel blocks away from twenty reads long by length × the difference of growths × degrees */
T('9·meas3.fix','9·meas3','millimetres','micrometres','the twenty-degree technique',
  q=>{ if(q.sub==='steel') return null; const t=pk([2,4,5,6,8,10].filter(t=>(v=>nice(v)&&v.q<=12)(qm(q.v,Q(23*t,2000))))); return t&&qf(q.v)<=500?{t}:null; },
  p=>'that is the length of an aluminium part checked against steel gauge blocks at '+(20+p.t)+' degrees; aluminium grows 23 millionths a degree and steel 11.5: find in micrometres how much to take off the reading to bring it back to twenty',
  (p,x)=>qm(x,Q(23*p.t,2000)),
  (p,x)=>[[qm(x,Q(23*p.t,1000)),'the aluminium’s whole growth is taken, as if the blocks did not grow'],[qm(x,Q(23*(20+p.t),2000)),'the whole temperature is used, not the degrees away from twenty'],[qm(x,Q(69*p.t,2000)),'the growths are added, not taken apart']]);
//@src
S('9·meas3.s_block','9·meas3','millimetres','a gauge block in the hand',()=>{ const n=pk([20,25,50,75,100]), m=pk(['steel','steel','aluminium']), w=pk(WHO); return {v:Q(n),sub:m,story:w+' picks up '+(m==='steel'?'a steel gauge block':'an aluminium part')+' at '+AT()+': it is '+n+' mm long.'}; });
