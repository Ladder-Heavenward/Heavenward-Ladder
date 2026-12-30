/* 33·chem4 What Does Current Against Voltage Show About an Electrode? (chemistry, rung 33). Techniques: held-step, sweep, step-letter,
   transfer, spinning-disc, loss-curve, half-circle.
   Numbers from the page: after a held step the current falls as 1/√t (half at 4 s); peaks 59/n mV apart at 25 °C, the couple at their
   middle (0.262 and 0.200 V give 0.231 V); peak height in proportion to c√v and to c against a standard (1 mmol a litre gives about
   16 μA); the share left after a C step halves each half-time; a straight line in log i, the overpush rising by its slope for each
   tenfold; i_L = 120 μA at 100 rad/s, as √ω; 1/i = 1/i_k + 1/i_L (80 μA with i_L = 120 gives i_k = 240); ideal voltage 1.20 V,
   voltage efficiency working over ideal for a fuel cell and ideal over working for an electrolyser (0.769 V gives 64%); the half circle
   meets the axis at R_s and R_s + R_t (10 and 50 Ω), with C = 1/(ω_top R_t) (1250 and 40 Ω give 20 μF). Other rates, standards,
   slopes, resistances and paces are cases. */
//@nl
const G_r33chem4=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
const W_r33chem4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!G_r33chem4(v)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* sweep: a peak k times as high at k² times the sweep rate, the height going as √v */
nl('33·chem4.rate',{cite:'the sweep technique',mk:()=>({k:pick([2,2,3])}),
  say:(p,x,nm)=>'a sweep over a couple fed by spreading gives a peak of '+nm+' μA; give the peak in μA at '+(p.k*p.k)+' times the sweep rate',
  f:(x,p)=>x.p>0?G_r33chem4(qm(x,Q(p.k))):null,
  w:(x,p)=>W_r33chem4(qm(x,Q(p.k)),[['the peak is taken to grow in step with the rate',qm(x,Q(p.k*p.k))],['a faster sweep is taken to give a smaller peak',qd(x,Q(p.k))],['the peak is taken not to depend on the rate',x]]),
  ln:(x,p,r)=>'i_p goes as √v: '+qs(x)+' × √'+(p.k*p.k)+' = '+r});
/* sweep: the couple's potential, the middle of a pair of peaks 59/n mV apart */
nl('33·chem4.middle',{cite:'the sweep technique',mk:()=>({n:pick([1,1,2])}),
  say:(p,x,nm)=>'a couple whose face keeps up takes '+p.n+' electron'+(p.n===1?'':'s')+', and its upward peak stands at '+nm+' mV against the steady half at 25 °C; give the couple’s potential, the middle of the pair, in mV',
  f:(x,p)=>x.p>0&&qlt(Q(60),x)?G_r33chem4(qsub(x,Q(59,2*p.n))):null,
  w:(x,p)=>W_r33chem4(qsub(x,Q(59,2*p.n)),[['the return peak is given, not the middle',qsub(x,Q(59,p.n))],['the gap is added, not taken off',qa(x,Q(59,2*p.n))],['the gap is taken as 59 mV whatever the electrons',qsub(x,Q(59,2))]]),
  ln:(x,p,r)=>'E = E_up − 59/(2 × '+p.n+') = '+qs(x)+' − '+qs(Q(59,2*p.n))+' = '+r});
/* step-letter: the share of B left after a time τ between the peaks, halving each half-time of the C step */
nl('33·chem4.left',{cite:'the step-letter technique',mk:()=>({h:pick([Q(1),Q(2),Q(1,2),Q(4)])}),
  say:(p,x,nm)=>'in an EC chain the product B falls apart with a half-time of '+qs(p.h)+' s, and '+nm+' s pass between the forward and return peaks; give the share of B left to take back its electron',
  f:(x,p)=>{ const n=qd(x,p.h); return n.q===1&&n.p>=1&&n.p<=3?Q(1,Math.pow(2,n.p)):null; },
  w:(x,p)=>{ const n=qd(x,p.h).p; return W_r33chem4(Q(1,Math.pow(2,n)),[['the share is halved once for the whole time',Q(1,2)],['the share lost is given, not the share left',Q(Math.pow(2,n)-1,Math.pow(2,n))],['the share falls in step with the half-times, one over their count',Q(1,n+1)],['the share is halved one time too many',Q(1,Math.pow(2,n+1))]]); },
  ln:(x,p,r)=>'(1/2)^('+qs(x)+' ÷ '+qs(p.h)+') = '+r});
