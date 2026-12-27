/* 7·stat2 Why Do Chance Puzzles Fool Almost Everyone? (statistics, rung 7). Techniques: cross-out, news, faces, chosen-answer,
   case-list, unfinished-game, first-to-come, two-outcomes, loop-share, ring. Numbers only from the page: GG, GB, BG, BB, one crossed
   out, 1/3; a child met at random, 1/2; 14 kinds a child, 27 and 13, 13/27; three cards, 2/3; three applicants, 1/3 and 2/3; one waking
   against two, 1/3; first to 3, 2 rounds to 1, a pot of 24, 18 and 6; 5 and 6 of 36, 5/11; 100 seats, 1/2; floors 0 to 9, 16/18 = 8/9;
   three dice of three values each, 9 pairs. Other case counts are teaching cases; no unit on the page, so number links only. */
//@nl
const W3_r07stat2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const G_r07stat2=g=>({f:(x,p)=>{ const o=g(x,p); return o&&o[0].p>0&&o[0].p<=999&&o[0].q<=12&&W3_r07stat2(o[0],o[1]).length===3?o[0]:null; },w:(x,p)=>{ const o=g(x,p); return o?W3_r07stat2(o[0],o[1]):[]; }});
/* cross-out: m of the cases left after k are crossed out give the event */
nl('7·stat2.cross',Object.assign({cite:'the cross-out technique',mk:()=>({k:pick([1,2,3]),m:pick([1,2])}),
  say:(p,x,nm)=>'a puzzle’s case list has '+nm+' equally likely cases; the news rules out '+p.k+' of them, and '+p.m+' of those left '+(p.m===1?'gives':'give')+' the event; give the chance of the event',
  ln:(x,p,r)=>p.m+' over the '+qs(x)+' − '+p.k+' cases left = '+r},
  G_r07stat2((x,p)=>{ const n=wh(x); if(!(n!==null&&n>p.k+p.m&&n<=40)) return null;
    return [Q(p.m,n-p.k),[['the crossed-out cases are still counted',Q(p.m,n)],['the cases left without the event are counted',Q(n-p.k-p.m,n-p.k)],['event or not is taken as even',Q(1,2)],['the event’s cases are set against the crossed-out ones',Q(p.m,p.k)]]]; })));
/* news: a child met at random is a girl; the chance all n are girls is 1/2ⁿ⁻¹ */
nl('7·stat2.met',Object.assign({cite:'the news technique',mk:()=>({}),
  say:(p,x,nm)=>'a parent of '+nm+' children is met in the street with one of them, whichever happened to come along, and it is a girl; give the chance that all '+nm+' are girls',
  ln:(x,p,r)=>'each family kept with its chance of showing a girl: 1/2^'+qs(x)+' over 1/2 = '+r},
  G_r07stat2(x=>{ const n=wh(x); if(!(n!==null&&n>=2&&n<=4)) return null; const t=Math.pow(2,n);
    return [Q(2,t),[['the news is read as “at least one is a girl” and the cases crossed out',Q(1,t-1)],['the news is ignored',Q(1,t)],['the others are taken as one child, girl or boy',Q(1,2)],['the girl met is counted as one of the cases to come',Q(1,n)]]]; })));
/* news: a girl with one of d equally likely details; (2d − 1) of the 4d − 1 families have two girls */
nl('7·stat2.detail',Object.assign({cite:'the news technique',mk:()=>({}),
  say:(p,x,nm)=>'a parent of two, asked whether one child is a girl with a particular one of '+nm+' equally likely details, such as a season of birth, says yes; give the chance both are girls',
  ln:(x,p,r)=>{ const d=wh(x); return 'kinds a child: 2 · '+d+' = '+(2*d)+'; families with such a girl: '+(4*d*d)+' − '+((2*d-1)*(2*d-1))+' = '+(4*d-1)+', of them two girls '+(2*d-1)+': '+r; }},
  G_r07stat2(x=>{ const d=wh(x); if(!(d!==null&&d>=2&&d<=3)) return null;
    return [Q(2*d-1,4*d-1),[['the detail is ignored, as for “at least one girl”',Q(1,3)],['the other child is taken as a girl or a boy',Q(1,2)],['the chance that one child is such a girl is given',Q(1,2*d)],['the family with two such girls is left out',Q(2*d-2,4*d-2)]]]; })));
