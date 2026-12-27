/* 4·eng3 How Do Many Users Share One Scarce Thing? (design methods, rung 4: whole numbers only). Techniques: one-resource,
   turn-slot, turn-rule, climbing. The beats of the brick press are the machine's own count, not a unit of the web, so no stations
   and no sources: number links on the counts the page works with. Numbers only from the page: fill 2 and press 3 beats, one holder
   5 beats a brick, two holders 3, 60 beats give 12 or 20 bricks; frames of 24 slots, slot 50 to call 2; A in 2 of every 6, 60 slots
   give A 20; on a tie the one who went last waits. Other fill and press beats are made-up cases.
   No link: the climbing technique names later maths, not an amount. */
//@nl
const W_r04eng3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>=0?Q(v):null):v; if(!q||q.q!==1||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* one-resource: one holder makes a brick every fill + press beats; two that swap, every press beats */
nl('4·eng3.bricks',{cite:'the one-resource technique',mk:()=>pick([{f:2,pr:3,h:2},{f:2,pr:3,h:1},{f:1,pr:2,h:2},{f:1,pr:2,h:1},{f:3,pr:4,h:2}]),
  say:(p,x,nm)=>'a brick press works for '+nm+' beats; filling and emptying a mould takes '+p.f+' beat'+(p.f===1?'':'s')+' and pressing '+p.pr+', and it has '+(p.h===1?'one mould holder':'two mould holders that swap places each stroke')+'; give how many bricks it makes',
  f:(x,p)=>{ const n=wh(x), b=p.h===1?p.f+p.pr:p.pr; return n&&n>=2*b&&n%b===0?Q(n/b):null; },
  w:(x,p)=>{ const n=wh(x), d=k=>n%k===0?n/k:null; return W_r04eng3(Q(n/(p.h===1?p.f+p.pr:p.pr)),p.h===2?[['two holders are taken to double the bricks of one',n%(p.f+p.pr)===0?2*n/(p.f+p.pr):null],['the filling is still counted, as with one holder',d(p.f+p.pr)],['the filling beats are taken as the beats a brick',d(p.f)],['each holder is taken to press on its own',2*n/p.pr]]
    :[['the filling is taken to hide under the pressing, as with two holders',d(p.pr)],['the filling beats are taken as the beats a brick',d(p.f)],['a brick is counted for each beat',n]]); },
  ln:(x,p,r)=>p.h===2?'with two holders a brick takes the pressing alone: '+qs(x)+' ÷ '+p.pr+' = '+r:'with one holder a brick takes filling and pressing: '+qs(x)+' ÷ ('+p.f+' + '+p.pr+') = '+r});
/* turn-slot: slot t of frames of k slots belongs to call t's remainder by k */
nl('4·eng3.slot',{cite:'the turn-slot technique',mk:()=>({k:pick([3,4,5,6,8,12,24])}),
  say:(p,x,nm)=>'time on a shared path is cut into frames of '+p.k+' slots, numbered from 0 on, each frame giving calls 0 to '+(p.k-1)+' one slot each in order; give the call that owns slot '+nm,
  f:(x,p)=>{ const n=wh(x); return n&&n>p.k&&n<=999?Q(n%p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W_r04eng3(Q(n%p.k),[['slot t is given to call t',n],['the frame the slot falls in is given, not the call',Math.floor(n/p.k)],['the calls are numbered from 1',n%p.k+1]]); },
  ln:(x,p,r)=>'remainder of '+qs(x)+' by '+p.k+': '+qs(x)+' − '+p.k+' · '+Math.floor(wh(x)/p.k)+' = '+r});
/* turn-slot: a call with a places in every frame of k gets a in every k */
nl('4·eng3.share',{cite:'the turn-slot technique',mk:()=>pick([{k:6,a:2},{k:5,a:2},{k:8,a:3},{k:4,a:2},{k:10,a:3}]),
  say:(p,x,nm)=>'a path carries '+nm+' slots in frames of '+p.k+', and one call owns '+p.a+' places in every frame; give how many of the slots that call gets',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2*p.k&&n%p.k===0&&n<=999?Q(n/p.k*p.a):null; },
  w:(x,p)=>{ const n=wh(x); return W_r04eng3(Q(n/p.k*p.a),[['the call is given one slot a frame',n/p.k],['the slots of the other calls are counted',n-n/p.k*p.a],['the places are multiplied by the slots, not the frames',n*p.a]]); },
  ln:(x,p,r)=>'frames = '+qs(x)+' ÷ '+p.k+' = '+(wh(x)/p.k)+'; '+(wh(x)/p.k)+' · '+p.a+' = '+r});
/* turn-rule: on a tie the one who went last waits, so two that always ask take turns */
nl('4·eng3.tie',{cite:'the turn-rule technique',mk:()=>({}),
  say:(p,x,nm)=>'two processors both ask for one memory at every one of '+nm+' ticks, and at each tie the one that went last waits; the first went last just before the first tick: give how many turns the second gets',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=999?Q(Math.ceil(n/2)):null; },
  w:x=>{ const n=wh(x), h=Math.ceil(n/2); return W_r04eng3(Q(h),[['the same processor is taken to win every tie',n],['the first is taken to go first',Math.floor(n/2)],['the first tick’s turn is counted twice',h+1],['the first tick’s turn is left out',h-1]]); },
  ln:(x,p,r)=>'turns alternate, the second going first: half of '+qs(x)+', rounded up = '+r});
sd('4·eng3.counts','4·eng3','counts of beats, slots and ticks',()=>pick([pick([12,24,30,60,120]),pick([7,13,25,50,51]),pick([5,6,9,10,11])]));
