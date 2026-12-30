/* 49·comp11 How Do You Test What a Sentence's Tree Looks Like? (computing, rung 49). Techniques: base-line, leaving-out,
   question-word, self-word, chain, merge.
   No amount with a unit on the page, so no stations and no sources: number links only, on the counts the page works with.
   Numbers from the page: doer, verb and thing done to on the base line, every other word hanging below; a "same" mark copies the
   doer, and a "new" mark fixes it with two people in play and leaves two choices with three; a bundle holds features of one value each,
   or a value left missing. Word counts, people and features are cases, said as cases.
   No link: the leaving-out, question-word and self-word techniques say whether a run is a group, a gap in reach or a reading allowed,
   answers of yes and no, not counts. */
//@nl
const W_r49comp11=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const PW_r49comp11=x=>{ const n=wh(x); return n!==null&&n>0?n:null; };
/* base-line: three words on the base line, every other word hanging below */
nl('49·comp11.hang',{cite:'the base-line technique',mk:()=>({}),
  say:(p,x,nm)=>'a sentence of '+nm+' words has one doer, one verb and one thing done to, each a single word; drawn on a base line, give how many words hang on slants or flat lines below it',
  f:x=>{ const n=PW_r49comp11(x); return n&&n>=5&&n<=999?Q(n-3):null; },
  w:x=>{ const n=PW_r49comp11(x); return W_r49comp11(Q(n-3),[['the base line is taken to hold the verb alone',n-1],['the doer and the thing done to are taken to hang too, the verb alone on the line',n-1],['every word is counted',n],['the base line is taken to hold two words',n-2]]); },
  ln:(x,p,r)=>qs(x)+' − 3 = '+r});
/* chain: with p people in play a "new" mark leaves p − 1 choices */
nl('49·comp11.choices',{cite:'the chain technique',mk:()=>({}),
  say:(p,x,nm)=>'a story told as a chain of verbs has '+nm+' people in play; give how many doers a “new” mark on a verb leaves for the next verb',
  f:x=>{ const n=PW_r49comp11(x); return n&&n>=2&&n<=999?Q(n-1):null; },
  w:x=>{ const n=PW_r49comp11(x); return W_r49comp11(Q(n-1),[['“new” is taken to mean the other one, always',1],['the doer of the marked verb is kept among the choices',n],['the doer and one more are ruled out',n-2]]); },
  ln:(x,p,r)=>qs(x)+' − 1 = '+r});
/* chain: with three people in play each "new" mark leaves two choices, so k new marks leave 2ᵏ lists of doers */
nl('49·comp11.lists',{cite:'the chain technique',mk:()=>({}),
  say:(p,x,nm)=>'a story with three people in play is told as one chain of verbs, the first doer named, and '+nm+' of its marks are “new”, the rest “same”; give how many lists of doers the marks allow',
  f:x=>{ const k=PW_r49comp11(x); return k&&k<=9?Q(Math.pow(2,k)):null; },
  w:x=>{ const k=PW_r49comp11(x); return W_r49comp11(Q(Math.pow(2,k)),[['each new mark is taken to leave three choices',Math.pow(3,k)],['the choices are added, not multiplied',2*k],['“new” is taken to fix the doer',1],['one choice is counted for each mark',k+1]]); },
  ln:(x,p,r)=>'2 choices at each of '+qs(x)+' new marks: 2^'+qs(x)+' = '+r});
/* merge: f features, each one of v values or missing, give (v + 1)^f bundles */
nl('49·comp11.bundles',{cite:'the merge technique',mk:()=>({v:pick([1,2,2,3])}),
  say:(p,x,nm)=>'words are written as bundles of '+nm+' features, each feature '+(p.v===1?'given its one value':'given one of '+p.v+' values')+' or left missing; give how many bundles there can be',
  f:(x,p)=>{ const f=PW_r49comp11(x); return f&&Math.pow(p.v+1,f)<=999?Q(Math.pow(p.v+1,f)):null; },
  w:(x,p)=>{ const f=PW_r49comp11(x); return W_r49comp11(Q(Math.pow(p.v+1,f)),[['the missing value is forgotten',Math.pow(p.v,f)],['the values are added over the features',(p.v+1)*f],['the power is turned round',Math.pow(f,p.v+1)]]); },
  ln:(x,p,r)=>'('+p.v+' + 1)^'+qs(x)+' = '+r});
sd('49·comp11.counts','49·comp11','counts of words, people and features',()=>pick([pick([2,3,4]),pick([5,6,7,8,9,10,12]),pick([1,2,3,4,5])]));
