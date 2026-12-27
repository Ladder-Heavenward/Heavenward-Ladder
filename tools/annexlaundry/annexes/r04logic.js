/* 4·logic How Do You Solve a Puzzle by Crossing Out Cases? (modal logic, rung 4: whole numbers only). Techniques: knowing, repeat,
   product, column, face-count. No amount with a unit on the page, so no stations and no sources: number links only, on the counts the
   page works with: triples of ages with product 36 (eight, sums repeating only at 13), splits of a sum into two numbers each at least 2
   (the sum 17 has seven), splits of a product (52 is 2·26 or 4·13), a column of a letter sum with its carry, and faces on two cubes
   (twelve, six used by 0, 1 and 2). Whole numbers throughout.
   No link: the knowing technique strikes rows by which dots stand alone in their columns, which depends on where the dots lie, not on
   how many there are. */
//@nl
const W_r04logic=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!Number.isInteger(v)||v<1||v>999||(r&&wh(r)===v)||o.some(z=>wh(z[1])===v)) continue; o.push([why,Q(v)]); } return o.slice(0,3); };
/* the unordered triples a ≤ b ≤ c of whole numbers at least 1 with product n */
const TR_r04logic=n=>{ const o=[]; for(let a=1;a*a*a<=n;a++){ if(n%a) continue; const m=n/a; for(let b=a;b*b<=m;b++){ if(m%b===0) o.push([a,b,m/b]); } } return o; };
/* repeat: count the triples with a given product (the listing a “can’t tell” works on) */
nl('4·logic.triples',{cite:'the repeat technique',mk:()=>({}),
  say:(p,x,nm)=>'three ages are whole years, at least 1 each, and their product is '+nm+'; list every triple, in any order counted once, and give how many there are',
  f:x=>{ const n=wh(x); if(n===null||n<4||n>400) return null; const t=TR_r04logic(n).length; return t>=2?Q(t):null; },
  w:x=>{ const n=wh(x), T=TR_r04logic(n), ord=T.reduce((s,[a,b,c])=>s+(a===b&&b===c?1:a===b||b===c?3:6),0);
    return W_r04logic(Q(T.length),[['the same three ages in another order are counted again',ord],['the triples with a 1 in them are left out',T.filter(t=>t[0]>1).length],['only the triples with no age repeated are counted',T.filter(([a,b,c])=>a<b&&b<c).length],['the triple with the number itself and two 1s is forgotten',T.length-1]]); },
  ln:(x,p,r)=>'triples with product '+qs(x)+': '+TR_r04logic(wh(x)).map(t=>t.join('·')).join(', ')+'; '+r});
/* repeat: a listener who knows the sum still cannot tell, so every triple whose sum no other triple shares is struck */
const LONE_r04logic=n=>{ const T=TR_r04logic(n), S=T.map(t=>t[0]+t[1]+t[2]), k=S.filter(s=>S.indexOf(s)!==S.lastIndexOf(s)).length; return {T,S,k,lone:T.length-k}; };
nl('4·logic.repeat',{cite:'the repeat technique',mk:()=>({}),
  say:(p,x,nm)=>'three ages are whole years, at least 1 each, with product '+nm+'; a listener told their sum still cannot tell them; give how many of the triples that “can’t tell” strikes, the ones whose sum no other triple shares',
  f:x=>{ const n=wh(x); if(n===null||n<4||n>999) return null; const L=LONE_r04logic(n); return L.T.length>=3&&L.lone>=1?Q(L.lone):null; },
  w:x=>{ const n=wh(x), L=LONE_r04logic(n);
    return W_r04logic(Q(L.lone),[['every triple is taken as struck',L.T.length],['the triples whose sum repeats are counted, as if they were the ones struck',L.k],['the “can’t tell” is taken to strike one triple only',1],['the triple of the number itself and two 1s is forgotten',L.lone-1],['one triple too many is struck',L.lone+1<=L.T.length?L.lone+1:null]]); },
  ln:(x,p,r)=>{ const L=LONE_r04logic(wh(x)); return 'sums '+L.S.join(', ')+'; triples whose sum stands alone: '+r; }});
