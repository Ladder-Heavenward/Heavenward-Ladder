/* 41·crypt3 Can Light Carry a Key No One Can Copy? (cryptography). Techniques: sift, spoil, sample, squeeze, shared-source.
   Numbers only from the page: about half the rounds kept; a read-and-resend listener spoils a quarter of the kept rounds she read,
   fewer in proportion when she reads fewer; a sample of 1000 with 31 mismatches; t bits known, a margin of some tens of bits,
   the advantage halving with every two bits of margin; reading at angles α and β agree with chance cos²(α − β), cos² 45° = ½;
   key bits from equal angles among 0°, 45°, 22.5° at one end and 22.5°, −22.5°, 0° at the other. The other counts are made-up cases.
   No link: the n(1 − 2h(e)) count uses the binary entropy h, which is not exact at the page's error rates. */
//@nl
const W_r41crypt3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* spoil: a listener reading a share s of the photons spoils s/4 of the kept bits */
nl('41·crypt3.spoil',{cite:'the spoil technique',mk:()=>pick([{s:Q(1),sw:'every photon'},{s:Q(1,2),sw:'half the photons'},{s:Q(1,3),sw:'a third of the photons'}]),
  say:(p,x,nm)=>'after sifting, the two ends keep '+nm+' bits, and a listener has read and resent '+p.sw+', tossing for the pair each time; give how many kept bits she spoils on average',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<4) return null; const v=qm(x,qm(p.s,Q(1,4))); return v.q===1&&v.p<=999?v:null; },
  w:(x,p)=>W_r41crypt3(qm(x,qm(p.s,Q(1,4))),[['the wrong-pair half is taken as all spoiled, forgetting the receiver’s coin',qm(x,qm(p.s,Q(1,2)))],['every bit she reads is taken as spoiled',qm(x,p.s)],['the share she read is left out',qm(x,Q(1,4))],['the chances are taken as a half of a half of a half',qm(x,qm(p.s,Q(1,8)))]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.s)+' × ½ × ½ = '+r});
