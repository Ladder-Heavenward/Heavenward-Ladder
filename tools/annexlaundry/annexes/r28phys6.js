/* 28·phys6 How Does Flow Go Round an Obstacle? (physics, rung 28). Techniques: two-function, round-post, circle, ring, least-flow,
   flat-wobble.
   Numbers from the page: a body's width far downstream m/U (m = 2 × 1.5 = 3 square metres a second); flow between two stream lines
   is the difference of ψ per metre of depth; speed past the post's sides 2U; pressure ½ρU²(1 − 4 sin² θ), front +½ρU², sides −3/2 ρU²,
   ρ = 1000 (U = 1.5 gives +1125 and −3375 Pa); a pipe b from a post of radius a acts with a second pipe at a²/b (0.5 m post, 1.5 m:
   1/6 m); a swirling ball travels at Γ/(5a); a moving post's water carries ½ρπa²U², all its displaced water; a wobble slanted with
   cos θ grows first at Re/cos θ (5772 at 60° gives 11 544). Stream speeds, depths and slants other than these are cases.
   No link: the still point m/(2πU) and the swirl's still points Γ/(4πaU) carry π; the thin ring's speed carries a log of 8R/a;
   the speed |w'| at the post's top is given only roughly. */
//@nl
const W_r28phys6=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* flat-wobble: a wobble slanted with cos θ = c behaves like a flat one at Re·c, so it first grows at Re/c */
nl('28·phys6.slant',{cite:'the flat-wobble technique',mk:()=>({c:pick([Q(1,2),Q(3,5),Q(4,5),Q(3,4)])}),
  say:(p,x,nm)=>'between two wide plates a flat wobble first grows at Re = '+nm+' in a made-up flow; a wobble slanted so that cos θ = '+qs(p.c)+' feels only the stream’s part across its crests: give the Re at which it first grows',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qd(x,p.c); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>W_r28phys6(qd(x,p.c),[['the slant is taken to make it grow sooner, at Re cos θ',qm(x,p.c)],['the slant is taken to change nothing',x],['cos θ is squared',qd(x,qm(p.c,p.c))]]),
  ln:(x,p,r)=>'Re_slant = Re/cos θ = '+qs(x)+' ÷ '+qs(p.c)+' = '+r});
