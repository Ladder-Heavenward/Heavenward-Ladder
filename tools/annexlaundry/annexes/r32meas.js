/* 32·meas How Do Instruments Pull Signals From Waves? (measuring instruments, rung 32). Techniques: mirror-scan, scan-length,
   shadow-line, shadow-count, code-pair, level-crossing.
   Numbers only from the page: a mirror travelling half a centimetre makes a path difference X of 1 cm, which tells apart wave counts about 1/X apart (1 a centimetre); readings
   every half wave h of a reference laser read every wave count below 1/(2h); X/h readings a scan (about 31,600); a wave count σ
   a centimetre is a wavelength of 1/σ cm (the infrared 400 to 4000 a centimetre); a code pair of length N adds to 2N at the centre
   ((1,1,1,−1) and (1,1,−1,1): 8), and pairs double by joining. The reference lasers' wavelengths (500, 625, 800, 1000 nm) are cases.
   New unit 'waves a centimetre' (the wave count σ): nothing in the web counts waves in a centimetre; in from nanometres and
   millimetres and a source, out to nanometres and readings.
   No link: the mirror-scan and shadow-line techniques turn whole records into transforms, not amounts into amounts; the shadow
   count πD/d and the level-crossing rate (1/2π)(σ′/σ) carry π. */
//@nl
const W_r32meas=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* code-pair: two ±1 codes of length N matched and added give 2N at the centre */
nl('32·meas.peak',{cite:'the code-pair technique',mk:()=>({}),
  say:(p,x,nm)=>'a pair of ±1 codes, each '+nm+' steps long, has self-matches that cancel off the centre; each recording is matched with its own code and the two are added: give the size of the centre spike, the times the reply is counted',
  f:x=>{ const n=wh(x); if(!n||n<2||(n&(n-1))!==0||2*n>999) return null; return Q(2*n); },
  w:x=>{ const n=wh(x); return W_r32meas(Q(2*n),[['one code alone is counted',Q(n)],['the steps are squared',Q(n*n)],['each code is taken to add 2N',Q(4*n)]]); },
  ln:(x,p,r)=>'2N = 2 × '+qs(x)+' = '+r});
/* code-pair: a pair doubles in length each time (a | b), (a | −b) is formed */
nl('32·meas.double',{cite:'the code-pair technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'a code pair '+nm+' steps long is doubled '+(p.k===1?'once':p.k===2?'twice':'three times')+' by joining (a | b) and (a | −b); give the length of the new pair’s codes',
  f:(x,p)=>{ const n=wh(x); if(!n||n<=0) return null; const r=n*Math.pow(2,p.k); return r<=999?Q(r):null; },
  w:(x,p)=>{ const n=wh(x); return W_r32meas(Q(n*Math.pow(2,p.k)),[['each joining is taken to add a step, not double',Q(n+p.k)],['the doublings are taken to multiply by 2k',Q(2*n*p.k)],['one doubling too few is counted',Q(n*Math.pow(2,p.k-1))],['one doubling too many is counted',Q(n*Math.pow(2,p.k+1))]]); },
  ln:(x,p,r)=>qs(x)+' × 2'+['','','²','³'][p.k]+' = '+r});
