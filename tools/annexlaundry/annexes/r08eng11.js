/* 8·eng11 How Is Harm Made Hard to Happen? (engineering, rung 8). Techniques: band, remove-a-need, refuse, see-it.
   Numbers only from the page: a vapour that burns between 2 and 10 parts in 100 (made-up teaching values), middle 6, half-width 4;
   share = vapour over air × 100; a warning at a quarter of the low end; air is 21 parts in 100 oxygen; plugs 20 × 30 and 12 × 45 mm
   in sockets 20 × 32 and 12 × 47, one refusing feature for each wrong way; a tray of 8 hollows, parts left = 8 − parts fitted.
   Other low ends, flame needs (7 or 14 parts in 100), rates and counts are made-up cases. All techniques linked: the refuse
   technique's fit test is a yes or no, so it is linked by the count of wrong pairings a set of shapes must refuse. */
//@nl
const W_r08eng11=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* band: a detector sounds at a quarter of the low end of the burning band */
nl('8·eng11.alarm',{cite:'the band technique',mk:()=>({}),
  say:(p,x,nm)=>'a vapour mixed with air can burn only from '+nm+' parts in 100 up to its high end; give the share, in parts in 100, at which a gas detector should sound, a quarter of the low end',
  f:x=>qpos(x)&&qlt(x,Q(21))?qd(x,Q(4)):null,
  w:x=>W_r08eng11(qd(x,Q(4)),[['the alarm is set at half the low end',qd(x,Q(2))],['the low end is multiplied by four, not divided',qm(x,Q(4))],['the alarm is set at the low end itself, with no margin',x],['a quarter is taken off the low end, not a quarter of it',qsub(x,Q(1,4))]]),
  ln:(x,p,r)=>'alarm = low end ÷ 4 = '+qs(x)+' ÷ 4 = '+r});
