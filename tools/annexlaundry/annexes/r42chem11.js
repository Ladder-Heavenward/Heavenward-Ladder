/* 42·chem11 What Does a Metal Catalyst Do That Heat Cannot? (organic chemistry, rung 42). Techniques: cycle, copper, end-join,
   three-carbon, ring, holding, unheld, choice, fat-hardening. Numbers from the page: Pd⁰L₂ 10 + 2 · 2 = 14, Pd²⁺(Ar)(Br)L₂
   8 + 4 · 2 = 16; AA : AB : BB = 1 : 2 : 1; eight orientations, 1,2,4 : 1,3,5 = 6 : 2; the held ring Ru, O, C, C, C of five;
   C≡C to C=C takes one H₂, on to C-C a second; iodine numbers 130 and 70 for soybean oil before and after, a fall of 60 grams of
   I₂ a 100 grams; I₂ 253.8 and H₂ 2.016 grams a mole, one H₂ for each I₂. Sample masses, batch sizes and counts are cases.
   Stations: fat-hardening (moles of C=C to grams of hydrogen, moles of C=C to grams of iodine, grams of fat to grams of iodine by
   its iodine number). No new units.
   No link: the copper, three-carbon and unheld techniques choose a metal, a face or a hydrogen, not an amount; the choice
   technique's H₂ count is the stop link below. */
//@nl
const W_r42chem11=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const G_r42chem11=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* cycle: a metal's count is its d count plus two for each giver lending a pair */
nl('42·chem11.count',{cite:'the cycle technique',mk:()=>({L:pick([2,3,4,6])}),
  say:(p,x,nm)=>'a metal with a d count of '+nm+' holds '+p.L+' partners, each lending a pair; give its count toward eighteen',
  f:(x,p)=>{ const d=wh(x); return d&&d<=10?Q(d+2*p.L):null; },
  w:(x,p)=>{ const d=wh(x); return d?W_r42chem11(Q(d+2*p.L),[['each partner is taken to lend one electron',d+p.L],['the metal’s own electrons are left out',2*p.L],['each partner is taken to lend two pairs',d+4*p.L]]):[]; },
  ln:(x,p,r)=>qs(x)+' + '+p.L+' · 2 = '+r});
/* end-join: two alkynes joined end to end in air give AA : AB : BB = 1 : 2 : 1, so AB is half */
nl('42·chem11.ab',{cite:'the end-join technique',mk:()=>({}),
  say:(p,x,nm)=>'two alkynes A and B, mixed in equal amounts, are joined by their C-H ends with copper and air and give '+nm+' moles of diynes; give the moles of the wanted AB',
  f:x=>x&&x.p>0&&x.q>0?G_r42chem11(qd(x,Q(2))):null,
  w:x=>W_r42chem11(qd(x,Q(2)),[['the three products are taken as equal',qd(x,Q(3))],['AB and BA are taken as two molecules, AB a quarter',qd(x,Q(4))],['every join is taken to give AB',x]]),
  ln:(x,p,r)=>'AA : AB : BB = 1 : 2 : 1, so AB = '+qs(x)+' · 2/4 = '+r});
/* ring: three alkynes with two different ends close the 1,2,4 ring from 6 of the 8 orientations */
nl('42·chem11.pattern',{cite:'the ring technique',mk:()=>({}),
  say:(p,x,nm)=>'a metal closes three alkynes with a group at one end and H at the other into '+nm+' moles of benzene rings, every orientation equally likely; give the moles with the groups on corners one, two and four',
  f:x=>x&&x.p>0&&x.q>0?G_r42chem11(qm(x,Q(3,4))):null,
  w:x=>W_r42chem11(qm(x,Q(3,4)),[['the two patterns are taken as equally likely',qd(x,Q(2))],['the two shares are swapped',qd(x,Q(4))],['the every-other-corner pattern is taken as one orientation of the eight',qm(x,Q(7,8))]]),
  ln:(x,p,r)=>'6 of the 8 orientations: '+qs(x)+' · 6/8 = '+r});
/* holding: the held ring is the metal, the holding atom, the atoms between and the carbon that loses its H */
nl('42·chem11.held',{cite:'the holding technique',mk:()=>({}),
  say:(p,x,nm)=>'a holding atom grips a metal, and '+nm+' atoms lie between the holding atom and the carbon that loses its H; give how many atoms the held ring has',
  f:x=>{ const n=wh(x); return n&&n<=6?Q(n+3):null; },
  w:x=>{ const n=wh(x); return n?W_r42chem11(Q(n+3),[['the metal is left out',n+2],['only the atoms between and the carbon are counted',n+1],['the hydrogen is counted in the ring',n+4]]):[]; },
  ln:(x,p,r)=>'metal, holder, '+qs(x)+' between and the carbon: '+qs(x)+' + 3 = '+r});
/* choice: on plain palladium each C≡C runs on to a single bond and takes two H₂ */
nl('42·chem11.stop',{cite:'the choice technique',mk:()=>({}),
  say:(p,x,nm)=>'a chain carries '+nm+' C≡C, and hydrogen over plain palladium runs on past each C=C to the single bond; give the hydrogen molecules each chain takes',
  f:x=>{ const n=wh(x); return n&&n<=40?Q(2*n):null; },
  w:x=>{ const n=wh(x); return n?W_r42chem11(Q(2*n),[['the hydrogenation is taken to stop at the C=C, as on the dulled metal',n],['the hydrogen atoms are counted, not the molecules',4*n],['three H₂ are taken for each triple bond',3*n]]):[]; },
  ln:(x,p,r)=>'two H₂ for each C≡C: '+qs(x)+' · 2 = '+r});
