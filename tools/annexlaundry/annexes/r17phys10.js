/* 17·phys10 How Fast Does Something Wash Out? (fluids, rung 17). Techniques: washout, clean-air, two-tag, many-heaps, runs-out.
   Numbers only from the page: 120 then 30 after 20 minutes, a ratio of 4, two halvings, a halving time of 10 minutes; air changes (Q + F)/V
   (300 + 800)/200, and the floor Q/(Q + F) = 300/1100; two oxygens to a carbon dioxide, so moles a day = store × gap ÷ 2 (1000 moles,
   0.02 a day: 10); equal heaps each falling by a fixed factor a year add as a geometric sum; output over total falling in a line from
   a = 0.10 to 0 at U = 1000, peak a·U/4 = 25 at U/2. Logs only where exact: sample ratios that are powers of two, and heaps that fall by
   a stated rational factor a year (the page's e^(−0.05) is not exact). No new units. */
//@nl
const W3_r17phys10=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* a link answers only when three distinct slips survive */
const NL_r17phys10=(id,o)=>nl(id,Object.assign({},o,{f:(x,p)=>{ if(!x||!(x.p>0)||!(x.q>=1)) return null; let r=null, w=[]; try{ r=o.f(x,p); }catch(e){ return null; } if(r==null) return null; const R=typeof r==='number'?Q(r):r; if(!R||!(R.p>0)||R.p>999||R.q>12) return null; try{ w=o.w(x,p)||[]; }catch(e){ return null; } return w.length>=3?R:null; }}));
/* washout: the share left after a whole number of halving times */
const HL_r17phys10=(x,p)=>{ const n=wh(x); if(n===null||n<2) return null; for(const h of p.hs){ if(n%h===0&&(n/h===2||n/h===3)) return h; } return null; };
NL_r17phys10('17·phys10.left',{cite:'the washout technique',mk:()=>{ const a=[2,3,4,5,6,8,10,12,15,20,30,40,45,60]; for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return {hs:a}; },
  say:(p,x,nm)=>'smoke in a well-mixed room halves every '+((x&&HL_r17phys10(x,p))||p.hs[0])+' minutes as fresh air washes it out; give the share left after '+nm+' minutes',
  f:(x,p)=>{ const h=HL_r17phys10(x,p); return h?Q(1,Math.pow(2,wh(x)/h)):null; },
  w:(x,p)=>{ const k=wh(x)/HL_r17phys10(x,p); return W3_r17phys10(Q(1,Math.pow(2,k)),[['one over the number of halvings is given',Q(1,k)],['one halving too many is counted',Q(1,Math.pow(2,k+1))],['one halving too few is counted',Q(1,Math.pow(2,k-1))],['one over the halvings plus one is given',Q(1,k+1)]]); },
  ln:(x,p,r)=>{ const h=HL_r17phys10(x,p); return qs(x)+' ÷ '+h+' = '+(wh(x)/h)+' halvings: (1/2) to the power '+(wh(x)/h)+' = '+r; }});
/* clean-air: a cleaner's clean-air flow adds to the vents', over the room's volume */
NL_r17phys10('17·phys10.changes',{cite:'the clean-air technique',mk:()=>({V:pick([100,200,250,300]),F:pick([200,400,500,600,800])}),
  say:(p,x,nm)=>'a room holds '+p.V+' m³; its vents bring in '+nm+' m³ of outside air an hour and a cleaner gives '+p.F+' m³ of clean air an hour; give the room’s air changes an hour',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=50&&n<=2000?qd(Q(n+p.F),Q(p.V)):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r17phys10(Q(n+p.F,p.V),[['the cleaner is left out',Q(n,p.V)],['the vents are left out',Q(p.F,p.V)],['the cleaner is taken to work against the vents',n<p.F?Q(p.F-n,p.V):Q(n-p.F,p.V)],['the room is divided by the flow',Q(p.V,n+p.F)],['the flows are multiplied, not added',Q(n*p.F,p.V)]]); },
  ln:(x,p,r)=>'('+qs(x)+' + '+p.F+') ÷ '+p.V+' = '+r});
