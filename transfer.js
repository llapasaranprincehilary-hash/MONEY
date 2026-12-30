/* Transfer money: between your own wallets (with an optional charge), or out to someone else (a friend, with or without a charge).
   The move itself is never income or spending; only the charge is recorded as an expense, so your budget stays honest. */
(function(){
  'use strict';
  var mode='own',opener=null,SEL='';
  function $(i){return document.getElementById(i);}
  function ws(){return state.wallets||[];}
  function wal(id){return ws().find(function(w){return w.id===id;});}
  function money(n){return state.hideBalances?'•••':fmt(n);}
  function options(skip,pick){return ws().filter(function(w){return w.id!==skip;}).map(function(w){return '<option value="'+escAttr(w.id)+'"'+(w.id===pick?' selected':'')+'>'+esc(w.label)+' ('+money(w.balance)+')</option>';}).join('');}
  function parts(){
    var amt=cents(parseFloat($('xf-amount').value)||0),fee=Math.max(0,cents(parseFloat($('xf-fee').value)||0)),inside=mode==='own'&&$('xf-mode').value==='inside';
    return {raw:parseFloat($('xf-fee').value)||0,amt:amt,fee:fee,inside:inside,from:wal($('xf-from').value),to:mode==='own'?wal($('xf-to').value):null,name:$('xf-name').value.trim(),payback:mode==='friend'&&$('xf-payback').checked,note:$('xf-note').value.trim(),date:$('xf-date').value||today()};
  }
  function outflow(p){return p.amt+(p.inside?0:p.fee);}
  function preview(){
    var p=parts(),el=$('xf-prev');if(!el)return;
    if(!p.from||!(p.amt>0)){el.innerHTML='Pick the wallets and the amount.';return;}
    var out=outflow(p),h='<b>'+esc(p.from.label)+'</b> −'+money(out);
    if(mode==='own'&&p.to){var got=p.inside?p.amt-p.fee:p.amt;h+=' &nbsp;→&nbsp; <b>'+esc(p.to.label)+'</b> +'+money(Math.max(0,got));}
    else if(mode==='friend'){h+=' &nbsp;→&nbsp; <b>'+esc(p.name||'them')+'</b> '+money(p.amt);}
    if(p.fee>0)h+='<br><small>'+money(p.fee)+' charge is saved as an expense'+(p.inside?' (taken out of what arrives)':'')+'.</small>';
    el.innerHTML=h;
  }
  function setMode(m){
    mode=m;$('xf-seg-own').setAttribute('aria-pressed',m==='own');$('xf-seg-friend').setAttribute('aria-pressed',m==='friend');
    $('xf-own').hidden=m!=='own';$('xf-friend').hidden=m!=='friend';$('xf-mode-wrap').hidden=m!=='own';preview();
  }
  function ensure(){
    var o=$('xf-ov');if(o)return o;o=document.createElement('div');o.id='xf-ov';o.className='xf-ov';o.hidden=true;
    o.innerHTML='<div class="xf-sh" role="dialog" aria-modal="true" aria-labelledby="xf-t"><button type="button" class="xf-x" aria-label="Close" onclick="FinTransfer.close()">×</button><h2 id="xf-t">Transfer money</h2>'
      +'<div class="xf-seg" role="group" aria-label="Where is the money going?"><button type="button" id="xf-seg-own" aria-pressed="true" onclick="FinTransfer.mode(\'own\')">My wallets</button><button type="button" id="xf-seg-friend" aria-pressed="false" onclick="FinTransfer.mode(\'friend\')">Someone else</button></div>'
      +'<div class="form-group"><label for="xf-from">From</label><select id="xf-from"></select></div>'
      +'<div class="form-group" id="xf-own"><label for="xf-to">To</label><select id="xf-to"></select></div>'
      +'<div id="xf-friend" hidden><div class="form-group"><label for="xf-name">Who is it for?</label><input type="text" id="xf-name" maxlength="40" list="xf-names" placeholder="e.g. Ana" autocomplete="off"><datalist id="xf-names"></datalist></div>'
      +'<label class="xf-check"><input type="checkbox" id="xf-payback"> They will pay me back <small>(adds it to Loans)</small></label></div>'
      +'<div class="form-row"><div class="form-group"><label for="xf-amount">Amount (<span class="cur-sym">₱</span>)</label><input type="number" id="xf-amount" min="0" step="0.01" inputmode="decimal" placeholder="0.00"></div>'
      +'<div class="form-group"><label for="xf-fee">Charge, if any (<span class="cur-sym">₱</span>)</label><input type="number" id="xf-fee" min="0" step="0.01" inputmode="decimal" placeholder="0.00"></div></div>'
      +'<div class="form-group" id="xf-mode-wrap"><label for="xf-mode">The charge is</label><select id="xf-mode"><option value="top">On top (taken from the sending wallet)</option><option value="inside">Taken out of the amount (they get less)</option></select></div>'
      +'<div class="form-row"><div class="form-group"><label for="xf-date">Date</label><input type="date" id="xf-date"></div><div class="form-group"><label for="xf-note">Note (optional)</label><input type="text" id="xf-note" maxlength="60" placeholder="e.g. cash out"></div></div>'
      +'<div class="xf-actions"><div class="xf-prev" id="xf-prev" aria-live="polite"></div><div class="xf-btns"><button type="button" class="btn btn-primary" id="xf-go" onclick="FinTransfer.submit()">Transfer</button><button type="button" class="btn" onclick="FinTransfer.close()">Cancel</button></div></div></div>';
    o.addEventListener('click',function(e){if(e.target===o)close();});
    o.addEventListener('input',preview);o.addEventListener('change',preview);
    o.addEventListener('keydown',function(e){if(e.key==='Tab'){var f=[].filter.call(o.querySelectorAll('button,input,select'),function(x){return !x.disabled&&x.offsetParent!==null;});if(!f.length)return;var a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus();}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus();}}});
    document.body.appendChild(o);return o;
  }
  function onEsc(e){if(e.key==='Escape'){e.preventDefault();close();}}
  function open(fromId,btn){
    if(!ws().length){toast('Add a wallet first','error');return;}
    var o=ensure();opener=btn||document.activeElement;var from=fromId&&wal(fromId)?fromId:ws()[0].id;
    $('xf-from').innerHTML=options('',from);$('xf-from').onchange=function(){var cur=$('xf-to').value;$('xf-to').innerHTML=options($('xf-from').value,cur);preview();};
    var other=ws().find(function(w){return w.id!==from;});$('xf-to').innerHTML=options(from,other&&other.id);
    var seen={},names=(state.loans||[]).map(function(l){return l.name;}).filter(function(n){if(!n||seen[n])return false;seen[n]=1;return true;});
    $('xf-names').innerHTML=names.map(function(n){return '<option value="'+escAttr(n)+'">';}).join('');
    ['xf-amount','xf-fee','xf-name','xf-note'].forEach(function(i){$(i).value='';});$('xf-payback').checked=false;$('xf-mode').value='top';$('xf-date').value=today();
    setMode(ws().length>1?'own':'friend');$('xf-seg-own').disabled=ws().length<2;
    o.hidden=false;document.documentElement.classList.add('gj-lock');document.addEventListener('keydown',onEsc);preview();$('xf-amount').focus();
  }
  function close(silent){
    var o=$('xf-ov');if(!o||o.hidden)return;o.hidden=true;document.documentElement.classList.remove('gj-lock');document.removeEventListener('keydown',onEsc);
    var op=opener;opener=null;if(!silent&&op&&document.body.contains(op))try{op.focus();}catch(e){}
  }
  function mv(w,delta){w.balance=Math.round((w.balance+delta)*100)/100;w.updated=today();}
  async function submit(){
    var p=parts();
    if(!p.from){toast('Pick the wallet it comes from','error');return;}
    if(!(p.amt>0)){toast('Enter an amount','error');$('xf-amount').focus();return;}
    if(p.raw<0){toast('The charge cannot be negative','error');$('xf-fee').focus();return;}
    if(p.inside&&p.fee>=p.amt){toast('The charge must be less than the amount','error');$('xf-fee').focus();return;}
    if(mode==='own'){if(!p.to){toast('Pick the wallet it goes to','error');return;}if(p.to.id===p.from.id){toast('Choose two different wallets','error');return;}}
    else if(!p.name){toast('Who is it for?','error');$('xf-name').focus();return;}
    var out=outflow(p);
    if(walShort(p.from,out)){var go=await mtConfirm(walShortMsg(p.from),'⚠️','Continue','var(--amber)');if(!go)return;}
    else if(window.FinJars){var held=FinJars.reserved(p.from.id);if(held>0&&p.from.balance-out<held){var go2=await mtConfirm(p.from.label+' holds '+fmt(held)+' for your jars. This leaves only '+fmt(Math.max(0,p.from.balance-out))+' there. Continue?','🫙','Continue','var(--amber)');if(!go2)return;}}
    var tid=uid(),rec={id:tid,date:p.date,mode:mode,from:p.from.id,fromLabel:p.from.label,to:p.to?p.to.id:'',toLabel:p.to?p.to.label:p.name,amount:p.amt,fee:p.fee,inside:p.inside,note:p.note,payback:p.payback},label=p.from.label+' → '+rec.toLabel;
    mv(p.from,-p.amt);
    if(mode==='own')mv(p.to,p.amt);
    else if(p.payback){
      var loan={id:uid(),name:p.name,amount:p.amt,type:'receivable',note:p.note||'Sent from '+p.from.label,due:'',settled:false,interestRate:0,interestFreq:'none',interestStart:today(),lastAccrual:today(),rateHistory:[],sourceWallet:p.from.id,transferId:tid};
      state.loans.push(loan);rec.loanId=loan.id;
    }else{var pe=pushExpense({desc:'Sent to '+p.name,amount:p.amt,cat:'other-exp',source:p.from.id,date:p.date,note:p.note});pe.transferId=tid;rec.expenseId=pe.id;
      /* pushExpense does not touch the wallet; the principal was already taken out above, so nothing more to deduct */ }
    if(p.fee>0){var src=p.inside?p.to:p.from;var fe=pushExpense({desc:'Transfer charge · '+label,amount:p.fee,cat:'other-exp',source:src.id,date:p.date,note:p.note});fe.transferId=tid;rec.feeExpenseId=fe.id;mv(src,-p.fee);}
    (state.transfers=state.transfers||[]).push(rec);
    save();close(true);renderAfterWallet();if(p.fee>0||rec.expenseId)renderAfterExpense();if(rec.loanId)renderAfterLoan();
    toast((mode==='own'?'Moved '+fmt(p.amt)+' to '+p.to.label:'Sent '+fmt(p.amt)+' to '+p.name)+(p.fee>0?' · charge '+fmt(p.fee):'')+' ✓');
    window.dispatchEvent(new CustomEvent('fin:transfer',{detail:{transfer:rec}}));
  }
  async function undo(id){
    var t=(state.transfers||[]).find(function(x){return String(x.id)===String(id);});if(!t)return;id=t.id;
    var from=wal(t.from),to=wal(t.to),loan=t.loanId?(state.loans||[]).find(function(l){return l.id===t.loanId;}):null;
    if(!from||(t.mode==='own'&&!to)){toast('A wallet in this transfer was removed, so it cannot be undone.','error');return;}
    if(t.loanId&&(!loan||loan.settled||loan.amount!==t.amount||loan.sourceWallet!==t.from)){toast('That loan has changed. Remove it from Loans first.','error');return;}
    var ok=await mtConfirm('Undo this transfer? '+(t.mode==='own'?fmt(t.amount)+' goes back to '+t.fromLabel:'The '+(t.loanId?'loan and ':'')+'amount are put back')+(t.fee>0?' and the charge is removed':'')+'.','↩️','Undo','var(--red)');if(!ok)return;
    if(t.mode==='own'){if(from)mv(from,t.amount);if(to)mv(to,-t.amount);}
    else if(t.loanId){if(from)mv(from,t.amount);state.loans=state.loans.filter(function(l){return l.id!==t.loanId;});}
    else{var pe=state.expenses.find(function(x){return x.id===t.expenseId;});if(pe){if(from)mv(from,t.amount);state.expenses=state.expenses.filter(function(x){return x.id!==t.expenseId;});}}   // removed by hand already = already refunded
    var fe=t.feeExpenseId&&state.expenses.find(function(x){return x.id===t.feeExpenseId;});
    if(fe){var s=wal(fe.source);if(s)mv(s,fe.amount);state.expenses=state.expenses.filter(function(x){return x.id!==t.feeExpenseId;});}
    state.transfers=state.transfers.filter(function(x){return x.id!==id;});
    save();renderAfterWallet();renderAfterExpense();renderAfterLoan();toast('Transfer undone ✓');
  }
  function render(){
    var h=$('xf-history');if(!h)return;var ts=(state.transfers||[]).slice(-8).reverse();
    if(!ts.length){h.innerHTML='';return;}
    h.innerHTML='<div class="card"><div class="card-hd"><div class="card-title">Recent transfers</div></div>'+ts.map(function(t){
      return '<div class="xf-row"><div><div class="xf-r1">'+esc(t.fromLabel)+' → '+esc(t.toLabel)+'</div><div class="xf-r2">'+fmtDate(t.date)+(t.fee>0?' · charge '+fmtBal(t.fee):'')+(t.payback?' · to be paid back':'')+(t.note?' · '+esc(t.note):'')+'</div></div><div class="xf-r3"><b>'+fmtBal(t.amount)+'</b><button type="button" class="xf-undo" onclick="FinTransfer.undo(\''+escAttr(t.id)+'\')" aria-label="Undo transfer to '+escAttr(t.toLabel)+'">Undo</button></div></div>';}).join('')+'</div>';
  }
  window.FinTransfer={open:open,close:close,mode:setMode,submit:submit,undo:undo,render:render};
  try{if(typeof state==='object'&&state&&typeof renderBalances==='function')renderBalances();}catch(e){}
})();
