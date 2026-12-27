/* 5·math Can One Line of Ratios Settle a Surprise? (mathematics, rung 5: fractions, squares and powers allowed). Techniques:
   steady-part, swap, widening, going-round, base-share, weighted-rate, part-to-whole, cost-per-use, distance-number,
   carrying-rate, skin-and-bulk. Numbers only from the page: 100 kg of potatoes, 99 then 98 parts in 100 water, 50 kg; ten
   spoonfuls each, 10/11; a fence moved out d adds 8d; a coin round a square box, 4 + 1 = 5 turns; flour 500 g, water 325 (65),
   salt 2, yeast 1, 168, 1008 g of dough to 600 g of flour (water 57, 72 and 47 percent are stated cases); a two and a three, 3/2 of a two, five of ten and four of ten, 6/10;
   a foot 26 cm, height 6 to 7 times, 13/2 on average, 169 cm; boots 10 coins for one winter, 50 for ten; house numbers, ten metres
   a number; 125 megabytes a second; cubes 10 and 20 cm, skin 600 and 2400 cm², 3/5 and 3/10 cm² a cm³. Other amounts are stated
   cases. All techniques linked. */
//@nl
const W_r05math=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||qe(q,r)||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* swap: n spoonfuls in each cup, one moved each way: the milk in the tea, and so the tea in the milk, is n/(n + 1) */
nl('5·math.swap',{cite:'the swap technique',mk:()=>({}),
  say:(p,x,nm)=>'a cup of tea and a cup of milk hold '+nm+' spoonfuls each; one spoonful of milk goes into the tea, it is stirred, and one spoonful of the mixture comes back; give the spoonfuls of tea in the milk cup',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=11?Q(n,n+1):null; },
  w:x=>{ const n=wh(x); return W_r05math(Q(n,n+1),[['the whole spoonful moved back is taken as tea',1],['the milk carried back is given, not the tea',Q(1,n+1)],['the cup is taken to hold n parts, not n + 1, after the first spoonful',Q(n-1,n)],['the tea is taken as all that went back less the milk, counted from n',Q(1,n)]]); },
  ln:(x,p,r)=>'tea in the spoonful back = '+qs(x)+'/('+qs(x)+' + 1) = '+r});
/* going-round: a coin rolled once round the outside of a shape of n sides, each k rim lengths long */
nl('5·math.roll',{cite:'the going-round technique',mk:()=>({k:pick([1,1,2,3]),out:pick([1,1,0])}),
  say:(p,x,nm)=>'a coin is rolled once round the '+(p.out?'outside':'inside')+' of a closed shape with '+nm+' straight sides, each '+(p.k===1?'one rim length':p.k+' rim lengths')+' long, without slipping; give the turns it makes',
  f:(x,p)=>{ const n=wh(x); return n&&n>=3&&n<=12?Q(n*p.k+(p.out?1:-1)):null; },
  w:(x,p)=>{ const n=wh(x), r=n*p.k+(p.out?1:-1); return W_r05math(Q(r),[['only the rolling is counted',n*p.k],[p.out?'the turn from going round is taken off, as for the inside':'the turn from going round is added, as for the outside',n*p.k+(p.out?-1:1)],['a whole turn is added at each corner',n*p.k+n],['a turn is counted for each side, not each rim length',n+(p.out?1:-1)]]); },
  ln:(x,p,r)=>qs(x)+' · '+p.k+(p.out?' + 1':' − 1')+' = '+r});
/* weighted-rate: successes worth w against a base worth b, over the attempts */
nl('5·math.fair',{cite:'the weighted-rate technique',mk:()=>({a:pick([10,10,12,6,8]),w:pick([[3,2],[3,2],[1,2]])}),
  say:(p,x,nm)=>'a player makes '+nm+' shots out of '+p.a+', each worth '+p.w[0]+' against a base shot worth '+p.w[1]+'; give the fair rate, each success counted as its worth over the base worth, over the attempts',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=p.a?qd(Q(n*p.w[0],p.w[1]),Q(p.a)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r05math(qd(Q(n*p.w[0],p.w[1]),Q(p.a)),[['the plain rate is given',Q(n,p.a)],['the worth is used whole, not over the base',Q(n*p.w[0],p.a)],['the worth ratio is turned over',Q(n*p.w[1],p.w[0]*p.a)],['the points are given, not a rate',n*p.w[0]]]); },
  ln:(x,p,r)=>qs(x)+' · '+p.w[0]+'/'+p.w[1]+' ÷ '+p.a+' = '+r});
