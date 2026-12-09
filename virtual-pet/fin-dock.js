/* Fin dock: rests in the dashboard's main card at the top of the page,
   flies to his usual corner once you scroll past it, and flies back.

   MOVEMENT. A JS tween, not a CSS transition: the card is moving while you scroll, and a CSS transition restarts
   every time its target changes (so he "chased" the card, lurched on the first frame, overshot and snapped).
   Here the target is re-read every frame, the curve is a plain ease-in-out (no overshoot), the duration scales with the
   distance, and the card's hands + his bubble only appear once he has ARRIVED.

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
  var TOP_GAP=64, HOLD_MS=7000, TYPE_MS=520, INTRO_MAX=4, ONCE_MIN=25;
  var FLY_MIN=380, FLY_MAX=680;               // flight time (ms), scaled by distance
  var root=null, docked=null, arrived=false, anim=null, raf=0, rootObs=null, dragged=false;
  var settleT=0, relayout=false, cornerC=null, cornerDirty=true, szC=null, lastDock=104, fitSig='';
  var hb=null, hbTimer=0, hbOff=false, hbText='', hbWas=null, bub=null;
  var colorNode=null, colorKey='';
  var T={node:null,lines:[],cur:0,kind:'',phase:'rest',timer:0,typeT:0,tap:0,started:false,painted:null};

  function setCls(n,on){if(root.classList.contains(n)!==on)root.classList[on?'add':'remove'](n);}   // change-only: add()/remove() always fire a mutation record
  function flag(el,n,on){if(el&&el.classList.contains(n)!==on){el.classList[on?'add':'remove'](n);return true;}return false;}   // returns whether it changed something
  function setVar(el,n,v){var c=el.__v||(el.__v={});if(c[n]!==v){c[n]=v;el.style.setProperty(n,v);}}   // only touch style when the value really changed
  function reduced(){return window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;}
  function ease(p){return p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;}   // ease-in-out cubic: gentle start, gentle landing, no overshoot

  /* He is drawn bigger on the card (--fin-dock) than at his corner. Measure the corner size synchronously
     (class + inline override off, measure, put back: no paint happens in between). */
  function measureCorner(){
    var had=root.classList.contains('fin-docked'),inl=root.style.getPropertyValue('--fin-avatar-size');
    if(inl)root.style.removeProperty('--fin-avatar-size');
    if(had)root.classList.remove('fin-docked');
    szC={w:root.offsetWidth,h:root.offsetHeight};
    if(had)root.classList.add('fin-docked');
    if(inl)root.style.setProperty('--fin-avatar-size',inl);
    cornerDirty=true;
  }

  /* ---------- where he rests when he is not on the card ---------- */
  function corner(){
    if(cornerC&&!cornerDirty)return cornerC;   // reading localStorage on every scroll frame was needless work
    var pos=null;
    try{pos=JSON.parse(localStorage.getItem('finPetPos')||'null');}catch(e){}
    if(!pos){try{
      for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);
        if(/pos/i.test(k)&&/fin/i.test(k)){var v=JSON.parse(localStorage.getItem(k));if(v&&typeof v.x==='number'){pos=v;break;}}}
    }catch(e){}}
    // His resting corner (before you ever drag him) sits ABOVE the bottom nav on phones, as pet.css intends.
    var nav=document.getElementById('bottom-nav'),navUp=!!(nav&&getComputedStyle(nav).display!=='none');   // (a fixed element has offsetParent===null, so ask CSS)
    var base=navUp?nav.getBoundingClientRect().top-10:window.innerHeight-22;
    var cw=szC?szC.w:root.offsetWidth,ch=szC?szC.h:root.offsetHeight;
    var x=pos?pos.x:window.innerWidth-(window.innerWidth<=900?12:18)-cw, y=pos?pos.y:base-ch;
    cornerC={x:Math.max(4,Math.min(x,window.innerWidth-cw-4)),y:Math.max(4,Math.min(y,window.innerHeight-ch-4))};
    cornerDirty=false;return cornerC;
  }

  /* ---------- his conversation ---------- */
  function hero(){return T.node&&T.node.isConnected?T.node:document.querySelector('#month-snapshot .snap-say');}
  function ownBubble(){if(!bub||!bub.isConnected)bub=root?root.querySelector('.fin-bubble'):null;return bub;}
  function plain(h){var d=document.createElement('div');d.innerHTML=h;return d.textContent||'';}
  function readLines(say){
    var out=[],t=say.querySelector('template.snap-lines');
    if(t&&t.content)[].forEach.call(t.content.children,function(n){var h=n.innerHTML;out.push({k:n.getAttribute('data-k')||'',html:h,text:plain(h)});});
    if(!out.length){var sp=say.querySelector('span'),h2=sp?sp.innerHTML:'';out.push({k:'status',html:h2,text:plain(h2)});}
    return out;
  }
  function idxOf(k){for(var i=0;i<T.lines.length;i++)if(T.lines[i].k===k)return i;return -1;}
  function restIdx(){var i=idxOf('status');return i<0?T.lines.length-1:i;}
  function dwell(i){return Math.min(7500,Math.max(3200,1800+T.lines[i].text.length*55));}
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
    T.node=say;T.lines=readLines(say);T.painted=null;colorNode=null;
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
    var c=flag(document.getElementById('month-snapshot'),'fin-says',false);
    c=flag(document.getElementById('dashboard'),'fin-says-live',false)||c;
    c=flag(document.getElementById('dash-greeting'),'sr-only',false)||c;
    if(c)relayout=true;   // the heading re-appeared and moved the page: read the card's position again
    if(hb)hb.classList.remove('show');
    clearTimeout(T.timer);T.timer=0;
  }

  // want = he is (heading) on the card; moving = in flight; r = the slot's rect; sr = the page message's rect
  function syncHero(want,moving,r,sr,say){
    var snap=document.getElementById('month-snapshot'),dash=document.getElementById('dashboard');
    var h=ensureHB();
    if(say!==T.node)loadLines(say);
    var lc=flag(snap,'fin-says',true);
    lc=flag(dash,'fin-says-live',true)||lc;   // the page's "Good morning" heading steps aside (screen-reader-only): Fin says it now
    lc=flag(document.getElementById('dash-greeting'),'sr-only',true)||lc;
    if(lc)relayout=true;   // collapsing the heading moves the card up: we read its position BEFORE this, so read it again
    // colours: the budget's mood colour only for the status line; neutral for everything else he says.
    // Only recomputed when the line/theme changes, not on every scroll frame.
    var key=T.kind+'|'+document.body.className;
    if(colorNode!==say||colorKey!==key){
      colorNode=say;colorKey=key;
      var cs=getComputedStyle(say),neutral=getComputedStyle(say.parentNode).getPropertyValue('--bub-line').trim();
      setVar(h,'--hb-bg',cs.backgroundColor);
      setVar(h,'--hb-line',T.kind==='status'?cs.borderTopColor:(neutral||cs.borderTopColor));
      setVar(root,'--fb-bg',cs.backgroundColor);
      if(neutral)setVar(root,'--fb-line',neutral);
    }
    if(want&&sr){   // sit exactly where the page's message is (Fin's box == the slot, so offsets are constant)
      setVar(root,'--hb-left',(Math.round((sr.left-r.left)*10)/10)+'px');
      setVar(root,'--hb-bottom',(Math.round(((r.top+r.height)-sr.bottom)*10)/10)+'px');
      setVar(root,'--hb-w',(Math.round(sr.width*10)/10)+'px');
    }
    var own=ownBubble(),talking=!!(own&&own.classList.contains('fin-show'));
    var text=T.lines[T.cur]?T.lines[T.cur].text:'';
    if(text!==hbText||want!==hbWas){
      clearTimeout(hbTimer);hbOff=false;
      if(!want)hbTimer=setTimeout(function(){hbOff=true;queue();},HOLD_MS+(anim?anim.dur:0));   // tuck away a while after he lands
    }
    hbText=text;hbWas=want;
    if(talking&&!want)hbOff=true;   // he said something else: don't bring the old message back at his corner
    var covered=document.body.classList.contains('fin-covered')||document.hidden;
    var show=!talking&&!hbOff&&!moving;   // the message waits until he has landed
    h.classList.toggle('show',show);
    // the conversation only moves while you can actually see him on the card
    var running=show&&want&&!covered&&T.phase!=='rest'&&!h.classList.contains('typing');
    if(running){if(!T.timer)T.timer=setTimeout(step,dwell(T.cur));}
    else if(T.timer){clearTimeout(T.timer);T.timer=0;}
  }

  /* ---------- one frame ---------- */
  function update(){
    raf=0;
    if(!root)return;
    if(root.classList.contains('fin-minimized')){
      // a minimized Fin is not sitting on the card, so the hero must not draw hands for him and the page copy is back
      var _s=document.getElementById('fin-slot');flag(_s,'has-fin',false);
      stopHero();anim=null;arrived=false;docked=null;root.style.removeProperty('--fin-avatar-size');return;
    }
    if(root.classList.contains('fin-dragging')){anim=null;dragged=true;return;}
    if(dragged){dragged=false;cornerDirty=true;docked=null;}   // he was dragged: place him fresh from wherever he is now

    // ---- 1. read everything first (one layout per frame, no read-after-write) ----
    var slot=document.getElementById('fin-slot'),dash=document.getElementById('dashboard');
    var on=!!(slot&&dash&&dash.classList.contains('active')&&slot.offsetParent);
    var r=on?slot.getBoundingClientRect():null;
    if(r)lastDock=r.width;
    var say=on?hero():null;
    var sr=(say&&r)?say.getBoundingClientRect():null;
    var want=!!(r&&r.top>=TOP_GAP&&r.bottom<=window.innerHeight);
    var now=performance.now();

    // ---- 2. decide ----
    if(docked===null){docked=want;arrived=want;anim=null;if(!szC)measureCorner();}   // first placement: no flight
    else if(want!==docked){
      docked=want;arrived=false;
      var cur=root.getBoundingClientRect();
      measureCorner();   // his corner size may have changed (resize/rotation) while he sat on the card
      var to=want?{x:r.left,y:r.top}:corner(),dist=Math.hypot(to.x-cur.left,to.y-cur.top);
      var s0=cur.width,s1=want?lastDock:szC.w;
      if(reduced()||(dist<2&&Math.abs(s0-s1)<1)){anim=null;arrived=want;}
      else{
        anim={t0:now,fx:cur.left,fy:cur.top,fs:s0,ts:s1,dur:Math.max(FLY_MIN,Math.min(FLY_MAX,300+dist*.45))};
        root.style.setProperty('--fin-avatar-size',s0+'px');   // hold his current size while the 'docked' class changes under him
      }
    }
    var tgt=want?{x:r.left,y:r.top}:corner(),x=tgt.x,y=tgt.y;
    if(anim){   // re-aim at the card's CURRENT position every frame: it is moving with your scroll
      var p=Math.min(1,(now-anim.t0)/anim.dur),e=ease(p);
      x=anim.fx+(tgt.x-anim.fx)*e;y=anim.fy+(tgt.y-anim.fy)*e;
      root.style.setProperty('--fin-avatar-size',(Math.round((anim.fs+(anim.ts-anim.fs)*e)*10)/10)+'px');   // he grows/shrinks smoothly as he flies
      if(p>=1){anim=null;arrived=want;}
    }

    // ---- 3. write ----
    x=Math.round(x*10)/10;y=Math.round(y*10)/10;
    var lx=x+'px',ly=y+'px';
    if(root.style.left!==lx)root.style.left=lx;
    if(root.style.top!==ly)root.style.top=ly;
    if(root.style.right!=='auto'){root.style.right='auto';root.style.bottom='auto';}
    setCls('fin-docked',arrived&&want);
    if(!anim&&root.style.getPropertyValue('--fin-avatar-size'))root.style.removeProperty('--fin-avatar-size');   // landed: the CSS now gives the same size
    flag(slot,'has-fin',arrived&&want);   // the little hands on the card edge appear when he has landed, not while he is still flying in
    // Fin switched off, or the guided tour is speaking for him: the page's own message is shown instead
    if(!say||root.classList.contains('fin-hidden')||root.classList.contains('fin-touring'))stopHero();
    else syncHero(want,!!anim,r,sr,say);
    fitBubble(x,y);
    if(rootObs)rootObs.takeRecords();   // our own class edits above must not trigger another update
    if(anim||relayout){relayout=false;queue();}   // keep flying / re-read after a change that moved the page
  }
  // Keep whichever bubble is showing on screen.
  function fitBubble(x,y){
    if(!root)return;
    var own=ownBubble(),b=null;
    if(own&&own.classList.contains('fin-show'))b=own;else if(hb&&hb.classList.contains('show'))b=hb;
    if(!b){fitSig='';return;}
    var docked_=root.classList.contains('fin-docked');
    var sig=(b===own?'o':'h')+'|'+T.cur+'|'+docked_+'|'+Math.round(x)+','+Math.round(y)+'|'+b.offsetWidth+'x'+b.offsetHeight;
    if(sig===fitSig)return;   // nothing that affects the placement changed
    fitSig=sig;
    if(docked_){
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
    window.addEventListener('scroll',function(){queue();clearTimeout(settleT);settleT=setTimeout(queue,140);},{passive:true});   // + one settle pass once scrolling stops
    window.addEventListener('resize',function(){if(!anim&&!root.classList.contains('fin-docked'))measureCorner();else cornerDirty=true;queue();});
    window.addEventListener('storage',function(){cornerDirty=true;queue();});
    document.addEventListener('visibilitychange',queue);
    var snap=document.getElementById('month-snapshot'),dash=document.getElementById('dashboard');
    if(snap)new MutationObserver(queue).observe(snap,{childList:true});
    if(dash)new MutationObserver(queue).observe(dash,{attributes:true,attributeFilter:['class']});
    var b0=root.querySelector('.fin-bubble');
    if(b0)new MutationObserver(queue).observe(b0,{attributes:true,attributeFilter:['class']});
    // minimizing / restoring / hiding Fin changes which bubble should be showing
    rootObs=new MutationObserver(queue);rootObs.observe(root,{attributes:true,attributeFilter:['class']});
    // the splash screen covering the app changes body.fin-covered: wake up when it lifts
    new MutationObserver(queue).observe(document.body,{attributes:true,attributeFilter:['class']});
    queue();return true;
  }
  var tries=0,t=setInterval(function(){if(boot()||++tries>40)clearInterval(t);},500);
})();
