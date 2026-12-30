/* 44·chem3 How Does a Computer Solve for a Molecule's Electrons? (computational chemistry). Techniques: function-list,
   measured-entries, removal, share-out, dodging, density, exact-model, energy-check. Numbers only from the page: a lamp of 21.2 eV a
   photon, nitrogen's bands at 15.6, 16.7 and 18.8 eV; the cheap entry 1.75 × S × the average of the two diagonal entries
   (H −13.6 eV, C 2p −11.4 eV, S = 0.5); the cost of the pushes about the fourth power of the list's length, the second-order way the
   fifth, products of lifts the sixth or seventh; the mix (1, 2.41) shared by c₁² + c₂² + 2c₁c₂S; a spring of rate ½ in three directions
   lowest at 3 × ½ × ½ = ¾; the stacked rings' −16 kJ/mol plain, each ring lowered by 3 by borrowing, so −10.
   No link: the density technique's swap term goes as ρ^(4/3), no exact step on a number in hand; the dodging energy is a measured
   difference with nothing to scale. The hydrogen electrode's 4.44 eV is left out: its volts come out in hundredths, which the walk
   cannot show. */
//@nl
const W_r44chem3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0&&v<=999?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* energy-check: each part lowered by b when computed with the pair's functions; the true binding is the plain one less 2b */
nl('44·chem3.borrow',{cite:'the energy-check technique',mk:()=>({b:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'a pair of molecules computed with a short function list comes out bound by '+nm+' kilojoules a mole by plain subtraction, and each part alone is lowered by '+p.b+' kilojoules a mole when the other’s functions are present; give the binding with every part in the pair’s list, in kilojoules a mole',
  f:(x,p)=>{ if(!(x.p>0)||x.q>2) return null; const r=qa(x,Q(-2*p.b)); return r.p>0?r:null; },
  w:(x,p)=>W_r44chem3(qa(x,Q(-2*p.b)),[['the borrowing is taken off for one part only',qa(x,Q(-p.b))],['the borrowing is added to the binding',qa(x,Q(2*p.b))],['the plain subtraction is trusted as it is',x]]),
  ln:(x,p,r)=>qs(x)+' − 2 · '+p.b+' = '+r});
/* share-out: a pair in the mix (1, c) with overlap S puts 2(c² + cS)/(1 + c² + 2cS) electrons on the second atom, half the cross term each */
nl('44·chem3.share',{cite:'the share-out technique',mk:()=>({S:pick([Q(0),Q(1,4),Q(1,2),Q(1,3)])}),
  say:(p,x,nm)=>'a bonding pair is the mix 1 of the first atom’s function and '+nm+' of the second’s, the two functions overlapping by '+qs(p.S)+'; sharing the cross term half and half, give the electrons on the second atom',
  f:(x,p)=>{ if(!(x.p>0)||x.q>2||qe(x,Q(1))) return null; const c=x, top=qm(Q(2),qa(qm(c,c),qm(c,p.S))), bot=qa(qa(Q(1),qm(c,c)),qm(Q(2),qm(c,p.S))), r=qd(top,bot); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>{ const c=x, cc=qm(c,c), bot=qa(qa(Q(1),cc),qm(Q(2),qm(c,p.S))), r=qd(qm(Q(2),qa(cc,qm(c,p.S))),bot); return W_r44chem3(r,[['the cross term is left out',qd(qm(Q(2),cc),qa(Q(1),cc))],['one electron is shared, not the pair',qd(r,Q(2))],['the whole cross term goes to the second atom',qd(qm(Q(2),qa(cc,qm(Q(2),qm(c,p.S)))),bot)],['the mix is shared by its numbers, not their squares',qd(qm(Q(2),c),qa(Q(1),c))]]); },
  ln:(x,p,r)=>'2('+qs(x)+'² + '+qs(x)+' · '+qs(p.S)+') ÷ (1 + '+qs(x)+'² + 2 · '+qs(x)+' · '+qs(p.S)+') = '+r});
/* exact-model: a spring of rate ω in three directions is lowest at 3 × ½ × ω */
nl('44·chem3.ground',{cite:'the exact-model technique',mk:()=>({}),
  say:(p,x,nm)=>'the middle-point part of two electrons on springs is a spring of rate '+nm+' in three directions, in the page’s units; give its lowest energy, half the rate in each direction',
  f:x=>x.p>0&&x.q<=8?qm(x,Q(3,2)):null,
  w:x=>W_r44chem3(qm(x,Q(3,2)),[['one direction is counted, not three',qm(x,Q(1,2))],['the half is left off',qm(x,Q(3))],['the rate itself is taken as the lowest energy',x]]),
  ln:(x,p,r)=>'3 × ½ × '+qs(x)+' = '+r});
/* function-list: a list k times as long costs about k to the power p as much, p = 4 for the pushes, 5 for the second-order way */
nl('44·chem3.cost',{cite:'the function-list technique',mk:()=>({e:pick([4,4,5,6])}),
  say:(p,x,nm)=>'a function list is made '+nm+' times as long, and the method’s cost goes about as the '+(p.e===4?'fourth':p.e===5?'fifth':'sixth')+' power of the list’s length; give how many times as much it costs',
  f:(x,p)=>{ const k=wh(x); if(!k||k<2) return null; const r=Math.pow(k,p.e); return r<=999?Q(r):null; },
  w:(x,p)=>{ const k=wh(x); return W_r44chem3(Q(Math.pow(k,p.e)),[['the power is taken as a factor',k*p.e],['the power one less is used',Math.pow(k,p.e-1)],['the cost is taken to grow as the list',k],['the length is squared once',k*k]]); },
  ln:(x,p,r)=>qs(x)+'^'+p.e+' = '+r});
sd('44·chem3.counts','44·chem3','mixes, rates and list lengths',()=>pick([pick([2,3]),pick([2,3,Q(1,2),Q(3,2)]),pick([Q(1,2),Q(1,4),Q(1),Q(3,2)]),pick([16,20,12,24,30])]));
//@st
/* electronvolts show raw in cards: keep a value and its slips from 1 to 999 in tenths */
const R1_r44chem3=v=>{ if(!v||!(v.p>0)) return false; const f=v.p/v.q; return isFinite(f)&&f>=1&&f<=999.9&&Math.abs(Math.round(f*10)-f*10)<1e-6; };
const V_r44chem3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!R1_r44chem3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r44chem3=(a,b)=>qa(a,qn(b));
const WS_r44chem3=x=>V_r44chem3(sub_r44chem3(Q(212,10),x),[[qa(Q(212,10),x),'the removal cost is added to the photon’s energy'],[x,'the removal cost is read as the energy of motion'],[Q(212,10),'the removal cost is forgotten']]);
/* removal: electronvolts to remove an electron to the electronvolts of motion it leaves with, from a 21.2 eV photon */
T('44·chem3.speed','44·chem3','electronvolts','electronvolts','the removal technique',
  (q,c)=>{ const r=sub_r44chem3(Q(212,10),q.v); return R1_r44chem3(q.v)&&R1_r44chem3(r)&&WS_r44chem3(q.v).length===3?{}:null; },
  ()=>'that is what it costs to take an electron out of one orbital of a gas molecule; light of 21.2 electronvolts a photon knocks it out, and it leaves with the photon’s energy less that cost: find its energy of motion in electronvolts',
  (p,x)=>sub_r44chem3(Q(212,10),x),
  (p,x)=>WS_r44chem3(x));
/* measured-entries: the size of the average of two diagonal entries to the size of the entry between them, 1.75 × S × the average */
const WE_r44chem3=(x,S)=>V_r44chem3(qm(x,qm(Q(7,4),S)),[[qm(x,Q(7,4)),'the overlap is left out'],[qm(x,S),'the fitted 1.75 is left out'],[qm(x,qm(Q(7,8),S)),'the average is halved again']]);
T('44·chem3.entry','44·chem3','electronvolts','electronvolts','the measured-entries technique',
  q=>{ const S=pk([Q(1,2),Q(2,5),Q(1,5),Q(1,4),Q(2,7)].filter(S=>{ const v=qm(q.v,qm(Q(7,4),S)); return R1_r44chem3(q.v)&&R1_r44chem3(v)&&WE_r44chem3(q.v,S).length===3; })); return S?{S}:null; },
  p=>'that is the size of the average of two diagonal entries, each minus an orbital’s measured removal energy on its atom alone; their functions overlap by '+qs(p.S)+', and the cheap grid sets the entry between them at 1.75 times the overlap times that average: find the size of that entry in electronvolts',
  (p,x)=>qm(x,qm(Q(7,4),p.S)),
  (p,x)=>WE_r44chem3(x,p.S));
//@src
S('44·chem3.s_band','44·chem3','electronvolts','a band of knocked-out electrons',()=>{ const n=pk([156,167,188]), w=pk(WHO); return {v:Q(n,10),story:w+' reads a spectrum of electrons knocked out of nitrogen at '+AT()+': a band sits at a removal energy of '+(n/10)+' electronvolts.'}; });
S('44·chem3.s_avg','44·chem3','electronvolts','the average of two measured entries',()=>{ const n=pk([10,12,16,20,25]), w=pk(WHO); return {v:Q(n),story:w+' sets up a cheap grid for a dye at '+AT()+': the average size of two diagonal entries is '+n+' electronvolts.'}; });
