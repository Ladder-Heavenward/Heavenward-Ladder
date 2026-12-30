/* 34·phys3 How Do Charges Push and Radiate? (electricity and magnetism, rung 34). Techniques: field-grid, delayed-source,
   surface-push, slow-push, push-back. Numbers only from the page: a radio 30 km from the mast hears the current of 0.1 ms ago,
   light covering three hundred thousand kilometres a second; at v = 0.6c the beam's electrons push apart with 0.8 of the riding
   push (1/γ); the trap's height q²E₀²/(4mω²), about 1.5 eV for the page's calcium ion. Other speeds (4/5, 5/13, 12/13 of c, each
   with an exact γ), distances, fields and paces are cases.
   No link: surface-push (½ε₀E² and 2I/c come out as 4.43 and 9.1, not exact); push-back (τ = 6.26 × 10⁻²⁴ s and the 16 ns fade
   are not exact). */
//@st
const OK_r34phys3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; const f=v.p/v.q; if(!isFinite(f)) return false;
  for(const E of [-9,-6,-3,0,3,6,9]){ const t=f*Math.pow(10,-E); if(t>=1&&t<1000&&Math.abs(t*10-Math.round(t*10))<1e-7) return true; } return false; };
const RAW_r34phys3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; const f=v.p/v.q; return isFinite(f)&&f>=1&&f<1000&&(v.p*10)%v.q===0; };
const V_r34phys3=(r,c,ok)=>{ const o=[]; for(const [v,why] of c){ if(!ok(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* delayed-source: kilometres to the microseconds light takes, 10/3 microseconds a kilometre */
const DW_r34phys3=x=>V_r34phys3(qm(x,Q(10,3)),[[qm(x,Q(20,3)),'the delay is counted out and back, as for an echo'],[qm(x,Q(3,10)),'the distance is multiplied by the speed, not divided'],[qm(x,Q(1,300)),'the kilometres are taken as metres'],[qm(x,Q(10000,3)),'the delay is read in nanoseconds as microseconds']],OK_r34phys3);
T('34·phys3.delay','34·phys3','kilometres','microseconds','the delayed-source technique',
  q=>qf(q.v)<=3000&&OK_r34phys3(qm(q.v,Q(10,3)))&&DW_r34phys3(q.v).length===3?{}:null,
  ()=>'that is the distance from a radio mast to a set; the field at the set now was made by the current in the mast one light-travel-time ago, light covering three hundred thousand kilometres a second: find that delay in microseconds',
  (p,x)=>qm(x,Q(10,3)),
  (p,x)=>DW_r34phys3(x));
/* field-grid: the push between two electrons flying side by side is the riding push over γ */
const GM_r34phys3=[{v:'3/5',g:Q(5,4)},{v:'4/5',g:Q(5,3)},{v:'5/13',g:Q(13,12)},{v:'12/13',g:Q(13,5)}];
const GW_r34phys3=(x,p)=>V_r34phys3(qd(x,p.g),[[qm(x,p.g),'γ multiplies, as for the clocks of the riders seen from the bench'],[qd(x,qm(p.g,p.g)),'E across is taken as E₀, not γE₀, before the pull cancels its share'],[x,'the push is taken to be the same for every observer, the magnetic pull forgotten'],[qa(x,qn(qd(x,p.g))),'the share the pull cancels is given, not the push left']],OK_r34phys3);
T('34·phys3.beam','34·phys3','newtons','newtons','the field-grid technique',
  q=>{ const m=pk(GM_r34phys3.filter(p=>OK_r34phys3(qd(q.v,p.g))&&GW_r34phys3(q.v,p).length===3)); return m?{v:m.v,g:m.g}:null; },
  p=>'that is the electric push between two electrons flying side by side, as felt riding with them; on the bench they fly at '+p.v+' of the speed of light, where γ is '+qs(p.g)+', and their magnetic pull cancels most of the push, leaving the riding push over γ: find the push on the bench in newtons',
  (p,x)=>qd(x,p.g),
  (p,x)=>GW_r34phys3(x,p));
/* slow-push: the trap's average height goes as E₀²/ω² */
const TM_r34phys3=[{k:2,f:1},{k:3,f:1},{k:2,f:0}];
const TF_r34phys3=p=>p.f?Q(p.k*p.k):Q(1,p.k*p.k);
const TW_r34phys3=(x,p)=>V_r34phys3(qm(x,TF_r34phys3(p)),[[qm(x,p.f?Q(p.k):Q(1,p.k)),'the height is taken to go as the '+(p.f?'field':'pace')+', not its square'],[qd(x,TF_r34phys3(p)),p.f?'the field is put below the line, where the pace goes':'the pace is put above the line, where the field goes'],[qm(x,p.f?Q(Math.pow(p.k,4)):Q(1,Math.pow(p.k,4))),'the square is squared again']],RAW_r34phys3);
T('34·phys3.trap','34·phys3','electronvolts','electronvolts','the slow-push technique',
  q=>{ const m=pk(TM_r34phys3.filter(p=>RAW_r34phys3(qm(q.v,TF_r34phys3(p)))&&TW_r34phys3(q.v,p).length===3)); return m?{k:m.k,f:m.f}:null; },
  p=>'that is the depth of the average height that holds an ion in a trap whose field swings fast, a height going as the field’s strength squared over the pace squared; the '+(p.f?'field is made '+(p.k===2?'twice':'three times')+' as strong at the same pace':'pace is made twice as fast at the same field')+': find the new depth in electronvolts',
  (p,x)=>qm(x,TF_r34phys3(p)),
  (p,x)=>TW_r34phys3(x,p));
//@src
S('34·phys3.s_mast','34·phys3','kilometres','a set far from a mast',()=>{ const n=pk([3,15,30,60,90,150]), w=pk(WHO); return {v:Q(n),story:w+' tunes a radio at '+AT()+', '+n+' kilometres from the station’s mast.'}; });
S('34·phys3.s_trap','34·phys3','electronvolts','an ion trap’s depth',()=>{ const n=pk([[Q(3,2),'1.5'],[Q(1),'1'],[Q(2),'2'],[Q(5,2),'2.5']]), w=pk(WHO); return {v:n[0],story:w+' reads the depth of an ion trap’s average height at '+AT()+': '+n[1]+' electronvolts.'}; });
