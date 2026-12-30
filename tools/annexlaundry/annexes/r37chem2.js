/* 37·chem2 How Do You Pin Down a Structure From Its Spectra? (chemistry, rung 37). Techniques: solvent, side-line, lean, turn-table,
   lending, shared-boost, magic-angle, lone-electron, combined-clue, check-by-making.
   Numbers only from the page: a deuterium neighbour’s three ways, two giving five lines; side lines each p/2 of the whole, 1/R² the scans;
   lines at ±½(C ± J), C = √(Δ² + J²), Δ = √(outer gap × inner gap); a wait of 1/(2J) turning all into 2HxCz, 1/(4J) in the lending run;
   the boost falling as r⁻⁶; D falling as 1/r³, 23 kHz at 0.109 nm; about 28.0 GHz per tesla (0.35 T giving 9.8 GHz); n equal hydrogens
   giving n + 1 lines; rings and double bonds (2C + 2 − H)/2. Other couplings, fields, gaps and counts are cases.
   No link: lending’s gains (3.98 and 9.87, “about four and ten”) are rounded, not exact; check-by-making ranks candidates by an average
   miss in ppm with decimals the walk cannot keep; the magic angle itself, cos θ = 1/√3, is not a rational. */
//@nl
const W_r37chem2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* solvent: n deuterium neighbours, three ways each, give 2n + 1 lines */
nl('37·chem2.deut',{cite:'the solvent technique',mk:()=>({}),
  say:(p,x,nm)=>'a hydrogen left in a deuterated solvent has '+nm+' deuterium neighbours, each with three ways, −1, 0 and +1: give the lines its peak splits into',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=12?Q(2*n+1):null; },
  w:x=>{ const n=wh(x); return W_r37chem2(Q(2*n+1),[['each deuterium is counted as a hydrogen, with two ways',n+1],['the ways are multiplied, as if every pattern gave its own line',n<=6?Math.pow(3,n):null],['the line for a sum of 0 is left out',2*n],['three lines are counted for each neighbour',3*n]]); },
  ln:(x,p,r)=>'sums from −'+qs(x)+' to +'+qs(x)+': 2 × '+qs(x)+' + 1 = '+r});
/* side-line: a rare ringing nucleus at a share p gives side lines each p/2 */
nl('37·chem2.side',{cite:'the side-line technique',mk:()=>({}),
  say:(p,x,nm)=>'a rare ringing nucleus makes up '+nm+' percent of its element and splits the note of a nucleus bonded to it: give the size of each side line, as a percent of the whole',
  f:x=>x&&x.p>0&&qlt(x,Q(100))?qd(x,Q(2)):null,
  w:x=>W_r37chem2(qd(x,Q(2)),[['the share is not halved',x],['the centre line is given',qsub(Q(100),x)],['the share is quartered',qd(x,Q(4))],['the silent share is halved',qd(qsub(Q(100),x),Q(2))]]),
  ln:(x,p,r)=>qs(x)+' ÷ 2 = '+r});
/* side-line: a signal a share 1/k of hydrogen’s takes k² times the scans */
nl('37·chem2.scans',{cite:'the side-line technique',mk:()=>({}),
  say:(p,x,nm)=>'a nucleus’s signal is hydrogen’s divided by '+nm+', and noise falls only as one over the square root of the scans: give how many times the scans it needs for the same clarity',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=31?Q(n*n):null; },
  w:x=>{ const n=wh(x); return W_r37chem2(Q(n*n),[['the scans are taken to grow as the signal ratio',n],['the ratio is doubled, not squared',2*n],['the ratio is cubed',n<=9?n*n*n:null]]); },
  ln:(x,p,r)=>qs(x)+'² = '+r});
/* lean: the outer gap of a leaning pattern, C + J with C = √(Δ² + J²); the coupling a stated share k of the notes’ gap */
const LK_r37chem2=[[Q(3,4),Q(5,4)],[Q(4,3),Q(5,3)],[Q(5,12),Q(13,12)],[Q(12,5),Q(13,5)]];
nl('37·chem2.lean',{cite:'the lean technique',mk:()=>{ const [k,c]=pick(LK_r37chem2); return {k,c}; },
  say:(p,x,nm)=>'two coupled hydrogens have notes '+nm+' Hz apart and couple by '+qs(p.k)+' of that: give the gap between the two outer lines of their leaning pattern, in hertz',
  f:(x,p)=>x&&x.p>0?qm(x,qa(p.c,p.k)):null,
  w:(x,p)=>W_r37chem2(qm(x,qa(p.c,p.k)),[['the notes’ gap is taken for C',qm(x,qa(Q(1),p.k))],['the inner gap C − J is given',qm(x,qsub(p.c,p.k))],['C alone is given',qm(x,p.c)],['C is taken as the notes’ gap plus the coupling',qm(x,qa(Q(1),qm(p.k,Q(2))))]]),
  ln:(x,p,r)=>'J = '+qs(p.k)+' × '+qs(x)+', C = √(Δ² + J²) = '+qs(p.c)+' × '+qs(x)+'; C + J = '+r});
