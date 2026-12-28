/* 17·phys11 How Do You Split a Mixture by Small Steps? (nuclear and particles, rung 17). Techniques: two-balance, feed, separating-work,
   fuel-chain, discount, salt-cut. Numbers only from the page: air 21% oxygen, box gas 5%, blend share (21 − target)/16 (15% gives 3/8);
   feed per unit of product (x_P − x_T)/(x_F − x_T), tails = feed − product; 45 GW-days of heat a tonne of fuel; ore that is 0.1% oxide
   (other grades are cases); a discount γ multiplies a concentration (table salt at 1 mol/kg about 2/3); protein lines log₁₀ S = 4 − 2c,
   the solid is what was there less what the water holds. Feed, product and tails shares other than the page's are cases chosen so the
   feed factor is whole (0.7% feed, 0.25% tails, 4.75% product gives 10). No link: the separating-work technique, since V(x) is a log of
   a share and is never exact; the purity and recovery shares of footing 1 (21% and 5% give sixtieths). No new units. */
//@nl
const W3_r17phys11=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* a link answers only when three distinct slips survive */
const NL_r17phys11=(id,o)=>nl(id,Object.assign({},o,{f:(x,p)=>{ if(!x||!(x.p>0)||!(x.q>=1)) return null; let r=null, w=[]; try{ r=o.f(x,p); }catch(e){ return null; } if(r==null) return null; const R=typeof r==='number'?Q(r):r; if(!R||!(R.p>0)||R.p>999||R.q>12) return null; try{ w=o.w(x,p)||[]; }catch(e){ return null; } return w.length>=3?R:null; }}));
/* two-balance: the share of box gas at 5% blended with air at 21% to hold a store at a target oxygen percent */
NL_r17phys11('17·phys11.blend',{cite:'the two-balance technique',mk:()=>({b:pick([5,5,9,13])}),
  say:(p,x,nm)=>'a store room is to be held at '+nm+' percent oxygen by blending box gas at '+p.b+'% oxygen with air at 21%; by the oxygen balance, give the share of box gas in the blend',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>p.b&&n<21?Q(21-n,21-p.b):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r17phys11(Q(21-n,21-p.b),[['the share of air is given',Q(n-p.b,21-p.b)],['the gap is taken over the air’s 21, not the gap between the two gases',Q(21-n,21)],['the target is taken over the air’s share',Q(n,21)],['the two gases are averaged, half and half',Q(1,2)],['the gap is taken over the box gas’s share',Q(21-n,p.b)]]); },
  ln:(x,p,r)=>'0.21(1 − s) + '+(p.b<10?'0.0'+p.b:'0.'+p.b)+'s = '+qs(x)+'/100, so s = (21 − '+qs(x)+') ÷ '+(21-p.b)+' = '+r});
