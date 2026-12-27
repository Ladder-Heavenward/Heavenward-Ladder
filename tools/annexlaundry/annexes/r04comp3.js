/* 4·comp3 Can Marbles, Dominoes and Water Compute? (computing, rung 4: whole numbers, powers of two as the page uses them).
   Techniques: falling-row, block, timing, lever-counter, rollover-answer, clinging-jet, meeting-jets. No amount with a unit on the page,
   so no stations and no sources: number links only, on the counts the page works with. Numbers from the page: a column of three levers
   counts marbles 0 to 7 and the eighth leaves it at 000; the marble leaves at the first lever that was 0; two levers roll over at
   2² = 4; the taking game takes one to three marbles a turn from a pile of 12, in rounds of four.
   No link: falling-row, block, timing, clinging-jet and meeting-jets build gates and tables of 0s and 1s, not amounts. */
//@nl
const W3_r04comp3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>=0?Q(v):null):v; if(!q||q.q!==1||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* lever-counter: a column of k levers starting at all 0s holds the marbles dropped less every full turn of 2ᵏ */
nl('4·comp3.show',{cite:'the lever-counter technique',mk:()=>({k:pick([2,3,3,4])}),
  say:(p,x,nm)=>'a column of '+p.k+' rocking levers starts at all 0s, and '+nm+' marbles are dropped into it one at a time; give the number the levers then hold, read in twos',
  f:(x,p)=>{ const n=wh(x), M=Math.pow(2,p.k); return n!==null&&n>M&&n<=999&&n%M!==0?Q(n%M):null; },
  w:(x,p)=>{ const n=wh(x), M=Math.pow(2,p.k); return W3_r04comp3(Q(n%M),[['the rollover is forgotten, as if the column could hold any count',n],['the column is taken to roll over after '+p.k+' marbles, one a lever',n%p.k],['the column is taken to roll over at '+(M-1)+', the largest number it holds',n%(M-1)],['the column is taken to roll over at 2 to the power '+(p.k+1),n%(2*M)],['the marbles are taken away from the rollover count',M-n%M],['the rollovers are counted, not what is left',Math.floor(n/M)],['the first marble is taken to leave the column at 0',(n-1)%M]]); },
  ln:(x,p,r)=>{ const M=Math.pow(2,p.k); return 'the column rolls over every '+M+' marbles: '+qs(x)+' = '+M+' · '+Math.floor(wh(x)/M)+' + '+r; }});
/* lever-counter: marble number n flips every lever that was 1 and the first that was 0: the 0s at the right end of n in twos, and one more */
nl('4·comp3.flips',{cite:'the lever-counter technique',mk:()=>({}),
  say:(p,x,nm)=>'a long column of rocking levers starts at all 0s and marbles are dropped in one at a time, each flipping every lever it passes; give how many levers the marble numbered '+nm+' in turn flips',
  f:x=>{ const n=wh(x); if(n===null||n<3||n>999) return null; let t=0; while(((n>>t)&1)===0) t++; return Q(t+1); },
  w:x=>{ const n=wh(x); let t=0; while(((n>>t)&1)===0) t++; const b=n.toString(2); return W3_r04comp3(Q(t+1),[['the lever it drops out at is not counted',t],['the 1s of the new count are counted',b.split('').filter(c=>c==='1').length],['every lever up to the highest 1 of the count is counted',b.length],['the lever below the one it drops out at is flipped too',t+2],['only the lever it drops out at is counted',1],['the marbles dropped so far are counted',n],['the marbles before it are counted',n-1]]); },
  ln:(x,p,r)=>{ const n=wh(x); let t=0; while(((n>>t)&1)===0) t++; return qs(x)+' in twos is '+n.toString(2)+': '+t+' zero'+(t===1?'':'s')+' at the right end, so '+t+' + 1 = '+r; }});
/* rollover-answer: a counter of two levers makes every round four marbles, so a pile that is a multiple of four lasts pile ÷ 4 rounds */
nl('4·comp3.rounds',{cite:'the rollover-answer technique',mk:()=>({}),
  say:(p,x,nm)=>'in a game where each turn takes one, two or three marbles and the taker of the last marble wins, a machine with a counter of two levers plays second and makes every round four marbles; give how many rounds a pile of '+nm+' marbles lasts',
  f:x=>{ const n=wh(x); return n!==null&&n>0&&n%4===0&&n<=400?Q(n/4):null; },
  w:x=>{ const n=wh(x); return W3_r04comp3(Q(n/4),[['three marbles are taken to go every turn',n%3===0?n/3:null],['each round is taken as one marble a player',n/2],['each marble is taken as a round',n],['the column of two levers is taken to roll over at 8',n%8===0?n/8:null],['the last round is not counted',n/4-1],['the machine’s last take is counted as a round of its own',n/4+1]]); },
  ln:(x,p,r)=>'rounds of 4: '+qs(x)+' ÷ 4 = '+r});
/* rollover-answer: the machine feeds its own marbles until the counter rolls over, so its take brings the round to k */
nl('4·comp3.answer',{cite:'the rollover-answer technique',mk:()=>({k:pick([4,4,8])}),
  say:(p,x,nm)=>'a machine’s counter rolls over after '+p.k+' marbles; the other player takes '+nm+(wh(x)===1?' marble, fed':' marbles, each fed')+' through the counter, and the machine feeds its own until the counter rolls over; give how many marbles the machine takes',
  f:(x,p)=>{ const t=wh(x); return t!==null&&t>0&&t<p.k?Q(p.k-t):null; },
  w:(x,p)=>{ const t=wh(x); return W3_r04comp3(Q(p.k-t),[['the other player’s take is copied',t],['a whole round is taken',p.k],['the round is taken to end at '+(p.k-1)+', the largest the counter holds',p.k-1-t],['the two takes are added',p.k+t]]); },
  ln:(x,p,r)=>p.k+' − '+qs(x)+' = '+r});
sd('4·comp3.marbles','4·comp3','marbles dropped and taken',()=>pick([pick([1,2,3]),pick([12,16,20,24,40]),pick([5,9,11,13,19,23,30])]));