/* clean-air: the room's floor while the outside stays smoky, Q over Q + F */
NL_r17phys10('17·phys10.floor',{cite:'the clean-air technique',mk:()=>({F:pick([1,2,3,4,5,6,8,9])}),
  say:(p,x,nm)=>'the outside stays smoky; a room’s vents bring in '+nm+' hundred m³ of outside air an hour and a cleaner gives '+p.F+' hundred m³ of clean air an hour; give the room’s settled smoke as a share of the outside’s',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&n<=30?Q(n,n+p.F):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r17phys10(Q(n,n+p.F),[['the cleaner’s share is given',Q(p.F,n+p.F)],['the vents are set against the cleaner alone',Q(n,p.F)],['the cleaner is taken to do nothing while smoke comes in',1],['the room is taken to settle half way',Q(1,2)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ ('+qs(x)+' + '+p.F+') = '+r});
/* runs-out: output over total falls in a line from a to 0 at the whole U; output peaks at Q = U/2 at a·U/4 */
NL_r17phys10('17·phys10.peak',{cite:'the runs-out technique',mk:()=>pick([{a:Q(1,10),s:'0.1'},{a:Q(1,20),s:'0.05'},{a:Q(1,5),s:'0.2'},{a:Q(1,4),s:'0.25'}]),
  say:(p,x,nm)=>'a coal field’s yearly output over all dug so far falls in a straight line from '+p.s+' at the start to 0 when the whole '+nm+' million tonnes is dug; give its greatest yearly output, in millions of tonnes',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=4?qm(Q(n),qm(p.a,Q(1,4))):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r17phys10(qm(Q(n),qm(p.a,Q(1,4))),[['the output is taken at half the whole without the second half',qm(Q(n),qm(p.a,Q(1,2)))],['the output is taken when the field is nearly gone, at the start rate',qm(Q(n),p.a)],['the total dug at the peak is given, not the output',Q(n,2)],['the start rate is used on a quarter of the whole only',qm(Q(n),qm(p.a,Q(1,16)))]]); },
  ln:(x,p,r)=>'P = aQ(1 − Q/U) is greatest at Q = U/2: '+p.s+' × '+qs(x)+' ÷ 4 = '+r});
sd('17·phys10.amounts','17·phys10','times, flows and stores',()=>pick([pick([20,30,40,45,60,90]),pick([100,200,300,400,500,600]),pick([200,500,1000,2000])]));
//@st
const B_r17phys10=BigInt, PR_r17phys10=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9],['pico',-12]], BS_r17phys10={watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can show: joules raw (whole, at most 99,999, four figures), an SI unit 1.0 to 999.9 with a front part, any other unit nice() */
const S4_r17phys10=n=>{ let s=String(n).replace(/0+$/,''); return s.length<=4; };
const OK_r17phys10=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; if(u==='joules') return v.q===1&&v.p<=99999&&S4_r17phys10(v.p);
  const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r17phys10){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r17phys10[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000&&(v.q>1||S4_r17phys10(v.p)); const [lo,hi]=BS_r17phys10[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r17phys10(Math.round(v.p)), d=B_r17phys10(v.q); if(k>=0) n*=B_r17phys10(10)**B_r17phys10(k); else d*=B_r17phys10(10)**B_r17phys10(-k); if(n%d!==B_r17phys10(0)) continue; const t=n/d; if(t>=B_r17phys10(10)&&t<B_r17phys10(10000)) return true; } return false; };
const V_r17phys10=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17phys10(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const PK_r17phys10=(cs,F,W,u,q)=>{ if(!q||!q.v||!(q.v.p>0)||!(q.v.q>=1)) return null; const ok=cs.filter(p=>{ try{ return OK_r17phys10(F(p,q.v),u)&&W(p,q.v).length>=3; }catch(e){ return false; } }); return ok.length?pk(ok):null; };
const sub_r17phys10=(a,b)=>qa(a,qn(b));
/* washout: the time between two samples to the halving time, the ratio 2ᵏ fixing k halvings */
const F_r17phys10_half=(p,x)=>qd(x,Q(p.k)),
  W_r17phys10_half=(p,x)=>V_r17phys10(F_r17phys10_half(p,x),[[qd(x,Q(Math.pow(2,p.k))),'the ratio is taken as the number of halvings'],[qm(x,Q(p.k)),'the time is multiplied by the halvings'],[qd(x,Q(p.k+1)),'the halvings are counted one too many'],[qm(x,Q(1,2)),'the time is simply halved']],'minutes');
T('17·phys10.half','17·phys10','minutes','minutes','the washout technique',
  q=>q.v.p>0&&qf(q.v)<=240?PK_r17phys10([2,3,4].map(k=>({k})),F_r17phys10_half,W_r17phys10_half,'minutes',q):null,
  p=>'that is the time between two smoke readings in a well-mixed room, the first '+Math.pow(2,p.k)+' times the second; the smoke falls as a washout, so the ratio is '+p.k+' halvings: find the halving time in minutes',
  F_r17phys10_half,W_r17phys10_half);
/* two-tag: a body's water to the carbon dioxide made a day, store × (k_O − k_H) ÷ 2 */
const F_r17phys10_tag=(p,x)=>qm(x,qm(p.g,Q(1,2))),
  W_r17phys10_tag=(p,x)=>V_r17phys10(F_r17phys10_tag(p,x),[[qm(x,p.g),'the two oxygens of each carbon dioxide are forgotten'],[qm(x,qm(p.g,Q(2))),'the gap is doubled, not halved'],[qm(x,qm(p.o,Q(1,2))),'the oxygen tag’s own rate is used, not the gap'],[qm(x,qm(p.h,Q(1,2))),'the hydrogen tag’s rate is used']],'moles');
T('17·phys10.tag','17·phys10','moles','moles','the two-tag technique',
  q=>PK_r17phys10([[Q(1,5),Q(9,50)],[Q(1,4),Q(1,5)],[Q(1,5),Q(3,20)],[Q(3,10),Q(1,4)]].map(([o,h])=>({o,h,g:qa(o,qn(h))})),F_r17phys10_tag,W_r17phys10_tag,'moles',q),
  p=>'that is the water a body holds; a heavy-oxygen tag washes out at '+qs(p.o)+' a day and a heavy-hydrogen tag at '+qs(p.h)+' a day, so the gap is the carbon dioxide road, and each carbon dioxide carries two oxygens: find the moles of carbon dioxide made each day',
  F_r17phys10_tag,W_r17phys10_tag);
/* many-heaps: the newest heap's gas this year to the whole tip's, a geometric sum of n heaps each falling by r a year */
const GS_r17phys10=(r,n)=>{ let s=Q(0), t=Q(1); for(let i=0;i<n;i++){ s=qa(s,t); t=qm(t,r); } return s; };
const F_r17phys10_heaps=(p,x)=>qm(x,GS_r17phys10(p.r,p.n)),
  W_r17phys10_heaps=(p,x)=>V_r17phys10(F_r17phys10_heaps(p,x),[[qm(x,Q(p.n)),'the older heaps are taken not to fall'],[qd(x,qa(Q(1),qn(p.r))),'the sum is run for ever, as if the tip were never closed'],[qm(x,GS_r17phys10(p.r,p.n+1)),'one heap too many is counted'],[qm(x,GS_r17phys10(p.r,p.n-1)),'the newest heap is left out']],'cubic metres');
T('17·phys10.heaps','17·phys10','cubic metres','cubic metres','the many-heaps technique',
  q=>PK_r17phys10([[Q(1,2),2],[Q(1,2),3],[Q(1,2),4],[Q(3,4),2],[Q(3,4),3],[Q(2,3),2],[Q(2,3),3]].map(([r,n])=>({r,n})),F_r17phys10_heaps,W_r17phys10_heaps,'cubic metres',q),
  p=>'that is the gas the newest heap of a tip gives this year; the tip took one equal heap a year for '+p.n+' years, and each heap’s gas falls to '+qs(p.r)+' of itself every year: find the whole tip’s gas this year in cubic metres',
  F_r17phys10_heaps,W_r17phys10_heaps);
//@src
S('17·phys10.s_smoke','17·phys10','minutes','two smoke readings',()=>{ const n=pk([10,20,30,40,60]), w=pk(WHO); return {v:Q(n),story:w+' reads a kitchen smoke meter twice at '+AT()+', '+n+' minutes apart.'}; });
S('17·phys10.s_body','17·phys10','moles','the water in a body',()=>{ const n=pk([500,1000,1500,2000,3000]), w=pk(WHO); return {v:Q(n),story:w+' weighs a working dog at '+AT()+' and reckons its body holds '+n.toLocaleString('en-US')+' moles of water.'}; });
S('17·phys10.s_heap','17·phys10','cubic metres','gas from a fresh heap',()=>{ const n=pk([1000,2000,4000,8000,12000,20000]), w=pk(WHO); return {v:Q(n),story:w+' meters the gas from the newest heap of a rubbish tip at '+AT()+': '+n.toLocaleString('en-US')+' cubic metres this year.'}; });
