/* 17·comp3 How Does a Search Engine Rank Pages for Words? (computing, rung 17). Techniques: page-list, rarity, moving, summary,
   lines, key-string, triple, counts. No amount with a real unit on the page (pages, words and counts only), so number links only.
   Numbers only from the page: either word = both lists less the pages on both (5 pages for carrot and cake); rarity weight
   ln(N/n), cake on 4 of 8 pages ln 2, carrot on 2 of 8 ln 4 = 2 ln 2; a count c flattened to c(k + 1)/(c + k), k about 1.2;
   the moved query, old weight plus ¾ of the good page's less ¼ of the bad page's, never below 0; rates per million words
   (300 in two million is 150). Other page counts, list lengths, flatteners and body sizes are cases.
   No link: the summary and triple techniques rank whole lists of words, not one number; the key-string technique maps letters
   to keys; the counts technique's ease score has three-place constants (206.835) that leave no clean answer. */
//@nl
const W_r17comp3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const L2_r17comp3=n=>{ if(!(n>=1)||!Number.isInteger(n)||(n&(n-1))!==0) return null; let k=0; while((1<<k)<n) k++; return k; };
/* page-list: the pages holding either of two words are both lists less the pages on both */
nl('17·comp3.either',{cite:'the page-list technique',mk:()=>{ const b=pick([2,3,4,5,6]); return {b,c:rint(1,b-1)}; },
  say:(p,x,nm)=>'one word’s page list holds '+nm+' pages and another’s holds '+p.b+', and walking the two lists side by side finds '+p.c+' page'+(p.c===1?'':'s')+' on both; give how many pages hold either word',
  f:(x,p)=>{ const n=wh(x); return n&&n>=p.c+1&&n<=900?Q(n+p.b-p.c):null; },
  w:(x,p)=>{ const n=wh(x); return W_r17comp3(Q(n+p.b-p.c),[['the pages on both are counted twice',n+p.b],['the pages on both are given, as for a query needing both words',p.c],['the pages on both are taken off twice',n+p.b-2*p.c],['only the longer list is counted',Math.max(n,p.b)]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.b+' − '+p.c+' = '+r});
/* rarity: a word on n of N pages weighs ln(N/n); where N/n is a power of two, that is a whole number of ln 2 */
nl('17·comp3.rare',{cite:'the rarity technique',mk:()=>({N:pick([8,16,32,64,128,256])}),
  say:(p,x,nm)=>'a site has '+p.N+' pages and a word is on '+nm+' of them; its rarity weight is ln of all the pages over the pages holding it: give that weight as a count of ln 2',
  f:(x,p)=>{ const n=wh(x); if(!n||n>=p.N) return null; const k=L2_r17comp3(p.N/n); return k!==null&&k>=1?Q(k):null; },
  w:(x,p)=>{ const n=wh(x), k=L2_r17comp3(p.N/n); return W_r17comp3(Q(k),[['the log is left out, all over holding taken as the weight',p.N/n],['the pages holding the word are logged, not the ratio',L2_r17comp3(n)||null],['the log of all the pages is taken alone',L2_r17comp3(p.N)],['the ratio is halved, not logged',p.N/n/2>=1&&Number.isInteger(p.N/n/2)?p.N/n/2:null],['a common word is taken to weigh more: one less than the pages holding it',n>1?n-1:null]]); },
  ln:(x,p,r)=>'ln('+p.N+'/'+qs(x)+') = ln '+(p.N/wh(x))+' = '+r+' ln 2'});
/* rarity: a count c on a page is flattened to c(k + 1)/(c + k), so extra mentions add less and less */
nl('17·comp3.flat',{cite:'the rarity technique',mk:()=>({k:pick([Q(6,5),Q(1),Q(2),Q(6,5)])}),
  say:(p,x,nm)=>'a query word appears '+nm+' times on a page, and the ranking flattens a count c to c(k + 1)/(c + k) with k = '+qs(p.k)+'; give the flattened count',
  f:(x,p)=>{ const c=wh(x); if(!c||c<2||c>60) return null; const r=qd(qm(x,qa(p.k,Q(1))),qa(x,p.k)); return r.q<=12?r:null; },
  w:(x,p)=>W_r17comp3(qd(qm(x,qa(p.k,Q(1))),qa(x,p.k)),[['the count is not flattened',x],['the top, k + 1, is given, as if the count were endless',qa(p.k,Q(1))],['the + 1 is left off the top',qd(qm(x,p.k),qa(x,p.k))],['the count is taken as one mention',Q(1)]]),
  ln:(x,p,r)=>qs(x)+' × ('+qs(p.k)+' + 1) ÷ ('+qs(x)+' + '+qs(p.k)+') = '+r});
/* moving: a word's query weight moves by ¾ of its weight in the good page, less ¼ of its weight in the bad page, never below 0 */
nl('17·comp3.move',{cite:'the moving technique',mk:()=>pick([{g:Q(4,3),b:Q(0)},{g:Q(2),b:Q(2)},{g:Q(1),b:Q(1)},{g:Q(0),b:Q(2)},{g:Q(8,3),b:Q(4,3)},{g:Q(4),b:Q(0)}]),
  say:(p,x,nm)=>'a word has weight '+nm+' in a query; it has weight '+qs(p.g)+' in the page a reader marked good and '+qs(p.b)+' in the page marked bad; give its weight in the moved query',
  f:(x,p)=>{ if(!qpos(x)||x.q>4||!qlt(x,Q(20))) return null; const r=qa(x,qa(qm(p.g,Q(3,4)),qn(qm(p.b,Q(1,4))))); return qpos(r)?r:null; },
  w:(x,p)=>W_r17comp3(qa(x,qa(qm(p.g,Q(3,4)),qn(qm(p.b,Q(1,4))))),[['the quarters are swapped',qa(x,qa(qm(p.g,Q(1,4)),qn(qm(p.b,Q(3,4)))))],['the bad page’s weight is added, not taken off',qa(x,qa(qm(p.g,Q(3,4)),qm(p.b,Q(1,4))))],['the old query weight is dropped',qa(qm(p.g,Q(3,4)),qn(qm(p.b,Q(1,4))))],['the pages’ whole weights are used, not ¾ and ¼',qa(x,qa(p.g,qn(p.b)))],['the query is left as typed',x]]),
  ln:(x,p,r)=>qs(x)+' + ¾ × '+qs(p.g)+' − ¼ × '+qs(p.b)+' = '+r});
/* lines: a count in a body of text to a rate per million words */
nl('17·comp3.rate',{cite:'the lines technique',mk:()=>pick([{B:2000000,t:'two million'},{B:500000,t:'half a million'},{B:250000,t:'a quarter of a million'},{B:100000,t:'a hundred thousand'},{B:4000000,t:'four million'}]),
  say:(p,x,nm)=>'a word turns up '+nm+' times in a fixed body of text of '+p.t+' words; give its rate per million words',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1?qm(x,Q(1000000,p.B)):null; },
  w:(x,p)=>W_r17comp3(qm(x,Q(1000000,p.B)),[['the raw count is compared, not a rate',x],['the body is divided by the count',Q(p.B,x.p*1000000)],['the rate is taken per thousand words',qm(x,Q(1000,p.B))],['the million and the body are swapped',qm(x,Q(p.B,1000000))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.t+' × a million = '+r});
sd('17·comp3.counts','17·comp3','pages, counts and weights',()=>pick([2,3,4,6,8,12,40,60,300,25,Q(1,2),1,16]));
