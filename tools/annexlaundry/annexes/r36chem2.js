/* 36·chem2 How Does Light Make a Picture on Paper? (materials, rung 36). Techniques: sun-print, tone-chain, colour, plate, copy, shading.
   Numbers from the page: Pt²⁺ + 2 Fe²⁺, two electrons a platinum, an oxalate giving two; film slope 0.6, paper 1.7, the chain's slope the
   product (1.02); a dot screen's white at most a third of the light, stacked layers' darknesses adding; the hardened depth
   z = log(E/E_t)/a with E = 10³E_t·10^(−D), a = 0.1 per μm, z = (3 − D)/a; the drum's charge per area κε₀V/t, the least light that
   clears it the electrons times a photon's energy (2.25 eV at 550 nm; 2.0 at 620 nm and 2.5 at 496 nm by hc = 1240 eV nm) over the
   share of photons that free a charge; brightness over flat = cos(60° − s)/cos 60°, heights a running sum of tilt times step.
   Slopes, shares, rises per metre and coating changes beyond the page's are made-up cases, said as cases. */
//@nl
const DC_r36chem2=v=>String(+(v.p/v.q).toFixed(4));
const W_r36chem2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r36chem2=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
const L_r36chem2=(a,b)=>a.p*b.q<b.p*a.q;
/* tone-chain: the size of the whole chain's slope is the product of the stages' slopes */
nl('36·chem2.chain',{cite:'the tone-chain technique',mk:()=>({k:pick([Q(17,10),Q(3,2),Q(2),Q(5,2),Q(6,5)])}),
  say:(p,x,nm)=>'a print is made in two stages, a film whose straight part has slope '+nm+' and a paper whose straight part has slope '+DC_r36chem2(p.k)+', the lamp through the negative passing the log unchanged; give the size of the whole chain’s slope, scene to print',
  f:(x,p)=>x.p>0?G_r36chem2(qm(x,p.k)):null,
  w:(x,p)=>W_r36chem2(qm(x,p.k),[['the slopes are added, not multiplied',qa(x,p.k)],['the paper’s slope is left out',x],['the film’s slope divides the paper’s',qd(p.k,x)]]),
  ln:(x,p,r)=>'chain slope = '+qs(x)+' × '+qs(p.k)+' = '+r});
/* colour: a dot screen's three filters pass at most a third of white */
nl('36·chem2.dots',{cite:'the colour technique',mk:()=>({}),
  say:(p,x,nm)=>'a white patch of a three-layer slide passes '+nm+' of the light that falls on it, as bright as clear film; give the share a dot-screen plate of three colour filters would pass at most for the same white',
  f:x=>x.p>0&&x.p<=x.q?G_r36chem2(qm(x,Q(1,3))):null,
  w:x=>W_r36chem2(qm(x,Q(1,3)),[['the dot screen is taken to be as bright as clear glass',x],['each filter is taken to block one third, not two',qm(x,Q(2,3))],['the three filters are stacked, as layers are',qm(x,Q(1,9))]]),
  ln:(x,p,r)=>'each grain passes one primary of three: '+qs(x)+' × 1/3 = '+r});
/* colour: stacked layers' darknesses add */
nl('36·chem2.stack',{cite:'the colour technique',mk:()=>({d:pick([Q(3,10),Q(1,2),Q(3,5),Q(4,5),Q(1,5)])}),
  say:(p,x,nm)=>'a dye layer of darkness '+nm+' in its own primary has a filter of darkness '+DC_r36chem2(p.d)+' in the same primary laid over it; give the darkness of the two together',
  f:(x,p)=>x.p>0?G_r36chem2(qa(x,p.d)):null,
  w:(x,p)=>W_r36chem2(qa(x,p.d),[['the darknesses are multiplied, as pass fractions are',qm(x,p.d)],['the darker one alone is taken',L_r36chem2(x,p.d)?p.d:x],['the lighter one is taken off the darker',L_r36chem2(x,p.d)?qa(p.d,qn(x)):qa(x,qn(p.d))]]),
  ln:(x,p,r)=>'darknesses add: '+qs(x)+' + '+qs(p.d)+' = '+r});
