/* Fin dock: rests in the dashboard's main card at the top of the page,
   glides to his usual corner once you scroll past it, and glides back.

   ONE speech bubble. The dashboard's message ("You're on pace...") is Fin's own bubble:
   - docked: it sits beside him on the card, exactly where the page's message is;
   - scrolled away: it glides with him to his corner, stays a few seconds, then tucks away;
   - if Fin says something else (a tip, a reply) that takes the same spot and the message steps aside.
   The page's own copy stays in the layout (invisible, still readable by screen readers) as the fallback
   for when Fin is minimized or switched off. */
(function(){
  'use strict';
  var GLIDE_MS=520, TOP_GAP=64, HOLD_MS=7000, root=null, docked=null, glideT=null, raf=0;
  var rootObs=null, hb=null, hbTimer=0, hbOff=false, hbHoldUntil=0, hbText='', hbWas=null;
  function setCls(n,on){if(root.classList.contains(n)!==on)root.classList[on?'add':'remove'](n);}   // change-only: add()/remove() always fire a mutation record
  function reduced(){return window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;}
  function size(){var r=root.getBoundingClientRect();return {w:r.width,h:r.height};}
  function corner(){
    var s=size(),pos=null;
    try{pos=JSON.parse(localStorage.getItem('finPetPos')||'null');}catch(e){}
    if(!pos){try{
      for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);
        if(/pos/i.test(k)&&/fin/i.test(k)){var v=JSON.parse(localStorage.getItem(k));if(v&&typeof v.x==='number'){pos=v;break;}}}
    }catch(e){}}
    var x=pos?pos.x:window.innerWidth-18-s.w, y=pos?pos.y:window.innerHeight-22-s.h;
    return {x:Math.max(4,Math.min(x,window.innerWidth-s.w-4)),y:Math.max(4,Math.min(y,window.innerHeight-s.h-4))};
  }
  function place(x,y){root.style.right='auto';root.style.bottom='auto';root.style.left=x+'px';root.style.top=y+'px';}
  function glide(){
    if(reduced())return;
    root.classList.add('fin-glide');clearTimeout(glideT);
    glideT=setTimeout(function(){root.classList.remove('fin-glide');},GLIDE_MS+40);
  }

  /* ---- the one bubble ---- */
  function hero(){return document.querySelector('#month-snapshot .snap-say');}
  function ownBubble(){return root?root.querySelector('.fin-bubble'):null;}
  function ensureHB(){
    if(!hb){
      hb=document.createElement('div');hb.className='fin-hero-bub';hb.setAttribute('aria-hidden','true');
      hb.appendChild(document.createElement('span'));
      hb.addEventListener('click',function(){if(!root.classList.contains('fin-docked')){hbOff=true;queue();}});
    }
    if(hb.parentNode!==root)root.appendChild(hb);   // survives the pet re-building his root
    return hb;
  }
  function stopHero(){
    var snap=document.getElementById('month-snapshot');if(snap)snap.classList.remove('fin-says');
    if(hb)hb.classList.remove('show');
  }
  // want = docked on the card; r = the slot's rect (where Fin is heading); s = Fin's size
  function syncHero(want,r,s){
    var snap=document.getElementById('month-snapshot'),say=hero();
    if(!snap||!say||!r){stopHero();return;}
    var h=ensureHB(),cs=getComputedStyle(say),text=(say.textContent||'').trim();
    snap.classList.add('fin-says');
    if(h.firstChild.textContent!==text)h.firstChild.textContent=text;
    h.style.setProperty('--hb-bg',cs.backgroundColor);
    h.style.setProperty('--hb-line',cs.borderTopColor);          // tone colour (red when over budget...)
    root.style.setProperty('--fb-bg',cs.backgroundColor);        // Fin's own bubble borrows the same cream + a neutral outline
    var neutral=getComputedStyle(say.parentNode).getPropertyValue('--bub-line').trim();
    if(neutral)root.style.setProperty('--fb-line',neutral);
    if(want){   // sit exactly where the page's message is (Fin's box == the slot, so offsets are constant)
      var sr=say.getBoundingClientRect();
      root.style.setProperty('--hb-left',(sr.left-r.left)+'px');
      root.style.setProperty('--hb-bottom',((r.top+s.h)-sr.bottom)+'px');
      root.style.setProperty('--hb-w',sr.width+'px');
    }
    var own=ownBubble(),talking=!!(own&&own.classList.contains('fin-show'));
    if(text!==hbText||want!==hbWas){
      if(hbWas!==null&&want!==hbWas&&!reduced()){hbHoldUntil=Date.now()+GLIDE_MS+40;setTimeout(queue,GLIDE_MS+80);}   // arrive with him
      clearTimeout(hbTimer);hbOff=false;
      if(!want)hbTimer=setTimeout(function(){hbOff=true;queue();},HOLD_MS+(hbHoldUntil>Date.now()?GLIDE_MS:0));
    }
    hbText=text;hbWas=want;
    if(talking&&!want)hbOff=true;   // he said something else: don't bring the old message back at his corner
    h.classList.toggle('show',!talking&&!hbOff&&Date.now()>=hbHoldUntil);
  }

  function update(){
    raf=0;
    if(!root)return;
    if(root.classList.contains('fin-minimized')){
      // a minimized Fin is not sitting on the card, so the hero must not draw hands for him and the page message is back
      var _s=document.getElementById('fin-slot');if(_s)_s.classList.remove('has-fin');
      stopHero();return;
    }
    if(root.classList.contains('fin-dragging'))return;
    var slot=document.getElementById('fin-slot'),dash=document.getElementById('dashboard');
    var on=!!(slot&&dash&&dash.classList.contains('active')&&slot.offsetParent);
    var s=size();
    if(on){slot.style.width=s.w+'px';slot.style.height=s.h+'px';}
    var r=on?slot.getBoundingClientRect():null;
    var want=!!(r&&r.top>=TOP_GAP&&r.bottom<=window.innerHeight);
    if(want!==docked){docked=want;glide();}
    if(want)place(r.left,r.top);else{var c=corner();place(c.x,c.y);}
    root.classList.toggle('fin-docked',want);
    if(slot)slot.classList.toggle('has-fin',want);   // lets the hero show the little hands on the card edge
    // Fin switched off, or the guided tour is speaking for him: the page's own message is shown instead
    if(root.classList.contains('fin-hidden')||root.classList.contains('fin-touring'))stopHero();else syncHero(want,r,s);
    fitBubble();
    if(rootObs)rootObs.takeRecords();   // our own class edits above must not trigger another update
  }
  // Keep whichever bubble is showing on screen.
  function fitBubble(){
    if(!root)return;
    var own=ownBubble(),b=null;
    if(own&&own.classList.contains('fin-show'))b=own;else if(hb&&hb.classList.contains('show'))b=hb;
    if(!b)return;
    if(root.classList.contains('fin-docked')){
      // Fin's own bubble opens up beside him; if a tall one would poke out of the top, open it below him instead.
      setCls('fin-bub-below',false);
      setCls('fin-bub-below',b===own&&own.getBoundingClientRect().top<TOP_GAP-4);
      return;
    }
    // At his corner: if it would poke out of the left or top edge, open it the other way.
    setCls('fin-bub-flip',false);
    var q=b.getBoundingClientRect();
    setCls('fin-bub-flip',q.left<6||q.top<6);
  }
  function queue(){if(!raf)raf=requestAnimationFrame(update);}
  function boot(){
    root=document.getElementById('fin-pet-root');
    if(!root)return false;
    window.addEventListener('scroll',queue,{passive:true});
    window.addEventListener('resize',queue);
    var snap=document.getElementById('month-snapshot'),dash=document.getElementById('dashboard');
    if(snap)new MutationObserver(function(){docked=null;queue();}).observe(snap,{childList:true});
    if(dash)new MutationObserver(function(){docked=null;queue();}).observe(dash,{attributes:true,attributeFilter:['class']});
    root.addEventListener('transitionend',queue);
    var bub=root.querySelector('.fin-bubble');
    if(bub)new MutationObserver(function(){queue();}).observe(bub,{attributes:true,attributeFilter:['class']});
    // minimizing / restoring / hiding Fin changes which bubble should be showing
    rootObs=new MutationObserver(queue);rootObs.observe(root,{attributes:true,attributeFilter:['class']});
    queue();return true;
  }
  var tries=0,t=setInterval(function(){if(boot()||++tries>40)clearInterval(t);},500);
})();
