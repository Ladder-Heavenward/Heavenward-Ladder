/* 6·chem2 How Do You Pull a Substance Out and Find Its Boiling Point From a Few Drops? (chemistry, rung 6: fractions, powers).
   Techniques: fresh-wash, fresh-loop, boiling, upturned-tube. Numbers only from the page: a jumper holds 1 cup, 9 cups of rinse,
   once 1/10 left, three times in three 1/64; a chamber of 100 mL, 10 mL kept, five fills 1/100,000; 1.60 g of fat from 5.00 g of
   snack, 32%; readings 98 and 99 °C, water reading 99 against its table 100, so one degree is added. Other amounts are stated cases.
   The washes link asks the page's standing question, the fewest fresh washes to leave less than a thousandth.
   No link: the boiling technique (a boiling point moves with the air) gives no number the page lets us compute; 100, 90 and 120 °C
   are readings, not a rule. */
//@nl
const U_r06chem2=n=>String(n).split('').map(d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]).join('');
const W_r06chem2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||qe(q,r)||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* fresh-wash: a solid that keeps h cups after draining, washed once in w cups of fresh liquid, keeps h/(h + w) of what is dissolved */
nl('6·chem2.share',{cite:'the fresh-wash technique',mk:()=>pick([{h:1,u:'cups'},{h:2,u:'cups'},{h:10,u:'mL'},{h:10,u:'mL'}]),
  say:(p,x,nm)=>'a wet solid keeps '+(p.h===1?'one cup':p.h+' '+p.u)+' of liquid after every draining and is washed once in '+nm+' '+p.u+' of fresh liquid, the dissolved substance spreading evenly through all of it; give the share of the dissolved substance left in the solid',
  f:(x,p)=>{ const w=wh(x); if(!w||w<2||w>400) return null; const r=Q(p.h,p.h+w); return r.q<=12?r:null; },
  w:(x,p)=>{ const w=wh(x); return W_r06chem2(Q(p.h,p.h+w),[['the liquid the solid holds is left out of the total',Q(p.h,w)],['the share washed out is given, not the share left',Q(w,p.h+w)],['the share is squared, as if washed twice',qm(Q(p.h,p.h+w),Q(p.h,p.h+w))],['the solid’s own liquid is counted twice in the total',Q(p.h,2*p.h+w)]]); },
  ln:(x,p,r)=>p.h+' ÷ ('+p.h+' + '+qs(x)+') = '+r});
/* fresh-wash: each fresh wash leaves one part in k of what is dissolved, and the shares multiply: the fewest washes leaving less than a thousandth */
nl('6·chem2.washes',{cite:'the fresh-wash technique',mk:()=>({}),
  say:(p,x,nm)=>'each fresh wash of a solid leaves one part in '+nm+' of what is still dissolved in it; give the fewest washes that leave less than a thousandth of what was there at first',
  f:x=>{ const k=wh(x); if(!k||k<2||k>12) return null; let n=0, t=1; while(t<=1000){ t*=k; n++; } return Q(n); },
  w:x=>{ const k=wh(x); let n=0, t=1; while(t<=1000){ t*=k; n++; } return W_r06chem2(Q(n),[['the washes that bring it to a thousandth or just above are counted, one short',n-1],['the shares are taken to add, not multiply, so a thousand over the parts',Math.ceil(1000/k)<=999?Math.ceil(1000/k):null],['one wash too many is counted',n+1],['three washes are taken for a thousandth whatever the share',3]]); },
  ln:(x,p,r)=>{ const k=wh(x); let n=0, t=1; while(t<=1000){ t*=k; n++; } return qs(x)+U_r06chem2(n-1)+' = '+Math.pow(k,n-1)+' is not more than 1000, '+qs(x)+U_r06chem2(n)+' = '+t+' is: '+r; }});
