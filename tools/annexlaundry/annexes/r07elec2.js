/* 7·elec2 How Does a Small Current Switch a Large One? (electrical engineering). Techniques: two-circuit, pull-in, contact-rating,
   holding, contact-logic, click-time, ladder. Already in the web: 7·elec2.pull (pull-in, ohms to volts), 7·elec2.chain (click-time,
   relays to milliseconds), 7·elec2.s_chain, ckt.relay. Added here: the coil's power, the gain of power steered over coil power, the
   most clicks a second, and side-by-side contacts counted over coil settings.
   Numbers only from the page: a coil of 240 Ω pulling in at 1/20 A, 9 V giving 3/80 A; the coil takes 3/5 W; a 12 V motor at 30 A,
   360 W, six hundred times; about 1/100 s a click, 50 full clicks a second; coils of 400 Ω at 3/100 A, 1/2 W, 24 V at 10 A
   (standing questions). Other coil resistances, currents and times are teaching cases.
   No link: two-circuit and holding say what crosses and what stays, not an amount; the ladder technique reads lines as statements. */
//@nl
const W3_r07elec2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>=0?Q(v):null):v; if(!q||Math.abs(q.p)>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* contact-logic: n coils each work one contact, the contacts side by side; current passes in every setting of the coils but all off */
nl('7·elec2.side',{cite:'the contact-logic technique',mk:()=>({}),
  say:(p,x,nm)=>'a lamp is fed through '+nm+' relay contacts joined side by side, each closed by its own coil; each coil is on or off, so the coils have 2 to the power '+nm+' settings: give in how many of them current passes',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=9?Q(Math.pow(2,n)-1):null; },
  w:x=>{ const n=wh(x); return n===null?[]:W3_r07elec2(Q(Math.pow(2,n)-1),[['the setting with every coil off is counted too',Math.pow(2,n)],['side by side is read as a row, which passes only when every coil is on',1],['only the settings with one coil on are counted',n],['the settings are counted as twice the coils',2*n]]); },
  ln:(x,p,r)=>'every setting but all off: 2^'+qs(x)+' − 1 = '+r});
sd('7·elec2.coils','7·elec2','counts of relay coils',()=>pick([2,3,4,5,6]));
//@st
const D3_r07elec2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p/v.q>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SB_r07elec2=(a,b)=>qa(a,qm(b,Q(-1)));
/* pull-in: amps of pull-in current to the watts the coil takes, I²R */
T('7·elec2.coilw','7·elec2','amps','watts','the pull-in technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>10) return null; const R=pk([2,3,4,5,6,10,12,20,24,40,100,200,240,400,500].filter(R=>{ const v=qm(qm(q.v,q.v),Q(R)); return nice(v)&&qf(v)>=1/20&&qf(v)<=200; })); return R?{R}:null; },
  p=>'that is the pull-in current of a relay, or of a large one for motor currents, whose coil has a resistance of '+p.R+' ohms; at pull-in the voltage across the coil is the current times its resistance, and the power it takes is that voltage times the current: find the power the coil takes in watts',
  (p,x)=>qm(qm(x,x),Q(p.R)),
  (p,x)=>D3_r07elec2(qm(qm(x,x),Q(p.R)),[[qm(x,Q(p.R)),'the voltage across the coil is given, not the power'],[qm(qm(x,Q(2)),Q(p.R)),'the current is doubled, not squared'],[qm(x,Q(p.R*p.R)),'the resistance is squared, not the current'],[qm(x,x),'the resistance is left out']]));
/* contact-rating: watts steered by the contacts to the gain over the coil's power, in times */
T('7·elec2.gain','7·elec2','watts','times','the contact-rating technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const k=pk([[Q(1,2),'half a watt'],[Q(3,5),'three fifths of a watt'],[Q(1,5),'a fifth of a watt'],[Q(2),'2 watts']].filter(([k])=>{ const v=qd(q.v,k); return nice(v)&&qf(v)>=2&&qf(v)<=5000; })); return k?{k:k[0],w:k[1]}:null; },
  p=>'that is the power a relay’s contacts steer to a load, from the load’s own battery, and the relay’s coil takes '+p.w+'; the power steered over the power the coil takes says how much the relay gains: find the gain, in times',
  (p,x)=>qd(x,p.k),
  (p,x)=>D3_r07elec2(qd(x,p.k),[[qm(x,p.k),'the two powers are multiplied'],[SB_r07elec2(x,p.k),'the coil’s power is taken away, not divided into the steered power'],[qd(p.k,x),'the fraction is turned upside down'],[x,'the relay is taken to supply the power it steers']]));
/* click-time: milliseconds to close (and as long to open) to the most full clicks a second, in hertz */
T('7·elec2.clicks','7·elec2','milliseconds','hertz','the click-time technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)<2||qf(q.v)>100) return null; const v=qd(Q(500),q.v); return nice(v)?{}:null; },
  ()=>'that is the time a relay takes to close, and it takes as long again to open; a full click is a close and an open, and a relay can switch no more often than its closing and opening times allow: find the most full clicks it can finish in a second, in hertz',
  (p,x)=>qd(Q(500),x),
  (p,x)=>D3_r07elec2(qd(Q(500),x),[[qd(Q(1000),x),'the opening time is forgotten'],[qd(Q(1),qm(x,Q(2))),'the milliseconds are taken as seconds'],[qm(x,Q(2)),'the time of one full click is given, not the clicks a second'],[qd(Q(250),x),'the click is counted twice over']]));
//@src
S('7·elec2.s_pull','7·elec2','amps','a relay’s printed pull-in current',()=>{ const v=pk([Q(1,20),Q(1,10),Q(1,25),Q(3,100),Q(1,40),Q(1,50)]), w=pk(WHO); return {v,story:w+' reads the pull-in current printed on a small relay at '+AT()+': '+qs(v)+' of an amp.'}; });
S('7·elec2.s_click','7·elec2','milliseconds','a relay’s closing time',()=>{ const n=pk([5,8,10,10,20,25]), w=pk(WHO); return {v:Q(n),story:w+' times a small relay closing at '+AT()+': it takes '+n+' milliseconds.'}; });
