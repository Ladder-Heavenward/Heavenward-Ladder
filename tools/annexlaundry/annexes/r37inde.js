/* 37·inde How Is a Loud Machine Made Quieter? (industrial, rung 37). Techniques: ranking, panel, box, barrier, silencer, isolation.
   Numbers only from the page: a machine running a share of the shift counts 10 log₁₀ of that share below its running level (a tenth
   is 10 dB, a hundredth 20); a panel’s loss rises 6 dB an octave (125 Hz 16 dB, 500 Hz 28, 2000 Hz 40) and its bending dip sits near
   12 000 ÷ thickness in mm hertz (1.5 mm 8000, 6 mm 2000); a box gains its panels’ loss plus 10 log₁₀ of its inside soaking share;
   the bending number N = 2δ ÷ λ; a chamber stops best where its length is a quarter wavelength and passes the note at twice that
   frequency, its whole half wavelength (120 Hz stopped, 240 Hz passed); springs pass |1 ÷ (1 − r²)| of the force with no damping,
   r the line over their own pace, and are chosen with their own pace a third of the lowest line or less.
   Machine levels, inside shares, extra paths and wavelengths are cases.
   No link: the sum of the machines by their powers and the barrier’s drop 10 log₁₀(3 + 20N) are not exact; the gap rule gives
   shares far below a twelfth. */
