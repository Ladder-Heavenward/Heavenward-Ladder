/* 9·math What Do the Numbers in a Name or a Size Tell You? (algebra). Techniques: wheel-code, gas-number, move-list, shoe-size,
   body-index, step-size, timber, smoke-card. Numbers only from the page: wheel code halves to axles (4-6-2 to 2C1); gas number plus 90
   gives carbon, hydrogen, fluorine, chlorine fills 2c + 2 less those; EU size is 3/2 of the last in cm, UK size 3 a last inch less 25;
   room for the toes 1.5 cm; band size to the nearest 5 cm; board foot = thickness × width (inches) × length (feet) ÷ 12; hoppus feet =
   (girth ÷ 4)² × length ÷ 144; smoke-card squares 10 mm apart, white share ((s − w)/s)². Prices a board foot are made-up cases.
   No link: move-list (squares and moves are names, not amounts; each row adding to 8 is a check, not a step), body-index (the ratios
   are decimals off a pair of heights, and the difference is a plain subtraction of two lengths the page gives), and the cup letter of
   the step-size technique (its answer is a letter). */
//@nl
/* wheel-code: a wheel code's counts are halved to axle counts */
nl('9·math.axles',{cite:'the wheel-code technique',mk:()=>({}),
  say:(p,x,nm)=>'an engine’s wheel code, counted along one side and doubled, adds to '+nm+' wheels; the axle code counts axles, two wheels to an axle: give its axles in all',
  f:x=>{ const n=wh(x); return n&&n>=4&&n%2===0&&n<=60?Q(n/2):null; },
  w:x=>[['the wheel counts are taken as axle counts',x],['the wheels are doubled again, as if counted on one side only',qm(x,Q(2))],['only one side’s half is halved again',qm(x,Q(1,4))]],
  ln:(x,p,r)=>'axles = wheels ÷ 2 = '+qs(x)+' ÷ 2 = '+r});
/* gas-number: add 90, read carbon, hydrogen, fluorine; chlorine fills the links left, 2c + 2 less h and f */
nl('9·math.chlorine',{cite:'the gas-number technique',mk:()=>({}),
  say:(p,x,nm)=>'a single gas has the number R-'+nm+'; add 90 to read its carbon, hydrogen and fluorine counts, and fill the links left on the chain with chlorine: give its chlorine atoms',
  f:x=>{ const n=wh(x); if(!n||n<10||n+90>999) return null; const s=n+90, c=Math.floor(s/100), h=Math.floor(s/10)%10, fl=s%10, cl=2*c+2-h-fl; return c>=1&&c<=3&&cl>=1?Q(cl):null; },
  w:x=>{ const s=wh(x)+90, c=Math.floor(s/100), h=Math.floor(s/10)%10, fl=s%10, cl=2*c+2-h-fl, n=wh(x), o=[];
    [[4*c-h-fl,'every carbon is given four free links, with none used to join the chain'],[cl+2,'the 2 for the chain’s ends is counted twice'],[2*Math.floor(n/100)+2-Math.floor(n/10)%10-n%10,'the 90 is not added first'],[cl-1,'one link too few is left for chlorine']]
      .forEach(([v,why])=>{ if(v>=1&&v<=99&&v!==cl&&!o.some(z=>wh(z[1])===v)) o.push([why,Q(v)]); }); return o.slice(0,3); },
  ln:(x,p,r)=>{ const s=wh(x)+90, c=Math.floor(s/100), h=Math.floor(s/10)%10, fl=s%10; return qs(x)+' + 90 = '+s+': c = '+c+', h = '+h+', f = '+fl+'; chlorine = '+(2*c+2)+' − '+h+' − '+fl+' = '+r; }});
/* shoe-size: European size is three halves of the last length in cm */
nl('9·math.eu',{cite:'the shoe-size technique',mk:()=>({}),
  say:(p,x,nm)=>'a shoe’s last is '+nm+' cm long, and in mainland Europe each size is two thirds of a centimetre of last: give the European size',
  f:x=>qpos(x)&&x.q<=4&&qlt(Q(10),x)&&qlt(x,Q(40))?qm(x,Q(3,2)):null,
  w:x=>[['the last is multiplied by two thirds instead of divided',qm(x,Q(2,3))],['each size is taken as one centimetre',x],['the size is taken as the last in thirds of a centimetre',qm(x,Q(3))]],
  ln:(x,p,r)=>'EU = 3/2 × '+qs(x)+' = '+r});
