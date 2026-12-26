/* Savings jars: goals with a deadline, a wallet, a photo or a jar that fills with coins (small deposits) and bills (big ones). */
(function(){
  'use strict';
  var gjSeq=0,NAVY='#17236b',DAYS=['S','M','T','W','T','F','S'],prev={};
  function $(i){return document.getElementById(i);}
  function walOf(g){return (state.wallets||[]).find(function(w){return w.id===g.wal;});}
  function reserved(wid,skipId){return (state.goals||[]).reduce(function(a,g){return a+(g.wal===wid&&g.id!==skipId?g.saved:0);},0);}
  function free(wid,skipId){var w=(state.wallets||[]).find(function(x){return x.id===wid;});return w?Math.round((w.balance-reserved(wid,skipId))*100)/100:Infinity;}
  function mid(s){var d=new Date(s+'T00:00:00');return isNaN(d)?null:d;}
  function info(g){
    var rem=Math.max(0,g.target-g.saved);if(rem<=0)return{done:true};
    var end=g.due&&mid(g.due);if(!end)return{rem:rem,noDue:true};
    var d=new Date();d.setHours(0,0,0,0);if(end<d)return{rem:rem,late:true};
    var n=0,skip=g.skip||[];for(var c=new Date(d);c<=end;c.setDate(c.getDate()+1))if(skip.indexOf(c.getDay())<0)n++;
    var left=Math.round((end-d)/864e5);
    return n?{rem:rem,daily:rem/n,days:n,left:left}:{rem:rem,noDays:true,left:left};
  }
  function rng(seed){var s=seed*9301+49297;return function(){s=(s*9301+49297)%233280;return s/233280;};}
  function bigShare(g){
    var thr=Math.max(500,g.target*.1),log=g.log||[],tot=0,big=0;
    log.forEach(function(x){tot+=x.a;if(x.a>=thr)big+=x.a;});
    var base=g.saved-tot;if(base>0){tot+=base;if(base>=thr)big+=base;}
    return tot>0?big/tot:0;
  }
  function coin(x,y){return '<g class="it" style="--x:'+x+'px"><circle cx="'+x+'" cy="'+y+'" r="7" fill="#f7c331" stroke="'+NAVY+'" stroke-width="1.6"/><path d="M'+(x-4)+' '+(y+1)+'A4.5 4.5 0 0 0 '+(x+3)+' '+(y+4)+'" fill="none" stroke="#e08f10" stroke-width="1.4" stroke-linecap="round"/><path d="M'+(x-3)+' '+(y-3)+'l2-1" stroke="#fff6c9" stroke-width="1.4" stroke-linecap="round"/></g>';}
  function bill(x,y,a){return '<g class="it" style="--x:'+x+'px"><g transform="rotate('+a+' '+x+' '+y+')"><rect x="'+(x-11)+'" y="'+(y-6)+'" width="22" height="12" rx="2.5" fill="#35b36b" stroke="'+NAVY+'" stroke-width="1.6"/><circle cx="'+x+'" cy="'+y+'" r="3.2" fill="#a6ecbf" stroke="'+NAVY+'" stroke-width="1"/><path d="M'+(x-8)+' '+(y-3)+'h2M'+(x+6)+' '+(y+3)+'h2" stroke="'+NAVY+'" stroke-width="1.2" stroke-linecap="round"/></g></g>';}
  var BODY='M36 26H84C84 36 106 40 106 60V122C106 134 98 142 86 142H34C22 142 14 134 14 122V60C14 40 36 36 36 26Z',
      COLS=[26,37,48,60,72,83,94];
  var GOLD=['#f9c93a','#f5bd2c','#fbd45a'];
  function coinSVG(x,y,a,k,sc){
    var f=GOLD[k%3];
    if(k%7===3)return '<g class="it"><g transform="translate('+x+' '+y+') rotate('+a+') scale('+sc+')"><rect x="-2.6" y="-7.4" width="5.2" height="14.8" rx="2.6" fill="#d38b0f" stroke="'+NAVY+'" stroke-width="1.5"/><rect x="-2.6" y="-7.4" width="2.6" height="14.8" rx="1.3" fill="'+f+'"/></g></g>';   // a coin standing on its edge
    return '<g class="it"><g transform="translate('+x+' '+y+') rotate('+a+') scale('+sc+')"><ellipse cx="0" cy="2.4" rx="8.6" ry="6.4" fill="#d38b0f" stroke="'+NAVY+'" stroke-width="1.5"/><ellipse cx="0" cy="0" rx="8.6" ry="6.4" fill="'+f+'" stroke="'+NAVY+'" stroke-width="1.5"/><ellipse cx="0" cy="0" rx="5.2" ry="3.7" fill="none" stroke="#e09a12" stroke-width="1.2"/><path d="M-5.2-2.6Q-2-5 1.2-4.6" fill="none" stroke="#fff3b8" stroke-width="1.3" stroke-linecap="round"/></g></g>';
  }
  function billSVG(x,y,a,v){
    var c=v?'#2f9a5c':'#3db36e';
    return '<g class="it"><g transform="translate('+x+' '+y+') rotate('+a+')"><path d="M-14-5.5Q-6-10 2-6Q9-3 15-7L15 4.5Q9 8 2 5Q-6 1-14 6Z" fill="'+c+'" stroke="'+NAVY+'" stroke-width="1.6" stroke-linejoin="round"/><path d="M-14 6L-14 8.6Q-6 3.8 2 7.6Q9 10.6 15 7.2L15 4.5" fill="#23784a" stroke="'+NAVY+'" stroke-width="1.2" stroke-linejoin="round"/><ellipse cx="0" cy="0" rx="4.4" ry="3.2" fill="#a8eac0" stroke="'+NAVY+'" stroke-width="1" transform="rotate(-8)"/><path d="M-11-2.6h3M9 2.4h3" stroke="'+NAVY+'" stroke-width="1.2" stroke-linecap="round"/></g></g>';
  }
  function jarLabel(n){n=String(n||'').trim().toUpperCase();if(n.length<=9)return n;var w=n.split(/\s+/),o='',t;for(var i=0;i<w.length;i++){t=o?o+' '+w[i]:w[i];if(t.length>9)break;o=t;}return o||n.slice(0,8)+'…';}   // whole words on the label (TRIP TO, not TRIP TO S)
  function niceDate(s){var d=new Date(s+'T00:00:00');return isNaN(d)?String(s):d.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'});}   // Feb 19, 2027: 02/19/27 is ambiguous
  function jar(g,px){
    var pct=g.target>0?Math.min(1,g.saved/g.target):0,n=g.saved>0?Math.max(3,Math.round(pct*56)):0,r=rng(g.id||7),big=bigShare(g),h='',i,hts=[0,0,0,0,0,0,0],old=prev[g.id]==null?n:prev[g.id];
    for(i=0;i<n;i++){
      var isBill=r()<big*.92,best=0,bv=1e9,k,v;
      for(k=0;k<7;k++){v=hts[k]+Math.abs(COLS[k]-60)*.07+r()*2.2;if(v<bv){bv=v;best=k;}}   // heaps toward the middle, like a real pile
      var x=COLS[best]+(r()*5-2.5),y=132-hts[best],s;
      hts[best]+=isBill?6.6:5.4;
      s=isBill?billSVG(Math.round(x),Math.round(y-3),Math.round(r()*70-35),r()<.5):coinSVG(Math.round(x),Math.round(y-4),Math.round(r()*50-25),i,+(0.92+r()*.16).toFixed(2));
      h+=i>=old?s.replace('class="it"','class="it drop" style="animation-delay:'+((i-old)*70)+'ms"'):s;
    }
    prev[g.id]=n;
    var top=132-Math.max.apply(null,hts),
        plant=pct>=1?'<g class="spark"><path d="M30-20l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#ffd45a"/><path d="M92-30l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6z" fill="#ffd45a"/><path d="M96 4l1.4 3.4 3.4 1.4-3.4 1.4L96 13.6l-1.4-3.4-3.4-1.4 3.4-1.4z" fill="#fff3a8"/></g><g class="plant" style="transform:scale(1.18);transform-origin:60px 24px"><path d="M60 24C60 8 60 -8 60 -22" stroke="#2f9e55" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M60-6C46-8 38-18 40-28C52-28 60-20 60-6Z" fill="#57c46c" stroke="'+NAVY+'" stroke-width="1.6"/><path d="M60-14C74-14 84-24 82-34C70-34 60-26 60-14Z" fill="#7ad67f" stroke="'+NAVY+'" stroke-width="1.6"/><path d="M60-22C52-26 50-34 54-40C62-36 63-28 60-22Z" fill="#a4e86b" stroke="'+NAVY+'" stroke-width="1.6"/></g>'
        :(pct>=.55?'<g class="plant" style="transform-origin:60px '+(top-2)+'px"><path d="M60 '+(top-1)+'v-12" stroke="#2f9e55" stroke-width="2.6" stroke-linecap="round"/><path d="M60 '+(top-9)+'C52 '+(top-11)+' 50 '+(top-19)+' 52 '+(top-21)+'C58 '+(top-21)+' 60 '+(top-15)+' 60 '+(top-9)+'Z" fill="#57c46c" stroke="'+NAVY+'" stroke-width="1.3"/><path d="M60 '+(top-6)+'C68 '+(top-8)+' 71 '+(top-15)+' 69 '+(top-18)+'C63 '+(top-18)+' 60 '+(top-12)+' 60 '+(top-6)+'Z" fill="#7ad67f" stroke="'+NAVY+'" stroke-width="1.3"/></g>':''),
        nm=esc(jarLabel(g.name)),uid='gjc'+(++gjSeq);
    return '<svg class="gj-jar" viewBox="0 -44 120 194" width="'+px+'" role="img" aria-label="'+escAttr(g.name)+' jar, '+Math.round(pct*100)+'% full" onclick="this.classList.remove(\'shake\');void this.offsetWidth;this.classList.add(\'shake\')">'
      +'<ellipse cx="60" cy="146" rx="46" ry="5" fill="rgba(0,0,0,.18)"/>'
      +'<defs><clipPath id="'+uid+'"><path d="'+BODY+'"/></clipPath></defs>'
      +'<defs><linearGradient id="'+uid+'g" x1="0" x2="1"><stop offset="0" stop-color="#cfeaff" stop-opacity=".62"/><stop offset=".55" stop-color="#bfe3ff" stop-opacity=".3"/><stop offset="1" stop-color="#9fd0f5" stop-opacity=".5"/></linearGradient></defs><path d="'+BODY+'" fill="url(#'+uid+'g)"/><g clip-path="url(#'+uid+')"><ellipse cx="60" cy="136" rx="40" ry="6" fill="rgba(23,35,107,.14)"/><g class="items">'+h+'</g></g>'
      +plant+'<path d="'+BODY+'" fill="none" stroke="'+NAVY+'" stroke-width="3.2" stroke-linejoin="round"/>'
      +'<rect x="30" y="12" width="60" height="14" rx="7" fill="rgba(210,238,255,.8)" stroke="'+NAVY+'" stroke-width="3"/>'
      +'<path class="hl" d="M24 62C24 54 28 50 32 48V112" stroke="#fff" stroke-opacity=".75" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M97 70C99 82 99 104 96 122" stroke="#fff" stroke-opacity=".45" stroke-width="2.6" fill="none" stroke-linecap="round"/><ellipse cx="60" cy="20" rx="24" ry="2.2" fill="#fff" fill-opacity=".5"/>'
      +'<rect x="36" y="52" width="48" height="15" rx="3" fill="#fff" stroke="'+NAVY+'" stroke-width="2"/><rect x="55" y="46" width="10" height="12" rx="1.5" fill="#ffd45a" transform="rotate(8 60 52)"/>'
      +'<text x="60" y="63.2" text-anchor="middle" font-size="8.4" font-weight="800" fill="'+NAVY+'" font-family="Inter,system-ui,sans-serif" letter-spacing=".4"'+(nm.length>8?' textLength="40" lengthAdjust="spacingAndGlyphs"':'')+'>'+nm+'</text></svg>';
  }
  function plan(g){
    var i=info(g);
    if(i.done)return '<div class="gj-plan ok">Goal reached 🎉</div>';
    if(i.noDue)return '<div class="gj-plan">'+fmtBal(i.rem)+' to go · add a date for a daily plan</div>';
    if(i.late)return '<div class="gj-plan warn">Past its date · '+fmtBal(i.rem)+' still to go</div>';
    if(i.noDays)return '<div class="gj-plan warn">Every day is a no-deposit day</div>';
    return '<div class="gj-plan"><b>'+fmtBal(Math.ceil(i.daily))+'</b> a day <span>· '+i.days+' deposit day'+(i.days===1?'':'s')+', '+i.left+' day'+(i.left===1?'':'s')+' left</span></div>';
  }
  function short(g){var w=walOf(g);if(!w)return '';var f=free(g.wal);return f<0?'<div class="gj-plan warn">'+esc(w.label)+' is '+fmtBal(-f)+' short of what its jars hold</div>':'';}
  function card(g){
    var pct=g.target>0?Math.min(100,Math.round(g.saved/g.target*100)):0,w=walOf(g),art=g.photo
      ?'<div class="gj-photo"><img alt="" src="'+g.photo+'" style="filter:grayscale('+(1-pct/100).toFixed(2)+') brightness('+(.75+pct/400)+')"><div class="gj-pct">'+pct+'%</div></div>'
      :'<div class="gj-art">'+jar(g,132)+'</div>';
    return '<div class="goal-card gj-card'+(g.photo?' has-photo':'')+'">'+art+'<div class="gj-body"><div class="gj-head"><div class="goal-name">'+esc(g.name)+'</div><button type="button" class="gj-edit" data-gid="'+g.id+'" onclick="FinJars.openEdit('+g.id+',this)" aria-label="Edit '+escAttr(g.name)+'">✎ Edit</button></div>'
      +'<div class="goal-meta">'+(w?'In '+esc(w.label)+' · ':'')+(g.due?'by '+niceDate(g.due):'no date')+(g.note?' · '+esc(g.note):'')+'</div>'
      +'<div class="gj-amt"><span class="goal-saved">'+fmtBal(g.saved)+'</span><span class="goal-target"> of '+fmtBal(g.target)+(g.photo?'':' · '+pct+'%')+'</span></div>'+plan(g)+short(g)
      +'<div class="gj-act"><input type="number" id="gs-'+g.id+'" placeholder="0.00" min="0" inputmode="decimal" aria-label="Amount to add to '+escAttr(g.name)+'">'
      +'<button class="btn btn-primary btn-sm" onclick="addToGoal('+g.id+')">+ Add</button>'
      +'</div>'
      +(g.saved>0?'<button type="button" class="gj-pay" onclick="FinJars.payout('+g.id+')">Pay out '+fmtBal(g.saved)+(w?' from '+esc(w.label):'')+'</button>':'')+'</div></div>';
  }
  function renderList(el){
    initForm();syncWallets('goal-');var gs=state.goals||[],dn=state.goalsDone||[];
    el.innerHTML=(gs.length?'<div class="gj-top"><button type="button" class="btn btn-sm" onclick="FinJars.newJar()">+ New jar</button></div>'+gs.map(card).join(''):'<div class="card" style="grid-column:1/-1"><div class="empty"><div class="gj-art" style="margin:0 auto">'+jar({id:1,name:'First jar',target:1,saved:0},120)+'</div><div class="empty-title">No jars yet</div><div class="empty-sub">Pick something to save for, set a date, and watch the jar fill.</div></div></div>')
      +(dn.length?'<div class="card gj-done" style="grid-column:1/-1"><div class="card-title" style="margin-bottom:6px">Completed</div>'+dn.slice().reverse().map(function(d){return '<div class="gj-done-row"><span>✓ '+esc(d.name)+(d.note?' · '+esc(d.note):'')+'</span><span>'+fmtBal(d.amount)+' · '+fmtDate(d.date)+'</span></div>';}).join('')+'</div>':'');
  }
  function dailyTotal(){return (state.goals||[]).reduce(function(a,g){var i=info(g);return a+(i.daily?Math.ceil(i.daily):0);},0);}
  var sheetId=null,sheetOpener=null;
  function renderDash(){
    var el=$('dash-goals');if(!el)return;var gs=state.goals||[];
    if(!gs.length){el.innerHTML='<button type="button" class="gj-start card" onclick="show(\'goals\')"><span class="gj-art">'+jar({id:1,name:'Goal',target:1,saved:0},46)+'</span><span><b>Start a savings jar</b><small>A trip, a chair, a rainy day. Set a date and we work out the daily amount.</small></span></button>';closeSheet(true);return;}
    var set=gs.reduce(function(a,g){return a+g.saved;},0),d=dailyTotal(),shown=gs.slice(0,8),extra=gs.length-shown.length,rows=[],i;
    var cells=shown.map(function(g){
      var pct=g.target>0?Math.min(100,Math.round(g.saved/g.target*100)):0;
      return '<button type="button" class="gj-slot" data-gid="'+g.id+'" onclick="FinJars.open('+g.id+',this)" aria-label="'+escAttr(g.name)+', '+pct+'% saved. Open">'
        +(g.photo?'<span class="gj-slot-ph"><img alt="" src="'+g.photo+'" style="filter:grayscale('+(1-pct/100).toFixed(2)+')"></span>':jar(g,74))+'<span class="gj-slot-n">'+esc(g.name)+'</span></button>';});
    if(shown.length<8)cells.push('<button type="button" class="gj-slot gj-slot-new" onclick="FinJars.newJar()" aria-label="Add a new jar"><span class="gj-slot-plus">+</span><span class="gj-slot-n">New jar</span></button>');
    for(i=0;i<cells.length;i+=4)rows.push('<div class="gj-shelf"><div class="gj-row">'+cells.slice(i,i+4).join('')+'</div><div class="gj-plank" aria-hidden="true"></div></div>');
    el.innerHTML='<div class="card gj-dash"><div class="card-hd"><div class="card-title">Goals</div></div>'
      +'<div class="gj-cup">'+rows.join('')+'</div>'
      +'<div class="gj-foot"><div class="gj-sub"><span class="mv">'+fmt(set)+'</span> set aside'+(d?' · <b class="mv">'+fmt(d)+'</b> a day':'')+'</div>'
      +'<button type="button" class="gj-more" onclick="show(\'goals\')">'+(extra>0?'+'+extra+' more · ':'')+'More <span aria-hidden="true">›</span></button></div></div>';
    if(sheetId!=null)fillSheet();
  }
  function ensureSheet(){
    var o=$('gj-ov');if(o)return o;o=document.createElement('div');o.id='gj-ov';o.className='gj-ov';o.hidden=true;
    o.innerHTML='<div class="gj-sh" role="dialog" aria-modal="true" aria-labelledby="gj-sh-t"><button type="button" class="gj-x" aria-label="Close" onclick="FinJars.close()">×</button><div id="gj-sh-b"></div></div>';
    o.addEventListener('click',function(e){if(e.target===o)closeSheet();});
    o.addEventListener('keydown',function(e){
      if(e.key==='Tab'){var f=[].filter.call(o.querySelectorAll('button,input,a[href]'),function(x){return !x.disabled&&x.offsetParent!==null;});if(!f.length)return;var first=f[0],last=f[f.length-1];
        if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}
    });
    document.body.appendChild(o);return o;
  }
  function fillSheet(){
    var g=(state.goals||[]).find(function(x){return x.id===sheetId;});if(!g){closeSheet(true);return;}
    var pct=g.target>0?Math.min(100,Math.round(g.saved/g.target*100)):0,w=walOf(g),typed=$('gj-sh-in')?$('gj-sh-in').value:'',hadFocus=document.activeElement&&document.activeElement.id==='gj-sh-in';
    $('gj-sh-b').innerHTML=(g.photo?'<div class="gj-sh-ph"><img alt="" src="'+g.photo+'" style="filter:grayscale('+(1-pct/100).toFixed(2)+')"></div>':'<div class="gj-sh-jar">'+jar(g,150)+'</div>')
      +'<h2 id="gj-sh-t" class="gj-sh-t">'+esc(g.name)+'</h2><div class="goal-meta">'+(w?'In '+esc(w.label)+' · ':'')+(g.due?'by '+niceDate(g.due):'no date')+(g.note?' · '+esc(g.note):'')+'</div>'
      +'<div class="gj-amt" style="font-size:14px"><span class="goal-saved">'+fmtBal(g.saved)+'</span><span class="goal-target"> of '+fmtBal(g.target)+' · '+pct+'%</span></div>'+plan(g)
      +'<div class="gj-act"><input type="number" id="gj-sh-in" min="0" inputmode="decimal" placeholder="0.00" aria-label="Amount to add to '+escAttr(g.name)+'"><button type="button" class="btn btn-primary btn-sm" onclick="FinJars.sheetAdd()">+ Add</button></div>'
      +'<div class="gj-sh-links">'+(g.saved>0?'<button type="button" class="gj-pay" onclick="FinJars.sheetPay()">Pay out '+fmtBal(g.saved)+'</button>':'')+'<button type="button" class="gj-pay" onclick="FinJars.sheetEdit()">Edit jar</button></div>';
    if($('gj-sh-in')){$('gj-sh-in').value=typed;if(hadFocus||!document.activeElement||document.activeElement===document.body)$('gj-sh-in').focus();}
  }
  function onEsc(e){if(e.key==='Escape'){e.preventDefault();closeSheet();}}
  function openSheet(id,opener){sheetId=id;sheetOpener=opener||null;var o=ensureSheet();fillSheet();o.hidden=false;document.documentElement.classList.add('gj-lock');document.addEventListener('keydown',onEsc);var x=o.querySelector('.gj-x');if(x)x.focus();}
  function closeSheet(silent){
    var o=$('gj-ov'),gid=sheetId;sheetId=null;if(!o||o.hidden)return;o.hidden=true;document.documentElement.classList.remove('gj-lock');document.removeEventListener('keydown',onEsc);
    sheetOpener=null;var op=document.querySelector('.gj-slot[data-gid="'+gid+'"]');if(!silent&&op)op.focus();
  }
  function sheetAdd(){var i=$('gj-sh-in'),id=sheetId;if(id==null)return;var before=(state.goals.find(function(x){return x.id===id;})||{}).saved;add(id,i&&i.value);if($('gj-sh-in')&&(state.goals.find(function(x){return x.id===id;})||{}).saved!==before)$('gj-sh-in').value='';}
  function sheetPay(){var id=sheetId;closeSheet(true);payout(id);}
  function sheetEdit(){var id=sheetId,op=sheetOpener;closeSheet(true);openEdit(id,op);}
  function newJar(){show('goals');setTimeout(function(){var n=$('goal-name');if(n){n.scrollIntoView({behavior:'smooth',block:'center'});n.focus();}},120);}
  function deposit(g,v){
    if(g.wal){var f=free(g.wal,g.id);if(v>f){toast('Only '+fmt(Math.max(0,f))+' in '+walOf(g).label+' is not set aside yet','error');return false;}}
    g.saved=Math.round((g.saved+v)*100)/100;(g.log=g.log||[]).push({t:today(),a:v});
    var reached=g.saved>=g.target;toast(reached?'🎉 Goal reached! '+g.name:fmt(v)+' added to '+g.name+' ✓');
    save();renderAfterGoal();window.dispatchEvent(new CustomEvent('fin:goal-progress',{detail:{goal:g,reached:reached,amountAdded:v}}));return true;
  }
  function add(id,override){
    var g=(state.goals||[]).find(function(x){return x.id===id;}),inp=$('gs-'+id);
    var v=cents(override!==undefined?(parseFloat(override)||0):(parseFloat(inp&&inp.value)||0));
    if(!g||isNaN(v)||v<=0){toast('Enter a valid amount','error');return;}deposit(g,v);
  }
  function quick(id){var i=$('qs-'+id);add(id,i&&i.value);}
  async function payout(id){
    var g=(state.goals||[]).find(function(x){return x.id===id;});if(!g||g.saved<=0)return;var w=walOf(g);
    var short=w&&w.balance<g.saved,msg=short?w.label+' only has '+fmt(Math.max(0,w.balance))+', less than the '+fmt(g.saved)+' in this jar. Pay out anyway? '+w.label+' will go negative.':'Pay out '+fmt(g.saved)+' for "'+g.name+'"'+(w?' from '+w.label:'')+'? It is logged as an expense and the jar is closed.';
    var ok=await mtConfirm(msg,short?'⚠️':'💰',short?'Pay out anyway':'Pay out',short?'var(--amber)':'var(--accent)');if(!ok)return;
    if(w)deductWalletBalance(w.id,g.saved);
    pushExpense({desc:'Goal: '+g.name,amount:g.saved,cat:'other-exp',source:w?w.id:'',date:today(),note:'Goal "'+g.name+'"'+(g.note?' · '+g.note:'')+' · paid out '+today()});
    state.goals=state.goals.filter(function(x){return x.id!==id;});(state.goalsDone=state.goalsDone||[]).push({id:g.id,name:g.name,amount:g.saved,target:g.target,date:today(),wal:g.wal||'',note:g.note||''});save();
    if(window.renderAfterExpense)renderAfterExpense();renderAfterGoal();toast('Paid out ✓ '+g.name);
  }
  /* ---- one set of fields, used by the Add form (prefix goal-) and the Edit panel (prefix ge-) ---- */
  var photos={},editId=null,editOpener=null;
  function fieldsHTML(p){
    return '<div class="form-row"><div class="form-group"><label for="'+p+'name">Goal Name</label><input type="text" id="'+p+'name" maxlength="60" placeholder="e.g. Trip to Siargao, Office chair"></div><div class="form-group"><label for="'+p+'target">Target (<span class="cur-sym">₱</span>)</label><input type="number" id="'+p+'target" min="0" step="0.01" inputmode="decimal" placeholder="0.00"></div></div>'
     +'<div class="form-row"><div class="form-group"><label for="'+p+'due">Deadline (optional)</label><input type="date" id="'+p+'due"></div><div class="form-group"><label for="'+p+'wal">Keep the money in</label><select id="'+p+'wal"></select></div></div>'
     +'<div class="form-row"><div class="form-group"><label for="'+p+'saved">Saved so far (<span class="cur-sym">₱</span>)</label><input type="number" id="'+p+'saved" min="0" step="0.01" inputmode="decimal" placeholder="0.00"></div><div class="form-group"><label for="'+p+'note">Purpose (optional)</label><input type="text" id="'+p+'note" maxlength="80" placeholder="Why this goal?"></div></div>'
     +'<div class="form-group"><label id="'+p+'skip-l">No-deposit days</label><div class="gj-days" id="'+p+'skip" role="group" aria-labelledby="'+p+'skip-l">'+DAYS.map(function(d,i){return '<button type="button" aria-pressed="false" aria-label="'+['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][i]+'" data-d="'+i+'" onclick="this.setAttribute(\'aria-pressed\',this.getAttribute(\'aria-pressed\')!==\'true\')">'+d+'</button>';}).join('')+'</div><small class="gj-hint">The daily amount goes up on the days you do deposit, and drops when you deposit big.</small></div>'
     +'<div class="form-group"><label>Photo (optional, otherwise a jar)</label><div class="gj-pick"><label class="btn btn-sm" for="'+p+'photo">Choose photo</label><input type="file" id="'+p+'photo" accept="image/*" hidden onchange="FinJars.pick(this,\''+p+'\')"><img id="'+p+'photo-prev" alt="Chosen photo" hidden><button type="button" class="btn btn-sm" id="'+p+'photo-x" hidden onclick="FinJars.pick(null,\''+p+'\')">Remove</button></div></div>';
  }
  function initForm(){
    var h=$('goal-form-card');if(!h||h.dataset.ready)return;h.dataset.ready=1;
    h.innerHTML='<div class="card-hd"><div class="card-title" id="gf-title">Add Savings Goal</div></div>'+fieldsHTML('goal-')
     +'<button class="btn btn-primary" id="gf-save" style="width:100%;padding:13px 20px;font-size:15px;margin-top:4px" onclick="addGoal()">Add Goal</button>';
    syncWallets('goal-');
  }
  function syncWallets(p,skipId){var s=$(p+'wal');if(!s)return;var c=s.value;s.innerHTML='<option value="">No specific wallet</option>'+(state.wallets||[]).map(function(w){return '<option value="'+w.id+'">'+esc(w.label)+' ('+(state.hideBalances?'•••':fmt(Math.max(0,free(w.id,skipId))))+' free)</option>';}).join('');s.value=c;}
  function showPhoto(p){var d=photos[p]||'',im=$(p+'photo-prev');if(im){im.src=d;im.hidden=!d;}if($(p+'photo-x'))$(p+'photo-x').hidden=!d;}
  function pick(inp,p){
    p=p||'goal-';var f=inp&&inp.files&&inp.files[0];if(!f){photos[p]='';if(inp&&inp.value)inp.value='';showPhoto(p);return;}
    var im=new Image(),u=URL.createObjectURL(f);
    im.onload=function(){var m=360,k=Math.min(1,m/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);photos[p]=c.toDataURL('image/jpeg',.62);URL.revokeObjectURL(u);showPhoto(p);};
    im.onerror=function(){URL.revokeObjectURL(u);toast('That file is not a picture we can read','error');};
    im.src=u;
  }
  function fill(p,g,skipId){
    syncWallets(p,skipId);
    $(p+'name').value=g?g.name:'';$(p+'target').value=g?g.target:'';$(p+'saved').value=g?g.saved:'';$(p+'note').value=g&&g.note||'';$(p+'due').value=g&&g.due||'';$(p+'wal').value=g&&g.wal||'';
    if($(p+'wal').value!==(g&&g.wal||''))$(p+'wal').value='';   // that wallet no longer exists
    document.querySelectorAll('#'+p+'skip button').forEach(function(b){b.setAttribute('aria-pressed',!!(g&&(g.skip||[]).indexOf(+b.dataset.d)>=0));});
    photos[p]=g&&g.photo||'';if($(p+'photo'))$(p+'photo').value='';showPhoto(p);
  }
  /* validate + save from either form; returns true only if the goal was really kept */
  function commit(p,id){
    var name=$(p+'name').value.trim(),target=cents(parseFloat($(p+'target').value)||0),saved=Math.max(0,cents(parseFloat($(p+'saved').value)||0));
    if(!name){toast('Enter a goal name','error');$(p+'name').focus();return false;}if(!(target>0)){toast('Enter a target amount','error');$(p+'target').focus();return false;}
    var wal=$(p+'wal').value,skip=[].filter.call(document.querySelectorAll('#'+p+'skip button'),function(b){return b.getAttribute('aria-pressed')==='true';}).map(function(b){return +b.dataset.d;}),photo=photos[p]||'';
    if(skip.length>=7){toast('Leave at least one deposit day','error');return false;}
    if(wal&&saved>free(wal,id)){toast('That wallet does not have that much free','error');return false;}
    var g=id&&state.goals.find(function(x){return x.id===id;});
    if(id&&!g){toast('That jar no longer exists','error');return false;}
    // the whole app is one cloud document (1 MB limit): keep room by refusing a photo that would push it past ~850 KB
    var cur=JSON.stringify(state).length-((g&&g.photo)?g.photo.length:0);
    if(photo&&cur+photo.length>850000){toast('Too many photos saved. Remove one first, or skip the photo.','error');return false;}
    var snap=g&&JSON.stringify(g);
    if(g){g.name=name;g.target=target;g.saved=saved;}else{g={id:uid(),name:name,target:target,saved:saved,log:[]};if(!state.goals)state.goals=[];state.goals.push(g);}
    g.note=$(p+'note').value.trim();g.due=$(p+'due').value;g.wal=wal;g.skip=skip;g.photo=photo;
    var gid=g.id;save();
    // the plan limits (vip.js) can roll a save back and show the paywall: keep what the person typed if that happens
    if(!(state.goals||[]).some(function(x){return x.id===gid;}))return false;
    var kept=(state.goals||[]).find(function(x){return x.id===gid;});
    if(id&&(kept.name!==name||kept.target!==target||kept.saved!==saved))return false;   // a plan limit rolled the edit back
    renderAfterGoal();
    if(!id)window.dispatchEvent(new CustomEvent('fin:goal-added',{detail:{goal:kept||g}}));
    return true;
  }
  function save1(){if(commit('goal-',null)){fill('goal-',null);toast('Goal added ✓');}}
  /* ---- the Edit panel ---- */
  function ensureEdit(){
    var o=$('gj-ed');if(o)return o;o=document.createElement('div');o.id='gj-ed';o.className='gj-ov gj-ed';o.hidden=true;
    o.innerHTML='<div class="gj-sh gj-ed-sh" role="dialog" aria-modal="true" aria-labelledby="gj-ed-t"><button type="button" class="gj-x" aria-label="Close" onclick="FinJars.closeEdit()">×</button><h2 id="gj-ed-t" class="gj-sh-t" style="text-align:left;margin:0 0 12px">Edit jar</h2>'+fieldsHTML('ge-')
      +'<div class="gj-ed-actions"><button type="button" class="btn btn-primary" id="ge-save" style="width:100%;padding:13px 20px;font-size:15px" onclick="FinJars.saveEdit()">Save changes</button>'
      +'<div class="gj-ed-row"><button type="button" class="btn" onclick="FinJars.closeEdit()">Cancel</button><button type="button" class="btn gj-del" onclick="FinJars.editDelete()">Delete jar</button></div></div></div>';
    o.addEventListener('click',function(e){if(e.target===o)closeEdit();});
    o.addEventListener('keydown',function(e){
      if(e.key==='Tab'){var f=[].filter.call(o.querySelectorAll('button,input,select,a[href]'),function(x){return !x.disabled&&x.offsetParent!==null;});if(!f.length)return;var first=f[0],last=f[f.length-1];
        if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}
    });
    document.body.appendChild(o);return o;
  }
  function onEditEsc(e){if(e.key==='Escape'){e.preventDefault();closeEdit();}}
  function openEdit(id,opener){
    var g=(state.goals||[]).find(function(x){return x.id===id;});if(!g){toast('That jar no longer exists','error');return;}
    closeSheet(true);var o=ensureEdit();editId=id;editOpener=opener||document.activeElement;
    $('gj-ed-t').textContent='Edit '+g.name;fill('ge-',g,id);o.hidden=false;document.documentElement.classList.add('gj-lock');document.addEventListener('keydown',onEditEsc);
    var f=$('ge-name');if(f)f.focus();
  }
  function closeEdit(silent){
    var o=$('gj-ed'),id=editId;editId=null;if(!o||o.hidden)return;o.hidden=true;document.documentElement.classList.remove('gj-lock');document.removeEventListener('keydown',onEditEsc);
    var op=document.querySelector('.gj-edit[data-gid="'+id+'"]')||editOpener;editOpener=null;if(!silent&&op&&document.body.contains(op))try{op.focus();}catch(e){}
  }
  function saveEdit(){if(editId==null)return;var id=editId;if(commit('ge-',id)){closeEdit();toast('Jar updated ✓');}}
  function editDelete(){var id=editId;closeEdit(true);if(id!=null)delGoal(id);}
  function edit(id){if(id==null){fill('goal-',null);return;}openEdit(id);}
  window.FinJars={openEdit:openEdit,closeEdit:closeEdit,saveEdit:saveEdit,editDelete:editDelete,open:openSheet,close:closeSheet,sheetAdd:sheetAdd,sheetPay:sheetPay,sheetEdit:sheetEdit,newJar:newJar,_jar:jar,renderList:renderList,renderDash:renderDash,payout:payout,quick:quick,pick:pick,edit:edit,info:info,dailyTotal:dailyTotal,reserved:reserved};
  window.addGoal=save1;window.addToGoal=add;window.openEditGoal=edit;
  try{if(typeof state==='object'&&state){renderGoals();if(typeof renderDash==='function')renderDash();}}catch(e){}   // app.js drew these before this file loaded
})();
