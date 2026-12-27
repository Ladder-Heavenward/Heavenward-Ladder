/* 5·math3 How Can You Count Without Counting One by One? (combinatorics, rung 5). Techniques: removal, sort-and-add,
   count-two-ways, single-out, first-gap, six-around, add-the-new, broken-pattern, three-above, load, pairing, piece-count.
   Numbers only from the page: a cup of 13 players, 12 matches; 6 by 4 squares need 23 snaps; an 8 by 8 board holds 204 squares
   (six times the sum of the first n squares is n(n + 1)(2n + 1)); six posts, 6 · 3 = 18 ends, 9 strings; runners 0 to 4, teams of
   three by the highest, 1 + 3 + 6 = 10; fountains 1, 1, 2, 5, 14, 42; pancake 1 + n(n + 1)/2; circle 1 + C(n,2) + C(n,4), six points
   31; three-way table middles 1, 1, 3, 7, 19 and rides that never dip 2, 4, 9; a pyramid row’s loads add to the people above it
   (1 + 2 + 3 + 4 = 10); cards 1 to 2N, gaps add to N · N; k lines, 3 · triangles ≤ k(k − 2).
   No units on the page: number links only, on whole counts (every link refuses non-whole and non-positive counts).
   No link: the six-around technique is a check that two products are equal, not a step from one number to another. */
//@nl
const W_r05math3=(r,c)=>{ const R=typeof r==='number'?Q(r):r, o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0&&v<=999?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(R&&qe(q,R))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const CH_r05math3=(n,k)=>{ if(k<0||k>n) return 0; let r=1; for(let i=1;i<=k;i++) r=r*(n-k+i)/i; return Math.round(r); };
/* three-way table: entry k places from the middle in row n */
const TW_r05math3=(n,k)=>{ let row=[1]; for(let i=0;i<n;i++){ const nx=[]; for(let j=0;j<row.length+2;j++) nx.push((row[j-2]||0)+(row[j-1]||0)+(row[j]||0)); row=nx; } const m=(row.length-1)/2; return row[m+k]||0; };
const CAT_r05math3=[1,1,2,5,14,42,132,429];
/* removal: every match sends one player home, so a cup of n players has n − 1 matches */
nl('5·math3.matches',{cite:'the removal technique',mk:()=>({}),
  say:(p,x,nm)=>'a knockout cup starts with '+nm+' players; each match sends one player home and a player with no opponent waits a round; give how many matches are played until one is left',
  f:x=>{ const n=wh(x); return n!==null&&n>=4&&n<=999?Q(n-1):null; },
  w:x=>{ const n=wh(x); return W_r05math3(n-1,[['the players are counted, not the players sent home',n],['only the first round’s matches are counted',Math.floor(n/2)],['each match is taken to send two players home',(n-1)%2===0?(n-1)/2:null],['the rounds are counted, not the matches',Math.ceil(Math.log2(n))],['every two players are taken to meet once',n*(n-1)/2],['each match is taken to send two home, rounded up',Math.ceil(n/2)]]); },
  ln:(x,p,r)=>'one match for each player out: '+qs(x)+' − 1 = '+r});
/* sort-and-add: the squares of every size on an n by n board, 1² + 2² + … + n² = n(n + 1)(2n + 1) ÷ 6 */
nl('5·math3.squares',{cite:'the sort-and-add technique',mk:()=>({}),
  say:(p,x,nm)=>'a square board is '+nm+' small squares each way; sort the squares drawn on it by size, from 1 by 1 to the whole board, and add the piles: give how many squares it has',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=13?Q(n*(n+1)*(2*n+1)/6):null; },
  w:x=>{ const n=wh(x); return W_r05math3(n*(n+1)*(2*n+1)/6,[['only the smallest squares are counted',n*n],['the sizes are added, not their squares',n*(n+1)/2],['six times the sum is given, the closed count not divided',n*(n+1)*(2*n+1)],['the biggest square is left out',(n-1)*n*(2*n-1)/6]]); },
  ln:(x,p,r)=>'1² + … + '+qs(x)+'² = '+qs(x)+' · '+(wh(x)+1)+' · '+(2*wh(x)+1)+' ÷ 6 = '+r});
/* count-two-ways: n posts, each sends n − 3 string ends, two ends a string */
nl('5·math3.strings',{cite:'the count-two-ways technique',mk:()=>({}),
  say:(p,x,nm)=>'a bed with '+nm+' sides has a post at each corner, and a string joins every two posts that are not next to each other; count the string ends two ways and give how many strings there are',
  f:x=>{ const n=wh(x); return n!==null&&n>=4&&n<=30?Q(n*(n-3)/2):null; },
  w:x=>{ const n=wh(x); return W_r05math3(n*(n-3)/2,[['the ends are counted and not halved',n*(n-3)],['neighbouring posts are joined too',n*(n-1)/2],['one post’s strings are given',n-3],['each post is taken to send a string to every other post, not halved',n*(n-1)]]); },
  ln:(x,p,r)=>qs(x)+' · '+(wh(x)-3)+' ends ÷ 2 ends a string = '+r});
