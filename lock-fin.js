(function(){
  const box=document.getElementById('auth-pin'),sheet=document.getElementById('lk-sheet');
  const peek=document.createElement('div');peek.className='lk-peek';peek.setAttribute('aria-hidden','true');
  box.appendChild(peek);
  function place(){
    const h=sheet.offsetHeight,H=box.clientHeight,top=innerWidth>=700?(H-h)/2:H-h;
    // Fin only uses the free space between the logo/wordmark and the sheet: shrink him to fit, hide him if there is too little
    const bt=box.getBoundingClientRect().top;let floor=0;
    box.querySelectorAll('.lk-logo,.lk-brand').forEach(e=>{floor=Math.max(floor,e.getBoundingClientRect().bottom-bt);});
    const size=Math.min(144,Math.floor(top-18-floor-6));
    peek.style.bottom=(H-top-18)+'px';
    if(size<64){peek.style.visibility='hidden';return;}
    peek.style.visibility='';peek.style.width=peek.style.height=size+'px';peek.style.marginLeft=(-size/2)+'px';
  }
  new MutationObserver(()=>{if(box.classList.contains('lk-open'))place();}).observe(box,{attributes:true,attributeFilter:['class']});
  addEventListener('resize',place);
  let fins=[];
  let tries=0;
  function mount(){
    const art=document.getElementById('lk-art');
    if(!window.finSpriteMarkup||!art)return tries++<100?setTimeout(mount,200):null;   // give up after ~20 s instead of polling forever
    fins=[art,peek].map(host=>{
      host.innerHTML=window.finSpriteMarkup();const c=host.firstChild;c.removeAttribute('id');c.setAttribute('class','finc lkfin');c.dataset.anim='idle';c.setAttribute('viewBox','0 0 32 32');
      const spin=c.querySelector('.finc-spin');c.querySelectorAll('.finc-hand').forEach(h=>{
        const x=h.classList.contains('finc-hand-l')?8:16;spin.appendChild(h);
        const L=h.classList.contains('finc-hand-l'),t=L?x+7:x-1;
        h.innerHTML=`<path fill="#4a0d10" d="M${x+2} 16h4v1h1v1h1v7h-8v-7h1v-1h1z"/><path fill="#e5484d" d="M${x+2} 17h4v1h1v1h0v5h-6v-5h0v-1h1z"/><path fill="#4a0d10" d="M${t} 20h2v4h-2z"/><path fill="#e5484d" d="M${t+(L?0:1)} 21h1v2h-1z"/><path fill="#fffdf5" d="M${x} 24h8v3h-8z"/><path fill="#ff8a8f" d="M${x+2} 18h1v2h-1z"/>`;
      });   // hands in front of the face
      return c;
    });
  }
  const mood=m=>fins.forEach(f=>f.dataset.anim=m);
  const dots=window.updatePinDots;
  window.updatePinDots=function(){dots();const typing=pinBuffer.length>0;fins.forEach(f=>f.classList.toggle('cover',typing));if(typing)mood('idle');};
  new MutationObserver(()=>{if(/Incorrect|Too many/.test(document.getElementById('pin-error').textContent)){mood('sad');setTimeout(()=>mood('idle'),1500);}})
    .observe(document.getElementById('pin-error'),{childList:true});
  setInterval(()=>{if(box.style.display==='none')return;if(fins[0]&&fins[0].dataset.anim==='idle'){mood('blink');setTimeout(()=>mood('idle'),170);}},3200);
  mount();
})();
