/* 40·comp18 How Does a Chip Keep Programs in Their Own Rooms? (operating systems, rung 40). Techniques: segment, window,
   copy-at-write, trap-and-act, rights-table, levels.
   Numbers only from the page: address = base × 16 + offset (1234 and 0010 give 12350, as do 1235 and 0000: raise the base by one,
   lower the offset by sixteen); a ring of eight windows holds seven calls, a chain ten deep spills three, a call moves window w
   to the remainder of (w + 1) ÷ 8; 1000 pages shared, 30 written, 970 copies saved; a table of people against things, cut into
   jobs; a level is a rung with a set of projects. The small bases, offsets and counts in the links are made-up cases, written
   as plain numbers, not in sixteens.
   No stations: the page's only amounts with units are 65,536 bytes and a million, too many figures for the walk's display.
   No link: trap-and-act compares two sets of instructions, a yes or no, not an amount. */
//@nl
const W_r40comp18=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&r.p*q.q===q.p*r.q)||o.some(z=>z[1].p*q.q===q.p*z[1].q)) continue; o.push([why,q]); } return o.slice(0,3); };
/* segment: the base shifted one digit in sixteens, then the offset added */
nl('40·comp18.addr',{cite:'the segment technique',mk:()=>({o:pick([1,2,3,5,7,9,10,12,15])}),
  say:(p,x,nm)=>'a chip makes an address from a base of '+nm+', shifted four places in twos, and an offset of '+p.o+'; give the address, as a plain number',
  f:(x,p)=>{ const b=wh(x); return b!==null&&b>=1&&16*b+p.o<=999?Q(16*b+p.o):null; },
  w:(x,p)=>{ const b=wh(x); return W_r40comp18(Q(16*b+p.o),[['the base is not shifted',b+p.o],['the offset is shifted with the base',16*(b+p.o)],['the base is shifted one place in tens',10*b+p.o],['the base is shifted four places in sixteens, not in twos',65536*b+p.o]]); },
  ln:(x,p,r)=>qs(x)+' × 16 + '+p.o+' = '+r});
/* segment: raising the base by k and lowering the offset by 16k names the same cell */
nl('40·comp18.pair',{cite:'the segment technique',mk:()=>({k:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a cell is named by some base and the offset '+nm+'; the base is raised by '+p.k+'; give the offset that names the same cell',
  f:(x,p)=>{ const o=wh(x); return o!==null&&o>16*p.k&&o<=999?Q(o-16*p.k):null; },
  w:(x,p)=>{ const o=wh(x); return W_r40comp18(Q(o-16*p.k),[['the offset is lowered by the same as the base was raised',o-p.k],['the offset is raised, not lowered',o+16*p.k],['the offset is lowered by sixteen once, whatever the rise',o-16]]); },
  ln:(x,p,r)=>qs(x)+' − 16 × '+p.k+' = '+r});
/* window: k windows hold k − 1 nested calls, each call deeper spills the oldest window */
nl('40·comp18.spill',{cite:'the window technique',mk:()=>({k:pick([4,6,8,16])}),
  say:(p,x,nm)=>'a chip keeps a ring of '+p.k+' register windows, one kept back as a guard, and a chain of calls goes '+nm+' deep; give how many windows it spills to memory on the way down',
  f:(x,p)=>{ const d=wh(x); return d!==null&&d>=p.k&&d<=999?Q(d-p.k+1):null; },
  w:(x,p)=>{ const d=wh(x); return W_r40comp18(Q(d-p.k+1),[['the guard window is forgotten, so the ring is taken to hold '+p.k+' calls',d-p.k],['every call is taken to spill',d],['a spill is counted both ways, down and up',2*(d-p.k+1)]]); },
  ln:(x,p,r)=>qs(x)+' − ('+p.k+' − 1) = '+r});
/* window: each call moves the window one place round the ring, the remainder of (w + 1) ÷ k */
nl('40·comp18.ring',{cite:'the window technique',mk:()=>({k:pick([8,16]),w:pick([1,2,3,5,6])}),
  say:(p,x,nm)=>'a ring of '+p.k+' register windows, numbered 0 to '+(p.k-1)+', is at window '+p.w+', and '+nm+' calls follow, each moving the window one place round; give the window it is at',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<2||n>999) return null; const r=(p.w+n)%p.k; return r>0&&p.w+n>=p.k?Q(r):null; },
  w:(x,p)=>{ const n=wh(x); return W_r40comp18(Q((p.w+n)%p.k),[['the window number is not taken round the ring',p.w+n],['the calls are taken to move the window back',((p.w-n)%p.k+p.k)%p.k],['the guard window is left out of the ring',(p.w+n)%(p.k-1)],['the calls are counted without the window they started at',n%p.k]]); },
  ln:(x,p,r)=>'remainder of ('+p.w+' + '+qs(x)+') ÷ '+p.k+' = '+r});
/* copy-at-write: of the pages shared, only those written are copied */
nl('40·comp18.saved',{cite:'the copy-at-write technique',mk:()=>({k:pick([3,5,10,20,30])}),
  say:(p,x,nm)=>'a process is copied with '+nm+' pages shared read only, and '+p.k+' of them are written before the copy loads a new program; give how many page copies are saved',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>p.k&&n<=999?Q(n-p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W_r40comp18(Q(n-p.k),[['the pages copied are given',p.k],['every page is taken as saved',n],['each written page is counted as two copies, one for each table',n-2*p.k]]); },
  ln:(x,p,r)=>qs(x)+' − '+p.k+' = '+r});
/* rights-table: people put in jobs, two small tables in place of one */
nl('40·comp18.jobs',{cite:'the rights-table technique',mk:()=>pick([{j:2,t:5},{j:2,t:8},{j:3,t:6},{j:3,t:10},{j:2,t:12}]),
  say:(p,x,nm)=>'a household of '+nm+' people shares '+p.t+' things, and the rights are given to '+p.j+' jobs, each person put in one job; give how many cells the two tables, people against jobs and jobs against things, hold between them',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=p.j+1&&n*p.j+p.j*p.t<=999?Q(n*p.j+p.j*p.t):null; },
  w:(x,p)=>{ const n=wh(x); return W_r40comp18(Q(n*p.j+p.j*p.t),[['the one big table of people against things is counted',n*p.t],['only the table of people against jobs is counted',n*p.j],['only the table of jobs against things is counted',p.j*p.t],['the tables are multiplied, not added',n*p.j*p.j*p.t]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.j+' + '+p.j+' × '+p.t+' = '+r});
/* levels: a level is a rung with a set of projects, so r rungs and n projects give r · 2ⁿ levels */
nl('40·comp18.levels',{cite:'the levels technique',mk:()=>({r:pick([2,3,4])}),
  say:(p,x,nm)=>'a firm labels with '+p.r+' rungs and '+nm+' projects, a level being a rung with any set of the projects; give how many levels there are',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&n<=7&&p.r*Math.pow(2,n)<=999?Q(p.r*Math.pow(2,n)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r40comp18(Q(p.r*Math.pow(2,n)),[['each level is taken to hold one project',p.r*n],['the rungs and the sets are added',p.r+Math.pow(2,n)],['the rungs are added to the projects',p.r+n],['the rungs are left out',Math.pow(2,n)]]); },
  ln:(x,p,r)=>p.r+' × 2^'+qs(x)+' = '+r});
sd('40·comp18.counts','40·comp18','counts of calls, pages and people',()=>pick([pick([2,3,4,5,6]),pick([10,12,20,30,40]),pick([17,20,24,30,40,50,100])]));
