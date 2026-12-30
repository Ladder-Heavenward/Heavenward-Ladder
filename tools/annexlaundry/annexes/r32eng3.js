/* 32·eng3 How Do We Make a Wave Leave? (engineering, rung 32). Techniques: wavelength, ringing-length, matching, leaving.
   Numbers only from the page: λ = v/f, light 3 × 10⁸ m/s, sound in air 343 m/s; sending resistance of a short centre-fed wire about
   200 (L/λ)² ohms; share sent = R_send ÷ (R_send + R_loss); half a wave rings, a quarter over ground, cut 0.95 of the length; a pipe
   rings at v/2L; a rim path against the wavelength (343 Hz has λ = 1 m); strength per area falls as one over the square of the distance.
   Rates, lengths and losses are cases. The matching link works on the rim path in wavelengths; a horn’s mouth needs a diameter of
   λ/π, never exact, so it has no link. */
//@nl
const W_r32eng3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r32eng3=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* wavelength: a short centre-fed wire’s sending resistance, 200 (L/λ)² ohms */
nl('32·eng3.rsend',{cite:'the wavelength technique',mk:()=>({}),
  say:(p,x,nm)=>'a centre-fed wire is '+nm+' of a wavelength long, much shorter than the wave; give its sending resistance in ohms, about 200 (L/λ)²',
  f:x=>{ if(!(x.p>0)||x.p*4>x.q) return null; const r=qm(Q(200),qm(x,x)); return OK_r32eng3(r)?r:null; },
  w:x=>W_r32eng3(qm(Q(200),qm(x,x)),[['the length is not squared',qm(Q(200),x)],['the 200 is left off',qm(x,x)],['the half-wave rod’s 73 ohms is used',Q(73)],['the length is doubled, not squared',qm(Q(400),x)]]),
  ln:(x,p,r)=>'200 × ('+qs(x)+')² = '+r});
