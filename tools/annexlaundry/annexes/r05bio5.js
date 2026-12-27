/* 5·bio5 How Big Is a Genome, and How Fast Is It Copied and Read? (genetics, rung 5: whole numbers only here). Techniques: weighing,
   forks, piece, countdown, check, band, reading. Numbers only from the page: a bacterial loop copied both ways round at about 1,000
   letters a second a fork; human forks about 30 a second; backward-strand pieces about 1,500 letters in a bacterium, 150 in a human
   cell; end caps of 10,000 losing about 100 a division and stopping near 5,000; a gut bacterium dividing every 20 minutes in rich
   broth; one molecule in 2ⁿ⁻¹ halfway after n divisions (2 old strands among 2ⁿ molecules); yeast about 2 thousand pairs a gene,
   a fruit fly 10; a reader joins about 20 amino acids a second, one a codon, a new reader every 80 letters; about four high-energy
   bonds an amino acid. DNA lengths are in letters along one strand (each paired with one on the other), the unit 4·bio3 uses.
   No link: weighing turns grams into pairs through the mole number (10²³) and length at 0.34 mm a million pairs, beyond whole
   numbers of card size; the check technique multiplies shares of 1 in 10⁵, 10² and 10³, numbers too large for a card. */
//@nl
const W3_r05bio5=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(typeof v!=='number'||!Number.isInteger(v)||v<=0||v>999||v===r||o.some(z=>z[1]===v)) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r05bio5=(r,c)=>W3_r05bio5(r,c).length===3?r:null;
/* reading: the readers on a message at once are its length over the spacing, a new one every 80 letters, to the nearest whole */
const RD_r05bio5=v=>Math.round(v);
const C_rdr_r05bio5=n=>[['the letters are turned into codons first and then divided by 80',RD_r05bio5(n/240)],['the reading speed, 20 a second, is used for the spacing',RD_r05bio5(n/20)],['the spacing is taken as 40 letters',RD_r05bio5(n/40)],['the letters are turned into codons and taken as the readers',RD_r05bio5(n/3)]];
nl('5·bio5.readers',{cite:'the reading technique',mk:()=>({}),
  say:(p,x,nm)=>'a message '+nm+' letters long has a new reader climb on each time the last has moved about 80 letters along; give about how many readers are on it at once, to the nearest whole reader',
  f:x=>{ const n=wh(x); return n>=80&&n%80!==40&&n<=9999?OK_r05bio5(RD_r05bio5(n/80),C_rdr_r05bio5(n)):null; },
  w:x=>{ const n=wh(x); return W3_r05bio5(RD_r05bio5(n/80),C_rdr_r05bio5(n)); },
  ln:(x,p,r)=>qs(x)+' ÷ 80 ≈ '+r});
/* reading: each amino acid joined costs about four high-energy bonds, two to load it and two to move the reader on */
const C_cost_r05bio5=n=>[['only the two bonds to load it are counted',2*n],['four bonds are added once, not for each amino acid',n+4],['one bond is counted for each letter of its codon',3*n],['the bonds are counted for each letter, not each amino acid',12*n]];
nl('5·bio5.cost',{cite:'the reading technique',mk:()=>({}),
  say:(p,x,nm)=>'a protein is '+nm+' amino acids long, and joining each costs about four high-energy bonds, two to load it onto its carrier and two to move the reader on; give the bonds the protein costs',
  f:x=>{ const n=wh(x); return n>=2&&n<=240?OK_r05bio5(4*n,C_cost_r05bio5(n)):null; },
  w:x=>{ const n=wh(x); return W3_r05bio5(4*n,C_cost_r05bio5(n)); },
  ln:(x,p,r)=>'4 × '+qs(x)+' = '+r});
