/* 19·crypt2 Can a Turning Wheel Give Every Letter a New Alphabet? (cryptography, rung 19). Techniques: cylinder, known-cylinder,
   slide-back, stepping, self-shuffling, loop-length, catalogue, habit. No amount with a unit on the page, so no stations and no
   sources: number links on the counts the page works with. Numbers only from the page: 6 wheels in 6! = 720 orders; letters numbered
   round a 26-letter alphabet, slid back by their place t counting from 0; three wheels stepping like a mileage counter repeat after
   26 × 26 × 26 = 17,576; a relabelled shuffle keeps its loop lengths (3, 2 and 1 for six letters; 12, 12, 1 and 1 for 26); a hurried
   clerk sends from the offset letters or a step or two on, a few dozen settings in place of 17,576. Smaller alphabets and wheel
   counts are made-up cases.
   No link: known-cylinder (the row counts are read off a table of wheels, not worked out); self-shuffling (its key count, 26!
   squared, is far past what a card can show); catalogue (6 × 17,576 = 105,456 entries, past the card's five figures). */
//@nl
const W3_r19crypt2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OKN_r19crypt2=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* cylinder: n wheels on one spindle can stand in n! orders, counting by stages */
nl('19·crypt2.orders',{cite:'the cylinder technique',mk:()=>({}),
  say:(p,x,nm)=>'a cylinder holds '+nm+' different wheels on one spindle, and its key is their order; give how many orders there are',
  f:x=>{ const n=wh(x); if(n===null||n<2||n>6) return null; let f=1; for(let i=2;i<=n;i++) f*=i; return Q(f); },
  w:x=>{ const n=wh(x); let f=1; for(let i=2;i<=n;i++) f*=i; return W3_r19crypt2(Q(f),[['any wheel is allowed at any place, repeats too',Math.pow(n,n)],['the choices at the stages are added, not multiplied',n*(n+1)/2],['only the first two stages are counted',n*(n-1)],['the wheels are squared',n*n]]); },
  ln:(x,p,r)=>{ const n=wh(x); const a=[]; for(let i=n;i>=1;i--) a.push(i); return qs(x)+'! = '+a.join(' · ')+' = '+r; }});
/* slide-back: a secret letter at place t, slid back by t round the 26 letters */
nl('19·crypt2.slide',{cite:'the slide-back technique',mk:()=>({t:rint(1,12)}),
  say:(p,x,nm)=>'a wheel that steps one place a letter locks the letter at place '+p.t+', counting from 0, and the secret letter there stands '+nm+' places after A (A = 0, Z = 25); slide it back by its place, round the alphabet, and give the letter number that the one fixed shuffle sent',
  f:(x,p)=>{ const c=wh(x); if(c===null||c<1||c>25) return null; const r=((c-p.t)%26+26)%26; return r>0?Q(r):null; },
  w:(x,p)=>{ const c=wh(x); return W3_r19crypt2(Q(((c-p.t)%26+26)%26),[['it is slid forward, not back',(c+p.t)%26],['the places are counted from 1',((c-p.t-1)%26+26)%26],['the place is ignored, as if the wheel stood still',c],['it is slid back twice its place',((c-2*p.t)%52+52)%26]]); },
  ln:(x,p,r)=>'('+qs(x)+' − '+p.t+') round 26 = '+r});
/* stepping: w wheels of n letters stepping like a mileage counter repeat after n to the power w */
nl('19·crypt2.period',{cite:'the stepping technique',mk:()=>({w:pick([2,3])}),
  say:(p,x,nm)=>'a machine has '+p.w+' wheels of '+nm+' letters each, stepping like a mileage counter, the fast one every letter; give after how many letters every alphabet repeats',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<3) return null; const r=Math.pow(n,p.w); return r<=999?Q(r):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r19crypt2(Q(Math.pow(n,p.w)),[['the sizes are added, not multiplied',p.w*n],['only the fast wheel is counted',n],['the slow wheel is forgotten',Math.pow(n,p.w-1)],['the last setting is not counted',Math.pow(n,p.w)-1]]); },
  ln:(x,p,r)=>Array(p.w).fill(qs(x)).join(' × ')+' = '+r});
/* loop-length: relabelling keeps the loop lengths, so the last loop is what the others leave */
nl('19·crypt2.loops',{cite:'the loop-length technique',mk:()=>({n:pick([6,8,10,12,26,26]),a:pick([1,2,3])}),
  say:(p,x,nm)=>'a shuffle of '+p.n+' letters has one loop holding '+nm+' of them, one holding '+p.a+', and all the other letters in one more loop; it is relabelled by another shuffle: give the length of that last loop after relabelling',
  f:(x,p)=>{ const k=wh(x); return k!==null&&k>=1&&p.n-k-p.a>=1?Q(p.n-k-p.a):null; },
  w:(x,p)=>{ const k=wh(x); return W3_r19crypt2(Q(p.n-k-p.a),[['the loop of '+p.a+' is forgotten',p.n-k],['the loops given are added',k+p.a],['the relabelling is taken to join all the letters in one loop',p.n],['the first loop is forgotten',p.n-p.a]]); },
  ln:(x,p,r)=>'lengths kept: '+p.n+' − '+qs(x)+' − '+p.a+' = '+r});
/* habit: each wheel left at its offset letter or up to s steps on gives (s + 1) to the power of the wheels */
nl('19·crypt2.near',{cite:'the habit technique',mk:()=>({s:pick([1,2])}),
  say:(p,x,nm)=>'a hurried clerk leaves each of '+nm+' wheels at its offset letter or up to '+p.s+' '+(p.s===1?'step':'steps')+' on; give how many settings to try first',
  f:(x,p)=>{ const w=wh(x); if(w===null||w<2||w>6) return null; const r=Math.pow(p.s+1,w); return r<=999?Q(r):null; },
  w:(x,p)=>{ const w=wh(x); return W3_r19crypt2(Q(Math.pow(p.s+1,w)),[['the offset letter itself is left out',Math.pow(p.s,w)],['steps back are counted too',Math.pow(2*p.s+1,w)],['the wheels’ choices are added, not multiplied',(p.s+1)*w],['the steps are counted once for all the wheels',p.s+w]]); },
  ln:(x,p,r)=>(p.s+1)+' choices a wheel, '+qs(x)+' wheels: '+Array(wh(x)).fill(p.s+1).join(' × ')+' = '+r});
sd('19·crypt2.counts','19·crypt2','counts of wheels, letters and places',()=>pick([2,3,4,5,6,7,8,9,10,12,13,20,25]));
