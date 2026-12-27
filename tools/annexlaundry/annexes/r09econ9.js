/* 9·econ9 How Is Tax Split Across Borders and Regions? (economics, rung 9). Techniques: apportionment, relief, gross-up,
   interest-cap, chain, top-up, equalisation. Numbers only from the page: shares of sales, payroll and property 50/20/20, 30/50/40,
   20/30/40; branch taxed 15% abroad, 25% at home, or 30% abroad; company rate 30%, owners at 45% and 20%; interest 600,000 on
   earnings of 1,000,000 against a cap of 30% (the cellar's 10% to 30%); royalties of 95 on 100 at 12.5%, 94 on 95 at 25%;
   a 15% floor; regions at 3,000 a head against a standard of 4,250. Other shares, rates and regions are made-up cases.
   The page names no currency: amounts ride as dollars, the web's money unit. Profits stay under 100,000 (the card limit).
   No new units: dollars, thousand people and thousand dollars are the web's own. All techniques linked, as stations. */
//@st
const F_r09econ9=a=>a.p/a.q;
const V_r09econ9=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q>12||F_r09econ9(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const P_r09econ9=n=>Q(n,100);
/* apportionment: a profit to the part one state taxes, by the plain average of its sales, payroll and property shares */
T('9·econ9.apportion','9·econ9','dollars','dollars','the apportionment technique',
  q=>{ if(F_r09econ9(q.v)<100) return null; const c=pk([[50,20,20],[30,50,40],[20,30,40],[40,40,10],[60,30,30],[10,40,40]].filter(c=>nice(qm(q.v,Q(c[0]+c[1]+c[2],300))))); return c?{s:c[0],y:c[1],r:c[2]}:null; },
  p=>'that is the yearly profit of a firm that does business in several states; one state holds '+p.s+'% of its sales, '+p.y+'% of its payroll and '+p.r+'% of its property, and taxes the profit by the plain average of the three shares: find the part of the profit that state taxes, in dollars',
  (p,x)=>qm(x,Q(p.s+p.y+p.r,300)),
  (p,x)=>V_r09econ9(qm(x,Q(p.s+p.y+p.r,300)),[[qm(x,P_r09econ9(p.s)),'the sales share is used alone'],[qm(x,P_r09econ9(p.s+p.y+p.r)),'the three shares are added but not averaged'],[qm(x,P_r09econ9(p.y)),'the payroll share is used alone'],[qm(x,P_r09econ9(p.r)),'the property share is used alone'],[qd(x,Q(3)),'the profit is split equally among three states']]));
/* relief: a profit earned abroad to the total tax it pays, under credit (the greater of the two taxes) or exemption (the foreign tax) */
T('9·econ9.relief','9·econ9','dollars','dollars','the relief technique',
  (q,c)=>{ if(F_r09econ9(q.v)<100) return null; const k=pk([[15,25,'c'],[30,25,'c'],[15,25,'e'],[10,20,'c'],[35,30,'c'],[12,30,'e'],[20,30,'e']].filter(k=>nice(qm(q.v,P_r09econ9(k[0])))&&nice(qm(q.v,P_r09econ9(k[1]))))); return k?{f:k[0],h:k[1],m:k[2]}:null; },
  p=>'that is a profit a firm earns through a branch abroad; the branch’s land taxes it at '+p.f+'%, the firm’s home land taxes its firms at '+p.h+'%, and the home land relieves a profit taxed abroad '+(p.m==='c'?'by credit, taxing it and subtracting the foreign tax, never below nothing':'by exemption, taxing none of it')+': find the total tax the profit pays in both lands, in dollars',
  (p,x)=>qm(x,P_r09econ9(p.m==='c'?Math.max(p.f,p.h):p.f)),
  (p,x)=>{ const r=qm(x,P_r09econ9(p.m==='c'?Math.max(p.f,p.h):p.f)); return V_r09econ9(r,[[qm(x,P_r09econ9(p.f+p.h)),'no relief is given, so both lands tax it in full'],
    ...(p.m==='c'?(p.h>p.f?[[qm(x,P_r09econ9(p.f)),'the exemption’s total, the foreign tax alone, is given'],[qm(x,P_r09econ9(p.h-p.f)),'only the tax left to pay at home is counted']]
      :[[qm(x,P_r09econ9(p.h)),'the home land is taken to refund what the foreign land overtaxed'],[qm(x,P_r09econ9(p.f-p.h)),'the overtaxed gap is counted as the tax']])
    :[[qm(x,P_r09econ9(p.h)),'the credit’s total, the greater of the two taxes, is given'],[qm(x,P_r09econ9(p.h-p.f)),'the home land’s tax less the foreign tax is counted instead']]),
    [qm(x,P_r09econ9(Math.min(p.f,p.h))),'the lesser of the two taxes is taken']]); });
/* gross-up: a dividend to the profit it came from, dividend over one less the company rate */
T('9·econ9.grossup','9·econ9','dollars','dollars','the gross-up technique',
  q=>{ const t=pk([30,20,25,40,50].filter(t=>nice(qd(q.v,P_r09econ9(100-t)))&&F_r09econ9(q.v)>=10&&F_r09econ9(q.v)<=50000)); return t?{t}:null; },
  p=>'that is a dividend paid out of profit already taxed at the company rate of '+p.t+'%; to tax it, the owner’s land first grosses it up to the profit it came from, the dividend over one less the company rate: find that profit, in dollars',
  (p,x)=>qd(x,P_r09econ9(100-p.t)),
  (p,x)=>V_r09econ9(qd(x,P_r09econ9(100-p.t)),[[qm(x,P_r09econ9(100+p.t)),'the company rate is added on to the dividend'],[qm(x,P_r09econ9(100-p.t)),'the dividend is multiplied by one less the rate, not divided'],[qd(x,P_r09econ9(p.t)),'the dividend is divided by the company rate itself'],[x,'the dividend is taxed as paid, not grossed up']]));
/* gross-up: the grossed-up profit to what more the owner pays, owner's rate less the company's credit */
T('9·econ9.owner','9·econ9','dollars','dollars','the gross-up technique',
  (q,c)=>{ if(F_r09econ9(q.v)<20) return null; const k=pk([[45,30],[40,30],[50,30],[45,25],[40,20],[35,30]].filter(k=>nice(qm(q.v,P_r09econ9(k[0]-k[1])))&&nice(qm(qm(q.v,P_r09econ9(100-k[1])),P_r09econ9(k[0]-k[1]))))); return k?{r:k[0],t:k[1]}:null; },
  p=>'that is a profit grossed up from a dividend, a profit that bore company tax at '+p.t+'%; the owner’s rate is '+p.r+'%, and the company’s tax is set against the owner’s as a credit: find what more the owner pays, in dollars',
  (p,x)=>qm(x,P_r09econ9(p.r-p.t)),
  (p,x)=>V_r09econ9(qm(x,P_r09econ9(p.r-p.t)),[[qm(x,P_r09econ9(p.r)),'the company’s tax is not set against the owner’s'],[qm(qm(x,P_r09econ9(100-p.t)),P_r09econ9(p.r-p.t)),'the tax is worked on the dividend as paid, not on the grossed-up profit'],[qm(x,P_r09econ9(p.t)),'the company’s tax is given'],[qm(qm(x,P_r09econ9(100-p.t)),P_r09econ9(p.r)),'the dividend as paid is taxed at the owner’s rate and the credit forgotten']]));
/* interest-cap: earnings before interest to the interest allowed, the lesser of what was paid and a share of the earnings */
T('9·econ9.cap','9·econ9','dollars','dollars','the interest-cap technique',
  (q,c)=>{ if(F_r09econ9(q.v)<100) return null; const k=pk([[60,30],[20,30],[40,30],[50,20],[10,30],[60,10],[25,20]].filter(k=>{ const a=qm(q.v,P_r09econ9(k[0])), b=qm(q.v,P_r09econ9(k[1])); return a.q===1&&nice(b); })); return k?{k:k[0],c:k[1],P:qm(q.v,P_r09econ9(k[0])).p}:null; },
  p=>'that is a firm’s earnings before interest in a year; it paid its owner abroad '+p.P.toLocaleString('en-US')+' dollars of interest, and its land allows interest against profit only up to '+p.c+'% of the earnings before interest, the lesser of what was paid and that share: find the interest allowed, in dollars',
  (p,x)=>qm(x,P_r09econ9(Math.min(p.k,p.c))),
  (p,x)=>V_r09econ9(qm(x,P_r09econ9(Math.min(p.k,p.c))),[[qm(x,P_r09econ9(Math.max(p.k,p.c))),'the greater of the two is taken, not the lesser'],[Q(p.P),'all the interest paid is allowed'],[qm(x,P_r09econ9(p.c)),'the cap is allowed though less was paid'],[qm(x,P_r09econ9(100-Math.min(p.k,p.c))),'the profit left to tax is given, not the interest allowed'],[qm(x,P_r09econ9(p.c*(100-p.k)/100)),'the cap is taken on the earnings after interest']]));
/* chain: a profit in one land to that land's tax, its rate on what stops there after the royalty paid on */
T('9·econ9.chain','9·econ9','dollars','dollars','the chain technique',
  (q,c)=>{ if(F_r09econ9(q.v)<100) return null; const k=pk([[95,Q(1,8),'12.5'],[90,Q(1,4),'25'],[80,Q(1,10),'10'],[95,Q(1,4),'25'],[60,Q(1,5),'20'],[94,Q(1,4),'25']].filter(k=>nice(qm(qm(q.v,P_r09econ9(100-k[0])),k[1]))&&nice(qm(q.v,k[1])))); return k?{s:k[0],r:k[1],t:k[2]}:null; },
  p=>'that is a profit a firm earns in a land that taxes profit at '+p.t+'%; the firm pays '+p.s+'% of that profit on to a sister firm abroad as a royalty, and royalties are set against profit, so the land taxes only what stops there: find the tax in that land, in dollars',
  (p,x)=>qm(qm(x,P_r09econ9(100-p.s)),p.r),
  (p,x)=>V_r09econ9(qm(qm(x,P_r09econ9(100-p.s)),p.r),[[qm(x,p.r),'the royalty is not set against the profit'],[qm(qm(x,P_r09econ9(p.s)),p.r),'the royalty that leaves is taxed, not what stops'],[qm(x,P_r09econ9(100-p.s)),'what stops is given, not the tax on it']]));
/* top-up: a profit in a land with a low own rate to the top-up, the floor less the own rate, times the profit */
T('9·econ9.topup','9·econ9','dollars','dollars','the top-up technique',
  q=>{ if(F_r09econ9(q.v)<40) return null; const o=pk([[Q(5),'5'],[Q(10),'10'],[Q(25,2),'12.5'],[Q(15,2),'7.5'],[Q(9),'9']].filter(o=>nice(qm(q.v,qd(qa(Q(15),qn(o[0])),Q(100)))))); return o?{o:o[0],t:o[1]}:null; },
  p=>'that is the profit a large group books in one land, where its own rate, the tax paid there over the profit there, is '+p.t+'%; a floor of 15% applies, and the top-up is the floor less the own rate, never below nothing, times the profit: find the top-up, in dollars',
  (p,x)=>qm(x,qd(qa(Q(15),qn(p.o)),Q(100))),
  (p,x)=>V_r09econ9(qm(x,qd(qa(Q(15),qn(p.o)),Q(100))),[[qm(x,P_r09econ9(15)),'the own rate is not taken off the floor'],[qm(x,qd(p.o,Q(100))),'the tax already paid there is given'],[qm(x,qd(qa(Q(15),p.o),Q(100))),'the own rate is added to the floor, not taken off']]));
/* equalisation: a region's people to its payment, the shortfall a head below the standard times the people */
T('9·econ9.equal','9·econ9','thousand people','thousand dollars','the equalisation technique',
  q=>{ if(!(q.v.p>0)) return null; const k=pk([[4250,3000],[4000,3500],[5000,4800],[3000,2900],[4250,4000],[2000,1500],[3600,3000]].filter(k=>nice(qm(q.v,Q(k[0]-k[1])))&&F_r09econ9(qm(q.v,Q(k[0])))<=99999)); return k?{S:k[0],R:k[1]}:null; },
  p=>'that is a region’s people, in thousands; at the standard rate it could raise '+p.R.toLocaleString('en-US')+' dollars a head, and the standard, the revenue of the whole country over all its people, is '+p.S.toLocaleString('en-US')+' dollars a head; a region below it is paid the shortfall a head times its people: find the payment, in thousand dollars',
  (p,x)=>qm(x,Q(p.S-p.R)),
  (p,x)=>V_r09econ9(qm(x,Q(p.S-p.R)),[[qm(x,Q(p.S)),'the whole standard is paid a head'],[qm(x,Q(p.R)),'the region’s own revenue a head is paid'],[Q(p.S-p.R),'the shortfall a head is given, not times the people'],[qm(x,Q(p.S+p.R)),'the shortfall is taken as the sum, not the gap']]));
//@src
S('9·econ9.s_profit','9·econ9','dollars','a firm’s yearly profit',()=>{ const n=pk([10000,20000,30000,40000,60000,80000,90000]), w=pk(WHO); return {v:Q(n),story:w+' reads a firm’s yearly accounts at '+AT()+': a profit of '+n.toLocaleString('en-US')+' dollars.'}; });
S('9·econ9.s_region','9·econ9','thousand people','a region’s people',()=>{ const n=pk([10,20,25,40,50,60]), w=pk(WHO); return {v:Q(n),story:w+' looks up a region in the census at '+AT()+': '+n+' thousand people.'}; });
