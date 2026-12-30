/* 43·crypt4 What Other Locks Can Be Built on a Clock? (cryptography). Techniques: three-pass, sealed-squarings, small-primes,
   exponent-lock, check-value, name-lock, straight-equation. No amount with a unit on the page, so no stations and no sources: number
   links on the clock hours the page works with. Numbers only from the page or said as cases: undos on the clock of p − 1 (5 · 9 and
   7 · 19 are 1 on the clock of 22); c = 10 · 22 = 220, 2¹⁰ ≡ 144 on it, n = 253; small primes 2 · 3 · 5 · 7 = 210 picked by bits;
   counts added on the clock of a small prime r; Randy’s lock on the clock of 23 changed by doubling; t + a/t on the clock of 77 with
   a = 23, the centre's root 10.
   No link: the straight-equation technique solves for a matrix up to a multiple, and nothing in it comes out as one number in hand. */
//@nl
const W_r43crypt4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const Z_r43crypt4=(r,c)=>r&&r.p>0&&r.q>=1&&r.q<=12&&r.p<=999&&W_r43crypt4(r,c).length===3?r:null;
const G_r43crypt4=(a,b)=>b?G_r43crypt4(b,a%b):a;
const I_r43crypt4=(a,m)=>{ a=((a%m)+m)%m; for(let i=1;i<m;i++) if(a*i%m===1) return i; return null; };
const M_r43crypt4=(b,e,m)=>{ let r=1%m; b%=m; for(let i=0;i<e;i++) r=r*b%m; return r; };
/* three-pass: the undo of a padlock power is taken on the clock of p − 1 */
const C_r43crypt4un=(a,p,u)=>[['the undo is taken on the clock of '+p+', not of '+(p-1),I_r43crypt4(a,p)],['the undo is made to give −1, not 1',p-1-u],['the power is cut on the clock of '+(p-1)+' and taken as its own undo',a%(p-1)]];
nl('43·crypt4.undo',{cite:'the three-pass technique',mk:()=>({p:pick([23,11,31,29])}),
  say:(p,x,nm)=>'on the prime clock of '+p.p+', a padlock power equal to '+nm+' shares nothing with '+(p.p-1)+'; give its undo, the smallest whole number above 0 that takes the padlock off again',
  f:(x,p)=>{ const a=wh(x); if(a===null||a<2||a>999||G_r43crypt4(a,p.p-1)!==1||a%(p.p-1)===1) return null; return Z_r43crypt4(Q(I_r43crypt4(a,p.p-1)),C_r43crypt4un(a,p.p,I_r43crypt4(a,p.p-1))); },
  w:(x,p)=>{ const a=wh(x), u=I_r43crypt4(a,p.p-1); return W_r43crypt4(Q(u),C_r43crypt4un(a,p.p,u)); },
  ln:(x,p,r)=>qs(x)+' · '+r+' ≡ 1 on the clock of '+(p.p-1)+', so the undo = '+r});
/* sealed-squarings: the maker cuts 2ᵗ on the clock of the count of units c = (p − 1)(q − 1) */
const C_r43crypt4ct=(t,c,n)=>[['2 is multiplied by t, not raised to it',2*t%c],['2ᵗ is cut on the clock of n, not of the count of units',M_r43crypt4(2,t,n)],['t is squared, not 2 raised to t',t*t%c]];
nl('43·crypt4.cut',{cite:'the sealed-squarings technique',mk:()=>pick([{p:11,q:23},{p:7,q:11},{p:5,q:13},{p:13,q:17},{p:3,q:11}]),
  say:(p,x,nm)=>'a key is sealed on the clock of '+(p.p*p.q)+' = '+p.p+' × '+p.q+' behind 2 raised to 2 to a power equal to '+nm+'; give the exponent its maker uses, 2 to that power cut on the clock of the count of units ('+(p.p-1)+') × ('+(p.q-1)+') = '+((p.p-1)*(p.q-1)),
  f:(x,p)=>{ const t=wh(x), c=(p.p-1)*(p.q-1); if(t===null||t<3||t>99) return null; const r=M_r43crypt4(2,t,c); return r?Z_r43crypt4(Q(r),C_r43crypt4ct(t,c,p.p*p.q)):null; },
  w:(x,p)=>{ const t=wh(x), c=(p.p-1)*(p.q-1); return W_r43crypt4(Q(M_r43crypt4(2,t,c)),C_r43crypt4ct(t,c,p.p*p.q)); },
  ln:(x,p,r)=>'2 to the '+qs(x)+' on the clock of '+((p.p-1)*(p.q-1))+' = '+r});
