/* 17·meas10 How Does a Spectrometer Split Light? (measuring instruments, rung 17). Techniques: prism, grating, fingerprint,
   absorbance, calibration. Numbers only from the page: 300 grooves a mm, a spacing of about 3333 nm; with a 100 mm focus 500 nm lands
   at 15.0 mm and 600 nm at 18.0 mm; 300 nm in the second order lands where 600 nm lands in the first; grooves lit times order more
   than the wavelength over the gap (0.6 nm near 589 nm, about a thousand); darkness = log₁₀ of blank over sample (1000 and 250 counts),
   concentration = darkness ÷ (12 × 1 cm); darkness in proportion to path and concentration; 0.2500 nm a sensor from 404.7 nm at 200.0
   and 546.1 nm at 765.6. Other foci, groove counts, gaps, counts, paths and darkness-per-mole numbers are made-up cases.
   No link: the prism technique's bending numbers change unevenly and give only tiny decimals; the fingerprint technique matches lines
   to a table, a naming, not an amount. */
//@nl
const W_r17meas10=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* grating: grooves lit times the order must pass the wavelength over the gap between two lines */
nl('17·meas10.lit',{cite:'the grating technique',mk:()=>({L:pick([480,500,540,600,720]),k:pick([2,3])}),
  say:(p,x,nm)=>'two lines '+nm+' nm apart sit near '+p.L+' nm, read in order '+p.k+'; the grooves lit times the order must reach the wavelength over the gap: give the fewest grooves to light',
  f:(x,p)=>{ const v=qd(Q(p.L),qm(x,Q(p.k))); return qpos(x)&&v.q===1&&v.p>=20?v:null; },
  w:(x,p)=>W_r17meas10(qd(Q(p.L),qm(x,Q(p.k))),[['the order is left out',qd(Q(p.L),x)],['the order multiplies the grooves needed instead of dividing',qd(qm(Q(p.L),Q(p.k)),x)],['the gap is taken over the wavelength and the order',qd(qm(x,Q(p.k)),Q(p.L))],['half the wavelength is used',qd(Q(p.L),qm(x,Q(2*p.k)))]]),
  ln:(x,p,r)=>p.L+' ÷ ('+qs(x)+' × '+p.k+') = '+r});
/* absorbance: the darkness is the log to base ten of the blank's light over the sample's */
nl('17·meas10.dark',{cite:'the absorbance technique',mk:()=>({B:pick([1000,10000])}),
  say:(p,x,nm)=>'a detector reads '+p.B.toLocaleString('en-US')+' counts through the water blank and '+nm+' through the sample; give the darkness',
  f:(x,p)=>{ const n=wh(x); if(!n||n<1||n>=p.B||p.B%n) return null; const r=p.B/n; let k=0, m=r; while(m%10===0){ m/=10; k++; } return m===1?Q(k):null; },
  w:(x,p)=>{ const r=p.B/wh(x); let k=0, m=r; while(m%10===0){ m/=10; k++; } return W_r17meas10(Q(k),[['the ratio is given, without its log',r],['the share of light lost is taken as the darkness',Q(p.B-wh(x),p.B)],['the log of the blank reading alone is taken',String(p.B).length-1],['the log of the sample reading alone is taken',String(wh(x)).length-1]]); },
  ln:(x,p,r)=>'log₁₀('+p.B+' ÷ '+qs(x)+') = '+r});
/* absorbance: concentration = darkness ÷ (darkness a mole a litre a cm × path) */
nl('17·meas10.conc',{cite:'the absorbance technique',mk:()=>({e:pick([12,4,5,10,2]),l:pick([1,1,2])}),
  say:(p,x,nm)=>'a sample in a cell '+p.l+' cm across has darkness '+nm+'; the substance gives a darkness of '+p.e+' for each mole a litre over each centimetre of path: give its concentration in moles a litre',
  f:(x,p)=>qpos(x)&&qlt(x,Q(4))?qd(x,Q(p.e*p.l)):null,
  w:(x,p)=>W_r17meas10(qd(x,Q(p.e*p.l)),[['the darkness is multiplied by the darkness per mole',qm(x,Q(p.e*p.l))],['the path is left out',qd(x,Q(p.e))],['the darkness per mole is put over the darkness',qd(Q(p.e*p.l),x)],['the darkness is taken as the concentration',x]]),
  ln:(x,p,r)=>qs(x)+' ÷ ('+p.e+' × '+p.l+') = '+r});
/* calibration: nm a sensor from two lines of known wavelength */
nl('17·meas10.scale',{cite:'the calibration technique',mk:()=>({d:pick([25,50,100,150,30])}),
  say:(p,x,nm)=>'two lamp lines of known wavelength '+p.d+' nm apart land '+nm+' sensors apart on the row; give the nm a sensor of the straight scale through them',
  f:(x,p)=>{ const n=wh(x); return n&&n>=10&&n<=900?Q(p.d,n):null; },
  w:(x,p)=>W_r17meas10(Q(p.d,wh(x)),[['the scale is turned over, sensors a nm',Q(wh(x),p.d)],['the sensors are counted from one line to the other inclusive',Q(p.d,wh(x)+1)],['the gap in sensors is left out',p.d],['the scale is halved, as if each line spread over two sensors',Q(p.d,2*wh(x))]]),
  ln:(x,p,r)=>p.d+' ÷ '+qs(x)+' = '+r});
