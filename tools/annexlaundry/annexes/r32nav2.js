/* 32·nav2 How Tall Will the Waves Be? (navigation, rung 32). Techniques: sea-spectrum, rogue-height, wind-forecast, swell-clock,
   ship-response, echo-wave.
   Numbers only from the page: design height 4√m₀ (1.60 m²: 5.1 m); one wave in N passes H_s√(½ ln N), twice H_s at N = e⁸, about
   2980; 86,400 s a day over the period counts the waves; the run time is the run over the outline speed (100 km at 6.2 m/s: 4.5 h);
   swell frequency rising 0.050 to 0.070 Hz over 48 h dates the storm 5 days back; heave spread = sea spread × gain² (gains 0.2 to
   1.0); echo waves half the radar's wavelength (23 m: 11.5 m), current = λΔ/2. Spreads, gains, speeds and runs are cases.
   New unit 'square metres of spread' (the area of a sea or motion spectrum, m₀): 'square metres' is an area of ground in the web;
   in by a buoy source and from a design height, out to metres by the design height.
   No link: the full-grown sea's 0.21U²/g and 0.88g/U, the outline speed gT/(4π) and the storm's distance g/(4πd × slope) carry π
   or measured constants that do not come out exact. */
//@nl
const W_r32nav2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* rogue-height: the waves passing in an hour, 3600 over the period */
nl('32·nav2.count',{cite:'the rogue-height technique',mk:()=>({}),
  say:(p,x,nm)=>'the waves past a buoy come one every '+nm+' seconds; give how many pass in an hour, the count that a chance of one in N is set against',
  f:x=>{ if(!x||!(x.p>0)) return null; const r=qd(Q(3600),x); return r.q===1&&r.p<=999&&x.p>=4*x.q?r:null; },
  w:x=>W_r32nav2(qd(Q(3600),x),[['the minutes in an hour are used',qd(Q(60),x)],['the hour is taken as a hundred minutes',qd(Q(6000),x)],['half the period is taken between waves',qd(Q(7200),x)],['the period is counted twice, crest and trough',qd(Q(1800),x)]]),
  ln:(x,p,r)=>'3600 ÷ '+qs(x)+' = '+r});
/* echo-wave: the extra shift common to both lines is twice the current over the radar's wavelength, v = λΔ/2 */
nl('32·nav2.current',{cite:'the echo-wave technique',mk:()=>({l:pick([10,20,24,30,40])}),
  say:(p,x,nm)=>'a shore radar of wavelength '+p.l+' m hears both echo lines shifted '+nm+' hundredths of a hertz beyond the shift the echo waves’ own speed gives; give the current along the beam in centimetres a second',
  f:(x,p)=>{ if(!x||!(x.p>0)) return null; const r=qd(qm(x,Q(p.l)),Q(2)); return r.p<=999&&r.q<=12&&x.p<=10*x.q?r:null; },
  w:(x,p)=>W_r32nav2(qd(qm(x,Q(p.l)),Q(2)),[['the shift is not halved for the path out and back',qm(x,Q(p.l))],['the shift is divided by the wavelength',qd(x,Q(p.l))],['the whole shift is taken as current and halved twice',qd(qm(x,Q(p.l)),Q(4))],['the wavelength is divided by twice the shift',qd(Q(p.l),qm(x,Q(2)))]]),
  ln:(x,p,r)=>'v = λΔ/2 = '+p.l+' × '+qs(x)+' ÷ 2 = '+r});
