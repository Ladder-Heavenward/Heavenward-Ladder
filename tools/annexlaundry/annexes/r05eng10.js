/* 5·eng10 How Does a Small Push Command a Large Power? (engineering, rung 5). Techniques: command, gain, chain, release.
   Numbers only from the page: a kiln of 1,500 watts on a relay coil of half a watt, gain 3000; a foot push of 200 newtons on power
   brakes, 800 into the pipes, force gain 4, the extra 600 from the pressure difference; stages of gain 20 and 50 make 1000 (power-to-power stations
   are shut in the web, so gain and chain on powers are number links); a spring
   wound with 50 joules over 60 seconds, let out in a tenth of a second, 500 watts. Other gains and times are stated cases.
   No link: the command technique (the supply does the work, the push only opens the way) has nothing to count. */
//@nl
const W_r05eng10=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||qe(q,r)||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* chain: two commands in a row, the output of the first the input of the second, multiply their gains */
nl('5·eng10.stages',{cite:'the chain technique',mk:()=>({g:pick([2,4,5,10,20,50])}),
  say:(p,x,nm)=>'a command of gain '+nm+' drives a second command of gain '+p.g+', the output of the first the input of the second; give the gain of the pair',
  f:(x,p)=>qpos(x)&&x.q<=12&&qlt(x,Q(1001))?qm(x,Q(p.g)):null,
  w:(x,p)=>W_r05eng10(qm(x,Q(p.g)),[['the gains are added, not multiplied',qa(x,Q(p.g))],['the second stage is left out',x],['the first stage is left out',Q(p.g)],['the second gain is taken to divide',qd(x,Q(p.g))]]),
  ln:(x,p,r)=>'gains in a row multiply: '+qs(x)+' × '+p.g+' = '+r});
/* gain: a relay's coil spends x watts to switch a load of L watts; the gain is commanded over spent */
nl('5·eng10.gain',{cite:'the gain technique',mk:()=>({L:pick([600,1000,1500,2000,3000])}),
  say:(p,x,nm)=>'a relay’s coil spends '+nm+' watts and pulls shut the contacts of a load that draws '+p.L.toLocaleString('en-US')+' watts; give the relay’s gain, the power commanded over the power spent',
  f:(x,p)=>qpos(x)&&x.q<=12&&qlt(x,Q(p.L))?qd(Q(p.L),x):null,
  w:(x,p)=>W_r05eng10(qd(Q(p.L),x),[['the gain is turned upside down, spent over commanded',qd(x,Q(p.L))],['the power spent is taken off the power commanded',qsub(Q(p.L),x)],['the two powers are added',qa(Q(p.L),x)]]),
  ln:(x,p,r)=>'gain = '+p.L+' W ÷ '+qs(x)+' W = '+r});
sd('5·eng10.gains','5·eng10','gains of commands and watts spent',()=>pick([2,3,4,5,10,20,50,Q(1,2)]));
//@st
const V_r05eng10=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* gain: newtons of foot push to newtons on the rod into the brake pipes, by the force gain */
T('5·eng10.brake','5·eng10','newtons','newtons','the gain technique',
  q=>{ const g=pk([2,3,4,5].filter(g=>nice(qm(q.v,Q(g)))&&qf(q.v)*(g+1)<=99999)); return g?{g}:null; },
  p=>'that is the push of a foot on the pedal rod of power brakes, where a pressure difference across a large piston adds its own push so the force gain is '+p.g+': find the push on the rod into the brake pipes, in newtons',
  (p,x)=>qm(x,Q(p.g)),
  (p,x)=>V_r05eng10(qm(x,Q(p.g)),[[qm(x,Q(p.g-1)),'only the push the pressure difference adds is counted'],[qa(x,Q(p.g)),'the gain is added to the push'],[qd(x,Q(p.g)),'the push is divided by the gain'],[qm(x,Q(p.g+1)),'the foot’s push is added again on top of the boosted push']]));
/* release: joules stored in a spring to the watts it gives when a catch lets it all go in t seconds */
T('5·eng10.release','5·eng10','joules','watts','the release technique',
  q=>{ const t=pk([Q(1,10),Q(1,5),Q(1,2),Q(2),Q(5),Q(10)].filter(t=>nice(qd(q.v,t))&&qf(q.v)/qf(t)<=60000)); return t?{t}:null; },
  p=>'that is the energy wound slowly into a spring, and a touch on a catch lets it all go in '+qs(p.t)+' second'+(qe(p.t,Q(1))?'':'s')+': find the power while it lets out, in watts',
  (p,x)=>qd(x,p.t),
  (p,x)=>V_r05eng10(qd(x,p.t),[[qm(x,p.t),'the energy is multiplied by the time'],[x,'the energy is taken as the power'],[qd(x,Q(60)),'a minute of winding is used, not the release time']]));
//@src
S('5·eng10.s_foot','5·eng10','newtons','a foot on a brake pedal',()=>{ const n=pk([100,150,200,250,300]), w=pk(WHO); return {v:Q(n),story:w+' presses a brake pedal at '+AT()+' with a push of '+n+' newtons on its rod.'}; });
S('5·eng10.s_spring','5·eng10','joules','a wound spring',()=>{ const n=pk([20,50,100,200]), w=pk(WHO); return {v:Q(n),story:w+' winds a clockwork toy at '+AT()+', storing '+n+' joules in its spring.'}; });
