/* 9·meas4 How Do You Measure an Angle in a Workshop? (measuring instruments). Techniques: copying, dial-bevel, height-bar,
   steep-angle, angle-block, crank-degree, closing. Numbers only from the page: a dial bevel's near-match scale reads 5 minutes a
   line (line 7: 35 minutes), and the dial reads the angle or the one that makes it up to 180°; steep angles set by their partner to
   90°; wedges add, and one turned end for end is taken away (45 + 5 + 3 − 1 = 52); forty crank turns make one turn of the work, so
   one crank turn is 9°; eight 45° steps round a full turn, readings adding to +8 seconds, mean +1, the block's own error.
   No link: copying (no number is read), and the height-bar table (its ratios are sines, read from a printed table to five places). */
//@nl
const D_r09meas4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!qpos(v)||v.q>12||v.p>999||qe(v,r)||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* dial-bevel: the minutes past the whole degree are five times the number of the matching line */
nl('9·meas4.vern',{cite:'the dial-bevel technique',mk:()=>({}),
  say:(p,x,nm)=>'on a dial bevel’s near-match scale, each division 5 minutes short of two dial degrees, line '+nm+' on the half toward which the numbers grow sits exactly on a dial line: give the minutes to add to the whole degrees',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=11?Q(5*n):null; },
  w:x=>D_r09meas4(Q(5*x.p),[['each line is taken as one minute',x],['each line is taken as 10 minutes, as if each dial line were a degree',Q(10*x.p)],['the line is read on the other half of the scale',Q(5*(12-x.p))],['the line number is taken off 60',Q(60-x.p)]]),
  ln:(x,p,r)=>'5 × '+qs(x)+' = '+r});
/* dial-bevel: the dial reads both the angle and the one that makes it up to 180° */
nl('9·meas4.other',{cite:'the dial-bevel technique',mk:()=>({}),
  say:(p,x,nm)=>'a dial bevel reads '+nm+' degrees, but the eye sees that the work has the other angle the blade makes with the stock: give that angle in degrees',
  f:x=>qpos(x)&&x.q<=2&&qlt(Q(4),x)&&qlt(x,Q(90))?qsub(Q(180),x):null,
  w:x=>D_r09meas4(qsub(Q(180),x),[['the angle is made up to 90° instead of 180°',qsub(Q(90),x)],['the reading is taken as it stands',x],['the angle is made up to a full turn',qsub(Q(360),x)]]),
  ln:(x,p,r)=>'180 − '+qs(x)+' = '+r});
/* steep-angle: a steep angle is set by its partner to 90° */
nl('9·meas4.partner',{cite:'the steep-angle technique',mk:()=>({}),
  say:(p,x,nm)=>'a face must be set at '+nm+' degrees, too steep for a height bar, so it is set by its partner, standing the part on its other face: give the angle the bar is set to, in degrees',
  f:x=>qpos(x)&&x.q<=2&&qlt(Q(45),x)&&qlt(x,Q(90))?qsub(Q(90),x):null,
  w:x=>D_r09meas4(qsub(Q(90),x),[['the partner is taken to 180°',qsub(Q(180),x)],['the angle is halved',qd(x,Q(2))],['the partner is taken to 45°',qsub(x,Q(45))]]),
  ln:(x,p,r)=>'90 − '+qs(x)+' = '+r});
/* angle-block: a wedge of k degrees turned end for end is taken away instead of added */
nl('9·meas4.turn',{cite:'the angle-block technique',mk:()=>({k:pick([1,3,5])}),
  say:(p,x,nm)=>'a stack of angle blocks, every plus sign at one end, makes '+nm+' degrees; its '+p.k+' degree wedge is then turned end for end: give the angle the stack makes now, in degrees',
  f:(x,p)=>{ const n=wh(x); return n&&n>2*p.k&&n<=99?Q(n-2*p.k):null; },
  w:(x,p)=>D_r09meas4(Q(x.p-2*p.k),[['the turned wedge is taken out, not taken away',Q(x.p-p.k)],['turning a wedge is taken to change nothing',x],['the turned wedge is added again',Q(x.p+p.k)]]),
  ln:(x,p,r)=>qs(x)+' − 2 × '+p.k+' = '+r});
/* closing: the readings round a full turn add to n times the reference's own error */
nl('9·meas4.close',{cite:'the closing technique',mk:()=>({n:pick([[8,45],[6,60],[12,30],[4,90]])}),
  say:(p,x,nm)=>'a dividing head turns '+p.n[0]+' steps of '+p.n[1]+'° round a full turn, each compared with the same '+p.n[1]+'° angle block, and the readings, step less block, add to '+nm+' seconds: give in seconds how far the block falls short of '+p.n[1]+'°',
  f:(x,p)=>{ const v=qd(x,Q(p.n[0])); return qpos(x)&&x.q===1&&x.p<=120&&v.q<=12?v:null; },
  w:(x,p)=>D_r09meas4(qd(x,Q(p.n[0])),[['the sum is taken as the block’s error',x],['the sum is taken as the head’s error, leaving the block true',Q(0)],['the sum is shared over the 360 degrees',qd(x,Q(360))],['the sum is shared over one step too many',qd(x,Q(p.n[0]+1))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.n[0]+' = '+r});
sd('9·meas4.counts','9·meas4','lines, angles and sums of readings',()=>pick([pick([1,2,3,5,7,9]),pick([35,52,55,60,70,80]),pick([8,12,16,24])]));
//@st
/* crank-degree: an angle in degrees to crank turns of a forty to one dividing head, 9° a turn */
T('9·meas4.crank','9·meas4','degrees of angle','turns','the crank-degree technique',
  q=>q.v.q<=4&&qf(q.v)>0&&qf(q.v)<=360&&(v=>nice(v)&&v.q<=12)(qd(q.v,Q(9)))?{}:null,
  ()=>'that is an angle to be turned on a dividing head whose worm takes forty turns of the crank to one turn of the work, so one crank turn is 9°: find the crank turns',
  (p,x)=>qd(x,Q(9)),
  (p,x)=>[[qd(x,Q(40)),'each crank turn is taken to be 40°'],[qm(x,Q(9)),'the angle is multiplied by 9'],[qd(x,Q(360)),'the angle is taken as a share of a whole turn of the work']]);
//@src
S('9·meas4.s_slot','9·meas4','degrees of angle','an angle to set on a dividing head',()=>{ const n=pk([Q(18),Q(27),Q(45),Q(47,2),Q(60),Q(36),Q(90)]), w=pk(WHO); return {v:n,story:w+' must cut a slot round from a drilled hole at '+AT()+': '+qs(n)+' degrees round.'}; });