sd('28·phys6.re','28·phys6','numbers Re for a flat wobble',()=>pick([60,120,150,180,240,300,360,480,600]));
//@st
const F_r28phys6=v=>v.p/v.q;
const SI_r28phys6=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||F_r28phys6(v)>99999) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const V_r28phys6=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!SI_r28phys6(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* two-function: a source of m square metres a second (per metre of depth) in a stream U makes a body m/U wide far downstream */
const WW_r28phys6=(x,u)=>V_r28phys6(qd(x,u),[[qm(x,u),'the source is multiplied by the stream’s speed'],[qd(x,qm(Q(2),u)),'the width is halved, as if the source fed one side only'],[qd(qm(x,Q(2)),u),'the source is counted twice, once for each side']]);
T('28·phys6.width','28·phys6','square metres a second','metres','the two-function technique',
  q=>{ const v=F_r28phys6(q.v); if(v<=0||v>200) return null; const u=pk([Q(1),Q(3,2),Q(2),Q(5,2),Q(3)].filter(u=>SI_r28phys6(qd(q.v,u))&&WW_r28phys6(q.v,u).length===3)); return u?{u}:null; },
  p=>'that is how much a source sends out a second for each metre of depth, set in an even stream of '+qs(p.u)+' metres a second; all its water is carried downstream inside the body’s outline: find how wide the body is far downstream, in metres',
  (p,x)=>qd(x,p.u),
  (p,x)=>WW_r28phys6(x,p.u));
/* two-function: the flow between two stream lines, per metre of depth, times the depth */
const WD_r28phys6=(x,h)=>V_r28phys6(qm(x,Q(h)),[[qd(x,Q(h)),'the flow per metre is divided by the depth'],[x,'the difference of ψ is taken as the whole flow'],[qm(x,Q(h*h)),'the depth is squared']]);
T('28·phys6.depth','28·phys6','square metres a second','cubic metres a second','the two-function technique',
  q=>{ const v=F_r28phys6(q.v); if(v<=0||v>500) return null; const h=pk([2,3,4,5,6].filter(h=>SI_r28phys6(qm(q.v,Q(h)))&&WD_r28phys6(q.v,h).length===3)); return h?{h}:null; },
  p=>'that is the difference of a flat flow’s flow-count function between two stream lines, the water passing between them for each metre of depth, in a channel '+p.h+' metres deep: find the water passing between them, in cubic metres a second',
  (p,x)=>qm(x,Q(p.h)),
  (p,x)=>WD_r28phys6(x,p.h));
/* round-post: the water runs past the post's sides at twice the stream's speed */
T('28·phys6.side','28·phys6','metres a second','metres a second','the round-post technique',
  q=>{ const v=F_r28phys6(q.v); return v>0&&v<=50&&SI_r28phys6(qm(q.v,Q(2)))&&V_r28phys6(qm(q.v,Q(2)),[[q.v,''],[qm(q.v,Q(4)),''],[qd(q.v,Q(2)),'']]).length===3?{}:null; },
  ()=>'that is the speed of an even stream with no swirl, far from a round post standing in it; on the post the speed is 2U sin θ from the front: find the speed past the post’s sides, in metres a second',
  (p,x)=>qm(x,Q(2)),
  (p,x)=>V_r28phys6(qm(x,Q(2)),[[x,'the post is taken not to change the speed'],[qm(x,Q(4)),'the 4 of the pressure’s 4 sin² θ is taken as the speed’s factor'],[qd(x,Q(2)),'the water is taken to slow at the sides']]));
/* round-post: the pressure at the front, ½ρU² above the far pressure, or at the sides, 3/2 ρU² below, in water */
T('28·phys6.press','28·phys6','metres a second','kilopascals','the round-post technique',
  (q,c)=>{ const v=F_r28phys6(q.v); if(v<=0||v>8) return null; const u2=qm(q.v,q.v), s=pk(['front','sides'].filter(s=>{ const r=s==='front'?qm(u2,Q(1,2)):qm(u2,Q(3,2)); return SI_r28phys6(r); })); return s?{s}:null; },
  p=>p.s==='front'?'that is the speed of an even stream of water, 1,000 kilograms a cubic metre, with no swirl, far from a round post; by the stream technique the pressure on the post is ½ρU²(1 − 4 sin² θ) above the far pressure, θ from the front: find how far the pressure at the very front is above the far pressure, in kilopascals'
    :'that is the speed of an even stream of water, 1,000 kilograms a cubic metre, with no swirl, far from a round post; by the stream technique the pressure on the post is ½ρU²(1 − 4 sin² θ) above the far pressure, θ from the front: find how far the pressure at the post’s sides is below the far pressure, in kilopascals',
  (p,x)=>p.s==='front'?qm(qm(x,x),Q(1,2)):qm(qm(x,x),Q(3,2)),
  (p,x)=>{ const u2=qm(x,x); return p.s==='front'?V_r28phys6(qm(u2,Q(1,2)),[[u2,'the half is left off'],[qm(u2,Q(3,2)),'the sides’ value is read at the front'],[qm(x,Q(1,2)),'the speed is not squared'],[qm(u2,Q(2)),'the speed is doubled before squaring, as at the sides']])
    :V_r28phys6(qm(u2,Q(3,2)),[[qm(u2,Q(1,2)),'the front’s value is given, as if the 4 sin² θ were left out'],[qm(u2,Q(2)),'the 1 inside the bracket is forgotten'],[qm(u2,Q(3)),'the half is left off'],[qm(x,Q(3,2)),'the speed is not squared']]); });
/* circle: a pipe b from the centre of a post of radius a acts with a second pipe a²/b from the centre */
T('28·phys6.image','28·phys6','metres','metres','the circle technique',
  (q,c)=>{ const v=F_r28phys6(q.v); if(v<=0||v>200) return null; const a=pk([Q(1,10),Q(1,5),Q(3,10),Q(1,2),Q(1),Q(2)].filter(a=>F_r28phys6(a)<v&&SI_r28phys6(qd(qm(a,a),q.v))&&V_r28phys6(qd(qm(a,a),q.v),[[qm(qm(a,a),q.v),''],[qd(a,q.v),''],[qa(q.v,qn(a)),''],[qd(q.v,qm(a,a)),'']]).length===3)); return a?{a}:null; },
  p=>'that is how far an upright pipe pouring water stands from the centre of a round post of radius '+qs(p.a)+' m; adding the flipped flow puts the post’s effect as a second pipe on the line between them, a²/b from the centre: find how far that second pipe is from the centre, in metres',
  (p,x)=>qd(qm(p.a,p.a),x),
  (p,x)=>V_r28phys6(qd(qm(p.a,p.a),x),[[qm(qm(p.a,p.a),x),'a² is multiplied by b, not divided'],[qd(p.a,x),'the radius is not squared'],[qa(x,qn(p.a)),'the gap from the post’s edge is given'],[qd(x,qm(p.a,p.a)),'b is divided by a²']]));
/* ring: a ball of radius a whose swirl grows with distance from the axis travels at Γ/(5a) */
const WR_r28phys6=(x,a)=>V_r28phys6(qd(x,qm(Q(5),a)),[[qd(x,a),'the 5 is left out'],[qm(x,qm(Q(5),a)),'the circulation is multiplied by 5a'],[qd(x,qm(Q(2),a)),'the straight pair’s 2 is used for the ball']]);
T('28·phys6.ball','28·phys6','square metres a second','metres a second','the ring technique',
  q=>{ const v=F_r28phys6(q.v); if(v<=0||v>20) return null; const a=pk([Q(1,20),Q(1,10),Q(1,5),Q(1,2)].filter(a=>SI_r28phys6(qd(q.v,qm(Q(5),a)))&&WR_r28phys6(q.v,a).length===3)); return a?{a}:null; },
  p=>'that is the circulation of a ball of air '+qs(p.a)+' m in radius whose swirl grows in step with distance from its axis, so that outside it the flow is the swirl-free flow past a ball: find how fast it travels, in metres a second',
  (p,x)=>qd(x,qm(Q(5),p.a)),
  (p,x)=>WR_r28phys6(x,p.a));
/* least-flow: water displaced by a moving round post carries moving energy ½MU², all of it carried along */
const WE_r28phys6=(x,u)=>{ const u2=qm(u,u); return V_r28phys6(qm(qm(x,u2),Q(1,2)),[[qm(qm(x,u2),Q(1,4)),'the post is taken to carry half its displaced water, as a ball does'],[qm(x,u2),'the half is left off'],[qm(qm(x,u),Q(1,2)),'the speed is not squared']]); };
T('28·phys6.energy','28·phys6','kilograms','joules','the least-flow technique',
  q=>{ const v=F_r28phys6(q.v); if(v<=0||v>20000) return null; const u=pk([Q(1),Q(2),Q(3),Q(1,2),Q(3,2)].filter(u=>SI_r28phys6(qm(qm(q.v,qm(u,u)),Q(1,2)))&&WE_r28phys6(q.v,u).length===3)); return u?{u}:null; },
  p=>'that is the water displaced by a round post started moving at '+qs(p.u)+' metres a second through still water; its flow is swirl-free, and the water’s moving energy is that of all the displaced water at the post’s speed: find that energy, in joules',
  (p,x)=>qm(qm(x,qm(p.u,p.u)),Q(1,2)),
  (p,x)=>WE_r28phys6(x,p.u));
//@src
S('28·phys6.s_river','28·phys6','metres a second','a broad river past a pier',()=>{ const c=pk([[Q(1),'1'],[Q(3,2),'1.5'],[Q(2),'2'],[Q(5,2),'2.5'],[Q(3),'3']]), w=pk(WHO); return {v:c[0],story:w+' times a float on a broad, even river at '+AT()+': it runs at '+c[1]+' metres a second.'}; });
S('28·phys6.s_pipe','28·phys6','square metres a second','a pierced pipe in a pond',()=>{ const c=pk([[Q(1),'1'],[Q(3,2),'1.5'],[Q(2),'2'],[Q(3),'3'],[Q(1,2),'0.5']]), w=pk(WHO); return {v:c[0],story:w+' sets an upright pipe pierced from bed to surface in a pond at '+AT()+': it pours out '+c[1]+' square metres a second for each metre of depth.'}; });
