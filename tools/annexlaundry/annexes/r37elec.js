/* 37·elec Why Does a Room Change a Song? (electrical, rung 37). Techniques: ringing, level-chain, loudspeaker, howl, soak-and-block.
   Already in the live web: 37·elec.ring (law and walk), .chain (level-chain number link), .speaker and .far (loudspeaker), .mass and
   .lighter (blocking by mass), .soak and .volume (ringing ratios), sources .amp, .wall, .hall, .s_room. Not linked again.
   Numbers only from the page: soaking shares 0.02 tile, 0.05 plaster, 0.3 carpet, 0.7 soft ceiling tiles; the ringing time 0.161 V/A
   and, run backwards, the soaking area 0.161 V/T for a target T (speech about half a second, an orchestra near two); a power ratio in
   decibels is 10 log₁₀ (twice the watts +3 dB, ten times +10); after n trips round the loop a sound’s size is |G|ⁿ times its start.
   Room sizes and loop gains are cases. */
//@nl
const W_r37elec=(r,c)=>{ const o=[]; for(const [why,v0] of c){ const v=typeof v0==='number'?(Number.isInteger(v0)?Q(v0):null):v0; if(!v||!(v.p>0)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const P_r37elec=(g,n)=>{ let r=Q(1); for(let i=0;i<n;i++) r=qm(r,g); return r; };
/* howl: after n trips in step a sound is |G|ⁿ times its start */
nl('37·elec.howl',{cite:'the howl technique',mk:()=>({g:pick([Q(2),Q(3),Q(1,2),Q(3,2)])}),
  say:(p,x,nm)=>'a note goes round a loudspeaker-to-microphone loop whose gain is '+qs(p.g)+' and arrives in step each trip; give its size after '+nm+' trips, against its size at the start',
  f:(x,p)=>{ const n=wh(x); if(!n||n<2||n>10) return null; const r=P_r37elec(p.g,n); return r.p<=999&&r.q<=12?r:null; },
  w:(x,p)=>{ const n=wh(x); return W_r37elec(P_r37elec(p.g,n),[['the gain is multiplied by the trips, not raised to them',qm(p.g,Q(n))],['one trip too few is counted',P_r37elec(p.g,n-1)],['the gain is added on each trip',qa(Q(1),qm(qa(p.g,Q(-1)),Q(n)))],['the size is taken to stay at the start',Q(1)]]); },
  ln:(x,p,r)=>'size = '+qs(p.g)+'^'+qs(x)+' = '+r});
/* loudspeaker: a power ratio of 10ᵏ is 10k dB */
nl('37·elec.tenlog',{cite:'the loudspeaker technique',mk:()=>({}),
  say:(p,x,nm)=>'a loudspeaker is given 10 to the power '+nm+' times the watts it had; power in decibels is 10 log₁₀ of the ratio: give how many decibels louder it plays',
  f:x=>{ const k=wh(x); return k&&k>=1&&k<=12?Q(10*k):null; },
  w:x=>{ const k=wh(x); return W_r37elec(Q(10*k),[['20 log₁₀, the rule for voltages, is used for power',20*k],['the 10 in front of the log is left off',k],['3 dB is counted for each tenfold, as for a doubling',3*k],['the power of ten is taken as the times, 10 to the power k taken as 10k',Math.pow(10,k)]]); },
  ln:(x,p,r)=>'10 log₁₀ 10^'+qs(x)+' = 10 · '+qs(x)+' = '+r+' dB'});
sd('37·elec.loops','37·elec','trips round a loop',()=>pick([2,3,4,5,6]));
sd('37·elec.powers','37·elec','powers of ten in a loudspeaker’s watts',()=>pick([1,2,3,4]));
//@st
const D_r37elec=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q, n=0; if(!isFinite(f)) return false; while(f>=1000&&n<8){ f/=1000; n++; } while(f<1&&n<8){ f*=1000; n++; } return f>=1&&f<1000&&Math.abs(f*10-Math.round(f*10))<1e-6; };
const V_r37elec=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!D_r37elec(v)||!nice(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* ringing: a surface’s area to its soaking area, by its soaking share */
const SH_r37elec=[['carpet',Q(3,10)],['soft ceiling tiles',Q(7,10)],['plaster',Q(1,20)],['tile',Q(1,50)]];
const AW_r37elec=(x,k)=>V_r37elec(qm(x,k),[[x,'the whole area is taken to soak up the sound'],[qm(x,qa(Q(1),qn(k))),'the share sent back is used, not the share soaked up'],[qd(x,k),'the area is divided by the share']]);
T('37·elec.share','37·elec','square metres','square metres','the ringing technique',
  q=>{ const c=pk(SH_r37elec.filter(([n,k])=>qf(q.v)<=2000&&nice(qm(q.v,k))&&D_r37elec(qm(q.v,k))&&AW_r37elec(q.v,k).length===3)); return c?{n:c[0],k:c[1]}:null; },
  p=>'that is the area of a room’s surface laid with '+p.n+', whose soaking share, the share of the sound reaching it that it does not send back, is '+qs(p.k)+': find what it adds to the room’s soaking area, in square metres',
  (p,x)=>qm(x,p.k),
  (p,x)=>AW_r37elec(x,p.k));
/* ringing run backwards: a target ringing time (plain seconds, a quarter to four) to the soaking area needed, 0.161 V ÷ T */
const TW_r37elec=(x,V)=>{ const r=qd(Q(161*V,1000),x); return V_r37elec(r,[[qm(Q(161*V,1000),x),'the volume is multiplied by the time, not divided'],[qd(Q(V),x),'the 0.161 is left out'],[qd(Q(161*V,100),x),'the constant is taken as 1.61'],[qd(Q(4*V,25),x),'the constant is rounded to 0.16']]); };
T('37·elec.target','37·elec','seconds','square metres','the ringing technique',
  (q,c)=>{ if(!(qf(q.v)>=1/4&&qf(q.v)<=4)) return null; const ok=[100,200,500,1000,2000,3000,4000,5000,6000,10000].filter(V=>{ const r=qd(Q(161*V,1000),q.v); return nice(r)&&D_r37elec(r)&&TW_r37elec(q.v,V).length===3; }), wh=ok.filter(V=>qd(Q(161*V,1000),q.v).q===1), V=pk(wh.length?wh:ok); return V?{V}:null; },
  p=>'that is the ringing time wanted in a room of '+p.V.toLocaleString('en-US')+' cubic metres; the ringing technique run backwards gives the soaking area needed as 0.161 times the volume over the time: find it in square metres',
  (p,x)=>qd(Q(161*p.V,1000),x),
  (p,x)=>TW_r37elec(x,p.V));
