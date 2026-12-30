/* 30·bio3 Is It Signal or Noise? (biology, rung 30). Techniques: channel, bar, contrast-to-noise, placing, doughnut, two-photon,
   overlap.
   Numbers from the page: 2 pA open, open times averaging 4 ms and shut times 12 ms, rates 250 and about 83 a second, open share
   β/(α + β) = 0.25, 1000 channels 0.5 nA; steps up with chance 0.55 to bars at ±a, P = 1/(1 + (q/p)^a), E T = a(2P − 1)/(p − q);
   contrast-to-noise C√(nA), five widths, n ≥ 25/(C²A); placing to s/√N, 100 nm blur, 400 photons 5 nm, 10,000 photons 1 nm;
   the doughnut s′ = s/√(1 + I_D/I_s), 99 giving 10 nm; overlap r = 30/70 and shares 20/20. Step chances 2/3 and 3/4, ring
   strengths 3, 8, 15, 24 and the counts in the links are cases.
   No link: the two-photon share within z₀ needs arctan, which comes out with π. */
//@nl
const W_r30bio3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const ok_r30bio3=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
const PW_r30bio3=(a,n)=>{ let r=Q(1); for(let i=0;i<n;i++) r=qm(r,a); return r; };
const BARS_r30bio3=[{p:Q(2,3),ps:'2/3',qs:'1/3'},{p:Q(3,4),ps:'3/4',qs:'1/4'}];
/* bar: the right bar is reached with chance 1/(1 + (q/p)^a) */
nl('30·bio3.bar',{cite:'the bar technique',mk:()=>pick(BARS_r30bio3),
  say:(p,x,nm)=>'evidence for a choice starts at 0 and steps up 1 with chance '+p.ps+' or down 1 with chance '+p.qs+' until it reaches a bar at +'+nm+', right, or −'+nm+', wrong; give the chance of a right answer',
  f:(x,p)=>{ const a=wh(x); if(!a||a<1||a>6) return null; const r=qi(qa(Q(1),PW_r30bio3(qd(qsub(Q(1),p.p),p.p),a))); return ok_r30bio3(r)?r:null; },
  w:(x,p)=>{ const a=wh(x), rq=qd(qsub(Q(1),p.p),p.p), r=qi(qa(Q(1),PW_r30bio3(rq,a))); return W_r30bio3(r,[['the chance of one step up is given, as if the bars did not matter',p.p],['the chance of the wrong bar is given',qsub(Q(1),r)],['the power is read as times: 1/(1 + a q/p)',qi(qa(Q(1),qm(Q(a),rq)))],['the ratio is turned over, p/q in place of q/p',qi(qa(Q(1),PW_r30bio3(qi(rq),a)))]]); },
  ln:(x,p,r)=>'P = 1/(1 + (q/p)^a) = 1/(1 + ('+qs(qd(qsub(Q(1),p.p),p.p))+')^'+qs(x)+') = '+r});
/* bar: the average time to a bar, E T = a(2P − 1)/(p − q) */
nl('30·bio3.time',{cite:'the bar technique',mk:()=>pick(BARS_r30bio3),
  say:(p,x,nm)=>'evidence for a choice starts at 0 and steps up 1 with chance '+p.ps+' or down 1 with chance '+p.qs+' until it reaches a bar at +'+nm+' or −'+nm+'; give the average number of steps to a bar',
  f:(x,p)=>{ const a=wh(x); if(!a||a<1||a>6) return null; const P=qi(qa(Q(1),PW_r30bio3(qd(qsub(Q(1),p.p),p.p),a))), r=qd(qm(Q(a),qsub(qm(Q(2),P),Q(1))),qsub(qm(Q(2),p.p),Q(1))); return ok_r30bio3(r)?r:null; },
  w:(x,p)=>{ const a=wh(x), dr=qsub(qm(Q(2),p.p),Q(1)), P=qi(qa(Q(1),PW_r30bio3(qd(qsub(Q(1),p.p),p.p),a))), r=qd(qm(Q(a),qsub(qm(Q(2),P),Q(1))),dr);
    return W_r30bio3(r,[['the wrong bar is taken never to be reached, so the time is a over the drift',qd(Q(a),dr)],['the fair walk’s a² is used',Q(a*a)],['the drift p − q is not divided by',qm(Q(a),qsub(qm(Q(2),P),Q(1)))],['the walk is taken to go straight to the bar',Q(a)]]); },
  ln:(x,p,r)=>{ const a=wh(x), P=qi(qa(Q(1),PW_r30bio3(qd(qsub(Q(1),p.p),p.p),a))); return 'P = '+qs(P)+', E T = a(2P − 1)/(p − q) = '+qs(x)+' × '+qs(qsub(qm(Q(2),P),Q(1)))+' ÷ '+qs(qsub(qm(Q(2),p.p),Q(1)))+' = '+r; }});
