/* 5·eng33 How Is a Field Kept Out? (engineering, rung 5). Techniques: path, screen, field-shell, balanced-pair.
   Numbers only from the page: voice 10 mV, hum 2 mV, hum over voice 1/5, twice as far side by side 4 mV; a wave's speed
   300,000,000 m/s, wavelength = speed over turns a second, holes under a tenth of it; air lengths shell 1, inside 50, inside share
   1/51, two shells multiply; voice ±5 mV, hum 2 mV, B taking 1.9 leaves 0.1. Other frequencies, ratios and match shares are stated cases.
   No new units. All techniques linked. */
//@nl
const W_r05eng33=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||qe(q,r)||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OK_r05eng33=v=>v&&v.p>0&&v.p<=999&&v.q<=12?v:null;
/* path: stray pickup is judged as pickup over signal */
nl('5·eng33.ratio',{cite:'the path technique',mk:()=>({v:pick([5,10,20])}),
  say:(p,x,nm)=>'a stray hum of '+nm+' mV rides on a voice of '+p.v+' mV in the same lead; give the hum over the voice, the measure a pickup is judged by',
  f:(x,p)=>qpos(x)&&x.q<=12&&qlt(x,Q(p.v*4))?OK_r05eng33(qd(x,Q(p.v))):null,
  w:(x,p)=>W_r05eng33(qd(x,Q(p.v)),[['the voice is put over the hum',qd(Q(p.v),x)],['the hum is taken alone, not against the signal',x],['the hum is put over voice and hum together',qd(x,qa(x,Q(p.v)))]]),
  ln:(x,p,r)=>'hum ÷ voice = '+qs(x)+' ÷ '+p.v+' = '+r});
/* field-shell: the field splits between shell and inside in inverse proportion to their air lengths */
nl('5·eng33.inside',{cite:'the field-shell technique',mk:()=>({}),
  say:(p,x,nm)=>'the space inside a soft-iron shell has an air length '+nm+' times the shell’s own, and the field splits between them in inverse proportion to their air lengths; give the share of the field left inside',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=11?Q(1,n+1):null; },
  w:x=>{ const n=x.p; return W_r05eng33(Q(1,n+1),[['the shell’s own part is left out of the total',Q(1,n)],['the shell’s share is given, not the inside’s',Q(n,n+1)],['the share is turned upside down',Q(n+1)],['the field is taken to split evenly',Q(1,2)],['one shell is counted twice, as if nested',Q(1,(n+1)*(n+1))]]); },
  ln:(x,p,r)=>'inside share = (1/'+qs(x)+') ÷ (1 + 1/'+qs(x)+') = 1 ÷ ('+qs(x)+' + 1) = '+r});
/* field-shell: nested shells multiply their shares */
nl('5·eng33.nest',{cite:'the field-shell technique',mk:()=>({}),
  say:(p,x,nm)=>'one soft-iron shell leaves '+nm+' of a field inside, and a second shell like it is nested inside the first with a gap between; give the share left inside both',
  f:x=>qpos(x)&&qlt(x,Q(1))?OK_r05eng33(qm(x,x)):null,
  w:x=>W_r05eng33(qm(x,x),[['the second shell is taken to do nothing more',x],['the shares are added, not multiplied',qa(x,x)],['the share is halved, as if two shells split it',qd(x,Q(2))],['the shell’s share is squared, not the inside’s',qm(qsub(Q(1),x),qsub(Q(1),x))]]),
  ln:(x,p,r)=>'shares multiply: '+qs(x)+' × '+qs(x)+' = '+r});
sd('5·eng33.counts','5·eng33','hums, air-length ratios and shares',()=>pick([1,2,3,4,5,9,10,11,Q(1,2),Q(1,3)]));
//@st
const V_r05eng33=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SUB_r05eng33=(a,b)=>qa(a,qm(b,Q(-1)));
/* screen: megahertz to metres of wavelength, the speed 300 million metres a second over the turns each second */
T('5·eng33.wave','5·eng33','megahertz','metres','the screen technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; if(qf(q.v)<1) return null; const v=qd(Q(300),q.v); return nice(v)&&qf(v)>=0.01&&qf(v)<=300?{}:null; },
  ()=>'that is how many millions of times a second a wave turns, and it travels at 300 million metres a second; its length is its speed over its turns each second: find the wavelength in metres',
  (p,x)=>qd(Q(300),x),
  (p,x)=>V_r05eng33(qd(Q(300),x),[[qd(x,Q(300)),'the turns are put over the speed'],[qm(x,Q(300)),'the speed is multiplied by the turns'],[qd(Q(30),x),'a nought is lost from the speed']]));