/* product: the splits of a sum into two whole numbers each at least 2, order not counted */
nl('4·logic.splits',{cite:'the product technique',mk:()=>({}),
  say:(p,x,nm)=>'two whole numbers, each at least 2, add to '+nm+'; give how many ways the sum splits, 2 + 15 and 15 + 2 counted once',
  f:x=>{ const n=wh(x); return n!==null&&n>=6&&n<=100?Q(Math.floor(n/2)-1):null; },
  w:x=>{ const n=wh(x); return W_r04logic(Q(Math.floor(n/2)-1),[['each split is counted in both orders',n-3],['a 1 is allowed as one of the numbers',Math.floor(n/2)],['half the sum is taken as the count',n%2===0?n/2:null],['the split into two equal numbers is left out',n%2===0?n/2-2:null],['the last split is forgotten',Math.floor(n/2)-2]]); },
  ln:(x,p,r)=>'2 + '+(wh(x)-2)+' up to '+Math.floor(wh(x)/2)+' + '+Math.ceil(wh(x)/2)+': '+r+' splits'});
/* product: the splits of a product into two whole factors each at least 2; one split only, and the product tells the numbers */
nl('4·logic.factors',{cite:'the product technique',mk:()=>({}),
  say:(p,x,nm)=>'two whole numbers, each at least 2, multiply to '+nm+'; give how many ways the product splits, 2 · 26 and 26 · 2 counted once',
  f:x=>{ const n=wh(x); if(n===null||n<4||n>999) return null; let k=0; for(let a=2;a*a<=n;a++) if(n%a===0) k++; return k>=1?Q(k):null; },
  w:x=>{ const n=wh(x); let k=0, d=0; for(let a=2;a*a<=n;a++) if(n%a===0) k++; for(let a=1;a<=n;a++) if(n%a===0) d++;
    return W_r04logic(Q(k),[['1 times the number is let in',k+1],['every factor of it is counted',d],['each split is counted in both orders',d-2]]); },
  ln:(x,p,r)=>{ const n=wh(x), o=[]; for(let a=2;a*a<=n;a++) if(n%a===0) o.push(a+' · '+(n/a)); return qs(x)+' = '+o.join(', ')+': '+r; }});
/* column: the digit written under a column of a letter sum, the carry sent on */
nl('4·logic.column',{cite:'the column technique',mk:()=>({b:rint(1,9),c:pick([0,1])}),
  say:(p,x,nm)=>'a column of a sum written in letters adds the digit '+nm+', the digit '+p.b+' and a carry of '+p.c+' from the column to its right; give the digit written under the column, any 10 being sent on',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<1||n>9) return null; const r=(n+p.b+p.c)%10; return r>=1?Q(r):null; },
  w:(x,p)=>{ const n=wh(x); return W_r04logic(Q((n+p.b+p.c)%10),[['the 10 is not sent on but written in the column',n+p.b+p.c],[p.c?'the carry from the right is forgotten':'a carry is added that the column to the right never sent',(n+p.b+1-p.c)%10],['the carry is sent on as a 1 written here',n+p.b+p.c>=10?1:null],['the digits are taken away, not added',Math.abs(n-p.b)]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.b+' + '+p.c+' = '+(wh(x)+p.b+p.c)+', write '+r});
/* face-count: symbols that must go on both of two cubes, and the faces left for the rest */
nl('4·logic.faces',{cite:'the face-count technique',mk:()=>({}),
  say:(p,x,nm)=>'two cubes of six faces each must show every needed pair, and '+nm+(wh(x)===1?' symbol is':' symbols are')+' forced onto both cubes; give the faces left for the other symbols',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=5?Q(12-2*n):null; },
  w:x=>{ const n=wh(x); return W_r04logic(Q(12-2*n),[['each forced symbol is counted on one cube only',12-n],['one cube’s faces are counted, not two',6-n],['the forced symbols are given, not the faces left',2*n],['the faces are counted as eight to a cube',16-2*n]]); },
  ln:(x,p,r)=>'12 − 2 × '+qs(x)+' = '+r});
sd('4·logic.counts','4·logic','products, sums and digits',()=>pick([pick([36,72,24,48,60,90,100,144]),pick([11,17,23,27,35,52,30,42]),pick([1,2,3,4,5,6,7,8,9])]));
