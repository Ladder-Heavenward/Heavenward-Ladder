/* 49·stat2 How Do You Measure Speech in a Community? (statistics, linguistics). Techniques: form-line, two-guise, age-time, push,
   fair-asking, levelling. Numbers only from the page: three age bands, twenty speakers each, picked at random within each band;
   dropped t or d 60, 20, 30 and 7 of 100, odds 60/40 = 1.5 and 20/80 = 0.25, ratio 6; eight pairs, one of each pair seen, thirty
   fillers; settlers half, three tenths and a fifth, a form's share the sum of its regions' shares. Totals are dealt cases.
   No link: form-line draws lines on a map, not amounts; two-guise ends in the small-sample interval, whose table values (2.13 for
   sixteen listeners) give hundredths, and stays a reading, not a link. */
//@nl
const W3_r49stat2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q<1||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* push: a form dropped at k of 100 places; the odds of dropping are k over 100 − k */
nl('49·stat2.odds',{cite:'the push technique',mk:()=>({}),
  say:(p,x,nm)=>'a speaker drops a t or d at '+nm+' of 100 places where it could be dropped; give the odds of dropping, dropped over kept',
  f:x=>{ const k=wh(x); if(!k||k>=100) return null; const v=Q(k,100-k); return v.q<=12&&v.p<=999?v:null; },
  w:x=>{ const k=wh(x); return W3_r49stat2(Q(k,100-k),[['the share dropped is taken for the odds',Q(k,100)],['the odds are turned over, kept over dropped',Q(100-k,k)],['the dropped are set over all places plus the dropped',Q(k,100+k)],['the kept share is taken',Q(100-k,100)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ (100 − '+qs(x)+') = '+r});
/* push: the factor a setting multiplies the odds by, odds with it over odds without */
nl('49·stat2.push',{cite:'the push technique',mk:()=>({o:pick([Q(1,4),Q(1,3),Q(1,2),Q(2,3)])}),
  say:(p,x,nm)=>'the odds of dropping a t or d are '+nm+' before a consonant and '+qs(p.o)+' before a vowel, all else the same; give the push of a following consonant, the factor it multiplies the odds by',
  f:(x,p)=>{ if(!x||!(x.p>0)) return null; const v=qd(x,p.o); return v.q<=12&&v.p<=999?v:null; },
  w:(x,p)=>W3_r49stat2(qd(x,p.o),[['the odds are taken away, not divided',qa(x,qn(p.o))],['the odds are multiplied',qm(x,p.o)],['the factor is turned over',qd(p.o,x)]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(p.o)+' = '+r});
/* fair-asking: each person sees one sentence of each pair, plus the fillers */
nl('49·stat2.seen',{cite:'the fair-asking technique',mk:()=>({f:pick([10,20,30])}),
  say:(p,x,nm)=>'a test has '+nm+' pairs of sentences differing in one point, and each person sees one sentence of each pair, half of each kind, mixed with '+p.f+' fillers; give how many sentences each person marks',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n%2===0&&n<=60?Q(n+p.f):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r49stat2(Q(n+p.f),[['each person is shown both halves of every pair',2*n+p.f],['the fillers are left out',n],['only one kind of sentence is counted',n/2+p.f]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.f+' = '+r});
sd('49·stat2.counts','49·stat2','counts of places and pairs, and odds',()=>pick([8,10,12,16,20,25,40,50,60,75,80,90,Q(3,2),Q(1,2),Q(2)]));
//@st
/* age-time: speakers to the speakers in each of three age bands of equal size */
T('49·stat2.bands','49·stat2','people','people','the age-time technique',
  q=>q.v.q===1&&q.v.p%3===0&&q.v.p>=9&&q.v.p<=3000?{}:null,
  ()=>'that is the number of speakers to be recorded in one town at one date, sorted first into three age bands of equal size and picked at random within each: find the speakers in each band',
  (p,x)=>qm(x,Q(1,3)),
  (p,x)=>[[x,'each band is given the whole sample'],[qm(x,Q(3)),'the sample is multiplied by the bands'],[qm(x,Q(1,2)),'two bands are counted, the old and the young']]);
/* levelling: settlers to those bringing one form, the sum of the shares of the regions that use it */
T('49·stat2.settle','49·stat2','people','people','the levelling technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p%10!==0||q.v.p>20000) return null; const m=pk([['the first and second regions',Q(4,5),[Q(1,2),Q(3,10)]],['the second and third regions',Q(1,2),[Q(3,10),Q(1,5)]],['the first and third regions',Q(7,10),[Q(1,2),Q(1,5)]],['the second region alone',Q(3,10),[Q(3,10)]],['the third region alone',Q(1,5),[Q(1,5)]]]); return {d:m[0],s:m[1],f:qf(m[2][0]),n:m[2].length}; },
  p=>'that is the number of a new town’s first settlers, half from a first region, three tenths from a second and a fifth from a third; a form is used in '+p.d+': add up the shares and find how many settlers bring that form',
  (p,x)=>qm(x,p.s),
  (p,x)=>{ const o=[], c=[[qm(x,qa(Q(1),qn(p.s))),'the share of the other forms is taken'],[qm(x,Q(p.n,3)),'the regions are counted as equal'],[qm(x,Q(Math.round(p.f*10),10)),'only the first region using it is counted'],[qm(x,Q(1,2)),'the largest region’s share is taken whatever the form'],[x,'every settler is counted, whatever their region']];
    for(const z of c){ if(!qe(z[0],qm(x,p.s))&&nice(z[0])&&!o.some(y=>qe(y[0],z[0]))) o.push(z); } return o.slice(0,3); });
//@src
S('49·stat2.s_town','49·stat2','people','speakers to record',()=>{ const n=pk([30,60,90,120,150,300]), w=pk(WHO); return {v:Q(n),story:w+' plans a study of how one town speaks, recording at '+AT()+': '+n+' speakers in all.'}; });
S('49·stat2.s_settle','49·stat2','people','a new town’s settlers',()=>{ const n=pk([100,200,500,1000,1500]), w=pk(WHO); return {v:Q(n),story:w+' reads the records of a town founded at '+AT()+': it had '+n.toLocaleString('en-US')+' first settlers.'}; });
