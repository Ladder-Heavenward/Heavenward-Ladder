/* 5·nav7 How Do You Give Every Place on Earth a Code? (navigation, rung 5). Techniques: code-room, prefix, square-number, halving,
   sheet, road-position. Numbers only from the page: 26 letters, 26 · 26 = 676 two-letter codes; a nine-digit number split by 10⁶ into
   a three-digit prefix and six boat digits; quarter digits and tens of latitude and longitude, 4 · 9 · 18 = 648 squares, each added
   letter halves the side and multiplies the count by 4; web tiles 2ᶻ columns and 2ᶻ rows, 4ᶻ tiles; 8 by 8 sheets of 7.5 minutes,
   columns 1 to 8 from the east, west of column 8 is column 1 of the next block; the size on paper is the ground over the scale
   (1 to 24,000, a world series at 1 to a million); posts numbered by distance, a rebuilt stretch adding a jump. Small schemes in the
   links (three-digit numbers, maps at 1 to 25,000 or 50,000) are made-up cases.
   Every link takes whole, positive counts except the side link, which halves any positive side.
   No link: the halving code itself (its digits are east-or-west answers, not amounts); the tile column needs a longitude east of
   −180 and the page writes west longitudes as negatives, which wait past rung 5. */
//@nl
const W_r05nav7=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* code-room: k marks from an alphabet of a signs give aᵏ codes */
nl('5·nav7.codes',{cite:'the code-room technique',mk:()=>({k:pick([2,2,3])}),
  say:(p,x,nm)=>'a code is '+p.k+' marks long, each mark chosen from an alphabet of '+nm+' signs; give how many codes the scheme allows',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<2) return null; const r=Math.pow(n,p.k); return r<=999?Q(r):null; },
  w:(x,p)=>{ const n=wh(x), r=Math.pow(n,p.k); return W_r05nav7(Q(r),[['the choices for each mark are added, not multiplied',p.k*n],['one mark too few is counted',Math.pow(n,p.k-1)],['the alphabet and the marks are swapped in the power',Math.pow(p.k,n)],['the codes are taken as the alphabet times itself once more than the marks',Math.pow(n,p.k+1)]]); },
  ln:(x,p,r)=>Array(p.k).fill(qs(x)).join(' · ')+' = '+r});
/* prefix: a three-digit number with a prefix of k digits; the prefix is the whole part of the number over 10 to the free digits */
nl('5·nav7.front',{cite:'the prefix technique',mk:()=>({k:pick([1,2])}),
  say:(p,x,nm)=>'a fixed-length identity number of three digits is '+nm+', and its first '+(p.k===1?'digit is':p.k+' digits are')+' the prefix that names a region; give the prefix',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=100&&n<=999?Q(Math.floor(n/Math.pow(10,3-p.k))):null; },
  w:(x,p)=>{ const n=wh(x), d=Math.pow(10,3-p.k); return W_r05nav7(Q(Math.floor(n/d)),[['the remainder is given, the digits after the prefix',n%d],['the number is cut at the wrong place',Math.floor(n/(p.k===1?10:100))],['the last digit is read as the prefix',n%10],['the prefix is rounded, not cut',Math.round(n/d)]]); },
  ln:(x,p,r)=>qs(x)+' = '+Math.pow(10,3-p.k)+' · '+r+' + '+(wh(x)%Math.pow(10,3-p.k))+': prefix '+r});
/* prefix: the rest is the remainder after dividing by 10 to the free digits */
nl('5·nav7.rest',{cite:'the prefix technique',mk:()=>({k:pick([1,2])}),
  say:(p,x,nm)=>'a fixed-length identity number of three digits is '+nm+'; its first '+(p.k===1?'digit is':p.k+' digits are')+' the prefix and the rest pick out one item; give the number the rest makes',
  f:(x,p)=>{ const n=wh(x), d=Math.pow(10,3-p.k); return n!==null&&n>=100&&n<=999&&n%d>0?Q(n%d):null; },
  w:(x,p)=>{ const n=wh(x), d=Math.pow(10,3-p.k); return W_r05nav7(Q(n%d),[['the prefix is given, the whole part, not the remainder',Math.floor(n/d)],['the number is cut at the wrong place',n%(p.k===1?10:100)],['the first digits are read as the item',Math.floor(n/10)],['the prefix is taken off as a plain number, not as its place',n-Math.floor(n/d)]]); },
  ln:(x,p,r)=>qs(x)+' = '+Math.pow(10,3-p.k)+' · '+Math.floor(wh(x)/Math.pow(10,3-p.k))+' + '+r+': the rest is '+r});
