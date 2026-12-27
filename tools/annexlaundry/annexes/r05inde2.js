/* 5·inde2 How Hot Is Too Hot to Keep Working Hard? (industrial engineering, rung 5: fractions allowed). Techniques: three-reading,
   heat-index, limit, work-rest, rotation. Numbers only from the page: wet 26, globe 40, air 33; index 7/10 wet + 3/10 globe indoors
   (30.2 at the swab place, 23.2 at the cold end, 22.0 in the booth); a table of round numbers for working: rest 115 W, light 180 W
   limit 31.0, moderate 300 W limit 28.0, heavy 415 W limit 26.0, very heavy 520 W limit 25.0; averaged cost rounded up to the next
   row; 10 minutes an hour beside the machine, 35 with rest in the booth; six lifts a minute, 2880 a shift, 720 each among four
   posts changed every two hours. Other readings and hot and cool places are stated cases.
   No link: the three-reading technique is how to measure (wick, globe, shade, waiting for the globe to settle); its one sum,
   globe less air, only names the shine and is not used again. */
//@nl
const W_r05inde2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||qe(q,r)||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* rotation: each person's lifts in a shift of 8 hours when the lifting post is shared round a ring of posts */
nl('5·inde2.lifts',{cite:'the rotation technique',mk:()=>({k:pick([4,4,3,2])}),
  say:(p,x,nm)=>'lifting cartons at a post takes '+nm+' lifts a minute, and the post is shared in turns round a ring of '+p.k+' posts and '+p.k+' people over a shift of 8 hours; give the lifts each person makes',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=20?Q(n*480/p.k):null; },
  w:(x,p)=>{ const n=wh(x), r=n*480/p.k; return W_r05inde2(Q(r),[['the hours are not turned into minutes',Q(n*8,p.k)],['one hour’s lifts are shared, not the whole shift’s',Q(n*60,p.k)],['the lifts are shared among one more person than the posts',Q(n*480,p.k+1)],['one person’s two hours are taken for the shift',n*120]]); },
  ln:(x,p,r)=>qs(x)+' × 60 × 8 ÷ '+p.k+' = '+r});
/* rotation: a person's averaged energy cost over the shift, equal hours at each post of the ring */
nl('5·inde2.shift',{cite:'the rotation technique',mk:()=>pick([{a:180,b:300,c:300,t:'one light at 180 W and two moderate at 300 W'},{a:180,b:180,c:300,t:'two light at 180 W and one moderate at 300 W'},{a:180,b:300,c:180,t:'two light at 180 W and one moderate at 300 W'}]),
  say:(p,x,nm)=>'a ring of four posts is shared in equal turns over a shift; one post is heavy at '+nm+' watts and the other three are '+p.t+'; give each person’s averaged energy cost, in watts',
  f:(x,p)=>{ const n=wh(x); return n&&n>=300&&n<=600&&(n+p.a+p.b+p.c)%4===0?Q((n+p.a+p.b+p.c)/4):null; },
  w:(x,p)=>{ const n=wh(x), r=Q(n+p.a+p.b+p.c,4); return W_r05inde2(r,[['the heavy post is taken as the cost all shift',n],['each person is taken to hold the heavy post half the shift',qd(qa(Q(n),Q(p.a+p.b+p.c,3)),Q(2))],['the heavy post is left out',Q(p.a+p.b+p.c,3)]]); },
  ln:(x,p,r)=>'('+qs(x)+' + '+p.a+' + '+p.b+' + '+p.c+') ÷ 4 = '+r});
sd('5·inde2.counts','5·inde2','lifts a minute and watts',()=>pick([pick([4,5,6,8,10]),pick([520,400,500,340,460])]));
//@st
const V_r05inde2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* heat-index: a wet reading to the heat index indoors, seven tenths of the wet reading plus three tenths of the globe reading */
T('5·inde2.index','5·inde2','°C','°C','the heat-index technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<10||q.v.p>32) return null; const g=pk([40,26,29,35,45,27,38,31,33,42,44,36,28,32].filter(g=>g>q.v.p&&g%5===q.v.p%5)); return g?{g}:null; },
  p=>'that is the wet reading at a workplace indoors, out of the sun, and the globe reading there is '+p.g+' °C; the heat index is seven tenths of the wet reading plus three tenths of the globe reading: find it, in °C',
  (p,x)=>qa(qm(x,Q(7,10)),Q(3*p.g,10)),
  (p,x)=>V_r05inde2(qa(qm(x,Q(7,10)),Q(3*p.g,10)),[[qa(qm(x,Q(3,10)),Q(7*p.g,10)),'the weights are swapped, the globe taking seven tenths'],[qd(qa(x,Q(p.g)),Q(2)),'the two readings are simply averaged'],[qm(x,Q(7,10)),'the globe reading is left out']]),{par:1});