/* single-out: teams of three from runners numbered 0 up, whose highest number is m: the other two from the m numbers below */
nl('5·math3.highest',{cite:'the single-out technique',mk:()=>({}),
  say:(p,x,nm)=>'teams of three are picked from runners numbered from 0 up; single out the highest number on a team, and give how many teams have '+nm+' as their highest number',
  f:x=>{ const m=wh(x); return m!==null&&m>=3&&m<=30?Q(m*(m-1)/2):null; },
  w:x=>{ const m=wh(x); return W_r05math3(m*(m-1)/2,[['the other two are chosen from 0 to m, the highest itself among them',m*(m+1)/2],['the pairs are counted in order, not halved',m*(m-1)],['the teams are taken from 1 to m, so 0 is left out',(m-1)*(m-2)/2],['one team is counted for each number below',m],['all teams with a highest up to it are added',m<=17?m*(m+1)*(m-1)/6:null]]); },
  ln:(x,p,r)=>'the other two from the '+qs(x)+' numbers below: '+qs(x)+' · '+(wh(x)-1)+' ÷ 2 = '+r});
/* first-gap: fountains of coins on a bottom row of m, a sum of products of smaller counts */
nl('5·math3.fountain',{cite:'the first-gap technique',mk:()=>({}),
  say:(p,x,nm)=>'a fountain of coins has '+nm+' coins in its bottom row, each coin above resting in a dip between two below; single out the first empty dip of the second row and give how many fountains there are',
  f:x=>{ const m=wh(x); return m!==null&&m>=3&&m<=7?Q(CAT_r05math3[m]):null; },
  w:x=>{ const m=wh(x); return W_r05math3(CAT_r05math3[m],[['the count is taken to double with each coin',Math.pow(2,m-1)],['the fountains of one coin fewer are given',CAT_r05math3[m-1]],['the parts are added, not multiplied',m+1],['the fountains of one coin more are given',CAT_r05math3[m+1]],['the products are left out and only the first and last pieces counted',2*CAT_r05math3[m-1]]]); },
  ln:(x,p,r)=>{ const m=wh(x); return 'F('+m+') = '+[...Array(m).keys()].map(j=>CAT_r05math3[j]+' · '+CAT_r05math3[m-1-j]).join(' + ')+' = '+r; }});
/* add-the-new: n straight cuts of a pancake, cut k adds k pieces: 1 + n(n + 1)/2 */
nl('5·math3.pancake',{cite:'the add-the-new technique',mk:()=>({}),
  say:(p,x,nm)=>'a pancake is cut by '+nm+' straight cuts, each new cut crossing every earlier one at points of its own; count what each cut adds and give the most pieces',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=30?Q(1+n*(n+1)/2):null; },
  w:x=>{ const n=wh(x); return W_r05math3(1+n*(n+1)/2,[['the pancake before any cut is forgotten',n*(n+1)/2],['each cut is taken to add one piece',n+1],['the pieces are taken to double with each cut',n<=9?Math.pow(2,n):null],['the doubled sum is not halved',1+n*(n+1)],['the cuts are squared',n*n]]); },
  ln:(x,p,r)=>'1 + (1 + 2 + … + '+qs(x)+') = 1 + '+qs(x)+' · '+(wh(x)+1)+' ÷ 2 = '+r});
/* broken-pattern: n points round a circle, all joined: 1 + C(n,2) + C(n,4) regions */
nl('5·math3.circle',{cite:'the broken-pattern technique',mk:()=>({}),
  say:(p,x,nm)=>'a circle has '+nm+' points marked round it, every two joined by a straight line and no three lines meeting inside; count the start, the lines and the crossings, and give how many regions there are',
  f:x=>{ const n=wh(x); return n!==null&&n>=6&&n<=12?Q(1+CH_r05math3(n,2)+CH_r05math3(n,4)):null; },
  w:x=>{ const n=wh(x); return W_r05math3(1+CH_r05math3(n,2)+CH_r05math3(n,4),[['the doubling of the first cases is trusted',n<=10?Math.pow(2,n-1):null],['the crossings are forgotten',1+CH_r05math3(n,2)],['the region at the start is forgotten',CH_r05math3(n,2)+CH_r05math3(n,4)],['the lines are forgotten',1+CH_r05math3(n,4)],['each crossing is counted for every pair of lines, not every four points',1+CH_r05math3(n,2)+CH_r05math3(CH_r05math3(n,2),2)]]); },
  ln:(x,p,r)=>{ const n=wh(x); return '1 + '+CH_r05math3(n,2)+' + '+CH_r05math3(n,4)+' = '+r; }});
