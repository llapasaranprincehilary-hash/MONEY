import asyncio, sys, subprocess, time, json
sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
import boot
from playwright.async_api import async_playwright
import os
ROOT=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
async def main():
    p=subprocess.Popen(['python3','-m','http.server','8771'],cwd=ROOT,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1.2)
    try:
        async with async_playwright() as pw:
            b=await pw.chromium.launch()
            for w,h in [(360,740),(412,915),(768,1024)]:
                ctx=await b.new_context(viewport={'width':w,'height':h},is_mobile=True,has_touch=True,device_scale_factor=2)
                async def route(r):
                    u=r.request.url
                    if 'gstatic.com/firebasejs' in u: await r.fulfill(body=boot.STUB if 'app-compat' in u else '',content_type='application/javascript')
                    elif u.startswith('http://localhost'): await r.continue_()
                    else: await r.abort()
                await ctx.route('**/*',route)
                await ctx.add_init_script("localStorage.setItem('kwentadoV1',%s);localStorage.setItem('mtTutDone','1');"%json.dumps(json.dumps(boot.seed())))
                pg=await ctx.new_page(); errs=[]
                pg.on('pageerror',lambda e:errs.append(str(e)))
                await pg.goto('http://localhost:8771/index.html'); await pg.wait_for_timeout(2200)
                r=await pg.evaluate("""()=>{
                  const meta=document.querySelector('meta[name=viewport]').content;
                  const g=new Event('gesturestart',{cancelable:true,bubbles:true}); document.dispatchEvent(g);
                  const w=new WheelEvent('wheel',{ctrlKey:true,cancelable:true,bubbles:true}); window.dispatchEvent(w);
                  let tm=new Event('touchmove',{cancelable:true,bubbles:true}); tm.touches=[{},{}]; document.dispatchEvent(tm);
                  return {meta, gesturePrevented:g.defaultPrevented, wheelPrevented:w.defaultPrevented, pinchPrevented:tm.defaultPrevented,
                    bodyTA:getComputedStyle(document.body).touchAction, htmlTA:getComputedStyle(document.documentElement).touchAction,
                    scrollW:document.documentElement.scrollWidth, innerW:innerWidth, vv:visualViewport.scale}}""")
                ok=('user-scalable=no' in r['meta'] and 'maximum-scale=1.0' in r['meta'] and r['gesturePrevented'] and r['wheelPrevented'] and r['pinchPrevented'] and r['bodyTA']=='pan-x pan-y' and r['scrollW']<=r['innerW'] and not errs)
                print(('PASS' if ok else 'FAIL'),'zoom locked + fits',w,'px', '' if ok else json.dumps(r)+str(errs))
                await ctx.close()
            await b.close()
    finally: p.terminate()
asyncio.run(main())