/* distance-number: two house numbers on one road differ by n, every number ten metres */
nl('5·math.house',{cite:'the distance-number technique',mk:()=>({u:pick([10,10,5,2])}),
  say:(p,x,nm)=>'on a road where every '+p.u+' metres from a fixed line adds one to a house’s number, two houses’ numbers differ by '+nm+'; give the metres between them',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n*p.u<=999?Q(n*p.u):null; },
  w:(x,p)=>{ const n=wh(x); return W_r05math(Q(n*p.u),[['the number gap is taken as metres',n],['odd and even sides are taken to share the numbers, so the gap is halved',Q(n*p.u,2)],['the gap is divided by the step, not multiplied',Q(n,p.u)],['one more number is counted, as if counting houses',(n+1)*p.u]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.u+' = '+r});
/* skin-and-bulk: multiplying every length by k divides the skin for each unit of bulk by k */
nl('5·math.skinbulk',{cite:'the skin-and-bulk technique',mk:()=>({k:pick([2,2,3,4])}),
  say:(p,x,nm)=>'a block has '+nm+' square centimetres of skin for each cubic centimetre of bulk, and every length of it is multiplied by '+p.k+'; give the skin for each cubic centimetre of the bigger block',
  f:(x,p)=>qpos(x)?qd(x,Q(p.k)):null,
  w:(x,p)=>W_r05math(qd(x,Q(p.k)),[['the skin is taken to grow with the bulk, so the share stays',x],['the share is multiplied by k, as if the bigger had more outside',qm(x,Q(p.k))],['the share is divided by k², the skin’s growth',qd(x,Q(p.k*p.k))],['the share is divided by k³, the bulk’s growth',qd(x,Q(p.k*p.k*p.k))]]),
  ln:(x,p,r)=>qs(x)+' · '+p.k+'² ÷ '+p.k+'³ = '+qs(x)+' ÷ '+p.k+' = '+r});
sd('5·math.counts','5·math','spoonfuls, sides, shots, number gaps and skin shares',()=>pick([pick([3,4,5,6,8,10]),pick([4,5,6,8]),pick([12,24,48,60,90]),pick([Q(3,5),Q(6,5),Q(3,10),Q(1,2)])]));
//@st
const V_r05math=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r05math=(a,b)=>qa(a,qm(b,Q(-1)));
/* steady-part: a mixture's weight to its weight when its water share falls from a to b in 100, the dry part steady */
T('5·math.dry','5·math','kilograms','kilograms','the steady-part technique',
  (q,c)=>{ const m=pk([[99,98],[99,98],[90,80],[95,90],[98,96],[99,96],[90,75]].filter(([a,b])=>{ const v=qm(q.v,Q(100-a,100-b)); return nice(v)&&v.q<=4&&qf(q.v)<=5000; })); return m?{a:m[0],b:m[1]}:null; },
  p=>'that is the weight of a heap of fresh produce whose weight is '+p.a+' parts in 100 water; it is dried until the water is '+p.b+' parts in 100, and drying takes only water: find its weight now in kilograms',
  (p,x)=>qm(x,Q(100-p.a,100-p.b)),
  (p,x)=>V_r05math(qm(x,Q(100-p.a,100-p.b)),[[qm(x,Q(100-(p.a-p.b),100)),'the weight is taken to fall by as many percent as the water share'],[qm(x,Q(100-p.a,100)),'the dry part is given, not the new whole'],[qm(x,Q(p.b,p.a)),'the water shares are used in place of the dry shares'],[qm(x,Q(100-p.b,100-p.a)),'the dry shares are put the wrong way up']]));
/* widening: the distance a square's fence moves out on every side to the extra fence, 8 times it */
T('5·math.fence','5·math','metres','metres','the widening technique',
  q=>q.v.p>0&&qf(q.v)<=200?{}:null,
  ()=>'that is how far a fence round a square plot is moved out on every side, whatever the plot’s size: find how many more metres of fence it needs',
  (p,x)=>qm(x,Q(8)),
  (p,x)=>V_r05math(qm(x,Q(8)),[[qm(x,Q(4)),'the move is added once to each side, not at both ends'],[qm(x,Q(2)),'only one side’s growth is counted'],[qm(x,Q(16)),'each side is taken to grow by four times the move'],[qm(x,x),'the move is squared, as if area were asked']]));
/* base-share: grams of dough to grams of flour, the parts written as percents of the flour adding to s */
T('5·math.flour','5·math','grams','grams','the base-share technique',
  (q,c)=>{ const m=pk([[65,168],[65,168],[57,160],[72,175],[47,150]].filter(m=>{ const v=qm(q.v,Q(100,m[1])); return nice(v)&&v.q<=8&&qf(q.v)<=20000; })); return m?{w:m[0],s:m[1]}:null; },
  p=>'that is the weight of a dough whose recipe is written against its flour: water '+p.w+', salt 2 and yeast 1 percent of the flour, so the dough is '+p.s+' percent of the flour: find the flour in grams',
  (p,x)=>qm(x,Q(100,p.s)),
  (p,x)=>V_r05math(qm(x,Q(100,p.s)),[[qm(x,Q(p.s,100)),'the dough is multiplied by its share instead of divided'],[qm(x,Q(100-p.s+100,100)),'the other shares are taken off the dough as percents of the whole'],[qm(x,Q(100,100+p.w)),'only the water is counted with the flour'],[qd(x,Q(2)),'the flour is taken as half the dough']]));
/* base-share: grams of flour to grams of an ingredient written as a percent of the flour */
T('5·math.water','5·math','grams','grams','the base-share technique',
  (q,c)=>{ const m=pk([[65,'water',168],[60,'water',163],[2,'salt',168],[1,'yeast',168],[70,'water',173]].filter(m=>{ const v=qm(q.v,Q(m[0],100)); return nice(v)&&v.q<=2&&qf(q.v)<=20000; })); return m?{w:m[0],what:m[1],s:m[2]}:null; },
  p=>'that is the flour in a batch of bread whose recipe gives each part as a percent of the flour, and the '+p.what+' is '+p.w+' percent: find the '+p.what+' in grams',
  (p,x)=>qm(x,Q(p.w,100)),
  (p,x)=>V_r05math(qm(x,Q(p.w,100)),[[qm(x,Q(p.w,p.s)),'the percent is taken of the whole dough'],[qm(x,Q(p.w,10)),'the percent is read as parts in ten'],[qm(x,Q(100,p.w)),'the flour is divided by the share'],[qm(x,Q(100+p.w,100)),'the flour is counted in with the '+p.what]]));
/* part-to-whole: a grown person's foot length to an estimate of height, 13/2 times on average */
T('5·math.foot','5·math','centimetres','centimetres','the part-to-whole technique',
  (q,c)=>{ const v=qm(q.v,Q(13,2)); return qf(q.v)>=14&&qf(q.v)<=40&&nice(v)&&v.q<=4?{}:null; },
  ()=>'that is the length of a grown person’s bare foot, and in grown people height is between about 6 and 7 times foot length, near 6½ on average: find the usual estimate of the height in centimetres, the middle of the range to be given',
  (p,x)=>qm(x,Q(13,2)),
  (p,x)=>V_r05math(qm(x,Q(13,2)),[[qm(x,Q(6)),'the low end of the ratio is taken as its middle'],[qm(x,Q(7)),'the high end of the ratio is taken as its middle'],[qd(x,Q(13,2)),'the foot is divided by the ratio'],[qa(x,Q(13,2)),'the ratio is added to the foot']]));
/* cost-per-use: the price of boots that last n winters to their cost over ten winters */
T('5·math.boots','5·math','coins','coins','the cost-per-use technique',
  (q,c)=>{ const n=pk([1,2,5].filter(n=>{ const v=qm(q.v,Q(10,n)); return nice(v)&&v.q===1&&qf(q.v)<=2000; })); return n?{n}:null; },
  p=>'that is the price of a pair of boots that last '+(p.n===1?'one winter':p.n+' winters')+', a new pair bought each time one wears out: find what boots of this kind cost over ten winters, in coins',
  (p,x)=>qm(x,Q(10,p.n)),
  (p,x)=>V_r05math(qm(x,Q(10,p.n)),[[x,'the price at the till is taken as the whole cost'],[qd(x,Q(p.n)),'the cost a winter is given, not the cost over ten'],[qm(x,Q(10*p.n)),'the winters a pair lasts are multiplied in, not divided'],[qm(x,Q(p.n,10)),'the ratio is put the wrong way up']]));
/* carrying-rate: megabytes of message to the seconds a wire takes at 125 megabytes of message a second */
T('5·math.wire','5·math','megabytes','seconds','the carrying-rate technique',
  (q,c)=>{ const r=pk([125,125,100,250].filter(r=>{ const v=qd(q.v,Q(r)); return nice(v)&&v.q<=4&&qf(v)>=1; })); return r?{r}:null; },
  p=>'that is a load of data to send down a wire that delivers '+p.r+' megabytes of the message a second once the packing is taken off: find the seconds it takes',
  (p,x)=>qd(x,Q(p.r)),
  (p,x)=>V_r05math(qd(x,Q(p.r)),[[qm(x,Q(p.r)),'the load is multiplied by the rate'],[qd(x,Q(60*p.r)),'the rate is taken as a rate a minute'],[qd(x,Q(8*p.r)),'the megabytes are taken as megabits'],[qd(Q(p.r),x),'the rate is divided by the load']]));
/* skin-and-bulk: the side of a cube to its skin, six square faces */
T('5·math.skin','5·math','centimetres','square centimetres','the skin-and-bulk technique',
  (q,c)=>q.v.p>0&&q.v.q<=2&&qf(q.v)<=60?{}:null,
  ()=>'that is the side of a cube of ice, and its skin is the whole area of its outside, six square faces: find the skin in square centimetres',
  (p,x)=>qm(Q(6),qm(x,x)),
  (p,x)=>V_r05math(qm(Q(6),qm(x,x)),[[qm(Q(4),qm(x,x)),'only four faces are counted'],[qm(x,x),'one face is given'],[qm(Q(6),x),'the side is not squared'],[qm(x,qm(x,x)),'the bulk is given, not the skin']]));
//@src
S('5·math.s_spud','5·math','kilograms','fresh produce to dry',()=>{ const n=pk([50,100,200,300,400,600]), w=pk(WHO); return {v:Q(n),story:w+' sets out fresh produce to dry at '+AT()+': '+n+' kilograms.'}; });
S('5·math.s_foot','5·math','centimetres','a footprint',()=>{ const n=pk([22,24,25,26,27,28,30]), w=pk(WHO); return {v:Q(n),story:w+' measures a grown person’s bare footprint at '+AT()+': '+n+' centimetres long.'}; });