//@nl
const W_r37inde=(r,c)=>{ const o=[]; for(const [why,v0] of c){ const v=typeof v0==='number'?(Number.isInteger(v0)?Q(v0):null):v0; if(!v||!(v.p>0)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* barrier: the bending number, twice the extra path over the wavelength */
nl('37·inde.bend',{cite:'the barrier technique',mk:()=>({l:pick([10,20,40,80])}),
  say:(p,x,nm)=>'the path over the top of a wall is '+nm+' cm longer than the straight path, for a band whose wavelength is '+p.l+' cm; give the wall’s bending number',
  f:(x,p)=>{ if(!x||!(x.p>0)) return null; const r=qd(qm(Q(2),x),Q(p.l)); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>W_r37inde(qd(qm(Q(2),x),Q(p.l)),[['the extra path is not doubled',qd(x,Q(p.l))],['the wavelength is put over the extra path',qd(Q(p.l),qm(Q(2),x))],['the extra path is halved, not doubled',qd(x,Q(2*p.l))]]),
  ln:(x,p,r)=>'N = 2 · '+qs(x)+' ÷ '+p.l+' = '+r});
/* silencer: a chamber tuned to stop a note best passes the note at twice its frequency */
nl('37·inde.pass',{cite:'the silencer technique',mk:()=>({}),
  say:(p,x,nm)=>'a chamber on a pipe is a quarter wavelength long for a note of '+nm+' Hz, so it stops that note best; give the lowest note above it that passes with no loss, in Hz',
  f:x=>{ const n=wh(x); return n&&n>=20&&n<=490?Q(2*n):null; },
  w:x=>{ const n=wh(x); return W_r37inde(Q(2*n),[['the next note it stops best is given, three quarter wavelengths long',3*n],['the octave below is taken',n/2],['the note four times as high, a whole wavelength, is taken as the first to pass',4*n]]); },
  ln:(x,p,r)=>'a whole half wavelength at twice the frequency: 2 · '+qs(x)+' = '+r+' Hz'});
/* isolation: with no damping the springs pass |1 ÷ (1 − r²)| of the force */
nl('37·inde.isol',{cite:'the isolation technique',mk:()=>({}),
  say:(p,x,nm)=>'a machine shakes at '+nm+' times the own pace of the springs it stands on, with no damping; give the share of its force the springs pass to the floor',
  f:x=>{ if(!x||!(x.p>0)||qe(x,Q(1))) return null; const d=qa(Q(1),qn(qm(x,x))), r=qi(d.p<0?qn(d):d); return r.q<=12&&r.p<=999?r:null; },
  w:x=>{ const d=qa(Q(1),qn(qm(x,x))), r=qi(d.p<0?qn(d):d); return W_r37inde(r,[['the far-above rule 1 ÷ r² is used close to the pace',qi(qm(x,x))],['the ratio is not squared',qi(qa(x,Q(-1)).p<0?qa(Q(1),qn(x)):qa(x,Q(-1)))],['1 is added to r², not taken from it',qi(qa(Q(1),qm(x,x)))]]); },
  ln:(x,p,r)=>'|1 ÷ (1 − '+qs(x)+'²)| = '+r});
/* isolation: the springs’ own pace a third of the lowest strong line or less */
nl('37·inde.pace',{cite:'the isolation technique',mk:()=>({}),
  say:(p,x,nm)=>'a machine’s lowest strong line of shaking is at '+nm+' Hz; give the highest own pace its springs may have, a third of that line, in Hz',
  f:x=>{ if(!x||!(x.p>0)) return null; const r=qd(x,Q(3)); return r.q<=12&&r.p<=999?r:null; },
  w:x=>W_r37inde(qd(x,Q(3)),[['the pace is taken three times the line',qm(x,Q(3))],['half the line is taken',qd(x,Q(2))],['3 is taken off the line',qa(x,Q(-3))]]),
  ln:(x,p,r)=>qs(x)+' ÷ 3 = '+r+' Hz'});
sd('37·inde.counts','37·inde','extra paths, notes and pace ratios',()=>pick([pick([2,3,5,10,15,20]),pick([24,48,60,120,145]),pick([2,3,Q(1,2),Q(3,2),Q(1,3)])]));
//@st
const D_r37inde=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q, n=0; if(!isFinite(f)) return false; while(f>=1000&&n<8){ f/=1000; n++; } while(f<1&&n<8){ f*=1000; n++; } return f>=1&&f<1000&&Math.abs(f*10-Math.round(f*10))<1e-6; };
const V_r37inde=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!D_r37inde(v)||!nice(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* ranking: a machine’s running level to its level counted over the shift, 10 log₁₀ of its share below */
const SW_r37inde=(x,j)=>V_r37inde(qa(x,Q(-10*j)),[[qa(x,Q(-j)),'the share’s power of ten is taken off without the 10 in front'],[qm(x,Q(1,Math.pow(10,j))),'the level itself is multiplied by the share'],[qa(x,Q(10*j)),'the share is added, as if running less made it louder']]);
T('37·inde.shift','37·inde','decibels','decibels','the ranking technique',
  (q,c)=>{ const j=pk([1,2].filter(j=>qf(q.v)>=40&&qf(q.v)<=130&&SW_r37inde(q.v,j).length===3)); return j?{j}:null; },
  p=>'that is a machine’s level at a station while it runs, through the weighting filter, and it runs only a '+(p.j===1?'tenth':'hundredth')+' of the shift; it counts 10 log₁₀ of its share below its running level: find its level counted over the shift, in decibels',
  (p,x)=>qa(x,Q(-10*p.j)),
  (p,x)=>SW_r37inde(x,p.j),{par:1});
/* panel: a panel’s loss in one band to its loss k octaves higher, 6 dB an octave */
const OW_r37inde=(x,k)=>V_r37inde(qa(x,Q(6*k)),[[qa(x,Q(3*k)),'3 dB an octave is used, as for a doubling of power'],[qa(x,Q(-6*k)),'the higher band is taken to pass more'],[qm(x,Q(Math.pow(2,k))),'the loss is taken to double with each octave']]);
T('37·inde.octave','37·inde','decibels blocked by the wall','decibels blocked by the wall','the panel technique',
  (q,c)=>{ const k=pk([1,2].filter(k=>qf(q.v)>=10&&qf(q.v)<=60&&OW_r37inde(q.v,k).length===3)); return k?{k}:null; },
  p=>'that is the loss of a limp panel in one band; its loss grows about 6 dB for each octave, well below its bending dip: find its loss in the band '+(p.k===1?'one octave':'two octaves')+' higher',
  (p,x)=>qa(x,Q(6*p.k)),
  (p,x)=>OW_r37inde(x,p.k),{par:1});
/* box: a panel’s loss to what a lined box of it gains, loss plus 10 log₁₀ of the inside share (a tenth: −10 dB) */
const BW_r37inde=x=>V_r37inde(qa(x,Q(-10)),[[x,'the box is taken to gain its panels’ whole loss'],[qa(x,Q(10)),'the build-up inside is added to the loss'],[qa(x,Q(-1)),'the share’s log is taken without the 10 in front']]);
T('37·inde.box','37·inde','decibels blocked by the wall','decibels','the box technique',
  (q,c)=>qf(q.v)>=15&&qf(q.v)<=70&&BW_r37inde(q.v).length===3?{}:null,
  ()=>'that is the loss of the panels of a box round a machine, and its inside is lined so that it soaks up a tenth of the sound reaching it; the box gains its panels’ loss plus 10 log₁₀ of that share: find the box’s gain, in decibels',
  (p,x)=>qa(x,Q(-10)),
  (p,x)=>BW_r37inde(x),{par:1});
/* panel: a steel or aluminium panel’s thickness to its bending dip, 12 000 ÷ t hertz */
const CW_r37inde=x=>{ const r=qd(Q(12000),x); return V_r37inde(r,[[qm(Q(12000),x),'the thickness is multiplied, not divided'],[qd(Q(1200),x),'a nought is dropped from the 12 000'],[qd(Q(6000),x),'the thickness is doubled, as if both faces counted']]); };
T('37·inde.dip','37·inde','millimetres','hertz','the panel technique',
  (q,c)=>qf(q.v)>=1/2&&qf(q.v)<=12&&nice(qd(Q(12000),q.v))&&D_r37inde(qd(Q(12000),q.v))&&CW_r37inde(q.v).length===3?{}:null,
  ()=>'that is the thickness of a steel panel; its bending waves keep pace with the sound, and it passes far more than its mass allows, near 12 000 hertz divided by its thickness in millimetres: find that frequency in hertz',
  (p,x)=>qd(Q(12000),x),
  (p,x)=>CW_r37inde(x));
//@src
S('37·inde.s_station','37·inde','decibels','a machine read at a station',()=>{ const n=pk([84,86,88,90,92,96]), w=pk(WHO); return {v:Q(n),story:w+' reads a machine at an operator’s station at '+AT()+' through the meter’s weighting filter: '+n+' decibels while it runs.'}; });
S('37·inde.s_sheet','37·inde','millimetres','a steel sheet for a box',()=>{ const n=pk([1,2,3,4,6]), w=pk(WHO); return {v:Q(n),story:w+' orders steel sheet for a box round a machine at '+AT()+': '+n+' mm thick.'}; });
