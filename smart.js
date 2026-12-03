// Smart answer engine: normalisation, aliases, surname matching, plurals,
// typo autocorrect (Damerau-Levenshtein + phonetic skeleton), and rejections.
//
// API (window.Smart):
//   judge(prompt, input, {corrections=true}) ->
//     {status:'empty'}
//     {status:'hit',     answer, p}            accepted as typed
//     {status:'confirm', answer, p, typed}     looks like a typo of `answer`: ask "did you mean…?"
//                                              (with corrections off this comes back as 'hit')
//     {status:'reject',  reason:'spelling'|'unknown', message}
//   board(prompt) -> [{answer, p}] sorted most- to least-common (for the reveal)
(function(){
  const WORDNUM = {one:'1',two:'2',three:'3',four:'4',five:'5',six:'6',seven:'7',eight:'8',nine:'9',ten:'10'};
  const ROMAN = {ii:'2',iii:'3',iv:'4',v:'5',vi:'6'};

  function words(s){
    return s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase()
      .replace(/&/g,' and ').replace(/[''`]/g,'').replace(/[^a-z0-9]+/g,' ').trim()
      .split(' ').filter(Boolean)
      .map(w => WORDNUM[w] || ROMAN[w] || w);
  }
  const STOP = new Set(['the','a','an','of','mr','mrs','officer']);
  function sing(w){ return w.length>4 && /ies$/.test(w) ? w.slice(0,-3)+'y' : w.length>3 && /[^s]s$/.test(w) ? w.slice(0,-1) : w; }
  function key(s){ return words(s).filter(w=>!STOP.has(w)).map(sing).join(''); }

  // Damerau-Levenshtein (optimal string alignment)
  function dl(a,b){
    const m=a.length,n=b.length; if(!m) return n; if(!n) return m;
    const d=Array.from({length:m+1},(_,i)=>{const r=new Array(n+1).fill(0); r[0]=i; return r});
    for(let j=0;j<=n;j++) d[0][j]=j;
    for(let i=1;i<=m;i++) for(let j=1;j<=n;j++){
      const c=a[i-1]===b[j-1]?0:1;
      d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+c);
      if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1]) d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1);
    }
    return d[m][n];
  }
  // phonetic skeleton: keeps the "sound" of a word so "vercetty"/"versetti" meet
  function skel(k){
    return k.replace(/ph/g,'f').replace(/ck|q/g,'k').replace(/c(?=[eiy])/g,'s').replace(/c/g,'k')
      .replace(/z/g,'s').replace(/x/g,'ks').replace(/[wh]/g,'').replace(/y/g,'i')
      .replace(/[aeiou]+/g,'').replace(/(.)\1+/g,'$1');
  }
  const allowed = len => len<=3 ? 0 : len<=6 ? 1 : len<=10 ? 2 : 3;

  // build lookup keys once per prompt
  function index(prompt){
    if(prompt._idx) return prompt._idx;
    const entries=[];
    const tokenCount={};
    for(const [name,p,...al] of prompt.a){
      const keys=new Set([name,...al].map(key).filter(Boolean));
      // surnames / distinctive words: "bellic" -> Niko Bellic
      const toks=new Set(words(name).filter(w=>w.length>=4 && !STOP.has(w)).map(sing));
      toks.forEach(t=>tokenCount[t]=(tokenCount[t]||0)+1);
      entries.push({name,p,keys:[...keys],toks:[...toks]});
    }
    for(const e of entries){
      e.tok=new Set();
      const ws=words(e.name).filter(w=>!STOP.has(w)).map(sing), last=ws[ws.length-1];
      for(const t of e.toks) if(tokenCount[t]===1 && !e.keys.includes(t)){
        e.keys.push(t);
        // a lone word only auto-accepts when it is a surname-like tail ("bellic", "tenpenny");
        // other single words ("tree" -> Palm Trees) ask "did you mean…?" instead
        if(!(ws.length>1 && t===last && t.length>=5)) e.tok.add(t);
      }
    }
    for(const e of entries) e.sk=e.keys.map(skel);
    return prompt._idx=entries;
  }

  function judge(prompt, input, opts={}){
    const corrections = opts.corrections!==false;
    const typed=(input||'').trim();
    const k=key(typed);
    if(!k) return {status:'empty'};
    const idx=index(prompt);

    // 1. exact key / alias
    const soft = e => corrections ? {status:'confirm',answer:e.name,p:e.p,typed} : {status:'hit',answer:e.name,p:e.p};
    for(const e of idx) if(e.keys.includes(k)) return e.tok.has(k) ? soft(e) : {status:'hit',answer:e.name,p:e.p};

    // 2. a run of whole input words equals an answer key ("officer tenpenny", "i'd say miami"),
    //    so "viceity" is NOT silently read as "vice" — it goes to autocorrect instead
    const ws=words(typed).filter(w=>!STOP.has(w)).map(sing), runs=new Set();
    for(let i=0;i<ws.length;i++) for(let j=i+1;j<=ws.length;j++) runs.add(ws.slice(i,j).join(''));
    let best=null;
    for(const e of idx) for(const kk of e.keys)
      if(kk.length>=3 && runs.has(kk) && (!best || kk.length>best.len)) best={e,len:kk.length,kk};
    if(best) return best.e.tok.has(best.kk) ? soft(best.e) : {status:'hit',answer:best.e.name,p:best.e.p};

    // 3. typo distance, then phonetic skeleton
    let near=null;
    for(const e of idx) e.keys.forEach((kk,i)=>{
      const d=dl(k,kk), lim=allowed(Math.min(k.length,kk.length));
      const phon = skel(k)===e.sk[i] && skel(k).length>=3;
      // bigger fixes must keep the first letter ("banana" is not "katana")
      const score = d - (phon ? 1.5 : 0) + (d>=2 && !phon && k[0]!==kk[0] ? 9 : 0);
      if(!near || score<near.score) near={e,d,lim,score};
    });
    if(near && near.score<=near.lim) return soft(near.e);
    // 4. close-ish but not confident: tell them to check spelling
    if(near && near.d<=near.lim+2 && k.length>=5)
      return {status:'reject',reason:'spelling',message:'Check your spelling.'};
    return {status:'reject',reason:'unknown',message:`"${typed}": no echo. try again`};
  }

  function board(prompt){ return prompt.a.map(([answer,p])=>({answer,p})).sort((a,b)=>b.p-a.p); }

  window.Smart={judge,board,_key:key,_dl:dl};
})();