/* lean, read back: the notes’ gap Δ = √(outer gap × inner gap); the inner gap a stated share of the outer */
const DK_r37chem2=[[Q(1,4),Q(1,2)],[Q(1,9),Q(1,3)],[Q(4,9),Q(2,3)],[Q(1,16),Q(1,4)],[Q(9,16),Q(3,4)]];
nl('37·chem2.delta',{cite:'the lean technique',mk:()=>{ const [r,s]=pick(DK_r37chem2); return {r,s}; },
  say:(p,x,nm)=>'a leaning pattern of four lines has an outer gap of '+nm+' Hz and an inner gap '+qs(p.r)+' of that: give the gap between the two notes, in hertz',
  f:(x,p)=>x&&x.p>0?qm(x,p.s):null,
  w:(x,p)=>W_r37chem2(qm(x,p.s),[['the two gaps are averaged',qd(qm(x,qa(Q(1),p.r)),Q(2))],['the gaps’ difference is taken, which is twice the coupling',qm(x,qsub(Q(1),p.r))],['the product is not rooted',qm(qm(x,x),p.r)],['the coupling is given',qd(qm(x,qsub(Q(1),p.r)),Q(2))]]),
  ln:(x,p,r)=>'√('+qs(x)+' × '+qs(p.r)+' × '+qs(x)+') = '+r});
/* shared-boost: k times as far, a boost smaller by k⁶ */
nl('37·chem2.sixth',{cite:'the shared-boost technique',mk:()=>({}),
  say:(p,x,nm)=>'one hydrogen sits '+nm+' times as far from the held nucleus as another; give by what factor its shared boost is smaller',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=3?Q(Math.pow(n,6)):null; },
  w:x=>{ const n=wh(x); return W_r37chem2(Q(Math.pow(n,6)),[['the boost is taken to fall as the distance',n],['the boost is taken to fall as the cube',n*n*n],['the boost is taken to fall as the square',n*n],['the six is multiplied, not raised',6*n]]); },
  ln:(x,p,r)=>qs(x)+'⁶ = '+r});
/* shared-boost, read back: a boost smaller by a factor f puts the nucleus f^(1/6) times as far as the known one */
nl('37·chem2.far',{cite:'the shared-boost technique',mk:()=>pick([{f:64,k:2},{f:729,k:3}]),
  say:(p,x,nm)=>'a hydrogen '+nm+' tenths of a nanometre from the held nucleus gets a shared boost, and another gets a boost '+p.f+' times smaller: give how far the second sits, in tenths of a nanometre',
  f:(x,p)=>x&&x.p>0?qm(x,Q(p.k)):null,
  w:(x,p)=>W_r37chem2(qm(x,Q(p.k)),[['the distance is taken to grow as the boost falls',qm(x,Q(p.f))],['the square root of the factor is taken',qm(x,Q(p.k*p.k*p.k))],['the cube root of the factor is taken',qm(x,Q(p.k*p.k))],['a smaller boost is taken to mean a nearer nucleus',qd(x,Q(p.k))]]),
  ln:(x,p,r)=>qs(x)+' × the sixth root of '+p.f+' = '+qs(x)+' × '+p.k+' = '+r});
/* magic-angle: the horns’ gap D falls as 1/r³ */
nl('37·chem2.horns',{cite:'the magic-angle technique',mk:()=>({D:pick([24,48,72,96,64,216,27])}),
  say:(p,x,nm)=>'in a still powder the horns of one pair of nuclei sit '+p.D+' kHz apart; a like pair sits '+nm+' times as far apart: give its horns’ gap in kHz',
  f:(x,p)=>x&&x.p>0?qd(Q(p.D),qpow(x,3)):null,
  w:(x,p)=>W_r37chem2(qd(Q(p.D),qpow(x,3)),[['the gap is taken to fall as the distance',qd(Q(p.D),x)],['the gap is taken to fall as the square',qd(Q(p.D),qm(x,x))],['the gap is taken to grow as the cube',qm(Q(p.D),qpow(x,3))],['the sixth power of the boost is used',qd(Q(p.D),qpow(x,6))]]),
  ln:(x,p,r)=>p.D+' ÷ '+qs(x)+'³ = '+r});
/* lone-electron: n equal hydrogens split the electron’s note into n + 1 lines */
nl('37·chem2.lines',{cite:'the lone-electron technique',mk:()=>({}),
  say:(p,x,nm)=>'a lone electron sits near '+nm+' equal hydrogens: give the lines its note splits into',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=12?Q(n+1):null; },
  w:x=>{ const n=wh(x); return W_r37chem2(Q(n+1),[['one line is counted for each hydrogen',n],['each hydrogen is given three ways, as a nitrogen has',2*n+1],['every up and down pattern is counted as its own line',n<=9?Math.pow(2,n):null]]); },
  ln:(x,p,r)=>qs(x)+' + 1 = '+r});
