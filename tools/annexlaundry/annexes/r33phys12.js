/* 33·phys12 How Do You Read the History of the Universe? (cosmology, rung 33). Techniques: face-brightness, own-motion and
   colour-stretch, light-and-matter, drop-out, clump-growth, straight-line, fallen-ball. Numbers only from the page: brightness per
   patch as (1 + z)⁻⁴ (one sixteenth at z = 1), tired light (1 + z)⁻¹; cz = H₀d + own motion, with d = 20 Mpc and cz = 1700 km/s
   leaving +300, so H₀ = 70 km/s a megaparsec; the cliff at 91.2(1 + z) nm (365 nm at z = 3, 456 at z = 4), the trough below 121.6 nm;
   matter as R⁻³, light as R⁻⁴, equal at 1 + z near 3400, the glow then 2.725 × 3400 K; the push that does not thin, 2.2 times
   matter now; Γ/H as T³ (halve T, eight times fewer); helium Y = 2(n/p)/(1 + n/p), 1/4 at one neutron in seven;
   δ as t^(2/3), so as R (the small excesses in thousandths are cases); straight-line density ρ̄/((1 − Dλ₁)(1 − Dλ₂)(1 − Dλ₃)). The stretches λ in the straight-line link are made-up cases.
   No link: fallen-ball (1.686 and 18π² are not exact). The glow’s 2.725 K today is the textbook value. */
//@nl
const W_r33phys12=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* face-brightness: how many times dimmer each patch of a galaxy at stretch z looks, (1 + z)⁴ */
nl('33·phys12.dim',{cite:'the face-brightness technique',mk:()=>({}),
  say:(p,x,nm)=>'a galaxy’s light arrives with stretch z = '+nm+' in a growing universe, its photons fewer and weaker by 1 + z each and its face larger by 1 + z each way; give how many times dimmer each patch of its face looks than the same galaxy near by',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=4?Q(Math.pow(n+1,4)):null; },
  w:x=>{ const n=wh(x); return n?W_r33phys12(Q(Math.pow(n+1,4)),[['light that merely tired is assumed',Q(n+1)],['only the fewer and weaker photons are counted, not the larger face',Q(Math.pow(n+1,2))],['the face is taken larger one way only',Q(Math.pow(n+1,3))],['z is taken in place of 1 + z',Q(Math.pow(n,4))]]):[]; },
  ln:(x,p,r)=>'(1 + '+qs(x)+')⁴ = '+r});
/* light-and-matter: a density thinning more slowly overtakes matter where (1 + z)^k equals their ratio now */
nl('33·phys12.cross',{cite:'the light-and-matter technique',mk:()=>pick([{k:3,o:'matter’s',t:'matter thins as R⁻³'},{k:4,o:'light’s',t:'light thins as R⁻⁴'}]),
  say:(p,x,nm)=>'the push that does not thin at all and '+p.o.replace('’s','')+' had equal densities at 1 + z = '+nm+', and '+p.t+': give the push’s density over '+p.o+' today',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&Math.pow(n,p.k)<=999?Q(Math.pow(n,p.k)):null; },
  w:(x,p)=>{ const n=wh(x); if(!n) return []; return W_r33phys12(Q(Math.pow(n,p.k)),[['1 + z itself is taken as the ratio',x],[p.k===3?'light’s R⁻⁴ is used for matter':'matter’s R⁻³ is used for light',Q(Math.pow(n,7-p.k))],['z is used in place of 1 + z',Q(Math.pow(n-1,p.k))],['the power is taken as a square',Q(n*n)]]); },
  ln:(x,p,r)=>'ratio now = (1 + z)'+(p.k===3?'³':'⁴')+' = '+qs(x)+(p.k===3?'³':'⁴')+' = '+r});
/* drop-out: Γ/H goes as T³, so cooling by a factor n cuts the reactions per growth by n³ */
nl('33·phys12.drop',{cite:'the drop-out technique',mk:()=>({}),
  say:(p,x,nm)=>'the hot early universe cools by a factor of '+nm+'; a weak reaction’s rate per particle falls as T⁵ and the growth rate as T²: give by how many times the reactions in one growth time fall',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=9?Q(n*n*n):null; },
  w:x=>{ const n=wh(x); return n?W_r33phys12(Q(n*n*n),[['the growth rate is taken as steady, so T⁵ is used',Q(Math.pow(n,5))],['the powers are added, not taken apart',Q(Math.pow(n,7))],['only the partners’ thinning, T³, is counted against T²',Q(n)],['the target’s shrinking alone is counted',Q(n*n)]]):[]; },
  ln:(x,p,r)=>'Γ/H ∝ T³: '+qs(x)+'³ = '+r});