/* screen: metres of wavelength to millimetres of the largest hole, a tenth of it */
T('5·eng33.hole','5·eng33','metres','millimetres','the screen technique',
  (q,c)=>q.v.p>0&&qf(q.v)>=0.01&&qf(q.v)<=99&&nice(qm(q.v,Q(100)))?{}:null,
  ()=>'that is the length of a wave a metal screen must keep out, and a common rule keeps every hole and every slot, measured along its longest side, under a tenth of it: find the largest hole in millimetres',
  (p,x)=>qm(x,Q(100)),
  (p,x)=>V_r05eng33(qm(x,Q(100)),[[qm(x,Q(1000)),'the tenth is forgotten'],[qd(x,Q(10)),'the metres are not turned into millimetres'],[qm(x,Q(10000)),'the length is multiplied by ten, not divided']]));
/* path: millivolts of hum to millivolts when the run side by side changes k times, in proportion */
T('5·eng33.run','5·eng33','millivolts','millivolts','the path technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; if(qf(q.v)>500) return null; const k=pk([[Q(2),'twice'],[Q(3),'three times'],[Q(1,2),'half']].filter(([k])=>nice(qm(q.v,k)))); return k?{k:k[0],t:k[1]}:null; },
  p=>'that is the hum a lead picks up from a mains cable it runs beside, and it is laid again to run beside it '+p.t+' as far, the pickup growing in proportion to the length side by side: find the new hum in millivolts',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r05eng33(qm(x,p.k),[[qd(x,p.k),'the hum is taken to go the other way with the length'],[qm(x,qm(p.k,p.k)),'the change in length is squared'],[x,'the length side by side is taken not to matter']]));
/* balanced-pair: millivolts of hum in one wire to millivolts left in the difference when the other wire takes a share r of it */
T('5·eng33.pair','5·eng33','millivolts','millivolts','the balanced-pair technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; if(qf(q.v)>500) return null; const r=pk([Q(19,20),Q(9,10),Q(4,5),Q(3,4)].filter(r=>nice(qm(q.v,SUB_r05eng33(Q(1),r))))); return r?{r}:null; },
  p=>'that is the hum a stray field pushes into one wire of a balanced pair; the other wire, not quite matched, takes '+qs(p.r)+' of it, and the amplifier reads only the difference: find the hum left, in millivolts',
  (p,x)=>qm(x,SUB_r05eng33(Q(1),p.r)),
  (p,x)=>V_r05eng33(qm(x,SUB_r05eng33(Q(1),p.r)),[[x,'the hum is taken not to cancel at all'],[qm(x,p.r),'the other wire’s hum is read, not the difference'],[qm(x,qa(Q(1),p.r)),'the two hums are added, not taken apart']]));
//@src
S('5·eng33.s_hum','5·eng33','millivolts','a hum on a lead',()=>{ const n=pk([1,2,3,4,5,10]), w=pk(WHO); return {v:Q(n),story:w+' hears a hum on a long microphone lead at '+AT()+' and measures it: '+n+' millivolts.'}; });
S('5·eng33.s_phone','5·eng33','megahertz','a phone’s band',()=>{ const n=pk([600,750,900,1200,1500]), w=pk(WHO); return {v:Q(n),story:w+' looks up the band a phone sends on at '+AT()+': '+n.toLocaleString('en-US')+' megahertz.'}; });
S('5·eng33.s_radio','5·eng33','megahertz','a radio’s frequency',()=>{ const n=pk([100,150,300,600,1000,1500,3000]), w=pk(WHO); return {v:Q(n),story:w+' reads off the back of a radio at '+AT()+' that it sends at '+n.toLocaleString('en-US')+' megahertz.'}; });
