/* 30·inde4 How Do You Know a Blend Is Mixed and Every Pack Is Full? (industrial engineering, rung 30). Techniques: mix-spread,
   unmixing, hopper-picking, volume-filler, weighing-filler, fill-setting. Numbers only from the page: 14 heads, sets of four from ten
   ready heads, C(10, 4) = 210; 476 mL at 1.05 and 1.03 g/mL; a fill shut early by the 15 g in flight, then 5 g sooner (20 g) when the
   last fills came out heavy; spreads within and between heads 4 and 3 add as squares to 5 g; least allowed fill 485 g plus 1.96 × 5;
   two tins a second, busy 4 s (piston) or 9 s (weighing), 8 and 18 heads. The 6 and 8 g spreads (10 g) and the densities 1.1 and 1.2
   g/mL are made-up cases, said as such.
   No link: the mix spread compares sample spreads with roots of p(1 − p)/N, not exact; unmixing is read as a trend by a test on roots. */
//@nl
const W3_r30inde4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!sm(v)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const C_r30inde4=(n,k)=>{ let r=1; for(let i=0;i<k;i++) r=r*(n-i)/(i+1); return Math.round(r); };
/* hopper-picking: the sets of four portions a weigher can choose from n ready heads */
nl('30·inde4.sets',{cite:'the hopper-picking technique',mk:()=>({}),
  say:(p,x,nm)=>'a weigher that makes each pack from four portions has '+nm+' weigh hoppers ready; give how many sets of four it can choose from, each set counted once',
  f:x=>{ const n=wh(x); return n&&n>=5&&n<=13?Q(C_r30inde4(n,4)):null; },
  w:x=>{ const n=x.p; return W3_r30inde4(Q(C_r30inde4(n,4)),[['sets of three are counted',Q(C_r30inde4(n,3))],['sets of five are counted',Q(C_r30inde4(n,5))],['the hoppers are split into separate fours, none shared',Q(Math.floor(n/4))],['the four are taken in order, each set counted 24 times',Q(n*(n-1)*(n-2)*(n-3))],['the hoppers are multiplied by four',Q(4*n)]]); },
  ln:(x,p,r)=>'C('+qs(x)+', 4) = '+qs(x)+' · '+(x.p-1)+' · '+(x.p-2)+' · '+(x.p-3)+' ÷ 24 = '+r});
/* fill-setting: independent spreads within and between heads add as squares */
nl('30·inde4.spread',{cite:'the fill-setting technique',mk:()=>({b:pick([3,4,5,6,8,12])}),
  say:(p,x,nm)=>'a filler’s fills scatter with width '+nm+' g about each head’s own average, and the heads’ averages scatter with width '+p.b+' g, the two independent; give the width of the fills over all heads, in grams',
  f:(x,p)=>{ const n=wh(x); if(!n||n<1) return null; const s=n*n+p.b*p.b, r=Math.round(Math.sqrt(s)); return r*r===s?Q(r):null; },
  w:(x,p)=>{ const n=x.p, r=Math.round(Math.sqrt(n*n+p.b*p.b)); return W3_r30inde4(Q(r),[['the two widths are added straight',Q(n+p.b)],['the squares are added and the root is not taken',Q(n*n+p.b*p.b)],['the smaller width is taken from the larger',Q(Math.abs(n-p.b))],['only the larger width is kept',Q(Math.max(n,p.b))]]); },
  ln:(x,p,r)=>'σ = √('+qs(x)+'² + '+p.b+'²) = '+r});
/* fill-setting: heads needed on a rotary filler are the rate times each head's busy time */
nl('30·inde4.heads',{cite:'the fill-setting technique',mk:()=>({r:pick([2,3,4])}),
  say:(p,x,nm)=>'a rotary filler must make '+p.r+' tins a second, and each head is busy '+nm+' seconds for one tin, the fill and the tin coming on and going off; give how many heads it needs, spares aside',
  f:(x,p)=>{ const r=qm(x,Q(p.r)); return qpos(x)&&r.q===1&&r.p<=200?r:null; },
  w:(x,p)=>W3_r30inde4(qm(x,Q(p.r)),[['the busy time is divided by the rate',qd(x,Q(p.r))],['the rate and the busy time are added',qa(x,Q(p.r))],['one head is taken for each tin a second',Q(p.r)],['the busy time is taken as the heads',x]]),
  ln:(x,p,r)=>p.r+' × '+qs(x)+' = '+r});
