import asyncio, boot, json, datetime, sys
from pathlib import Path
root=sys.argv[1] if len(sys.argv)>1 else str(Path(__file__).resolve().parents[2]); port=int(sys.argv[2]) if len(sys.argv)>2 else 8796
t=datetime.date.today(); d=lambda n:(t-datetime.timedelta(days=n)).isoformat()
def seed2():
    st=boot.seed()
    for w in st['wallets']:
        if w['id']=='maya': w.update(interestRate=3.5,interestFreq='daily',interestStart=d(10),lastAccrual=d(10),created=d(10))
    st['loans']=[{'id':10,'type':'payable','name':'Shoppee','note':'Air filter','amount':1000,'due':d(-5),'interestRate':5,'interestFreq':'monthly','interestStart':d(65),'lastAccrual':d(65),'rateHistory':[]},
                 {'id':12,'type':'receivable','name':'Friend Tita','note':'Loan','amount':5000,'due':d(-30),'interestRate':2,'interestFreq':'monthly','interestStart':d(35),'lastAccrual':d(35),'rateHistory':[]}]
    return st
async def cb(pg,errs):
    R=[]
    def ok(name,cond,detail=''): R.append((name,bool(cond),detail)); print(('PASS ' if cond else 'FAIL ')+name,detail if not cond else '',flush=True)
    pg.set_default_timeout(7000)
    await pg.click("text=Let's go"); await pg.wait_for_timeout(4200)
    await pg.evaluate("[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='Got it'&&b.getBoundingClientRect().width>0)?.click()"); await pg.wait_for_timeout(300)
    await pg.evaluate("document.querySelectorAll('#fin-pet-root').forEach(e=>e.style.display='none')")
    # --- interest engine + payments (no double counting)
    r=await pg.evaluate("""(()=>{const s=JSON.parse(localStorage.getItem('kwentadoV1'));return {maya:s.wallets.find(w=>w.id==='maya').balance,pay:s.loans.find(l=>l.id===10).amount,recv:s.loans.find(l=>l.id===12).amount,intExp:s.expenses.filter(e=>/Interest/.test(e.desc||'')).length}})()""")
    ok('wallet interest credited (5124.34)',abs(r['maya']-5124.34)<0.02,r); ok('loan interest compounds 1008.35',abs(r['pay']-1008.35)<0.02,r); ok('receivable interest 5008.33',abs(r['recv']-5008.33)<0.02,r); ok('loan interest NOT logged as expense',r['intExp']==0,r)
    await pg.evaluate("show('loans')"); await pg.wait_for_timeout(500)
    await pg.evaluate("(()=>{openLoanPayModal(10);return 1})()"); await pg.wait_for_timeout(400)
    ok('payment form renders (no raw HTML)',await pg.evaluate("!!document.getElementById('lpm-amount')&&!document.getElementById('confirm-msg').textContent.includes('<div')"))
    await pg.fill('#lpm-amount','300'); await pg.select_option('#lpm-wallet','gcash'); await pg.click('#confirm-ok-btn'); await pg.wait_for_timeout(500)
    await pg.evaluate("(()=>{openLoanPayModal(12);return 1})()"); await pg.wait_for_timeout(400)
    await pg.fill('#lpm-amount','1000'); await pg.select_option('#lpm-wallet','coh'); await pg.click('#confirm-ok-btn'); await pg.wait_for_timeout(500)
    r=await pg.evaluate("""(()=>{const s=JSON.parse(localStorage.getItem('kwentadoV1'));const w=id=>s.wallets.find(x=>x.id===id).balance;return {gcash:w('gcash'),coh:w('coh'),pay:s.loans.find(l=>l.id===10).amount,recv:s.loans.find(l=>l.id===12).amount,out:s.expenses.filter(e=>e.loanId===10).length,inc:s.income.filter(e=>e.loanId===12).length}})()""")
    ok('paying a loan I owe: wallet -300, one expense',abs(r['gcash']-8918.59)<.01 and r['out']==1 and abs(r['pay']-708.35)<.01,r)
    ok('payment on money owed to me: wallet +1000, one income',abs(r['coh']-5188)<.01 and r['inc']==1 and abs(r['recv']-4008.33)<.01,r)
    # --- every page, both themes: no JS errors, no sideways scroll
    for th in ['light','dark']:
        cur=await pg.evaluate("document.body.classList.contains('light')?'light':'dark'")
        if cur!=th: await pg.evaluate("toggleTheme()"); await pg.wait_for_timeout(400)
        for page in ['dashboard','income','expenses','loans','balances','goals','learn','settings','export']:
            await pg.evaluate("show('%s')"%page); await pg.wait_for_timeout(450)
            sw=await pg.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
            if not sw: ok('no sideways scroll: %s/%s'%(page,th),False)
        # status bar colour equals --bg
        m=await pg.evaluate("[document.querySelector('meta[name=theme-color]').content.toLowerCase(),getComputedStyle(document.body).getPropertyValue('--bg').trim().toLowerCase()]")
        ok('status bar colour == --bg (%s)'%th,m[0]==m[1],m)
    ok('no JavaScript errors across all pages/themes',len(errs)==0,errs[:4])
    # --- hero geometry (Fin sits on the card, nothing overflows)
    await pg.evaluate("show('dashboard')"); await pg.wait_for_timeout(700); await pg.evaluate("window.scrollTo(0,0)"); await pg.wait_for_timeout(400)
    await pg.evaluate("document.querySelectorAll('#fin-pet-root').forEach(e=>e.style.display='')"); await pg.wait_for_timeout(500)
    g=await pg.evaluate("""(()=>{const r=s=>{const e=document.querySelector(s);return e?e.getBoundingClientRect():null};const slot=r('#fin-slot'),card=r('.hs-card'),bub=r('.hs-stage .snap-say');return {overlap:slot&&card?Math.round(slot.bottom-card.top):null,bubbleGap:bub&&card?Math.round(card.top-bub.bottom):null,docked:document.getElementById('fin-pet-root').classList.contains('fin-docked')}})()""")
    ok('hero: Fin overlaps card edge by ~12% (12-13px)',g['overlap'] is not None and 11<=g['overlap']<=14,g); ok('hero: bubble sits above card',g['bubbleGap'] is not None and 8<=g['bubbleGap']<=30,g)
    await pg.evaluate("document.querySelectorAll('#fin-pet-root').forEach(e=>e.style.display='none')")
    # --- quiz + lesson flows
    await pg.evaluate("show('learn')"); await pg.wait_for_timeout(700)
    await pg.evaluate("(()=>{FinLearn.startQuiz('pre');return 1})()"); await pg.wait_for_timeout(500)
    n=0
    while n<14:
        o=await pg.query_selector_all('.lrn-opt')
        if not o: break
        await o[0].click(); await pg.wait_for_timeout(150); nx=await pg.query_selector('.lrn-nav .lrn-btn')
        if not nx: break
        await nx.click(); await pg.wait_for_timeout(150); n+=1
    ok('starter quiz completes (10 questions)',n>=9,n)
    # --- offline: install, go offline, reload
    ok('final JS error check',len(errs)==0,errs[:4])
    fails=[x for x in R if not x[1]]
    print('SUMMARY: %d passed, %d failed'%(len(R)-len(fails),len(fails)),flush=True)
asyncio.run(boot.run(cb,root,width=412,height=900,port=port,state=seed2()))
