/* 17·nav5 What Can a Straight Line on Log Paper Reveal? (navigation, rung 17). Techniques: spacing, log-ruler, equal-mass, size-free,
   order, bend, misfit, power. Numbers only from the page: periods that double one moon to the next, the factor fitted from first and
   last (C³ = ratio); lane number as mass² over period against Earth's; size classes doubling in mass, counts halving (slope −1); sea
   water 64 lb a cubic foot, the cube root of the volume pushed aside (asked from the volume, cube roots being exact), beam over that length; stream counts falling by a fixed ratio
   (27, 9, 3, 1); bend length about 11 channel widths; bend length as the square root of flow, so flow as the ratio squared; river power
   ρgQS with ρ = 1000 kg/m³, g = 9.8, power per width over the width. Other masses, ratios, widths and slopes are cases. Logs only where
   exact: ratios that are whole powers. No link: the braiding line S = 0.013 Q^(−0.44) (a real power that is never exact). */
//@nl
const W3_r17nav5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* a link answers only when three distinct slips survive */
const NL_r17nav5=(id,o)=>nl(id,Object.assign({},o,{f:(x,p)=>{ if(!x||!(x.p>0)||!(x.q>=1)) return null; let r=null, w=[]; try{ r=o.f(x,p); }catch(e){ return null; } if(r==null) return null; const R=typeof r==='number'?Q(r):r; if(!R||!(R.p>0)||R.p>999||R.q>12) return null; try{ w=o.w(x,p)||[]; }catch(e){ return null; } return w.length>=3?R:null; }}));
const RT_r17nav5=(n,s)=>{ for(let c=2;Math.pow(c,s)<=n;c++) if(Math.pow(c,s)===n) return c; return null; };
/* spacing: a member s steps out has ratio times the first's period; the fixed factor is the s-th root */
NL_r17nav5('17·nav5.fit',{cite:'the spacing technique',mk:()=>({s:pick([2,2,3])}),
  say:(p,x,nm)=>'a run of orbits grows by a fixed factor each step, and the member '+p.s+' steps out from the first has '+nm+' times its period; give the fixed factor',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n<=999?RT_r17nav5(n,p.s):null; },
  w:(x,p)=>{ const n=wh(x), c=RT_r17nav5(n,p.s); return W3_r17nav5(Q(c),[['the ratio is shared out over the steps',Q(n,p.s)],['the members are counted, not the steps between them',RT_r17nav5(n,p.s+1)],['the ratio itself is taken as the factor',n],['the square root is taken whatever the steps',p.s===2?null:RT_r17nav5(n,2)],['the steps are counted one short',p.s>2?RT_r17nav5(n,p.s-1):null],['the factor is taken as the ratio over the steps plus one',Q(n,p.s+1)],['the factor over two steps is given',p.s===3?c*c:null],['the ratio is halved',Q(n,2)],['the ratio less one is taken',n-1]]); },
  ln:(x,p,r)=>'C to the power '+p.s+' = '+qs(x)+', so C = '+r});
/* log-ruler: lane number goes as mass squared over period, read against Earth's */
NL_r17nav5('17·nav5.lane',{cite:'the log-ruler technique',mk:()=>({P:pick([1,2,4,8,12])}),
  say:(p,x,nm)=>'a planet has '+nm+' Earth masses and goes round in '+p.P+' year'+(p.P===1?'':'s')+'; its lane number goes as its mass squared over its period, so give it as a multiple of Earth’s',
  f:(x,p)=>qpos(x)&&x.q<=4?qd(qm(x,x),Q(p.P)):null,
  w:(x,p)=>W3_r17nav5(qd(qm(x,x),Q(p.P)),[['the mass is not squared',qd(x,Q(p.P))],['the square is multiplied by the period',qm(qm(x,x),Q(p.P))],['the period is left out',qm(x,x)],['the period is squared too',qd(qm(x,x),Q(p.P*p.P))]]),
  ln:(x,p,r)=>qs(x)+'² ÷ '+p.P+' = '+r});