sd('30·inde4.counts','30·inde4','ready heads, spreads and busy seconds',()=>pick([3,4,5,6,8,9,10,12,13,4,9]));
//@st
const EQ_r30inde4=(a,b)=>a.p*b.q===b.p*a.q;
const OK_r30inde4=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)||f>99999) return false; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(f*10-Math.round(f*10))<1e-6; };
const V3_r30inde4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r30inde4(v)||EQ_r30inde4(v,r)||o.some(z=>EQ_r30inde4(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r30inde4=(a,b)=>qa(a,qn(b));
/* volume-filler: millilitres a piston delivers to grams, by the product's density */
const W_r30inde4_mass=(p,x)=>V3_r30inde4(qm(x,p.d),[[qd(x,p.d),'the volume is divided by the density'],[x,'a millilitre is taken as a gram'],[qm(x,p.o),'the density of the other batch is used'],[qa(x,p.d),'the density is added to the volume']]);
T('30·inde4.mass','30·inde4','millilitres','grams','the volume-filler technique',
  q=>{ const c=pk([[Q(21,20),'1.05 grams a millilitre, as the sauce of the page’s usual batch',Q(103,100)],[Q(103,100),'1.03 grams a millilitre, as a batch with more air beaten in',Q(21,20)],[Q(11,10),'1.1 grams a millilitre, as a case',Q(6,5)],[Q(6,5),'1.2 grams a millilitre, as a case',Q(11,10)]].filter(([d,s,o])=>{ const r=qm(q.v,d); return qf(q.v)<=5000&&nice(r)&&OK_r30inde4(r)&&W_r30inde4_mass({d,o},q.v).length===3; })); return c?{d:c[0],s:c[1],o:c[2]}:null; },
  p=>'that is the volume a piston filler’s stroke sends into each jar, and the product’s density is '+p.s.replace(', as the sauce of the page’s usual batch','').replace(', as a case','')+(p.s.indexOf('case')>=0?' in this case':'')+'; the jar gets a volume but the label states a mass, volume times density: find the mass in each jar in grams',
  (p,x)=>qm(x,p.d),W_r30inde4_mass);
/* weighing-filler: the target fill in grams to the reading at which the valve shuts, early by the mass still in flight */
const W_r30inde4_shut=(p,x)=>V3_r30inde4(sub_r30inde4(x,Q(p.m)),[[qa(x,Q(p.m)),'the mass in flight is added, so the valve shuts late'],[x,'the valve is shut at the target, and the falling paint overfills'],[sub_r30inde4(x,Q(2*p.m)),'the mass in flight is taken off twice'],[sub_r30inde4(x,Q(5)),'only the last correction of 5 g is taken off']]);
T('30·inde4.shut','30·inde4','grams','grams','the weighing-filler technique',
  q=>{ const m=pk([15,20].filter(m=>{ const r=sub_r30inde4(q.v,Q(m)); return q.v.q===1&&qf(q.v)>=8*m&&qf(q.v)<=999&&OK_r30inde4(r)&&W_r30inde4_shut({m},q.v).length===3; })); return m?{m}:null; },
  p=>'that is the target fill of a container standing on its own load cell, zeroed empty; when the valve shuts, '+p.m+' g of product is still falling, learned from the last fills'+(p.m===20?' after they came out heavy':'')+', so the filler shuts early by that much: find the reading in grams at which it shuts',
  (p,x)=>sub_r30inde4(x,Q(p.m)),W_r30inde4_shut,{par:1});
/* fill-setting: the least allowed fill to the average fill the one-in-forty rule asks, 1.96 widths above it */
const W_r30inde4_set=(p,x)=>V3_r30inde4(qa(x,Q(49*p.s,25)),[[qa(x,Q(49*(p.a+p.b),25)),'the two spreads are added straight, '+(p.a+p.b)+' g, not as squares'],[qa(x,Q(p.s)),'one width is added, not 1.96 widths'],[sub_r30inde4(x,Q(49*p.s,25)),'the widths are taken off the least allowed fill'],[qa(x,Q(98*p.s,25)),'the widths are counted on both sides of the bell']]);
T('30·inde4.setfill','30·inde4','grams','grams','the fill-setting technique',
  q=>{ const c=pk([[4,3,5],[8,6,10]].filter(([a,b,s])=>{ const r=qa(q.v,Q(49*s,25)); return qf(q.v)>=20&&qf(q.v)<=980&&nice(r)&&OK_r30inde4(r)&&W_r30inde4_set({a,b,s},q.v).length===3; })); return c?{a:c[0],b:c[1],s:c[2]}:null; },
  p=>'that is the least fill the packing rules allow a pack, and at most one pack in forty may fall below it; the fills scatter with width '+p.a+' g within each head and '+p.b+' g between heads, independent, so '+p.s+' g in all, and one in forty lies below 1.96 widths under the average: find the average fill to set, in grams',
  (p,x)=>qa(x,Q(49*p.s,25)),W_r30inde4_set,{par:1});
//@src
S('30·inde4.s_stroke','30·inde4','millilitres','a filler’s stroke',()=>{ const n=pk([200,300,400,480,500,600,1000]), w=pk(WHO); return {v:Q(n),story:w+' sets the stroke of a piston filler at '+AT()+': each stroke sends '+n.toLocaleString('en-US')+' millilitres.'}; });
S('30·inde4.s_fill','30·inde4','grams','a stated fill',()=>{ const n=pk([250,400,485,500,750]), w=pk(WHO); return {v:Q(n),story:w+' reads a filling order at '+AT()+': '+n+' grams to a pack.'}; });
