/* 13·space What Do Rockets Burn? (spacecraft, rung 13). Techniques: burn-ratio, rich-running, tank-sizing, deep-cold, touch-lit, grain,
   burning-push. Numbers only from the page: exact ratios 8 (hydrogen, 32 ÷ (2 × 2)), 4 (methane, 64 ÷ 16), 96 ÷ 28 (kerosene as CH₂ links),
   2.5 (monomethylhydrazine with nitrogen tetroxide, 460 ÷ 184); hydrogen run at 6: 500 moles of hydrogen a kilogram, exhaust 14 grams a
   mole against water's 18; 100 t of propellant at 6, six parts in seven oxygen; boiling heats 446 kJ a kilogram for hydrogen and 213 for
   oxygen; a grain of 1800 kg a cubic metre whose face moves 0.01 m a second; push as the square of the burning area for a power of one
   half, a tenth more area giving 1.21 times the push. Other masses, faces, burn times and face speeds are cases.
   No link: tank volumes (mass over 1141, 71, 422 or 810 kg a cubic metre) are seldom exact at one decimal, so tank-sizing stops at the
   split by mass; the touch-lit technique is a choice between pairs (its exact ratio of 2.5 rides in the burn-ratio link). */
//@nl
/* rich-running: hydrogen burned with x kg of oxygen a kg; every mole of hydrogen leaves as one mole of exhaust, so 2(1 + x) grams a mole */
nl('13·space.exhaust',{cite:'the rich-running technique',mk:()=>({}),
  say:(p,x,nm)=>'an engine burns each kilogram of hydrogen, 500 moles, with '+nm+' kilograms of oxygen, no more than the exact ratio of 8; every mole of hydrogen leaves as one mole of exhaust, burned to water or spare, so give the exhaust’s mass of a mole, in grams',
  f:x=>qpos(x)&&!qlt(Q(8),x)?qm(Q(2),qa(Q(1),x)):null,
  w:x=>[['all the hydrogen is taken to burn to water',Q(18)],['the hydrogen’s 2 grams a mole are forgotten, the kilograms shared over 1000 moles',qa(Q(1),x)],['the oxygen alone is counted',qm(Q(2),x)]],
  ln:(x,p,r)=>'(1 + '+qs(x)+') × 1000 g ÷ 500 moles = '+r});
