/* 49·comp12 How Can Meaning Be Tested Word by Word? (theory of computing, rung 49). Techniques: kind-of, many-senses, spelled-meaning,
   verb-kind, three-points, down-slot, figure-marking, turn, focus. No amount with a unit on the page, so no stations and no sources:
   number links on the counts the page works with. Numbers only from the page: a word carries every feature of the words above it,
   the tree storing only what is new at each word; five features listed for "bird", the penguin having two; a chain of definitions
   longer than the dictionary has words puts some word in it twice; three points stand in 3! = 6 orders with no ties, 3 × 2 = 6 with
   one pair tied, 13 in all; 4 of 9 words marked as figures, a phrase learned whole counted as one word.
   No link: many-senses, verb-kind, down-slot, turn and focus give yes-or-no verdicts, kinds and directions, not amounts. */
//@nl
const W_r49comp12=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* kind-of: a word d levels below the top of a tree, each word listing f new features, carries f · (d + 1) */
nl('49·comp12.feats',{cite:'the kind-of technique',mk:()=>({f:pick([2,3,4,5])}),
  say:(p,x,nm)=>'in a tree of kinds every word lists '+p.f+' new features, and a word sits '+nm+' levels below the top word; give how many features it carries, its own and those of every word above it',
  f:(x,p)=>{ const d=wh(x); return d!==null&&d>=1&&d<=40?Q(p.f*(d+1)):null; },
  w:(x,p)=>{ const d=wh(x); return W_r49comp12(Q(p.f*(d+1)),[['the top word’s features are forgotten',p.f*d],['only the features listed at the word itself are counted',p.f],['the levels are added to the features, not multiplied',p.f+d+1],['one level too many is counted',p.f*(d+2)],['the words on the way down are counted, not the features',d+1]]); },
  ln:(x,p,r)=>p.f+' new at each of '+qs(x)+' + 1 words on the way down: '+p.f+' × ('+qs(x)+' + 1) = '+r});
/* best-example: a member that lacks m of the n features listed for a word has (n − m)/n of them */
nl('49·comp12.grade',{cite:'the best-example technique',mk:()=>({m:pick([1,2,3])}),
  say:(p,x,nm)=>'a word has '+nm+' features listed for it, and one member of its set lacks '+p.m+' of them; give the share of the listed features that member has',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<=p.m||n>99) return null; const r=Q(n-p.m,n); return r.q<=12?r:null; },
  w:(x,p)=>{ const n=wh(x); return W_r49comp12(Q(n-p.m,n),[['the share it lacks is given',Q(p.m,n)],['the features it has are counted, not taken as a share',n-p.m],['the member is taken to have all of them, since membership is yes or no',1],['the features it has are set over those it lacks',Q(n-p.m,p.m)],['the features it lacks are counted',p.m],['the features it lacks are set over those it has',Q(p.m,n-p.m)]]); },
  ln:(x,p,r)=>'('+qs(x)+' − '+p.m+') ÷ '+qs(x)+' = '+r});
/* spelled-meaning: a chain of definitions in a dictionary of n words must repeat a word by its (n + 1)th word */
nl('49·comp12.loop',{cite:'the spelled-meaning technique',mk:()=>({}),
  say:(p,x,nm)=>'a dictionary of '+nm+' words defines each word by another of its words; following the chain from any word, counting that word as the first, give the place in the chain by which some word must have come twice',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=900?Q(n+1):null; },
  w:x=>{ const n=wh(x); return W_r49comp12(Q(n+1),[['the dictionary’s size is given, though that many words can all differ',n],['the chain is taken to loop by its second word',2],['the chain is taken to run twice through the dictionary',2*n],['one word is taken off for the starting word',n-1]]); },
  ln:(x,p,r)=>qs(x)+' words can fill '+qs(x)+' places all different, so the next place, '+qs(x)+' + 1 = '+r});
/* three-points: n points with exactly one pair tied: choose the pair, then order the n − 1 blocks */
nl('49·comp12.ties',{cite:'the three-points technique',mk:()=>({}),
  say:(p,x,nm)=>'a tense is the order it sets among points on the time line, ties allowed; with '+nm+' points, give how many orders have exactly one pair tied and the rest apart',
  f:x=>{ const n=wh(x); if(n===null||n<3||n>5) return null; let f=1; for(let i=2;i<n;i++) f*=i; return Q(n*(n-1)/2*f); },
  w:x=>{ const n=wh(x); let f=1; for(let i=2;i<n;i++) f*=i; return W_r49comp12(Q(n*(n-1)/2*f),[['the orders with no ties are counted',f*n],['the pairs are counted, not ordered',n*(n-1)/2],['the tied pair is ordered as two points',n*(n-1)*f],['the choice of tied pair is forgotten',f],['the orders with ties of any kind are all counted',n===3?13:null]]); },
  ln:(x,p,r)=>{ const n=wh(x); return 'pick the tied pair, '+n*(n-1)/2+' ways, then order '+(n-1)+' blocks: '+n*(n-1)/2+' × '+(n-1)+'! = '+r; }});
/* figure-marking: the share of a text's words marked as figures */
nl('49·comp12.share',{cite:'the figure-marking technique',mk:()=>({m:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'a text is cut into '+nm+' words, phrases learned whole counted as one, and '+p.m+' of them '+(p.m===1?'is':'are')+' marked as figures; give the share of words marked',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<=p.m||n>99) return null; const r=Q(p.m,n); return r.q<=12?r:null; },
  w:(x,p)=>{ const n=wh(x); return W_r49comp12(Q(p.m,n),[['the share left unmarked is given',Q(n-p.m,n)],['the marked words are set over the unmarked',Q(p.m,n-p.m)],['the share is turned over',Q(n,p.m)],['the marked words are counted, not shared',p.m],['the unmarked words are counted',n-p.m]]); },
  ln:(x,p,r)=>p.m+' ÷ '+qs(x)+' = '+r});
/* figure-marking: a phrase of k words learned whole counts as one word */
nl('49·comp12.units',{cite:'the figure-marking technique',mk:()=>({k:pick([2,3,4])}),
  say:(p,x,nm)=>'a text runs to '+nm+' words as printed, and '+p.k+' of them make one phrase learned whole; give how many words the marker counts',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>p.k&&n<=999?Q(n-p.k+1):null; },
  w:(x,p)=>{ const n=wh(x); return W_r49comp12(Q(n-p.k+1),[['the phrase’s words are counted one by one',n],['the phrase is dropped, not counted as one',n-p.k],['one word is taken off for the phrase',n-1],['the phrase is taken as two words',n-p.k+2],['the phrase’s other words are counted twice, not dropped',n+p.k-1]]); },
  ln:(x,p,r)=>qs(x)+' − '+p.k+' + 1 = '+r});
sd('49·comp12.counts','49·comp12','counts of words, features, levels and points',()=>pick([pick([2,3,4,5]),pick([5,6,7,8,9,10,12]),pick([9,20,40,65,100])]));