/* contrast-to-noise: photons a pixel for five noise widths, n = 25/(C²A) */
nl('30·bio3.light',{cite:'the contrast-to-noise technique',mk:()=>pick([{c:Q(1,10),cs:'10%'},{c:Q(1,20),cs:'5%'},{c:Q(1,5),cs:'20%'}]),
  say:(p,x,nm)=>'a detail '+p.cs+' brighter than its background covers '+nm+' pixels; give the photons a pixel needed for its contrast-to-noise, C√(nA), to reach five',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qd(Q(25),qm(qm(p.c,p.c),x)); return ok_r30bio3(r)?r:null; },
  w:(x,p)=>W_r30bio3(qd(Q(25),qm(qm(p.c,p.c),x)),[['the contrast is not squared',qd(Q(25),qm(p.c,x))],['five is not squared',qd(Q(5),qm(qm(p.c,p.c),x))],['the area is left out, as if one pixel had to show it',qd(Q(25),qm(p.c,p.c))],['the area is squared too',qd(Q(25),qm(qm(p.c,p.c),qm(x,x)))]]),
  ln:(x,p,r)=>'C√(nA) = 5 ⇒ n = 25/(C²A) = 25/('+qs(qm(p.c,p.c))+' × '+qs(x)+') = '+r});
/* overlap: the share of one stain's total lying where the other is present */
nl('30·bio3.overlap',{cite:'the overlap technique',mk:()=>({k:pick([2,4,5,6,10])}),
  say:(p,x,nm)=>'a red stain totals '+nm+' units of brightness, of which '+p.k+' lie in pixels where there is no green; give the red overlap share',
  f:(x,p)=>{ if(!(x.p>0)||!qlt(Q(p.k),x)) return null; const r=qd(qsub(x,Q(p.k)),x); return ok_r30bio3(r)?r:null; },
  w:(x,p)=>W_r30bio3(qd(qsub(x,Q(p.k)),x),[['the red away from green is given',qd(Q(p.k),x)],['the share is turned over',qd(x,qsub(x,Q(p.k)))],['the red with green is set over the red without',qd(qsub(x,Q(p.k)),Q(p.k))]]),
  ln:(x,p,r)=>'M_R = ('+qs(x)+' − '+p.k+')/'+qs(x)+' = '+r});
/* overlap: the brightness correlation, the co-spread over the widths, r = sum of products ÷ √(each sum of squares) */
nl('30·bio3.corr',{cite:'the overlap technique',mk:()=>({v:pick([20,30,40,60,70,80])}),
  say:(p,x,nm)=>'over the pixels of two stains, the sum of (R − R̄)(G − Ḡ) is '+nm+' and each stain’s sum of squares about its mean is '+p.v+'; give the brightness correlation r',
  f:(x,p)=>{ if(!(x.p>0)||qlt(Q(p.v),x)) return null; const r=qd(x,Q(p.v)); return ok_r30bio3(r)?r:null; },
  w:(x,p)=>W_r30bio3(qd(x,Q(p.v)),[['the two sums of squares are added below the line',qd(x,Q(2*p.v))],['the ratio is turned over',qd(Q(p.v),x)],['the two sums are multiplied, the root not taken',qd(x,Q(p.v*p.v))]]),
  ln:(x,p,r)=>'r = '+qs(x)+'/√('+p.v+' × '+p.v+') = '+r});
