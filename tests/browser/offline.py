import asyncio, subprocess, time, json, sys, boot
from pathlib import Path
root=sys.argv[1] if len(sys.argv)>1 else str(Path(__file__).resolve().parents[2])
p=subprocess.Popen(['python3','-m','http.server','8797'],cwd=root,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1.2)
async def main():
    from playwright.async_api import async_playwright
    async with async_playwright() as pw:
        b=await pw.chromium.launch(); ctx=await b.new_context(viewport={'width':412,'height':900},service_workers='allow')
        async def route(r):
            u=r.request.url
            if 'gstatic.com/firebasejs' in u: await r.fulfill(body=boot.STUB if 'app-compat' in u else '',content_type='application/javascript')
            elif 'localhost' in u: await r.continue_()
            else: await r.abort()
        await ctx.route('**/*',route)
        await ctx.add_init_script("if(!localStorage.getItem('kwentadoV1')){localStorage.setItem('kwentadoV1',%s);localStorage.setItem('mtTutDone','1');}"%json.dumps(json.dumps(boot.seed())))
        pg=await ctx.new_page(); pg.set_default_timeout(6000)
        await pg.goto('http://localhost:8797/index.html'); await pg.wait_for_timeout(4500)
        info=await pg.evaluate("""(async()=>{const k=await caches.keys();const c=await caches.open(k.find(n=>/shell/.test(n)));const reqs=(await c.keys()).map(r=>r.url);return {cache:k,count:reqs.length,has:['finuity-update.js','hero-scene.css','lock-tree.svg','vip-academy.js','consistency.css','tutorial-1.jpg','learn-images.js'].map(f=>[f,reqs.some(u=>u.includes(f))])}})()""")
        print('PRECACHE',json.dumps(info),flush=True)
        await ctx.set_offline(True); await pg.reload(); await pg.wait_for_timeout(2500)
        try:
            await pg.click("text=Let's go"); await pg.wait_for_timeout(900)
            await pg.evaluate("[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='Got it'&&b.getBoundingClientRect().width>0)?.click()")
            r=await pg.evaluate("({offline:!navigator.onLine,hero:!!document.querySelector('.hs-card'),hill:!!document.querySelector('.hs-hill'),fin:!!document.getElementById('fin-pet-root')})")
            await pg.evaluate("show('learn')"); await pg.wait_for_timeout(900)
            r['learnPictures']=await pg.evaluate("(async()=>{const imgs=[...document.querySelectorAll('.lrn-scard-img img,#lrn-bg-img')];await Promise.all(imgs.map(i=>i.complete?1:new Promise(r=>{i.onload=r;i.onerror=r})));return imgs.filter(i=>i.naturalWidth>0).length+'/'+imgs.length})()")
            r['treeImageOffline']=await pg.evaluate("new Promise(res=>{const i=new Image();i.onload=()=>res(i.naturalWidth>0);i.onerror=()=>res(false);i.src='lock-tree.svg?offline-check='+Date.now()})")
            print('OFFLINE',json.dumps(r),flush=True)
        except Exception as e: print('OFFLINE FAILED',str(e)[:200],flush=True)
        await b.close()
try: asyncio.run(main())
finally: p.terminate()