/* faces: n red-red cards, k red-white cards and one white-white; red up, red below with 2n/(2n + k) */
nl('7·stat2.faces',Object.assign({cite:'the faces technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'a hat holds cards red on both sides, '+nm+' of them, '+p.k+' red on one side and white on the other, and one white on both sides; one is drawn at random and laid down red side up: give the chance the face below is red',
  ln:(x,p,r)=>'red faces: 2 · '+qs(x)+' + '+p.k+'; red below in 2 · '+qs(x)+' of them = '+r},
  G_r07stat2((x,p)=>{ const n=wh(x); if(!(n!==null&&n>=1&&n<=12)) return null;
    return [Q(2*n,2*n+p.k),[['the cards are counted, not the faces',Q(n,n+p.k)],['the red-red card and the red-white card are taken as even',Q(1,2)],['the chance of white below is given',Q(p.k,2*n+p.k)],['the white-white card is counted among the cases',Q(n,n+p.k+1)]]]; })));
/* chosen-answer: n applicants, a clerk names one of the others who lost; the asker's chance stays 1/n */
nl('7·stat2.clerk',Object.assign({cite:'the chosen-answer technique',mk:()=>({}),
  say:(p,x,nm)=>'one of '+nm+' applicants wins, each equally likely; one applicant asks the clerk to name one of the others who lost, and the clerk names one, choosing at random when free; give the asker’s chance of having won',
  ln:(x,p,r)=>'a loser among the others can be named whoever won: 1/'+qs(x)+' = '+r},
  G_r07stat2(x=>{ const n=wh(x); if(!(n!==null&&n>=3&&n<=12)) return null;
    return [Q(1,n),[['the named loser is crossed out and the rest shared evenly',Q(1,n-1)],['it is taken to be the asker or one other',Q(1,2)],['the named applicant’s share is handed to the asker',Q(2,n)],['the chance of losing is given',Q(n-1,n)]]]; })));
/* case-list: heads one waking, tails w wakings; per waking, heads with 1/(1 + w) */
nl('7·stat2.wake',Object.assign({cite:'the case-list technique',mk:()=>({}),
  say:(p,x,nm)=>'a fair coin is tossed; heads, a sleeper is woken once, tails, '+nm+' times, forgetting each waking; counting wakings, give the share of wakings that follow heads',
  ln:(x,p,r)=>'1 waking for heads, '+qs(x)+' for tails: 1/(1 + '+qs(x)+') = '+r},
  G_r07stat2(x=>{ const w=wh(x); if(!(w!==null&&w>=2&&w<=11)) return null;
    return [Q(1,1+w),[['the coins are counted, not the wakings',Q(1,2)],['the share that follow tails is given',Q(w,1+w)],['the heads waking is set against the tails wakings only',Q(1,w)],['the wakings are counted, not shared',Q(1+w)]]]; })));
/* unfinished-game: first to 3, one player on 2 and the other on 3 − k; the leader's share is 1 − 1/2ᵏ of the pot */
nl('7·stat2.stake',Object.assign({cite:'the unfinished-game technique',mk:()=>({k:pick([2,3])}),
  say:(p,x,nm)=>'two players toss a fair coin for rounds, first to 3 taking a pot of '+nm+' coins; the game stops with one on 2 rounds and the other on '+(p.k===2?'1':'none')+': give the coins due to the player ahead, by the ways the game could finish',
  ln:(x,p,r)=>{ const t=Math.pow(2,p.k); return p.k+' more rounds settle it, '+t+' ways; the leader wins in '+(t-1)+': '+qs(x)+' · '+(t-1)+'/'+t+' = '+r; }},
  G_r07stat2((x,p)=>{ const s=wh(x), t=Math.pow(2,p.k); if(!(s!==null&&s>0&&s%t===0&&s<=999)) return null; const b=3-p.k;
    return [Q(s*(t-1)/t),[['the pot is split by rounds won',Q(s*2,2+b)],['the pot is split evenly',Q(s,2)],['the share of the player behind is given',Q(s/t)],['only the next round is counted',Q(s,2)]]]; })));