/* sample: mismatches in a sample of 1000, as a percent error rate */
nl('41·crypt3.rate',{cite:'the sample technique',mk:()=>({}),
  say:(p,x,nm)=>'a sample of 1000 kept bits is said aloud, and '+nm+' of them do not match; give the error rate as a percent',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=500?Q(n,10):null; },
  w:x=>{ const n=wh(x); return n===null?[]:W_r41crypt3(Q(n,10),[['the mismatches are taken as the percent',n],['the rate is found in a hundred, not a thousand',Q(n,100)],['the mismatches are doubled, one for each end',Q(n,5)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ 1000 × 100 = '+r+' percent'});
/* squeeze: the advantage left halves with every two bits of margin */
nl('41·crypt3.margin',{cite:'the squeeze technique',mk:()=>({}),
  say:(p,x,nm)=>'a key is squeezed with a margin of '+nm+' bits below what the listener cannot know; give how many times her advantage has been halved',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n%2===0&&n<=400?Q(n/2):null; },
  w:x=>{ const n=wh(x); return n===null?[]:W_r41crypt3(Q(n/2),[['each bit of margin is taken to halve it',n],['each bit of margin is taken to halve it twice',2*n],['the halvings are counted from 2, one short',n/2-1]]); },
  ln:(x,p,r)=>'2^(−'+qs(x)+'/2): '+r+' halvings'});
/* shared-source: two photons read at angles apart agree with chance cos² of the angle between */
nl('41·crypt3.agree',{cite:'the shared-source technique',mk:()=>pick([{d:30,c:Q(3,4)},{d:45,c:Q(1,2)},{d:60,c:Q(1,4)}]),
  say:(p,x,nm)=>'the two photons of each of '+nm+' pairs in Φ are read at angles '+p.d+'° apart, and they agree with chance cos² of the angle between; give how many pairs agree, on average',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<4) return null; const v=qm(x,p.c); return v.q===1&&v.p<=999?v:null; },
  w:(x,p)=>W_r41crypt3(qm(x,p.c),[['the chance of disagreeing, sin², is used',qm(x,qa(Q(1),qn(p.c)))],['each reading is taken as a coin whatever the angle',qm(x,Q(1,2))],['the readings are taken always to agree, as at equal angles',x],['the angle is taken as a share of 90°',qm(x,Q(p.d,90))],['the angle is taken as a share of 180°',qm(x,Q(p.d,180))]]),
  ln:(x,p,r)=>qs(x)+' × cos²('+p.d+'°) = '+qs(x)+' × '+qs(p.c)+' = '+r});
/* shared-source: equal angles among three at each end, 0°, 45°, 22.5° and 22.5°, −22.5°, 0°: two pairs of nine */
nl('41·crypt3.equal',{cite:'the shared-source technique',mk:()=>({}),
  say:(p,x,nm)=>'over '+nm+' pairs from a shared source, one end reads at 0°, 45° or 22.5° and the other at 22.5°, −22.5° or 0°, each picked at random; give how many rounds have equal angles and give key bits, on average',
  f:x=>{ const n=wh(x); return n!==null&&n>=9&&n%9===0&&n<=999?Q(2*n/9):null; },
  w:x=>{ const n=wh(x); return n===null?[]:W_r41crypt3(Q(2*n/9),[['one angle in three is taken to match, as with three to each',n/3],['only one shared angle is counted',n/9],['half the rounds are taken, as in the two-pair method',n%2===0?n/2:null],['the check rounds are counted instead',4*n/9]]); },
  ln:(x,p,r)=>'2 equal pairs of 3 × 3: '+qs(x)+' × 2/9 = '+r});
sd('41·crypt3.counts','41·crypt3','kept bits, mismatches and margins',()=>pick([pick([12,24,36,48,60,120,400]),pick([18,27,36,90]),pick([20,31,40,64])]));
//@st
const qsub_r41crypt3=(a,b)=>qa(a,qn(b));
const OK_r41crypt3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!nice(v)||v.p/v.q>99999) return false; const T=BigInt(10);
  for(let E=-12;E<=12;E+=3){ const k=1-E; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; };
const V_r41crypt3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r41crypt3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* sift: bits sent as photons to bits kept, about half, where the pairs match */
T('41·crypt3.sift','41·crypt3','bits','bits','the sift technique',
  q=>{ if(q.v.q!==1||q.v.p<8||q.v.p%4) return null; const r=qm(q.v,Q(1,2)); return OK_r41crypt3(r)&&V_r41crypt3(r,[[q.v,''],[qm(q.v,Q(3,4)),''],[qm(q.v,Q(1,4)),'']]).length===3?{}:null; },
  ()=>'that is how many bits were sent as single photons, each in one of two pairs of directions picked at random and read in a pair picked at random, and only the rounds where the pairs match are kept: find the bits kept, on average',
  (p,x)=>qm(x,Q(1,2)),
  (p,x)=>V_r41crypt3(qm(x,Q(1,2)),[[x,'every round is kept'],[qm(x,Q(3,4)),'the unmatched rounds are kept for the half of them that come out right anyway'],[qm(x,Q(1,4)),'both pairs are taken to need to be the straight pair']]));
/* sample: the kept bits less the sample said aloud and thrown away */
T('41·crypt3.rest','41·crypt3','bits','bits','the sample technique',
  (q,c)=>{ if(q.v.q!==1) return null; const s=pk([100,200,500,1000].filter(s=>q.v.p>=3*s&&q.v.p<=9000&&OK_r41crypt3(Q(q.v.p-s))&&V_r41crypt3(Q(q.v.p-s),[[q.v,''],[Q(q.v.p-2*s),''],[Q(s),''],[Q(q.v.p+s),'']]).length===3)); return s?{s}:null; },
  p=>'that is how many sifted bits the two ends hold; a random sample of '+p.s.toLocaleString('en-US')+' of them is said aloud on the phone to count mismatches and then thrown away: find the bits left secret',
  (p,x)=>qsub_r41crypt3(x,Q(p.s)),
  (p,x)=>V_r41crypt3(qsub_r41crypt3(x,Q(p.s)),[[x,'the sample is kept, since it was only compared'],[qsub_r41crypt3(x,Q(2*p.s)),'the sample is taken out once for each end'],[Q(p.s),'the sample is given'],[qa(x,Q(p.s)),'the sample is added on']]),{par:1});
/* squeeze: an n-bit key, t bits' worth possibly known, squeezed to n − t − margin */
T('41·crypt3.squeeze','41·crypt3','bits','bits','the squeeze technique',
  (q,c)=>{ if(q.v.q!==1) return null; const m=pk([[20,40],[30,60],[50,40],[100,30],[200,60]].filter(([t,g])=>q.v.p>2*(t+g)&&q.v.p<=9000&&OK_r41crypt3(Q(q.v.p-t-g))&&V_r41crypt3(Q(q.v.p-t-g),[[Q(q.v.p-t),''],[Q(q.v.p-g),''],[Q(q.v.p-t+g),''],[Q(q.v.p-2*t-g),'']]).length===3)); return m?{t:m[0],g:m[1]}:null; },
  p=>'that is the length of a key the two ends now share, of which the listener may know at most '+p.t+' bits’ worth, and they squeeze it by a random public grid leaving a margin of '+p.g+' bits: find the new key’s length in bits',
  (p,x)=>qsub_r41crypt3(x,Q(p.t+p.g)),
  (p,x)=>V_r41crypt3(qsub_r41crypt3(x,Q(p.t+p.g)),[[qsub_r41crypt3(x,Q(p.t)),'no margin is left'],[qsub_r41crypt3(x,Q(p.g)),'what the listener knows is not taken off'],[qa(qsub_r41crypt3(x,Q(p.t)),Q(p.g)),'the margin is added, not taken off'],[qsub_r41crypt3(x,Q(2*p.t+p.g)),'her bits are taken off once for each end']]),{par:1});
//@src
S('41·crypt3.s_photons','41·crypt3','bits','photons down a fibre',()=>{ const n=pk([400,800,1200,2000,4000,8000]), w=pk(WHO); return {v:Q(n),story:w+' sends bits as single photons down a fibre from '+AT()+': '+n.toLocaleString('en-US')+' of them.'}; });