/* drop-out: helium’s share by mass from one neutron for every n protons */
nl('33·phys12.helium',{cite:'the drop-out technique',mk:()=>({}),
  say:(p,x,nm)=>'when nuclei hold together there is one neutron for every '+nm+' protons, and nearly every neutron ends in helium, two neutrons with two protons; give helium’s share of the mass',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=11?Q(2,n+1):null; },
  w:x=>{ const n=wh(x); return n?W_r33phys12(Q(2,n+1),[['only the neutrons are counted, not the protons bound with them',Q(1,n+1)],['n/p is used in place of the neutrons’ share of all',Q(2,n)],['the neutrons over the protons is given',Q(1,n)],['the helium is taken as one in four whatever the count',Q(1,4)]]):[]; },
  ln:(x,p,r)=>'Y = 2(1/'+qs(x)+') ÷ (1 + 1/'+qs(x)+') = 2 ÷ ('+qs(x)+' + 1) = '+r});
/* clump-growth: δ ∝ t^(2/3) in the matter age */
nl('33·phys12.clump',{cite:'the clump-growth technique',mk:()=>({k:pick([2,3,4,5,10])}),
  say:(p,x,nm)=>'in the matter age a small excess δ was '+nm+' thousandths at a stretch z = '+(p.k-1)+', and it grows as the ruler, δ ∝ t^(2/3) ∝ R: give δ today, in thousandths, while it is still small',
  f:(x,p)=>x.p>0?qm(x,Q(p.k)):null,
  w:(x,p)=>W_r33phys12(qm(x,Q(p.k)),[['z is used in place of 1 + z',qm(x,Q(p.k-1))],['the excess is taken not to grow',x],['the excess is taken to grow as R²',qm(x,Q(p.k*p.k))],['the excess is taken to fade as the universe grows',qd(x,Q(p.k))]]),
  ln:(x,p,r)=>'δ ∝ R: '+qs(x)+' × '+p.k+' = '+r});
/* straight-line: the density over the average, ρ̄/((1 − Dλ₁)(1 − Dλ₂)(1 − Dλ₃)) */
nl('33·phys12.sheet',{cite:'the straight-line technique',mk:()=>pick([{l:[Q(1,2),Q(1,4),Q(0)]},{l:[Q(1,3),Q(1,6),Q(0)]},{l:[Q(1,4),Q(1,8),Q(1,8)]},{l:[Q(1,2),Q(1,3),Q(1,6)]},{l:[Q(1,6),Q(1,12),Q(0)]}]),
  say:(p,x,nm)=>'particles move on straight lines from an even grid, and the growth so far is D = '+nm+'; the symmetric grid of slopes of their moves stretches by −λ along its square axes, with λ = '+p.l.map(qs).join(', ')+': give the density over the average',
  f:(x,p)=>{ if(!(x.p>0)) return null; let d=Q(1); for(const l of p.l){ const t=qa(Q(1),qn(qm(x,l))); if(!(t.p>0)) return null; d=qm(d,t); } return qi(d); },
  w:(x,p)=>{ let d=Q(1), s=Q(0); const t=p.l.map(l=>qa(Q(1),qn(qm(x,l)))); for(const z of t){ d=qm(d,z); s=qa(s,z); } return W_r33phys12(qi(d),[['the volume scale is given, not its inverse',d],['only the largest λ is used',qi(t[0])],['the three factors are added, not multiplied',s.p>0?qi(s):null],['D is left out, as if the growth were 1',qi(p.l.reduce((a,l)=>qm(a,qa(Q(1),qn(l))),Q(1)))]]); },
  ln:(x,p,r)=>'1 ÷ ('+p.l.map(l=>'(1 − '+qs(x)+'·'+qs(l)+')').join(' · ')+') = '+r});
sd('33·phys12.seed','33·phys12','stretches, factors and counts',()=>pick([pick([1,2,3,4]),pick([2,3,5,6,7,8,9]),pick([2,3,4,5,Q(1,2)]),pick([1,2,Q(1,2),Q(3,2)])]));
//@st
const OK_r33phys12=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const T=BigInt(10);
  for(const E of [-12,-9,-6,-3,0,3,6,9,12]){ const k=1-E; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; };
