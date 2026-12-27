/* 9·chme4 How Close Does a Real Tray Come to an Ideal One? (chemical engineering, rung 9). Techniques: tray-window, deck-choice,
   closeness, whole-efficiency, wiped-film, short-path. Numbers only from the page: carry-over speed 0.07 × √((800 − 2) ÷ 2), design at
   about 80%; turndown 110 over 40, plain holes about 2, valves 4 to 5, caps 8 or more; closeness 12 over 16; the rule's table (0.87,
   0.73, 0.58, 0.49, 0.41, 0.33), 14 ideal stages, round up; 7 mbar lost a tray (5 and 10 are cases); free flight about 68 nm at the
   air's pressure, running backwards with the pressure, a millionth of it (two and five millionths are cases). All techniques linked. */
//@nl
const W_r09chme4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const EN_r09chme4={87:73,73:58,58:49,49:41,41:33}, EP_r09chme4={73:87,58:73,49:58,41:49,33:41};
const RT_r09chme4=n=>{ if(n==null||n<0) return null; const r=Math.round(Math.sqrt(n)); return r*r===n?r:null; };
const RQ_r09chme4=x=>{ if(!x||!(x.p>0)) return null; const a=RT_r09chme4(x.p), b=RT_r09chme4(x.q); return a&&b?Q(a,b):null; };
/* tray-window: carry-over speed, 0.07 m a second times the root of (liquid less vapour density) over vapour density, in cm a second */
nl('9·chme4.carry',{cite:'the tray-window technique',mk:()=>({}),
  say:(p,x,nm)=>'on a tray the liquid’s density less the vapour’s, over the vapour’s, is '+nm+'; the carry-over speed is 0.07 metres a second times the square root of that: give it in centimetres a second',
  f:x=>{ const r=x&&x.p>0&&x.p<=100*x.q&&x.p>=x.q?RQ_r09chme4(x):null; return r?qm(r,Q(7)):null; },
  w:x=>{ const r=RQ_r09chme4(x); return W_r09chme4(qm(r,Q(7)),[['the square root is left out',qm(x,Q(7))],['the 0.07 is left out',r],['the 0.07 is read as 0.7',qm(r,Q(70))],['the ratio is halved, not rooted',qm(x,Q(7,2))]]); },
  ln:(x,p,r)=>'7 cm/s × √'+qs(x)+' = 7 × '+qs(RQ_r09chme4(x))+' = '+r});
/* deck-choice: turndown, the highest good rate over the lowest */
nl('9·chme4.turn',{cite:'the deck-choice technique',mk:()=>({l:pick([20,25,40,50])}),
  say:(p,x,nm)=>'a column must run from '+p.l+'% of its design rate in a slow season to '+nm+'% at peak; give the turndown its trays need',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.l&&n<=200?Q(n,p.l):null; },
  w:(x,p)=>{ const n=wh(x); return W_r09chme4(Q(n,p.l),[['the turndown is turned upside down',Q(p.l,n)],['the lowest rate is taken off the highest',n-p.l],['the design rate is taken as the highest',Q(100,p.l)],['the rates are added',n+p.l]]); },
  ln:(x,p,r)=>'turndown = '+qs(x)+' ÷ '+p.l+' = '+r});
/* closeness: the actual rise in the vapour's light share over the rise it would have settled */
nl('9·chme4.close',{cite:'the closeness technique',mk:()=>({s:pick([10,12,16,20,24])}),
  say:(p,x,nm)=>'across one tray the vapour’s light share rises by '+nm+' points, and had it left settled with the liquid leaving the tray it would have risen '+p.s+' points; give the tray’s closeness',
  f:(x,p)=>{ const n=wh(x); return n&&n<p.s?Q(n,p.s):null; },
  w:(x,p)=>{ const n=wh(x); return W_r09chme4(Q(n,p.s),[['the closeness is turned upside down',Q(p.s,n)],['the shortfall is given, not the closeness',Q(p.s-n,p.s)],['the actual rise is taken over the two rises together',Q(n,p.s+n)],['the rise itself is taken as the closeness',n]]); },
  ln:(x,p,r)=>'E = '+qs(x)+' ÷ '+p.s+' = '+r});