/* plate: z = (k − D)/a micrometres, exposure 10ᵏ E_t through a positive of darkness D */
nl('36·chem2.plate',{cite:'the plate technique',mk:()=>pick([{k:3,a:Q(1,10)},{k:3,a:Q(1,5)},{k:2,a:Q(1,10)}]),
  say:(p,x,nm)=>'dyed gelatin takes the light by the thin-layer law with strength '+DC_r36chem2(p.a)+' per micrometre, and is lit at 10 to the power '+p.k+' times its hardening threshold through a positive of darkness '+nm+'; give the depth of the hardened layer in micrometres',
  f:(x,p)=>x.p>0&&L_r36chem2(x,Q(p.k))?G_r36chem2(qd(qa(Q(p.k),qn(x)),p.a)):null,
  w:(x,p)=>W_r36chem2(qd(qa(Q(p.k),qn(x)),p.a),[['the darkness is left out',qd(Q(p.k),p.a)],['the darkness is added, not taken off',qd(qa(Q(p.k),x),p.a)],['the strength multiplies, not divides',qm(qa(Q(p.k),qn(x)),p.a)]]),
  ln:(x,p,r)=>'z = ('+p.k+' − '+qs(x)+') ÷ '+qs(p.a)+' = '+r});
/* copy: the drum's charge per area goes as voltage over thickness */
nl('36·chem2.drum',{cite:'the copy technique',mk:()=>pick([{t:2,v:1},{t:1,v:2},{t:2,v:3},{t:3,v:2},{t:Q(1,2),v:1}]),
  say:(p,x,nm)=>'a copier drum’s coating holds '+nm+' millicoulombs a square metre; a coating '+(qe(Q(p.t),Q(1,2))?'half as thick':p.t===1?'just as thick':p.t+' times as thick')+', of the same stuff, is charged to '+(p.v===1?'the same voltage':p.v+' times the voltage')+': give its charge in millicoulombs a square metre',
  f:(x,p)=>x.p>0?G_r36chem2(qd(qm(x,Q(p.v)),Q(p.t))):null,
  w:(x,p)=>W_r36chem2(qd(qm(x,Q(p.v)),Q(p.t)),[['a thicker coating is taken to hold more',qm(x,qm(Q(p.v),Q(p.t)))],['the thickness is left out',qm(x,Q(p.v))],['the voltage is squared, as in the stored energy',qd(qm(x,Q(p.v*p.v)),Q(p.t))],['the voltage is left out',qd(x,Q(p.t))]]),
  ln:(x,p,r)=>'Q/A = κε₀V/t: '+qs(x)+' × '+p.v+' ÷ '+qs(Q(p.t))+' = '+r});
/* shading: brightness over flat ground times cos of the sun's angle gives the cosine of the angle to the light */
nl('36·chem2.cos',{cite:'the shading technique',mk:()=>({s:60,c:Q(1,2)}),
  say:(p,x,nm)=>'a dull slope of even colour reads '+nm+' times as bright as flat ground, with the sun 60° from overhead, shining along the slope; give the cosine of the angle between the slope’s facing and the sun',
  f:(x,p)=>x.p>0&&x.p<=2*x.q?G_r36chem2(qm(x,p.c)):null,
  w:(x,p)=>W_r36chem2(qm(x,p.c),[['the reading is taken as the cosine itself',x],['the reading is divided by the sun’s cosine',qd(x,p.c)],['the cosine is taken off 1',qa(Q(1),qn(qm(x,p.c)))]]),
  ln:(x,p,r)=>'cos = '+qs(x)+' × cos '+p.s+'° = '+r});
/* sun-print: micromoles of platinum laid, or of oxalate spent, to micromoles of electrons moved by the light, two each */
nl('36·chem2.sun',{cite:'the sun-print technique',mk:()=>pick([{pt:1},{pt:0}]),
  say:(p,x,nm)=>p.pt?'a sun print lays down '+nm+' micromoles of platinum, each Pt²⁺ taking two electrons from two iron(II), each of which got one from the light; give the micromoles of electrons the light moved'
    :'in a sun print '+nm+' micromoles of oxalate leave as carbon dioxide, each carbon going from +3 to +4 and handing one electron to an iron; give the micromoles of electrons the light moved',
  f:(x,p)=>x.p>0?G_r36chem2(qm(x,Q(2))):null,
  w:(x,p)=>W_r36chem2(qm(x,Q(2)),p.pt?[['one iron, so one electron, is taken for each platinum',x],['the oxalate’s two and the platinum’s two are both counted',qm(x,Q(4))],['the two irons are taken to share one electron',qd(x,Q(2))]]
    :[['one electron is taken for each oxalate',x],['each carbon’s step is counted twice',qm(x,Q(4))],['the two carbon dioxides are taken to share one electron',qd(x,Q(2))]]),
  ln:(x,p,r)=>(p.pt?'two electrons a platinum: ':'two carbons, one electron each: ')+qs(x)+' × 2 = '+r});