/* transfer: past RT/F the overpush is a straight line in log i, rising by its slope for each tenfold of current */
nl('33·chem4.tafel',{cite:'the transfer technique',mk:()=>({n:pick([1,2,3])}),
  say:(p,x,nm)=>'an electrode’s overpush, well past RT/F, rises by '+nm+' mV for each tenfold of current; give how many mV it rises when the current grows '+(p.n===1?'tenfold':p.n===2?'a hundredfold':'a thousandfold'),
  f:(x,p)=>x.p>0?G_r33chem4(qm(x,Q(p.n))):null,
  w:(x,p)=>W_r33chem4(qm(x,Q(p.n)),[['the overpush is taken to grow in step with the current',qm(x,Q(Math.pow(10,p.n)))],['the slope is given for any growth',x],['the slope is shared over the tenfolds',qd(x,Q(p.n))],['one tenfold too many is counted',qm(x,Q(p.n+1))]]),
  ln:(x,p,r)=>'Δη = slope × log₁₀(growth) = '+qs(x)+' × '+p.n+' = '+r});
/* loss-curve: voltage efficiency, working over ideal for a fuel cell, ideal over working for an electrolyser, ideal 6/5 V */
nl('33·chem4.eff',{cite:'the loss-curve technique',mk:()=>({c:pick(['fuel cell','electrolyser'])}),
  say:(p,x,nm)=>'a '+p.c+' with an ideal voltage of 6/5 V works at '+nm+' V under its load; give its voltage efficiency as a share',
  f:(x,p)=>{ if(!(x.p>0)) return null; if(p.c==='fuel cell') return qlt(x,Q(6,5))?G_r33chem4(qd(x,Q(6,5))):null; return qlt(Q(6,5),x)?G_r33chem4(qd(Q(6,5),x)):null; },
  w:(x,p)=>{ const r=p.c==='fuel cell'?qd(x,Q(6,5)):qd(Q(6,5),x); return W_r33chem4(r,[['the share is turned upside down, as for the other kind of cell',qd(Q(1),r)],['the loss is given, not the efficiency',qsub(Q(1),r)],['the share of the loss is given, the voltage difference over the ideal',p.c==='fuel cell'?qd(qsub(Q(6,5),x),Q(6,5)):qd(qsub(x,Q(6,5)),Q(6,5))]]); },
  ln:(x,p,r)=>(p.c==='fuel cell'?qs(x)+' ÷ 6/5':'6/5 ÷ '+qs(x))+' = '+r});
/* half-circle: the charged layer's store C = 1/(ω_top R_t), in microfarads */
nl('33·chem4.store',{cite:'the half-circle technique',mk:()=>({w:pick([1250,1000,2000,500,2500])}),
  say:(p,x,nm)=>'an electrode’s half circle is '+nm+' Ω wide, the transfer resistance R_t, and its top falls at a pace ω of '+p.w.toLocaleString('en-US')+' a second; give the charged layer’s store C = 1/(ωR_t), in microfarads',
  f:(x,p)=>x.p>0?G_r33chem4(qd(Q(1000000),qm(x,Q(p.w)))):null,
  w:(x,p)=>W_r33chem4(qd(Q(1000000),qm(x,Q(p.w))),[['the resistance is left out',qd(Q(1000000),Q(p.w))],['the width is halved, read as the radius of the circle',qd(Q(2000000),qm(x,Q(p.w)))],['the millionths are read as thousandths',qd(Q(1000),qm(x,Q(p.w)))]]),
  ln:(x,p,r)=>'C = 1/(ωR_t) = 1 ÷ ('+p.w+' × '+qs(x)+') = '+r});
