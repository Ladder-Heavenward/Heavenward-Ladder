/* 43·crypt7 Can a Key Be Held by Many and Opened by Some? (cryptography). Techniques: remainder-share, refresh-and-rule, dispersal,
   grid-key, re-lock, shared-unlock, one-of-a-list, shared-signature, blind-signature, blind-and-checked. No amount with a unit on the
   page, so no stations and no sources: number links on the clock hours and counts the page works with. Numbers only from the page or
   said as cases: shares on the clocks of 11, 13 and 17 (100 ≡ 1, 9, 15), joined on the clock of 143; each manager sends a share of 0
   to every other; space 5 × 1/3 = 5/3 archives; the grid (5 3; 3 11) on the clock of 17 with gᵢ = (1, i); r ≡ b · a⁻¹ on the clock of
   11 (7 · 4 ≡ 6); weights 3/2 ≡ 7 and −1/2 ≡ 5 at 0 for the hours 1 and 3; Δ = n! (3! = 6); blinding by rᵉ, here on a made-up small
   clock of 77 = 7 × 11 with e = 7 (count of units 60); r⁻¹ taken on the clock of 11 powers (3 · 4 ≡ 1).
   No link: the one-of-a-list technique runs a ring of fingerprints, and gives no count to work. */
//@nl
const W_r43crypt7=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const Z_r43crypt7=(r,c)=>r&&r.p>0&&r.q>=1&&r.q<=12&&r.p<=999&&W_r43crypt7(r,c).length===3?r:null;
const G_r43crypt7=(a,b)=>b?G_r43crypt7(b,a%b):a;
const I_r43crypt7=(a,m)=>{ a=((a%m)+m)%m; for(let i=1;i<m;i++) if(a*i%m===1) return i; return null; };
const M_r43crypt7=(b,e,m)=>{ let r=1%m; b%=m; for(let i=0;i<e;i++) r=r*b%m; return r; };
/* remainder-share: a holder's share is y on her own clock */
const C_r43crypt7sh=(y,c)=>[['the number of times round is given, not the remainder',Math.floor(y/c)],['the remainder is counted back from the clock',c-y%c],['the clock is taken one short',y%(c-1)]];
nl('43·crypt7.share',{cite:'the remainder-share technique',mk:()=>({c:pick([11,13,17])}),
  say:(p,x,nm)=>'a number y equal to '+nm+' is shared among holders, each getting its remainder on her own clock; give the share of the holder on the clock of '+p.c,
  f:(x,p)=>{ const y=wh(x); if(y===null||y<=2*p.c||y>999||y%p.c===0) return null; return Z_r43crypt7(Q(y%p.c),C_r43crypt7sh(y,p.c)); },
  w:(x,p)=>W_r43crypt7(Q(wh(x)%p.c),C_r43crypt7sh(wh(x),p.c)),
  ln:(x,p,r)=>qs(x)+' on the clock of '+p.c+' = '+r});
/* remainder-share: two shares on the clocks of 11 and 13 join by the remainder technique on the clock of 143 */
const J_r43crypt7=(a,b)=>{ for(let y=0;y<143;y++) if(y%11===a&&y%13===b) return y; return null; };
const C_r43crypt7rb=(a,b)=>[['the two shares are added',a+b],['the shares are set side by side as places, 13 to a place',a*13+b],['the shares are set side by side the other way, 11 to a place',b*11+a],['the clocks are swapped',J_r43crypt7(b%11,a)]];
nl('43·crypt7.join',{cite:'the remainder-share technique',mk:()=>({a:rint(1,10)}),
  say:(p,x,nm)=>'two holders put their shares together: '+p.a+' on the clock of 11, and a share equal to '+nm+' on the clock of 13; give the number y below 11 · 13 = 143 that they put back',
  f:(x,p)=>{ const b=wh(x); if(b===null||b<1||b>12) return null; const y=J_r43crypt7(p.a,b); return y?Z_r43crypt7(Q(y),C_r43crypt7rb(p.a,b)):null; },
  w:(x,p)=>W_r43crypt7(Q(J_r43crypt7(p.a,wh(x))),C_r43crypt7rb(p.a,wh(x))),
  ln:(x,p,r)=>'y ≡ '+p.a+' (11), y ≡ '+qs(x)+' (13): y = '+r});
/* refresh-and-rule: each of n holders sends a share of 0 to every other holder */
const C_r43crypt7rn=n=>[['each holder is counted as sending to herself too',n*n],['each pair is counted once, not one value each way',n*(n-1)/2],['one value is counted for each holder',n]];
nl('43·crypt7.renew',{cite:'the refresh-and-rule technique',mk:()=>({}),
  say:(p,x,nm)=>'shares held by managers, as many as '+nm+', are renewed: each deals a curve whose value at 0 is 0 and sends every other manager its value at her hour; give how many values are sent in all',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=31?Z_r43crypt7(Q(n*(n-1)),C_r43crypt7rn(n)):null; },
  w:x=>W_r43crypt7(Q(wh(x)*(wh(x)-1)),C_r43crypt7rn(wh(x))),
  ln:(x,p,r)=>qs(x)+' · ('+qs(x)+' − 1) = '+r});
