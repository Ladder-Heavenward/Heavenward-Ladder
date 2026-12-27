/* 9·chme2 How Are Sulphuric, Nitric and Phosphoric Acid Made in Stages? (chemical engineering, rung 9). Techniques: contact-bed,
   absorbing, gauze, absorber, digesting, filter-wash. Numbers only from the page: S 32 → H₂SO₄ 98 and NH₃ 17 → HNO₃ 63 (one atom all
   the way); about 5 parts in 100 of the SO₂ left after bed 3, bed 4 changing 94% of the rest (93, 95 and 96 are cases); absorber acid about
   60%; 2.7 t of sulphuric acid and 4.8 t of gypsum for each tonne of P₂O₅; weak acid of 28% boiled to 54% by the trade's count.
   No link: the filter-wash technique's opposite-way washing gives no amount on the page; its boiling-down step is linked. */
//@nl
const W_r09chme2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* absorbing: the shares left unchanged multiply, parts in a hundred after bed 3 times parts in a hundred bed 4 leaves */
nl('9·chme2.left',{cite:'the absorbing technique',mk:()=>({c:pick([93,94,95,96])}),
  say:(p,x,nm)=>'after three contact beds and a tower between, '+nm+' parts in 100 of the sulphur dioxide are still unchanged, and the last bed changes '+p.c+'% of the rest; give the parts in 10,000 still unchanged',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=20?Q(n*(100-p.c)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r09chme2(Q(n*(100-p.c)),[['the shares left are added, not multiplied',n+100-p.c],['the share the last bed changes is used, not the share it leaves',n*p.c],['the parts in 10,000 are written as parts in 100',qm(Q(n*(100-p.c)),Q(1,100))],['only the last bed’s share left is counted',100-p.c],['only the share left after bed 3 is counted',n]]); },
  ln:(x,p,r)=>qs(x)+' in 100 × '+(100-p.c)+' in 100 = '+r+' in 10,000'});
sd('9·chme2.parts','9·chme2','parts in 100 left unchanged',()=>pick([2,3,4,5,6,8,10]));
//@st
const V_r09chme2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p/v.q>99999||v.q>999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const N_r09chme2=v=>v.q<=12&&v.p<=99999;
/* contact-bed: tonnes of sulphur burned to tonnes of sulphuric acid at full conversion, 98 for each 32 */
T('9·chme2.acid','9·chme2','tonnes','tonnes','the contact-bed technique',
  q=>q.v.p>0&&N_r09chme2(qm(q.v,Q(49,16)))&&q.v.p/q.v.q<=3000?{}:null,
  ()=>'that is the sulphur an acid plant burns and passes over its contact beds, one sulphur atom, 32, ending in one unit of acid, 98: find the sulphuric acid made at full conversion, in tonnes',
  (p,x)=>qm(x,Q(49,16)),
  (p,x)=>V_r09chme2(qm(x,Q(49,16)),[[qm(x,Q(16,49)),'the 98 over 32 is turned upside down'],[qm(x,Q(2)),'the sulphur dioxide’s 64 is used, not the acid’s 98'],[x,'a tonne of acid is taken for each tonne of sulphur'],[qm(x,Q(5,2)),'the sulphur trioxide’s 80 is used, not the acid’s 98']]));
/* gauze: tonnes of ammonia burned to tonnes of nitric acid at full yield, 63 for each 17 */
T('9·chme2.nitric','9·chme2','tonnes of ammonia a day','tonnes','the gauze technique',
  q=>q.v.p>0&&N_r09chme2(qm(q.v,Q(63,17)))&&q.v.p/q.v.q<=5000?{}:null,
  ()=>'that is the ammonia a nitric acid plant burns on its platinum gauze, one nitrogen atom all the way, 17 tonnes of ammonia ending in 63 of nitric acid: find the nitric acid made in a day at full yield, as pure acid, in tonnes',
  (p,x)=>qm(x,Q(63,17)),
  (p,x)=>V_r09chme2(qm(x,Q(63,17)),[[qm(x,Q(17,63)),'the 63 over 17 is turned upside down'],[x,'a tonne of acid is taken for each tonne of ammonia'],[qm(x,Q(30,17)),'the nitric oxide’s 30 is used, not the acid’s 63'],[qm(x,Q(46,17)),'the brown gas’s 46 is used, not the acid’s 63']]));