/* equal-mass: counts halve as the class's mass doubles */
NL_r17nav5('17·nav5.class',{cite:'the equal-mass technique',mk:()=>({k:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a size class of living things from one mass to twice it holds '+nm+' of them, and the counts lie on a line of slope −1 on log paper; give the count in the class '+(p.k===1?'one doubling':p.k+' doublings')+' up',
  f:(x,p)=>{ const n=wh(x), d=Math.pow(2,p.k); return n!==null&&n>=d&&n%d===0?Q(n/d):null; },
  w:(x,p)=>{ const n=wh(x), d=Math.pow(2,p.k); return W3_r17nav5(Q(n/d),[['the counts are taken to fall by 2 for each class, not halve',n-2*p.k],['the count is doubled with the mass',n*d],['the count is taken to stay the same, as if the mass did',n],['the count is halved once whatever the steps',n/2],['the count is divided by the steps times 2',Q(n,2*p.k)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ 2'+(p.k>1?' to the power '+p.k:'')+' = '+r});
/* size-free: the length a boat's sizes are divided by, the cube root of its weight over 64 lb a cubic foot */
NL_r17nav5('17·nav5.length',{cite:'the size-free technique',mk:()=>({}),
  say:(p,x,nm)=>'a boat pushes aside '+nm+' cubic feet of sea water, its weight over 64 lb a cubic foot; the cube root of that volume is the length its size-free numbers divide by: give that length in feet',
  f:x=>{ const n=wh(x); return n!==null&&n>=8?RT_r17nav5(n,3):null; },
  w:x=>{ const n=wh(x), k=RT_r17nav5(n,3); return W3_r17nav5(Q(k),[['the cube root is not taken',n],['the volume is turned back into a weight',n*64],['the volume is divided by 3, not cube-rooted',Q(n,3)],['the square root is taken, as for an area',RT_r17nav5(n,2)],['the length is squared, as for an area',k*k]]); },
  ln:(x,p,r)=>qs(x)+' to the power 1/3 = '+r});
/* size-free: the capsize screen, beam over that length */
NL_r17nav5('17·nav5.screen',{cite:'the size-free technique',mk:()=>({L:pick([3,4,5,6])}),
  say:(p,x,nm)=>'a boat’s volume pushed aside has a cube root of '+p.L+' ft, and its beam is '+nm+' ft; give its capsize screen, the beam over that length',
  f:(x,p)=>qpos(x)&&x.q<=2&&qlt(x,Q(30))?qd(x,Q(p.L)):null,
  w:(x,p)=>W3_r17nav5(qd(x,Q(p.L)),[['the length is divided by the beam',qd(Q(p.L),x)],['the beam is divided by the length squared',qd(x,Q(p.L*p.L))],['the beam is multiplied by the length',qm(x,Q(p.L))],['the beam is divided by the cube of the length',qd(x,Q(p.L*p.L*p.L))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.L+' = '+r});
/* order: counts fall by a fixed ratio an order, down to one stream at the top; the top order is the log of the count plus one */
NL_r17nav5('17·nav5.orders',{cite:'the order technique',mk:()=>({R:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a basin has '+nm+' streams of order 1, and the counts fall by '+p.R+' an order down to a single stream at the top; give the top stream’s order',
  f:(x,p)=>{ let n=wh(x), j=0; if(n===null||n<p.R) return null; while(n>1&&n%p.R===0){ n/=p.R; j++; } return n===1?Q(j+1):null; },
  w:(x,p)=>{ const n=wh(x); let m=n, j=0; while(m>1&&m%p.R===0){ m/=p.R; j++; } return W3_r17nav5(Q(j+1),[['the top stream is not counted as an order',j],['one fall is taken, not the steps',Q(n,p.R)],['the ratio is taken off, not divided',n-p.R],['the order is raised by one for every stream that joins',n],['the top is counted twice',j+2]]); },
  ln:(x,p,r)=>{ let m=wh(x), j=0; while(m>1&&m%p.R===0){ m/=p.R; j++; } return qs(x)+' = '+p.R+' to the power '+j+', so '+j+' falls and order '+r; }});
/* power: a flood flow to the power per width, 1000 × 9.8 × Q × S over the width, in watts a square metre */
NL_r17nav5('17·nav5.power',{cite:'the power technique',mk:()=>pick([[Q(1,1000),'0.001',7],[Q(1,1000),'0.001',14],[Q(1,500),'0.002',28],[Q(1,500),'0.002',49],[Q(1,200),'0.005',49],[Q(1,1000),'0.001',49],[Q(1,200),'0.005',14]].map(([s,t,w])=>({s,t,w}))),
  say:(p,x,nm)=>'a gravel river in flood carries '+nm+' m³ of water a second, is '+p.w+' m wide and falls with a slope of '+p.t+'; its power per metre is ρgQS, with water at 1000 kg a cubic metre and g = 9.8 N a kilogram: give its power per width, in watts a square metre',
  f:(x,p)=>qpos(x)&&x.q<=2&&qlt(x,Q(1000))?qd(qm(qm(x,Q(9800)),p.s),Q(p.w)):null,
  w:(x,p)=>W3_r17nav5(qd(qm(qm(x,Q(9800)),p.s),Q(p.w)),[['the power per metre is given, not divided by the width',qm(qm(x,Q(9800)),p.s)],['g is left out, the mass taken as the weight',qd(qm(qm(x,Q(1000)),p.s),Q(p.w))],['the width is multiplied, not divided',qm(qm(qm(x,Q(9800)),p.s),Q(p.w))],['the slope is left out',qd(qm(x,Q(9800)),Q(p.w))],['the width is squared',qd(qm(qm(x,Q(9800)),p.s),Q(p.w*p.w))]]),
  ln:(x,p,r)=>'1000 × 9.8 × '+qs(x)+' × '+p.t+' ÷ '+p.w+' = '+r});
sd('17·nav5.counts','17·nav5','counts, ratios and weights',()=>pick([pick([8,16,27,64,125,216,343,512,729]),pick([8,27,64,125,216,343,512,729]),pick([1,2,3,5,10,12,20,24,32,48,52,810])]));
//@st
const B_r17nav5=BigInt, PR_r17nav5=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9],['pico',-12]], BS_r17nav5={watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can show: joules raw (whole, at most 99,999, four figures), an SI unit 1.0 to 999.9 with a front part, any other unit nice() */
const S4_r17nav5=n=>{ let s=String(n).replace(/0+$/,''); return s.length<=4; };
const OK_r17nav5=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; if(u==='joules') return v.q===1&&v.p<=99999&&S4_r17nav5(v.p);
  const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r17nav5){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r17nav5[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000&&(v.q>1||S4_r17nav5(v.p)); const [lo,hi]=BS_r17nav5[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r17nav5(Math.round(v.p)), d=B_r17nav5(v.q); if(k>=0) n*=B_r17nav5(10)**B_r17nav5(k); else d*=B_r17nav5(10)**B_r17nav5(-k); if(n%d!==B_r17nav5(0)) continue; const t=n/d; if(t>=B_r17nav5(10)&&t<B_r17nav5(10000)) return true; } return false; };
const V_r17nav5=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17nav5(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const PK_r17nav5=(cs,F,W,u,q)=>{ if(!q||!q.v||!(q.v.p>0)||!(q.v.q>=1)) return null; const ok=cs.filter(p=>{ try{ return OK_r17nav5(F(p,q.v),u)&&W(p,q.v).length>=3; }catch(e){ return false; } }); return ok.length?pk(ok):null; };
const sub_r17nav5=(a,b)=>qa(a,qn(b));
/* bend: a channel width to the bend length, about 11 widths */
const F_r17nav5_bend=(p,x)=>qm(x,Q(11)),
  W_r17nav5_bend=(p,x)=>V_r17nav5(F_r17nav5_bend(p,x),[[qm(x,Q(11,2)),'the next bend turning either way is taken, half a bend length'],[qm(x,Q(6)),'the spacing of the shallow stretches is given'],[qd(x,Q(11)),'the width is divided by 11'],[qm(x,Q(121)),'the bend length is taken to go as the width squared']],'metres');
T('17·nav5.bend','17·nav5','metres','metres','the bend technique',
  q=>q.v.p>0&&qf(q.v)<=100?PK_r17nav5([{}],F_r17nav5_bend,W_r17nav5_bend,'metres',q):null,
  ()=>'that is a lowland river’s channel width; from a ditch to the largest river, the bend length, from one bend to the next that turns the same way, is about 11 channel widths: find the bend length in metres',
  F_r17nav5_bend,W_r17nav5_bend);
/* misfit: a stream's flow to the flow that cut its valley, bend lengths r times as long, flow as the ratio squared */
const F_r17nav5_misfit=(p,x)=>qm(x,Q(p.r*p.r)),
  W_r17nav5_misfit=(p,x)=>V_r17nav5(F_r17nav5_misfit(p,x),[[qm(x,Q(p.r)),'the bend ratio is taken straight to the flows'],[qm(x,Q(p.r*p.r*p.r)),'the ratio is cubed'],[qd(x,Q(p.r*p.r)),'the valley’s river is taken to be the smaller'],[qm(x,Q(2*p.r)),'the ratio is doubled, not squared']],'cubic metres a second');
T('17·nav5.misfit','17·nav5','cubic metres a second','cubic metres a second','the misfit technique',
  q=>PK_r17nav5([2,3,4,5,10].map(r=>({r})),F_r17nav5_misfit,W_r17nav5_misfit,'cubic metres a second',q),
  p=>'that is the flow that fills a misfit stream’s channel; its valley winds in bends '+p.r+' times as long as the stream’s, and across living rivers the bend length grows as the square root of the flow: find the flow that cut the valley, in cubic metres a second',
  F_r17nav5_misfit,W_r17nav5_misfit);
/* spacing: a moon's period to the period k steps out, the periods doubling */
const F_r17nav5_moon=(p,x)=>qm(x,Q(Math.pow(2,p.k))),
  W_r17nav5_moon=(p,x)=>V_r17nav5(F_r17nav5_moon(p,x),[[qm(x,Q(2*p.k)),'the steps are multiplied by 2, not 2 raised to them'],[qm(x,Q(Math.pow(2,p.k+1))),'the first moon is counted as a step'],[qa(x,Q(2*p.k)),'2 days are added for each step'],[qm(x,Q(p.k+1)),'the periods are taken to grow by the first’s period each step'],[qd(x,Q(Math.pow(2,p.k))),'the moon that many steps in is found, not out']],'days');
T('17·nav5.moon','17·nav5','days','days','the spacing technique',
  q=>q.v.p>0&&qf(q.v)<=60?PK_r17nav5([1,2,3].map(k=>({k})),F_r17nav5_moon,W_r17nav5_moon,'days',q):null,
  p=>'that is the period of an inner moon in a run whose periods double from one moon to the next: find the period of the moon '+p.k+' step'+(p.k===1?'':'s')+' out, in days',
  F_r17nav5_moon,W_r17nav5_moon);
//@src
S('17·nav5.s_width','17·nav5','metres','a river’s width',()=>{ const n=pk([5,10,20,25,40,60]), w=pk(WHO); return {v:Q(n),story:w+' paces the width of a lowland river at '+AT()+': '+n+' metres.'}; });
S('17·nav5.s_flow','17·nav5','cubic metres a second','a small stream’s flow',()=>{ const n=pk([1,2,3,4,5,10,20]), w=pk(WHO); return {v:Q(n),story:w+' gauges a small stream winding through a wide valley at '+AT()+': it runs '+n+' cubic metre'+(n===1?'':'s')+' a second when full.'}; });
S('17·nav5.s_moon','17·nav5','days','an inner moon’s period',()=>{ const n=pk([1,2,3,4,6]), w=pk(WHO); return {v:Q(n),story:w+' times an inner moon of a far planet from '+AT()+': it goes round in '+n+' day'+(n===1?'':'s')+'.'}; });
S('17·nav5.s_flood','17·nav5','cubic metres a second','a stream at bank-full',()=>{ const n=pk([2,5,10,20,50]), w=pk(WHO); return {v:Q(n),story:w+' measures a small misfit stream at bank-full at '+AT()+': '+n+' cubic metres a second.'}; });
