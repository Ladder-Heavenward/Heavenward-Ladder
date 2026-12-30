/* 46·inde3 How Do You Follow a Batch From Raw Material to Shelf? (industrial engineering). Techniques: lot-arrow,
   trace-back-and-forward, mixing-point, cold-chain, life-used, template. Numbers only from the page: 480 cans a pallet
   (11 × 480 = 5280); a step with no record joins every lot on one side to every lot on the other; Q₁₀ of about 3 at −18 °C, the rate
   at T being 3 to the power (T + 18)/10 times the rate at −18 °C; days from paying for raw material to being paid, stock + owed to us
   − we owe (45 + 50 − 40 = 55). The temperatures −8, −28 and 2 °C are made-up cases chosen so the power is whole; −12 °C on the page
   gives 3^0.6, not exact, and is left out. Pallet counts, spell lengths and stock days are made-up cases.
   No link: the mixing-point technique orders a tank’s fills, draws and emptyings, and the cold-chain technique judges a lot by every
   leg behind it; both decide which lots are in scope, an order and not an amount. */
//@nl
const W_r46inde3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* life-used: a spell k tens of degrees warmer than −18 °C runs at 3ᵏ times the rate */
nl('46·inde3.q10',{cite:'the life-used technique',mk:()=>({}),
  say:(p,x,nm)=>'a frozen food loses quality 3 times as fast for every ten degrees warmer, a Q₁₀ of 3, and a warm spell sits '+nm+' tens of degrees above its reference of −18 °C; give how many times the reference rate it loses quality at',
  f:x=>{ const k=wh(x); return k&&k>=1&&k<=6?Q(Math.pow(3,k)):null; },
  w:x=>{ const k=wh(x); return W_r46inde3(Q(Math.pow(3,k)),[['the factor is multiplied by the tens, not raised to them',3*k],['the tens are taken as the factor’s power the other way round',Math.pow(k,3)],['one ten too many is counted',Math.pow(3,k+1)],['the warm time is counted as time at −18 °C',1]]); },
  ln:(x,p,r)=>'3 to the power '+qs(x)+' = '+r});
/* lot-arrow: a step with no record joins every lot in to every lot out */
nl('46·inde3.joins',{cite:'the lot-arrow technique',mk:()=>({k:pick([3,4,6,8,12])}),
  say:(p,x,nm)=>'a mixer that writes no record takes in '+nm+' lots of resin in a month and makes '+p.k+' batches of paint; give how many arrows, lot to batch, the graph must suppose',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n*p.k<=999?Q(n*p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W_r46inde3(Q(n*p.k),[['the lots and batches are added, not paired',n+p.k],['each lot is taken to feed one batch',n],['each batch is taken to take one lot',p.k]]); },
  ln:(x,p,r)=>qs(x)+' lots · '+p.k+' batches = '+r});
sd('46·inde3.counts','46·inde3','counts of lots and tens of degrees',()=>pick([pick([1,2,3]),pick([2,3,4,5,6,10])]));
//@st
const OK_r46inde3=v=>{ if(!v||!(v.p>0)||!nice(v)) return false; let f=qf(v); if(!isFinite(f)||f>99999) return false; while(f>=1000) f/=1000; return f>=1&&Math.abs(f*10-Math.round(f*10))<1e-6; };
const V_r46inde3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r46inde3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
SING['cans']='can'; SING['pallets']='pallet';
/* trace-back-and-forward: pallets reached by a faulty lot to the cans in scope, 480 a pallet */
T('46·inde3.cans','46·inde3','pallets','cans','the trace-back-and-forward technique',
  q=>{ if(q.v.q!==1) return null; const v=qm(q.v,Q(480)); return OK_r46inde3(v)&&V_r46inde3(v,[[q.v,''],[qa(q.v,Q(480)),''],[qm(q.v,Q(48)),''],[qm(q.v,Q(960)),'']]).length===3?{}:null; },
  ()=>'that is how many pallets of paint the arrows forward from a faulty lot reach, each pallet holding 480 cans: find the cans in the recall scope',
  (p,x)=>qm(x,Q(480)),
  (p,x)=>V_r46inde3(qm(x,Q(480)),[[x,'each pallet is taken as one can'],[qa(x,Q(480)),'the cans of a pallet are added, not multiplied'],[qm(x,Q(48)),'a nought is lost from the 480'],[qm(x,Q(960)),'every pallet is counted twice, once back and once forward']]));
