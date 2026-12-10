/* FINUITY update pack v1.0
   - Adds a standalone Savings / Investments / Loans interest calculator.
   - Applies visual treatments to existing login, PIN and loading screens.
   - Preserves Firebase authentication and the existing hashed PIN/recovery logic.
   - No OTP functionality is created.
*/
(function(){
  'use strict';
  const $=(id)=>document.getElementById(id);
  const peso=(n)=>new Intl.NumberFormat('en-PH',{style:'currency',currency:'PHP',maximumFractionDigits:2}).format(Number.isFinite(n)?n:0);
  const num=(id)=>{const el=$(id);return el?Number(el.value):0;};
  const safe=(n)=>Number.isFinite(n)&&n>=0?n:0;
  const state={mode:'savings'};

  function finArt(){
    return `<div class="fin-login-art" aria-hidden="true">
      <svg viewBox="0 0 360 360" role="img" aria-label="Fin among bamboo">
        <defs><linearGradient id="finBody" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ffe27a"/><stop offset="1" stop-color="#f5ad2d"/></linearGradient><linearGradient id="finCap" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#2877df"/><stop offset="1" stop-color="#153d8c"/></linearGradient></defs>
        <g opacity=".9" stroke="#a6d18b" stroke-width="7" stroke-linecap="round" fill="none"><path d="M34 330V35M55 330V82M310 330V24M286 330V105"/><path d="M34 90l-24-20m24 58l25-20M310 72l24-22m-24 83l-26-20M55 150l-22-17M286 166l22-17"/></g>
        <g fill="#75b978"><ellipse cx="19" cy="65" rx="23" ry="8" transform="rotate(28 19 65)"/><ellipse cx="54" cy="110" rx="22" ry="8" transform="rotate(-25 54 110)"/><ellipse cx="335" cy="44" rx="24" ry="8" transform="rotate(-25 335 44)"/><ellipse cx="278" cy="142" rx="24" ry="8" transform="rotate(25 278 142)"/></g>
        <ellipse cx="180" cy="310" rx="93" ry="17" fill="#061d18" opacity=".45"/>
        <path d="M111 211c0-57 30-91 69-91s69 34 69 91v44c0 30-28 48-69 48s-69-18-69-48z" fill="url(#finBody)" stroke="#9b6b19" stroke-width="5"/>
        <path d="M124 151l17-42 37 15 37-15 21 42-37-9-20 14-20-14z" fill="url(#finCap)" stroke="#102e64" stroke-width="5"/><path d="M110 158h143l-10 17H120z" fill="#174a9b" stroke="#102e64" stroke-width="4"/>
        <circle cx="155" cy="207" r="6" fill="#263329"/><circle cx="205" cy="207" r="6" fill="#263329"/><path d="M158 232q22 22 44 0" fill="none" stroke="#744b20" stroke-width="5" stroke-linecap="round"/>
        <path d="M102 242q-21 3-22 22m178-22q21 3 22 22" fill="none" stroke="#9b6b19" stroke-width="9" stroke-linecap="round"/>
        <path d="M145 284l-9 18m79-18l9 18" stroke="#9b6b19" stroke-width="9" stroke-linecap="round"/>
        <path d="M270 212q24-20 33-3q-4 21-29 19" fill="#79b978"/><path d="M270 212q-8-23 12-30q19 11 5 29" fill="#a2d486"/>
      </svg><div class="fin-login-art-copy">A little guidance can grow into better money habits.</div>
    </div>`;
  }

  // the same mascot as the login art, with its gradient ids renamed so the page never has duplicate ids
  function lockArt(){const m=finArt().match(/<svg[\s\S]*<\/svg>/);return m?m[0].replace(/finBody/g,'lkBody').replace(/finCap/g,'lkCap').replace(/ role="img" aria-label="[^"]*"/,' aria-hidden="true"'):'';}
  function enhanceAuth(){
    const login=$('auth-login');
    if(login&&!login.classList.contains('fin-login-layout')){
      const form=document.createElement('div');form.className='fin-login-form';
      const views=[...login.children].filter(n=>n.id&&n.id.startsWith('auth-view-'));
      if(views.length){views.forEach(n=>form.appendChild(n));login.insertAdjacentHTML('afterbegin',finArt());login.appendChild(form);login.classList.add('fin-login-layout');}
    }
    const la=$('lk-art');if(la&&!la.firstChild)la.innerHTML=lockArt();   // Fin on the lock screen
  }

  function calculatorMarkup(){return `<div id="fin-interest-modal" aria-hidden="true"><section class="fin-calc-dialog" role="dialog" aria-modal="true" aria-labelledby="fin-calc-title">
    <header class="fin-calc-head"><div><h2 id="fin-calc-title">Interest Calculator</h2><p>Explore possible outcomes before making a financial decision.</p></div><button class="fin-calc-close" type="button" aria-label="Close calculator" id="fin-calc-close">×</button></header>
    <div class="fin-calc-tabs" role="group" aria-label="Calculator type"><button type="button" data-fin-mode="savings" aria-pressed="true">Savings</button><button type="button" data-fin-mode="investment" aria-pressed="false">Investments</button><button type="button" data-fin-mode="loan" aria-pressed="false">Loans</button></div>
    <div id="fin-calc-fields" class="fin-calc-fields"></div><div id="fin-calc-results" class="fin-calc-results" aria-live="polite"></div>
    <p class="fin-calc-note">Estimates only. Actual bank, investment, or loan outcomes may differ due to fees, taxes, rate changes, timing, and provider rules. This calculator does not change your FINUITY balances.</p>
  </section></div>`;}

  const field=(id,label,value,step='0.01',min='0')=>`<div class="fin-calc-field"><label for="${id}">${label}</label><input id="${id}" type="number" min="${min}" step="${step}" value="${value}" inputmode="decimal"></div>`;
  const select=(id,label,opts)=>`<div class="fin-calc-field"><label for="${id}">${label}</label><select id="${id}">${opts.map(o=>`<option value="${o[0]}">${o[1]}</option>`).join('')}</select></div>`;
  function renderFields(){
    const f=$('fin-calc-fields');if(!f)return;
    if(state.mode==='savings')f.innerHTML=field('fin-principal','Starting amount (₱)',10000)+field('fin-rate','Annual interest rate (%)',3.5)+field('fin-years','Duration (years)',1,'0.1')+select('fin-compound','Interest type',[['compound','Compound interest'],['simple','Simple interest']])+select('fin-frequency','Compounding frequency',[['12','Monthly'],['4','Quarterly'],['2','Semi-annually'],['1','Annually'],['365','Daily']]);
    if(state.mode==='investment')f.innerHTML=field('fin-principal','Initial investment (₱)',10000)+field('fin-rate','Expected annual return (%)',6)+field('fin-years','Duration (years)',5,'0.1')+field('fin-contribution','Recurring contribution (₱)',500)+select('fin-frequency','Contribution frequency',[['12','Monthly'],['4','Quarterly'],['1','Annually']])+select('fin-compound','Contribution timing',[['end','End of period'],['begin','Beginning of period']]);
    if(state.mode==='loan')f.innerHTML=field('fin-principal','Loan principal (₱)',50000)+field('fin-rate','Annual interest rate (%)',8)+field('fin-years','Duration (years)',2,'0.1')+select('fin-method','Repayment method',[['reducing','Reducing balance (amortized)'],['flat','Flat/simple interest']])+select('fin-frequency','Repayment frequency',[['12','Monthly'],['4','Quarterly'],['2','Semi-annually'],['1','Annually']]);
    f.querySelectorAll('input,select').forEach(el=>el.addEventListener('input',calculate));f.querySelectorAll('select').forEach(el=>el.addEventListener('change',calculate));calculate();
  }
  function calculate(){
    const out=$('fin-calc-results');if(!out)return;
    const P=safe(num('fin-principal')),rate=safe(num('fin-rate'))/100,years=safe(num('fin-years'));
    const contribution=state.mode==='investment'?safe(num('fin-contribution')):0;
    // An investment may start from ₱0 as long as something is contributed regularly.
    const hasStart=P>0||contribution>0;
    if(!hasStart||!years||rate>10){
      out.innerHTML='<span>'+(state.mode==='investment'?'Enter a starting amount or a recurring contribution, plus a duration.':'Enter an amount and a duration.')+' The rate can be 0–1000%.</span>';return;
    }
    const frequency=Number(($('fin-frequency')||{}).value)||12;
    let total=0,interest=0,primary='',headline=0,a={};
    if(state.mode==='savings'){
      if(($('fin-compound')||{}).value==='simple'){interest=P*rate*years;total=P+interest;}
      else{total=P*Math.pow(1+rate/frequency,frequency*years);interest=total-P;}
      headline=total;primary='Estimated future value';
      a={'Starting amount':peso(P),'Interest earned':peso(interest),'Growth':(P?((interest/P)*100):0).toFixed(2)+'% of principal'};
    }else if(state.mode==='investment'){
      const n=frequency,periods=Math.max(1,Math.round(years*n)),r=rate/n;
      const factor=r===0?periods:(Math.pow(1+r,periods)-1)/r;
      const initial=P*Math.pow(1+r,periods);
      const contributions=contribution*factor*(($('fin-compound')||{}).value==='begin'?(1+r):1);
      total=initial+contributions;const contributed=P+contribution*periods;interest=total-contributed;
      headline=total;primary='Estimated investment value';
      a={'Initial investment':peso(P),'Total contributions':peso(contribution*periods),'Estimated gain':peso(interest),'Estimated return':(contributed?interest/contributed*100:0).toFixed(2)+'%'};
    }else{
      const n=frequency,N=Math.max(1,Math.round(years*n)),i=rate/n; // nominal annual rate / periods per year (standard lender quote)
      if(($('fin-method')||{}).value==='flat'){
        interest=P*rate*years;total=P+interest;headline=total;primary='Total repayment';
        a={'Principal':peso(P),'Total interest':peso(interest),'Periodic payment':peso(total/N),'Number of payments':String(N)};
      }else{
        const payment=i===0?P/N:P*i/(1-Math.pow(1+i,-N));
        total=payment*N;interest=total-P;headline=payment;primary='Periodic payment';
        a={'Total repayment':peso(total),'Total interest':peso(interest),'Number of payments':String(N)};
      }
    }
    if(!Number.isFinite(total)||!Number.isFinite(interest)||!Number.isFinite(headline)){out.innerHTML='<span>These inputs are too large to calculate. Try a smaller amount or duration.</span>';return;}
    out.innerHTML=`<span>${primary}</span><strong>${peso(headline)}</strong><div class="fin-calc-result-grid">${Object.entries(a).map(([k,v])=>`<div><span>${k}</span><b>${v}</b></div>`).join('')}</div>`;
  }
  let lastFocus=null,prevOverflow='';
  function openCalculator(){const m=$('fin-interest-modal');if(!m||m.classList.contains('open'))return;lastFocus=document.activeElement;prevOverflow=document.body.style.overflow;m.classList.add('open');m.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';renderFields();$('fin-calc-close').focus();}
  function closeCalculator(){const m=$('fin-interest-modal');if(!m||!m.classList.contains('open'))return;m.classList.remove('open');m.setAttribute('aria-hidden','true');document.body.style.overflow=prevOverflow;if(lastFocus&&lastFocus.focus&&document.contains(lastFocus))lastFocus.focus();lastFocus=null;}
  function mountLaunch(){
    const learn=$('learn');if(!learn||$('fin-interest-launch'))return;
    const b=document.createElement('button');b.id='fin-interest-launch';b.className='fin-calc-launch';b.type='button';
    b.innerHTML='<span><b>Interest Calculator</b><small>Estimate savings growth, investment returns, or loan repayments.</small></span><span class="fin-calc-icon" aria-hidden="true">％</span>';
    learn.insertBefore(b,$('learn-root')||null);b.addEventListener('click',openCalculator);
  }
  function mountCalculator(){
    if(!$('fin-interest-modal'))document.body.insertAdjacentHTML('beforeend',calculatorMarkup());
    mountLaunch();
    document.querySelectorAll('[data-fin-mode]').forEach(b=>b.addEventListener('click',()=>{state.mode=b.dataset.finMode;document.querySelectorAll('[data-fin-mode]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));renderFields();}));
    const close=$('fin-calc-close');if(close)close.addEventListener('click',closeCalculator);
    const modal=$('fin-interest-modal');if(modal)modal.addEventListener('click',e=>{if(e.target===modal)closeCalculator();});
    document.addEventListener('keydown',e=>{
      const m=$('fin-interest-modal');if(!m||!m.classList.contains('open'))return;
      if(e.key==='Escape'){closeCalculator();return;}
      if(e.key==='Tab'){
        const f=[...m.querySelectorAll('button,input,select')].filter(x=>!x.disabled&&x.offsetParent!==null);if(!f.length)return;
        const first=f[0],last=f[f.length-1];
        if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
        else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
      }
    });
  }
  function actionFeedback(){
    document.addEventListener('click',e=>{const b=e.target.closest('.btn,.set-logout,.wal-btn,[data-fin-action],.payment-option,[data-payment-method]');if(!b||b.disabled)return;b.classList.add('fin-action-tap');setTimeout(()=>b.classList.remove('fin-action-tap'),180);});
  }

  /* Completion scenes: visual feedback around existing actions, without changing
     authentication, file contents, payment authorization, or download behavior. */
  let sceneTimer=0,signoutQueued=false;
  const esc=(t)=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function showActionScene(kind,title,detail){
    let el=$('fin-action-scene');
    if(!el){el=document.createElement('div');el.id='fin-action-scene';el.className='fin-action-scene';el.setAttribute('aria-live','polite');el.setAttribute('role','status');document.body.appendChild(el);}
    const logout=kind==='logout';
    el.innerHTML=`<div class="fin-scene-card"><div class="fin-scene-orbit"><span class="fin-scene-icon">${logout?'↗':'↓'}</span><i></i><i></i><i></i></div><b>${esc(title)}</b><span>${esc(detail)}</span><div class="fin-scene-progress"><i></i></div></div>`;
    el.classList.toggle('logout',logout);el.classList.add('show');
    clearTimeout(sceneTimer);sceneTimer=setTimeout(()=>el.classList.remove('show'),logout?850:1250);
  }
  function enhanceExistingActions(){
    if(typeof window.dlFile==='function'&&!window.dlFile.__finWrapped){
      const original=window.dlFile;
      const wrapped=function(content,filename,mime){
        showActionScene('download','Your file is ready','Starting '+String(filename||'download'));
        return original.apply(this,arguments);
      };
      wrapped.__finWrapped=true;window.dlFile=wrapped;
    }
    if(typeof window.doSignOut==='function'&&!window.doSignOut.__finWrapped){
      const original=window.doSignOut;
      const wrapped=function(){
        if(signoutQueued)return;
        const args=arguments;
        signoutQueued=true;showActionScene('logout','Signing out safely','Your cloud data stays saved to your account');
        window.setTimeout(function(){try{original.apply(window,args)}finally{signoutQueued=false}},620);
      };
      wrapped.__finWrapped=true;window.doSignOut=wrapped;
    }
  }
  function enhancePaymentSheet(){
    const sheet=document.querySelector('.vp-sheet');if(!sheet||sheet.querySelector('.fin-payment-methods'))return;
    const fine=sheet.querySelector('.vp-fine');if(!fine)return;
    const row=document.createElement('div');row.className='fin-payment-methods';
    row.innerHTML='<span class="fin-payment-label">AVAILABLE CHECKOUT METHODS</span><div><span class="fin-payment-chip gcash"><b>G</b> GCash</span><span class="fin-payment-chip qrph"><b>▦</b> QR Ph</span></div><small>Secure checkout is handled by the configured payment provider. Available methods depend on the live checkout session.</small>';
    fine.parentNode.insertBefore(row,fine);
  }

  function init(){enhanceAuth();mountCalculator();actionFeedback();enhanceExistingActions();enhancePaymentSheet();}
  window.FinInterestCalculator={open:openCalculator,close:closeCalculator,calculate:calculate};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
  // Auth overlay content is sometimes rebuilt after Firebase resolves; safely reapply presentation.
  let raf=0;
  const observer=new MutationObserver(()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;enhanceAuth();mountLaunch();enhanceExistingActions();enhancePaymentSheet();});});
  if(document.documentElement)observer.observe(document.documentElement,{childList:true,subtree:true});
})();