/* prefix: a country with n items needs enough prefixes, each holding 10 to the free digits */
nl('5·nav7.prefixes',{cite:'the prefix technique',mk:()=>({f:pick([1,2])}),
  say:(p,x,nm)=>'in a scheme of fixed-length numbers, each prefix leaves '+p.f+' free digit'+(p.f===1?'':'s')+' after it; a country has '+nm+' items to number: give the fewest prefixes it must be given',
  f:(x,p)=>{ const n=wh(x), d=Math.pow(10,p.f); return n!==null&&n>d&&n<=999?Q(Math.ceil(n/d)):null; },
  w:(x,p)=>{ const n=wh(x), d=Math.pow(10,p.f); return W_r05nav7(Q(Math.ceil(n/d)),[['the last, part-full prefix is dropped',Math.floor(n/d)],['each prefix is taken to hold one item per free digit',Math.ceil(n/p.f)],['one free digit too many is counted',Math.ceil(n/(10*d))],['each prefix is taken to hold one fewer than a power of ten',Math.ceil(n/(d-1))+1]]); },
  ln:(x,p,r)=>'each prefix holds 10'+(p.f===1?'':'²')+' = '+Math.pow(10,p.f)+'; '+qs(x)+' ÷ '+Math.pow(10,p.f)+', rounded up = '+r});
/* square-number: the whole part of a latitude over 10 is its tens */
nl('5·nav7.tens',{cite:'the square-number technique',mk:()=>({}),
  say:(p,x,nm)=>'a place lies '+nm+' degrees north of the equator; for its ten-degree square, give the whole part of that over 10',
  f:x=>qpos(x)&&x.p>=10*x.q&&x.p<90*x.q?Q(Math.floor(x.p/(10*x.q))):null,
  w:x=>W_r05nav7(Q(Math.floor(x.p/(10*x.q))),[['the units are kept, not the tens',x.q===1?x.p%10:null],['the division is rounded up',Math.ceil(x.p/(10*x.q))],['the share over 10 is kept, not its whole part',qd(x,Q(10))],['the degrees are rounded to the nearest ten',Math.round(x.p/(10*x.q))]]),
  ln:(x,p,r)=>qs(x)+' = 10 · '+r+' + '+qs(qsub(x,Q(10*Math.floor(x.p/(10*x.q)))))+': tens '+r});
/* square-number: each added letter cuts every square into four */
nl('5·nav7.letters',{cite:'the square-number technique',mk:()=>({L:pick([1,2])}),
  say:(p,x,nm)=>'a scheme numbers '+nm+' squares; '+(p.L===1?'one added letter cuts':p.L+' added letters each cut')+' every square into four by halving its side: give how many squares the longer codes name',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<1) return null; const r=n*Math.pow(4,p.L); return r<=999?Q(r):null; },
  w:(x,p)=>{ const n=wh(x); return W_r05nav7(Q(n*Math.pow(4,p.L)),[['halving the side is taken to halve the count instead of quartering it',n*Math.pow(2,p.L)],['the letters are taken to add squares, not split them',n+4*p.L],['each letter is taken to multiply by 4 once in all',n*4*p.L],['the letters are taken to multiply by 4 once too often',n*Math.pow(4,p.L+1)]]); },
  ln:(x,p,r)=>qs(x)+(p.L===1?' · 4':' · 4 · 4')+' = '+r});
