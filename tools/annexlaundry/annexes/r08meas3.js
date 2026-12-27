/* 8·meas3 How Do You Make Things Fit Without a Perfect Ruler? (measuring instruments, rung 8). Techniques: three-plate, six-contact,
   mistake-proofing, full-and-point, transfer, echo. Numbers only from the page: six ways for a body to move, one stopped by each
   contact (3 + 2 + 1); a plate drops into its pocket 2 ends × 2 faces = 4 ways, one right and three wrong; sound crosses steel at
   about 5,900 metres a second, and the echo goes there and back. Echo times other than the page's are made-up readings.
   No link: three-plate and full-and-point are arguments by cases and pass-or-refuse checks, not amounts; transfer reads only the
   difference from a known size, so in micrometres a link would hand its reading back unchanged, and in millimetres the sizes
   (50.012) are not small rationals. */
//@nl
const W3_r08meas3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* six-contact: each well-placed contact stops one of the six ways to move */
nl('8·meas3.free',{cite:'the six-contact technique',mk:()=>({}),
  say:(p,x,nm)=>'a solid body rests against '+nm+' well-placed contacts, pressed home, each stopping a different way it can move; give how many ways it still has to move',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=5?Q(6-n):null; },
  w:x=>{ const n=wh(x); return W3_r08meas3(Q(6-n),[['the contacts are counted as the ways left',n],['only the three slides are counted, not the three turns',3-n],['each contact is taken to stop two ways',6-2*n],['a contact is taken to stop nothing until all six are placed',6]]); },
  ln:(x,p,r)=>'6 − '+qs(x)+' = '+r});
/* mistake-proofing: a plate that drops in t ways end for end or turned, either face up, goes in 2t ways; all but one are wrong */
nl('8·meas3.wrongways',{cite:'the mistake-proofing technique',mk:()=>({}),
  say:(p,x,nm)=>'a plate drops into its pocket in '+nm+' positions end for end or turned, each with either face up; give how many wrong ways of loading it a pin set off the middle must refuse',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=12?Q(2*n-1):null; },
  w:x=>{ const n=wh(x); return W3_r08meas3(Q(2*n-1),[['the two faces are forgotten',n-1],['the right way is counted among the wrong',2*n],['the faces are added, not multiplied',n+1]]); },
  ln:(x,p,r)=>qs(x)+' × 2 faces − 1 right way = '+r});
sd('8·meas3.counts','8·meas3','contacts and pocket positions',()=>pick([1,2,3,4,5,2,4]));
//@st
/* echo: thickness = speed × time ÷ 2; 5,900 metres a second is 5.9 millimetres a microsecond */
T('8·meas3.echo','8·meas3','microseconds','millimetres','the echo technique',
  q=>qf(q.v)>=1&&qf(q.v)<=30&&nice(qm(q.v,Q(59,20)))?{}:null,
  ()=>'that is how long the echo of a click takes to come back from the inner face of a steel wall, sound crossing steel at about 5,900 metres a second: find the wall’s thickness in millimetres',
  (p,x)=>qm(x,Q(59,20)),
  (p,x)=>[[qm(x,Q(59,10)),'the time there and back is not halved'],[qm(x,Q(59,40)),'the time is halved twice'],[qm(x,Q(2950)),'the speed in metres a second is used with the microseconds and no change of unit']]);
//@src
S('8·meas3.s_echo','8·meas3','microseconds','an echo through a tank wall',()=>{ const n=pk([4,8,12,16,20]), w=pk(WHO); return {v:Q(n),story:w+' presses an echo probe on a steel tank at '+AT()+' and times the echo: '+n+' microseconds.'}; });