/* small-primes: a row of bits picks small primes 2, 3, 5, 7 for a product read back by trial division */
const R_r43crypt4=(b,ps)=>ps.reduce((a,p,i)=>(b>>i)&1?a*p:a,1);
const C_r43crypt4bt=b=>[['the picked primes are added, not multiplied',[2,3,5,7].reduce((a,p,i)=>(b>>i)&1?a+p:a,0)],['the bits are read the other way round, the lowest for 7',R_r43crypt4(b,[7,5,3,2])],['the bits picked are counted, not their primes',[0,1,2,3].reduce((a,i)=>a+((b>>i)&1),0)],['the row is read as a power of 2',Math.pow(2,b)]];
nl('43·crypt4.bits',{cite:'the small-primes technique',mk:()=>({}),
  say:(p,x,nm)=>'a row of four bits, read in twos as a number equal to '+nm+', picks the small primes of a product, the lowest bit for 2, then 3, 5 and 7; give the product the holder reads back by trial division',
  f:x=>{ const b=wh(x); return b!==null&&b>=3&&b<=15&&(b&(b-1))!==0?Z_r43crypt4(Q(R_r43crypt4(b,[2,3,5,7])),C_r43crypt4bt(b)):null; },
  w:x=>W_r43crypt4(Q(R_r43crypt4(wh(x),[2,3,5,7])),C_r43crypt4bt(wh(x))),
  ln:(x,p,r)=>qs(x)+' in twos is '+wh(x).toString(2)+': the product of its primes = '+r});
/* exponent-lock: the product of two locks opens to the sum of the counts on the clock of r */
const C_r43crypt4sm=(a,b,r)=>[['the sum is not cut on the clock of '+r,a+b],['the counts are multiplied, as the locks are',a*b%r],['one count is taken from the other',(a-b+r)%r],['only one lock is opened',a]];
nl('43·crypt4.sum',{cite:'the exponent-lock technique',mk:()=>{ const r=pick([5,7,11,13]); return {r,b:rint(1,r-1)}; },
  say:(p,x,nm)=>'two counts, one equal to '+nm+' and the other '+p.b+', are locked in the exponent with the small prime r = '+p.r+', and the two locks are multiplied without being opened; give the count the product opens to',
  f:(x,p)=>{ const a=wh(x); if(a===null||a<1||a>=p.r) return null; const s=(a+p.b)%p.r; return s?Z_r43crypt4(Q(s),C_r43crypt4sm(a,p.b,p.r)):null; },
  w:(x,p)=>W_r43crypt4(Q((wh(x)+p.b)%p.r),C_r43crypt4sm(wh(x),p.b,p.r)),
  ln:(x,p,r)=>qs(x)+' + '+p.b+' on the clock of '+p.r+' = '+r});
/* check-value: without a check, a listener who multiplies the second number by t makes the holder read t times the note */
const C_r43crypt4ch=(m,t)=>[['the change is taken to do nothing to the note',m],['the product is not cut on the clock of 23',m*t],['t is added to the note, not multiplied in',m+t],['the note is raised to t',M_r43crypt4(m,t,23)]];
nl('43·crypt4.change',{cite:'the check-value technique',mk:()=>({t:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a note equal to '+nm+' is locked on the clock of 23 as (gᵏ, m · Aᵏ) with no check value, and a listener multiplies the second number by '+p.t+'; give the note the holder reads when she opens it',
  f:(x,p)=>{ const m=wh(x); return m!==null&&m>=1&&m<=22?Z_r43crypt4(Q(m*p.t%23),C_r43crypt4ch(m,p.t)):null; },
  w:(x,p)=>W_r43crypt4(Q(wh(x)*p.t%23),C_r43crypt4ch(wh(x),p.t)),
  ln:(x,p,r)=>p.t+' · '+qs(x)+' on the clock of 23 = '+r});
/* name-lock: a bit is sent as s = t + a/t on the clock of 77, with a = 23 */
const C_r43crypt4nm=t=>{ const u=I_r43crypt4(t,77); return [['a is multiplied by t, not divided',(t+23*t)%77],['t itself is left out of the sum',23*u%77],['the centre’s root 10 is used in place of a',(t+10*u)%77],['the sum is not cut on the clock of 77',t+23*u]]; };
nl('43·crypt4.name',{cite:'the name-lock technique',mk:()=>({}),
  say:(p,x,nm)=>'a name’s hour on the clock of 77 is a = 23, and a sender picks t equal to '+nm+', with the pair sign of her bit; give the value s = t + a/t she sends, on the clock of 77',
  f:x=>{ const t=wh(x); if(t===null||t<2||t>76||G_r43crypt4(t,77)!==1) return null; return Z_r43crypt4(Q((t+23*I_r43crypt4(t,77))%77),C_r43crypt4nm(t)); },
  w:x=>{ const t=wh(x); return W_r43crypt4(Q((t+23*I_r43crypt4(t,77))%77),C_r43crypt4nm(t)); },
  ln:(x,p,r)=>'1/'+qs(x)+' ≡ '+I_r43crypt4(wh(x),77)+': '+qs(x)+' + 23 · '+I_r43crypt4(wh(x),77)+' on the clock of 77 = '+r});
sd('43·crypt4.hours','43·crypt4','padlock powers, counts and hours',()=>pick([pick([3,5,7,9,13,17,19]),pick([2,3,4,5,6]),pick([5,6,7,9,10,11,12,13,14]),pick([3,5,6,7,9,10,11,13,14,15]),pick([6,8,10,12,20])]));
