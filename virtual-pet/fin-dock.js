/* Fin dock: rests in the dashboard's main card at the top of the page,
   glides to his usual corner once you scroll past it, and glides back.

   ONE speech bubble, and he TALKS in it like a person instead of showing a static line:
   "Good morning, Tester!" -> where your month stands -> a bill that's due -> your streak -> ...
   The lines come from renderDash() (<template class="snap-lines"> inside .snap-say). He plays a short run of them
   when you open the dashboard (with a typing beat between topics), then rests on the month's status.
   Tap him to hear the next topic. Scroll away and the bubble travels with him, then tucks away.
   If Fin says something else (a tip, a reply) that takes the same spot and the conversation waits.
   The page keeps its own status line (invisible while Fin speaks, still read by screen readers) as the fallback
   for when he is minimized, switched off, or the tour is running. */
(function(){
  'use strict';
  var GLIDE_MS=520, TOP_GAP=64, HOLD_MS=7000, TYPE_MS=520, INTRO_MAX=4, ONCE_MIN=25;
  var root=null, docked=null, glideT=null, raf=0, rootObs=null;
  var hb=null, hbTimer=0, hbOff=false, hbHoldUntil=0, hbText='', hbWas=null;
  var T={node:null,lines:[],cur:0,kind:'',phase:'rest',timer:0,typeT:0,tap:0,started:false,painted:null};

  function setCls(n,on){if(root.classList.contains(n)!==on)root.classList[on?'add':'remove'](n);}   // change-only: add()/remove() always fire a mutation record
  function flag(el,n,on){if(el&&el.classList.contains(n)!==on)el.classList[on?'add':'remove'](n);}   // same, for other elements (the dashboard has an observer that would re-trigger us)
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

  /* ---------- his conversation ---------- */
  function hero(){return document.querySelector('#month-snapshot .snap-say');}
  function ownBubble(){return root?root.querySelector('.fin-bubble'):null;}
  function plain(h){var d=document.createElement('div');d.innerHTML=h;return d.textContent||'';}
  function readLines(say){
    var out=[],t=say.querySelector('template.snap-lines');
    if(t&&t.content)[].forEach.call(t.content.children,function(n){out.push({k:n.getAttribute('data-k')||'',html:n.innerHTML});});
    if(!out.length){var sp=say.querySelector('span');out.push({k:'status',html:sp?sp.innerHTML:''});}
    return out;
  }
  function idxOf(k){for(var i=0;i<T.lines.length;i++)if(T.lines[i].k===k)return i;return -1;}
  function restIdx(){var i=idxOf('status');return i<0?T.lines.length-1:i;}
  function dwell(i){return Math.min(7500,Math.max(3200,1800+plain(T.lines[i].html).length*55));}
  function introDue(){
    if(reduced())return false;   // auto-advancing text is opt-in for people who asked for less motion: they can tap instead
    try{return Date.now()-(+sessionStorage.getItem('finTalkAt')||0)>ONCE_MIN*60000;}catch(e){return true;}
  }
  function markIntro(){try{sessionStorage.setItem('finTalkAt',String(Date.now()));}catch(e){}}
  function ensureHB(){
    if(!hb){
      hb=document.createElement('div');hb.className='fin-hero-bub';hb.setAttribute('aria-hidden','true');
      hb.innerHTML='<span class="t"></span><i class="dots"><b></b><b></b><b></b></i>';
      hb.addEventListener('click',onTap);
    }
    if(hb.parentNode!==root)root.appendChild(hb);   // survives the pet re-building his root
    return hb;
  }
  function paint(){
    var h=ensureHB(),html=T.lines[T.cur]?T.lines[T.cur].html:'';
    if(T.painted!==html){h.querySelector('.t').innerHTML=html;T.painted=html;}
  }
  function setLine(i,beat){
    clearTimeout(T.timer);T.timer=0;
    T.cur=i;T.kind=T.lines[i].k;
    var h=ensureHB();
    clearTimeout(T.typeT);
    if(beat&&!reduced()){
      h.classList.add('typing');
      T.typeT=setTimeout(function(){h.classList.remove('typing');queue();},TYPE_MS);
    }else h.classList.remove('typing');
    paint();queue();
  }
  function step(){   // he finished a line: move on to the next topic, or settle on the month's status
    T.timer=0;
    if(T.phase==='intro'){
      var n=T.cur+1;
      if(n<Math.min(T.lines.length,INTRO_MAX))setLine(n,true);
      else{T.phase='rest';if(T.cur!==restIdx())setLine(restIdx(),true);else queue();}
    }else if(T.phase==='peek'){T.phase='rest';setLine(restIdx(),true);}
  }
  function onTap(){
    if(!root.classList.contains('fin-docked')){hbOff=true;queue();return;}   // at his corner a tap just dismisses it
    if(T.phase==='intro'){clearTimeout(T.timer);T.timer=0;step();return;}
    var topics=[];T.lines.forEach(function(l,i){if(l.k!=='greet'&&l.k!=='status')topics.push(i);});
    if(!topics.length)return;
    T.phase='peek';setLine(topics[T.tap++%topics.length],true);
  }
  function loadLines(say){   // (re)read his lines when the dashboard re-renders; keep the thread of the conversation
    var prev=T.kind;
    T.node=say;T.lines=readLines(say);T.painted=null;
    if(!T.started){
      T.started=true;
      if(T.lines.length>2&&introDue()){markIntro();T.phase='intro';setLine(0,false);}
      else{T.phase='rest';setLine(restIdx(),false);}
    }else{
      var j=idxOf(prev);
      if(j<0){j=restIdx();T.phase='rest';}
      T.cur=j;T.kind=T.lines[j].k;paint();
    }
  }
  function stopHero(){
    var snap=document.getElementById('month-snapshot'),dash=document.getElementById('dashboard');
    flag(snap,'fin-says',false);
    flag(dash,'fin-says-live',false);
    flag(document.getElementById('dash-greeting'),'sr-only',false);
    if(hb)hb.classList.remove('show');
    clearTimeout(T.timer);T.timer=0;
  }

  // want = docked on the card; r = the slot's rect (where Fin is heading); s = Fin's size
  function syncHero(want,r,s){
    var snap=document.getElementById('month-snapshot'),dash=document.getElementById('dashboard'),say=hero();
    if(!snap||!say||!r){stopHero();return;}
    var h=ensureHB(),cs=getComputedStyle(say);
    if(say!==T.node)loadLines(say);
    flag(snap,'fin-says',true);
    flag(dash,'fin-says-live',true);
    flag(document.getElementById('dash-greeting'),'sr-only',true);   // the page's "Good morning" heading steps aside (screen-reader-only): Fin says it now
    // colours: the budget's mood colour only for the status line; neutral for everything else he says
    var neutral=getComputedStyle(say.parentNode).getPropertyValue('--bub-line').trim();
    h.style.setProperty('--hb-bg',cs.backgroundColor);
    h.style.setProperty('--hb-line',T.kind==='status'?cs.borderTopColor:(neutral||cs.borderTopColor));
    root.style.setProperty('--fb-bg',cs.backgroundColor);
    if(neutral)root.style.setProperty('--fb-line',neutral);
    if(want){   // sit exactly where the page's message is (Fin's box == the slot, so offsets are constant)
      var sr=say.getBoundingClientRect();
      root.style.setProperty('--hb-left',(sr.left-r.left)+'px');
      root.style.setProperty('--hb-bottom',((r.top+s.h)-sr.bottom)+'px');
      root.style.setProperty('--hb-w',sr.width+'px');
    }
    var own=ownBubble(),talking=!!(own&&own.classList.contains('fin-show'));
    var text=plain(T.lines[T.cur]?T.lines[T.cur].html:'');
    if(text!==hbText||want!==hbWas){
      if(hbWas!==null&&want!==hbWas&&!reduced()){hbHoldUntil=Date.now()+GLIDE_MS+40;setTimeout(queue,GLIDE_MS+80);}   // arrive with him
      clearTimeout(hbTimer);hbOff=false;
      if(!want)hbTimer=setTimeout(function(){hbOff=true;queue();},HOLD_MS+(hbHoldUntil>Date.now()?GLIDE_MS:0));
    }
    hbText=text;hbWas=want;
    if(talking&&!want)hbOff=true;   // he said something else: don't bring the old message back at his corner
    var covered=document.body.classList.contains('fin-covered')||document.hidden;
    var show=!talking&&!hbOff&&Date.now()>=hbHoldUntil;
    h.classList.toggle('show',show);
    // the conversation only moves while you can actually see him on the card
    var running=show&&want&&!covered&&T.phase!=='rest'&&!h.classList.contains('typing');
    if(running){if(!T.timer)T.timer=setTimeout(step,dwell(T.cur));}
    else if(T.timer){clearTimeout(T.timer);T.timer=0;}
  }

  function update(){
    raf=0;
    if(!root)return;
    if(root.classList.contains('fin-minimized')){
      // a minimized Fin is not sitting on the card, so the hero must not draw hands for him and the page copy is back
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
    document.addEventListener('visibilitychange',queue);
    var snap=document.getElementById('month-snapshot'),dash=document.getElementById('dashboard');
    if(snap)new MutationObserver(function(){docked=null;queue();}).observe(snap,{childList:true});
    if(dash)new MutationObserver(function(){docked=null;queue();}).observe(dash,{attributes:true,attributeFilter:['class']});
    root.addEventListener('transitionend',queue);
    var bub=root.querySelector('.fin-bubble');
    if(bub)new MutationObserver(function(){queue();}).observe(bub,{attributes:true,attributeFilter:['class']});
    // minimizing / restoring / hiding Fin changes which bubble should be showing
    rootObs=new MutationObserver(queue);rootObs.observe(root,{attributes:true,attributeFilter:['class']});
    // the splash screen covering the app changes body.fin-covered: wake up when it lifts
    new MutationObserver(queue).observe(document.body,{attributes:true,attributeFilter:['class']});
    queue();return true;
  }
  var tries=0,t=setInterval(function(){if(boot()||++tries>40)clearInterval(t);},500);
})();
