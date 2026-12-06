"""Edge cases for Fin's conversation: minimized, reduced motion, Tagalog, brand-new user."""
import sys, asyncio, time
from pathlib import Path
ROOT=str(Path(__file__).resolve().parents[2]); sys.path.insert(0,str(Path(__file__).resolve().parent))
import boot
ok=True
POLL="""()=>{const q=s=>document.querySelector(s),hb=q('.fin-hero-bub');
 const vis=e=>{if(!e)return false;const c=getComputedStyle(e),r=e.getBoundingClientRect();return c.visibility!=='hidden'&&c.display!=='none'&&parseFloat(c.opacity)>0.5&&r.width>0};
 return {shown:vis(hb),typing:!!hb&&hb.classList.contains('typing'),text:hb?hb.querySelector('.t').textContent.trim():''}}"""
CLOSE="(()=>{const c=document.querySelector('#fin-pet-root .fin-bubble.fin-show .fin-bubble-close');if(c)c.click()})()"
async def start(pg,lang=None):
    await pg.evaluate("localStorage.setItem('finPetSettings',JSON.stringify({frequency:'quiet'}));sessionStorage.removeItem('finTalkAt');"+(f"localStorage.setItem('finLang','{lang}')" if lang else "localStorage.removeItem('finLang')"))
    await pg.reload(); await pg.wait_for_timeout(900)
    try: await pg.click("text=Let's go")
    except Exception: pass
    await pg.wait_for_timeout(1500); await pg.evaluate("window.scrollTo(0,0)")
    for _ in range(3): await pg.evaluate(CLOSE); await pg.wait_for_timeout(300)
async def listen(pg,secs):
    seen=[]; t0=time.time()
    while time.time()-t0<secs:
        await pg.evaluate(CLOSE); d=await pg.evaluate(POLL)
        if d['shown'] and not d['typing'] and d['text'] and (not seen or seen[-1]!=d['text']): seen.append(d['text'])
        await pg.wait_for_timeout(250)
    return seen
async def cb(pg, errs):
    global ok
    def check(name,cond,detail=''):
        global ok; ok&=bool(cond); print(('PASS ' if cond else 'FAIL ')+name,('' if cond else detail))
    H="(()=>{const r=document.getElementById('dash-greeting').getBoundingClientRect();return Math.round(r.height)})()"
    await start(pg)
    check("Fin on: page 'Good morning' heading is collapsed",(await pg.evaluate(H))<=2)
    await pg.evaluate("document.getElementById('fin-pet-root').classList.add('fin-minimized')"); await pg.wait_for_timeout(600)
    check("Fin minimized: the page heading is back",(await pg.evaluate(H))>15,await pg.evaluate(H))
    await pg.evaluate("document.getElementById('fin-pet-root').classList.remove('fin-minimized')"); await pg.wait_for_timeout(800)
    # Tagalog
    await start(pg,'tl'); s=await listen(pg,6)
    check("Tagalog: greets in Tagalog",s and s[0].startswith('Magandang'),s)
    # brand-new user: short chat, no crash
    await start(pg)
    await pg.evaluate("(()=>{state.income=[];state.expenses=[];state.loans=[];state.goals=[];state.bills=[];renderDash()})()"); await pg.wait_for_timeout(1200)
    n=await pg.evaluate("document.querySelector('template.snap-lines').content.children.length")
    check("new user: just a greeting and a friendly nudge (no empty topics)",n==2,n)
    await pg.evaluate("document.querySelector('.fin-hero-bub').click()"); await pg.wait_for_timeout(600)
    check("new user: tapping with nothing else to say does nothing odd",(await pg.evaluate(POLL))['text']!='' )
    # reduced motion: no auto-advance, no typing dots, tap still works
    await pg.emulate_media(reduced_motion='reduce')
    await start(pg)
    s=await listen(pg,10)
    check("reduced motion: he does not auto-advance (stays on the month status)",len(s)==1 and ('month' in s[0] or 'pace' in s[0]),s)
    await pg.evaluate("document.querySelector('.fin-hero-bub').click()"); await pg.wait_for_timeout(500)
    d=await pg.evaluate(POLL); check("reduced motion: tap gives the next topic, no typing animation",d['shown'] and not d['typing'] and d['text']!=s[0],d)
    check("no JS errors",not errs,errs); print("ALL PASS" if ok else "SOME FAILED")
asyncio.run(boot.run(cb,ROOT,width=390,height=844,theme='light',port=int(sys.argv[1]) if len(sys.argv)>1 else 8910))
