/* 18·inde5 How Do Small Errors Add Up Along a Chain of Parts? (industrial engineering, rung 18). Techniques: stack-loop, worst-case,
   square-root, tightening, reach, datum-frame. Numbers only from the page: housing 50.00, bearings 15.00, spacer 19.80 mm, gap 0.20 at
   the middle sizes; tolerances 0.10, 0.05, 0.10, 0.05 added straight (0.30) or by squares (shares 40% and 10% from squares adding to
   250 in hundredths); ten links each a tenth of the gap's need; an arm along (30, 40), 50 long, reaches the gap along x by 0.6; a datum
   hole 0.03 larger than its dowel gives a play of 0.015. Other housings, parts and arms are cases. Square-root stacks only where they
   come out exact (links in the ratio 3 to 4 or 5 to 12). All techniques linked; no new units. */
//@nl
const W3_r18inde5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* a link answers only for a positive amount in hand, and only when three distinct slips survive */
const NL_r18inde5=(id,o)=>nl(id,Object.assign({},o,{f:(x,p)=>{ if(!x||!(x.p>0)||!(x.q>=1)) return null; let r=null, w=[]; try{ r=o.f(x,p); }catch(e){ return null; } if(r==null) return null; const R=typeof r==='number'?Q(r):r; if(!R||!(R.p>0)||!(R.q>=1)||R.p>999||R.q>12) return null; try{ w=o.w(x,p)||[]; }catch(e){ return null; } return w.length>=3?R:null; }}));
const RT_r18inde5=n=>{ if(!(n>=0)||!Number.isInteger(n)) return null; const r=Math.round(Math.sqrt(n)); return r*r===n?r:null; };
/* tightening: a link's share of the worst-case stack, its tolerance over the sum of tolerances */
NL_r18inde5('18·inde5.share',{cite:'the tightening technique',mk:()=>({S:pick([10,12,24,30,60])}),
  say:(p,x,nm)=>'a link in a stack loop is held to ± '+nm+' hundredths of a millimetre, and the tolerances of all the links, this one among them, add to '+p.S+' hundredths; give its worst-case share',
  f:(x,p)=>{ const n=wh(x); return n&&n<p.S?Q(n,p.S):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r18inde5(Q(n,p.S),[['the other links’ sum is used as the whole',Q(n,p.S-n)],['the share is turned over',Q(p.S,n)],['the share is squared, as in the square-root case',Q(n*n,p.S*p.S)],['the tolerance is read as a share of 100',Q(n,100)]]); },
  ln:(x,p,r)=>'share = '+qs(x)+' ÷ '+p.S+' = '+r});
/* tightening: a link's share of the square-root stack, its tolerance squared over the sum of squares */
NL_r18inde5('18·inde5.sqshare',{cite:'the tightening technique',mk:()=>({R:pick([25,50,75,100,125,150,200,225,300,400,500,600,800,900])}),
  say:(p,x,nm)=>'a link in a stack loop is held to ± '+nm+' hundredths of a millimetre, and the squares of the other links’ tolerances, in hundredths, add to '+p.R+'; give its square-root share, its square over the sum of all the squares',
  f:(x,p)=>{ const n=wh(x); return n&&n<=60?Q(n*n,n*n+p.R):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r18inde5(Q(n*n,n*n+p.R),[['the tolerance is not squared',Q(n,n+p.R)],['only the other links’ squares are put below',Q(n*n,p.R)],['the other links’ share is given',Q(p.R,n*n+p.R)]]); },
  ln:(x,p,r)=>'share = '+qs(x)+'² ÷ ('+qs(x)+'² + '+p.R+') = '+r});
/* worst-case: a gap's need shared equally over k links, each link's tolerance */
NL_r18inde5('18·inde5.each',{cite:'the worst-case technique',mk:()=>({k:pick([2,4,5,10])}),
  say:(p,x,nm)=>'a gap may vary by ± '+nm+' hundredths of a millimetre, and its stack loop has '+p.k+' links held to equal tolerances, added straight for the worst case; give the most each link may be held to, in hundredths',
  f:(x,p)=>{ const n=wh(x); return n&&n>=p.k&&n<=200?qd(x,Q(p.k)):null; },
  w:(x,p)=>W3_r18inde5(qd(x,Q(p.k)),[['each link is given the whole of the gap’s need',x],['the need is multiplied by the links',qm(x,Q(p.k))],p.k===4?['the links are taken to add by squares, so the need is shared by the root of 4',qd(x,Q(2))]:['the need is shared over one link fewer',qd(x,Q(p.k-1))],['the need is shared over twice the links, as if each ± counted twice',qd(x,Q(2*p.k))]]),
  ln:(x,p,r)=>'each link = '+qs(x)+' ÷ '+p.k+' = '+r});
