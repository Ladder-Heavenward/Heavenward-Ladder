/* 9·strc2 How Stiff Is a Mix of Fibres and Glue? (structural). Techniques: shape-number, full-load, shares, fill-time, taper.
   Numbers only from the page: glass 2.5 and epoxy 1.2 grams a cubic centimetre; glass 72 and nylon 3 GPa; glass 2,000 MPa,
   0.012 mm wide, glue grip 20 MPa; taper slope 1 in 50 (aircraft, hot and wet) or 1 in 12 (a boat). */
//@nl
/* full-load: the share of its strength a fibre carries on average, from its length in full-load lengths (a plain number) */
nl('9·strc2.share',{cite:'the full-load technique',mk:()=>({}),
  say:(p,x,nm)=>'a fibre in glue is '+nm+' full-load lengths long; give the share of its strength it carries on average',
  f:x=>qpos(x)&&x.q<=4&&qlt(x,Q(13))?(qlt(x,Q(1))?qm(x,Q(1,2)):qsub(Q(1),qd(Q(1,2),x))):null,
  w:x=>[['the share for a fibre shorter than the full-load length is used for every length',qm(x,Q(1,2))],['the fibre is taken to carry its whole strength',Q(1)],['the half is left off the ends',qlt(x,Q(1))?x:qsub(Q(1),qi(x))]],
  ln:(x,p,r)=>(qlt(x,Q(1))?'shorter than full-load: l/(2l_c) = '+qs(x)+'/2 = ':'longer than full-load: 1 − l_c/(2l) = 1 − 1/(2·'+qs(x)+') = ')+r});
/* fill-time: a mould k times as long fills in k² times the time */
nl('9·strc2.fillsq',{cite:'the fill-time technique',mk:()=>({k:pick([2,3,4,Q(1,2)])}),
  say:(p,x,nm)=>'a mould fed from one edge fills in '+nm+' minutes; give the minutes for one '+qs(Q(p.k))+' times as long, all else the same',
  f:(x,p)=>qpos(x)?qm(x,qm(Q(p.k),Q(p.k))):null,
  w:(x,p)=>[['the time is taken to go as the length',qm(x,Q(p.k))],['the time is divided by the square',qd(x,qm(Q(p.k),Q(p.k)))],['the length is cubed',qm(x,qpow(Q(p.k),3))]],
  ln:(x,p,r)=>'fill time goes as length²: '+qs(x)+' · '+qs(Q(p.k))+'² = '+r});
/* taper: the taper's length from the skin's thickness and the slope 1 in n */
nl('9·strc2.taperlen',{cite:'the taper technique',mk:()=>({n:pick([12,50])}),
  say:(p,x,nm)=>'a skin '+nm+' mm thick is mended with a glued taper of slope 1 in '+p.n+'; give the taper’s length each side, in mm',
  f:(x,p)=>qpos(x)?qm(x,Q(p.n)):null,
  w:(x,p)=>[['the thickness is divided by the slope’s 1 in '+p.n+' the wrong way',qd(x,Q(p.n))],['the slope is taken as its upper number',x],['both sides are counted in one taper',qm(x,Q(2*p.n))]],
  ln:(x,p,r)=>'taper length = thickness ÷ slope = '+qs(x)+' × '+p.n+' = '+r});
sd('9·strc2.lengths','9·strc2','fibre lengths, in full-load lengths',()=>pick([Q(1,2),Q(1,4),Q(3,4),Q(2),Q(3),Q(4),Q(5),Q(10)]));
sd('9·strc2.skins','9·strc2','skin thicknesses in mm',()=>pick([1,2,3,4,5,6]));
//@st
/* full-load: megapascals of fibre strength to millimetres of full-load length, l_c = σd/(2τ) */
T('9·strc2.full','9·strc2','megapascals','millimetres','the full-load technique',
  q=>{ const c=pk([[12,20],[12,40],[10,20],[10,25],[20,50]].filter(([d,t])=>{ const v=qm(q.v,Q(d,2000*t)); return nice(v)&&qf(v)>=0.05&&qf(v)<=20; })); return c?{d:c[0],t:c[1]}:null; },
  p=>'that is the strength of a fibre '+qs(Q(p.d,1000))+' mm wide set in glue that grips its skin at no more than '+p.t+' megapascals, and the shortest fibre the glue can load to its strength is σd/(2τ) long: find that length in millimetres',
  (p,x)=>qm(x,Q(p.d,2000*p.t)),
  (p,x)=>[[qm(x,Q(p.d,1000*p.t)),'the grip is taken along the whole fibre, not from one end to the middle'],[qm(x,Q(p.d*2,1000*p.t)),'the 2 is put on top instead of below'],[qd(x,Q(2*p.t)),'the width is left out']]);
/* shares: grams of fibre or resin to cubic centimetres, by the density; the stuff rides as q.sub */
T('9·strc2.vol','9·strc2','grams','millilitres','the shares technique',
  (q,c)=>{ const m=q.sub?([['glass fibre',Q(5,2)],['epoxy',Q(6,5)]].find(a=>a[0]===q.sub)):pk([['glass fibre',Q(5,2)],['epoxy',Q(6,5)]]); if(!m) return null; const v=qd(q.v,m[1]); return nice(v)?{sub:m[0],k:m[1],dealt:!q.sub}:null; },
  p=>(p.dealt?'the grams are of '+p.sub+'; ':'')+'its density is '+qs(p.k)+' grams a cubic centimetre, a cubic centimetre is a millilitre, and each part’s volume is its weight over its density: find the volume in millilitres',
  (p,x)=>qd(x,p.k),
  (p,x)=>[[qm(x,p.k),'the weight is multiplied by the density'],[x,'weight shares are taken as volume shares'],[qd(x,p.k===Q(5,2)?Q(6,5):Q(5,2)),'the other part’s density is used']]);