/* absorber: tonnes of pure nitric acid to tonnes of the absorber's product at about 60% */
T('9·chme2.weak','9·chme2','tonnes','tonnes','the absorber technique',
  q=>q.v.p>0&&N_r09chme2(qm(q.v,Q(5,3)))&&q.v.p/q.v.q<=50000?{}:null,
  ()=>'that is the nitric acid, counted as pure acid, washed down a tray absorber, and the acid leaving its bottom is about 60% acid, the rest water: find the absorber’s product, in tonnes',
  (p,x)=>qm(x,Q(5,3)),
  (p,x)=>V_r09chme2(qm(x,Q(5,3)),[[qm(x,Q(3,5)),'the pure acid is multiplied by 60%, not divided'],[qm(x,Q(2,5)),'only the water in it is counted'],[qm(x,Q(5,2)),'the 40% of water is used in place of the 60% of acid'],[qa(x,Q(60)),'60 is added']]));
/* digesting: tonnes of P₂O₅ to tonnes of sulphuric acid or of gypsum, 2.7 and 4.8 for each tonne */
T('9·chme2.digest','9·chme2','tonnes','tonnes','the digesting technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const m=pk([['sulphuric acid fed',Q(27,10),Q(24,5)],['gypsum made',Q(24,5),Q(27,10)]].filter(m=>N_r09chme2(qm(q.v,m[1]))&&q.v.p/q.v.q<=10000)); return m?{s:m[0],k:m[1],o:m[2]}:null; },
  p=>'that is the phosphate a phosphoric acid plant sells, counted by the trade as the oxide P₂O₅, and each tonne of it takes about 2.7 tonnes of sulphuric acid and leaves about 4.8 tonnes of gypsum: find the '+p.s+', in tonnes',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r09chme2(qm(x,p.k),[[qm(x,p.o),'the other figure is used'],[qd(x,p.k),'the phosphate is divided by the figure, not multiplied'],[qa(x,p.k),'the figure is added'],[qd(qm(x,Q(27,10)),Q(153,50)),'the acid is turned into sulphur by 9·chme2’s 3.06']]));
/* filter-wash: tonnes of weak acid at 28% to tonnes after boiling down to 54% by the trade's count */
T('9·chme2.boil','9·chme2','tonnes','tonnes','the filter-wash technique',
  q=>q.v.p>0&&N_r09chme2(qm(q.v,Q(14,27)))&&q.v.p/q.v.q<=50000?{}:null,
  ()=>'that is the filtered phosphoric acid, 28% by the trade’s count, boiled down under vacuum with steam from the sulphuric plant to 54%, the phosphate all kept: find the acid left, in tonnes',
  (p,x)=>qm(x,Q(14,27)),
  (p,x)=>V_r09chme2(qm(x,Q(14,27)),[[qm(x,Q(27,14)),'the strengths are turned round, as if boiling made more'],[qm(x,Q(13,27)),'the water boiled off is given, not the acid left'],[qm(x,Q(37,50)),'the 26 points of strength gained are taken off as a share'],[qm(x,Q(1,2)),'the strength is taken to double exactly']]));
//@src
S('9·chme2.s_sulphur','9·chme2','tonnes','liquid sulphur for an acid plant',()=>{ const n=pk([16,32,48,64,160,320]), w=pk(WHO); return {v:Q(n),story:w+' logs the liquid sulphur an acid plant burns in a day at '+AT()+': '+n+' tonnes.'}; });
S('9·chme2.s_ammonia','9·chme2','tonnes of ammonia a day','ammonia for a nitric acid plant',()=>{ const n=pk([17,34,51,85,170,340]), w=pk(WHO); return {v:Q(n),story:w+' logs the ammonia a nitric acid plant burns at '+AT()+': '+n+' tonnes a day.'}; });
S('9·chme2.s_weak','9·chme2','tonnes','filtered phosphoric acid',()=>{ const n=pk([27,54,270,540,1350,2700]), w=pk(WHO); return {v:Q(n),story:w+' weighs the filtered weak phosphoric acid a plant makes in a day at '+AT()+': '+n.toLocaleString('en-US')+' tonnes.'}; });
