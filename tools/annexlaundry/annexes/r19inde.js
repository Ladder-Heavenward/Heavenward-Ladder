/* 19·inde What Happens to a Product When Its Owner Is Done With It? (industrial engineering, rung 19). Techniques: undo-order,
   shred-and-sort, return-routing, remanufacturing, loop-count. Numbers only from the page: undo is the inverses in reverse order,
   so reaching a part undoes every later step and its own; the line catches 380 of 400 kg of steel, 96 of 120 of aluminium and copper,
   266 of 380 of plastic, 74% in all; cases pass 90%, rotors 80%, coils 95%, the part that passes least setting the cores (125 for 100);
   steel sent to a mill spares about 10 MJ a kilogram and melting it costs about 4, credited once. Other pass shares and step counts
   are made-up cases. Units: kilograms, megajoules; no new unit.
   No link: return-routing (each return is graded to a rejoin point, a choice among steps, not an amount). */
//@nl
const W3_r19inde=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OKN_r19inde=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* undo-order: a part fitted at step k of n is reached by undoing steps n down to k */
nl('19·inde.reach',{cite:'the undo-order technique',mk:()=>({k:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a product is built in '+nm+' steps, and a worn part goes on at step '+p.k+'; taking it apart is the inverses in reverse order: give how many undo steps reach the part, its own included',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>p.k&&n<=999?Q(n-p.k+1):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r19inde(Q(n-p.k+1),[['its own undo is forgotten',n-p.k],['the steps before it are counted instead',p.k],['every step is undone',n],['the steps before it and its own are counted',p.k+1]]); },
  ln:(x,p,r)=>'steps '+qs(x)+' down to '+p.k+': '+qs(x)+' − '+p.k+' + 1 = '+r});
/* remanufacturing: cores to take apart are the units wanted over the pass share of the part that passes least */
nl('19·inde.cores',{cite:'the remanufacturing technique',mk:()=>pick([{s:[90,80,95]},{s:[75,90,80]},{s:[90,60,75]},{s:[80,95,50]},{s:[90,75,95]}]),
  say:(p,x,nm)=>'a rebuilding line wants '+nm+' rebuilt starters, its parts pooled by kind: cases pass '+p.s[0]+'%, rotors '+p.s[1]+'% and coils '+p.s[2]+'% of the time; give how many worn units to take apart',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<2) return null; const r=qd(x,Q(Math.min(...p.s),100)); return r.q===1&&r.p<=999?r:null; },
  w:(x,p)=>{ const m=Math.min(...p.s), M=Math.max(...p.s), a=(p.s[0]+p.s[1]+p.s[2])/3; return W3_r19inde(qd(x,Q(m,100)),[['the units are multiplied by the lowest pass share',qm(x,Q(m,100))],['the part that passes most is taken to decide',qd(x,Q(M,100))],['the pass shares are left out',x],['the average pass share is used',qd(x,Q(Math.round(a*3),300))]]); },
  ln:(x,p,r)=>'the least pass share, '+Math.min(...p.s)+'%, decides: '+qs(x)+' ÷ '+qs(Q(Math.min(...p.s),100))+' = '+r});
sd('19·inde.counts','19·inde','counts of steps and rebuilt units',()=>pick([5,6,7,8,10,12,20,40,60,100,120,200]));
//@st
const B_r19inde=BigInt, PR_r19inde=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]], BS_r19inde={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
const OK_r19inde=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r19inde){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r19inde[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000; const [lo,hi]=BS_r19inde[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r19inde(Math.round(v.p)), d=B_r19inde(v.q); if(k>=0) n*=B_r19inde(10)**B_r19inde(k); else d*=B_r19inde(10)**B_r19inde(-k); if(n%d!==B_r19inde(0)) continue; const t=n/d; if(t>=B_r19inde(10)&&t<B_r19inde(10000)) return true; } return false; };
const V_r19inde=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r19inde(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r19inde=v=>v.p/v.q;
/* shred-and-sort: kilograms of one material into the shredder to kilograms caught by its sorter; the material rides as q.sub */
T('19·inde.sort','19·inde','kilograms','kilograms','the shred-and-sort technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r19inde(q.v)>5000) return null; const L=[['steel',Q(19,20),'an overhead magnet','95'],['aluminium and copper',Q(4,5),'a spinning-magnet drum','80'],['plastic',Q(7,10),'the float-and-sink tanks and the cameras','70']];
    const m=q.sub?L.find(a=>a[0]===q.sub):pk(L.filter(a=>OK_r19inde(qm(q.v,a[1]),'kilograms'))); if(!m||!OK_r19inde(qm(q.v,m[1]),'kilograms')) return null; return {sub:m[0],k:m[1],by:m[2],pc:m[3]}; },
  p=>'that is the '+p.sub+' in a load of appliances going into a shredder, after the pickers have taken out what must not be shredded; on this line '+p.by+' '+(p.sub==='plastic'?'catch':'catches')+' '+p.pc+' per cent of the '+p.sub+': find the '+p.sub+' recovered, in kilograms',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r19inde(qm(x,p.k),[[x,'all of it is taken to be caught'],[qm(x,qa(Q(1),qn(p.k))),'the share lost is given, not the share caught'],[qm(x,Q(37,50)),'the line’s 74 per cent in all is used for one material'],[qd(x,p.k),'the weight is divided by the share caught']],'kilograms'));
/* loop-count: kilograms of steel recovered to the credit taken off a product's total, (10 − 4) megajoules a kilogram (walked back too) */
T('19·inde.credit','19·inde','kilograms','megajoules','the loop-count technique',
  q=>{ if(!(q.v.p>0)||F_r19inde(q.v)>5000||(q.sub&&q.sub!=='steel')) return null; return OK_r19inde(qm(q.v,Q(6)),'megajoules')?{}:null; },
  p=>'that is the steel recovered at the end of a product’s life and sent to a mill, where it spares about 10 megajoules a kilogram of making steel from ore, while melting it costs about 4 megajoules a kilogram; the credit is counted once: find the credit taken off the product’s total, in megajoules',
  (p,x)=>qm(x,Q(6)),
  (p,x)=>V_r19inde(qm(x,Q(6)),[[qm(x,Q(10)),'the cost of melting is not taken off'],[qm(x,Q(14)),'the cost of melting is added, not taken off'],[qm(x,Q(12)),'the credit is counted twice'],[qm(x,Q(4)),'the cost of melting is given as the credit']],'megajoules'));
//@src
S('19·inde.s_load','19·inde','kilograms','one material in a load for the shredder',()=>{ const n=pk([100,200,300,400,500,600,800]), s=pk(['steel','steel','aluminium and copper','plastic']), w=pk(WHO); return {v:Q(n),sub:s,story:w+' weighs the '+s+' in a load of old kettles, toasters and drills at '+AT()+': '+n+' kilograms.'}; });
