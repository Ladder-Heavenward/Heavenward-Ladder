/* 6·stat2 How Long Until Every Card Turns Up? (statistics, rung 6). Techniques: first-step, collector, pattern-wait, reply, pill,
   reward, stay-ahead, throw-wide, choose-then-step. Numbers only from the page: E = 1/p; four cards, 4(1 + 1/2 + 1/3 + 1/4) = 25/3,
   the last alone 4; HHT waits 8 and HTH 10, twice the overlap number on itself; HHT against THH, odds 3 : 1; two whole pills leave
   1 + 1/2 halves, three 1 + 1/2 + 1/3; one red one blue, the second draw red with 1/2, r/(r + b) in general; Joy 3 rounds to 2,
   10 orders, the chance of leading all through (3 − 2)/(3 + 2) = 1/5; Terry 1/3, Joy 2/3, Mike always, 25/63 and 59/189; tokens
   (2, 1) average 7/3 against 2. No amount with a unit (boxes and tosses are counts), so number links only.
   No link: the reply technique works on patterns of heads and tails, not amounts; the throw-wide technique sets chances against
   one another whose answers, like 59/189, pass what a number link can carry; the choose-then-step technique chooses between
   moves state by state, and its values come from a whole board, not from one count in hand. */
//@nl
const W3_r06stat2=(r,c)=>{ const o=[]; for(const [why,v0] of c){ const v=v0==null?null:typeof v0==='number'?(Number.isInteger(v0)?Q(v0):null):v0; if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r06stat2=g=>({f:(x,p)=>{ const o=g(x,p); return o&&o[0].p>0&&o[0].p<=999&&o[0].q<=12&&W3_r06stat2(o[0],o[1]).length===3?o[0]:null; },w:(x,p)=>{ const o=g(x,p); return o?W3_r06stat2(o[0],o[1]):[]; }});
const H_r06stat2=n=>{ let s=Q(0); for(let i=1;i<=n;i++) s=qa(s,Q(1,i)); return s; };
const HS_r06stat2=n=>{ const t=[]; for(let i=1;i<=n;i++) t.push(i===1?'1':'1/'+i); return t.join(' + '); };
/* first-step: an event with chance k in n at each try is waited for n/k tries on average */
nl('6·stat2.wait',Object.assign({cite:'the first-step technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'each try has '+nm+' equally likely outcomes, and '+p.k+' of them '+(p.k===1?'ends':'end')+' the wait, whatever happened before; give the average number of tries',
  ln:(x,p,r)=>'E = 1 + (1 − '+p.k+'/'+qs(x)+')E, so '+p.k+'/'+qs(x)+' · E = 1 and E = '+r},
  G_r06stat2((x,p)=>{ const n=wh(x); if(!(n>p.k&&n<=99)) return null;
    return [Q(n,p.k),[['the chance is given, not the wait',Q(p.k,n)],['the outcomes that end the wait are forgotten',n],['the try that ends the wait is not counted',qa(Q(n,p.k),Q(-1))],['the outcomes are multiplied by those that end it',n*p.k]]]; })));
/* collector: n kinds need n(1 + 1/2 + … + 1/n) draws on average */
nl('6·stat2.collect',Object.assign({cite:'the collector technique',mk:()=>({}),
  say:(p,x,nm)=>'a set has '+nm+' kinds of card, one in each box, every kind as likely as any other; give the average number of boxes bought to see every kind',
  ln:(x,p,r)=>qs(x)+' · ('+HS_r06stat2(wh(x))+') = '+r},
  G_r06stat2(x=>{ const n=wh(x); if(!(n>=2&&n<=6)) return null; const H=H_r06stat2(n);
    return [qm(Q(n),H),[['one box is taken for each kind',n],['the bracket is not multiplied by the kinds',H],['the first box, always new, is left out',qm(Q(n),qa(H,Q(-1)))],['every kind is taken to cost as much as the last',n*n]]]; })));
/* pattern-wait: a run of m heads waits twice its overlap number on itself, 2(2ᵐ − 1) tosses */
nl('6·stat2.heads',Object.assign({cite:'the pattern-wait technique',mk:()=>({}),
  say:(p,x,nm)=>'a fair coin is tossed until it shows '+nm+' heads in a row; give the average number of tosses',
  ln:(x,p,r)=>{ const m=wh(x); return 'overlap number on itself '+'1'.repeat(m)+' in twos = '+(Math.pow(2,m)-1)+'; twice that = '+r; }},
  G_r06stat2(x=>{ const m=wh(x); if(!(m>=2&&m<=8)) return null; const t=Math.pow(2,m);
    return [Q(2*t-2),[['one over the chance of the run is taken',t],['the overlap number is not doubled',t-1],['the run is taken to need two tosses a head',2*m],['the doubled overlap number is taken one too high',2*t]]]; })));
/* pill: n whole pills leave 1 + 1/2 + … + 1/n halves on average when the last whole one is broken */
nl('6·stat2.pills',Object.assign({cite:'the pill technique',mk:()=>({}),
  say:(p,x,nm)=>'a bottle starts with '+nm+' whole pills, and each day one piece is shaken out at random: a whole pill is broken and half put back, a half is taken; give the average number of halves in the bottle when the last whole pill is broken',
  ln:(x,p,r)=>HS_r06stat2(wh(x))+' = '+r},
  G_r06stat2(x=>{ const n=wh(x); if(!(n>=2&&n<=4)) return null; const H=H_r06stat2(n);
    return [H,[['every whole pill is taken to leave a half',n],['half the whole pills are taken',Q(n,2)],['the last term of the sum is left out',H_r06stat2(n-1)],['the sum is taken times the pills, as for cards',qm(Q(n),H)]]]; })));
/* reward: a drawn bead goes back with one more of its colour; any later draw is red with the starting share */
nl('6·stat2.bead',Object.assign({cite:'the reward technique',mk:()=>({b:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'a bag holds '+nm+' red beads and '+p.b+' blue, and each drawn bead goes back with one more of its colour; give the chance, seen from the start, that the third draw is red',
  ln:(x,p,r)=>'the starting share: '+qs(x)+'/('+qs(x)+' + '+p.b+') = '+r},
  G_r06stat2((x,p)=>{ const r=wh(x); if(!(r>=1&&r<=11)) return null;
    return [Q(r,r+p.b),[['an earlier red draw is taken to have been made',Q(r+1,r+p.b+1)],['red is set against blue, not against all',Q(r,p.b)],['the blue share is given',Q(p.b,r+p.b)],['a draw is taken to be red or blue half and half',Q(1,2)]]]; })));
/* stay-ahead: a points against b, every order equally likely: the first side leads all through with (a − b)/(a + b) */
nl('6·stat2.ahead',Object.assign({cite:'the stay-ahead technique',mk:()=>({b:pick([1,2,3,4])}),
  say:(p,x,nm)=>'one side wins '+nm+' rounds and the other '+p.b+', and the rounds are read out in a shuffled order, every order as likely as any other; give the chance the first side is ahead after every round read out',
  ln:(x,p,r)=>'('+qs(x)+' − '+p.b+')/('+qs(x)+' + '+p.b+') = '+r},
  G_r06stat2((x,p)=>{ const a=wh(x); if(!(a>p.b&&a<=12)) return null;
    return [Q(a-p.b,a+p.b),[['the chance of winning a round is given',Q(a,a+p.b)],['the lead is set against the first side’s rounds',Q(a-p.b,a)],['the other side’s share is given',Q(p.b,a+p.b)],['the lead is set against the other side’s rounds',Q(a-p.b,p.b)]]]; })));
sd('6·stat2.counts','6·stat2','kinds, pills, beads and rounds',()=>pick([pick([4,2,3,5,6]),pick([2,3,4,5,6]),pick([2,3,4]),pick([6,8,10,12])]));