sd('32·meas.seed','32·meas','code lengths',()=>pick([2,4,8,16,32]));
//@st
SING['waves a centimetre']='wave a centimetre';
const DV_r32meas=(v,u)=>{ if(!v||!Number.isFinite(v.p)||!Number.isFinite(v.q)||!(v.p>0)||!(v.q>=1)) return false;
  const BA={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const m=/^([a-z-]+)(.*)$/.exec(String(u||'')); let P=null; if(m) for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]]){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BA[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000;
  if(!isFinite(v.p/v.q)) return false; const B=BigInt; for(let E=BA[P.b][1];E>=BA[P.b][0];E-=3){ const k=P.e-E+1; let n=B(Math.round(v.p)), d=B(v.q); if(k>=0) n*=B(10)**B(k); else d*=B(10)**B(-k); if(n%d===B(0)){ const t=n/d; if(t>=B(10)&&t<B(10000)) return true; } } return false; };
const V_r32meas=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!DV_r32meas(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* scan-length: a reference laser's wavelength to the top wave count read truly, 1/(2h) with h half a wave */
const TP_r32meas=x=>V_r32meas(qd(Q(10000000),x),'waves a centimetre',[[qd(Q(5000000),x),'the readings are taken a whole wave apart'],[qd(Q(20000000),x),'the half is used twice'],[qd(Q(1000000),x),'a factor of ten is lost changing nanometres to centimetres']]);
T('32·meas.top','32·meas','nanometres','waves a centimetre','the scan-length technique',
  (q,c)=>{ if(qf(q.v)<300||qf(q.v)>2000) return null; const r=qd(Q(10000000),q.v); return DV_r32meas(r,'waves a centimetre')&&TP_r32meas(q.v).length===3?{}:null; },
  ()=>'that is the wavelength of a reference laser run through a mirror-scan instrument, which takes a reading at every half wave h of its bands; readings h apart read every wave count below 1/(2h) truly: find that top wave count, in waves a centimetre',
  (p,x)=>qd(Q(10000000),x),
  (p,x)=>TP_r32meas(x));
/* scan-length: the mirror's travel to the finest separation read, 1/X with the path difference X twice the travel */
const FN_r32meas=x=>V_r32meas(qd(Q(5),x),'waves a centimetre',[[qd(Q(10),x),'the path difference is taken as the mirror’s travel'],[qd(x,Q(5)),'one over the path difference is turned upside down'],[qd(Q(5),qm(x,Q(2))),'the path is taken as half the travel, not twice'],[qd(Q(1),x),'the millimetres are read as centimetres and the path not doubled']]);
T('32·meas.fine','32·meas','millimetres','waves a centimetre','the scan-length technique',
  (q,c)=>{ if(qf(q.v)<1/2||qf(q.v)>100) return null; return DV_r32meas(qd(Q(5),q.v),'waves a centimetre')&&FN_r32meas(q.v).length===3?{}:null; },
  ()=>'that is how far the sliding mirror of a mirror-scan instrument travels, so the path difference runs to twice that; two wave counts closer than one over the path difference go in and out of step less than once over the scan: find the finest separation it reads, in waves a centimetre',
  (p,x)=>qd(Q(5),x),
  (p,x)=>FN_r32meas(x));
/* mirror-scan: a wave count to its wavelength, 1/σ cm, in nanometres (shown with its front part) */
const WL_r32meas=x=>V_r32meas(qd(Q(10000000),x),'nanometres',[[qd(x,Q(10)),'the wave count is divided by ten thousand, upside down, as micrometres'],[qd(Q(10000),x),'the micrometres are written as nanometres'],[qd(Q(1000000),x),'a centimetre is taken as a million nanometres'],[qd(Q(5000000),x),'half a wave is taken, as for the reading spacing']]);
T('32·meas.wave','32·meas','waves a centimetre','nanometres','the mirror-scan technique',
  (q,c)=>{ if(c&&c.chain&&c.chain.length&&/32·meas\.top/.test(String(c.chain[c.chain.length-1].s&&c.chain[c.chain.length-1].s.id))) return null; if(qf(q.v)<100||qf(q.v)>60000) return null; return DV_r32meas(qd(Q(10000000),q.v),'nanometres')&&WL_r32meas(q.v).length===3?{}:null; },
  ()=>'that is the wave count of a light, the number of its waves in one centimetre, so one wave is one over it in centimetres, and a centimetre is ten million nanometres: find its wavelength in nanometres',
  (p,x)=>qd(Q(10000000),x),
  (p,x)=>WL_r32meas(x));
/* scan-length: centimetres of path difference to the readings a scan takes, X/h with h half the reference wave */
const RD_r32meas=(x,l)=>V_r32meas(qd(qm(x,Q(20000000)),Q(l)),'readings',[[qd(qm(x,Q(10000000)),Q(l)),'the readings are taken a whole wave apart'],[qd(qm(x,Q(40000000)),Q(l)),'the path difference is doubled again, as if it were the mirror’s travel'],[qd(qm(x,Q(2000000)),Q(l)),'a factor of ten is lost changing centimetres to nanometres']]);
T('32·meas.readings','32·meas','centimetres','readings','the scan-length technique',
  (q,c)=>{ const l=pk([500,625,800,1000].filter(l=>DV_r32meas(qd(qm(q.v,Q(20000000)),Q(l)),'readings')&&qd(qm(q.v,Q(20000000)),Q(l)).q===1&&RD_r32meas(q.v,l).length===3)); return l?{l}:null; },
  p=>'that is the largest path difference a mirror-scan instrument reaches, with a reading at every half wave of a reference laser of '+p.l+' nm: find how many readings one scan takes',
  (p,x)=>qd(qm(x,Q(20000000)),Q(p.l)),
  (p,x)=>RD_r32meas(x,p.l));
/* scan-length: the top wave count read truly to the readings a scan to path difference X takes, X/h = 2Xσ */
const CT_r32meas=(x,X)=>{ const r=qm(qm(Q(2),X),x); return V_r32meas(r,'readings',[[qm(X,x),'the readings are taken a whole wave of the top count apart'],[qm(qm(Q(4),X),x),'the path difference is doubled again, as if it were the mirror’s travel'],[qd(qm(Q(2),x),X),'the wave count is divided by the path difference'],[qd(qm(X,x),Q(2)),'the readings are taken a whole wave apart over half the path']]); };
T('32·meas.count','32·meas','waves a centimetre','readings','the scan-length technique',
  (q,c)=>{ if(qf(q.v)<5000||qf(q.v)>60000) return null; const X=pk([[1,4],[1,1],[2,1]].filter(X=>{ const r=qm(qm(Q(2),Q(X[0],X[1])),q.v); return r.q===1&&DV_r32meas(r,'readings')&&CT_r32meas(q.v,Q(X[0],X[1])).length===3; })); return X?{a:X[0],b:X[1]}:null; },
  p=>'that is the top wave count a mirror-scan instrument reads truly, its readings spaced h = 1/(2σ) apart in path; the scan reaches a path difference of '+qs(Q(p.a,p.b))+' cm: find how many readings one scan takes',
  (p,x)=>qm(qm(Q(2),Q(p.a,p.b)),x),
  (p,x)=>CT_r32meas(x,Q(p.a,p.b)));
//@src
S('32·meas.s_top','32·meas','waves a centimetre','an instrument’s top wave count',()=>{ const n=pk([10000,12500,16000,20000]), w=pk(WHO); return {v:Q(n),story:w+' reads the sheet of a mirror-scan instrument at '+AT()+': it reads wave counts truly up to '+n.toLocaleString('en-US')+' a centimetre.'}; });
S('32·meas.s_mirror','32·meas','millimetres','a sliding mirror',()=>{ const n=pk([1,2,5,10,20,25]), w=pk(WHO); return {v:Q(n),story:w+' measures how far the sliding mirror of an infrared instrument travels at '+AT()+': '+n+' millimetres.'}; });
S('32·meas.s_band','32·meas','waves a centimetre','a dip in an infrared spectrum',()=>{ const n=pk([400,500,800,1000,1250,1600,2000,2500,4000]), w=pk(WHO); return {v:Q(n),story:w+' finds a dip in the infrared spectrum of a plastic film at '+AT()+': at '+n.toLocaleString('en-US')+' waves a centimetre.'}; });
S('32·meas.s_laser','32·meas','nanometres','a reference laser',()=>{ const n=pk([500,625,800,1000]), w=pk(WHO); return {v:Q(n),story:w+' fits a reference laser to an infrared instrument at '+AT()+': its wavelength is '+n.toLocaleString('en-US')+' nanometres.'}; });
S('32·meas.s_scan','32·meas','centimetres','a mirror scan',()=>{ const n=pk([[1,4],[1,2],[1,1],[2,1]]), w=pk(WHO); return {v:Q(n[0],n[1]),story:w+' sets a mirror-scan instrument at '+AT()+' to reach a path difference of '+qs(Q(n[0],n[1]))+' centimetre'+(n[0]<=n[1]?'':'s')+'.'}; });