const V_r33phys12=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r33phys12(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
SING['megaparsecs']='megaparsec';
/* own-motion: megaparsecs of distance to the speed away the growth alone gives, H₀d with H₀ = 70 km/s a megaparsec */
const HW_r33phys12=x=>V_r33phys12(qm(x,Q(70)),[[qd(x,Q(70)),'the distance is divided by H₀'],[qm(x,Q(7)),'H₀ is read as 7'],[qa(qm(x,Q(70)),Q(300)),'an own motion of 300 km/s is added to every galaxy'],[qm(x,Q(140)),'the distance is counted there and back']]);
T('33·phys12.own','33·phys12','megaparsecs','kilometres a second','the own-motion and colour-stretch technique',
  q=>OK_r33phys12(qm(q.v,Q(70)))&&HW_r33phys12(q.v).length===3?{}:null,
  ()=>'that is a galaxy’s distance from beacons; the growth carries it away at H₀d, with H₀ = 70 km/s for each megaparsec, the best line through zero, and its own motion comes on top: find the speed away the growth alone gives, in kilometres a second',
  (p,x)=>qm(x,Q(70)),
  (p,x)=>HW_r33phys12(x));
/* colour-stretch: nanometres of a line as sent to nanometres as received, times 1 + z */
const ZC_r33phys12=[2,3,4,5,7];
const ZW_r33phys12=(x,k)=>V_r33phys12(qm(x,Q(k)),[[qm(x,Q(k-1)),'z is used in place of 1 + z'],[qd(x,Q(k)),'the wavelength is divided by 1 + z, as if light were squeezed'],[qa(x,Q(k)),'1 + z is added, not multiplied'],[qm(x,Q(k*k)),'the stretch is taken twice']]);
T('33·phys12.cliff','33·phys12','nanometres','nanometres','the own-motion and colour-stretch technique',
  q=>{ const k=pk(ZC_r33phys12.filter(k=>OK_r33phys12(qm(q.v,Q(k)))&&qm(q.v,Q(k)).p<=2000*qm(q.v,Q(k)).q&&ZW_r33phys12(q.v,k).length===3)); return k?{k}:null; },
  p=>'that is a wavelength in a galaxy’s light as it was sent, such as hydrogen’s cliff at 91.2 nm; the galaxy’s stretch is z = '+(p.k-1)+', and light arrives stretched by 1 + z: find where it is seen, in nanometres',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>ZW_r33phys12(x,p.k));
/* light-and-matter: kelvin of the glow now to kelvin when the ruler was 1/k of today’s */
const KC_r33phys12=[[2,'when the ruler was half today’s'],[3,'at a stretch z = 2'],[11,'at a stretch z = 10'],[1100,'when the glow went free, at 1 + z = 1,100'],[3400,'when light and matter were equal, at 1 + z = 3,400']];
const KW_r33phys12=(x,k)=>V_r33phys12(qm(x,Q(k)),[[qd(x,Q(k)),'the glow is taken to have been cooler then'],[qm(x,Q(k-1)),'z is used in place of 1 + z'],[qm(x,Q(k*k)),'the warmth is taken to thin as the energy density, R⁻² too many'],[qm(x,Q(k*k*k*k)),'light’s energy density R⁻⁴ is used for its warmth']]);
T('33·phys12.glow','33·phys12','kelvin','kelvin','the light-and-matter technique',
  q=>{ const c=pk(KC_r33phys12.filter(([k])=>OK_r33phys12(qm(q.v,Q(k)))&&KW_r33phys12(q.v,k).length===3)); return c?{k:c[0],w:c[1]}:null; },
  p=>'that is the warmth of the faint glow today; each photon stretches as R, so the glow’s warmth goes as 1/R: find its warmth '+p.w+', in kelvin',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>KW_r33phys12(x,p.k));
//@src
S('33·phys12.s_gal','33·phys12','megaparsecs','a galaxy’s distance',()=>{ const n=pk([10,20,30,40,50,100,200]), w=pk(WHO); return {v:Q(n),story:w+' finds a galaxy’s distance from a beacon star at '+AT()+': '+n+' megaparsecs.'}; });
S('33·phys12.s_line','33·phys12','nanometres','a line in a galaxy’s light',()=>{ const n=pk([[91.2,'hydrogen’s cliff'],[121.6,'hydrogen’s strongest line']]), w=pk(WHO); return {v:Q(Math.round(n[0]*10),10),story:w+' looks up, at '+AT()+', where '+n[1]+' lies in light as it is sent: '+n[0]+' nanometres.'}; });
