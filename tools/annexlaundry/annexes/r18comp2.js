/* 18·comp2 How Does a Screen Turn Lines Into Dots? (computing). Techniques: step-and-carry, midpoint, shared-ink, pairing, spreading,
   window-cut, edge-by-edge, switching, corner-rule. Dots, crossings and columns are counts with no unit of the web, so number links only.
   Numbers from the page: a line from (0, 0) to (8, 3), one dot a column, step up when the true line is more than half a row above;
   the circle test 4x² + (2y − 1)² against 4r², radius 5; shares of ink 0.625 and 0.375; crossings 0, 2, 6, 8 filled in pairs; a line
   from x = −2 entering at t = 1/4; each dot split into four.
   No link: spreading, edge-by-edge and switching walk lists of dots and corners, not amounts; the corner rule compares colours. */
//@nl
const W_r18comp2=(r,c)=>{ const o=[]; for(const [why,v0] of c){ const v=typeof v0==='number'?(Number.isInteger(v0)?Q(v0):null):v0; if(!v||!(v.p>0)||!sm(v)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* step-and-carry: the row lit in column c, the nearest row, staying down at exactly half */
nl('18·comp2.row',{cite:'the step-and-carry technique',mk:()=>({a:pick([2,3,4,5]),c:pick([3,4,5,6,7])}),
  say:(p,x,nm)=>'a line runs from dot (0, 0) to dot ('+nm+', '+p.a+'), one dot lit a column, stepping up only when the true line is more than half a row above the lit row; give the row lit in column '+p.c,
  f:(x,p)=>{ const n=wh(x); if(!n||n<=p.a||n<p.c||n>60) return null; const r=Math.ceil((2*p.a*p.c-n)/(2*n)); return r>=1?Q(r):null; },
  w:(x,p)=>{ const n=wh(x), h=p.a*p.c/n, r=Math.ceil((2*p.a*p.c-n)/(2*n)); return W_r18comp2(Q(r),[['the true height is cut down to a whole row',Math.floor(h)],['the true height is always rounded up',Math.ceil(h)],['a row is climbed every column',p.c],['the line is taken to climb the rise in every column it runs',Math.round(h)+1]]); },
  ln:(x,p,r)=>'true height '+p.a+' × '+p.c+' ÷ '+qs(x)+' = '+qs(Q(p.a*p.c,wh(x)))+', nearest row = '+r});
/* shared-ink: the upper dot's share is how far the true line is above the lower dot */
nl('18·comp2.ink',{cite:'the shared-ink technique',mk:()=>({a:pick([1,2,3,5]),c:pick([1,2,3,5])}),
  say:(p,x,nm)=>'a softened line runs from dot (0, 0) to dot ('+nm+', '+p.a+'), and in column '+p.c+' the dots below and above the true line share the ink; give the upper dot’s share',
  f:(x,p)=>{ const n=wh(x); if(!n||n<=p.a||n<p.c||n>12) return null; const h=Q(p.a*p.c,n), fr=qsub(h,Q(Math.floor(p.a*p.c/n))); return qpos(fr)?fr:null; },
  w:(x,p)=>{ const n=wh(x), h=Q(p.a*p.c,n), fr=qsub(h,Q(Math.floor(p.a*p.c/n))); return W_r18comp2(fr,[['the lower dot’s share is given',qsub(Q(1),fr)],['the whole height is given, rows and all',h],['the ink is split half and half',Q(1,2)]]); },
  ln:(x,p,r)=>'height '+p.a+' × '+p.c+' ÷ '+qs(x)+' = '+qs(Q(p.a*p.c,wh(x)))+', above the lower dot by '+r});
/* midpoint: the first column's test value, 4 · 1² + (2r − 1)² */
nl('18·comp2.mid',{cite:'the midpoint technique',mk:()=>({}),
  say:(p,x,nm)=>'a circle of radius '+nm+' is drawn round dot (0, 0) from its top, and column 1 tests the point halfway between the two choices with 4x² + (2y − 1)², y the row above; give the test value, to set against 4r²',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=15?Q(4+(2*n-1)*(2*n-1)):null; },
  w:x=>{ const n=wh(x); return W_r18comp2(Q(4+(2*n-1)*(2*n-1)),[['the bound 4r² is given, not the test',4*n*n],['the halfway point is left out, testing the row itself',4+4*n*n],['the 4 is not cleared from the halves',Q(4+(2*n-1)*(2*n-1),4)]]); },
  ln:(x,p,r)=>'4 × 1² + (2 × '+qs(x)+' − 1)² = '+r});
/* pairing: sorted crossings filled in pairs */
nl('18·comp2.fill',{cite:'the pairing technique',mk:()=>({}),
  say:(p,x,nm)=>'a row crosses the edges of a shape at '+nm+' points, none at a corner, sorted across the row; give how many runs of the row are filled',
  f:x=>{ const n=wh(x); return n&&n>=2&&n%2===0&&n<=200?Q(n/2):null; },
  w:x=>{ const n=wh(x); return W_r18comp2(Q(n/2),[['every crossing is taken to start a run',n],['every gap between crossings is filled',n-1],['the pieces the row is cut into are counted',n+1]]); },
  ln:(x,p,r)=>qs(x)+' crossings ÷ 2 = '+r});
/* window-cut: how far along a line crosses the left edge, x = 0 */
nl('18·comp2.enter',{cite:'the window-cut technique',mk:()=>({b:pick([1,2,3,4,6,8])}),
  say:(p,x,nm)=>'a line runs from an end at x = −'+nm+' to an end at x = '+p.b+', across a window’s left edge x = 0; written as part of the way along from the first end, give how far along it crosses that edge',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1?Q(n,n+p.b):null; },
  w:(x,p)=>{ const n=wh(x); return W_r18comp2(Q(n,n+p.b),[['the part of the way is measured from the far end',Q(p.b,n+p.b)],['the part outside is put over the part inside, not the whole',Q(n,p.b)],['the crossing is taken as halfway',Q(1,2)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ ('+qs(x)+' + '+p.b+') = '+r});
/* corner-rule: each dot split into four */
nl('18·comp2.big',{cite:'the corner-rule technique',mk:()=>({h:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a small picture is '+nm+' dots across and '+p.h+' dots high, and enlarging splits each dot into four quarters; give the dots of the enlarged picture',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1?Q(4*n*p.h):null; },
  w:(x,p)=>{ const n=wh(x); return W_r18comp2(Q(4*n*p.h),[['only one side is doubled',2*n*p.h],['the dots are counted before enlarging',n*p.h],['each side is taken four times over',16*n*p.h]]); },
  ln:(x,p,r)=>'4 × '+qs(x)+' × '+p.h+' = '+r});
sd('18·comp2.counts','18·comp2','dots, columns and crossings',()=>pick([2,3,4,5,6,8,10,12]));