sd('36·chem2.slopes','36·chem2','slopes, darknesses, readings and micromoles',()=>pick([5,10,Q(3,5),Q(1,2),Q(3,10),Q(3,2),Q(6,5),Q(7,5),Q(3,5),1,2,3,4]));
//@st
const DS_r36chem2=v=>String(+(v.p/v.q).toFixed(4));
const D_r36chem2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return Math.abs(f*10-Math.round(f*10))<1e-6; };
const E_r36chem2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; const f=v.p/v.q; return isFinite(f)&&f>=1&&f<1000&&Math.abs(f*10-Math.round(f*10))<1e-6; };
const OK_r36chem2=(r,ws,ev)=>{ const d=ev?E_r36chem2:D_r36chem2; return nice(r)&&d(r)&&ws.length===3&&ws.every(w=>nice(w)&&d(w)&&!qe(w,r))&&!qe(ws[0],ws[1])&&!qe(ws[0],ws[2])&&!qe(ws[1],ws[2]); };
/* copy: electrons to clear to the least light, photon energy over the share that frees a charge */
const W_r36chem2_copy=(p,x)=>[[qm(x,p.e),'the share of photons that free a charge is left out'],[qm(qm(x,p.e),p.s),'the share multiplies instead of divides'],[qd(x,p.s),'the photon’s energy is left out, one electronvolt taken for each']];
T('36·chem2.copy','36·chem2','electrons','electronvolts','the copy technique',
  (q,c)=>{ if(q.v.q!==1) return null; const o=pk([[Q(2),620],[Q(9,4),550],[Q(5,2),496]].flatMap(([e,l])=>[Q(1,2),Q(3,4),Q(4,5)].map(s=>({e,l,s}))).filter(p=>OK_r36chem2(qd(qm(q.v,p.e),p.s),W_r36chem2_copy(p,q.v).map(a=>a[0]),1))); return o||null; },
  p=>'that is how many electrons must leave a small white patch of a charged copier drum; it is lit at '+p.l+' nm, where a photon carries '+DS_r36chem2(p.e)+' electronvolts, and '+qs(p.s)+' of the photons free a charge: find the least light energy that clears it, in electronvolts',
  (p,x)=>qd(qm(x,p.e),p.s), W_r36chem2_copy);
/* shading: a height to the height one step further along the light, adding rise per metre times the step */
const W_r36chem2_h=(p,x)=>[[qa(x,p.r),'the rise per metre is added, not times the step'],[qm(p.r,Q(p.L)),'the height already reached is dropped from the running sum'],[qa(x,qn(qm(p.r,Q(p.L)))),'the tilt is read as away from the light']];
T('36·chem2.height','36·chem2','metres','metres','the shading technique',
  (q,c)=>{ const o=pk([Q(1,10),Q(1,8),Q(1,4),Q(1,5),Q(1,2)].flatMap(r=>[1,2,4,5].map(L=>({r,L}))).filter(p=>q.v.p>0&&qf(q.v)<=50&&OK_r36chem2(qa(q.v,qm(p.r,Q(p.L))),W_r36chem2_h(p,q.v).map(a=>a[0])))); return o||null; },
  p=>'that is the height of a point on an evenly coloured dull hillside, mapped from a picture by its brightness; the next point is '+p.L+' m further along the light, and the ground between tips toward the sun with a rise of '+DS_r36chem2(p.r)+' m a metre: find the height there in metres',
  (p,x)=>qa(x,qm(p.r,Q(p.L))), W_r36chem2_h, {par:1});
//@src
S('36·chem2.s_patch','36·chem2','electrons','a patch of a copier drum',()=>{ const n=pk([40,60,80,100,120,200,400]), w=pk(WHO); return {v:Q(n),story:w+' works out how much charge a tiny white patch of a copier drum holds at '+AT()+': '+n+' electrons.'}; });
S('36·chem2.s_hill','36·chem2','metres','a mapped hillside',()=>{ const n=pk([2,3,5,8,10,12]), w=pk(WHO); return {v:Q(n),story:w+' ties a height-from-brightness map of a hillside to a known point at '+AT()+': it is '+n+' m above the line’s start.'}; });
