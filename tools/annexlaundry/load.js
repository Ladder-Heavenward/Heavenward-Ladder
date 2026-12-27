// load.js: node helper. const {R,CH,LS,RG}=require('./load.js')(docsDir) — every step certified (cardmap stems and every annex stem)
const H=require('/mnt/project-files/ladder-work/phaseW/floor7/harness.js'), path=require('path'), fs=require('fs');
module.exports=function(D){ D=path.resolve(D||'/home/user/heavenward-ladder/docs'); global.window={}; require(D+'/cardmap.js'); const CM=window.LADDER_CARDMAP;
  const src=fs.readFileSync(D+'/annexes.js','utf8'); const A=JSON.parse(src.slice(src.indexOf('{'),src.lastIndexOf('}')+1));
  const {R,LS,win}=H(D+'/randomizer.js',{desk:true,cardmap:CM});
  Object.keys(CM).forEach(s=>LS.setItem('cert:'+s,'{"ok":1}'));
  Object.values(A.subj).forEach(v=>v.forEach(a=>LS.setItem('cert:'+a[0],'{"ok":1}')));
  const CH=win.LADDER_CH; if(CH&&CH.lawWeb) CH.lawWeb();
  return {R,CH,LS,win,RG:win.LadderReadGraph,A,CM}; };
