/* 18·logi3 Can One Table of Limits Plan a Diet, a Fund or a Branch? (logistics, rung 18). Techniques: floor, matching, shortfall,
   flattering-weights, edge. Numbers only from the page: oats $2 a kg with 4 energy and 1 protein, beans $3 with 3 and 2, floors 24 and
   10, corner (3.6, 3.2); a one-year bond costs $100 and pays $105, bills $415 and $1,100, the surplus carried; a chair 2 hours and $30,
   a table 4 hours and $80, 40 hours, so 800 − 10x on the hours line, targets $760 and 8 chairs, weights 1 a ten dollars and 2 a chair
   (and turned round); weights (2/9, 1/9), (1/9, 2/9), (1/4, 0); the outer edge 2x + y = 9, a score one over the stretch.
   Other bills and branches are cases. All techniques linked; no new units. */
//@nl
const W3_r18logi3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* a link answers only for a positive amount in hand, and only when three distinct slips survive */
const NL_r18logi3=(id,o)=>nl(id,Object.assign({},o,{f:(x,p)=>{ if(!x||!(x.p>0)||!(x.q>=1)) return null; let r=null, w=[]; try{ r=o.f(x,p); }catch(e){ return null; } if(r==null) return null; const R=typeof r==='number'?Q(r):r; if(!R||!(R.p>0)||!(R.q>=1)||R.p>999||R.q>12) return null; try{ w=o.w(x,p)||[]; }catch(e){ return null; } return w.length>=3?R:null; }}));
const RT_r18logi3=n=>{ if(!(n>=0)||!Number.isInteger(n)) return null; const r=Math.round(Math.sqrt(n)); return r*r===n?r:null; };
/* floor: the beans that meet the energy floor exactly, beside so many kilograms of oats */
NL_r18logi3('18·logi3.beans',{cite:'the floor technique',mk:()=>({}),
  say:(p,x,nm)=>'a week’s food is '+nm+' kg of oats, 4 units of energy a kg, and dried beans, 3 units a kg, and the energy floor is 24 units; give the kilograms of beans that meet the floor exactly',
  f:x=>qlt(x,Q(6))?qd(qsub(Q(24),qm(x,Q(4))),Q(3)):null,
  w:x=>W3_r18logi3(qd(qsub(Q(24),qm(x,Q(4))),Q(3)),[['the figures for oats and beans are swapped',qlt(x,Q(8))?qd(qsub(Q(24),qm(x,Q(3))),Q(4)):null],['the oats are taken to give 1 unit a kg, their protein',qlt(x,Q(24))?qd(qsub(Q(24),x),Q(3)):null],['the beans’ protein figure, 2, is used for their energy',qd(qsub(Q(24),qm(x,Q(4))),Q(2))],['the beans’ figure multiplies instead of divides',qm(qsub(Q(24),qm(x,Q(4))),Q(3))]]),
  ln:(x,p,r)=>'4 × '+qs(x)+' + 3y = 24: y = (24 − '+qs(qm(x,Q(4)))+') ÷ 3 = '+r});
/* shortfall: a plan on the hours line with x chairs earns 800 − 10x; tens of dollars short of 760 and chairs short of 8, weighed */
NL_r18logi3('18·logi3.short',{cite:'the shortfall technique',mk:()=>pick([{a:1,b:2},{a:2,b:1}]),
  say:(p,x,nm)=>'a workshop’s plan uses all its 40 hours on '+nm+' chairs, 2 hours each, and tables, 4 hours each, earning 800 − 10 × the chairs dollars; the targets are $760 and 8 chairs, each ten dollars short weighing '+p.a+' and each chair short '+p.b+'; give the weighted sum of shortfalls',
  f:(x,p)=>{ const n=wh(x); if(!n||n>20) return null; return Q(p.a*Math.max(0,n-4)+p.b*Math.max(0,8-n)); },
  w:(x,p)=>{ const n=wh(x), e=Math.max(0,n-4), c=Math.max(0,8-n); return W3_r18logi3(Q(p.a*e+p.b*c),[['the weights are swapped',p.b*e+p.a*c],['the shortfalls are added without their weights',e+c],['the earnings short are counted in dollars, not tens',p.a*10*e+p.b*c],['a target met is counted as a negative shortfall',p.a*(n-4)+p.b*(8-n)]]); },
  ln:(x,p,r)=>{ const n=wh(x), e=Math.max(0,n-4), c=Math.max(0,8-n); return 'earns 800 − 10 × '+n+' = '+(800-10*n)+': '+p.a+' × '+e+' + '+p.b+' × '+c+' = '+r; }});