sd('42·chem11.counts','42·chem11','d counts, moles and triple bonds',()=>pick([pick([6,8,10]),pick([Q(1,2),Q(1),Q(2),Q(4),Q(3,2)]),pick([1,2,3])]));
//@st
const OK_r42chem11=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!nice(v)||v.p/v.q>99999) return false; const T=BigInt(10);
  for(let E=-12;E<=12;E+=3){ const k=1-E; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; };
const V_r42chem11=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r42chem11(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const H2_r42chem11=Q(252,125), H_r42chem11=Q(126,125), I2_r42chem11=Q(1269,5);
const WH_r42chem11=x=>[[qm(x,H_r42chem11),'one hydrogen atom, 1.008 grams a mole, is taken for each C=C'],[qm(x,Q(504,125)),'two hydrogen molecules are taken for each C=C'],[qm(x,I2_r42chem11),'the mass of iodine, 253.8 grams a mole, is used'],[qm(x,Q(24)),'the mass of the C=C’s two carbons, 24 grams a mole, is used'],[x,'the amount in moles is written down as the grams']];
/* fat-hardening: moles of C=C lost to the grams of hydrogen taken, one H₂ of 2.016 grams a mole each */
T('42·chem11.h2','42·chem11','moles','grams','the fat-hardening technique',
  (q,c)=>{ const v=qm(q.v,H2_r42chem11); return OK_r42chem11(v)&&V_r42chem11(v,WH_r42chem11(q.v)).length===3?{}:null; },
  ()=>'that is the amount of C=C a fat loses as it is hardened over nickel, and each C=C takes one hydrogen molecule, H₂ at 2.016 grams a mole: find the grams of hydrogen taken',
  (p,x)=>qm(x,H2_r42chem11),
  (p,x)=>V_r42chem11(qm(x,H2_r42chem11),WH_r42chem11(x)));
const WI_r42chem11=x=>[[qm(x,Q(1269,10)),'one iodine atom, 126.9 grams a mole, is taken for each C=C'],[qm(x,Q(2538,5)),'two I₂ are taken for each C=C'],[qm(x,H2_r42chem11),'the mass of hydrogen, 2.016 grams a mole, is used'],[qm(x,Q(24)),'the mass of the C=C’s two carbons, 24 grams a mole, is used'],[x,'the amount in moles is written down as the grams']];
/* fat-hardening: moles of C=C in an oil to the grams of iodine the iodine test adds, one I₂ of 253.8 grams a mole each */
T('42·chem11.i2','42·chem11','moles','grams','the fat-hardening technique',
  (q,c)=>{ const v=qm(q.v,I2_r42chem11); return OK_r42chem11(v)&&V_r42chem11(v,WI_r42chem11(q.v)).length===3?{}:null; },
  ()=>'that is the amount of C=C in a sample of oil, and the iodine test adds one I₂, at 253.8 grams a mole, to each C=C: find the grams of iodine the sample takes up',
  (p,x)=>qm(x,I2_r42chem11),
  (p,x)=>V_r42chem11(qm(x,I2_r42chem11),WI_r42chem11(x)));
/* fat-hardening: grams of fat to grams of iodine, by an iodine number (grams of I₂ a 100 grams); the oil rides as q.sub */
T('42·chem11.iodine','42·chem11','grams','grams','the fat-hardening technique',
  (q,c)=>{ const cs=[['soybean oil',130,'its iodine number is 130'],['part-hardened soybean spread',70,'its iodine number is 70'],['soybean oil hardened from iodine number 130 to 70',60,'the fall in iodine number is 60']].filter(a=>!q.sub||a[0]===q.sub);
    const ok=cs.filter(([s,N])=>{ const v=qm(q.v,Q(N,100)); return OK_r42chem11(v)&&V_r42chem11(v,[[qm(q.v,Q(100,N)),''],[qm(q.v,Q(N)),''],[qm(q.v,Q(N,10)),''],[qm(q.v,Q(N,1000)),'']]).length===3; });
    const m=pk(ok); return m?{sub:m[0],N:m[1],t:m[2],dealt:!q.sub}:null; },
  p=>'that is a mass of '+p.sub+', and '+p.t+', '+p.N+' grams of iodine taken up'+(p.N===60?' the less':'')+' for every 100 grams of fat: find the grams of iodine'+(p.N===60?' its lost C=C would have taken':' it takes up'),
  (p,x)=>qm(x,Q(p.N,100)),
  (p,x)=>V_r42chem11(qm(x,Q(p.N,100)),[[qm(x,Q(100,p.N)),'the mass is divided by the iodine number’s share, not multiplied'],[qm(x,Q(p.N)),'the iodine number is taken a gram, not a 100 grams'],[qm(x,Q(p.N,10)),'the iodine number is taken a 10 grams'],[qm(x,Q(p.N,1000)),'the iodine number is taken a kilogram']]));
//@src
S('42·chem11.s_oil','42·chem11','grams','a sample of oil',()=>{ const n=pk([50,100,150,200,250,500]), w=pk(WHO); return {v:Q(n),sub:'soybean oil',story:w+' weighs a sample of soybean oil for the iodine test at '+AT()+': '+n+' grams.'}; });
S('42·chem11.s_cc','42·chem11','moles','C=C in a batch',()=>{ const n=pk([Q(1,10),Q(1,4),Q(1,5),Q(1,2),Q(1),Q(2),Q(3)]), w=pk(WHO); return {v:n,story:w+' works out the C=C in a batch of oil at '+AT()+': '+qs(n)+' mole'+(qe(n,Q(1))||n.p<n.q?'':'s')+'.'}; });