sd('30·bio3.counts','30·bio3','bar heights, pixels and brightness totals',()=>pick([pick([1,2,3,4]),pick([10,20,25,50,100,125]),pick([20,30,40,60])]));
//@st
const SI_r30bio3=(v,pe,lo,hi)=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; const T=BigInt(10); for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=pe-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n=n*(T**BigInt(k)); else d=d*(T**BigInt(-k)); if(n%d===BigInt(0)){ const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } } return false; };
const NM_r30bio3=v=>SI_r30bio3(v,-9,-9,3), HZ_r30bio3=v=>SI_r30bio3(v,0,0,9), A_r30bio3=v=>SI_r30bio3(v,0,-9,9);
const V_r30bio3=(r,c,ok)=>{ const o=[]; for(const [v,why] of c){ if(!v||!ok(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* channel: the shutting rate is one over the average open time; milliseconds to a rate a second */
const RW_r30bio3=(x,b)=>{ const r=qd(Q(1000),x); return [r,V_r30bio3(r,[[x,'the rate is taken to be the average open time itself'],[qm(x,Q(1000)),'the milliseconds are multiplied by a thousand, not divided into it'],[qd(Q(1000),qa(x,Q(b))),'the whole open-and-shut cycle is used'],[qd(Q(1000),Q(b)),'the shut times are used, which give the opening rate']],HZ_r30bio3)]; };
T('30·bio3.rate','30·bio3','milliseconds','hertz','the channel technique',
  (q,c)=>{ const v=q.v.p/q.v.q; if(v<=0||v>100) return null; const b=pk([6,8,10,12,16,20].filter(b=>{ const [r,w]=RW_r30bio3(q.v,b); return HZ_r30bio3(r)&&w.length===3; })); return b?{b}:null; },
  p=>'that is the average open time of one channel in a cell’s skin, whose shut times average '+p.b+' ms; an open channel shuts as a rare event at a fixed rate, so the best guess of that rate is one over the average open time: find the shutting rate, in times a second',
  (p,x)=>RW_r30bio3(x,p.b)[0],
  (p,x)=>RW_r30bio3(x,p.b)[1]);
/* channel: the average current, the open current times the open share τ_open/(τ_open + τ_shut) */
const CW_r30bio3=(x,a,b)=>{ const r=qm(x,Q(a,a+b)); return [r,V_r30bio3(r,[[qm(x,Q(b,a+b)),'the shut share is used'],[qm(x,Q(a,b)),'the open time is set over the shut time, not over both'],[x,'the channels are taken to be open all the time'],[qm(x,Q(1,2)),'open and shut are taken as even']],A_r30bio3)]; };
T('30·bio3.current','30·bio3','amps','amps','the channel technique',
  q=>{ const v=q.v.p/q.v.q; if(v<1e-9||v>1e-6) return null; const c=pk([[4,12],[2,6],[3,6],[2,8],[5,15],[1,4]].filter(([a,b])=>{ const [r,w]=CW_r30bio3(q.v,a,b); return A_r30bio3(r)&&w.length===3; })); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is the current through a patch of channels when every one is open; each channel’s open times average '+p.a+' ms and its shut times '+p.b+' ms, so it is open a share τ_open/(τ_open + τ_shut) of the time: find the patch’s average current',
  (p,x)=>CW_r30bio3(x,p.a,p.b)[0],
  (p,x)=>CW_r30bio3(x,p.a,p.b)[1]);
/* placing: a lone glowing molecule is placed to the blur's width over √N */
const PL_r30bio3=(x,n)=>{ const r=qd(x,Q(n)); return [r,V_r30bio3(r,[[qd(x,Q(n*n)),'the photons are not rooted'],[x,'the molecule is taken to be placed no finer than its blur'],[qm(x,Q(n)),'the blur is multiplied by the root, not divided'],[qd(x,Q(n*n,2)),'the photons are halved and not rooted']],NM_r30bio3)]; };
T('30·bio3.place','30·bio3','nanometres','nanometres','the placing technique',
  q=>{ const v=q.v.p/q.v.q; if(v<50||v>1000) return null; const n=pk([10,20,50,100].filter(n=>{ const [r,w]=PL_r30bio3(q.v,n); return NM_r30bio3(r)&&w.length===3; })); return n?{n}:null; },
  p=>'that is the spread width of the blur in which one glowing molecule shows, and '+(p.n*p.n).toLocaleString('en-US')+' of its photons are counted, each landing at a point drawn from the blur: find how finely the average places it, in nanometres',
  (p,x)=>PL_r30bio3(x,p.n)[0],
  (p,x)=>PL_r30bio3(x,p.n)[1]);
/* doughnut: a ring dark at its middle divides the glowing spot's width by √(1 + I_D/I_s) */
const DN_r30bio3=(x,R,k)=>{ const r=qd(x,Q(k)); return [r,V_r30bio3(r,[[qd(x,Q(1+R)),'the root is not taken'],[qm(x,Q(k)),'the spot is taken to grow, multiplied by the root'],[qd(x,Q(R)),'the 1 is forgotten and the root not taken'],[x,'the ring is taken to leave the spot as it was']],NM_r30bio3)]; };
T('30·bio3.dough','30·bio3','nanometres','nanometres','the doughnut technique',
  q=>{ const v=q.v.p/q.v.q; if(v<50||v>1000) return null; const c=pk([[3,2],[8,3],[15,4],[24,5],[99,10]].filter(([R,k])=>{ const [r,w]=DN_r30bio3(q.v,R,k); return NM_r30bio3(r)&&w.length===3; })); return c?{R:c[0],k:c[1]}:null; },
  p=>'that is the spread width of a bell-shaped spot of light in which molecules are ready to glow, and a ring of red light, dark at its middle, has strength I_D = '+p.R+' times I_s; the glowing spot stays a bell with its width divided by √(1 + I_D/I_s): find the new width, in nanometres',
  (p,x)=>DN_r30bio3(x,p.R,p.k)[0],
  (p,x)=>DN_r30bio3(x,p.R,p.k)[1]);
//@src
S('30·bio3.s_blur','30·bio3','nanometres','a glowing molecule’s blur',()=>{ const n=pk([100,120,200,250,300]), w=pk(WHO); return {v:Q(n),story:w+' photographs one glowing molecule at '+AT()+': its image is a blur of spread width '+n+' nanometres.'}; });
S('30·bio3.s_open','30·bio3','milliseconds','a channel’s open times',()=>{ const n=pk([2,4,5,8,10]), w=pk(WHO); return {v:Q(n),story:w+' records one channel in a patch of cell skin at '+AT()+': its open times average '+n+' milliseconds.'}; });
S('30·bio3.s_patch','30·bio3','amps','a patch of channels',()=>{ const n=pk([2,3,4,6,8,12]), w=pk(WHO); return {v:Q(n,1000000000),story:w+' seals a fine glass tube to a cell at '+AT()+': with every channel in the patch open, '+n+' nanoamps flow.'}; });