/* square-number: each added letter halves the side */
nl('5·nav7.side',{cite:'the square-number technique',mk:()=>({L:pick([1,2,3])}),
  say:(p,x,nm)=>'a numbered square is '+nm+' degrees on a side, and '+(p.L===1?'one letter is':p.L+' letters are')+' added to its code; give the side of the smaller square, in degrees',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qd(x,Q(Math.pow(2,p.L))); return r.q<=12?r:null; },
  w:(x,p)=>W_r05nav7(qd(x,Q(Math.pow(2,p.L))),[['the side is quartered for each letter, as the count is',qd(x,Q(Math.pow(4,p.L)))],['the side is halved once in all',qd(x,Q(2))],['the side is cut by twice the letters',qd(x,Q(2*p.L))],['the side is doubled, not halved',qm(x,Q(Math.pow(2,p.L)))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+Math.pow(2,p.L)+' = '+r});
/* halving: at zoom z a web map has 2ᶻ columns and 2ᶻ rows */
nl('5·nav7.tiles',{cite:'the halving technique',mk:()=>({}),
  say:(p,x,nm)=>'a web map cut by halving is shown at zoom level '+nm+'; give how many square tiles cover the world',
  f:x=>{ const z=wh(x); return z!==null&&z>=1&&z<=4?Q(Math.pow(4,z)):null; },
  w:x=>{ const z=wh(x); return W_r05nav7(Q(Math.pow(4,z)),[['only the columns are counted',Math.pow(2,z)],['the zoom is multiplied by 4, not used as a power',4*z],['the columns and rows are added',2*Math.pow(2,z)],['one zoom level too many is counted',Math.pow(4,z+1)]]); },
  ln:(x,p,r)=>'2^'+qs(x)+' columns · 2^'+qs(x)+' rows = 4^'+qs(x)+' = '+r});
/* sheet: a block cut into n rows and n columns of sheets */
nl('5·nav7.sheets',{cite:'the sheet technique',mk:()=>({}),
  say:(p,x,nm)=>'a map series cuts each block of one degree by one degree into '+nm+' rows and as many columns of sheets; give how many sheets a block holds',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=31?Q(n*n):null; },
  w:x=>{ const n=wh(x); return W_r05nav7(Q(n*n),[['the rows and columns are added, not multiplied',2*n],['the sheets round the edge are counted',4*n-4],['the rows are taken as the sheets',n],['a row too many is counted each way',(n+1)*(n+1)]]); },
  ln:(x,p,r)=>qs(x)+' · '+qs(x)+' = '+r});
/* sheet: the side of a sheet in minutes, a degree being 60 minutes */
nl('5·nav7.sheetside',{cite:'the sheet technique',mk:()=>({}),
  say:(p,x,nm)=>'a map series cuts each degree of latitude into '+nm+' rows of sheets; give how many minutes high each sheet is',
  f:x=>{ const n=wh(x); if(n===null||n<2||n>60) return null; const r=Q(60,n); return r.q<=12?r:null; },
  w:x=>{ const n=wh(x); return W_r05nav7(Q(60,n),[['a degree is taken as 100 minutes',Q(100,n)],['the rows are divided by 60, upside down',Q(n,60)],['the degree is cut into twice as many',Q(30,n)],['a degree is taken as 360 minutes',Q(360,n)]]); },
  ln:(x,p,r)=>'60 ÷ '+qs(x)+' = '+r});
/* sheet: stepping west across a block edge; columns 1 to 8 from the east */
nl('5·nav7.west',{cite:'the sheet technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'a block of a map series has 8 columns of sheets, numbered 1 to 8 from the east; a sheet is in column '+nm+', and the sheet '+p.k+' step'+(p.k===1?'':'s')+' west of it is wanted: give its column number',
  f:(x,p)=>{ const c=wh(x); return c!==null&&c>=1&&c<=8?Q((c-1+p.k)%8+1):null; },
  w:(x,p)=>{ const c=wh(x); return W_r05nav7(Q((c-1+p.k)%8+1),[['the column is counted on past 8 instead of starting the next block at 1',c+p.k],['the columns are counted the wrong way, toward the east',c-p.k>0?c-p.k:c-p.k+8],['the next block is taken to start at column 0',(c+p.k)%8],['the edge of the block is taken to wrap to column 8',c+p.k>8?8:null]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.k+(wh(x)+p.k>8?' passes 8, so into the next block: '+(wh(x)+p.k)+' − 8 = ':' = ')+r});
sd('5·nav7.counts','5·nav7','alphabet sizes, identity numbers, latitudes, columns and zoom levels',()=>pick([pick([2,3,4,5,6,8,10,26]),pick([123,366,503,247,310,232,775]),pick([36,42,51,64,18,25,70]),pick([1,2,3,4,5,6,7,8]),pick([10,20,40,60,150,250])]));
//@st
const V_r05nav7=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* sheet: kilometres on the ground to centimetres on a map, over the scale */
T('5·nav7.paper','5·nav7','kilometres','centimetres','the sheet technique',
  (q,c)=>{ const s=pk([[25000,'25,000'],[50000,'50,000'],[250000,'250,000'],[1000000,'a million']].filter(([s])=>{ const v=qm(q.v,Q(100000,s)); return nice(v)&&qf(v)<=200; })); return s?{s:s[0],t:s[1]}:null; },
  p=>'that is a distance on the ground, and a map sheet at 1 to '+p.t+' shows the ground that many times smaller; a kilometre is a hundred thousand centimetres: find the length on the paper in centimetres',
  (p,x)=>qm(x,Q(100000,p.s)),
  (p,x)=>V_r05nav7(qm(x,Q(100000,p.s)),[[qm(x,Q(1000,p.s)),'the kilometres are turned to metres, not centimetres'],[qm(x,Q(p.s,100000)),'the scale is multiplied, not divided'],[qm(x,Q(10000,p.s)),'a kilometre is taken as ten thousand centimetres'],[qm(x,Q(1000000,p.s)),'a kilometre is taken as a million centimetres']]));
/* road-position: the difference of two post numbers to the true distance, adding a jump */
T('5·nav7.jump','5·nav7','kilometres','kilometres','the road-position technique',
  q=>{ const j=pk([Q(1,2),Q(1),Q(2)].filter(j=>nice(qa(q.v,j))&&qf(q.v)<=500)); return j?{j}:null; },
  p=>'that is the difference between the numbers on two marker posts of one road, and between them lies a jump point where a rebuilt stretch made the road '+qs(p.j)+' km longer than its numbers show: find the true distance along the road in kilometres',
  (p,x)=>qa(x,p.j),
  (p,x)=>V_r05nav7(qa(x,p.j),[[x,'the jump is left out: later post less earlier'],[qa(x,qm(p.j,Q(2))),'the jump is counted at both posts'],[qa(x,qn(p.j)),'the jump is taken off, as if the new stretch were shorter']]),{par:1});
//@src
S('5·nav7.s_road','5·nav7','kilometres','two posts on a road',()=>{ const n=pk([3,5,8,12,15,20,25]), w=pk(WHO); return {v:Q(n),story:w+' passes two marker posts on a motorway at '+AT()+': by their numbers they are '+n+' kilometres apart.'}; });