/* shoe-size: British size is 3 a last inch, less 25 */
nl('9·math.uk',{cite:'the shoe-size technique',mk:()=>({}),
  say:(p,x,nm)=>'a shoe’s last is '+nm+' inches long, and in Britain each size is a third of an inch with 25 taken off: give the British size',
  f:x=>qpos(x)&&x.q<=3&&qlt(Q(9),x)&&qlt(x,Q(14))?qsub(qm(x,Q(3)),Q(25)):null,
  w:x=>[['the 25 is added instead of taken off',qa(qm(x,Q(3)),Q(25))],['the 25 is left off',qm(x,Q(3))],['the European rule, three halves of the last, is used',qm(x,Q(3,2))]],
  ln:(x,p,r)=>'UK = 3 × '+qs(x)+' − 25 = '+r});
/* step-size: the band is the under-bust measure to the nearest 5 cm */
nl('9·math.band',{cite:'the step-size technique',mk:()=>({}),
  say:(p,x,nm)=>'a measure under the bust is '+nm+' cm, and the band size is that measure rounded to the nearest 5 cm: give the band size',
  f:x=>{ const n=wh(x); return n&&n>=55&&n<=150&&n%5!==0?Q(5*Math.round(n/5)):null; },
  w:x=>{ const n=wh(x), r=5*Math.round(n/5), o=[]; [[5*Math.floor(n/5),'the measure is always rounded down'],[5*Math.ceil(n/5),'the measure is always rounded up'],[10*Math.round(n/10),'the measure is rounded to the nearest 10 cm'],[n+5,'5 cm is added for room']]
    .forEach(([v,why])=>{ if(v!==r&&!o.some(z=>wh(z[1])===v)) o.push([why,Q(v)]); }); return o.slice(0,3); },
  ln:(x,p,r)=>qs(x)+' to the nearest 5 = '+r});
/* smoke-card: lines w wide on squares s apart leave a white share ((s − w)/s)², so the black share is one less that */
nl('9·math.black',{cite:'the smoke-card technique',mk:()=>({s:pick([2,3,4,6,9,12])}),
  say:(p,x,nm)=>'a smoke card is ruled with black lines '+nm+' mm wide on squares '+p.s+' mm apart, centre to centre: give the share of the card that is black',
  f:(x,p)=>{ if(!qpos(x)||!qlt(x,Q(p.s))) return null; const r=qd(qsub(Q(p.s),x),Q(p.s)), v=qsub(Q(1),qm(r,r)); return v.q<=12?v:null; },
  w:(x,p)=>{ const r=qd(qsub(Q(p.s),x),Q(p.s)); return [['the white share is given, not the black',qm(r,r)],['the white square is taken to shrink one way only',qsub(Q(1),r)],['the line is counted on both sides of the white square, so twice its width',qd(qm(x,Q(2)),Q(p.s))]]; },
  ln:(x,p,r)=>'1 − (('+p.s+' − '+qs(x)+') ÷ '+p.s+')² = '+r});
sd('9·math.counts','9·math','wheel counts, gas numbers and sizes',()=>pick([pick([4,6,8,10,12,14]),pick([11,12,13,22,23,113,114,142,124]),pick([24,26,28,30]),pick([2,3,4,5,6]),pick([10,11,12,13,Q(32,3),Q(35,3)]),pick([63,68,71,73,77,82,88])]));
//@st
/* shoe-size: a foot length to its last length, plus room for the toes */
T('9·math.last','9·math','centimetres','centimetres','the shoe-size technique',
  q=>{ const r=pk([Q(3,2),Q(1),Q(2)]); return q.v.q<=4&&qf(q.v)>=10&&qf(q.v)<=35?{r}:null; },
  p=>'that is the length of a foot, and a shoe is made on a last that is the foot plus '+qs(p.r)+' cm of room for the toes: find the last’s length in centimetres',
  (p,x)=>qa(x,p.r),
  (p,x)=>[[qa(x,qm(p.r,Q(2))),'the room is counted at both ends of the foot'],[qa(x,qn(p.r)),'the room is taken off the foot'],[qm(x,Q(3,2)),'the foot is turned straight into a European size']],{par:1});
