/* 5·bio3 What Happens When Genes Hide Each Other? (genetics, rung 5: whole numbers only here). Techniques: masking, adding-genes,
   X-row, matching, banding, error, chart-pattern, set-letter, crossing-back, merit. Numbers only from the page: the sixteen cells
   merged as 9 : 3 : 4, 9 : 7, 12 : 3 : 1 and 15 : 1; n genes give row 2n of the choosing table, 2n + 1 shades; a patched daughter
   one quarter, with white one quarter times one half; a brother or sister matches fully one time in four, half in two, none in four;
   cabbage 18 (C, 9 a set), a hybrid's count the sum of half each parent's; selfing leaves one gene in 2ⁿ mixed (one in 64 after six),
   n crosses back leave one in 2ⁿ⁺¹ from the wild strain; a calf's merit half the sum of its parents' (bull +40 kg, cow +10 kg).
   No link: banding reads an address (7q31.2) whose digits are places, not an amount; the error technique lists the gametes a fault
   makes and says they are not equally likely; the chart-pattern technique reads who passes a trait, not a number. */
//@nl
const W3_r05bio3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(typeof v!=='number'||!Number.isInteger(v)||v<=0||v>999||v===r||o.some(z=>z[1]===v)) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r05bio3=(r,c)=>W3_r05bio3(r,c).length===3?r:null;
/* masking: when n offspring fall in each sixteenth of the grid, the merged class holds k times n */
const PAT_r05bio3=[
  {how:'a double recessive form of one gene hides the other gene',parts:'9 : 3 : 4',k:4,w:[[1,'only the 1 is counted, not the 3 merged with it'],[3,'only the 3 is counted, not the 1 merged with it'],[9,'the largest class is read instead']]},
  {how:'a colour needs a dominant form of both genes',parts:'9 : 7',k:7,w:[[9,'the coloured class is read instead'],[3,'only one of the 3s is counted'],[4,'only one 3 and the 1 are merged']]},
  {how:'a dominant form of one gene hides the other gene',parts:'12 : 3 : 1',k:12,w:[[9,'only the 9 is counted, not the 3 merged with it'],[3,'the middle class is read instead'],[15,'the other 3 is merged in too']]},
  {how:'a dominant form of either gene is enough',parts:'15 : 1',k:15,w:[[1,'the 1 is read instead'],[12,'one of the 3s is left out'],[9,'only the 9 is counted']]}];
const C_merge_r05bio3=(n,P)=>P.w.map(([k,why])=>[why,n*k]);
nl('5·bio3.merged',{cite:'the masking technique',mk:()=>({i:rint(0,3)}),
  say:(p,x,nm)=>{ const P=PAT_r05bio3[p.i]; return 'two parents each carry two genes in mixed form, and '+P.how+', so the sixteen equally likely cells of the grid merge into '+P.parts+'; among many offspring, '+nm+' are expected in each sixteenth, so give how many are expected in the merged class of '+P.k+' sixteenths'; },
  f:(x,p)=>{ const n=wh(x), P=PAT_r05bio3[p.i]; return n>=1&&n*P.k<=999?OK_r05bio3(n*P.k,C_merge_r05bio3(n,P)):null; },
  w:(x,p)=>{ const n=wh(x), P=PAT_r05bio3[p.i]; return W3_r05bio3(n*P.k,C_merge_r05bio3(n,P)); },
  ln:(x,p,r)=>PAT_r05bio3[p.i].k+' sixteenths × '+qs(x)+' = '+r});
/* adding-genes: n genes, each copy adding a unit or not, give 0 to 2n units: 2n + 1 shades */
const C_shade_r05bio3=n=>[['the genes are counted, not their copies',n+1],['the shade with no adding copy is forgotten',2*n],['each gene is taken as one shade',n],['the copies are taken as one more than twice the genes, then doubled',4*n+2]];
nl('5·bio3.shades',{cite:'the adding-genes technique',mk:()=>({}),
  say:(p,x,nm)=>'a trait is set by '+nm+' genes, each in a form that adds one unit and a form that adds none, and every plant has two copies of each gene; give how many shades the trait can show',
  f:x=>{ const n=wh(x); return n>=2&&n<=40?OK_r05bio3(2*n+1,C_shade_r05bio3(n)):null; },
  w:x=>{ const n=wh(x); return W3_r05bio3(2*n+1,C_shade_r05bio3(n)); },
  ln:(x,p,r)=>'0 to 2 × '+qs(x)+' adding copies: 2 × '+qs(x)+' + 1 = '+r});