/* first-to-come: A in a ways and B in b ways of 36; A first with a/(a + b) */
nl('7·stat2.first',Object.assign({cite:'the first-to-come technique',mk:()=>({b:pick([6,5,4,3,2,1])}),
  say:(p,x,nm)=>'two dice are rolled again and again; '+nm+' of the 36 equally likely pairs give one total and '+p.b+' give another, and every other pair decides nothing: give the chance the first total comes first',
  ln:(x,p,r)=>qs(x)+'/('+qs(x)+' + '+p.b+') = '+r},
  G_r07stat2((x,p)=>{ const a=wh(x); if(!(a!==null&&a>=1&&a<=6&&a!==p.b)) return null;
    return [Q(a,a+p.b),[['the chance of the total on one roll is given',Q(a,36)],['the other total’s chance is given',Q(p.b,a+p.b)],['the two counts are set one against the other, as odds',Q(a,p.b)],['the two totals are taken as even',Q(1,2)]]]; })));
/* two-outcomes: the last passenger finds her seat with 1/2, whatever the seats */
nl('7·stat2.seats',Object.assign({cite:'the two-outcomes technique',mk:()=>({}),
  say:(p,x,nm)=>'a plane has '+nm+' seats and as many passengers; the first sits at random, and each later one takes her own seat if free and a free seat at random if not; give the chance the last finds her own seat free',
  ln:(x,p,r)=>'only seat 1 and seat '+qs(x)+' matter, equally likely at every choice: '+r},
  G_r07stat2(x=>{ const n=wh(x); if(!(n!==null&&n>=4&&n<=12)) return null;
    return [Q(1,2),[['one seat among them all is taken as the chance',Q(1,n)],['the chance is taken to shrink with each seat, as one over one fewer',Q(1,n-1)],['every seat but one is taken as fine',Q(n-1,n)]]]; })));
/* loop-share: a lift between floors 0 and top, waited for on floor f, next arrives going down with (top − f)/top */
nl('7·stat2.lift',Object.assign({cite:'the loop-share technique',mk:()=>({f:pick([1,1,2])}),
  say:(p,x,nm)=>'one lift runs steadily up and down between floors 0 and '+nm+'; arriving at a random moment on floor '+p.f+', give the chance it next reaches that floor going down',
  ln:(x,p,r)=>'loop of 2 · '+qs(x)+' steps, '+(2*p.f)+' below floor '+p.f+': ('+(2*wh(x))+' − '+(2*p.f)+')/'+(2*wh(x))+' = '+r},
  G_r07stat2((x,p)=>{ const t=wh(x); if(!(t!==null&&t>p.f+1&&t<=12)) return null;
    return [Q(t-p.f,t),[['the chance of going up is given',Q(p.f,t)],['up and down are taken as even',Q(1,2)],['the floors are counted, not the steps between them',Q(t-p.f,t+1)]]]; })));
/* ring: two dice of n different values each make n² equally likely pairs */
nl('7·stat2.pairs',Object.assign({cite:'the ring technique',mk:()=>({}),
  say:(p,x,nm)=>'two dice each show '+nm+' different values, each value as likely as any other; give how many equally likely pairs of values the table of the two has',
  ln:(x,p,r)=>qs(x)+' × '+qs(x)+' = '+r},
  G_r07stat2(x=>{ const n=wh(x); if(!(n!==null&&n>=2&&n<=12)) return null;
    return [Q(n*n),[['the values are added, not multiplied',2*n],['each pair is counted once, as if order did not matter',n*(n-1)/2],['one die’s values are counted',n],['the values are taken as six faces each',36]]]; })));
sd('7·stat2.counts','7·stat2','cases, children, cards, seats and pots',()=>pick([pick([2,3,4]),pick([4,5,6,9,10,12]),pick([8,12,16,24,48]),pick([1,2,3,5,6])]));