/* band: under halves kept, 2 old strands ride in 2ⁿ molecules after n divisions: one molecule in 2ⁿ⁻¹ is halfway */
const C_band_r05bio5=n=>[['one old strand is counted, not two',Math.pow(2,n)],['the molecules are taken to grow by 2 a division, not double',2*n],['one division too many is counted',Math.pow(2,n+1)],['the divisions are squared',n*n]];
const C_bandn_r05bio5=(n,d)=>[['one old strand is counted, not two',n/Math.pow(2,d)],['the old strands are counted as the halfway molecules',2],['the halfway molecules are taken as half of them at every division',n/2],['the light molecules are counted instead',n-n/Math.pow(2,d-1)]];
nl('5·bio5.band',{cite:'the band technique',mk:()=>({c:pick([0,1]),d:pick([2,3,4])}),
  say:(p,x,nm)=>p.c?'bacteria whose DNA is all heavy are moved to ordinary food, each new molecule keeping one old strand, and after '+p.d+' divisions a sample holds '+nm+' molecules; give how many are halfway, one heavy strand and one light':'bacteria whose DNA is all heavy are moved to ordinary food, each new molecule keeping one old strand, and divide '+nm+' times; give one molecule in how many is halfway, one heavy strand and one light',
  f:(x,p)=>{ const n=wh(x); if(p.c){ const k=Math.pow(2,p.d-1); return n>=2*k&&n%(2*k)===0&&n<=999?OK_r05bio5(n/k,C_bandn_r05bio5(n,p.d)):null; } return n>=2&&n<=9?OK_r05bio5(Math.pow(2,n-1),C_band_r05bio5(n)):null; },
  w:(x,p)=>{ const n=wh(x); return p.c?W3_r05bio5(n/Math.pow(2,p.d-1),C_bandn_r05bio5(n,p.d)):W3_r05bio5(Math.pow(2,n-1),C_band_r05bio5(n)); },
  ln:(x,p,r)=>p.c?qs(x)+' × 2 ÷ 2 to the power '+p.d+' = '+r:'2 old strands in 2 to the power '+qs(x)+' molecules: one in '+r});
/* weighing: the expected gene count is the length in thousands of pairs over the thousand pairs a gene */
const GN_r05bio5=[['baker’s yeast',2],['a fruit fly',10]];
const C_gene_r05bio5=(n,k)=>[['the length is multiplied by the thousand pairs a gene',n*k],['one gene a thousand pairs is used, as in a bacterium',n],['each pair is taken as two letters, so the length is halved again',n/(2*k)],['the other living thing’s figure is used',n/(k===2?10:2)]];
nl('5·bio5.genes',{cite:'the weighing technique',mk:()=>({i:pick([0,1])}),
  say:(p,x,nm)=>{ const [who,k]=GN_r05bio5[p.i]; return 'a genome is '+nm+' thousand pairs long and is guessed to carry genes as '+who+'’s does, about one gene in every '+k+' thousand pairs; give the expected number of genes'; },
  f:(x,p)=>{ const n=wh(x), k=GN_r05bio5[p.i][1]; return n>=k*2&&n%k===0&&n<=9990?OK_r05bio5(n/k,C_gene_r05bio5(n,k)):null; },
  w:(x,p)=>{ const n=wh(x), k=GN_r05bio5[p.i][1]; return W3_r05bio5(n/k,C_gene_r05bio5(n,k)); },
  ln:(x,p,r)=>qs(x)+' ÷ '+GN_r05bio5[p.i][1]+' = '+r});
sd('5·bio5.counts','5·bio5','divisions, lengths and proteins',()=>pick([2,3,4,5,6,20,40,100,160,240,480,800]));
//@st
const V3_r05bio5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(typeof v!=='number'||!Number.isInteger(v)||v<=0||v>99999||v===r||o.some(z=>z[0].p===v)) continue; o.push([Q(v),why]); } return o.slice(0,3); };
SING['pieces of backward strand']='piece of backward strand';
SING['cell divisions']='cell division';
/* forks: letters of DNA to seconds, two forks from one starting point, length over speed times forks */
const FK_r05bio5=[[1000,'a closed loop of bacterial DNA, copied from one starting point both ways round, each fork at about 1,000 letters a second'],[30,'a stretch of a human chromosome copied from one starting point both ways out, each fork at about 30 letters a second']];
const C_fork_r05bio5=(n,s)=>[[n/s,'one fork is counted, not two'],[n/(4*s),'each fork is counted twice, once for each strand'],[2*n/s,'the stretch is counted twice, once for each way round']];
T('5·bio5.forks','5·bio5','letters','seconds','the forks technique',
  q=>{ if(q.v.q!==1) return null; const n=q.v.p; const c=pk(FK_r05bio5.filter(([s])=>n%(2*s)===0&&n/(2*s)>=1&&V3_r05bio5(n/(2*s),C_fork_r05bio5(n,s)).length===3)); return c?{s:c[0],what:c[1]}:null; },
  p=>'that is the length of '+p.what+', the length counted in letters along one strand: find the copying time in seconds',
  (p,x)=>qd(x,Q(2*p.s)),
  (p,x)=>V3_r05bio5(x.p/(2*p.s),C_fork_r05bio5(x.p,p.s)));
