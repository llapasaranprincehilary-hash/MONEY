"""Transfer money: own wallets or someone else, optional charge (on top / taken out of the amount), undo, safety prompts."""
import sys,asyncio,os
sys.path.insert(0,os.path.dirname(__file__)); import boot
ok=True
def check(name,cond,detail=''):
    global ok; ok&=bool(cond); print(('PASS ' if cond else 'FAIL ')+name,('' if cond else detail))
async def cb(pg,errs):
    E=pg.evaluate
    try: await pg.click("text=Let's go",timeout=2000)
    except Exception: pass
    await pg.wait_for_timeout(1300)
    async def reset():
        await E("FinTransfer.close(true)")
        await E("""(()=>{document.querySelectorAll('.vp-back').forEach(e=>e.remove());const w=id=>state.wallets.find(x=>x.id===id);w('maya').balance=10000;w('gcash').balance=5000;
          state.transfers=[];state.goals=[];save();show('balances');renderBalances()})()""")
        await pg.wait_for_timeout(450)
        try: await pg.click('button:has-text("Got it")',timeout=300)
        except Exception: pass
    bal=lambda:E("({maya:state.wallets.find(w=>w.id==='maya').balance,gcash:state.wallets.find(w=>w.id==='gcash').balance,exp:state.expenses.length,loans:state.loans.length,tr:state.transfers.length,total:state.wallets.reduce((a,w)=>a+w.balance,0)})")
    async def fill(frm,to,amt,fee='',mode='top',name=None,payback=False,note=''):
        await pg.click('.xf-bar .btn'); await pg.wait_for_timeout(250)
        await pg.select_option('#xf-from',frm)
        if name is not None:
            await pg.click('#xf-seg-friend'); await pg.fill('#xf-name',name)
            if payback: await pg.check('#xf-payback')
        else: await pg.select_option('#xf-to',to)
        await pg.fill('#xf-amount',str(amt)); await pg.fill('#xf-fee',str(fee)) if fee!='' else None
        if name is None: await pg.select_option('#xf-mode',mode)
        if note: await pg.fill('#xf-note',note)
    async def go(): await pg.click('#xf-go'); await pg.wait_for_timeout(450)
    async def confirm(yes=True):
        await pg.wait_for_timeout(350); await pg.click('#confirm-ok-btn' if yes else '#confirm-cancel-btn'); await pg.wait_for_timeout(350)
    await reset(); b0=await bal()
    check("the Transfer money button is on the Balances page",await E("!!document.querySelector('.xf-bar .btn')"))
    await pg.click('.xf-bar .btn'); await pg.wait_for_timeout(300)
    check("opens a panel with focus on the amount and a live preview",not await E("document.getElementById('xf-ov').hidden") and await E("document.activeElement.id")=='xf-amount')
    await pg.keyboard.press('Escape'); await pg.wait_for_timeout(250)
    check("Escape closes it and focus returns to the button",await E("document.getElementById('xf-ov').hidden") and await E("document.activeElement.classList.contains('btn')"))
    # ---- own wallets, no charge
    await fill('maya','gcash',1000); await go(); b=await bal()
    check("own wallets, no charge: money moves, net worth unchanged, no expense",b['maya']==9000 and b['gcash']==6000 and b['total']==b0['total'] and b['exp']==b0['exp'] and b['tr']==1,b)
    check("it shows under Recent transfers",await E("document.querySelector('#xf-history .xf-r1')?.textContent")=='Maya → GCash')
    # ---- charge on top (cash out: receive 1000, pay 20 extra)
    await reset(); b0=await bal(); await fill('gcash','maya',1000,20,'top'); 
    check("live preview shows both sides and the charge",'1,020' in await E("document.getElementById('xf-prev').textContent") and 'charge' in await E("document.getElementById('xf-prev').textContent"))
    await go(); b=await bal(); fe=await E("state.expenses[state.expenses.length-1]")
    check("charge on top: sender −(amount+charge), receiver +amount",b['gcash']==5000-1020 and b['maya']==10000+1000,b)
    check("charge is saved as an expense from the sending wallet; net worth drops by exactly the charge",fe['amount']==20 and fe['source']=='gcash' and 'Transfer charge' in fe['desc'] and b['total']==b0['total']-20 and b['exp']==b0['exp']+1,fe)
    # ---- charge taken out of the amount
    await reset(); b0=await bal(); await fill('gcash','maya',1000,20,'inside'); await go(); b=await bal(); fe=await E("state.expenses[state.expenses.length-1]")
    check("charge inside: sender −amount, receiver +(amount−charge), fee expense belongs to the receiver",b['gcash']==4000 and b['maya']==10980 and fe['source']=='maya' and fe['amount']==20 and b['total']==b0['total']-20,(b,fe))
    # ---- friend, no charge, not a loan
    await reset(); b0=await bal(); await fill('maya',None,500,'',name='Ana'); await go(); b=await bal(); e=await E("state.expenses[state.expenses.length-1]")
    check("friend, no charge: money leaves and is recorded as 'Sent to Ana'",b['maya']==9500 and e['desc']=='Sent to Ana' and e['amount']==500 and e['source']=='maya' and b['loans']==b0['loans'],(b,e))
    # ---- friend, will pay me back
    await reset(); b0=await bal(); await fill('maya',None,800,'',name='Ben',payback=True); await go(); b=await bal(); l=await E("state.loans[state.loans.length-1]")
    check("friend who pays back: becomes a loan owed to you, tied to the wallet, not an expense",b['maya']==9200 and l['type']=='receivable' and l['name']=='Ben' and l['amount']==800 and l['sourceWallet']=='maya' and b['exp']==b0['exp'],(b,l))
    # ---- friend with a charge
    await reset(); b0=await bal(); await fill('maya',None,500,15,name='Cara'); await go(); b=await bal()
    check("friend with a charge: pays amount + charge, both recorded",b['maya']==10000-515 and b['exp']==b0['exp']+2 and b['total']==b0['total']-515,b)
    # ---- validation
    await reset(); b0=await bal()
    await pg.click('.xf-bar .btn'); await pg.wait_for_timeout(250); await pg.select_option('#xf-from','maya'); await pg.select_option('#xf-to','gcash'); await go()
    check("empty amount is refused",(await bal())['tr']==0 and not await E("document.getElementById('xf-ov').hidden"))
    await pg.fill('#xf-amount','100'); await pg.fill('#xf-fee','100'); await pg.select_option('#xf-mode','inside'); await go()
    check("a charge as big as the amount (taken out of it) is refused",(await bal())['tr']==0)
    await pg.fill('#xf-fee','-5'); await pg.select_option('#xf-mode','top'); await go()
    check("a negative charge is refused (it cannot create money)",(await bal())['tr']==0 and (await bal())['total']==b0['total'] and not await E("document.getElementById('xf-ov').hidden"))
    await pg.click('#xf-seg-friend'); await pg.fill('#xf-fee','0'); await go()
    check("a friend transfer needs a name",(await bal())['tr']==0)
    await pg.click('#xf-seg-own'); await pg.keyboard.press('Escape')
    # ---- overdraw prompt
    await reset(); await fill('gcash','maya',9000); await go(); await confirm(False); b=await bal()
    check("sending more than the wallet holds asks first; cancelling changes nothing",b['gcash']==5000 and b['tr']==0,b)
    await pg.click('#xf-go'); await confirm(True); b=await bal()
    check("…and continuing goes through (wallet goes below zero, as the app does elsewhere)",b['gcash']==-4000 and b['maya']==19000 and b['tr']==1,b)
    # ---- money set aside for jars
    await reset(); await E("state.goals=[{id:5,name:'Trip',target:9000,saved:8000,wal:'maya',due:'2099-01-01',skip:[],log:[]}];save()")
    await fill('maya','gcash',3000); await go(); await confirm(False); b=await bal()
    check("taking money that is set aside for a jar warns and can be cancelled",b['maya']==10000 and b['tr']==0,b)
    # ---- undo
    await reset(); b0=await bal(); await fill('gcash','maya',1000,20,'top'); await go()
    await pg.click('#xf-history .xf-undo'); await confirm(True); b=await bal()
    check("undo (own wallets + charge) restores every balance and removes the charge expense",b['maya']==b0['maya'] and b['gcash']==b0['gcash'] and b['exp']==b0['exp'] and b['tr']==0,(b,b0))
    await reset(); await fill('maya',None,800,'',name='Ben',payback=True); await go(); b1=await bal()
    await pg.click('#xf-history .xf-undo'); await confirm(True); b=await bal()
    check("undo (friend loan) removes the loan and gives the money back",b['maya']==10000 and b['loans']==b1['loans']-1 and b['tr']==0,b)
    await fill('maya',None,300,'',name='Dan',payback=True); await go()
    await E("state.loans[state.loans.length-1].settled=true;save()")
    await pg.click('#xf-history .xf-undo'); await pg.wait_for_timeout(400)
    check("undo is refused once the loan was settled (so nothing is lost)",(await bal())['tr']==1 and await E("document.getElementById('confirm-modal').style.display")!='flex')
    await reset(); await fill('maya',None,500,10,name='Eve'); await go()
    await E("(()=>{const i=state.expenses.findIndex(e=>e.desc==='Sent to Eve');const e=state.expenses[i];state.wallets.find(w=>w.id===e.source).balance+=e.amount;state.expenses.splice(i,1);save()})()")   # removed by hand: the app refunds it
    b1=await bal(); await pg.click('#xf-history .xf-undo'); await confirm(True); b=await bal()
    check("undo never refunds twice if you already deleted the 'Sent to' expense by hand",b['maya']==10000,b)
    # ---- safety + saved data
    await reset(); await fill('maya',None,50,'',name='x" onfocus="window.__x=1" autofocus="<b>y</b>',note='<img src=x onerror=window.__x=2>'); await go()
    check("security: names and notes with quotes or markup stay plain text",not await E("window.__x") and await E("!document.querySelector('#xf-history img,#xf-history .xf-r1 *,#xf-history .xf-r2 *')") and await E("document.querySelectorAll('#xf-history .xf-r1').length")==1)
    clean=await E("normalizeState({transfers:[{id:1,amount:'5',fee:-3,date:'soon',mode:'zzz',note:'n'.repeat(500)},{amount:0},null,'x']}).transfers")
    check("saved-data sanitiser: junk transfers are cleaned or dropped",len(clean)==1 and clean[0]['amount']==5 and clean[0]['fee']==0 and clean[0]['mode']=='own' and len(clean[0]['note'])<=80,clean)
    await E("state.hideBalances=true;renderBalances()"); await pg.click('.xf-bar .btn'); await pg.wait_for_timeout(250)
    check("hide balances: wallet balances in the picker and the history are masked",'•••' in await E("document.querySelector('#xf-from option').textContent") and await E("document.querySelectorAll('#xf-history .mv').length")>=1)
    await pg.keyboard.press('Escape'); await E("state.hideBalances=false;renderBalances()")
    dup=await E("(()=>{const c={};document.querySelectorAll('[id]').forEach(e=>c[e.id]=(c[e.id]||0)+1);return Object.entries(c).filter(([k,v])=>v>1).map(([k])=>k)})()")
    check("no duplicate ids on the page",dup==[],dup)
    await E("document.body.classList.remove('light')"); await pg.click('.xf-bar .btn'); await pg.wait_for_timeout(250)
    check("dark theme: panel still readable (has a real background)",await E("getComputedStyle(document.querySelector('.xf-sh')).backgroundColor")!='rgba(0, 0, 0, 0)')
    check("no page or console errors",not errs,errs[:3])
asyncio.run(boot.run(cb,os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))),390,844,port=9011))
print('ALL PASS' if ok else 'SOME FAILED')