/* X-row: a patched mother (one orange X, one black X, Ss) and a black tom (ss): patched daughters one in 4, with white one in 8 */
const C_patch_r05bio3=(n,wt)=>wt?[['the white gene’s stage is left out',n/4],['the X stage is taken as a half',n/2],['the white stage is halved twice',n/16],['the two chances are added, not multiplied',3*n/4]]
  :[['every daughter is taken as patched',n/2],['the white gene’s half is multiplied in, though white was not asked',n/8],['sons are counted as patched too',3*n/4]];
nl('5·bio3.patched',{cite:'the X-row technique',mk:()=>({wt:pick([0,1])}),
  say:(p,x,nm)=>'a cat patched orange and black, with one orange X and one black X and one gene for white patches, Ss, is mated to a black tom, ss; of '+nm+' kittens, give how many are expected to be patched daughters'+(p.wt?' with white patches':''),
  f:(x,p)=>{ const n=wh(x); return n>=8&&n<=999&&n%(p.wt?8:4)===0?OK_r05bio3(p.wt?n/8:n/4,C_patch_r05bio3(n,p.wt)):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r05bio3(p.wt?n/8:n/4,C_patch_r05bio3(n,p.wt)); },
  ln:(x,p,r)=>qs(x)+(p.wt?' × ¼ × ½ = ':' × ¼ = ')+r});
/* matching: a brother or sister matches both marker sets one time in four */
const C_match_r05bio3=n=>[['the chance of a half match, one in two, is used',n/2],['the chance of no full match, three in four, is used',3*n/4],['full, half and none are taken as equally likely',n/3],['every brother and sister is taken to match',n]];
nl('5·bio3.match',{cite:'the matching technique',mk:()=>({}),
  say:(p,x,nm)=>'a register holds '+nm+' brothers and sisters of people who need a kidney, each tested against their own brother or sister; give how many are expected to match both marker sets fully',
  f:x=>{ const n=wh(x); return n>=4&&n<=999&&n%4===0?OK_r05bio3(n/4,C_match_r05bio3(n)):null; },
  w:x=>{ const n=wh(x); return W3_r05bio3(n/4,C_match_r05bio3(n)); },
  ln:(x,p,r)=>qs(x)+' × ¼ = '+r});
/* set-letter: a hybrid's count is half each parent's count added; a cabbage has 18, two sets of 9 */
const C_hyb_r05bio3=n=>[['the whole body-cell counts are added, as in the doubled plant',n+18],['only the first parent’s count is halved',n/2+18],['the cabbage’s set is left out',n/2],['only the cabbage’s count is halved',n+9]];
nl('5·bio3.hybrid',{cite:'the set-letter technique',mk:()=>({}),
  say:(p,x,nm)=>'a plant species has '+nm+' chromosomes in a body cell, two full sets, and is crossed with a cabbage, 18, two sets of 9; give the hybrid’s count',
  f:x=>{ const n=wh(x); return n>=4&&n<=200&&n%2===0?OK_r05bio3(n/2+9,C_hyb_r05bio3(n)):null; },
  w:x=>{ const n=wh(x); return W3_r05bio3(n/2+9,C_hyb_r05bio3(n)); },
  ln:(x,p,r)=>qs(x)+' ÷ 2 + 18 ÷ 2 = '+r});
/* set-letter: a seedless hybrid's cell doubles its count, so every chromosome has a partner */
const C_dbl_r05bio3=n=>[['the count is left as it was',n],['one chromosome is added to give the odd one a partner',n+1],['the count is halved, as for a gamete',n%2===0?n/2:null],['the count is doubled twice',4*n]];
nl('5·bio3.double',{cite:'the set-letter technique',mk:()=>({}),
  say:(p,x,nm)=>'a hybrid plant has '+nm+' chromosomes, one set from each parent, none with a partner of its own set, so it sets almost no seed; give the count of the fertile plant made when a cell doubles its count',
  f:x=>{ const n=wh(x); return n>=5&&n<=120?OK_r05bio3(2*n,C_dbl_r05bio3(n)):null; },
  w:x=>{ const n=wh(x); return W3_r05bio3(2*n,C_dbl_r05bio3(n)); },
  ln:(x,p,r)=>'2 × '+qs(x)+' = '+r});