/* flattering-weights: a branch's score under weights u = a/d, v = b/d, loans in thousands and events in tens a member of staff */
NL_r18logi3('18·logi3.score',{cite:'the flattering-weights technique',mk:()=>pick([{a:2,b:1,d:9,e:pick([1,2,3])},{a:1,b:2,d:9,e:pick([1,2,3])},{a:1,b:0,d:4,e:pick([1,2,3,4])}]),
  say:(p,x,nm)=>'a library branch makes '+nm+' thousand loans and '+(p.e===1?'1 ten':p.e+' tens')+' of events a member of staff a year; under the weights u = '+qs(Q(p.a,p.d))+' on loans and v = '+(p.b?qs(Q(p.b,p.d)):'0')+' on events, give its score',
  f:(x,p)=>{ const s=qd(qa(qm(x,Q(p.a)),Q(p.b*p.e)),Q(p.d)); return x.q<=2&&!qlt(Q(1),s)?s:null; },
  w:(x,p)=>W3_r18logi3(qd(qa(qm(x,Q(p.a)),Q(p.b*p.e)),Q(p.d)),[['the weights are swapped between loans and events',qd(qa(qm(x,Q(p.b)),Q(p.a*p.e)),Q(p.d))],['loans plus events are scored with fixed weights of 1',qa(x,Q(p.e))],['only the loans are weighed',qd(qm(x,Q(p.a)),Q(p.d))],['the events are left unweighed',qa(qd(qm(x,Q(p.a)),Q(p.d)),Q(p.e))]]),
  ln:(x,p,r)=>qs(Q(p.a,p.d))+' × '+qs(x)+' + '+(p.b?qs(Q(p.b,p.d)):'0')+' × '+p.e+' = '+r});
/* edge: a branch inside the outer edge 2x + y = 9, the stretch that carries it out to the edge */
NL_r18logi3('18·logi3.stretch',{cite:'the edge technique',mk:()=>({e:pick([1,2,3])}),
  say:(p,x,nm)=>'a branch’s results a member of staff are '+nm+' thousand loans and '+(p.e===1?'1 ten':p.e+' tens')+' of events, inside the outer edge whose piece there is 2x + y = 9; give the stretch that carries it out along its line from 0 to the edge',
  f:(x,p)=>{ const s=qa(qm(x,Q(2)),Q(p.e)); return qlt(s,Q(9))?qd(Q(9),s):null; },
  w:(x,p)=>{ const s=qa(qm(x,Q(2)),Q(p.e)); return W3_r18logi3(qd(Q(9),s),[['the score is given, one over the stretch',qd(s,Q(9))],['the edge is read as x + y = 9',qd(Q(9),qa(x,Q(p.e)))],['the edge’s figures are swapped, x + 2y = 9',qlt(qa(x,Q(2*p.e)),Q(9))?qd(Q(9),qa(x,Q(2*p.e))):null],['the stretch is taken as the distance left, 9 less the sum',qsub(Q(9),s)]]); },
  ln:(x,p,r)=>'stretch = 9 ÷ (2 × '+qs(x)+' + '+p.e+') = '+r});