SING['board feet']='board foot'; SING['hoppus feet']='hoppus foot';
/* timber: a sawn board's length in feet to board feet, thickness × width in inches × length ÷ 12 */
T('9·math.board','9·math','feet','board feet','the timber technique',
  q=>{ if(q.sub==='log') return null; const c=pk([[2,6],[1,12],[2,4],[1,6],[2,8],[3,4],[2,12]].filter(([t,w])=>(v=>nice(v)&&v.q<=12)(qm(q.v,Q(t*w,12)))&&qf(q.v)<=40)); return c?{t:c[0],w:c[1]}:null; },
  p=>'that is the length of a sawn board '+p.t+' inches thick and '+p.w+' inches wide, and a board foot is 1 inch by 12 inches by 1 foot: find the board feet in it',
  (p,x)=>qm(x,Q(p.t*p.w,12)),
  (p,x)=>[[qm(x,Q(p.t*p.w)),'the 12 inches of a board foot’s width are left out'],[qm(x,Q(p.t*p.w,144)),'the feet are turned to inches as well, dividing by 12 twice'],[qm(x,Q(p.t+p.w,12)),'the thickness and width are added, not multiplied']]);
/* timber: a round log's length to hoppus feet, the square of a quarter of its girth (inches) × length (feet) ÷ 144 */
T('9·math.hoppus','9·math','feet','hoppus feet','the timber technique',
  q=>{ if(q.sub==='board') return null; const g=pk([48,64,72,80,96].filter(g=>{ const v=qm(q.v,Q(g*g,16*144)); return (v=>nice(v)&&v.q<=12)(v)&&qf(v)<=2000; })); return g&&qf(q.v)<=60?{g}:null; },
  p=>'that is the length of a round log '+p.g+' inches round its middle, priced by the old rule as a squared beam whose side is a quarter of the girth: find its measure in hoppus feet, the side squared in square inches over 144, times the length',
  (p,x)=>qm(x,Q(p.g*p.g,16*144)),
  (p,x)=>[[qm(x,Q(p.g*p.g,144)),'the girth is squared without taking a quarter first'],[qm(x,Q(p.g,4*12)),'the quarter girth is not squared'],[qm(x,Q(p.g*p.g,16*12)),'the square inches are divided by 12, not 144']]);
/* timber: a squared beam's hoppus feet are cubic feet, and a cubic foot is 12 board feet */
T('9·math.sawn','9·math','hoppus feet','board feet','the timber technique',
  q=>(v=>nice(v)&&v.q<=12)(qm(q.v,Q(12)))&&qf(q.v)<=4000?{}:null,
  ()=>'that is the measure of a log as the squared beam the old rule prices; a hoppus foot is a cubic foot of that beam, and a board foot, 1 inch by 12 inches by 1 foot, is a twelfth of a cubic foot: find the board feet the beam holds',
  (p,x)=>qm(x,Q(12)),
  (p,x)=>[[qd(x,Q(12)),'the board foot is taken as twelve cubic feet'],[qm(x,Q(144)),'the 144 square inches of a square foot are used'],[x,'a hoppus foot is taken as one board foot']]);
/* timber: board feet to dollars, at a price a board foot (a made-up case) */
T('9·math.price','9·math','board feet','dollars','the timber technique',
  q=>{ const c=pk([Q(2),Q(3),Q(4),Q(5,2),Q(3,2)].filter(c=>(v=>nice(v)&&v.q<=12)(qm(q.v,c))&&qf(q.v)<=5000)); return c?{c}:null; },
  p=>'that is the board feet of sawn wood sold at '+qs(p.c)+' dollars a board foot: find the price in dollars',
  (p,x)=>qm(x,p.c),
  (p,x)=>[[qd(x,p.c),'the board feet are divided by the price'],[qm(x,qm(p.c,Q(12))),'each board foot is priced as a cubic foot'],[qa(x,p.c),'the price is added once']]);
//@src
S('9·math.s_board','9·math','feet','a sawn board',()=>{ const n=pk([6,8,10,12,14,16]), w=pk(WHO); return {v:Q(n),sub:'board',story:w+' buys a sawn board at '+AT()+': it is '+n+' feet long.'}; });
S('9·math.s_foot','9·math','centimetres','a foot measured',()=>{ const n=pk([Q(53,2),Q(25),Q(24),Q(27),Q(55,2),Q(23)]), w=pk(WHO); return {v:n,story:w+' stands on a ruler at '+AT()+': the foot is '+qs(n)+' cm long.'}; });
S('9·math.s_log','9·math','feet','a round log',()=>{ const n=pk([10,12,16,18,20,24]), w=pk(WHO); return {v:Q(n),sub:'log',story:w+' looks over a round log for sale at '+AT()+': it is '+n+' feet long.'}; });
S('9·math.s_hoppus','9·math','hoppus feet','a log priced by the old rule',()=>{ const n=pk([10,12,20,25,30,36,40]), w=pk(WHO); return {v:Q(n),story:w+' reads the timber merchant’s tag on a round log at '+AT()+': '+n+' hoppus feet.'}; });