const ROW_r05inde2=[[180,31],[300,28],[415,26],[520,25]];
/* limit: a task's averaged energy cost to the limit of the table row it rounds up to */
T('5·inde2.limit','5·inde2','watts','°C','the limit technique',
  (q,c)=>{ const v=qf(q.v); return v>115&&v<=520&&!ROW_r05inde2.some(r=>r[0]===v)?{}:null; },
  ()=>'that is the averaged energy cost of a task over the hour; a table of tasks gives the limit of the heat index for working all hour: light to 180 W 31 °C, moderate to 300 W 28 °C, heavy to 415 W 26 °C, very heavy to 520 W 25 °C, a cost between rows rounded up to the next row: find the limit, in °C',
  (p,x)=>{ const v=qf(x); return Q(ROW_r05inde2.find(r=>r[0]>=v)[1]); },
  (p,x)=>{ const v=qf(x), i=ROW_r05inde2.findIndex(r=>r[0]>=v), n=ROW_r05inde2.reduce((b,r)=>Math.abs(r[0]-v)<Math.abs(b[0]-v)?r:b);
    return V_r05inde2(Q(ROW_r05inde2[i][1]),[[Q(n[1]),'the cost is rounded to the nearer row, not up'],[i>0?Q(ROW_r05inde2[i-1][1]):null,'the row below is read, the bold side'],[i<2?Q(ROW_r05inde2[i+2][1]):null,'the row after the next is read'],[Q(31),'the light row is used for every task']]); });
/* work-rest: minutes of a task in each hour to the hour's averaged energy cost, rest at 115 W */
T('5·inde2.cost','5·inde2','minutes','watts','the work-rest technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<5||q.v.p>55) return null; const k=pk([415,415,300,520].filter(k=>nice(Q(q.v.p*k+(60-q.v.p)*115,60)))); return k?{k}:null; },
  p=>'that is how many minutes of each hour are spent at a task costing '+p.k+' W, the rest of the hour resting at 115 W; the cost is averaged over the hour, each part weighted by its minutes: find the hour’s averaged energy cost, in watts',
  (p,x)=>Q(x.p*p.k+(60-x.p)*115,60),
  (p,x)=>V_r05inde2(Q(x.p*p.k+(60-x.p)*115,60),[[Q((p.k+115)/2),'the two costs are simply averaged, not weighted by minutes'],[Q(x.p*p.k,60),'the rest minutes are left out'],[Q(p.k),'the task’s cost is taken for the whole hour']]));
/* work-rest: minutes of a task in each hour to the hour's averaged heat index, the rest taken somewhere cooler */
T('5·inde2.avg','5·inde2','minutes','°C','the work-rest technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<5||q.v.p>55) return null; return pk([{h:30,r:22},{h:32,r:22},{h:29,r:23},{h:30,r:24}]); },
  p=>'that is how many minutes of each hour are worked at a post whose heat index is '+p.h+' °C, the rest taken in a cooled booth at '+p.r+' °C; the index is averaged over the hour, each place weighted by its minutes: find the hour’s averaged heat index, in °C',
  (p,x)=>Q(x.p*p.h+(60-x.p)*p.r,60),
  (p,x)=>V_r05inde2(Q(x.p*p.h+(60-x.p)*p.r,60),[[Q(p.h+p.r,2),'the two places are simply averaged'],[Q(p.h),'rest is taken as if beside the post'],[Q(x.p*p.r+(60-x.p)*p.h,60),'the minutes are given to the wrong places']]));
//@src
S('5·inde2.s_wet','5·inde2','°C','a wet-wick reading',()=>{ const n=pk([26,22,19,24,28]), w=pk(WHO); return {v:Q(n),story:w+' reads a wet-wick thermometer at the height of the work at '+AT()+', the globe beside it settled: '+n+' °C.'}; });
S('5·inde2.s_min','5·inde2','minutes','minutes of hard work an hour',()=>{ const n=pk([10,15,20,30,35,40]), w=pk(WHO); return {v:Q(n),story:w+' sets a work and rest plan at '+AT()+': '+n+' minutes of each hour at a hot, heavy task.'}; });
S('5·inde2.s_task','5·inde2','watts','a task’s energy cost',()=>{ const n=pk([165,190,250,290,315,400]), w=pk(WHO); return {v:Q(n),story:w+' works out the averaged energy cost of an hour of work and rest at '+AT()+': '+n+' watts.'}; });