/* fuel-chain: GW of heat for a run of days, over 45 GW-days a tonne, gives tonnes of fuel */
NL_r17phys11('17·phys11.burn',{cite:'the fuel-chain technique',mk:()=>({D:pick([45,90,180,360])}),
  say:(p,x,nm)=>'a reactor makes '+nm+' GW of heat for '+p.D+' days, and its fuel gives 45 GW-days of heat a tonne before it is taken out; give the tonnes of fuel it uses',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&n<=40?Q(n*p.D/45):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r17phys11(Q(n*p.D/45),[['the heat is tripled again, as if it were the electricity',Q(3*n*p.D/45)],['the GW-days a tonne are multiplied in',Q(n*45,p.D)],['the days are left out',Q(n,45)],['the heat is taken as a third, as for the electricity',Q(n*p.D,135)]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.D+' ÷ 45 = '+r});
/* discount: a concentration in strong salt times its discount */
NL_r17phys11('17·phys11.discount',{cite:'the discount technique',mk:()=>pick([{g:Q(2,3)},{g:Q(3,4)},{g:Q(4,5)},{g:Q(1,2)}]),
  say:(p,x,nm)=>'an ion in strong salt water is counted at '+nm+' moles a kilogram, and its discount there is '+qs(p.g)+'; give the concentration it acts with',
  f:(x,p)=>qpos(x)&&x.q<=4&&qlt(x,Q(20))?qm(x,p.g):null,
  w:(x,p)=>W3_r17phys11(qm(x,p.g),[['the count is divided by the discount',qd(x,p.g)],['the counted concentration is used',x],['the share taken away is given',qm(x,qsub(Q(1),p.g))],['the discount alone is given',p.g]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.g)+' = '+r});
/* salt-cut: the solid at a cut is what was there less what the water still holds, S = 10^(4 − 2c) */
NL_r17phys11('17·phys11.cut',{cite:'the salt-cut technique',mk:()=>pick([{c:'3/2',e:1,S:Q(10)},{c:'2',e:0,S:Q(1)},{c:'5/2',e:-1,S:Q(1,10)}]),
  say:(p,x,nm)=>'a broth holds '+nm+' g a litre of a protein whose solubility in grams a litre has log₁₀ S = 4 − 2c, and the salt is raised to c = '+p.c+' mol/L; give the grams a litre that come out as solid',
  f:(x,p)=>qpos(x)&&x.q<=2&&qlt(p.S,x)&&qlt(x,Q(100))?qsub(x,p.S):null,
  w:(x,p)=>W3_r17phys11(qsub(x,p.S),[['what the water still holds is given',p.S],['the log is not undone, so 4 − 2c is taken off',qsub(x,Q(p.e))],['all of it is taken to come out',x],['the solubility is taken as 10 to the power 2c − 4',qlt(qd(Q(1),p.S),x)?qsub(x,qd(Q(1),p.S)):null]]),
  ln:(x,p,r)=>'S = 10 to the power (4 − 2 × '+p.c+') = '+qs(p.S)+': '+qs(x)+' − '+qs(p.S)+' = '+r});
sd('17·phys11.shares','17·phys11','percents, heats and concentrations',()=>pick([pick([7,9,11,13,15,17,19]),pick([1,2,3,4,6,10]),pick([12,20,30,50])]));
//@st
const B_r17phys11=BigInt, PR_r17phys11=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9],['pico',-12]], BS_r17phys11={watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can show: joules raw (whole, at most 99,999, four figures), an SI unit 1.0 to 999.9 with a front part, any other unit nice() */
const S4_r17phys11=n=>{ let s=String(n).replace(/0+$/,''); return s.length<=4; };
const OK_r17phys11=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; if(u==='joules') return v.q===1&&v.p<=99999&&S4_r17phys11(v.p);
  const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r17phys11){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r17phys11[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000&&(v.q>1||S4_r17phys11(v.p)); const [lo,hi]=BS_r17phys11[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r17phys11(Math.round(v.p)), d=B_r17phys11(v.q); if(k>=0) n*=B_r17phys11(10)**B_r17phys11(k); else d*=B_r17phys11(10)**B_r17phys11(-k); if(n%d!==B_r17phys11(0)) continue; const t=n/d; if(t>=B_r17phys11(10)&&t<B_r17phys11(10000)) return true; } return false; };
const V_r17phys11=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17phys11(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const PK_r17phys11=(cs,F,W,u,q)=>{ if(!q||!q.v||!(q.v.p>0)||!(q.v.q>=1)) return null; const ok=cs.filter(p=>{ try{ return OK_r17phys11(F(p,q.v),u)&&W(p,q.v).length>=3; }catch(e){ return false; } }); return ok.length?pk(ok):null; };
const sub_r17phys11=(a,b)=>qa(a,qn(b));
/* feed: kilograms of product to kilograms of feed, (x_P − x_T)/(x_F − x_T) */
const F_r17phys11_feed=(p,x)=>qm(x,Q(p.k)),
  W_r17phys11_feed=(p,x)=>V_r17phys11(F_r17phys11_feed(p,x),[[qm(x,Q(p.k-1)),'the tails are given, not the feed'],[qd(x,Q(p.k)),'the fraction is turned over'],[qm(x,p.n),'the tails are forgotten: product share over feed share'],[qm(x,Q(p.k+1)),'the product is added on again']],'kilograms');
T('17·phys11.feed','17·phys11','kilograms','kilograms','the feed technique',
  q=>PK_r17phys11([{P:'4.75',T:'0.25',F:'0.7',k:10,n:Q(95,14)},{P:'4.2',T:'0.2',F:'1',k:5,n:Q(21,5)},{P:'3.2',T:'0.2',F:'0.7',k:6,n:Q(32,7)},{P:'2.2',T:'0.2',F:'0.7',k:4,n:Q(22,7)},{P:'5.2',T:'0.2',F:'0.7',k:10,n:Q(52,7)}],F_r17phys11_feed,W_r17phys11_feed,'kilograms',q),
  p=>'that is the enriched product a separating plant must make, '+p.P+'% of the wanted kind, from feed at '+p.F+'% with tails at '+p.T+'%; by the two balances the feed for each unit of product is the product’s share less the tails’, over the feed’s less the tails’: find the feed in kilograms',
  F_r17phys11_feed,W_r17phys11_feed);
/* fuel-chain: tonnes of oxide powder to tonnes of ore dug, at a grade of g% oxide */
const F_r17phys11_ore=(p,x)=>qm(x,Q(p.f)),
  W_r17phys11_ore=(p,x)=>V_r17phys11(F_r17phys11_ore(p,x),[[qd(x,Q(p.f)),'the powder is multiplied by the grade, not divided'],[qm(x,Q(p.f*10)),'the percent is read as a fraction ten times smaller'],[qm(x,Q(p.f/10)),'the percent is read as a fraction ten times larger'],[qm(x,Q(p.f-1)),'the powder is taken off the ore']],'tonnes');
T('17·phys11.ore','17·phys11','tonnes','tonnes','the fuel-chain technique',
  q=>PK_r17phys11([{g:'0.1',f:1000},{g:'0.2',f:500},{g:'0.5',f:200},{g:'1',f:100},{g:'2',f:50}],F_r17phys11_ore,W_r17phys11_ore,'tonnes',q),
  p=>'that is the uranium oxide powder a mine sends out, from ore that is '+p.g+'% of that oxide: find the ore dug, before mill losses, in tonnes',
  F_r17phys11_ore,W_r17phys11_ore);
//@src
S('17·phys11.s_product','17·phys11','kilograms','enriched product ordered',()=>{ const n=pk([1,2,5,10,20,50]), w=pk(WHO); return {v:Q(n),story:w+' books an order for enriched uranium product at '+AT()+': '+n+' kilogram'+(n===1?'':'s')+'.'}; });
S('17·phys11.s_powder','17·phys11','tonnes','oxide powder shipped',()=>{ const n=pk([5,10,20,26,50]), w=pk(WHO); return {v:Q(n),story:w+' signs for a shipment of uranium oxide powder at '+AT()+': '+n+' tonnes.'}; });