/* fill-time: minutes for a mould to minutes for one k times as long (same unit: a change, not a new quantity) */
T('9·strc2.fill','9·strc2','minutes','minutes','the fill-time technique',
  q=>{ const k=pk([2,3].filter(k=>nice(qm(q.v,Q(k*k)))&&qf(q.v)*k*k<=600)); return k?{k}:null; },
  p=>'that is how long resin takes to fill a mould fed from one edge; at the same pressure, through the same cloth, a mould '+p.k+' times as long takes the length squared times as long: find the new fill time in minutes',
  (p,x)=>qm(x,Q(p.k*p.k)),
  (p,x)=>[[qm(x,Q(p.k)),'the fill time is taken to grow as the length'],[qm(x,Q(p.k*p.k*p.k)),'the length is cubed'],[qd(x,Q(p.k*p.k)),'the longer mould is taken to fill faster']]);
/* taper: millimetres of skin to millimetres of taper, slope 1 in n */
T('9·strc2.taper','9·strc2','millimetres','millimetres of taper','the taper technique',
  q=>{ const n=pk([12,50].filter(n=>qf(q.v)<=8&&nice(qm(q.v,Q(n))))); return n?{n}:null; },
  p=>'that is the thickness of a skin mended with a glued patch on a taper of slope 1 in '+p.n+' ('+(p.n===50?'glue judged hot and damp, as on an aircraft':'as on a boat')+'); the taper’s length is the thickness over the slope: find it in millimetres',
  (p,x)=>qm(x,Q(p.n)),
  (p,x)=>[[qd(x,Q(p.n)),'the thickness is divided by '+p.n+' instead of multiplied'],[qm(x,Q(2*p.n)),'both sides of the hole are counted in one taper'],[qa(x,Q(p.n)),p.n+' is added to the thickness']]);
SING['millimetres of taper']='millimetre of taper';
/* the patch: taper length each side to the patch across a hole of w mm */
T('9·strc2.patch','9·strc2','millimetres of taper','millimetres','the taper technique',
  q=>{ const w=pk([10,20,30,40,50]); return nice(q.v)?{w}:null; },
  p=>'that is the length of the taper each side of a hole '+p.w+' mm wide, and the patch spans the hole and a taper on each side: find the patch’s width in millimetres',
  (p,x)=>qa(Q(p.w),qm(x,Q(2))),
  (p,x)=>[[qa(Q(p.w),x),'the taper is counted on one side only'],[qm(x,Q(2)),'the hole is left out'],[qa(x,Q(2*p.w)),'the hole is counted twice and the taper once']],{par:1});
//@src
S('9·strc2.s_cloth','9·strc2','grams','dry cloth for a panel',()=>{ const n=pk([150,300,450,600,750,900]), w=pk(WHO); return {v:Q(n),sub:'glass fibre',story:w+' weighs the dry glass cloth for a panel at '+AT()+': '+n+' grams.'}; });
S('9·strc2.s_fibre','9·strc2','megapascals','a fibre’s strength off a sheet',()=>{ const n=pk([1000,1500,2000,2500,3000]), w=pk(WHO); return {v:Q(n),story:w+' reads from a maker’s sheet at '+AT()+' that a glass fibre breaks at '+n.toLocaleString('en-US')+' megapascals.'}; });
S('9·strc2.s_skin','9·strc2','millimetres','a damaged skin',()=>{ const n=pk([1,2,3,4]), w=pk(WHO); return {v:Q(n),story:w+' measures a damaged carbon skin at '+AT()+': it is '+n+' mm thick.'}; });
//@rg
/* the share of its strength a fibre carries, against its length in full-load lengths */
K({id:'9·strc2.load',step:'9·strc2',title:'how much a fibre carries',make(){
  /* the length is a/b full-load lengths; the share carried is a/(2b) below 1 and 1 − b/(2a) above it, written as fractions */
  const s=l=>l<1?l/2:1-1/(2*l), L=pk([[1,2],[1,4],[3,4],[2,1],[3,1],[4,1],[5,1]]), [a,b]=L;
  const F=(p,q)=>{ const g=(x,y)=>y?g(y,x%y):x, d=g(p,q); return q/d===1?String(p/d):(p/d)+'/'+(q/d); }, SH=(p,q)=>p<q?F(p,2*q):F(2*p-q,2*p);
  const right=SH(a,b), o=four(right,[F(a,2*b),'1',SH(a+b,b),a<b?F(a,b):F(a-b,a),'1/2']); if(!o) return null;
  return card(this,{ix:a+'/'+b,fig:plot({x:[0,6],y:[0,1],sx:1,sy:0.25,ly:1,xl:'length, in full-load lengths',yl:'share of strength',parts:[{t:'fn',f:s,from:0.02,to:6,n:120},{t:'dots',pts:[[1,0.5]]}]},'the share of its strength a fibre carries against its length'),
    ask:'The curve gives the share of its strength a fibre in glue carries on average. What share does a fibre '+F(a,b)+' full-load lengths long carry?',right,opts:o,
    why:'Full-load technique: below the full-load length the share is l/(2l_c); above it 1 − l_c/(2l). At '+F(a,b)+' that is '+right+'. '+(a<b?'':F(a,2*b)+' takes the short-fibre piece past where it stops. ')+'The dot at length 1, share 1/2, is where the two pieces meet.'}); }});