/* three-above: the rides that never dip below the start, the middle entry less the entry two to its side */
nl('5·math3.ride',{cite:'the three-above technique',mk:()=>({}),
  say:(p,x,nm)=>'a lift goes up a floor, stays or goes down a floor each minute; read row '+nm+' of the three-way table and give the rides of that many minutes that end where they began and never go below the start',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=8?Q(TW_r05math3(n,0)-TW_r05math3(n,2)):null; },
  w:x=>{ const n=wh(x); return W_r05math3(TW_r05math3(n,0)-TW_r05math3(n,2),[['the rides that dip are kept, so the middle entry is given',TW_r05math3(n,0)],['the entry one to the side is taken off, not two',TW_r05math3(n,0)-TW_r05math3(n,1)],['the entry two to the side is given',TW_r05math3(n,2)],['the choosing table, two above, is used for the middle',CH_r05math3(n,Math.floor(n/2))]]); },
  ln:(x,p,r)=>{ const n=wh(x); return 'middle less two to the side: '+TW_r05math3(n,0)+' − '+TW_r05math3(n,2)+' = '+r; }});
/* load: the loads of a row of a pyramid add to the people above it, 1 + 2 + … + (k − 1) */
nl('5·math3.load',{cite:'the load technique',mk:()=>({}),
  say:(p,x,nm)=>'a pyramid of people has one on top, two under, and so on, each person weighing 1; give the loads of row '+nm+' added together, the check on a row’s loads',
  f:x=>{ const k=wh(x); return k!==null&&k>=3&&k<=30?Q(k*(k-1)/2):null; },
  w:x=>{ const k=wh(x); return W_r05math3(k*(k-1)/2,[['the row itself is counted with the people above it',k*(k+1)/2],['the doubled sum is not halved',k*(k-1)],['each row above is taken as one person',k-1],['the people of the row itself are counted instead',k],['the loads of the row above are given',(k-1)*(k-2)/2]]); },
  ln:(x,p,r)=>(wh(x)===3?'1 + 2':'1 + 2 + … + '+(wh(x)-1))+' = '+(wh(x)-1)+' · '+qs(x)+' ÷ 2 = '+r});
/* pairing: cards 1 to 2N in two hands sorted opposite ways: the gaps add to the big half less the small half, N · N */
nl('5·math3.gaps',{cite:'the pairing technique',mk:()=>({}),
  say:(p,x,nm)=>'two hands of '+nm+' cards each are dealt from the cards 1 up to twice that count, one sorted up and the other down, and set in pairs; give the gaps in the pairs added together',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=20?Q(n*n):null; },
  w:x=>{ const n=wh(x); return W_r05math3(n*n,[['the small half’s sum is given',n*(n+1)/2],['the big half’s sum is given',n*(3*n+1)/2],['every card is added',n*(2*n+1)],['each pair is taken to have a gap of 1',n]]); },
  ln:(x,p,r)=>'big half less small half: '+qs(x)+' · '+qs(x)+' = '+r});
/* piece-count: k lines make at most k(k − 2) ÷ 3 separate triangles, the largest whole number */
nl('5·math3.triangles',{cite:'the piece-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a page has '+nm+' straight lines, no two parallel and no three through one point; each line has inner pieces between its crossings and a triangle uses three pieces, none shared: give the cap on separate triangles',
  f:x=>{ const k=wh(x); return k!==null&&k>=4&&k<=40?Q(Math.floor(k*(k-2)/3)):null; },
  w:x=>{ const k=wh(x); return W_r05math3(Math.floor(k*(k-2)/3),[['the pieces are not divided by three',k*(k-2)],['each line is taken to have k − 1 inner pieces, one for each crossing',Math.floor(k*(k-1)/3)],['the cap is rounded up, not down',Math.ceil(k*(k-2)/3)],['each piece is taken to border two triangles',Math.floor(2*k*(k-2)/3)],['one triangle is counted for each line',k]]); },
  ln:(x,p,r)=>{ const k=wh(x); return '3 · triangles ≤ '+k+' · '+(k-2)+' = '+k*(k-2)+', so at most '+r; }});
sd('5·math3.counts','5·math3','counts of players, posts, lines and cuts',()=>pick([pick([13,24,16,32]),pick([3,4,5,6,8]),pick([3,4,5,6,7]),pick([5,6,7,8,9,10])]));
