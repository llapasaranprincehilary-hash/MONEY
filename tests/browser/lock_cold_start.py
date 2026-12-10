"""Real startup path with a PIN set: app opens -> lock screen (no dashboard flash) -> unlock -> splash -> dashboard.
Also fails on any 4xx/5xx from our own files and on anything drawing over the lock screen."""
import sys, asyncio, hashlib
from pathlib import Path
ROOT=str(Path(__file__).resolve().parents[2]); sys.path.insert(0,str(Path(__file__).resolve().parent))
import boot
ok=True
VIS="""(sel)=>{const e=document.querySelector(sel);if(!e)return false;const c=getComputedStyle(e),r=e.getBoundingClientRect();return c.display!=='none'&&c.visibility!=='hidden'&&parseFloat(c.opacity)>0.5&&r.width>0&&r.height>0}"""
async def cb(pg, errs):
    global ok
    def check(name,cond,detail=''):
        global ok; ok&=bool(cond); print(('PASS ' if cond else 'FAIL ')+name,('' if cond else detail))
    bad=[]
    pg.on('response',lambda r: bad.append(f"{r.status} {r.url}") if r.url.startswith('http://localhost') and r.status>=400 else None)
    pg.on('requestfailed',lambda r: bad.append(f"FAILED {r.url}") if r.url.startswith('http://localhost') else None)
    await pg.reload(); await pg.wait_for_timeout(2600)       # a genuine cold start, with the PIN already in storage
    V=lambda s: pg.evaluate(VIS,s)
    check("cold start: the lock screen is what you see",await V('#auth-pin') and await V('#lk-open'))
    check("cold start: the dashboard is not visible behind/before it",(await pg.evaluate("getComputedStyle(document.querySelector('.shell')).visibility"))=='hidden' or not await V('#dashboard') or await pg.evaluate("document.getElementById('auth-pin').getBoundingClientRect().height>=innerHeight-1"))
    top=await pg.evaluate("""()=>{const r=document.getElementById('fin-pet-root');const b=r.getBoundingClientRect();const e=document.elementFromPoint(b.left+b.width/2,b.top+b.height/2);return {inLock:!!(e&&e.closest('#auth-pin')),tag:e?e.tagName+'#'+e.id+'.'+(e.className.baseVal??e.className):null}}""")
    check("nothing (Fin, toasts, nav) draws on top of the lock screen",top['inLock'],top)
    ids=await pg.evaluate("(()=>{const a=[...document.querySelectorAll('[id]')].map(e=>e.id);return a.length-new Set(a).size})()")
    check("no duplicate ids in the live page",ids==0,ids)
    await pg.click('#lk-open'); await pg.wait_for_timeout(500)
    for k in '9999': await pg.click(f'#lk-sheet .pin-key[aria-label="{k}"]')
    await pg.wait_for_timeout(500)
    check("wrong PIN keeps you out",await V('#auth-overlay'))
    for k in '1234': await pg.click(f'#lk-sheet .pin-key[aria-label="{k}"]')
    await pg.wait_for_timeout(1500)
    check("right PIN: the lock screen goes away",not await V('#auth-overlay'))
    try: await pg.click("text=Let's go",timeout=3000)
    except Exception: pass
    await pg.wait_for_timeout(1800)
    check("then the splash -> dashboard appears",await V('#dashboard.active') or await V('#dashboard'))
    check("Fin boots after unlocking",await V('#fin-pet-root'))
    # same tab reload stays unlocked (existing behaviour must be unchanged)
    await pg.reload(); await pg.wait_for_timeout(2600)
    check("reload in the same session does not re-lock (unchanged behaviour)",not await V('#auth-pin'))
    check("no failed/404 requests for our own files",not bad,bad)
    check("no JS or console errors",not errs,errs); print("ALL PASS" if ok else "SOME FAILED")
st=boot.seed(); st['pinSalt']='cold1'; st['pinHash']=hashlib.sha256(b'cold1:1234').hexdigest()
asyncio.run(boot.run(cb,ROOT,width=390,height=844,theme=(sys.argv[2] if len(sys.argv)>2 else 'dark'),state=st,port=int(sys.argv[1]) if len(sys.argv)>1 else 9250))