/* band: a burning band from low to high, written round its middle as |c − m| ≤ h */
nl('8·eng11.middle',{cite:'the band technique',mk:()=>({h:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a vapour burns from '+nm+' parts in 100 up to that and '+(2*p.h)+' more; write the burning band as |c − m| ≤ '+p.h+' and give its middle m',
  f:(x,p)=>qpos(x)&&qlt(x,Q(200))?qa(x,Q(p.h)):null,
  w:(x,p)=>W_r08eng11(qa(x,Q(p.h)),[['the high end is given, not the middle',qa(x,Q(2*p.h))],['the half-width is given',Q(p.h)],['the width of the band is given',Q(2*p.h)],['the half-width is taken off the low end',qsub(x,Q(p.h))]]),
  ln:(x,p,r)=>'middle = low end + half-width = '+qs(x)+' + '+p.h+' = '+r});
/* remove-a-need: with air 21 parts in 100 oxygen, the share of a space that may be air is the flame's need over 21 */
nl('8·eng11.airshare',{cite:'the remove-a-need technique',mk:()=>({}),
  say:(p,x,nm)=>'a flame needs '+nm+' parts in 100 of oxygen, and air is 21 parts in 100 oxygen; the rest of a tank’s space is filled with nitrogen: give the largest share of the space that may be air',
  f:x=>{ if(!qpos(x)||!qlt(x,Q(21))) return null; const r=qd(x,Q(21)); return r.q<=12?r:null; },
  w:x=>{ const r=qd(x,Q(21)); return W_r08eng11(r,[['the share is turned upside down',qd(Q(21),x)],['the nitrogen’s share is given, not the air’s',qsub(Q(1),r)],['the need is taken as the share of air in 100',qd(x,Q(100))],['the need is multiplied by 21',qm(x,Q(21))]]); },
  ln:(x,p,r)=>'air share = need ÷ 21 = '+qs(x)+' ÷ 21 = '+r});
/* refuse: n connections, each with its own socket, leave n · (n − 1) wrong pairings, each needing a feature that refuses it */
nl('8·eng11.wrong',{cite:'the refuse technique',mk:()=>({}),
  say:(p,x,nm)=>'a machine has '+nm+' hoses, each with its own socket, and a plug in any other socket would do harm; give how many wrong pairings of plug and socket the shapes must refuse',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=30?Q(n*(n-1)):null; },
  w:x=>{ const n=wh(x); return W_r08eng11(Q(n*(n-1)),[['the right pairings are counted too',Q(n*n)],['a plug in a socket and the other plug in its socket are counted as one wrong way',Q(n*(n-1)/2)],['only one plug’s wrong sockets are counted',Q(n-1)],['one feature is taken to refuse each hose’s every wrong way',Q(n)]]); },
  ln:(x,p,r)=>{ const n=wh(x); return 'wrong pairings = '+n+' × ('+n+' − 1) = '+r; }});
/* see-it: parts left = hollows − parts fitted; the job may not close until it is 0 */
nl('8·eng11.left',{cite:'the see-it technique',mk:()=>({k:rint(1,7)}),
  say:(p,x,nm)=>'a kitting tray has '+nm+' hollows, one for each part of a job, and '+(p.k===1?'1 part has':p.k+' parts have')+' been fitted; give the parts still left, which must be 0 before the job may close',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>p.k&&n<=60?Q(n-p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W_r08eng11(Q(n-p.k),[['the parts fitted are given',Q(p.k)],['the parts fitted are added to the hollows',Q(n+p.k)],['one hollow too many is counted as filled',Q(n-p.k-1)],['the hollows are given',Q(n)]]); },
  ln:(x,p,r)=>'parts left = '+qs(x)+' − '+p.k+' = '+r});
sd('8·eng11.counts','8·eng11','burning limits, flame needs and counts of hoses and hollows',()=>pick([pick([2,3,6,7,12,14]),pick([3,4,5,6]),pick([8,10,12,16])]));
//@st
const V_r08eng11=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||qf(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* band: litres a minute of fresh air to the vapour's share in parts in 100, vapour over air × 100 */
T('8·eng11.share','8·eng11','litres a minute','percent','the band technique',
  (q,c)=>{ const v=pk([1,2,3,4,5,6,8,10].filter(v=>{ const s=qd(Q(100*v),q.v); return nice(s)&&qf(s)>=1/12&&qf(s)<=50; })); return v?{v}:null; },
  p=>'that is the fresh air a fan blows through a workshop, and a thinner gives off '+p.v+' litre'+(p.v===1?'':'s')+' of vapour a minute into it; the vapour’s share is the vapour over the air, times 100: find the share in percent, parts in 100',
  (p,x)=>qd(Q(100*p.v),x),
  (p,x)=>V_r08eng11(qd(Q(100*p.v),x),[[qd(qm(x,Q(100)),Q(p.v)),'the air is put over the vapour'],[qd(Q(p.v),x),'the times 100 is left out'],[qd(Q(100*p.v),qa(x,Q(p.v))),'the vapour is counted into the air as well'],[qm(qd(Q(100*p.v),x),Q(4)),'the share is multiplied by four, as for the warning']]));
/* band: litres a minute of vapour to the least fresh air, keeping the share at a quarter of the low end */
T('8·eng11.air','8·eng11','litres a minute','litres a minute','the band technique',
  (q,c)=>{ const L=pk([2,3,4,5,6].filter(L=>{ const a=qd(qm(q.v,Q(400)),Q(L)); return nice(a)&&qf(a)<=60000&&qf(q.v)<=100; })); return L?{L}:null; },
  p=>'that is the vapour a liquid gives off in a room, and in this case its mix with air burns from '+p.L+' parts in 100 upward; for a wide margin the share, vapour over air times 100, is to be kept to a quarter of the low end: find the least fresh air to blow through, in litres a minute',
  (p,x)=>qd(qm(x,Q(400)),Q(p.L)),
  (p,x)=>V_r08eng11(qd(qm(x,Q(400)),Q(p.L)),[[qd(qm(x,Q(100)),Q(p.L)),'the share is kept just at the low end, with no margin'],[qd(qm(x,Q(4)),Q(p.L)),'the times 100 is left out'],[qd(qm(x,Q(25*p.L)),Q(1)),'the low end is multiplied in, not divided'],[qd(qm(x,Q(200)),Q(p.L)),'the margin is taken as half the low end']]));
/* remove-a-need: litres of vapour space to the least nitrogen, the air share at most the flame's need over 21 */
T('8·eng11.inert','8·eng11','litres','litres','the remove-a-need technique',
  (q,c)=>{ const n=pk([7,14].filter(n=>nice(qm(q.v,Q(21-n,21)))&&qf(q.v)<=90000)); return n?{n}:null; },
  p=>'that is the vapour space above a liquid in a tank, to be filled with air and nitrogen, a gas that does not burn; air is 21 parts in 100 oxygen and a flame in this case needs '+p.n+', so at most '+qs(Q(p.n,21))+' of the space may be air: find the least nitrogen, in litres',
  (p,x)=>qm(x,Q(21-p.n,21)),
  (p,x)=>V_r08eng11(qm(x,Q(21-p.n,21)),[[qm(x,Q(p.n,21)),'the air is given, not the nitrogen'],[qm(x,Q(p.n,100)),'the flame’s need is taken as the share that may be air'],[qm(x,Q(100-p.n,100)),'the need is taken off 100, as if air were all oxygen'],[x,'the whole space is filled with nitrogen']]));
//@src
S('8·eng11.s_fan','8·eng11','litres a minute','fresh air through a workshop',()=>{ const n=pk([200,400,500,800,1000,2000]), w=pk(WHO); return {v:Q(n),story:w+' sets the fan of a workshop at '+AT()+' to blow '+n.toLocaleString('en-US')+' litres of fresh air a minute.'}; });
S('8·eng11.s_tank','8·eng11','litres','the space above a tank’s liquid',()=>{ const n=pk([300,600,900,1200,1500,3000]), w=pk(WHO); return {v:Q(n),story:w+' works out the empty space above the fuel in a tank at '+AT()+': '+n.toLocaleString('en-US')+' litres.'}; });