sd('6·chem2.cups','6·chem2','cups of fresh liquid',()=>pick([1,2,3,4,5,6,9]));
//@st
const V_r06chem2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r06chem2=a=>a.p/a.q;
const P_r06chem2=(a,n)=>{ let r=Q(1); for(let i=0;i<n;i++) r=qm(r,a); return r; };
/* fresh-wash: grams dissolved in the liquid a solid holds to grams left after n fresh washes, (h/(h + w))ⁿ; the case is said */
T('6·chem2.wash','6·chem2','grams','grams','the fresh-wash technique',
  (q,c)=>{ const m=pk([[1,3,3,'cups'],[1,3,2,'cups'],[1,1,3,'cups'],[1,2,2,'cups'],[10,90,2,'millilitres'],[10,40,2,'millilitres'],[1,4,2,'cups']].filter(([h,w,n])=>{ const v=qm(q.v,P_r06chem2(Q(h,h+w),n)); return nice(v)&&F_r06chem2(v)>=0.01; })); return m?{h:m[0],w:m[1],n:m[2],u:m[3]}:null; },
  p=>'that is the weight of a substance dissolved in the liquid a wet solid holds; the solid keeps '+(p.h===1?'one cup':p.h+' '+p.u)+' after every draining and is washed '+(p.n===2?'twice':p.n+' times')+', each time in '+p.w+' '+p.u+' of fresh liquid, the substance spreading evenly through all of it: find the grams left in the solid',
  (p,x)=>qm(x,P_r06chem2(Q(p.h,p.h+p.w),p.n)),
  (p,x)=>V_r06chem2(qm(x,P_r06chem2(Q(p.h,p.h+p.w),p.n)),[[qm(x,Q(p.h,p.h+p.n*p.w)),'all the liquid is taken as one wash'],[qm(x,Q(p.h,p.h+p.w)),'only one wash is counted'],[qm(x,P_r06chem2(Q(p.h,p.w),p.n)),'the liquid the solid keeps is left out of each total'],[qm(x,Q(p.h*p.n,p.h+p.w)),'the shares left are added, not multiplied']]));
/* fresh-loop: grams of fat weighed in the dried flask to its percent of the snack weighed in */
T('6·chem2.fat','6·chem2','grams','percent','the fresh-loop technique',
  (q,c)=>{ const s=pk([5,10,20,25,50,4].filter(s=>{ const v=qd(qm(q.v,Q(100)),Q(s)); return nice(v)&&F_r06chem2(v)>=1&&F_r06chem2(v)<=80; })); return s?{s}:null; },
  p=>'that is the fat left in the flask of a fresh loop once the liquid is boiled off, pulled from '+p.s+' grams of ground snack: find the fat as a percent of the snack',
  (p,x)=>qd(qm(x,Q(100)),Q(p.s)),
  (p,x)=>V_r06chem2(qd(qm(x,Q(100)),Q(p.s)),[[qd(x,Q(p.s)),'the share is not turned into a percent'],[qd(Q(100*p.s),x),'the snack is divided by the fat'],[qd(qm(x,Q(100)),qa(Q(p.s),x)),'the fat is added to the snack’s weight before dividing']]));
/* upturned-tube: a reading in degrees, corrected by what water read in the same set-up the same day against its table 100 */
T('6·chem2.tube','6·chem2','degrees','degrees','the upturned-tube technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<30||q.v.p>250) return null; return {d:pk([1,1,2,-1])}; },
  p=>'that is the temperature at which the last bubble left an upturned tube and a new liquid began to climb in, read on cooling; water read the same way, the same day, gave '+(100-p.d)+' against its table value of 100: find the boiling point under the usual air, in degrees',
  (p,x)=>qa(x,Q(p.d)),
  (p,x)=>V_r06chem2(qa(x,Q(p.d)),[[qa(x,Q(-p.d)),'the correction is taken the wrong way'],[qa(x,Q(2*p.d)),'the correction is applied twice'],[Q(100-p.d),'the water’s reading is given'],[x,'the reading is given without the correction']]),{par:1});
//@src
S('6·chem2.s_cake','6·chem2','grams','salt in a wet filter cake',()=>{ const n=pk([64,128,160,320,640,90,180]), w=pk(WHO); return {v:Q(n),story:w+' works out the salt dissolved in a wet filter cake at '+AT()+': '+n+' grams.'}; });
S('6·chem2.s_fat','6·chem2','grams','fat from a ground snack',()=>{ const n=pk([['1.6',Q(8,5)],['2',Q(2)],['3',Q(3)],['4',Q(4)],['2.5',Q(5,2)]]), w=pk(WHO); return {v:n[1],story:w+' weighs the fat a fresh loop pulled out of a ground snack at '+AT()+': '+n[0]+' grams.'}; });
S('6·chem2.s_drops','6·chem2','degrees','a few drops of a new liquid',()=>{ const n=pk([56,64,77,84,97,98,118,131]), w=pk(WHO); return {v:Q(n),story:w+' reads the moment the bubbles stop in a tube of a few drops of a new liquid at '+AT()+': '+n+' degrees.'}; });