/* whole-efficiency: real trays from ideal stages, the efficiency read from the rule's table, rounded up */
nl('9·chme4.trays',{cite:'the whole-efficiency technique',mk:()=>pick([{k:'0.1',e:87},{k:'0.2',e:73},{k:'0.5',e:58},{k:'1',e:49},{k:'2',e:41},{k:'5',e:33}]),
  say:(p,x,nm)=>'a new column needs '+nm+' ideal stages, and its split ease times its liquid’s thickness is '+p.k+', for which the rule from many columns reads a whole efficiency of about 0.'+p.e+'; give the real trays',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=150?Q(Math.ceil(n*100/p.e-1e-9)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r09chme4(Q(Math.ceil(n*100/p.e-1e-9)),[['the stages are multiplied by the efficiency',Math.ceil(n*p.e/100-1e-9)],['the trays are rounded down',Math.floor(n*100/p.e+1e-9)],['the old rule of seven tenths is used for every column',Math.ceil(n*10/7-1e-9)],['each ideal stage is taken as one real tray',n],['the efficiency is read from the next row down',Math.ceil(n*100/(EN_r09chme4[p.e]||33)-1e-9)],['a spare tray is added after rounding up',Math.ceil(n*100/p.e-1e-9)+1],['the efficiency is read from the row above',Math.ceil(n*100/(EP_r09chme4[p.e]||87)-1e-9)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ 0.'+p.e+' ≈ '+(Math.round(wh(x)*1000/p.e)/10)+', rounded up = '+r});
/* wiped-film: the pressure a column of trays loses, millibars a tray times the trays */
nl('9·chme4.lost',{cite:'the wiped-film technique',mk:()=>({m:pick([5,7,10])}),
  say:(p,x,nm)=>'a column has '+nm+' trays, and the vapour loses about '+p.m+' millibars of push bubbling through each tray’s liquid; give the millibars its bottom sits above its top',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=99?Q(n*p.m):null; },
  w:(x,p)=>{ const n=wh(x); return W_r09chme4(Q(n*p.m),[['one tray’s loss is taken for the whole column',p.m],['the loss is added to the trays',n+p.m],['the loss is counted for one tray fewer',(n-1)*p.m],['the loss is counted for one tray more',(n+1)*p.m]]); },
  ln:(x,p,r)=>qs(x)+' trays × '+p.m+' mbar = '+r+' mbar'});
sd('9·chme4.counts','9·chme4','stages, trays, rates and density ratios',()=>pick([pick([4,9,14,20,25,30]),pick([100,110,120,400]),pick([8,9,12,15])]));
//@st
const V_r09chme4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p/v.q>99999||v.q>999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const N_r09chme4=v=>v.q<=12&&v.p<=99999;
/* tray-window: metres a second of carry-over speed to the design speed, at about 80% of it */
T('9·chme4.design','9·chme4','metres a second','metres a second','the tray-window technique',
  q=>q.v.p>0&&qf(q.v)<=50&&N_r09chme4(qm(q.v,Q(4,5)))?{}:null,
  ()=>'that is the carry-over speed of the vapour through a tray, past which it lifts the liquid to the tray above, and a designer sets the normal speed at about 80% of it, well inside the window: find the design speed in metres a second',
  (p,x)=>qm(x,Q(4,5)),
  (p,x)=>V_r09chme4(qm(x,Q(4,5)),[[qm(x,Q(5,4)),'the speed is divided by 80%, not multiplied'],[qm(x,Q(1,5)),'the 20% margin is given, not the design speed'],[x,'the tray is run right at the carry-over speed'],[qm(x,Q(2,5)),'the 80% is read as 40%']]));
/* short-path: nanometres of free flight at the air's pressure to centimetres at k millionths of it, running backwards with the pressure */
T('9·chme4.flight','9·chme4','nanometres','centimetres','the short-path technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>5000) return null; const k=pk([1,2,5].filter(k=>N_r09chme4(qm(q.v,Q(1,10*k))))); return k?{k}:null; },
  p=>'that is how far a molecule flies before it meets another at the air’s pressure, and the flight runs backwards with the pressure; in a short-path still at '+(p.k===1?'a millionth':p.k===2?'two millionths':'five millionths')+' of the air’s pressure, a millimetre being a million nanometres: find the flight in centimetres',
  (p,x)=>qm(x,Q(1,10*p.k)),
  (p,x)=>V_r09chme4(qm(x,Q(1,10*p.k)),[[qm(x,Q(p.k,10)),'the flight is taken to run with the pressure, multiplied by its millionths'],[qm(x,Q(1,p.k)),'the millimetres are read as centimetres'],[qm(x,Q(1,100*p.k)),'a centimetre is taken as a hundred millimetres'],[qm(x,Q(10,p.k)),'a centimetre is taken as a tenth of a millimetre'],[qm(x,Q(1,10)),'the millionths are left as one']]));
//@src
S('9·chme4.s_speed','9·chme4','metres a second','a tray’s carry-over speed',()=>{ const n=pk([1,2,3,4,5]), w=pk(WHO); return {v:Q(n),story:w+' works out the carry-over speed of the vapour through a column’s trays at '+AT()+': '+n+' metre'+(n===1?'':'s')+' a second.'}; });
S('9·chme4.s_flight','9·chme4','nanometres','a molecule’s free flight',()=>{ const n=pk([60,68,70,80,100]), w=pk(WHO); return {v:Q(n),story:w+' looks up how far an air molecule flies between meetings at the air’s pressure, at '+AT()+': about '+n+' nanometres.'}; });
