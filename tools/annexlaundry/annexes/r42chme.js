/* 42·chme Where Should a Simulator Cut the Recycle Loops? (chemical engineering). Techniques: block, tear, running-round, chord,
   package. Numbers only from the page: P, {M, E, R, F, C, K}, D, eight units in three blocks; each torn stream a flow for every
   component, a temperature and a pressure; fresh A 100 kmol an hour, a quarter turned over, nine tenths of the rest returned,
   g(R) = 0.675 (100 + R); error × slope each pass; error ≈ change ÷ (1 − slope); jump weight q = s/(s − 1), held at −5, error times
   −5 + 6s a pass. The page's own case gives 207.7 (thirteenths), so the stations deal teaching cases of the same loop with shares
   that come out exact; the flows ride as moles in an hour (the live unit 'moles').
   No link: the package technique chooses a property method and checks balances; it gives no count. */
//@nl
const W_r42chme=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isFinite(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q<1||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* block: units that reach each other both ways are one block; k units in one loop block, the rest each a block of one */
nl('42·chme.blocks',{cite:'the block technique',mk:()=>({k:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a flowsheet has '+nm+' units; '+p.k+' of them reach one another both ways along the pipes, and no other unit lies on a loop: give the blocks the simulator runs in order',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>p.k&&n<=60?Q(n-p.k+1):null; },
  w:(x,p)=>{ const n=wh(x); return W_r42chme(Q(n-p.k+1),[['the loop’s units are taken off and the loop’s own block forgotten',n-p.k],['every unit is taken as its own block',n],['the loop’s units are counted as the blocks',p.k],['the loop block is counted with the units outside it as one more each',n-p.k+2]]); },
  ln:(x,p,r)=>'one block for the loop, one for each other unit: '+qs(x)+' − '+p.k+' + 1 = '+r});
/* tear: each torn stream is guessed as a flow for every component, a temperature and a pressure */
nl('42·chme.tear',{cite:'the tear technique',mk:()=>({t:pick([1,2,3])}),
  say:(p,x,nm)=>'a block is cut open with '+(p.t===1?'one torn stream':p.t+' torn streams')+', in a plant whose streams carry '+nm+' components; each torn stream is guessed as a flow for every component, a temperature and a pressure: give the numbers guessed',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&n<=60?Q(p.t*(n+2)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r42chme(Q(p.t*(n+2)),[['only the component flows are guessed',p.t*n],['the temperature and pressure are counted once for all the torn streams',p.t*n+2],['the torn streams are left out, one stream’s worth only',n+2],['the temperature is guessed but not the pressure',p.t*(n+1)]]); },
  ln:(x,p,r)=>p.t+' · ('+qs(x)+' + 2) = '+r});
/* running-round: near a slope s the error left is about the change in one pass over 1 − s */
nl('42·chme.err',{cite:'the running-round technique',mk:()=>pick([{s:Q(1,2)},{s:Q(2,3)},{s:Q(3,4)},{s:Q(4,5)},{s:Q(9,10)}]),
  say:(p,x,nm)=>'a recycle loop with slope '+qs(p.s)+' is run round, and its guess changes by '+nm+' kilomoles an hour in the last pass; give about how far the guess still is from the answer, in kilomoles an hour',
  f:(x,p)=>qpos(x)?qd(x,qsub(Q(1),p.s)):null,
  w:(x,p)=>W_r42chme(qd(x,qsub(Q(1),p.s)),[['the change is taken as the error',x],['the change is multiplied by the slope',qm(x,p.s)],['the change is divided by the slope',qd(x,p.s)]]),
  ln:(x,p,r)=>'error ≈ change ÷ (1 − slope) = '+qs(x)+' ÷ '+qs(qsub(Q(1),p.s))+' = '+r});
/* chord: with q held at −5 the error is multiplied by q + (1 − q)s = 6s − 5 each pass */
nl('42·chme.chord',{cite:'the chord technique',mk:()=>({}),
  say:(p,x,nm)=>'a slow recycle loop has slope '+nm+', so near 1 that the jump weight q = s/(s − 1) is held at −5; give the share of its error each chord jump leaves, q + (1 − q) times the slope',
  f:x=>qpos(x)&&qlt(Q(5,6),x)&&qlt(x,Q(1))?qsub(qm(Q(6),x),Q(5)):null,
  w:x=>W_r42chme(qsub(qm(Q(6),x),Q(5)),[['the jump is left out: plain running round',x],['q is taken as +5',qsub(Q(5),qm(Q(4),x))],['q and 1 − q are swapped',qsub(Q(6),qm(Q(5),x))]]),
  ln:(x,p,r)=>'−5 + 6 · '+qs(x)+' = '+r});
sd('42·chme.counts','42·chme','units, components, changes and slopes',()=>pick([pick([5,6,8,10,12]),pick([1,2,3,4,5]),pick([2,5,10,20,40]),pick([Q(7,8),Q(9,10),Q(11,12),Q(8,9)])]));
//@st
const OK_r42chme=v=>{ let f=qf(v); if(!isFinite(f)||!(f>0)) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return Math.abs(f*10-Math.round(f*10))<1e-6; };
const V_r42chme=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||!nice(v)||!OK_r42chme(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const C_r42chme=[{c:Q(1,2),s:Q(1,2),g:Q(1,4)},{c:Q(1,4),s:Q(2,3),g:Q(1,2)},{c:Q(1,2),s:Q(4,5),g:Q(2,5)},{c:Q(1,4),s:Q(4,5),g:Q(3,5)},{c:Q(1,5),s:Q(5,6),g:Q(2,3)},{c:Q(1,3),s:Q(9,10),g:Q(3,5)}];
const R_r42chme=(x,g)=>qd(qm(x,g),qa(Q(1),qm(g,Q(-1))));
/* running-round: fresh A in an hour to the A returned in an hour, R = g (F + R), so R = gF ÷ (1 − g) */
T('42·chme.recycle','42·chme','moles','moles','the running-round technique',
  q=>{ const m=pk(C_r42chme.filter(m=>{ const v=R_r42chme(q.v,m.g); return nice(v)&&OK_r42chme(v)&&qf(v)<=60000; })); return m?{c:m.c,s:m.s,g:m.g}:null; },
  p=>'that is the fresh A fed to a reactor loop in an hour; the reactor turns '+qs(p.c)+' of the A it receives into product and the separator returns '+qs(p.s)+' of the unreacted A, so the recycle R comes back as '+qs(p.g)+' of (fresh + R), and running round settles where the guess comes back: find the moles of A returned in an hour',
  (p,x)=>R_r42chme(x,p.g),
  (p,x)=>V_r42chme(R_r42chme(x,p.g),[[qm(x,p.g),'only the first pass round is counted'],[qd(x,qa(Q(1),qm(p.g,Q(-1)))),'the fresh feed is counted in, giving the reactor’s inlet'],[R_r42chme(x,p.s),'the reactor’s share is left out, as if the separator alone set the loop'],[qd(qm(x,qa(Q(1),qm(p.g,Q(-1)))),p.g),'the fraction is turned upside down']]));
/* the product: at the settled loop the reactor turns c of (F + R) = F ÷ (1 − g) into product */
T('42·chme.made','42·chme','moles','moles','the running-round technique',
  (q,c)=>{ const m=pk(C_r42chme.filter(m=>{ const v=qd(qm(q.v,m.c),qa(Q(1),qm(m.g,Q(-1)))); return nice(v)&&OK_r42chme(v)&&qf(v)<=60000; })); return m?{c:m.c,s:m.s,g:m.g}:null; },
  p=>'that is the fresh A fed to a reactor loop in an hour; the reactor turns '+qs(p.c)+' of the A it receives into product and the separator returns '+qs(p.s)+' of the unreacted A, so the settled recycle is '+qs(p.g)+' of what enters the reactor: find the moles of product made in an hour',
  (p,x)=>qd(qm(x,p.c),qa(Q(1),qm(p.g,Q(-1)))),
  (p,x)=>V_r42chme(qd(qm(x,p.c),qa(Q(1),qm(p.g,Q(-1)))),[[qm(x,p.c),'only the first pass through the reactor is counted'],[qd(x,qa(Q(1),qm(p.g,Q(-1)))),'the reactor’s inlet is given, not what it turns over'],[x,'all the fresh A is taken to come out as product, the purge forgotten'],[qm(qm(x,p.c),p.s),'the separator’s share is put on the product']]));
//@src
S('42·chme.s_feed','42·chme','moles','fresh feed to a loop',()=>{ const n=pk([60,120,180,240,300,600,900,1200]), w=pk(WHO); return {v:Q(n),story:w+' reads the fresh feed of A to a reactor loop on a flowsheet at '+AT()+': '+n.toLocaleString('en-US')+' moles in an hour.'}; });