/* life-used: minutes at T to minutes at −18 °C, × 3 to the power (T + 18)/10 */
T('46·inde3.warm','46·inde3','minutes','minutes','the life-used technique',
  q=>{ const c=pk([[-8,1],[2,2],[-28,-1]].filter(([T,k])=>{ const F=k>0?Q(Math.pow(3,k)):Q(1,Math.pow(3,-k)), v=qm(q.v,F); return OK_r46inde3(v)&&qf(v)<=999&&V_r46inde3(v,[[q.v,''],[qd(q.v,F),''],[qm(q.v,Q(1+Math.pow(3,k))),''],[qm(q.v,Q(3*Math.abs(k))),'']]).length===3; })); return c?{T:c[0],k:c[1]}:null; },
  p=>'that is how long a pallet of ice cream spends at '+(p.T<0?'−'+(-p.T):p.T)+' °C; its maker gives a Q₁₀ of 3, so its rate of quality loss multiplies by 3 for every ten degrees warmer than −18 °C and divides by 3 for every ten colder: find the time at −18 °C that uses the same life, in minutes',
  (p,x)=>qm(x,p.k>0?Q(Math.pow(3,p.k)):Q(1,Math.pow(3,-p.k))),
  (p,x)=>{ const F=p.k>0?Q(Math.pow(3,p.k)):Q(1,Math.pow(3,-p.k)); return V_r46inde3(qm(x,F),[[x,'the time is counted as time at −18 °C whatever the temperature'],[qd(x,F),'the factor is turned over, as if warmer were kinder'],[qm(x,Q(3*Math.abs(p.k))),'3 is multiplied by the tens of degrees, not raised to them'],[qa(x,qm(x,F)),'the spell’s own minutes are counted on top of the time it stands for']]); });
/* template: days of stock to days from paying for raw material to being paid, stock + owed to us − we owe */
T('46·inde3.cash','46·inde3','days','days','the template technique',
  q=>{ if(!nice(q.v)) return null; const c=pk([[50,40],[30,45],[60,30],[45,30],[50,45],[40,30],[30,40]].filter(([o,w])=>{ const v=qa(q.v,Q(o-w)); return v.p>0&&OK_r46inde3(v)&&qf(v)<=999; })); return c?{o:c[0],w:c[1]}:null; },
  p=>'that is how many days a plant’s paint waits in stock on average; its customers pay '+p.o+' days after delivery and it pays its suppliers '+p.w+' days after their goods arrive, and the standard template scores every chain by its days from paying for raw material to being paid: find those days',
  (p,x)=>qa(x,Q(p.o-p.w)),
  (p,x)=>V_r46inde3(qa(x,Q(p.o-p.w)),[[qa(x,Q(p.o+p.w)),'the days it owes are added, not taken off'],[qa(x,Q(p.w-p.o)),'the two payment terms are swapped'],[Q(p.o),'only the days owed to it are counted'],[x,'only the stock is counted']]),{par:1});
//@src
S('46·inde3.s_pallets','46·inde3','pallets','pallets a faulty lot reached',()=>{ const n=pk([1,2,5,10,11,20,25]), w=pk(WHO); return {v:Q(n),story:w+' follows the records forward from a faulty lot of resin at '+AT()+': they reach '+n+' '+(n===1?'pallet':'pallets')+' of paint.'}; });
S('46·inde3.s_spell','46·inde3','minutes','one leg of a frozen pallet’s trip',()=>{ const n=pk([10,20,30,50,60]), w=pk(WHO); return {v:Q(n),story:w+' reads a temperature logger from a pallet of ice cream at '+AT()+': one leg of its trip lasted '+n+' minutes.'}; });
S('46·inde3.s_stock','46·inde3','days','days of stock',()=>{ const n=pk([20,30,45,60]), w=pk(WHO); return {v:Q(n),story:w+' works out how long paint waits in stock at '+AT()+': '+n+' days on average.'}; });