sd('33·chem4.reads','33·chem4','peaks, slopes, voltages and widths',()=>pick([pick([Q(10),Q(20),Q(40),Q(80)]),pick([Q(120),Q(60),Q(30)]),pick([Q(4,5),Q(3,4),Q(3,2),Q(2)]),pick([Q(262),Q(231),Q(200)]),pick([Q(2),Q(4),Q(1)])]));
//@st
const SI_r33chem4=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!isFinite(v.p/v.q)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r33chem4=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r33chem4(v);
const V_r33chem4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r33chem4(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SUB_r33chem4=(a,b)=>qa(a,qm(b,Q(-1)));
const RS_r33chem4=v=>{ if(!v||!(v.p>0)) return null; const a=Math.round(Math.sqrt(v.p)), b=Math.round(Math.sqrt(v.q)); return a*a===v.p&&b*b===v.q?Q(a,b):null; };
/* held-step: the current k² times as long after the step is 1/k of it */
const HW_r33chem4=(x,k)=>V_r33chem4(qd(x,Q(k)),[[qd(x,Q(k*k)),'the current is taken to fall as 1/t'],[qm(x,Q(k)),'the current is taken to grow as the root of time'],[x,'the current is taken to hold steady once the voltage is held']]);
T('33·chem4.fade','33·chem4','microamps','microamps','the held-step technique',
  q=>{ const k=pk([2,3,2].filter(k=>OK_r33chem4(qd(q.v,Q(k)))&&HW_r33chem4(q.v,k).length===3)); return q.v.p>0&&k?{k}:null; },
  p=>'that is the current some seconds after a held step at a still electrode, once every ion reaching the face takes its electron at once; spreading from the bulk alone feeds it: find the current '+(p.k*p.k)+' times as long after the step, in microamps',
  (p,x)=>qd(x,Q(p.k)),
  (p,x)=>HW_r33chem4(x,p.k));
/* spinning-disc: the limiting current goes as √ω, 120 μA at 100 rad/s */
const SW_r33chem4=(x,i)=>V_r33chem4(i,[[qd(qm(x,Q(120)),Q(100)),'the current is taken to grow in step with the spin'],[qm(Q(120),RS_r33chem4(x)),'the 100 rad/s of the reading is left out, as if 120 μA went with each unit of root spin'],[qm(qd(Q(120),qd(i,Q(120))),Q(1)),'the spin is taken to thin the current, as one over its root'],[Q(120),'the limiting current is taken to be the same at any spin']]);
T('33·chem4.spin','33·chem4','radians a second','microamps','the spinning-disc technique',
  (q,c)=>{ const r=RS_r33chem4(qd(q.v,Q(100))); if(!r) return null; const i=qm(Q(120),r); return OK_r33chem4(i)&&qf(i)<=960&&SW_r33chem4(q.v,i).length===3?{}:null; },
  ()=>'that is the spin of a disc electrode whose limiting current is 120 μA at 100 rad/s; the spin holds the spreading layer at a depth that shrinks as one over the root of the spin: find the limiting current in microamps',
  (p,x)=>qm(Q(120),RS_r33chem4(qd(x,Q(100)))),
  (p,x)=>SW_r33chem4(x,qm(Q(120),RS_r33chem4(qd(x,Q(100))))));
/* spinning-disc: the face's own current from a measured current and the limiting current, 1/i = 1/i_k + 1/i_L */
const KK_r33chem4=(x,L)=>qd(qm(x,Q(L)),SUB_r33chem4(Q(L),x));
const KW_r33chem4=(x,L)=>V_r33chem4(KK_r33chem4(x,L),[[SUB_r33chem4(Q(L),x),'the currents are taken off each other, not their reciprocals'],[qd(qm(x,Q(L)),qa(Q(L),x)),'the reciprocals are added, not taken off'],[qa(Q(L),x),'the currents are added'],[x,'the read current is taken as the face’s own']]);
T('33·chem4.face','33·chem4','microamps','microamps','the spinning-disc technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const L=pk([120,240,60,360,90].filter(L=>qf(q.v)<L&&qf(q.v)>=L/5&&OK_r33chem4(KK_r33chem4(q.v,L))&&KW_r33chem4(q.v,L).length===3)); return L?{L}:null; },
  p=>'that is the current read at a spinning disc where the face is slow as well, and the spreading layer alone would pass '+p.L+' μA at that spin; face and layer are in a row, so 1/i = 1/i_k + 1/i_L: find the face’s own current i_k in microamps',
  (p,x)=>KK_r33chem4(x,p.L),
  (p,x)=>KW_r33chem4(x,p.L));
/* sweep: a peak height against a standard's to the concentration, in proportion */
const CS_r33chem4=[[Q(1),16],[Q(1),20],[Q(2),25],[Q(1,2),10],[Q(1),12]];
const CW_r33chem4=(x,c,s)=>V_r33chem4(qd(qm(x,c),Q(s)),[[qd(qm(Q(s),c),x),'the heights are compared upside down'],[qm(qm(x,c),Q(s)),'the height is multiplied by the standard’s'],[qm(qd(qm(x,c),Q(s)),qd(qm(x,c),Q(s))),'the height is taken to go as the square of the concentration'],[x,'the peak in microamps is read as the concentration'],[qd(x,Q(s)),'the standard’s concentration is left out']]);
T('33·chem4.conc','33·chem4','microamps','millimoles a litre','the sweep technique',
  q=>{ if(!(q.v.p>0)) return null; const c=pk(CS_r33chem4.filter(([c,s])=>OK_r33chem4(qd(qm(q.v,c),Q(s)))&&qf(qd(qm(q.v,c),Q(s)))<=50&&CW_r33chem4(q.v,c,s).length===3)); return c?{c:c[0],s:c[1]}:null; },
  p=>'that is the height of a sample’s peak in a sweep, and a standard of '+qs(p.c)+' mmol a litre gives a peak of '+p.s+' μA at the same rate; the peak goes in proportion to the concentration: find the sample’s concentration in millimoles a litre',
  (p,x)=>qd(qm(x,p.c),Q(p.s)),
  (p,x)=>CW_r33chem4(x,p.c,p.s));
/* half-circle: the right end of the half circle, R_s + R_t, to the transfer resistance, its width */
T('33·chem4.width','33·chem4','ohms','ohms','the half-circle technique',
  q=>{ if(!(q.v.p>0)) return null; const s=pk([10,5,20,2].filter(s=>{ const v=SUB_r33chem4(q.v,Q(s)); return qf(v)>=qf(q.v)/4&&OK_r33chem4(v); })); return s?{s}:null; },
  p=>'that is where an electrode’s half circle of opposition meets the floor axis at its slow end; it meets it at '+p.s+' Ω at the fast end, the solution’s resistance: find the transfer resistance, the circle’s width, in ohms',
  (p,x)=>SUB_r33chem4(x,Q(p.s)),
  (p,x)=>V_r33chem4(SUB_r33chem4(x,Q(p.s)),[[x,'the right end is taken as R_t'],[qa(x,Q(p.s)),'the solution’s resistance is added, not taken off'],[qd(SUB_r33chem4(x,Q(p.s)),Q(2)),'the radius is given, not the width']]),{par:1});
//@src
S('33·chem4.s_peak','33·chem4','microamps','a peak or a current read at an electrode',()=>{ const n=pk([12,16,20,40,80,100]), w=pk(WHO); return {v:Q(n),story:w+' reads a current at an electrode at '+AT()+': '+n+' microamps.'}; });
S('33·chem4.s_spin','33·chem4','radians a second','a disc electrode’s spin',()=>{ const n=pk([25,100,400,900,1600]), w=pk(WHO); return {v:Q(n),story:w+' spins a disc electrode at '+AT()+' at '+n.toLocaleString('en-US')+' radians a second.'}; });
S('33·chem4.s_circle','33·chem4','ohms','a half circle’s slow end',()=>{ const n=pk([30,40,50,60,90]), w=pk(WHO); return {v:Q(n),story:w+' sweeps an electrode’s swing over pace at '+AT()+': the half circle meets the floor axis at its slow end at '+n+' ohms.'}; });
