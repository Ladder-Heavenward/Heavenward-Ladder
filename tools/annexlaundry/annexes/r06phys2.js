/* 6·phys2 How Do You Build a Scale From Ratios? (waves and sound, rung 6). Techniques: third-away, leftover-step, fourth-span,
   next-number, closing-note. Numbers only from the page: pipes 81, 54, 72, 48, 64 units, a third away (× 2/3, a fifth up) or a
   third added (× 4/3, a fourth down), kept between the first length and half of it; whole step (3/2)² ÷ 2 = 9/8, two of them 81/64,
   leftover step 256/243; n + 1 = p², n = q² refuted since (p − q)(p + q) = 1; figures 300 → 200 Hz (3 → 2), 250 → 200 (5 → 4),
   300 → 400 (3 → 4). Frequencies are close to inversely proportional to a pipe's length, as the page says.
   No link: the fourth-span technique fills a fourth with steps like 28/27 and 243/224, whose terms pass what a number link can carry,
   and its seven orders are patterns of steps, not amounts. */
//@nl
const W3_r06phys2=(r,c)=>{ const o=[]; for(const [why,v0] of c){ const v=v0==null?null:typeof v0==='number'?(Number.isInteger(v0)?Q(v0):null):v0; if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r06phys2=g=>({f:(x,p)=>{ const o=g(x,p); return o&&o[0].p<=999&&o[0].q<=12&&W3_r06phys2(o[0],o[1]).length===3?o[0]:null; },w:(x,p)=>{ const o=g(x,p); return o?W3_r06phys2(o[0],o[1]):[]; }});
/* the first pipe's length for a pipe x units long: the smallest length of the list at or above x, so x lies between it and its half */
const F_r06phys2=x=>{ const v=x.p/x.q; return [12,16,24,32,48,64,81,96,128,162,192,243,256,324,384,486,512,648,729,972].find(F=>F>=v); };
const A_r06phys2=(x,F)=>!qlt(qm(x,Q(2,3)),Q(F,2));
/* third-away: the next pipe, a third away unless that falls below half the first, then a third added */
nl('6·phys2.pipe',Object.assign({cite:'the third-away technique',mk:()=>({}),
  say:(p,x,nm)=>'pipes are cut from a first pipe '+F_r06phys2(x)+' units long and kept between that and half of it; a pipe is '+nm+' units long: give the length of the next pipe cut from it, a third taken away unless that would fall below half the first, and then a third added',
  ln:(x,p,r)=>A_r06phys2(x,F_r06phys2(x))?qs(x)+' · 2/3 = '+r+', not below '+qs(Q(F_r06phys2(x),2)):qs(x)+' · 2/3 would fall below '+qs(Q(F_r06phys2(x),2))+', so '+qs(x)+' · 4/3 = '+r},
  G_r06phys2(x=>{ if(!(x.p>0)||x.q>3||x.p>999) return null; const F=F_r06phys2(x); if(!F||qlt(x,Q(F,2))) return null; const a=A_r06phys2(x,F);
    return [qm(x,Q(a?2:4,3)),[[a?'a third is added, though taking one away keeps the pipe in range':'a third is taken away though the pipe falls below half the first',qm(x,Q(a?4:2,3))],['only the third cut off is given',qm(x,Q(1,3))],['the frequency’s ratio, 3/2, is used on the length',qm(x,Q(3,2))]]]; })));
/* closing-note: the term of the last note when the figure's ratio is in lowest terms */
const GCD_r06phys2=(a,b)=>b?GCD_r06phys2(b,a%b):a;
nl('6·phys2.close',Object.assign({cite:'the closing-note technique',mk:()=>({b:pick([200,300,400,250,500,600,240,320])}),
  say:(p,x,nm)=>'a two-note figure plays a note of '+nm+' hertz and then one of '+p.b+' hertz; write the ratio of their frequencies in lowest terms and give the term of the note it ends on',
  ln:(x,p,r)=>{ const n=wh(x), g=GCD_r06phys2(n,p.b); return qs(x)+' : '+p.b+' = '+n/g+' : '+p.b/g+', ending on '+r; }},
  G_r06phys2((x,p)=>{ const n=wh(x); if(!(n>=50&&n<=999&&n!==p.b)) return null; const g=GCD_r06phys2(n,p.b); if(g<2) return null;
    return [Q(p.b/g),[['the ratio is not put in lowest terms',p.b],['the term of the first note is given',n/g],['the common divisor is given',g],['the two terms are added',n/g+p.b/g]]]; })));
/* next-number: squares of q and q + 1 lie 2q + 1 apart, never 1, so n + 1 and n are not both squares */
nl('6·phys2.gap',Object.assign({cite:'the next-number technique',mk:()=>({}),
  say:(p,x,nm)=>'one whole number is '+nm+' and the next is one more; give how far apart their squares are, by the difference of squares',
  ln:(x,p,r)=>'('+qs(x)+' + 1)² − '+qs(x)+'² = (1)(2 · '+qs(x)+' + 1) = '+r},
  G_r06phys2(x=>{ const q=wh(x); if(!(q>=1&&q<=400)) return null;
    return [Q(2*q+1),[['squares next to each other are taken to be 1 apart, as the refuted case needs',1],['the 1 is left off',2*q],['the larger square is given',(q+1)*(q+1)],['the squares are added',q*q+(q+1)*(q+1)]]]; })));
sd('6·phys2.terms','6·phys2','pipe lengths, frequencies and numbers',()=>pick([pick([81,54,72,48,64,128]),pick([300,250,400,150,100]),pick([1,2,3,4,8,9,15,80])]));
//@st
const E_r06phys2=(a,b)=>a.p===b.p&&a.q===b.q;
const V3_r06phys2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||!nice(v)||E_r06phys2(v,r)||o.some(z=>E_r06phys2(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* third-away: a pipe's frequency to the frequency of one with a third of its length taken away, a fifth up */
T('6·phys2.fifth','6·phys2','hertz','hertz','the third-away technique',
  (q,c)=>{ const v=qm(q.v,Q(3,2)); return nice(v)&&qf(v)>=20&&qf(v)<=20000?{}:null; },
  ()=>'that is the frequency of a bamboo pipe’s note; a pipe of the same width with a third of its length taken away is two thirds as long, and for pipes of one width the frequency is close to inversely proportional to the length: find its frequency in hertz',
  (p,x)=>qm(x,Q(3,2)),
  (p,x)=>V3_r06phys2(qm(x,Q(3,2)),[[qm(x,Q(2,3)),'the length’s two thirds is used on the frequency'],[qm(x,Q(4,3)),'a third is added to the frequency'],[qm(x,Q(3,4)),'a third is added to the pipe instead, a fourth down']]));
/* leftover-step: a note's frequency to the note a whole step above, 9/8, two fifths up and an octave down */
T('6·phys2.step','6·phys2','hertz','hertz','the leftover-step technique',
  (q,c)=>{ const v=qm(q.v,Q(9,8)); return nice(v)&&qf(v)>=20&&qf(v)<=20000&&nice(qm(q.v,Q(81,64)))?{}:null; },
  ()=>'that is the frequency of a note on a string tuned by fifths alone; two fifths up, 3/2 each, and one octave down give the whole step, a fourth holding two of them and a leftover step: find the frequency a whole step above, in hertz',
  (p,x)=>qm(x,Q(9,8)),
  (p,x)=>V3_r06phys2(qm(x,Q(9,8)),[[qm(x,Q(9,4)),'the two fifths are not brought down an octave'],[qm(x,Q(81,64)),'two whole steps are stacked'],[qm(x,Q(8,9)),'the step is taken downwards'],[qm(x,Q(4,3)),'the fourth is taken for the whole step']]));
//@src
S('6·phys2.s_note','6·phys2','hertz','a note on a keyboard',()=>{ const n=pk([128,160,192,200,240,256,288,300,320,384,400]), w=pk(WHO); return {v:Q(n),story:w+' plays a note on a keyboard at '+AT()+': '+n+' hertz.'}; });
