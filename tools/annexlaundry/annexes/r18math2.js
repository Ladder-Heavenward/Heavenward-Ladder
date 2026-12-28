/* 18·math2 How Far Apart Are Two Colours or Two Shapes? (mathematics, rung 18). Techniques: colour-gap, distance-family, scaled-gap,
   share-of-light, nearest-standard, shape-gap, enlarged-check. Numbers only from the page: readings (62, 8, 21) and (63, 10, 19), gap
   √9 = 3 against 2; pond counts with gaps 2, 2, 1, city blocks 5, largest 2; scaled gaps over the two counts' sum; shine 100 × sample over
   standard; haze 4.5 of 90 = 5%; standards spaced so the worst error is the stated distance, half the spacing along a line; a cut 1 cm off
   that stops 4 short, √17; a shadow enlarged 20 times, 1 mm on the screen = 0.05 mm. Colour and shape gaps only where the root is exact.
   No new units. */
//@nl
const W3_r18math2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* a link answers only for a positive amount in hand, and only when three distinct slips survive */
const NL_r18math2=(id,o)=>nl(id,Object.assign({},o,{f:(x,p)=>{ if(!x||!(x.p>0)||!(x.q>=1)) return null; let r=null, w=[]; try{ r=o.f(x,p); }catch(e){ return null; } if(r==null) return null; const R=typeof r==='number'?Q(r):r; if(!R||!(R.p>0)||!(R.q>=1)||R.p>999||R.q>12) return null; try{ w=o.w(x,p)||[]; }catch(e){ return null; } return w.length>=3?R:null; }}));
const PQ_r18math2=v=>v.q>1?'('+qs(v)+')':qs(v);
const RT_r18math2=n=>{ if(!(n>=0)||!Number.isInteger(n)) return null; const r=Math.round(Math.sqrt(n)); return r*r===n?r:null; };
/* colour-gap: two readings differing by d₁, d₂, d₃, the straight-line distance in space */
NL_r18math2('18·math2.colour',{cite:'the colour-gap technique',mk:()=>pick([[1,2,2,3],[2,1,2,3],[2,3,6,7],[1,4,8,9],[4,4,7,9],[2,6,9,11]]).reduce((o,v,i)=>(o['abcd'[i]]=v,o),{}),
  say:(p,x,nm)=>'two colour readings differ by '+nm+' in lightness, and by '+(p.b===p.a?'as much':qs(Q(p.b,p.a))+' times as much')+' in a and '+(p.c===p.a?'as much':qs(Q(p.c,p.a))+' times as much')+' in b; give their colour gap, the straight-line distance between them',
  f:(x,p)=>qlt(x,Q(200))?qm(x,Q(p.d,p.a)):null,
  w:(x,p)=>W3_r18math2(qm(x,Q(p.d,p.a)),[['the gaps are added, city blocks',qm(x,Q(p.a+p.b+p.c,p.a))],['the largest gap alone is taken',qm(x,Q(Math.max(p.a,p.b,p.c),p.a))],['the squares are added and the root not taken',qm(qm(x,x),Q(p.d*p.d,p.a*p.a))],['the lightness is left out',null]]),
  ln:(x,p,r)=>'√('+PQ_r18math2(x)+'² + '+PQ_r18math2(qm(x,Q(p.b,p.a)))+'² + '+PQ_r18math2(qm(x,Q(p.c,p.a)))+'²) = '+r});
