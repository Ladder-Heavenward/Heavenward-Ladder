/* 8·chme18 How Do You Shrink a Chemical Plant? (reactors and catalysis, rung 8). Techniques: wall, spreading, copies, film, spun-bed,
   wall-reactor. Numbers only from the page: a square channel has 4/w of wall a unit volume (0.5 mm gives 8000 m² a m³); heat lost is
   coefficient × wall × gap, 500 W per m² per degree and a 20 degree gap; spreading time x²/10⁻⁹ s; one chip 0.5 kg an hour, 3 mL
   inside at 1.5 mL a minute; push v²/r, gravity 10 N/kg (30 m/s at 0.45 m gives 2000); hydrogen through palladium as
   √outside − √inside, 9 bar outside. Other coefficients, gaps, flows and pressures are dealt as cases.
   No link: the film technique is the spreading square rule with heat's rate 1.4 × 10⁻⁷ m²/s, which gives no exact times for the
   page's film; it appears as a slip in the spreading link.
   New unit: square metres of wall a cubic metre (wall for each unit volume; no live unit means it), led out by the heat link and
   shared with 8·chme20's loop link. */
//@nl
const W3_r08chme18=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isFinite(v)?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const RT_r08chme18=a=>{ const s=n=>{ const r=Math.round(Math.sqrt(n)); return r*r===n?r:null; }; const p=s(a.p), q=s(a.q); return p===null||q===null?null:Q(p,q); };
/* copies: the chips needed for a plant's rate, whole chips, rounded up */
nl('8·chme18.chips',{cite:'the copies technique',mk:()=>pick([{r:Q(1,2)},{r:Q(2)},{r:Q(3)},{r:Q(5)}]),
  say:(p,x,nm)=>'a plant needs '+nm+' kg an hour and one channel chip makes '+qs(p.r)+' kg an hour; copies are added, never widened, so give the whole chips needed',
  f:(x,p)=>{ if(!qpos(x)) return null; const v=qd(x,p.r), n=Math.ceil(v.p/v.q); return n>=2&&n<=400?Q(n):null; },
  w:(x,p)=>{ const v=qd(x,p.r), n=Math.ceil(v.p/v.q); return W3_r08chme18(Q(n),[['the rate is multiplied by one chip’s output',qm(x,p.r)],['the share is rounded down, so the plant falls short',Math.floor(v.p/v.q)],['one chip too many is counted for the header',n+1],['the chips are taken to make one kg an hour each',Math.ceil(x.p/x.q)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(p.r)+' = '+qs(qd(x,p.r))+', rounded up: '+r});
/* spun-bed: the push v²/r grows as the speed squared */
nl('8·chme18.spin',{cite:'the spun-bed technique',mk:()=>pick([{k:Q(2)},{k:Q(3)},{k:Q(1,2)}]),
  say:(p,x,nm)=>'packing spun at some speed pushes '+nm+' times gravity on its liquid; give the push, in times gravity, at '+(p.k.q===1?qs(p.k)+' times':'half')+' that speed on the same ring',
  f:(x,p)=>qpos(x)&&qlt(Q(1),x)?qm(x,qm(p.k,p.k)):null,
  w:(x,p)=>W3_r08chme18(qm(x,qm(p.k,p.k)),[['the push is taken to grow as the speed',qm(x,p.k)],['the square is put the wrong way up',qd(x,qm(p.k,p.k))],['the speed is cubed',qm(x,qm(p.k,qm(p.k,p.k)))]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.k)+'² = '+r});
/* wall-reactor: hydrogen flow through palladium goes as √outside − √inside, pressures in bar */
nl('8·chme18.pd',{cite:'the wall-reactor technique',mk:()=>pick([{P:9},{P:16},{P:25},{P:36}]),
  say:(p,x,nm)=>'a palladium wall has hydrogen at '+p.P+' bar outside and '+nm+' bar inside, and the flow through it goes as the square root of the outside pressure less that of the inside; give that difference',
  f:(x,p)=>{ if(!qpos(x)||!qlt(x,Q(p.P))) return null; const r=RT_r08chme18(x); return r?qsub(Q(Math.sqrt(p.P)),r):null; },
  w:(x,p)=>{ const r=RT_r08chme18(x), s=Math.sqrt(p.P), d=RT_r08chme18(qsub(Q(p.P),x)); return W3_r08chme18(r?qsub(Q(s),r):null,[['the pressures are taken off before the root',d],['the pressures are taken off with no roots',qsub(Q(p.P),x)],['only the outside pressure is rooted',qsub(Q(s),x)],['the inside is taken as empty',s]]); },
  ln:(x,p,r)=>'√'+p.P+' − √'+qs(x)+' = '+Math.sqrt(p.P)+' − '+qs(RT_r08chme18(x))+' = '+r});
sd('8·chme18.rates','8·chme18','plant rates and pressures inside a wall',()=>pick([pick([Q(1,4),Q(1),Q(4),Q(9),Q(1,9),Q(16)]),pick([Q(20),Q(15),Q(7),Q(30),Q(2),Q(5)])]));
//@st
const V3_r08chme18=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
SING['square metres of wall a cubic metre']='square metre of wall a cubic metre';
/* wall: a square channel's width in millimetres to its wall for each cubic metre, 4 over the width in metres */
T('8·chme18.wall','8·chme18','millimetres','square metres of wall a cubic metre','the wall technique',
  (q,c)=>{ const f=q.v.p/q.v.q; if(f<=0||f>10) return null; const v=qd(Q(4000),q.v); return nice(v)?{}:null; },
  p=>'that is the width of a square channel cut in a plate reactor; a square channel has four walls of its width round a section of width times width, so its wall for each unit of volume is four over the width: find it in square metres of wall a cubic metre',
  (p,x)=>qd(Q(4000),x),
  (p,x)=>V3_r08chme18(qd(Q(4000),x),[[qd(Q(4),x),'the width is left in millimetres'],[qd(Q(1000),x),'only one wall is counted, not four'],[qd(Q(2000),x),'two walls are counted, as for a slit']]));
/* wall: wall a cubic metre to the heat one litre can lose, coefficient × wall × gap ÷ 1000 */
T('8·chme18.heat','8·chme18','square metres of wall a cubic metre','watts','the wall technique',
  q=>{ const m=pk([[500,20],[500,10],[1000,20],[250,40]].filter(([u,g])=>nice(qm(q.v,Q(u*g,1000)))&&qf(qm(q.v,Q(u*g,1000)))<=99999)); return m?{u:m[0],g:m[1]}:null; },
  p=>'that is the wall a cubic metre of a reactor cooled through its walls, with a coefficient of '+p.u+' W per square metre per degree and a gap of '+p.g+' degrees between the reacting liquid and the coolant: find the heat one litre can lose, in watts',
  (p,x)=>qm(x,Q(p.u*p.g,1000)),
  (p,x)=>V3_r08chme18(qm(x,Q(p.u*p.g,1000)),[[qm(x,Q(p.u*p.g)),'the heat a cubic metre is given as the heat a litre'],[qm(x,Q(p.u,1000)),'the temperature gap is left out'],[qm(x,Q(p.u*p.g,100)),'a litre is taken as a hundredth of a cubic metre']]));
/* spreading: a layer's thickness in millimetres to the spreading time, x² over 10⁻⁹ m² a second */
T('8·chme18.spread','8·chme18','millimetres','seconds','the spreading technique',
  (q,c)=>{ const f=q.v.p/q.v.q; if(f<=0||f>3) return null; const v=qm(qm(q.v,q.v),Q(1000)); return nice(v)?{}:null; },
  p=>'that is the thickness of a layer of a watery liquid that small molecules must wander across, and the time is about the thickness in metres squared over a spreading rate of 10⁻⁹ square metres a second: find the time in seconds',
  (p,x)=>qm(qm(x,x),Q(1000)),
  (p,x)=>V3_r08chme18(qm(qm(x,x),Q(1000)),[[qm(x,Q(1000)),'the time is taken to grow as the thickness, not its square'],[qm(qm(x,x),Q(50,7)),'heat’s spreading rate, 1.4 × 10⁻⁷, is used for the molecules'],[qd(qm(x,x),Q(1000)),'the spreading rate is multiplied instead of divided']]));
/* copies: one chip's volume inside to the time inside, the volume over the flow */
T('8·chme18.inside','8·chme18','millilitres','minutes','the copies technique',
  q=>{ const f=q.v.p/q.v.q; if(f<=0||f>200) return null; const fl=pk([Q(3,2),Q(2),Q(3),Q(5,2)].filter(fl=>nice(qd(q.v,fl)))); return fl?{fl}:null; },
  p=>'that is the volume inside one channel chip, fed at '+(p.fl.q===1?qs(p.fl):(p.fl.p/p.fl.q).toString())+' millilitres a minute, and the time inside is the volume over the flow: find it in minutes',
  (p,x)=>qd(x,p.fl),
  (p,x)=>V3_r08chme18(qd(x,p.fl),[[qm(x,p.fl),'the volume is multiplied by the flow'],[qd(p.fl,x),'the flow is divided by the volume'],[qd(x,qm(p.fl,Q(40))),'the flow to forty copies is used for one']]));
/* spun-bed: rim speed of spun packing to the push on each kilogram turning, v² over r */
T('8·chme18.push','8·chme18','metres a second','newtons','the spun-bed technique',
  (q,c)=>{ const f=q.v.p/q.v.q; if(f<=0||f>50) return null; const r=pk([Q(9,20),Q(1,2),Q(1,4),Q(3,10)].filter(r=>nice(qd(qm(q.v,q.v),r)))); return r?{r}:null; },
  p=>'that is the speed of spun packing at a radius of '+(r=>(r.p/r.q).toString())(p.r)+' m, and the outward push on each kilogram turning is the speed squared over the radius: find the push on one kilogram in newtons',
  (p,x)=>qd(qm(x,x),p.r),
  (p,x)=>V3_r08chme18(qd(qm(x,x),p.r),[[qd(x,p.r),'the speed is not squared'],[qm(qm(x,x),p.r),'the radius is multiplied instead of divided'],[qd(qd(qm(x,x),p.r),Q(10)),'the push is given in times gravity, not newtons']]));
//@src
S('8·chme18.s_chan','8·chme18','millimetres','a plate reactor’s channels',()=>{ const c=pk([[Q(1,2),'0.5'],[Q(1),'1'],[Q(1,4),'0.25'],[Q(2),'2']]), w=pk(WHO); return {v:c[0],story:w+' looks over a stack of reactor plates at '+AT()+': the square channels cut in them are '+c[1]+' mm wide.'}; });
S('8·chme18.s_rim','8·chme18','metres a second','spun packing',()=>{ const n=pk([10,15,20,30]), w=pk(WHO); return {v:Q(n),story:w+' times a ring of spun packing at '+AT()+': it runs at '+n+' metres a second.'}; });