sd('13·space.ratios','13·space','burn ratios',()=>pick([2,3,4,5,6,7,8,Q(5,2),Q(7,2),Q(11,2)]));
//@st
const SI_r13space=(v,e,lo,hi)=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(let E=lo;E<=hi;E+=3){ const k=e-E+1; let n=v.p, d=v.q; if(k>=0) n*=Math.pow(10,k); else d*=Math.pow(10,-k); if(n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const OK_r13space=(v,u)=>u?SI_r13space(v,...u):(!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=60000);
const V3_r13space=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r13space(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const DZ_r13space=v=>{ const f=v.p/v.q, s=String(+f.toFixed(4)); return Math.abs(+s-f)<1e-12?s:qs(v); }, F_r13space=v=>v.p/v.q, KG_r13space=[3,-6,3], KJ_r13space=[3,-9,9], KP_r13space=[3,-3,9];
/* burn-ratio: a mass of fuel to the oxidiser that burns it at the exact ratio, the mole ratio times the molar masses */
const B_r13space=[['liquid hydrogen','oxygen',Q(8),Q(1,2),'2 H₂ + O₂ → 2 H₂O, 32 grams of oxygen for each 2 × 2 of hydrogen'],
  ['liquid methane','oxygen',Q(4),Q(2),'CH₄ + 2 O₂ → CO₂ + 2 H₂O, 2 × 32 grams of oxygen for each 16 of methane'],
  ['kerosene, counted as CH₂ links','oxygen',Q(24,7),Q(3,2),'2 CH₂ + 3 O₂ → 2 CO₂ + 2 H₂O, 3 × 32 grams of oxygen for each 2 × 14 of kerosene'],
  ['monomethylhydrazine','nitrogen tetroxide',Q(5,2),Q(5,4),'4 CH₆N₂ + 5 N₂O₄ → 4 CO₂ + 12 H₂O + 9 N₂, 5 × 92 grams of nitrogen tetroxide for each 4 × 46 of fuel']];
T('13·space.burn','13·space','kilograms','kilograms','the burn-ratio technique',
  q=>{ const c=pk(B_r13space.filter(b=>OK_r13space(qm(q.v,b[2]),KG_r13space))); return c?{f:c[0],o:c[1],r:c[2],m:c[3],eq:c[4]}:null; },
  p=>'that is the mass of '+p.f+' an engine burns, and the balanced burning, '+p.eq+', gives the exact ratio: find the '+p.o+' that burns it at that ratio, in kilograms',
  (p,x)=>qm(x,p.r),
  (p,x)=>V3_r13space(qm(x,p.r),[[qd(x,p.r),'the fuel is divided by the ratio'],[qm(x,p.m),'the mole ratio is used without the molar masses'],[qm(x,qa(p.r,Q(1))),'the fuel is counted in too, giving the whole propellant']],KG_r13space));
/* tank-sizing: a stage's propellant to its oxidiser or its fuel, the shares r ÷ (r + 1) and 1 ÷ (r + 1) */
T('13·space.split','13·space','tonnes','tonnes','the tank-sizing technique',
  q=>{ const cs=[]; [[Q(6),'a hydrogen engine running rich at 6'],[Q(8),'hydrogen at its exact ratio of 8'],[Q(4),'methane at its exact ratio of 4'],[Q(5,2),'a touch-lit pair at its exact ratio of 2.5']].forEach(([r,t])=>['o','f'].forEach(k=>{ const s=k==='o'?qd(r,qa(r,Q(1))):qd(Q(1),qa(r,Q(1))); if(OK_r13space(qm(q.v,s))) cs.push({r,t,k,s}); })); return cs.length?pk(cs):null; },
  p=>'that is the propellant a stage carries, burned at a ratio of '+DZ_r13space(p.r)+' kilograms of oxidiser for each kilogram of fuel, '+p.t+'; the oxidiser’s share is the ratio over the ratio plus one: find the '+(p.k==='o'?'oxidiser':'fuel')+' it carries, in tonnes',
  (p,x)=>qm(x,p.s),
  (p,x)=>{ const o=qd(p.r,qa(p.r,Q(1))), f=qd(Q(1),qa(p.r,Q(1))); return V3_r13space(qm(x,p.s),p.k==='o'?[[qm(x,f),'the fuel’s share is taken'],[qm(x,qd(qa(p.r,qn(Q(1))),p.r)),'the share is taken as one less one over the ratio'],[qd(x,p.r),'the propellant is divided by the ratio']]
    :[[qm(x,o),'the oxidiser’s share is taken'],[qd(x,p.r),'the propellant is divided by the ratio, not the ratio plus one'],[qd(x,qa(p.r,Q(2))),'two is added to the ratio']]); });
/* deep-cold: the mass of a deep-cold propellant boiled off to the heat that leaked in, mass × boiling heat */
T('13·space.boil','13·space','kilograms','kilojoules','the deep-cold technique',
  q=>{ const c=pk([['liquid hydrogen',446,213],['liquid oxygen',213,446]].filter(c=>OK_r13space(qm(q.v,Q(c[1])),KJ_r13space))); return c?{s:c[0],h:c[1],o:c[2]}:null; },
  p=>'that is the mass of '+p.s+' boiled off in its tank, vented as gas; heat leaking in through the walls boils it, and each kilogram boiled takes '+p.h+' kilojoules: find the heat that leaked in, in kilojoules',
  (p,x)=>qm(x,Q(p.h)),
  (p,x)=>V3_r13space(qm(x,Q(p.h)),[[qd(x,Q(p.h)),'the mass is divided by the boiling heat'],[qm(x,Q(p.o)),'the other liquid’s boiling heat is used'],[qm(x,Q(p.h*2)),'the heat is counted twice, once to boil and once to vent']],KJ_r13space));
/* grain: the burning face of a solid grain to the gas made each second, density × area × speed of the face */
T('13·space.grain','13·space','square metres','kilograms a second','the grain technique',
  q=>{ const s=pk([[Q(1,100),'0.01'],[Q(1,200),'0.005'],[Q(1,50),'0.02']].filter(([s])=>OK_r13space(qm(q.v,qm(Q(1800),s)),KG_r13space))); return s?{s:s[0],t:s[1]}:null; },
  p=>'that is the burning face of a solid grain in a booster, which moves into the grain at a steady '+p.t+' metres a second, the slope of the depth burned against time; the grain weighs 1800 kilograms a cubic metre, and the gas made each second is the density times the area times that speed: find it, in kilograms a second',
  (p,x)=>qm(x,qm(Q(1800),p.s)),
  (p,x)=>V3_r13space(qm(x,qm(Q(1800),p.s)),[[qm(x,p.s),'the density is left out'],[qd(Q(1800),x),'the density is divided by the area'],[qm(x,qm(Q(900),p.s)),'the face is taken to burn from one side only, half its area']],KG_r13space));
/* grain: gas made each second to the grain burned over a burn of t seconds, its face kept nearly the same by a star channel */
T('13·space.burnt','13·space','kilograms a second','tonnes','the grain technique',
  q=>{ const t=pk([20,30,60,100,120].filter(t=>OK_r13space(qm(q.v,Q(t,1000))))); return t?{t}:null; },
  p=>'that is the gas a solid booster makes each second, its star-cut channel keeping the burning face nearly the same, so the face moves on at a steady speed through a burn of '+p.t+' seconds: find the grain burned, in tonnes',
  (p,x)=>qm(x,Q(p.t,1000)),
  (p,x)=>V3_r13space(qm(x,Q(p.t,1000)),[[qm(x,Q(p.t)),'the kilograms are taken as tonnes'],[qd(x,Q(p.t*1000)),'the rate is divided by the time'],[qm(x,Q(p.t,100)),'a tonne is taken as 100 kilograms']]));
/* burning-push: the push in a solid motor to the push when the burning area grows k times, as the square for a power of one half */
T('13·space.push','13·space','kilopascals','kilopascals','the burning-push technique',
  q=>{ const k=pk([Q(11,10),Q(6,5),Q(2),Q(9,10),Q(3,2)].filter(k=>OK_r13space(qm(q.v,qm(k,k)),KP_r13space))); return k?{k}:null; },
  p=>'that is the push of the hot gas in a solid motor, whose grain burns faster under push as the push to the power one half; the gas made, area times speed, meets the gas let out through the throat, so the push grows as the square of the burning area: find the push when the burning area is '+(qe(p.k,Q(11,10))?'a tenth larger':qe(p.k,Q(6,5))?'a fifth larger':qe(p.k,Q(9,10))?'a tenth smaller':qe(p.k,Q(3,2))?'half as large again':'doubled')+', in kilopascals',
  (p,x)=>qm(x,qm(p.k,p.k)),
  (p,x)=>V3_r13space(qm(x,qm(p.k,p.k)),[[qm(x,p.k),'the push is taken to grow in step with the area'],[qm(x,qm(p.k,qm(p.k,p.k))),'the area is cubed'],[qd(x,qm(p.k,p.k)),'the square is turned over']],KP_r13space));
//@src
S('13·space.s_fuel','13·space','kilograms','fuel for a test firing',()=>{ const n=pk([10,20,25,50,100]), w=pk(WHO); return {v:Q(n),story:w+' loads fuel for a short test firing at '+AT()+': '+n+' kilograms.'}; });
S('13·space.s_stage','13·space','tonnes','a stage’s propellant',()=>{ const n=pk([70,100,140,210]), w=pk(WHO); return {v:Q(n),story:w+' reads at '+AT()+' that an upper stage carries '+n+' tonnes of propellant.'}; });
S('13·space.s_face','13·space','square metres','a booster’s burning face',()=>{ const n=pk([10,20,25,30,40,50]), w=pk(WHO); return {v:Q(n),story:w+' works out at '+AT()+' that a booster’s channel has '+n+' square metres of burning face.'}; });
