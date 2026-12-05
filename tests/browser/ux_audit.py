import asyncio, boot, json, sys, collections
from pathlib import Path
root=sys.argv[1] if len(sys.argv)>1 else str(Path(__file__).resolve().parents[2]); width=int(sys.argv[2]) if len(sys.argv)>2 else 412; port=int(sys.argv[3]) if len(sys.argv)>3 else 8799
JS=r"""(pageId)=>{
const sec=document.getElementById(pageId)||document.body; const out={overflow:[],clipped:[],tiny:[],small:[],noName:[],contrast:[]};
const vis=e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>0&&r.height>0&&s.visibility!=='hidden'&&s.display!=='none'&&parseFloat(s.opacity)>0.05&&!e.closest('[aria-hidden="true"]')&&!e.closest('#fin-pet-root')};
const sel=e=>{let s=e.tagName.toLowerCase();if(e.id)s+='#'+e.id;const c=(typeof e.className==='string'?e.className:'').trim().split(/\s+/).slice(0,2).join('.');if(c)s+='.'+c;return s};
const W=innerWidth;
sec.querySelectorAll('*').forEach(e=>{if(!vis(e))return;if(/^(svg|path|circle|g|text|rect)$/i.test(e.tagName))return;const r=e.getBoundingClientRect();if(r.right>W+1&&getComputedStyle(e).position!=='fixed'&&!e.closest('.lrn-chips,.filter-bar,.sr-only,[class*=scroll]'))out.overflow.push(sel(e)+' right='+Math.round(r.right))});
sec.querySelectorAll('*').forEach(e=>{if(!vis(e))return;const hasText=[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim().length>1);if(!hasText)return;const s=getComputedStyle(e);
  if((s.overflow==='hidden'||s.overflowX==='hidden')&&e.scrollWidth>e.clientWidth+2&&s.textOverflow!=='ellipsis'&&s.webkitLineClamp==='none'&&!e.closest('.sr-only'))out.clipped.push(sel(e)+' "'+e.textContent.trim().slice(0,24)+'"')});
sec.querySelectorAll('button,a[href],[role=button],input:not([type=hidden]),select,textarea,summary').forEach(e=>{if(!vis(e))return;const r=e.getBoundingClientRect();const hit=Math.min(r.width,r.height);
  const hasHit=getComputedStyle(e,'::after').position==='absolute'&&getComputedStyle(e,'::after').content!=='none';
  if(hit<24&&!hasHit)out.tiny.push(sel(e)+' '+Math.round(r.width)+'x'+Math.round(r.height)); else if(hit<36&&!hasHit)out.small.push(sel(e)+' '+Math.round(r.width)+'x'+Math.round(r.height));
  const name=(e.getAttribute('aria-label')||e.getAttribute('title')||e.textContent||'').trim()||(e.labels&&e.labels.length?'x':'')||e.getAttribute('placeholder')||e.getAttribute('aria-labelledby');if(!name&&!e.querySelector('img[alt]'))out.noName.push(sel(e))});
const lum=c=>{const a=c.map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*a[0]+.7152*a[1]+.0722*a[2]};
const parse=s=>{const m=s.match(/[\d.]+/g);return m?m.map(Number):null};
const bgOf=e=>{let layers=[];for(let x=e;x&&x.nodeType===1;x=x.parentElement){const s=getComputedStyle(x);if(s.backgroundImage&&s.backgroundImage!=='none'&&!/^url/.test(s.backgroundImage))return null;const c=parse(s.backgroundColor);if(c&&(c.length<4||c[3]>0)){layers.push(c);if(c.length<4||c[3]>=.99)break}}
  const base=(parse(getComputedStyle(document.body).backgroundColor)||[255,255,255]).slice(0,3);if(!layers.length)return base;let col=layers[layers.length-1].slice(0,3);const L=layers[layers.length-1];if(L.length===4&&L[3]<.99)col=col.map((v,i)=>v*L[3]+base[i]*(1-L[3]));
  for(let i=layers.length-2;i>=0;i--){const a=layers[i].length===4?layers[i][3]:1;col=col.map((v,j)=>layers[i][j]*a+v*(1-a))}return col};
const seen=new Set();
sec.querySelectorAll('*').forEach(e=>{if(!vis(e)||/^(svg|path|circle|g|rect|text|tspan|script|style)$/i.test(e.tagName))return;const own=[...e.childNodes].filter(n=>n.nodeType===3&&n.textContent.trim().length>0);if(!own.length)return;const s=getComputedStyle(e);const fs=parseFloat(s.fontSize);
  if(fs<11)out.tiny.push('TEXT '+fs+'px '+sel(e)+' "'+e.textContent.trim().slice(0,18)+'"');
  const fg=parse(s.color),bg=bgOf(e);if(!fg||!bg)return;let f=fg.slice(0,3);if(fg.length===4&&fg[3]<1)f=f.map((v,i)=>v*fg[3]+bg[i]*(1-fg[3]));
  const L1=lum(f),L2=lum(bg),ratio=(Math.max(L1,L2)+.05)/(Math.min(L1,L2)+.05),bold=parseInt(s.fontWeight)>=700,large=fs>=24||(fs>=18.66&&bold),need=large?3:4.5;
  if(ratio<need){const k=sel(e)+'|'+ratio.toFixed(1);if(!seen.has(k)){seen.add(k);out.contrast.push(ratio.toFixed(2)+' '+sel(e)+' "'+e.textContent.trim().slice(0,20)+'" '+fs+'px')}}});
return out}"""
async def cb(pg,errs):
    pg.set_default_timeout(8000)
    await pg.click("text=Let's go"); await pg.wait_for_timeout(1500)
    await pg.evaluate("[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='Got it'&&b.getBoundingClientRect().width>0)?.click()"); await pg.wait_for_timeout(300)
    await pg.evaluate("document.querySelectorAll('#fin-pet-root').forEach(e=>e.style.display='none');FinVip.isVip=()=>true;FinAcademy&&FinAcademy.refresh()")
    res=collections.defaultdict(lambda:collections.defaultdict(set))
    for th in ['light','dark']:
        cur=await pg.evaluate("document.body.classList.contains('light')?'light':'dark'")
        if cur!=th: await pg.evaluate("toggleTheme()"); await pg.wait_for_timeout(400)
        for page in ['dashboard','income','expenses','loans','balances','goals','learn','settings','export']:
            await pg.evaluate("show('%s')"%page); await pg.wait_for_timeout(500)
            if page=='dashboard': await pg.evaluate("document.querySelector('#hero-toggle')&&document.querySelector('#hero-toggle').click()"); await pg.wait_for_timeout(250)
            r=await pg.evaluate(JS,page)
            for k,v in r.items():
                for it in v: res[k][it].add(page+'/'+th[0])
        # academy + allowance dialog
        await pg.evaluate("(()=>{FinAcademy.open();return 1})()"); await pg.wait_for_timeout(500)
        r=await pg.evaluate(JS,'vip-academy-root') ; 
        for k,v in r.items():
            for it in v: res[k][it].add('academy/'+th[0])
        await pg.evaluate("show('dashboard')"); await pg.wait_for_timeout(300)
        await pg.evaluate("(()=>{FinAllowance.open();return 1})()"); await pg.wait_for_timeout(400)
        r=await pg.evaluate(JS.replace("const sec=document.getElementById(pageId)||document.body","const sec=document.querySelector('.al-modal')||document.body"),'x')
        for k,v in r.items():
            for it in v: res[k][it].add('allowance-form/'+th[0])
        await pg.evaluate("document.querySelector('.al-modal button[aria-label],.al-modal-h button')&&document.querySelector('.al-modal-h button').click()"); await pg.wait_for_timeout(200)
    print('WIDTH',width,'JS errors:',errs[:3])
    for k in ['overflow','clipped','tiny','small','noName','contrast']:
        print('  ',k,len(res[k]))
        for it,p in sorted(res[k].items())[:8]: print('      ',it,'<-',sorted(p)[:3])
asyncio.run(boot.run(cb,root,width=width,height=900,port=port))