/* crossing-back: each generation of selfing halves the share of genes still mixed: one in 2ⁿ */
const C_self_r05bio3=n=>[['the halvings are added, not multiplied',2*n],['one generation too many is halved',Math.pow(2,n+1)],['the first generation is not counted',Math.pow(2,n-1)],['the generations are squared',n*n]];
nl('5·bio3.selfed',{cite:'the crossing-back technique',mk:()=>({c:pick([0,1]),g:pick([2,3,4])}),
  say:(p,x,nm)=>p.c?'a plant mixed in '+nm+' of its genes fertilises itself for '+p.g+' generations, and its line is followed down; give about how many of those genes are still mixed':'a plant mixed in every gene fertilises itself for '+nm+' generations; give one gene in how many is still mixed',
  f:(x,p)=>{ const n=wh(x); if(p.c){ const k=Math.pow(2,p.g); return n>=k&&n%k===0&&n<=999?OK_r05bio3(n/k,C_selfn_r05bio3(n,p.g)):null; } return n>=2&&n<=9?OK_r05bio3(Math.pow(2,n),C_self_r05bio3(n)):null; },
  w:(x,p)=>{ const n=wh(x); return p.c?W3_r05bio3(n/Math.pow(2,p.g),C_selfn_r05bio3(n,p.g)):W3_r05bio3(Math.pow(2,n),C_self_r05bio3(n)); },
  ln:(x,p,r)=>p.c?qs(x)+' halved '+p.g+' times = '+r:'one in 2 to the power '+qs(x)+' = one in '+r});
const C_selfn_r05bio3=(n,g)=>[['the share is halved once only',n/2],['one generation too many is halved',n/Math.pow(2,g+1)],['the genes that became pure are counted instead',n-n/Math.pow(2,g)],['the share is halved one generation too few',n/Math.pow(2,g-1)]];
/* crossing-back: after the first cross, each cross back halves the wild share: one in 2ⁿ⁺¹ after n crosses back */
const C_cb_r05bio3=n=>[['the first cross is not counted',Math.pow(2,n)],['one cross too many is counted',Math.pow(2,n+2)],['the halves are added, not multiplied',2*(n+1)],['the share from the best strain is given as one in how many',null]];
nl('5·bio3.crossback',{cite:'the crossing-back technique',mk:()=>({}),
  say:(p,x,nm)=>'a best strain is crossed with a wild strain, and the offspring are crossed back to the best strain '+nm+' times in a row; give one gene in how many still comes from the wild strain',
  f:x=>{ const n=wh(x); return n>=1&&n<=8?OK_r05bio3(Math.pow(2,n+1),C_cb_r05bio3(n)):null; },
  w:x=>{ const n=wh(x); return W3_r05bio3(Math.pow(2,n+1),C_cb_r05bio3(n)); },
  ln:(x,p,r)=>'one in 2 to the power '+qs(x)+' + 1 = one in '+r});
sd('5·bio3.counts','5·bio3','offspring, genes, crosses and chromosomes',()=>pick([2,3,4,5,6,16,32,48,64,20,36,38]));
//@st
const V3_r05bio3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(typeof v!=='number'||!Number.isInteger(v)||v<=0||v>99999||v===r||o.some(z=>z[0].p===v)) continue; o.push([Q(v),why]); } return o.slice(0,3); };
/* merit: a bull's rated passed-on merit and the cow's give the calf half their sum (added, so no walk back) */
const C_merit_r05bio3=(n,c)=>[[n+c,'the sum is not halved'],[n/2,'the cow’s merit is left out'],[n/2+c,'only the bull’s merit is halved'],[n,'the bull’s merit is taken as the calf’s']];
T('5·bio3.merit','5·bio3','kilograms','kilograms','the merit technique',
  (q,c0)=>{ if(q.v.q!==1) return null; const n=q.v.p; if(!(n>=2&&n<=200&&n%2===0)) return null; const c=pk([10,20,30].filter(c=>V3_r05bio3((n+c)/2,C_merit_r05bio3(n,c)).length===3)); return c?{c}:null; },
  p=>'that is the merit a breed society rates a bull at, the kilograms by which his calves are expected to beat the breed’s average calf at weaning; the cow he is put to is rated at '+p.c+' kg, and each parent hands on half its genes: find the calf’s expected merit in kilograms',
  (p,x)=>Q((x.p+p.c)/2),
  (p,x)=>V3_r05bio3((x.p+p.c)/2,C_merit_r05bio3(x.p,p.c)),{par:1});
//@src
S('5·bio3.s_bull','5·bio3','kilograms','a bull’s rating',()=>{ const n=pk([20,30,40,50,60]), w=pk(WHO); return {v:Q(n),story:w+' reads a bull’s rating in a breed society’s book at '+AT()+': his calves are expected to weigh '+n+' kilograms more than the breed’s average at weaning.'}; });