sd('17·meas10.counts','17·meas10','gaps, counts and darknesses',()=>pick([pick([1,2,3,4,5]),pick([1,10,100,1000]),pick([200,400,600,500])]));
//@st
const F_r17meas10=a=>a.p/a.q;
const SI_r17meas10=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r17meas10=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r17meas10(v);
const V_r17meas10=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17meas10(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const T0_r17meas10=T;
{ /* stations dealt only when three slips survive */
const T=(id,step,i,o,cite,mk,say,f,w,ex)=>T0_r17meas10(id,step,i,o,cite,mk.length>1?(q,c)=>{ const p=mk(q,c); return p&&w(p,q.v).length>=3?p:null; }:q=>{ const p=mk(q); return p&&w(p,q.v).length>=3?p:null; },say,f,w,ex);
/* grating: a wavelength to its place on the detector, focus × wavelength ÷ groove spacing, the spacing 1/g mm */
T('17·meas10.place','17·meas10','nanometres','millimetres','the grating technique',
  q=>{ if(!OK_r17meas10(q.v)||F_r17meas10(q.v)<150||F_r17meas10(q.v)>1100) return null; const m=pk([[100,300],[50,600],[200,300],[100,600],[50,1200]].filter(([F,g])=>OK_r17meas10(qm(q.v,Q(F*g,1000000))))); return m?{F:m[0],g:m[1]}:null; },
  p=>'that is the wavelength of a line in the first order of a grating ruled with '+p.g+' grooves a millimetre, behind a mirror that focuses at '+p.F+' mm; while the spread is small the line’s distance from the centre is the focus times the wavelength over the groove spacing: find that distance in millimetres',
  (p,x)=>qm(x,Q(p.F*p.g,1000000)),
  (p,x)=>V_r17meas10(qm(x,Q(p.F*p.g,1000000)),[[qm(x,Q(2*p.F*p.g,1000000)),'the second order is read'],[qm(x,Q(p.F*p.g,10000000)),'a millimetre is taken as a hundred thousand nanometres'],[qm(x,Q(p.F*p.g,2000000)),'half the focus distance is used'],[qm(x,Q(p.F*p.g,100000)),'a millimetre is taken as ten thousand nanometres']]));
/* grating: light in order k lands where first-order light of k times its wavelength lands */
T('17·meas10.order','17·meas10','nanometres','nanometres','the grating technique',
  q=>{ if(!OK_r17meas10(q.v)) return null; const k=pk([2,3].filter(k=>OK_r17meas10(qm(q.v,Q(k)))&&F_r17meas10(q.v)*k<=2000&&F_r17meas10(q.v)>=100)); return k?{k}:null; },
  p=>'that is the wavelength of light a grating sends into its '+(p.k===2?'second':'third')+' order, where neighbouring grooves’ paths differ by '+p.k+' wavelengths: find the wavelength of the first-order light that lands in the same place, in nanometres',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r17meas10(qm(x,Q(p.k)),[[qd(x,Q(p.k)),'the wavelength is divided by the order, not multiplied'],[qm(x,Q(p.k+1)),'the orders are counted from zero, one too many'],[qa(x,Q(p.k*100)),'the order is added in hundreds of nanometres'],[x,'every order is taken to land in the same place as the first']]));
/* absorbance: a darkness in one cell to the darkness of the same liquid in a cell k times as long */
T('17·meas10.path','17·meas10','absorbance units','absorbance units','the absorbance technique',
  q=>{ if(!OK_r17meas10(q.v)) return null; const k=pk([2,3,4,5].filter(k=>OK_r17meas10(qm(q.v,Q(k)))&&F_r17meas10(q.v)*k<=3)); return k?{k}:null; },
  p=>'that is the darkness of a liquid in a cell; each layer takes up the same share of the light reaching it, so the darkness is in proportion to the path: find the darkness of the same liquid in a cell '+p.k+' times as long',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r17meas10(qm(x,Q(p.k)),[[qd(x,Q(p.k)),'the longer cell is taken to read lighter'],[qa(x,Q(p.k)),'the factor is added to the darkness'],[qm(x,Q(p.k*p.k)),'the darkness is taken to go as the path squared'],[qm(x,Q(10*p.k)),'the light ratio, not its log, is multiplied']]));
}
//@src
S('17·meas10.s_line','17·meas10','nanometres','a lamp line',()=>{ const n=pk([400,450,480,500,540,600,640,700]), w=pk(WHO); return {v:Q(n),story:w+' finds a bright line in a lamp’s spectrum at '+AT()+': its wavelength is '+n+' nanometres.'}; });
S('17·meas10.s_dark','17·meas10','absorbance units','a coloured liquid',()=>{ const n=pk([Q(1,4),Q(1,5),Q(1,2),Q(3,10),Q(2,5)]), w=pk(WHO); return {v:n,story:w+' reads a coloured liquid in a 1 cm cell at '+AT()+': its darkness is '+String(n.p/n.q)+' absorbance units.'}; });
