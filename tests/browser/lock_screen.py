"""The PIN lock screen (brand landing -> 'PIN Login' tile -> keypad sheet): still locks, unlocks, locks out, and lays out cleanly."""
import sys, asyncio
from pathlib import Path
ROOT=str(Path(__file__).resolve().parents[2]); sys.path.insert(0,str(Path(__file__).resolve().parent))
import boot
ok=True
VIS="""(sel)=>{const e=document.querySelector(sel);if(!e)return false;const c=getComputedStyle(e),r=e.getBoundingClientRect();return c.display!=='none'&&c.visibility!=='hidden'&&parseFloat(c.opacity)>0.5&&r.width>0&&r.height>0}"""
async def cb(pg, errs):
    global ok
    def check(name,cond,detail=''):
        global ok; ok&=bool(cond); print(('PASS ' if cond else 'FAIL ')+name,('' if cond else detail))
    V=lambda sel: pg.evaluate(VIS,sel)
    await pg.wait_for_timeout(700)
    try: await pg.click("text=Let's go")
    except Exception: pass
    await pg.wait_for_timeout(900)
    SHOW="""async()=>{state.pinSalt='s1';state.pinHash=await hashSecret('1234','s1');pinRecoveryActive=false;pinClearFails();sessionStorage.removeItem('mtUnlocked');showPinScreen()}"""
    await pg.evaluate(SHOW); await pg.wait_for_timeout(900)

    # --- landing
    check("landing: brand, pill, art, tile and links are shown",all([await V('.lk-logo'),await V('.lk-pill'),await V('.lk-art svg'),await V('#lk-open'),await V('.lk-links .lk-link:last-child')]))
    check("landing: greets you by name with your initial",(await pg.evaluate("document.getElementById('pin-welcome-name').textContent"))=='Hi, Tester' and (await pg.evaluate("document.getElementById('lk-av').textContent"))=='T')
    check("landing: keypad sheet is tucked away (not focusable, aria-hidden)",not await V('#lk-sheet') and (await pg.evaluate("document.getElementById('lk-sheet').getAttribute('aria-hidden')"))=='true')
    check("landing: no letterbox bars from the old overlay intro",(await pg.evaluate("getComputedStyle(document.getElementById('auth-overlay'),'::before').display"))=='none')
    check("landing: no duplicate ids from the reused mascot art",(await pg.evaluate("document.querySelectorAll('#lkBody').length"))<=1 and (await pg.evaluate("(()=>{const ids=[...document.querySelectorAll('[id]')].map(e=>e.id);return ids.length-new Set(ids).size})()"))==0)

    # --- open the sheet
    await pg.click('#lk-open'); await pg.wait_for_timeout(600)
    check("tile opens the keypad sheet",await V('#lk-sheet') and (await pg.evaluate("document.getElementById('lk-sheet').getAttribute('aria-hidden')"))=='false')
    check("keypad keys are real buttons for assistive tech (role + label)",(await pg.evaluate("[...document.querySelectorAll('#lk-sheet .pin-key:not(.empty)')].every(k=>k.getAttribute('role')==='button'&&k.getAttribute('aria-label'))")))

    # --- wrong PIN
    for k in '9999': await pg.click(f'#lk-sheet .pin-key[aria-label="{k}"]')
    await pg.wait_for_timeout(500)
    err=await pg.evaluate("document.getElementById('pin-error').textContent")
    dots=await pg.evaluate("document.querySelectorAll('#pin-dots .pin-dot.filled').length")
    check("wrong PIN: error shown, dots cleared, still locked",'Incorrect' in err and dots==0 and await V('#auth-overlay') and await V('#lk-sheet'),(err,dots))
    # --- right PIN
    for k in '1234': await pg.click(f'#lk-sheet .pin-key[aria-label="{k}"]')
    await pg.wait_for_timeout(700)
    check("correct PIN: unlocks (overlay gone, session unlocked)",not await V('#auth-overlay') and (await pg.evaluate("sessionStorage.getItem('mtUnlocked')"))=='1')

    # --- keyboard
    await pg.wait_for_timeout(800); await pg.evaluate(SHOW); await pg.wait_for_timeout(700)
    await pg.keyboard.press('1'); await pg.wait_for_timeout(300)
    check("keyboard: a digit opens the sheet and types it",await V('#lk-sheet') and (await pg.evaluate("document.querySelectorAll('#pin-dots .pin-dot.filled').length"))==1)
    await pg.keyboard.press('Backspace'); await pg.wait_for_timeout(100)
    check("keyboard: Backspace deletes",(await pg.evaluate("document.querySelectorAll('#pin-dots .pin-dot.filled').length"))==0)
    await pg.keyboard.press('2'); await pg.keyboard.press('Escape'); await pg.wait_for_timeout(500)
    check("keyboard: Esc closes the sheet and wipes what was typed",not await V('#lk-sheet') and (await pg.evaluate("document.querySelectorAll('#pin-dots .pin-dot.filled').length"))==0)
    await pg.click('#lk-open'); await pg.wait_for_timeout(500)
    await pg.click('#lk-sheet .lk-x'); await pg.wait_for_timeout(500)
    check("close button: returns to the landing and focuses the tile",not await V('#lk-sheet') and (await pg.evaluate("document.activeElement&&document.activeElement.id"))=='lk-open')
    for k in '1234': await pg.keyboard.press(k)
    await pg.wait_for_timeout(700)
    check("keyboard: typing the PIN unlocks",not await V('#auth-overlay'))

    # --- lockout
    await pg.wait_for_timeout(800); await pg.evaluate(SHOW); await pg.wait_for_timeout(600)
    n=await pg.evaluate("(()=>{let i=0;while(pinLockRemaining()<=0&&i<20){pinRegisterFail();i++}return pinLockRemaining()>0?i:-1})()")
    await pg.evaluate("showPinScreen()"); await pg.wait_for_timeout(700)
    msg=await pg.evaluate("document.getElementById('pin-error').textContent")
    check("lockout: after repeated failures the sheet opens by itself and says why",n>0 and await V('#lk-sheet') and 'Too many' in msg,(n,msg))
    await pg.keyboard.press('1'); await pg.keyboard.press('2'); await pg.keyboard.press('3'); await pg.keyboard.press('4'); await pg.wait_for_timeout(500)
    check("lockout: even the right PIN does not unlock while locked out",await V('#auth-overlay'))
    await pg.evaluate("pinClearFails()")

    # --- fingerprint button + forgot PIN round trip
    await pg.evaluate("showPinScreen()"); await pg.wait_for_timeout(600)
    check("fingerprint link hidden when not enrolled",not await V('#pin-bio-btn'))
    await pg.evaluate("window.bioGet=()=>({id:'x'});updatePinBioButton()"); await pg.wait_for_timeout(200)
    check("fingerprint link appears when enrolled",await V('#pin-bio-btn'))
    await pg.evaluate("delete window.bioGet;updatePinBioButton()")
    await pg.click("text=Forgot PIN?>> nth=0"); await pg.wait_for_timeout(500)
    check("Forgot PIN opens the recovery screen",await V('#auth-forgot') and not await V('#auth-pin'))
    await pg.evaluate("showPinScreen()"); await pg.wait_for_timeout(500)
    check("coming back lands on the landing, sheet closed",await V('#lk-open') and not await V('#lk-sheet'))

    # --- seasonal bamboo-tree look (Dec 1 - Jan 6)
    DATECHK="""(md)=>{const R=Date;window.Date=class extends R{constructor(...a){super(...(a.length?a:[2026,md[0],md[1]]))}};try{localStorage.removeItem('finLockSeason');delete window.FIN_LOCK_SEASON;return finLockSeason()}finally{window.Date=R}}"""
    res={}
    for name,md in [("Nov 30",[10,30]),("Dec 1",[11,1]),("Dec 25",[11,25]),("Jan 6",[0,6]),("Jan 7",[0,7]),("Jul 4",[6,4])]:
        res[name]=await pg.evaluate(DATECHK,md)
    check("season: automatic window is Dec 1 - Jan 6",res=={"Nov 30":False,"Dec 1":True,"Dec 25":True,"Jan 6":True,"Jan 7":False,"Jul 4":False},res)
    await pg.evaluate("hideAllAuthScreens();localStorage.setItem('finLockSeason','off');showPinScreen()"); await pg.wait_for_timeout(500)
    check("season off: regular screen, no Christmas look, Fin sprite shown",
          not await pg.evaluate("document.getElementById('auth-pin').classList.contains('lk-xmas')") and await V('#lk-art svg.lkfin'))
    await pg.evaluate("hideAllAuthScreens();localStorage.setItem('finLockSeason','on');showPinScreen()"); await pg.wait_for_timeout(900)
    check("season on: Christmas look applied",await pg.evaluate("document.getElementById('auth-pin').classList.contains('lk-xmas')"))
    check("season on: the tree image loads",await pg.evaluate("getComputedStyle(document.querySelector('.lk-stage'),'::before').backgroundImage.includes('lock-tree.svg')&&new Promise(r=>{const i=new Image();i.onload=()=>r(true);i.onerror=()=>r(false);i.src='lock-tree.svg'})"))
    check("season on: Fin is visible with the sprite crop",await V('#lk-art svg.lkfin') and await pg.evaluate("document.querySelector('#lk-art svg').getAttribute('viewBox')")=='0 0 32 32')
    await pg.keyboard.press('1'); await pg.wait_for_timeout(400)
    check("typing: Fin covers his eyes",await pg.evaluate("document.querySelector('.lk-peek svg').classList.contains('cover')"))
    await pg.keyboard.press('Backspace'); await pg.wait_for_timeout(300)
    check("empty PIN: Fin uncovers",not await pg.evaluate("document.querySelector('.lk-peek svg').classList.contains('cover')"))
    await pg.evaluate("closePinSheet()"); await pg.wait_for_timeout(500)
    # readability: white text over the photo needs enough contrast; sample the pixels just beside the link and the tagline
    try:
        from PIL import Image; import io
        async def bgcontrast(sel):
            r=await pg.evaluate("(s)=>{const b=document.querySelector(s).getBoundingClientRect();return [b.left,b.top,b.width,b.height]}",sel)
            x,y,w,h=r; clip={'x':max(0,x-24),'y':y,'width':24,'height':max(4,h)}
            im=Image.open(io.BytesIO(await pg.screenshot(clip=clip))).convert('RGB'); px=[im.getpixel((xx,yy)) for yy in range(im.height) for xx in range(im.width)]
            lum=lambda c:(lambda v:0.2126*v[0]+0.7152*v[1]+0.0722*v[2])([(u/255/12.92 if u/255<=0.03928 else ((u/255+0.055)/1.055)**2.4) for u in c])
            L=sorted(lum(c) for c in px)[int(len(px)*.9)]    # the 90th-percentile (brightest) background pixel: the worst case for white text
            return (1.05)/(L+0.05)
        c1=await bgcontrast('.lk-links .lk-link:last-child'); c2=await bgcontrast('.lk-tag')
        check("season on: white 'Forgot PIN?' and tagline stay readable over the photo (contrast >= 4.5)",c1>=4.5 and c2>=4.5,(round(c1,1),round(c2,1)))
    except ImportError:
        print("SKIP contrast check (Pillow not installed)")
    await pg.evaluate("localStorage.removeItem('finLockSeason')")

    # --- Fin on the lock screen: never on top of the logo/wordmark, and he reacts
    await pg.evaluate("hideAllAuthScreens();showPinScreen();openPinSheet()"); await pg.wait_for_timeout(1100)
    ov=await pg.evaluate("""()=>{const p=document.querySelector('.lk-peek'),cs=getComputedStyle(p);const pr=p.getBoundingClientRect();
       let floor=0;document.querySelectorAll('#auth-pin .lk-logo,#auth-pin .lk-brand').forEach(e=>{floor=Math.max(floor,e.getBoundingClientRect().bottom)});
       const shown=cs.visibility!=='hidden'&&parseFloat(cs.opacity)>0.5&&pr.width>0;return {shown,peekTop:Math.round(pr.top),brandBottom:Math.round(floor),size:Math.round(pr.width)}}""")
    check("Fin peeks above the keypad without covering the logo/wordmark (or steps aside when there is no room)",(not ov['shown']) or ov['peekTop']>=ov['brandBottom']-1,ov)
    for k in '1239': await pg.keyboard.press(k)
    await pg.wait_for_timeout(450)
    mood=await pg.evaluate("document.querySelector('#lk-art svg').dataset.anim")
    check("wrong PIN: Fin looks sad, then recovers",mood=='sad',mood)
    await pg.wait_for_timeout(1900)
    check("...and goes back to idle",(await pg.evaluate("document.querySelector('#lk-art svg').dataset.anim")) in ('idle','blink'))
    await pg.evaluate("pinClearFails()")

    # --- recovery question: guesses are limited, and a correct answer clears earlier typos
    await pg.evaluate("""async()=>{state.securityAnswerSalt='a1';state.securityAnswerHash=await hashSecret('blue','a1');pinClearFails('finAnswerLock');pinRecoveryActive=false;
        hideAllAuthScreens();showForgotPin()}""")
    await pg.wait_for_timeout(400)
    GUESS="""async(a)=>{document.getElementById('forgot-answer-input').value=a;await verifySecurityAnswer();return document.getElementById('forgot-error').textContent}"""
    for _ in range(4): last=await pg.evaluate(GUESS,'red')
    check("recovery: wrong answers are answered normally at first",'match' in last,last)
    last=await pg.evaluate(GUESS,'red')
    check("recovery: the 5th wrong answer locks further guesses",'Too many' in last,last)
    last=await pg.evaluate(GUESS,'blue')
    check("recovery: even the right answer is refused while locked",'Too many' in last and not await pg.evaluate("pinRecoveryActive"),last)
    await pg.evaluate("pinClearFails('finAnswerLock')")
    for _ in range(3): await pg.evaluate(GUESS,'red')
    await pg.evaluate(GUESS,'blue')
    check("recovery: a correct answer clears the earlier typos and continues",await pg.evaluate("pinRecoveryActive") and (await pg.evaluate("localStorage.getItem('finAnswerLock')")) is None)
    await pg.evaluate("pinRecoveryActive=false;pinClearFails('finAnswerLock')")

    # --- other PIN screens share the keypad look
    await pg.evaluate("hideAllAuthScreens();document.getElementById('auth-overlay').style.display='flex';showPinSetup()"); await pg.wait_for_timeout(600)
    bg=await pg.evaluate("(()=>{const k=document.querySelector('#auth-pinsetup .pin-key');const c=getComputedStyle(k);return [c.backgroundColor,c.fontSize]})()")
    check("PIN setup keypad uses the same plain big numerals",bg[0] in ('rgba(0, 0, 0, 0)','transparent') and float(bg[1][:-2])>=24,bg)
    check("PIN setup screen is not full-bleed brand (only the lock screen is)",not await pg.evaluate("document.getElementById('auth-overlay').classList.contains('lk-mode')"))
    check("no JS errors",not errs,errs); print("ALL PASS" if ok else "SOME FAILED")
asyncio.run(boot.run(cb,ROOT,width=int(sys.argv[2]) if len(sys.argv)>2 else 390,height=int(sys.argv[3]) if len(sys.argv)>3 else 844,theme=(sys.argv[4] if len(sys.argv)>4 else 'dark'),port=int(sys.argv[1]) if len(sys.argv)>1 else 9210))