/* dispersal: n pieces, any k rebuild, take n/k files of space */
const C_r43crypt7sp=(n,k)=>[['a whole copy is counted on every drive',n],['the pieces that may fail are put on top',Q(n-k,k)],['the fraction is turned over',Q(k,n)]];
nl('43·crypt7.space',{cite:'the dispersal technique',mk:()=>({k:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a file is dispersed over drives, as many as '+nm+', so that any '+p.k+' of them rebuild it; give the space all the pieces take together, counted in files',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>p.k&&n<=60?Z_r43crypt7(Q(n,p.k),C_r43crypt7sp(n,p.k)):null; },
  w:(x,p)=>W_r43crypt7(Q(wh(x),p.k),C_r43crypt7sp(wh(x),p.k)),
  ln:(x,p,r)=>qs(x)+' × 1/'+p.k+' = '+r});
/* grid-key: K = gᵢᵀ D gⱼ with D = (5 3; 3 11) on the clock of 17 and g = (1, i) */
const C_r43crypt7gk=(i,j)=>[['the key is not cut on the clock of 17',5+3*(i+j)+11*i*j],['the off-diagonal 3s are left out',(5+11*i*j)%17],['the off-diagonal 3 is counted once, not for both hours',(5+3*i+11*i*j)%17]];
nl('43·crypt7.grid',{cite:'the grid-key technique',mk:()=>({j:rint(1,9)}),
  say:(p,x,nm)=>'stations are dealt rows from the secret grid (5 3; 3 11) on the clock of 17 with printed lists gᵢ = (1, i); give the key between station '+p.j+' and the station whose number is equal to '+nm,
  f:(x,p)=>{ const i=wh(x); if(i===null||i<1||i>40||i===p.j) return null; const K=(5+3*(i+p.j)+11*i*p.j)%17; return K?Z_r43crypt7(Q(K),C_r43crypt7gk(i,p.j)):null; },
  w:(x,p)=>W_r43crypt7(Q((5+3*(wh(x)+p.j)+11*wh(x)*p.j)%17),C_r43crypt7gk(wh(x),p.j)),
  ln:(x,p,r)=>'5 + 3 · ('+qs(x)+' + '+p.j+') + 11 · '+qs(x)+' · '+p.j+' on the clock of 17 = '+r});
/* re-lock: the re-key r ≡ b · a⁻¹ on the clock of 11 */
const C_r43crypt7rk=(b,a)=>[['the old key is multiplied in, not undone',b*a%11],['the old key is taken away, not undone',(b-a+11)%11],['the re-key is turned round, a over b',a*I_r43crypt7(b,11)%11],['the undo is taken on the clock of 23, not of 11',b*I_r43crypt7(a,23)%23]];
nl('43·crypt7.rekey',{cite:'the re-lock technique',mk:()=>({a:pick([2,3,4,5,6,7,8,9,10])}),
  say:(p,x,nm)=>'on the clock of 23, where g = 2 has 11 powers, mail locked for the holder of the secret '+p.a+' is to be re-locked for the holder of a secret equal to '+nm+'; give the re-key r ≡ b · a⁻¹ on the clock of 11',
  f:(x,p)=>{ const b=wh(x); if(b===null||b<1||b%11===0||b>999) return null; const r=(b%11)*I_r43crypt7(p.a,11)%11; return r&&b%11!==p.a?Z_r43crypt7(Q(r),C_r43crypt7rk(b%11,p.a)):null; },
  w:(x,p)=>W_r43crypt7(Q((wh(x)%11)*I_r43crypt7(p.a,11)%11),C_r43crypt7rk(wh(x)%11,p.a)),
  ln:(x,p,r)=>qs(x)+' · '+I_r43crypt7(p.a,11)+' on the clock of 11 = '+r});
/* shared-unlock: the weight at 0 of hour i, with hour j, is j/(j − i) on the clock of 11 */
const C_r43crypt7wt=(i,j)=>[['the other holder’s weight is given',(i*I_r43crypt7(i-j,11))%11],['the weight is turned upside down',((j-i+11)%11)*I_r43crypt7(j,11)%11],['the two hours are taken the wrong way round in the bottom',(j*I_r43crypt7(i-j,11))%11]];
nl('43·crypt7.weight',{cite:'the shared-unlock technique',mk:()=>({j:rint(1,10)}),
  say:(p,x,nm)=>'two holders join their partial powers, one at the hour '+p.j+' and one at an hour equal to '+nm+' on the clock of 11; give the weight at 0 of the second holder, j/(j − i) with i her hour and j = '+p.j+', on the clock of 11',
  f:(x,p)=>{ const i=wh(x); if(i===null||i<1||i>10||i===p.j) return null; const w=p.j*I_r43crypt7(p.j-i,11)%11; return w?Z_r43crypt7(Q(w),C_r43crypt7wt(i,p.j)):null; },
  w:(x,p)=>W_r43crypt7(Q(p.j*I_r43crypt7(p.j-wh(x),11)%11),C_r43crypt7wt(wh(x),p.j)),
  ln:(x,p,r)=>p.j+' ÷ ('+p.j+' − '+qs(x)+') on the clock of 11 = '+r});
/* shared-signature: weights are made whole by Δ = n! */
const C_r43crypt7dl=n=>[['n is squared, not taken to its factorial',n*n],['2 is raised to n',Math.pow(2,n)],['the last factor, n itself, is left out',[1,1,2,6,24,120,720][n-1]],['the pairs among n are counted',n*(n-1)/2]];
nl('43·crypt7.delta',{cite:'the shared-signature technique',mk:()=>({}),
  say:(p,x,nm)=>'a home key is split on a curve of whole numbers among holders, as many as '+nm+', and every weight at 0 is multiplied by Δ = n! to make it whole; give Δ',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=6?Z_r43crypt7(Q([1,1,2,6,24,120,720][n]),C_r43crypt7dl(n)):null; },
  w:x=>W_r43crypt7(Q([1,1,2,6,24,120,720][wh(x)]),C_r43crypt7dl(wh(x))),
  ln:(x,p,r)=>qs(x)+'! = '+r});
/* blind-signature: a coin m is blinded as m · rᵉ on the clock of n, here 77 with e = 7 */
const C_r43crypt7bl=(m,r)=>[['the coin is multiplied by r, not by r to the e',m*r%77],['r to the e is added, not multiplied',(m+M_r43crypt7(r,7,77))%77],['the coin is raised to e as well',M_r43crypt7(m*r,7,77)],['the product is not cut on the clock of 77',m*M_r43crypt7(r,7,77)]];
nl('43·crypt7.blind',{cite:'the blind-signature technique',mk:()=>({r:pick([2,3,4,5,6,8,10])}),
  say:(p,x,nm)=>'a bank signs with a printed key e = 7 on a small clock of 77 = 7 × 11, and a coin equal to '+nm+' is to be signed blind with r = '+p.r+'; give the hour sent to the bank, m · rᵉ on the clock of 77',
  f:(x,p)=>{ const m=wh(x); if(m===null||m<2||m>76||G_r43crypt7(m,77)!==1) return null; return Z_r43crypt7(Q(m*M_r43crypt7(p.r,7,77)%77),C_r43crypt7bl(m,p.r)); },
  w:(x,p)=>W_r43crypt7(Q(wh(x)*M_r43crypt7(p.r,7,77)%77),C_r43crypt7bl(wh(x),p.r)),
  ln:(x,p,r)=>p.r+' to the 7 ≡ '+M_r43crypt7(p.r,7,77)+': '+qs(x)+' · '+M_r43crypt7(p.r,7,77)+' on the clock of 77 = '+r});
/* blind-and-checked: the client takes r away by raising to r⁻¹ on the clock of 11, the number of powers of 2 on the clock of 23 */
const C_r43crypt7ub=r=>[['the undo is taken on the clock of 23, not of the 11 powers',I_r43crypt7(r,23)],['the undo is made to give −1, not 1',11-I_r43crypt7(r,11)],['r is taken as its own undo',r]];
nl('43·crypt7.unblind',{cite:'the blind-and-checked technique',mk:()=>({}),
  say:(p,x,nm)=>'on the clock of 23, where 2 has 11 powers, a device hides a fingerprint by raising it to r equal to '+nm+' and must take r away from the server’s answer; give the power it raises the answer to, r⁻¹ on the clock of 11',
  f:x=>{ const r=wh(x); return r!==null&&r>=2&&r<=10?Z_r43crypt7(Q(I_r43crypt7(r,11)),C_r43crypt7ub(r)):null; },
  w:x=>W_r43crypt7(Q(I_r43crypt7(wh(x),11)),C_r43crypt7ub(wh(x))),
  ln:(x,p,r)=>qs(x)+' · '+r+' ≡ 1 on the clock of 11, so r⁻¹ = '+r});
sd('43·crypt7.counts','43·crypt7','shares, hours and holders',()=>pick([pick([3,4,5,6,7,9,10]),pick([2,5,7,8,9,10,12]),pick([50,64,98,100,120,140])]));
