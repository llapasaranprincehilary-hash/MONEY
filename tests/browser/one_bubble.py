import sys, asyncio, json
from pathlib import Path
ROOT=str(Path(__file__).resolve().parents[2])
sys.path.insert(0,str(Path(__file__).resolve().parent))
import boot
# One speech bubble for Fin: docked / traveling / tucked away / replaced by his own words / minimized / tour / reduced motion.
JS="""()=>{const q=s=>document.querySelector(s);const root=q('#fin-pet-root');
 const vis=e=>{if(!e)return false;const c=getComputedStyle(e),r=e.getBoundingClientRect();return c.visibility!=='hidden'&&c.display!=='none'&&parseFloat(c.opacity)>0.5&&r.width>0&&r.height>0};
 const R=e=>{if(!e)return null;const r=e.getBoundingClientRect();return [r.left,r.top,r.right,r.bottom].map(Math.round)};
 const hb=q('.fin-hero-bub'),own=q('.fin-bubble'),say=q('#month-snapshot .snap-say');
 return {hero:vis(hb),own:vis(own),page:vis(say),n:[vis(hb),vis(own),vis(say)].filter(Boolean).length,below:root.classList.contains('fin-bub-below'),ownR:R(own),txt:hb?hb.textContent.slice(0,25):null}}"""
ok=True
async def cb(pg, errs):
    global ok
    def check(name,cond,detail=''):
        global ok; ok&=bool(cond); print(('PASS ' if cond else 'FAIL ')+name,detail if not cond else '')
    S=lambda: pg.evaluate(JS)
    await pg.evaluate("localStorage.setItem('finPetSettings',JSON.stringify({frequency:'quiet'}))")
    await pg.wait_for_timeout(700)
    try: await pg.click("text=Let's go")
    except Exception: pass
    await pg.wait_for_timeout(1800); await pg.evaluate("window.scrollTo(0,0)"); await pg.wait_for_timeout(800)
    for _ in range(3):
        await pg.evaluate("(()=>{const c=document.querySelector('#fin-pet-root .fin-bubble.fin-show .fin-bubble-close');if(c)c.click()})()"); await pg.wait_for_timeout(400)
    d=await S(); check("baseline: docked, hero bubble is the only one",d['hero'] and d['n']==1,d)
    # minimized -> page copy returns
    await pg.evaluate("document.getElementById('fin-pet-root').classList.add('fin-minimized')"); await pg.wait_for_timeout(500)
    d=await S(); check("minimized: page message visible, traveling one hidden",d['page'] and not d['hero'] and d['n']==1,d)
    await pg.evaluate("document.getElementById('fin-pet-root').classList.remove('fin-minimized')"); await pg.wait_for_timeout(700)
    for _ in range(3):
        await pg.evaluate("(()=>{const c=document.querySelector('#fin-pet-root .fin-bubble.fin-show .fin-bubble-close');if(c)c.click()})()"); await pg.wait_for_timeout(400)
    d=await S(); check("restored: back to one bubble on Fin",d['hero'] and not d['page'] and d['n']==1,d)
    # hidden (Fin switched off)
    await pg.evaluate("document.getElementById('fin-pet-root').classList.add('fin-hidden')"); await pg.wait_for_timeout(500)
    d=await S(); check("Fin off: page message visible",d['page'] and not d['hero'] and d['n']==1,d)
    await pg.evaluate("document.getElementById('fin-pet-root').classList.remove('fin-hidden')"); await pg.wait_for_timeout(700)
    # tour
    await pg.evaluate("document.getElementById('fin-pet-root').classList.add('fin-touring')"); await pg.wait_for_timeout(500)
    d=await S(); check("tour running: page message visible, none on Fin",d['page'] and not d['hero'],d)
    await pg.evaluate("document.getElementById('fin-pet-root').classList.remove('fin-touring')"); await pg.wait_for_timeout(700)
    # snapshot re-render keeps it one bubble
    await pg.evaluate("(()=>{const s=document.getElementById('month-snapshot');s.innerHTML=s.innerHTML})()"); await pg.wait_for_timeout(700)
    for _ in range(3):
        await pg.evaluate("(()=>{const c=document.querySelector('#fin-pet-root .fin-bubble.fin-show .fin-bubble-close');if(c)c.click()})()"); await pg.wait_for_timeout(400)
    d=await S(); check("hero re-render: still exactly one bubble",d['n']==1 and d['hero'],d)
    # tall menu-style bubble must stay fully on screen
    await pg.evaluate("FinPet.say({text:'What do you want to do? I can help you log an expense, set a goal, check bills, or review where your money went this month.',actions:[{label:'Add expense',kind:'navigate',module:'expenses'},{label:'Set a goal',kind:'navigate',module:'goals'},{label:'Check bills',kind:'navigate',module:'loans'},{label:'Review month',kind:'navigate',module:'dashboard'},{label:'Not now',kind:'dismiss'}]})")
    await pg.wait_for_timeout(700); d=await S()
    r=d['ownR']; vw=await pg.evaluate("innerWidth"); vh=await pg.evaluate("innerHeight")
    check("tall bubble fully on screen",r and r[0]>=0 and r[1]>=0 and r[2]<=vw and r[3]<=vh,d); print("   tall bubble rect",r,"below-fallback:",d['below'])
    await pg.evaluate("(()=>{const c=document.querySelector('#fin-pet-root .fin-bubble.fin-show .fin-bubble-close');if(c)c.click()})()"); await pg.wait_for_timeout(600)
    # reduced motion: appears at once when scrolled, no hold
    await pg.emulate_media(reduced_motion='reduce')
    await pg.evaluate("window.scrollTo(0,900)"); await pg.wait_for_timeout(500)
    d=await S(); check("reduced motion: bubble travels with him immediately",d['hero'] and d['n']==1,d)
    await pg.evaluate("window.scrollTo(0,0)"); await pg.wait_for_timeout(600)
    d=await S(); check("reduced motion: back on the card",d['hero'] and d['n']==1,d)
    # leaving the dashboard: no hero bubble on other pages
    await pg.evaluate("show('expenses')"); await pg.wait_for_timeout(600)
    d=await S(); check("other page: no dashboard message floating around",not d['hero'],d)
    await pg.evaluate("show('dashboard')"); await pg.wait_for_timeout(900)
    d=await S(); check("back on dashboard: one bubble",d['n']==1,d)
    check("no JS errors",not errs,errs)
    print("ALL PASS" if ok else "SOME FAILED")
asyncio.run(boot.run(cb,ROOT,width=390,height=844,theme='light',port=int(sys.argv[1]) if len(sys.argv)>1 else 8870))