/* piece: letters of a whole copy to pieces of backward strand, the genome's length over one piece's length */
const PC_r05bio5=[[1500,'a bacterium, where each piece is about 1,500 letters'],[150,'a human cell, where each piece is about 150 letters']];
const C_piece_r05bio5=(n,L)=>[[2*n/L,'both new strands are taken as built in pieces'],[n/(2*L),'the pieces are shared out between the two forks of each starting point'],[n/(L===1500?150:1500),'the other kind of cell’s piece length is used']];
T('5·bio5.pieces','5·bio5','letters','pieces of backward strand','the piece technique',
  q=>{ if(q.v.q!==1) return null; const n=q.v.p; const c=pk(PC_r05bio5.filter(([L])=>n%L===0&&V3_r05bio5(n/L,C_piece_r05bio5(n,L)).length===3)); return c?{L:c[0],what:c[1]}:null; },
  p=>'that is the length of DNA copied in '+p.what+'; at every fork one new strand is built backwards in pieces, so the backward strands of a whole copy add up to the length copied: find the number of pieces',
  (p,x)=>qd(x,Q(p.L)),
  (p,x)=>V3_r05bio5(x.p/p.L,C_piece_r05bio5(x.p,p.L)));
/* countdown: an end cap's length in letters to the divisions left, (cap − 5,000) ÷ 100 (not a plain factor, so no walk back) */
const C_cap_r05bio5=n=>[[n/100,'the length where the cells stop is not taken off'],[n-5000,'the loss at each division is left out'],[(n+5000)/100,'the stopping length is added, not taken off']];
T('5·bio5.caps','5·bio5','letters','cell divisions','the countdown technique',
  (q,c)=>{ if(q.v.q!==1) return null; const n=q.v.p; return n>5000&&n<=30000&&(n-5000)%100===0&&V3_r05bio5((n-5000)/100,C_cap_r05bio5(n)).length===3?{}:null; },
  ()=>'that is the length of a chromosome’s end cap in human skin cells grown in a dish, counted in letters; each division loses about 100 of them, and the cells stop dividing when the caps are down to about 5,000: find the number of divisions left',
  (p,x)=>Q((x.p-5000)/100),
  (p,x)=>V3_r05bio5((x.p-5000)/100,C_cap_r05bio5(x.p)));
/* forks: cell divisions of a gut bacterium in rich broth to minutes, one division every 20 minutes */
T('5·bio5.broth','5·bio5','cell divisions','minutes','the forks technique',
  q=>q.v.q===1&&q.v.p>=1&&q.v.p<=999?{}:null,
  ()=>'those are divisions of a gut bacterium growing in rich broth, where a cell divides every 20 minutes, starting the next copy before the last one ends: find their time in minutes',
  (p,x)=>qm(x,Q(20)),
  (p,x)=>V3_r05bio5(x.p*20,[[x.p*38,'each division is taken to wait for a whole copy of the loop, about 38 minutes'],[x.p*60,'the 20 is read as hours and turned into minutes again'],[x.p+20,'the 20 minutes are added once, not for each division']]));
/* reading: codons of a message to the seconds one reader takes, about 20 amino acids a second, one for each codon */
T('5·bio5.read','5·bio5','codons','seconds','the reading technique',
  q=>q.v.q===1&&q.v.p>=20&&q.v.p%20===0&&q.v.p<=60000?{}:null,
  ()=>'those codons make a message, and a reader runs along it joining one amino acid for each codon, about 20 a second: find the time for one protein in seconds',
  (p,x)=>qd(x,Q(20)),
  (p,x)=>V3_r05bio5(x.p/20,[[3*x.p/20,'the letters are counted, not the codons'],[x.p*20,'the codons are multiplied by the speed'],[x.p/80,'the spacing between readers, 80, is used for the speed']]));
//@src
S('5·bio5.s_loop','5·bio5','letters','a small loop of DNA',()=>{ const n=pk([6000,12000,30000,60000,90000]), w=pk(WHO); return {v:Q(n),story:w+' reads the length of a small loop of DNA from a lab’s records at '+AT()+': '+n.toLocaleString('en-US')+' letters along one strand.'}; });
S('5·bio5.s_cap','5·bio5','letters','end caps in a dish of cells',()=>{ const n=pk([8000,9000,10000,12000]), w=pk(WHO); return {v:Q(n),story:w+' measures the end caps of the chromosomes in a dish of human skin cells at '+AT()+': about '+n.toLocaleString('en-US')+' letters long.'}; });
S('5·bio5.s_msg','5·bio5','codons','a gene’s message',()=>{ const n=pk([120,240,300,600,900,1200]), w=pk(WHO); return {v:Q(n),story:w+' reads a message copied from a gene at '+AT()+': it is '+n.toLocaleString('en-US')+' codons long.'}; });
