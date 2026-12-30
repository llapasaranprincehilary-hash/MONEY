/* Check my data: a read-only health report. It never changes anything; it only tells you what looks wrong and why. */
(function(){
  'use strict';
  var opener=null;
  function $(i){return document.getElementById(i);}
  function money(n){return state.hideBalances?'•••':fmt(n);}
  function validDate(s){return typeof s==='string'&&/^\d{4}-\d\d-\d\d/.test(s)&&!isNaN(ldate(s).getTime());}
  function run(){
    var S=state,out=[],wid={},wlab={};(S.wallets||[]).forEach(function(w){wid[w.id]=1;wlab[String(w.label).toLowerCase()]=1;});
    var cols=['expenses','income','loans','goals','goalsDone','transfers'],missing=0,dups=0;
    cols.forEach(function(k){var seen={};(S[k]||[]).forEach(function(x){if(!x||x.id==null||x.id==='')missing++;else{var s=String(x.id);if(seen[s])dups++;seen[s]=1;}});});
    out.push(missing+dups?{l:'bad',t:'Record numbers',d:(missing+dups)+((missing+dups)===1?' entry shares or lacks':' entries share or lack')+' an ID. Reload the app; it repairs these on start.'}:{l:'ok',t:'Record numbers',d:'Every entry has its own unique ID.'});
    var bad=[];
    (S.expenses||[]).forEach(function(e){if(!(Number(e.amount)>0)||!isFinite(e.amount))bad.push('expense “'+(e.desc||'?')+'”');else if(!validDate(e.date))bad.push('expense “'+(e.desc||'?')+'” has no valid date');});
    (S.income||[]).forEach(function(e){if(!(Number(e.amount)>0)||!isFinite(e.amount))bad.push('income entry');});
    (S.loans||[]).forEach(function(l){if(!(Number(l.amount)>0)||!isFinite(l.amount))bad.push('loan “'+(l.name||'?')+'”');});
    (S.wallets||[]).forEach(function(w){if(!isFinite(w.balance))bad.push('wallet “'+w.label+'” has no usable balance');});
    out.push(bad.length?{l:'bad',t:'Amounts and dates',d:bad.length+(bad.length===1?' entry has':' entries have')+' an unusable amount or date.',items:bad.slice(0,5)}:{l:'ok',t:'Amounts and dates',d:'All amounts and dates are readable.'});
    var orphan=0;
    (S.expenses||[]).forEach(function(e){if(e.source&&!wid[e.source]&&!wlab[String(e.source).toLowerCase()])orphan++;});
    (S.income||[]).forEach(function(e){if(e.wallet&&!wid[e.wallet]&&!wlab[String(e.wallet).toLowerCase()])orphan++;});
    (S.loans||[]).forEach(function(l){if(l.sourceWallet&&!wid[l.sourceWallet])orphan++;});
    (S.goals||[]).forEach(function(g){if(g.wal&&!wid[g.wal])orphan++;});
    out.push(orphan?{l:'info',t:'Removed wallets',d:orphan+(orphan===1?' entry points':' entries point')+' to a wallet that no longer exists. '+(orphan===1?'It still counts':'They still count')+' in your totals.'}:{l:'ok',t:'Wallet links',d:'Every entry points to a wallet that exists.'});
    var neg=[],short=[];
    (S.wallets||[]).forEach(function(w){var credit=typeof walType==='function'&&walType(w)==='credit';if(!credit&&w.balance<0)neg.push(w.label+' is at '+money(w.balance));
      if(window.FinJars){var held=FinJars.reserved(w.id);if(held>0&&w.balance<held)short.push(w.label+' holds '+money(Math.max(0,w.balance))+' but your jars count on '+money(held));}});
    out.push(neg.length?{l:'warn',t:'Wallet balances',d:'Some wallets are below zero. If that is not right, edit the wallet balance.',items:neg}:{l:'ok',t:'Wallet balances',d:'No wallet is below zero.'});
    out.push(short.length?{l:'warn',t:'Jars and wallets',d:'A wallet no longer covers the money set aside in it.',items:short}:{l:'ok',t:'Jars and wallets',d:'Every wallet covers what its jars hold.'});
    var seen={},dupl=[];
    (S.expenses||[]).forEach(function(e){var k=[e.date,String(e.desc||'').toLowerCase(),e.amount,e.source].join('|');(seen[k]=seen[k]||[]).push(e);});
    Object.keys(seen).forEach(function(k){if(seen[k].length>1){var e=seen[k][0];dupl.push(seen[k].length+'× “'+e.desc+'” '+money(e.amount)+' on '+fmtDate(e.date));}});
    out.push(dupl.length?{l:'warn',t:'Possible double entries',d:'The same expense appears more than once on one day. It may be real, or a double tap.',items:dupl.slice(0,5)}:{l:'ok',t:'Double entries',d:'No identical expenses on the same day.'});
    var lim=new Date();lim.setDate(lim.getDate()+2);var fut=0;(S.expenses||[]).concat(S.income||[]).forEach(function(e){var d=e.date||e.dateAdded;if(validDate(d)&&ldate(d)>lim)fut++;});
    out.push(fut?{l:'info',t:'Future dates',d:fut+(fut===1?' entry is':' entries are')+' dated more than 2 days from now.'}:{l:'ok',t:'Future dates',d:'Nothing is dated in the future.'});
    var kb=Math.round(JSON.stringify(S).length/1024),photos=(S.goals||[]).filter(function(g){return g.photo;}).length,pct=Math.round(kb/850*100);
    out.push(pct>=70?{l:'warn',t:'Storage',d:'Your data is '+kb+' KB of about 850 KB the cloud copy can hold ('+pct+'%). Remove jar photos or old entries before it fills.'}:{l:'ok',t:'Storage',d:kb+' KB used ('+pct+'% of the cloud limit)'+(photos?', '+photos+' jar photo'+(photos>1?'s':''):'')+'.'});
    return out;
  }
  var ICON={ok:'✓',warn:'!',bad:'✕',info:'i'};
  function ensure(){
    var o=$('dc-ov');if(o)return o;o=document.createElement('div');o.id='dc-ov';o.className='xf-ov';o.hidden=true;
    o.innerHTML='<div class="xf-sh" role="dialog" aria-modal="true" aria-labelledby="dc-t"><button type="button" class="xf-x" aria-label="Close" onclick="FinDataCheck.close()">×</button><h2 id="dc-t">Check my data</h2><div id="dc-sum" class="dc-sum" aria-live="polite"></div><div id="dc-list"></div><div class="xf-actions"><div class="xf-btns"><button type="button" class="btn" onclick="FinDataCheck.open()">Check again</button><button type="button" class="btn btn-primary" onclick="FinDataCheck.close()">Done</button></div></div></div>';
    o.addEventListener('click',function(e){if(e.target===o)close();});
    o.addEventListener('keydown',function(e){if(e.key==='Tab'){var f=[].filter.call(o.querySelectorAll('button'),function(x){return x.offsetParent!==null;});if(!f.length)return;var a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus();}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus();}}});
    document.body.appendChild(o);return o;
  }
  function onEsc(e){if(e.key==='Escape'){e.preventDefault();close();}}
  function open(btn){
    var o=ensure();if(btn&&btn.nodeType)opener=btn;else if(!opener)opener=document.activeElement;
    var r=run(),n=r.filter(function(x){return x.l==='bad'||x.l==='warn';}).length;
    $('dc-sum').className='dc-sum '+(n?'warn':'ok');$('dc-sum').textContent=n?(n+' thing'+(n>1?'s':'')+' to look at'):'All clear. Nothing looks wrong.';
    $('dc-list').innerHTML=r.map(function(x){return '<div class="dc-row dc-'+x.l+'"><span class="dc-ic" aria-hidden="true">'+ICON[x.l]+'</span><div><div class="dc-t">'+esc(x.t)+'<span class="sr-only"> — '+({ok:'fine',warn:'needs a look',bad:'problem',info:'for your information'})[x.l]+'</span></div><div class="dc-d">'+esc(x.d)+'</div>'+(x.items?'<ul>'+x.items.map(function(i){return '<li>'+esc(i)+'</li>';}).join('')+'</ul>':'')+'</div></div>';}).join('');
    if(o.hidden){o.hidden=false;document.documentElement.classList.add('gj-lock');document.addEventListener('keydown',onEsc);}
    var d=o.querySelector('.btn-primary');if(d)d.focus();
  }
  function close(silent){
    var o=$('dc-ov');if(!o||o.hidden)return;o.hidden=true;document.documentElement.classList.remove('gj-lock');document.removeEventListener('keydown',onEsc);
    var op=opener;opener=null;if(!silent&&op&&document.body.contains(op))try{op.focus();}catch(e){}
  }
  window.FinDataCheck={open:open,close:close,run:run};
})();