sd('18·logi3.counts','18·logi3','kilograms, chairs and results a member of staff',()=>pick([pick([1,2,3,4,5]),pick([Q(18,5),Q(3,2),Q(5,2),Q(1,2)]),pick([4,6,8,10,12])]));
//@st
const B_r18logi3=BigInt, PR_r18logi3=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]], BS_r18logi3={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can show: an SI unit 1.0 to 999.9 with a front part, any other unit nice() and four figures at most */
const S4_r18logi3=v=>{ if(v.q!==1) return true; return String(v.p).replace(/0+$/,'').length<=4; };
const OK_r18logi3=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r18logi3){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r18logi3[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000&&S4_r18logi3(v); const [lo,hi]=BS_r18logi3[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r18logi3(Math.round(v.p)), d=B_r18logi3(v.q); if(k>=0) n*=B_r18logi3(10)**B_r18logi3(k); else d*=B_r18logi3(10)**B_r18logi3(-k); if(n%d!==B_r18logi3(0)) continue; const t=n/d; if(t>=B_r18logi3(10)&&t<B_r18logi3(10000)) return true; } return false; };
const V_r18logi3=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r18logi3(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const PK_r18logi3=(cs,F,W,u,q)=>{ if(!q||!q.v||!(q.v.p>0)||!(q.v.q>=1)) return null; const ok=cs.filter(p=>{ try{ return OK_r18logi3(F(p,q.v),u)&&W(p,q.v).length>=3; }catch(e){ return false; } }); return ok.length?pk(ok):null; };
const sub_r18logi3=(a,b)=>qa(a,qn(b)), DS_r18logi3=v=>String(+(v.p/v.q).toFixed(4));
/* matching: a bill due at the end of next year to what one-year bonds cost today, $100 for $105 */
const F_r18logi3_bond=(p,x)=>qm(x,Q(20,21)),
  W_r18logi3_bond=(p,x)=>V_r18logi3(F_r18logi3_bond(p,x),[[qm(x,Q(21,20)),'the bill is grown by the bond’s 5 percent instead of shrunk'],[x,'the bill is taken as what the bonds cost'],[qm(x,Q(19,20)),'5 percent of the bill is taken off'],[qd(x,Q(105)),'the number of bonds is given, not their cost']],'dollars');
T('18·logi3.bond','18·logi3','dollars','dollars','the matching technique',
  q=>PK_r18logi3([{}],F_r18logi3_bond,W_r18logi3_bond,'dollars',q),
  ()=>'that is a bill a fund must pay at the end of next year, and a one-year bond costs $100 today and pays $105 then; the cheapest set covers the bill exactly: find what its bonds cost today, in dollars',
  F_r18logi3_bond,W_r18logi3_bond);
/* matching: what comes in next year less the bill due then, the surplus carried to the year after */
const F_r18logi3_carry=(p,x)=>sub_r18logi3(x,Q(p.B)),
  W_r18logi3_carry=(p,x)=>V_r18logi3(F_r18logi3_carry(p,x),[[qa(x,Q(p.B)),'the bill is added to what comes in'],[x,'the bill is not paid out first'],[Q(p.B),'the bill is carried, not the surplus'],[qm(x,Q(21,20)),'the money in is carried whole and grown by 5 percent']],'dollars');
T('18·logi3.carry','18·logi3','dollars','dollars','the matching technique',
  (q,c)=>PK_r18logi3([250,300,415,500,800].filter(B=>qf(q.v)>B&&qf(q.v)<=4*B).map(B=>({B})),F_r18logi3_carry,W_r18logi3_carry,'dollars',q),
  p=>'that is what a fund’s bonds pay in at the end of next year, and the bill due then is $'+p.B+'; what is left over is carried to the year after and counted in that year’s floor: find the surplus carried, in dollars',
  F_r18logi3_carry,W_r18logi3_carry,{par:1});
//@src
S('18·logi3.s_bill','18·logi3','dollars','a bill a fund has promised',()=>{ const n=pk([420,840,1050,2100,4200]), w=pk(WHO); return {v:Q(n),story:w+' keeps a club’s fund at '+AT()+', and it has promised to pay $'+n.toLocaleString('en-US')+' at the end of next year.'}; });