sd('18·inde5.tols','18·inde5','link tolerances in hundredths of a millimetre',()=>pick([5,10,15,20,25,30,40]));
//@st
const B_r18inde5=BigInt, PR_r18inde5=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]], BS_r18inde5={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can show: an SI unit 1.0 to 999.9 with a front part, any other unit nice() and four figures at most */
const S4_r18inde5=v=>{ if(v.q!==1) return true; return String(v.p).replace(/0+$/,'').length<=4; };
const OK_r18inde5=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r18inde5){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r18inde5[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000&&S4_r18inde5(v); const [lo,hi]=BS_r18inde5[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r18inde5(Math.round(v.p)), d=B_r18inde5(v.q); if(k>=0) n*=B_r18inde5(10)**B_r18inde5(k); else d*=B_r18inde5(10)**B_r18inde5(-k); if(n%d!==B_r18inde5(0)) continue; const t=n/d; if(t>=B_r18inde5(10)&&t<B_r18inde5(10000)) return true; } return false; };
const V_r18inde5=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r18inde5(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const PK_r18inde5=(cs,F,W,u,q)=>{ if(!q||!q.v||!(q.v.p>0)||!(q.v.q>=1)) return null; const ok=cs.filter(p=>{ try{ return OK_r18inde5(F(p,q.v),u)&&W(p,q.v).length>=3; }catch(e){ return false; } }); return ok.length?pk(ok):null; };
const sub_r18inde5=(a,b)=>qa(a,qn(b)), DS_r18inde5=v=>String(+(v.p/v.q).toFixed(4));
/* stack-loop: the housing's arrow less the parts' arrows, the gap at the middle sizes */
const F_r18inde5_gap=(p,x)=>sub_r18inde5(x,qa(Q(2*p.b),p.s)),
  W_r18inde5_gap=(p,x)=>V_r18inde5(F_r18inde5_gap(p,x),[[qa(x,qa(Q(2*p.b),p.s)),'every size is added, with no signs on the arrows'],[sub_r18inde5(x,qa(Q(p.b),p.s)),'one bearing is left out of the loop'],[sub_r18inde5(x,Q(2*p.b)),'the spacer is left out of the loop'],[sub_r18inde5(x,p.s),'the bearings are left out of the loop']],'millimetres');
T('18·inde5.gap','18·inde5','millimetres','millimetres','the stack-loop technique',
  (q,c)=>{ const v=q.v; if(!(v.p>0)||!(v.q>=1)||10%v.q!==0||qf(v)<25||qf(v)>120) return null; const cs=[];
    [10,12,15,20].forEach(b=>[Q(1,10),Q(1,5),Q(3,10),Q(2,5)].forEach(g=>{ const s=sub_r18inde5(sub_r18inde5(v,Q(2*b)),g); if(s.p>0&&qf(s)>=5) cs.push({b,s}); }));
    return PK_r18inde5(cs,F_r18inde5_gap,W_r18inde5_gap,'millimetres',q); },
  p=>'that is the length of a housing bore from its shoulder to the groove of the spring ring; into it go a bearing '+p.b+' mm long, a spacer '+DS_r18inde5(p.s)+' mm long and a second bearing '+p.b+' mm long, and the gap left for the ring is the housing’s arrow less the parts’ arrows: find the gap at the middle sizes, in millimetres',
  F_r18inde5_gap,W_r18inde5_gap,{par:1});
/* worst-case: one link's tolerance plus the other links', added straight whatever their signs */
const F_r18inde5_worst=(p,x)=>qa(x,p.S),
  W_r18inde5_worst=(p,x)=>V_r18inde5(F_r18inde5_worst(p,x),[[qlt_r18inde5(x,p.M)?p.M:x,'the largest link’s tolerance is taken as the gap’s'],[p.S,'the link in hand is left out'],[qm(Q(2),qa(x,p.S)),'each ± is counted as a whole band'],[sub_r18inde5(x,p.S),'the other links’ tolerances are taken off, as if their signs counted'],[qm(x,Q(2)),'the link in hand is counted twice and the others left out']],'millimetres');
const qlt_r18inde5=(a,b)=>a.p*b.q<b.p*a.q;
T('18·inde5.worst','18·inde5','millimetres','millimetres','the worst-case technique',
  (q,c)=>qf(q.v)>0&&qf(q.v)<=1/2?PK_r18inde5([{L:'0.05, 0.10 and 0.05',S:Q(1,5),M:Q(1,10)},{L:'0.05 and 0.10',S:Q(3,20),M:Q(1,10)},{L:'0.10, 0.05 and 0.05',S:Q(1,5),M:Q(1,10)},{L:'0.02 and 0.03',S:Q(1,20),M:Q(3,100)},{L:'0.10 and 0.10',S:Q(1,5),M:Q(1,10)}],F_r18inde5_worst,W_r18inde5_worst,'millimetres',q):null,
  p=>'that is the ± tolerance of one link in a stack loop, and the other links are held to ± '+p.L+' mm; every part may come out at its worst at once: find the gap’s worst-case tolerance, in millimetres',
  F_r18inde5_worst,W_r18inde5_worst,{par:1});
/* square-root: two links whose tolerances stand as 3 to 4 (or 5 to 12) add by squares to 5 (or 13) */
const F_r18inde5_rss=(p,x)=>qm(x,p.r),
  W_r18inde5_rss=(p,x)=>V_r18inde5(F_r18inde5_rss(p,x),[[qm(x,qa(Q(1),p.k)),'the tolerances are added straight, the worst case'],[qm(x,qa(Q(1),qm(p.k,p.k))),'the squares are added but the root is not taken'],[qlt_r18inde5(Q(1),p.k)?qm(x,p.k):x,'only the larger link is kept']],'millimetres');
T('18·inde5.rss','18·inde5','millimetres','millimetres','the square-root technique',
  q=>qf(q.v)>0&&qf(q.v)<=1?PK_r18inde5([{k:Q(4,3),r:Q(5,3),a:3,b:4},{k:Q(3,4),r:Q(5,4),a:4,b:3},{k:Q(12,5),r:Q(13,5),a:5,b:12},{k:Q(5,12),r:Q(13,12),a:12,b:5}],F_r18inde5_rss,W_r18inde5_rss,'millimetres',q):null,
  p=>'that is the ± tolerance of one link in a loop of two links whose errors are unrelated, each part centred on its middle size; the other link is held to '+qs(p.k)+' of it, so the two stand as '+p.a+' to '+p.b+': find the gap’s square-root stack, the root of the sum of the squares, in millimetres',
  F_r18inde5_rss,W_r18inde5_rss);
/* reach: an arm's tolerance times the size of the dot product of its direction of length 1 with the gap's */
const F_r18inde5_reach=(p,x)=>qm(x,Q(p.a,p.c)),
  W_r18inde5_reach=(p,x)=>V_r18inde5(F_r18inde5_reach(p,x),[[x,'the arm’s whole tolerance is added'],[qm(x,Q(p.b,p.c)),'the part across the gap is taken, not along it'],[qd(x,Q(p.a,p.c)),'the tolerance is divided by the reach']],'millimetres');
T('18·inde5.reach','18·inde5','millimetres','millimetres','the reach technique',
  q=>qf(q.v)>0&&qf(q.v)<=1?PK_r18inde5([{a:30,b:40,c:50},{a:40,b:30,c:50},{a:3,b:4,c:5},{a:4,b:3,c:5}],F_r18inde5_reach,W_r18inde5_reach,'millimetres',q):null,
  p=>'that is the ± tolerance on the length of an arm that runs along the displacement ('+p.a+', '+p.b+'), '+p.c+' long, and the gap it closes on is measured along x; the part of its error that reaches the gap is its tolerance times the dot product of its direction of length 1 with (1, 0): find that reach in millimetres',
  F_r18inde5_reach,W_r18inde5_reach);
/* datum-frame: a datum hole larger than its dowel lets the part slide by half the difference, a link of its own */
const F_r18inde5_play=(p,x)=>qm(x,Q(1,2)),
  W_r18inde5_play=(p,x)=>V_r18inde5(F_r18inde5_play(p,x),[[x,'the whole difference of the sizes is taken as the slide'],[qm(x,Q(1,4)),'the difference is halved twice, once for each side'],[qm(x,Q(2)),'the difference is doubled, one for each side of the dowel']],'millimetres');
T('18·inde5.play','18·inde5','millimetres','millimetres','the datum-frame technique',
  q=>qf(q.v)>0&&qf(q.v)<=1?PK_r18inde5([{}],F_r18inde5_play,W_r18inde5_play,'millimetres',q):null,
  ()=>'that is how much larger a datum hole in a cover is than the dowel that places it; the cover can slide by half the difference of their sizes, and that play joins the stack loop as a link of its own with reach 1: find the play in millimetres',
  F_r18inde5_play,W_r18inde5_play);
//@src
S('18·inde5.s_bore','18·inde5','millimetres','a gearbox housing',()=>{ const n=pk([40,45,50,55,60]), w=pk(WHO); return {v:Q(n),story:w+' measures a gearbox housing at '+AT()+': from the shoulder of its bore to the groove of the spring ring is '+n+' millimetres.'}; });
S('18·inde5.s_tol','18·inde5','millimetres','a tolerance off a drawing',()=>{ const n=pk([[1,20],[1,10],[3,20],[1,5],[3,100]]), w=pk(WHO); return {v:Q(n[0],n[1]),story:w+' reads a drawing at '+AT()+': a spacer is held to ± '+String(n[0]/n[1])+' millimetres.'}; });
