// node mk.js DOCS OUTDIR [pilotRegex]: dump the branch's word problem web for the link node reader (reader/index.html reads data.json)
const fs=require('fs'), path=require('path');
const D=path.resolve(process.argv[2]||'docs'), OUT=path.resolve(process.argv[3]||'.'), PRE=process.argv[4]?new RegExp(process.argv[4]):null;
const {R,CH,RG,A}=require(path.join(__dirname,'..','load.js'))(D);
const {Q}=CH, T=CH.train, cut=s=>String(s||'').replace(/\s+/g,' ').slice(0,320);
const PROBE=[1,2,3,4,5,6,8,10,12,15,20,24,25,30,40,50,60,100,120,200,250,300,500,600,1000,1200,2000,3000,5000].map(n=>Q(n));
const sample=s=>{ for(const v of PROBE){ let p=null; try{ p=s.mk.length>1?s.mk({v,u:s.in},{}):s.mk({v,u:s.in}); }catch(e){ p=null; } if(!p) continue; try{ return cut(s.say(p,{v,u:s.in})); }catch(e){} } return ''; };
const kind=s=>s.inv?'b':(s.join||/\.mg/.test(s.id)||/~/.test(s.id))?'j':'s';
const links=T.ST.map(s=>[s.id,s.step,s.in,s.out,s.cite||'',kind(s),sample(s)]);
const nls=CH.L.filter(l=>l.from==='num'&&l.to==='num').map(l=>{ let say=''; try{ const p=l.make?l.make():{}; say=cut(l.say(p||{},'the number in hand',{k:'num',v:Q(3)})); }catch(e){} let st=[]; try{ st=l.steps(new Set())||[]; }catch(e){} let c=''; try{ c=typeof l.cite==='function'?l.cite():l.cite; }catch(e){} return [l.id,(st[0]||l.id.split('.')[0]),c||'',say]; });
const srcs=T.SRC.map(s=>{ let st=''; try{ const r=s.mk(); st=cut(r&&r.story); }catch(e){} return [s.id,s.step,s.u,s.label||'',st]; });
const rgs=RG.KINDS.map(k=>[k.id,k.step,k.title||'']);
const seeds=CH.SEEDS.map(s=>[s.id,s.step,s.label||'']);
let NEW=new Set(); try{ NEW=new Set(JSON.parse(fs.readFileSync(path.join(__dirname,'..','added.json'),'utf8')).map(a=>a[0])); }catch(e){}
const ann=[]; Object.entries(A.subj).forEach(([tag,v])=>v.forEach(a=>ann.push([a[0],a[1],a[2],a[3],tag,NEW.has(a[0])?1:0])));
const samples={};
if(PRE){ for(const [mode,n] of [['word',20000],['work',6000],['proof',6000],['read',6000]]) for(let i=0;i<n;i++){ let q; try{ q=R.build(mode); }catch(e){ continue; } if(!q||!q.index) continue;
  const m=q.index.match(/(\d+·[a-z]+\d*)\./g)||[]; for(const x of new Set(m)){ const a=x.slice(0,-1); if(!PRE.test(a)) continue; const S=samples[a]=samples[a]||{}; const L=S[mode]=S[mode]||[]; if(L.length<2) L.push({story:q.story||'',lines:(q.lines||[]).map(l=>Array.isArray(l)?l:[String(l),'']),ask:q.ask,right:q.right,opts:q.opts,why:q.why,fig:q.fig||''}); } } }
const ver=(fs.readFileSync(path.join(D,'index.html'),'utf8').match(/\d+\.\d+\.\d+/)||[''])[0];
fs.writeFileSync(path.join(OUT,'data.json'),JSON.stringify({made:new Date().toISOString().slice(0,16).replace('T',' ')+' UTC',ver,links,nls,srcs,rgs,seeds,ann,samples}));
console.log('links',links.length,'number links',nls.length,'sources',srcs.length,'rg',rgs.length,'seeds',seeds.length,'annexes',ann.length,'sampled annexes',Object.keys(samples).length);