/* combined-clue: rings and double bonds from the formula, (2C + 2 − H)/2 */
nl('37·chem2.rings',{cite:'the combined-clue technique',mk:()=>({c:pick([3,4,5,6,7,8])}),
  say:(p,x,nm)=>'an unknown has a formula of '+p.c+' carbons, '+nm+' hydrogens and some oxygen: give its count of rings and double bonds',
  f:(x,p)=>{ const h=wh(x); return h&&h>0&&h%2===0&&h<=2*p.c?Q((2*p.c+2-h)/2):null; },
  w:(x,p)=>{ const h=wh(x); return W_r37chem2(Q((2*p.c+2-h)/2),[['the count is not halved',2*p.c+2-h],['the 2 is left out',Q(2*p.c-h,2)],['the hydrogens are added, not taken off',Q(2*p.c+2+h,2)]]); },
  ln:(x,p,r)=>'(2 × '+p.c+' + 2 − '+qs(x)+') ÷ 2 = '+r});
sd('37·chem2.counts','37·chem2','neighbours, shares, gaps and counts',()=>pick([pick([2,3]),pick([1,2,3,4]),pick([8,12,16,20,24,40,15]),pick([2,3,Q(5,2),4]),pick([6,8,10,12]),pick([Q(11,10),Q(169,5),20,4])]));
//@st
const D_r37chem2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let m=v.p/v.q; if(!isFinite(m)) return false; while(m>=1000) m/=1000; while(m<1) m*=1000; return Math.abs(m*10-Math.round(m*10))<1e-7; };
const V_r37chem2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!D_r37chem2(v)||!nice(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
SING['millitesla']='millitesla';
/* lone-electron: millitesla of field to megahertz, about 28 MHz a millitesla (28.0 GHz a tesla) */
const EW_r37chem2=x=>V_r37chem2(qm(x,Q(28)),[[qm(x,Q(28,1000)),'the field is turned into tesla but 28 is used as megahertz a tesla'],[qd(x,Q(28)),'the field is divided by 28'],[qm(x,Q(56)),'the note is doubled for the electron’s two ways'],[qm(x,Q(14)),'the note is halved for the electron’s two ways'],[qm(x,Q(14,5)),'a factor of ten is lost turning gigahertz a tesla into megahertz a millitesla'],[qm(x,Q(280)),'a factor of ten too many is put in turning gigahertz a tesla into megahertz a millitesla']]);
T('37·chem2.esr','37·chem2','millitesla','megahertz','the lone-electron technique',
  q=>{ const v=qm(q.v,Q(28)); return qf(q.v)>=5&&qf(q.v)<=35&&nice(v)&&D_r37chem2(v)&&EW_r37chem2(q.v).length===3?{}:null; },
  ()=>'that is the field of a magnet in a low-field lone-electron spectrometer, and an unpaired electron rings at about 28.0 gigahertz a tesla, 28 megahertz a millitesla, while paired ones give nothing: find the note it is heard at, in megahertz',
  (p,x)=>qm(x,Q(28)),
  (p,x)=>EW_r37chem2(x));
/* turn-table: a coupling J in hertz to the wait 1/(2J) that turns the ringing wholly into the part that follows the carbon */
const TW_r37chem2=x=>V_r37chem2(qd(Q(500),x),[[qd(Q(1000),x),'the wait is taken as 1/J, the 2 forgotten'],[qd(Q(250),x),'the lending run’s 1/(4J) is used'],[qd(x,Q(500)),'the coupling is put over 500'],[qd(Q(5000),x),'the wait is left a factor of ten out in the milliseconds']]);
T('37·chem2.wait','37·chem2','hertz','milliseconds','the turn-table technique',
  (q,c)=>{ const v=qd(Q(500),q.v); return qf(q.v)>=5&&qf(q.v)<=250&&nice(v)&&D_r37chem2(v)&&TW_r37chem2(q.v).length===3?{}:null; },
  ()=>'that is the coupling J between a hydrogen and the nucleus it is bonded to, and after a pulse a wait of 1/(2J) turns the hydrogen’s ringing wholly into a part whose sign follows the carbon: find that wait in milliseconds',
  (p,x)=>qd(Q(500),x),
  (p,x)=>TW_r37chem2(x));
//@src
S('37·chem2.s_field','37·chem2','millitesla','a lone-electron magnet',()=>{ const n=pk([10,15,20,25,30,35]), w=pk(WHO); return {v:Q(n),story:w+' sets the magnet of a low-field lone-electron spectrometer at '+AT()+' to '+n+' millitesla.'}; });
S('37·chem2.s_couple','37·chem2','hertz','a coupling across one bond',()=>{ const n=pk([100,125,200,250]), w=pk(WHO); return {v:Q(n),story:w+' measures the coupling between a hydrogen and the nucleus it is bonded to at '+AT()+': '+n+' Hz.'}; });