sd('32·nav2.seed','32·nav2','periods and shifts',()=>pick([pick([4,5,6,8,9,10,12,15]),pick([1,2,3,4,5])]));
//@st
SING['square metres of spread']='square metre of spread';
const DV_r32nav2=(v,u)=>{ if(!v||!Number.isFinite(v.p)||!Number.isFinite(v.q)||!(v.p>0)||!(v.q>=1)) return false;
  const BA={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const m=/^([a-z-]+)(.*)$/.exec(String(u||'')); let P=null; if(m) for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]]){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BA[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000;
  if(!isFinite(v.p/v.q)) return false; const B=BigInt; for(let E=BA[P.b][1];E>=BA[P.b][0];E-=3){ const k=P.e-E+1; let n=B(Math.round(v.p)), d=B(v.q); if(k>=0) n*=B(10)**B(k); else d*=B(10)**B(-k); if(n%d===B(0)){ const t=n/d; if(t>=B(10)&&t<B(10000)) return true; } } return false; };
const V_r32nav2=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!DV_r32nav2(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const rt_r32nav2=v=>{ const s=x=>{ const r=Math.round(Math.sqrt(x)); return r*r===x?r:null; }, a=s(v.p), b=s(v.q); return a&&b?Q(a,b):null; };
/* sea-spectrum: the area of the spectrum to the design height, 4√m₀ */
const HS_r32nav2=(x,r)=>V_r32nav2(qm(Q(4),r),'metres',[[qm(Q(4),x),'the area is taken as the height, with no root'],[r,'the four spread widths are forgotten'],[qm(Q(2),r),'two spread widths are taken']]);
T('32·nav2.hs','32·nav2','square metres of spread','metres','the sea-spectrum technique',
  (q,c)=>{ if(c&&c.chain&&c.chain.length&&/32·nav2\.spread/.test(String(c.chain[c.chain.length-1].s&&c.chain[c.chain.length-1].s.id))) return null; const r=rt_r32nav2(q.v); if(!r||qf(r)>5) return null; return DV_r32nav2(qm(Q(4),r),'metres')&&HS_r32nav2(q.v,r).length===3?{}:null; },
  ()=>'that is the area of a sea spectrum, the spread of the surface about its mean; the design height, the mean of the highest third, is four times the square root of the area: find it in metres',
  (p,x)=>qm(Q(4),rt_r32nav2(x)),
  (p,x)=>HS_r32nav2(x,rt_r32nav2(x)));
/* sea-spectrum: a design height back to the area of its spectrum, (H_s/4)² */
const SP_r32nav2=x=>{ const r=qm(qd(x,Q(4)),qd(x,Q(4))); return V_r32nav2(r,'square metres of spread',[[qd(x,Q(4)),'the quarter is not squared'],[qm(qd(x,Q(2)),qd(x,Q(2))),'the height is halved, not quartered, before squaring'],[qd(qm(x,x),Q(4)),'only the height is squared, the four is not'],[qm(x,x),'the four is left out'],[qd(x,Q(16)),'the height is divided by four squared, not squared itself']]); };
T('32·nav2.spread','32·nav2','metres','square metres of spread','the sea-spectrum technique',
  (q,c)=>{ if(c&&c.chain&&c.chain.length&&/32·nav2\.hs/.test(String(c.chain[c.chain.length-1].s&&c.chain[c.chain.length-1].s.id))) return null; if(qf(q.v)<1/2||qf(q.v)>16) return null; return DV_r32nav2(qm(qd(q.v,Q(4)),qd(q.v,Q(4))),'square metres of spread')&&SP_r32nav2(q.v).length===3?{}:null; },
  ()=>'that is the design height of a sea, four times the square root of its spectrum’s area: find the area of the spectrum, in square metres of spread',
  (p,x)=>qm(qd(x,Q(4)),qd(x,Q(4))),
  (p,x)=>SP_r32nav2(x));
/* ship-response: a band's area of sea to the area of heave, × gain² */
const HV_r32nav2=(x,g)=>V_r32nav2(qm(x,qm(g,g)),'square metres of spread',[[qm(x,g),'the gain is not squared'],[qd(x,qm(g,g)),'the area is divided by the gain squared'],[x,'the ship is taken to heave with every wave']]);
T('32·nav2.heave','32·nav2','square metres of spread','square metres of spread','the ship-response technique',
  q=>{ const G=[[1,5],[1,3],[1,2],[2,3],[3,4]].filter(g=>DV_r32nav2(qm(q.v,qm(Q(g[0],g[1]),Q(g[0],g[1]))),'square metres of spread')&&HV_r32nav2(q.v,Q(g[0],g[1])).length===3), H=G.filter(g=>{ const r=rt_r32nav2(qm(q.v,qm(Q(g[0],g[1]),Q(g[0],g[1])))); return r&&DV_r32nav2(qm(Q(4),r),'metres'); }), g=pk(H.length?H:G); return g?{a:g[0],b:g[1]}:null; },
  p=>'that is the area of the sea spectrum in a band of periods, and a hull heaves '+qs(Q(p.a,p.b))+' of a metre for each metre of wave there; each turning’s energy is multiplied by the gain squared: find the area of the heave spectrum in that band, in square metres of spread',
  (p,x)=>qm(x,qm(Q(p.a,p.b),Q(p.a,p.b))),
  (p,x)=>HV_r32nav2(x,Q(p.a,p.b)));
/* rogue-height: a design height to the height one wave in N passes, H_s√(½ ln N) */
const RG_r32nav2=(x,L)=>{ const k=L===8?Q(2):Q(3,2), h=L===8?Q(4):Q(9,4); return V_r32nav2(qm(x,k),'metres',[[qm(x,h),'the square root is not taken'],[qm(x,qd(k,Q(2))),'the outline is given, half the height'],[qm(x,qm(h,Q(2))),'the half under the root is left out, and no root taken']]); };
T('32·nav2.rogue','32·nav2','metres','metres','the rogue-height technique',
  q=>{ if(qf(q.v)<1/2||qf(q.v)>20) return null; const L=pk([8,9].filter(L=>DV_r32nav2(qm(q.v,L===8?Q(2):Q(3,2)),'metres')&&RG_r32nav2(q.v,L).length===3)); return L?{L}:null; },
  p=>'that is the design height of a steady sea; a wave height h is passed with chance e^(−2h²/H_s²), so one wave in N passes H_s√(½ ln N): find the height passed by one wave in '+(p.L===8?'e⁸, about 2,980':'e^(9/2), about 90')+', in metres',
  (p,x)=>qm(x,p.L===8?Q(2):Q(3,2)),
  (p,x)=>RG_r32nav2(x,p.L));
/* wind-forecast: the outline speed of the waves grown to the run time, the run over the speed */
const RT_r32nav2=(x,F)=>{ const r=qd(Q(F*1000),qm(x,Q(3600))); return V_r32nav2(r,'hours',[[qd(Q(F*1000),x),'the seconds are not changed to hours'],[qd(Q(F*1000),qm(x,Q(60))),'the seconds are changed to minutes only'],[qd(r,Q(2)),'the run is taken as half its length']]); };
T('32·nav2.runtime','32·nav2','metres a second','hours','the wind-forecast technique',
  (q,c)=>{ if(qf(q.v)<1||qf(q.v)>25) return null; const F=pk([10,20,36,50,72,100].filter(F=>DV_r32nav2(qd(Q(F*1000),qm(q.v,Q(3600))),'hours')&&RT_r32nav2(q.v,F).length===3)); return F?{F}:null; },
  p=>'that is the outline speed of the waves a steady wind is growing over a run of '+p.F+' km of open water; their energy crosses the run at that speed: find the run time in hours',
  (p,x)=>qd(Q(p.F*1000),qm(x,Q(3600))),
  (p,x)=>RT_r32nav2(x,p.F));
/* swell-clock: the hours over which the swell's peak frequency rose Δf to the hours since the storm sent it, span × f/Δf */
const SC_r32nav2=(x,f,d)=>V_r32nav2(qm(x,Q(f,d)),'hours',[[qm(x,Q(d,f)),'the rise and the frequency are swapped'],[qm(x,Q(f+d,d)),'the frequency at the end of the record is used'],[qa(qm(x,Q(f,d)),qn(x)),'the record’s span is taken off']]);
T('32·nav2.storm','32·nav2','hours','hours','the swell-clock technique',
  q=>{ if(qf(q.v)<1||qf(q.v)>96) return null; const c=pk([[50,20],[40,10],[60,20],[50,25],[30,10]].filter(([f,d])=>DV_r32nav2(qm(q.v,Q(f,d)),'hours')&&SC_r32nav2(q.v,f,d).length===3)); return c?{f:c[0],d:c[1]}:null; },
  p=>'that is how long a buoy watched a far storm’s swell while its peak frequency rose from '+(p.f/1000).toFixed(3)+' Hz by '+(p.d/1000).toFixed(3)+' Hz; the frequency rises in a straight line from nought at the hour the storm sent it: find the hours from the storm to the start of the watch',
  (p,x)=>qm(x,Q(p.f,p.d)),
  (p,x)=>SC_r32nav2(x,p.f,p.d));
/* echo-wave: a shore radar's wavelength to the length of the sea waves that send it straight back, λ/2 */
const EC_r32nav2=x=>V_r32nav2(qd(x,Q(2)),'metres',[[x,'the echo waves are taken as long as the radar’s wave'],[qm(x,Q(2)),'twice the wavelength is taken'],[qd(x,Q(4)),'a quarter of the wavelength is taken']]);
T('32·nav2.echo','32·nav2','metres','metres','the echo-wave technique',
  q=>qf(q.v)>=5&&qf(q.v)<=100&&DV_r32nav2(qd(q.v,Q(2)),'metres')&&EC_r32nav2(q.v).length===3?{}:null,
  ()=>'that is the wavelength of a shore radar looking out across the sea; only waves whose crests return echoes that add send it straight back, waves half its wavelength long: find their length in metres',
  (p,x)=>qd(x,Q(2)),
  (p,x)=>EC_r32nav2(x));
//@src
S('32·nav2.s_forecast','32·nav2','square metres of spread','a forecast sea',()=>{ const n=pk([[1,1],[4,1],[9,4],[16,9],[25,4]]), w=pk(WHO); return {v:Q(n[0],n[1]),story:w+' reads tomorrow’s sea forecast for a harbour mouth at '+AT()+': a spectrum with an area of '+qs(Q(n[0],n[1]))+' square metre'+(n[0]<=n[1]?'':'s')+'.'}; });
S('32·nav2.s_buoy','32·nav2','square metres of spread','a buoy record',()=>{ const n=pk([[1,4],[1,1],[9,4],[4,1],[9,1]]), w=pk(WHO); return {v:Q(n[0],n[1]),story:w+' reads a wave buoy’s twenty minutes at '+AT()+': its spectrum has an area of '+qs(Q(n[0],n[1]))+' square metre'+(n[0]<=n[1]?'':'s')+'.'}; });
S('32·nav2.s_swell','32·nav2','hours','a long swell',()=>{ const n=pk([12,24,36,48]), w=pk(WHO); return {v:Q(n),story:w+' watches a long low swell on a buoy far from any wind at '+AT()+' for '+n+' hours.'}; });
S('32·nav2.s_grow','32·nav2','metres a second','waves growing',()=>{ const n=pk([4,5,6,8,10]), w=pk(WHO); return {v:Q(n),story:w+' works out at '+AT()+' that the waves a steady wind is growing carry their energy at '+n+' metres a second.'}; });
S('32·nav2.s_radar','32·nav2','metres','a shore radar',()=>{ const n=pk([10,20,24,30,50]), w=pk(WHO); return {v:Q(n),story:w+' sets up a shore radar at '+AT()+' with a wavelength of '+n+' metres.'}; });