/* distance-family: power 1, the city-block distance, the gaps added */
NL_r18math2('18·math2.city',{cite:'the distance-family technique',mk:()=>({a:pick([1,2,3,4]),b:pick([1,2,5,6])}),
  say:(p,x,nm)=>'two ponds’ counts of three kinds of water insect differ by '+nm+', '+p.a+' and '+p.b+'; give their power-1 distance, the gaps added as city blocks',
  f:(x,p)=>{ const n=wh(x); return n&&n<=200?Q(n+p.a+p.b):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r18math2(Q(n+p.a+p.b),[['the largest gap alone is taken, the distance of the highest power',Math.max(n,p.a,p.b)],['the gaps are squared and added, without the root',n*n+p.a*p.a+p.b*p.b],['the gaps are averaged',Q(n+p.a+p.b,3)],['only the first two gaps are added',n+p.a]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.a+' + '+p.b+' = '+r});
/* scaled-gap: a gap divided by the sum of its two counts */
NL_r18math2('18·math2.scaled',{cite:'the scaled-gap technique',mk:()=>({k:pick([0,1,2,3,4,6,8])}),
  say:(p,x,nm)=>'one kind of insect is counted '+nm+' in the first pond and '+p.k+' in the second; give its scaled gap, the gap divided by the sum of the two counts',
  f:(x,p)=>{ const n=wh(x); return n&&n!==p.k&&n<=60?Q(Math.abs(n-p.k),n+p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r18math2(Q(Math.abs(n-p.k),n+p.k),[['the gap is not scaled',Math.abs(n-p.k)],['the gap is divided by the larger count alone',Q(Math.abs(n-p.k),Math.max(n,p.k))],['the sum is divided by the gap',Q(n+p.k,Math.abs(n-p.k))],['the gap is divided by the mean of the counts',Q(2*Math.abs(n-p.k),n+p.k)]]); },
  ln:(x,p,r)=>'|'+qs(x)+' − '+p.k+'| ÷ ('+qs(x)+' + '+p.k+') = '+r});
/* share-of-light: shine is 100 × what the sample sends back over what the black glass standard sends back */
NL_r18math2('18·math2.shine',{cite:'the share-of-light technique',mk:()=>({k:pick([20,25,40,50,60,80,100])}),
  say:(p,x,nm)=>'a panel sends '+nm+' units of light into the mirror direction, where the polished black glass standard sends '+p.k+' at the same angle; give its shine reading',
  f:(x,p)=>{ const n=wh(x); return n&&n<=4*p.k?Q(100*n,p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r18math2(Q(100*n,p.k),[['the share is not multiplied by 100',Q(n,p.k)],['the share is turned over',Q(100*p.k,n)],['the light itself is read as the shine',n],['the standard is taken off, not divided',n>p.k?n-p.k:null]]); },
  ln:(x,p,r)=>'100 × '+qs(x)+' ÷ '+p.k+' = '+r});
/* nearest-standard: standards spaced evenly along a line; the worst error is half the spacing */
NL_r18math2('18·math2.spacing',{cite:'the nearest-standard technique',mk:()=>({}),
  say:(p,x,nm)=>'colour standards stand evenly along one line of the colour space, '+nm+' apart, and every sample on the line is graded by the nearest; give the worst error the grading can make',
  f:x=>qlt(x,Q(100))?qd(x,Q(2)):null,
  w:x=>W3_r18math2(qd(x,Q(2)),[['the whole spacing is taken',x],['a quarter of the spacing is taken',qd(x,Q(4))],['the spacing is doubled',qm(x,Q(2))]]),
  ln:(x,p,r)=>qs(x)+' ÷ 2 = '+r});
/* shape-gap: a cut d off a line that stops s short; the larger of d and the far end's distance to the cut's end */
NL_r18math2('18·math2.shapegap',{cite:'the shape-gap technique',mk:()=>pick([[3,4,5],[4,3,5],[5,12,13],[12,5,13],[8,6,10]]).reduce((o,v,i)=>(o['abc'[i]]=v,o),{}),
  say:(p,x,nm)=>'a cut runs '+nm+' mm off a straight line, alongside it, and stops '+qs(Q(p.b,p.a))+' times that short of the line’s end; give the shape gap between the cut and the line, in millimetres',
  f:(x,p)=>qlt(x,Q(100))?qm(x,Q(p.c,p.a)):null,
  w:(x,p)=>W3_r18math2(qm(x,Q(p.c,p.a)),[['the gap is measured from the cut only',x],['the shortfall alone is taken',qm(x,Q(p.b,p.a))],['the two are added',qm(x,Q(p.a+p.b,p.a))],['the squares are added and the root not taken',qm(qm(x,x),Q(p.c*p.c,p.a*p.a))]]),
  ln:(x,p,r)=>'larger of '+qs(x)+' and √('+PQ_r18math2(x)+'² + '+PQ_r18math2(qm(x,Q(p.b,p.a)))+'²): '+r});
sd('18·math2.counts','18·math2','gaps, counts and lights',()=>pick([pick([1,2,3,4,6,8]),pick([5,9,12,15,16,20]),pick([10,15,30,45,46])]));
//@st
const B_r18math2=BigInt, PR_r18math2=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]], BS_r18math2={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can show: an SI unit 1.0 to 999.9 with a front part, any other unit nice() and four figures at most */
const S4_r18math2=v=>{ if(v.q!==1) return true; return String(v.p).replace(/0+$/,'').length<=4; };
const OK_r18math2=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r18math2){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r18math2[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000&&S4_r18math2(v); const [lo,hi]=BS_r18math2[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r18math2(Math.round(v.p)), d=B_r18math2(v.q); if(k>=0) n*=B_r18math2(10)**B_r18math2(k); else d*=B_r18math2(10)**B_r18math2(-k); if(n%d!==B_r18math2(0)) continue; const t=n/d; if(t>=B_r18math2(10)&&t<B_r18math2(10000)) return true; } return false; };
const V_r18math2=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r18math2(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const PK_r18math2=(cs,F,W,u,q)=>{ if(!q||!q.v||!(q.v.p>0)||!(q.v.q>=1)) return null; const ok=cs.filter(p=>{ try{ return OK_r18math2(F(p,q.v),u)&&W(p,q.v).length>=3; }catch(e){ return false; } }); return ok.length?pk(ok):null; };
const sub_r18math2=(a,b)=>qa(a,qn(b)), DS_r18math2=v=>String(+(v.p/v.q).toFixed(4));
/* enlarged-check: a gap measured on the projector's screen to the part's true gap, divided by the enlargement */
const F_r18math2_true=(p,x)=>qd(x,Q(p.k)),
  W_r18math2_true=(p,x)=>V_r18math2(F_r18math2_true(p,x),[[x,'the screen gap is taken as the part’s'],[qm(x,Q(p.k)),'the gap is multiplied by the enlargement'],[qd(x,Q(p.k*p.k)),'the enlargement is taken as squared, as for an area']],'millimetres');
T('18·math2.true','18·math2','millimetres','millimetres','the enlarged-check technique',
  q=>qf(q.v)>0&&qf(q.v)<=200?PK_r18math2([10,20,50,100].map(k=>({k})),F_r18math2_true,W_r18math2_true,'millimetres',q):null,
  p=>'that is the shape gap between a part’s shadow and the drawn outline on a projector’s screen, where lenses throw the shadow '+p.k+' times larger; enlarging multiplies every length by '+p.k+': find the true gap on the part, in millimetres',
  F_r18math2_true,W_r18math2_true);
/* share-of-light: the light through a wrap to its haze, the part bent beyond 2.5° over what goes through */
const F_r18math2_haze=(p,x)=>qd(Q(100*p.h),x),
  W_r18math2_haze=(p,x)=>V_r18math2(F_r18math2_haze(p,x),[[Q(p.h),'the bent light is taken as a share of all the light falling on it'],[qd(x,Q(p.h)),'the share is turned over'],[qd(Q(100*p.h),sub_r18math2(Q(100),x)),'the light stopped is used, not the light through']],'percent');
T('18·math2.haze','18·math2','percent','percent','the share-of-light technique',
  (q,c)=>qf(q.v)>=50&&qf(q.v)<100?PK_r18math2([2,3,4,5,6,8,9].map(h=>({h})).filter(p=>qf(q.v)>p.h),F_r18math2_haze,W_r18math2_haze,'percent',q):null,
  p=>'that is the share of a beam that goes through a clear food wrap, and '+p.h+' parts in 100 of the beam come out bent more than 2.5° away from it; the haze is the bent light over the light that goes through: find the haze, in percent',
  F_r18math2_haze,W_r18math2_haze);
//@src
S('18·math2.s_screen','18·math2','millimetres','a shadow on a projector',()=>{ const n=pk([1,2,3,4,5,10]), w=pk(WHO); return {v:Q(n),story:w+' checks a gear tooth’s shadow on a projector at '+AT()+': at its worst it lies '+n+' millimetre'+(n===1?'':'s')+' from the drawn outline.'}; });
S('18·math2.s_wrap','18·math2','percent','a clear wrap',()=>{ const n=pk([75,80,90,96]), w=pk(WHO); return {v:Q(n),story:w+' shines a beam through a clear food wrap at '+AT()+': '+n+' percent of it goes through.'}; });
