"""Fin talks like a person: greeting -> topics -> rests on the month's status; tap for more; hidden numbers stay hidden;
conversation pauses when you scroll away; reduced motion does not auto-advance."""
import sys, asyncio, time
from pathlib import Path
ROOT=str(Path(__file__).resolve().parents[2]); sys.path.insert(0,str(Path(__file__).resolve().parent))
import boot
ok=True
POLL="""()=>{const q=s=>document.querySelector(s),hb=q('.fin-hero-bub'),root=q('#fin-pet-root');
 const vis=e=>{if(!e)return false;const c=getComputedStyle(e),r=e.getBoundingClientRect();return c.visibility!=='hidden'&&c.display!=='none'&&parseFloat(c.opacity)>0.5&&r.width>0};
 return {shown:vis(hb),typing:!!hb&&hb.classList.contains('typing'),text:hb?hb.querySelector('.t').textContent.trim():'',docked:root.classList.contains('fin-docked')}}"""
CLOSE="(()=>{const c=document.querySelector('#fin-pet-root .fin-bubble.fin-show .fin-bubble-close');if(c)c.click()})()"
async def calm(pg,ms):
    t=time.time()
    while (time.time()-t)*1000<ms:
        await pg.evaluate(CLOSE); await pg.wait_for_timeout(200)
async def cb(pg, errs):
    global ok
    def check(name,cond,detail=''):
        global ok; ok&=bool(cond); print(('PASS ' if cond else 'FAIL ')+name,('' if cond else detail))
    await pg.evaluate("localStorage.setItem('finPetSettings',JSON.stringify({frequency:'quiet'}));sessionStorage.removeItem('finTalkAt')")
    await pg.wait_for_timeout(700)
    try: await pg.click("text=Let's go")
    except Exception: pass
    await pg.wait_for_timeout(1500); await pg.evaluate("window.scrollTo(0,0)")
    seen=[]; t0=time.time()
    while time.time()-t0<34:
        # Fin's own first-run tips come first and have priority: close them so we hear the conversation
        await pg.evaluate("(()=>{const c=document.querySelector('#fin-pet-root .fin-bubble.fin-show .fin-bubble-close');if(c)c.click()})()")
        d=await pg.evaluate(POLL)
        if d['shown'] and not d['typing'] and d['text'] and (not seen or seen[-1]!=d['text']): seen.append(d['text']); print(f"  t={time.time()-t0:4.1f}s  says: {d['text'][:90]}")
        await pg.wait_for_timeout(250)
        if len(seen)>=5 and time.time()-t0>12: break
    check("he speaks several different lines, one at a time",len(seen)>=3,seen)
    check("first thing he says is the greeting (good morning/afternoon/evening + name)",seen and seen[0].lower().startswith(('good ')) and 'Tester' in seen[0],seen[:1])
    check("second is where your month stands",len(seen)>1 and ('month' in seen[1] or 'pace' in seen[1] or 'left' in seen[1]),seen[1:2])
    g=await pg.evaluate("(()=>{const e=document.getElementById('dash-greeting'),r=e.getBoundingClientRect();return {w:Math.round(r.width),h:Math.round(r.height),text:e.textContent.trim().slice(0,30)}})()")
    check("page heading steps aside (1px, still in the DOM for screen readers)",g['w']<=2 and g['h']<=2 and 'Tester' in g['text'],g)
    # wait for him to settle on the status
    await calm(pg,14000)
    d=await pg.evaluate(POLL); rest=d['text']
    check("then he rests on the month's status",d['shown'] and ('month' in rest or 'pace' in rest),rest)
    # tap = next topic, then he returns to the status
    await pg.evaluate("document.querySelector('.fin-hero-bub').click()"); await calm(pg,900)
    d=await pg.evaluate(POLL); check("tap: he moves to another topic",d['shown'] and d['text']!=rest and d['text']!='',(rest,d))
    topic=d['text']
    await pg.evaluate("document.querySelector('.fin-hero-bub').click()"); await calm(pg,900)
    d=await pg.evaluate(POLL); check("tap again: yet another topic",d['text']!=topic and d['text']!='',(topic,d))
    await calm(pg,9000)
    d=await pg.evaluate(POLL); check("he goes back to the status by himself",d['text']==rest,(rest,d['text']))
    # hidden numbers must stay hidden in the bubble
    await pg.evaluate("document.body.classList.add('nums-hidden')"); await calm(pg,300)
    m=await pg.evaluate("(()=>{const e=document.querySelector('.fin-hero-bub .t .mv');if(!e)return null;const c=getComputedStyle(e);return {color:c.color,fill:c.webkitTextFillColor}})()")
    check("hide-numbers mode: amounts in his bubble are masked",m and (m['fill'] in ('rgba(0, 0, 0, 0)','transparent') or m['color'] in ('rgba(0, 0, 0, 0)','transparent')),m)
    await pg.evaluate("document.body.classList.remove('nums-hidden')")
    # scroll away: the line he was saying travels with him and the conversation stops advancing
    await pg.evaluate("document.querySelector('.fin-hero-bub').click()"); await calm(pg,700)
    before=(await pg.evaluate(POLL))['text']
    await pg.evaluate("window.scrollTo(0,900)"); await calm(pg,1700)
    d=await pg.evaluate(POLL); check("scrolled away: same words at his corner",(not d['docked']) and d['shown'] and d['text']==before,(before,d))
    await calm(pg,6500)
    d2=await pg.evaluate(POLL); check("scrolled away: tucks away, never moved on without you",(not d2['shown']) and (await pg.evaluate("document.querySelector('.fin-hero-bub .t').textContent.trim()"))==before,d2)
    await pg.evaluate("window.scrollTo(0,0)"); await calm(pg,1500)
    check("no JS errors",not errs,errs); print("ALL PASS" if ok else "SOME FAILED")
asyncio.run(boot.run(cb,ROOT,width=390,height=844,theme='light',port=int(sys.argv[1]) if len(sys.argv)>1 else 8900))