/* leaving: the share of the power fed that leaves, R_send ÷ (R_send + R_loss) */
nl('32·eng3.share',{cite:'the leaving technique',mk:()=>({k:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'a sender has a sending resistance of '+nm+' ohms against a loss resistance of '+p.k+' ohm'+(p.k===1?'':'s')+' in its wire and ground: give the share of the power fed that leaves as a wave',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qd(x,qa(x,Q(p.k))); return OK_r32eng3(r)?r:null; },
  w:(x,p)=>W_r32eng3(qd(x,qa(x,Q(p.k))),[['the share that heats the wire is given',qd(Q(p.k),qa(x,Q(p.k)))],['the sending resistance is divided by the loss alone',qd(x,Q(p.k))],['the loss is taken to be nothing, so all of it leaves',Q(1)]]),
  ln:(x,p,r)=>qs(x)+' ÷ ('+qs(x)+' + '+p.k+') = '+r});
/* leaving: far off the power spreads over a sphere, so strength per area goes as 1/r² */
nl('32·eng3.far',{cite:'the leaving technique',mk:()=>({k:pick([2,3,2,10])}),
  say:(p,x,nm)=>'far from a sender its wave carries '+nm+' units of power per area; give the power per area '+p.k+' times as far away, where the same power is spread over a sphere',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qd(x,Q(p.k*p.k)); return OK_r32eng3(r)?r:null; },
  w:(x,p)=>W_r32eng3(qd(x,Q(p.k*p.k)),[['the strength is divided by the distance, not its square',qd(x,Q(p.k))],['the strength is divided by the cube',qd(x,Q(p.k*p.k*p.k))],['the strength is taken to stay the same',x]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.k+'² = '+r});
/* matching: a cone’s rim path in wavelengths, at rates whose wavelength in air (343 m/s) is ½, ¼ or 1/10 m */
const RM_r32eng3=[[686,Q(1,2)],[1372,Q(1,4)],[3430,Q(1,10)]];
nl('32·eng3.rim',{cite:'the matching technique',mk:()=>{ const c=pick(RM_r32eng3); return {f:c[0],l:c[1]}; },
  say:(p,x,nm)=>'a bare cone plays '+p.f.toLocaleString('en-US')+' turns a second, so with sound at 343 m/s its wavelength is '+qs(p.l)+' m; the path round its rim from front to back is '+nm+' m: give that path in wavelengths, which says how nearly the back wave cancels the front',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qd(x,p.l); return OK_r32eng3(r)?r:null; },
  w:(x,p)=>W_r32eng3(qd(x,p.l),[['the path is multiplied by the wavelength',qm(x,p.l)],['the metres are taken as wavelengths',x],['the path is halved, as for a trip out and back',qd(x,qm(p.l,Q(2)))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(p.l)+' = '+r});
sd('32·eng3.seed','32·eng3','lengths in wavelengths, resistances and strengths',()=>pick([pick([Q(1,10),Q(1,20),Q(1,5),Q(1,30),Q(1,40)]),pick([2,4,8,36,73,72]),pick([Q(1,10),Q(1,5),Q(1,4),Q(1,2)])]));
//@st
const DV_r32eng3=(v,u)=>{ if(!v||!Number.isFinite(v.p)||!Number.isFinite(v.q)||!(v.p>0)||!(v.q>=1)) return false; const R={hertz:[0,9],metres:[-9,3],seconds:[-9,0],ohms:[-3,9],watts:[-9,9]}[u];
  if(!R) return v.q<=12&&v.p<=60000; for(let E=R[1];E>=R[0];E-=3){ const k=1-E; let n=BigInt(Math.round(v.p)), d=BigInt(v.q); if(k>=0) n*=BigInt(10)**BigInt(k); else d*=BigInt(10)**BigInt(-k); if(n%d===BigInt(0)){ const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } } return false; };
const V_r32eng3=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!DV_r32eng3(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* wavelength: hertz to metres, λ = v/f, a radio wave at 300,000,000 m/s or sound in air at 343 m/s */
const WW_r32eng3=(x,v)=>V_r32eng3(qd(Q(v),x),'metres',[[qd(Q(v),qm(x,Q(2))),'the half-wave rod’s length is given, not the wave’s'],[qd(Q(v),qm(x,Q(4))),'a quarter wave is given'],[qd(x,Q(v)),'the rate is divided by the speed'],[qd(Q(v),qm(x,Q(1000))),'the rate is read as kilohertz']]);
T('32·eng3.wave','32·eng3','hertz','metres','the wavelength technique',
  (q,c)=>{ const f=qf(q.v), v=f>=100000?300000000:f>=20&&f<=20000?343:null; return v&&DV_r32eng3(qd(Q(v),q.v),'metres')&&WW_r32eng3(q.v,v).length===3?{v}:null; },
  p=>'that is the rate at which a '+(p.v===343?'loudspeaker cone shakes the air, and sound runs at 343 metres a second':'transmitter shakes the charges in a wire, and the radio wave runs at three hundred million metres a second')+'; the crests lie the speed over the rate apart: find the wavelength in metres',
  (p,x)=>qd(Q(p.v),x),
  (p,x)=>WW_r32eng3(x,p.v));
/* ringing-length: metres of wavelength to metres of rod: half a wave, a quarter over ground, or half a wave cut to 0.95 */
const RG_r32eng3=[[Q(1,2),'a rod fed at its middle, which rings at half a wave'],[Q(1,4),'a mast over a ground that stands in for its other half, which rings at a quarter wave'],[Q(19,40),'a rod fed at its middle and cut to 0.95 of half a wave, because the field bulges past its ends']];
const GW_r32eng3=(x,k)=>V_r32eng3(qm(x,k),'metres',[[x,'the rod is cut a whole wave long'],[qm(x,qe(k,Q(1,4))?Q(1,2):Q(1,4)),qe(k,Q(1,4))?'the ground is forgotten, so half a wave is cut':'a quarter wave is cut, as over a ground'],[qm(x,Q(2)),'the trip out and back is taken as two waves'],[qm(x,Q(1,2)),'the rod is cut to exactly half a wave, not a little short']]);
T('32·eng3.ring','32·eng3','metres','metres','the ringing-length technique',
  q=>{ const c=pk(RG_r32eng3.filter(c=>DV_r32eng3(qm(q.v,c[0]),'metres')&&GW_r32eng3(q.v,c[0]).length===3)); return c?{k:c[0],t:c[1]}:null; },
  p=>'that is the wavelength an aerial must send; it is '+p.t+': find the length to cut in metres',
  (p,x)=>qm(x,p.k),
  (p,x)=>GW_r32eng3(x,p.k));
/* ringing-length: an open pipe L long rings when the trip out and back is one wave, f = v/2L with sound at 343 m/s */
const PW_r32eng3=x=>V_r32eng3(qd(Q(343,2),x),'hertz',[[qd(Q(343),x),'the pipe is taken as one whole wave'],[qd(Q(343,4),x),'a quarter wave is used, as for a pipe closed at one end'],[qd(qm(x,Q(2)),Q(343)),'the length is divided by the speed'],[qm(Q(686),x),'the speed is multiplied by twice the length'],[qm(Q(343,2),x),'the speed over 2 is multiplied by the length'],[qd(Q(686),x),'the twice is put on top: 2v/L']]);
T('32·eng3.pipe','32·eng3','metres','hertz','the ringing-length technique',
  (q,c)=>qf(q.v)<=20&&DV_r32eng3(qd(Q(343,2),q.v),'hertz')&&PW_r32eng3(q.v).length===3?{}:null,
  ()=>'that is the length of an organ pipe open at both ends; it rings when the trip out and back, twice its length, is one wave, so with sound at 343 m/s it sounds v/2L: find its rate in hertz',
  (p,x)=>qd(Q(343,2),x),
  (p,x)=>PW_r32eng3(x));
/* wavelength: metres of a centre-fed wire to ohms of sending resistance, 200 (L/λ)² */
const SW_r32eng3=(x,l)=>{ const t=qd(x,Q(l)); return V_r32eng3(qm(Q(200),qm(t,t)),'ohms',[[qm(Q(200),t),'the length in wavelengths is not squared'],[Q(73),'the half-wave rod’s 73 ohms is used'],[qm(t,t),'the 200 is left off'],[qm(Q(200),qm(x,x)),'the length in metres is squared, not in wavelengths']]); };
T('32·eng3.send','32·eng3','metres','ohms','the wavelength technique',
  (q,c)=>{ const l=pk([30,60,150,300,600,3000].filter(l=>qf(q.v)*10<=l&&DV_r32eng3(qm(Q(200),qm(qd(q.v,Q(l)),qd(q.v,Q(l)))),'ohms')&&SW_r32eng3(q.v,l).length===3)); return l?{l}:null; },
  p=>'that is the length of a centre-fed wire sending a wave '+p.l.toLocaleString('en-US')+' m long, much shorter than the wave; its sending resistance is about 200 (L/λ)² ohms: find it in ohms',
  (p,x)=>{ const t=qd(x,Q(p.l)); return qm(Q(200),qm(t,t)); },
  (p,x)=>SW_r32eng3(x,p.l));
//@src
S('32·eng3.s_station','32·eng3','hertz','a radio station’s rate',()=>{ const n=pk([500000,1000000,2000000,10000000,100000000]), w=pk(WHO); return {v:Q(n),story:w+' reads the licence of a radio station at '+AT()+': it sends at '+(n>=1000000?(n/1000000)+' million':(n/1000)+' thousand')+' turns a second.'}; });
S('32·eng3.s_wire','32·eng3','metres','a wire for an aerial',()=>{ const n=pk([3,6,10,15,20,30]), w=pk(WHO); return {v:Q(n),story:w+' strings a wire for an aerial at '+AT()+': it is '+n+' metres long.'}; });
S('32·eng3.s_pipe','32·eng3','metres','an organ pipe',()=>{ const n=pk([[1,2],[1,4],[7,4],[7,2],[7,1]]), w=pk(WHO); return {v:Q(n[0],n[1]),story:w+' measures an open organ pipe at '+AT()+': it is '+qs(Q(n[0],n[1]))+' metre'+(n[0]===n[1]?'':'s')+' long.'}; });
