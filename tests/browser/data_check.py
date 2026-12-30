"""Check my data: read-only health report. Quiet on healthy data, specific about real problems, never changes anything."""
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
    await E("show('settings')"); await pg.wait_for_timeout(500)
    try: await pg.click('button:has-text("Got it")',timeout=400)
    except Exception: pass
    await E("openSetPanel('data')"); await pg.wait_for_timeout(350)
    await E("document.querySelector('[onclick^=\"FinDataCheck.open\"]').scrollIntoView({block:'center'})"); await pg.wait_for_timeout(250)
    check("Settings has a 'Check my data' row",await E("!!document.querySelector('[onclick^=\"FinDataCheck.open\"]')"))
    snap0=await E("JSON.stringify(state)")
    await pg.click('[onclick^="FinDataCheck.open"]'); await pg.wait_for_timeout(350)
    r=await E("({sum:document.getElementById('dc-sum').textContent,bad:document.querySelectorAll('.dc-warn,.dc-bad').length,rows:document.querySelectorAll('.dc-row').length,open:!document.getElementById('dc-ov').hidden,focus:document.activeElement.textContent.trim()})")
    check("healthy data: reports 'All clear' with no warnings",r['bad']==0 and r['sum'].startswith('All clear') and r['rows']>=7 and r['open'],r)
    check("checking never changes your data",await E("JSON.stringify(state)")==snap0)
    await pg.keyboard.press('Escape'); await pg.wait_for_timeout(250)
    check("Escape closes it and focus returns to the Check button",await E("document.getElementById('dc-ov').hidden") and await E("document.activeElement.textContent.trim()")=='Check')
    # ---- damaged data
    await E("""(()=>{const w=id=>state.wallets.find(x=>x.id===id);const d=today();
      state.expenses.push({id:uid(),desc:'Coffee',amount:120,cat:'food',date:d,source:'maya'},{id:uid(),desc:'Coffee',amount:120,cat:'food',date:d,source:'maya'});
      state.expenses.push({id:uid(),desc:'Broken',amount:-5,cat:'food',date:'not-a-date',source:'maya'});
      state.expenses.push({id:uid(),desc:'Ghost wallet',amount:50,cat:'food',date:d,source:'zz_removed'});
      w('gcash').balance=-300;w('maya').balance=100;
      state.goals=[{id:uid(),name:'Trip',target:9000,saved:4000,wal:'maya',due:'2099-01-01',skip:[],log:[]}];
      const f=new Date();f.setDate(f.getDate()+30);state.expenses.push({id:uid(),desc:'Future',amount:10,cat:'food',date:today(f),source:'maya'});
      state.goals.push({id:uid(),name:'Photo',target:100,saved:1,wal:'',due:'',skip:[],log:[],photo:'data:image/jpeg;base64,'+'A'.repeat(700000)});
      state.nextId=state.nextId})()""")
    snap1=await E("JSON.stringify(state)")
    await E("FinDataCheck.open()"); await pg.wait_for_timeout(350)
    txt=await E("document.getElementById('dc-list').textContent")
    check("finds the double entry (and says which)",'2× “Coffee”' in txt,txt[:200])
    check("finds the unusable amount/date",await E("document.querySelector('.dc-bad .dc-t')?.textContent.startsWith('Amounts and dates')"))
    check("finds the wallet below zero and the jar the wallet no longer covers",'GCash is at' in txt and 'jars count on' in txt)
    check("notes the entry pointing at a removed wallet and the future date",'no longer exists' in txt and 'dated more than 2 days' in txt)
    check("warns when storage is nearly full",'Remove jar photos' in txt)
    check("summary counts what needs a look",await E("document.getElementById('dc-sum').className")=='dc-sum warn' and 'to look at' in await E("document.getElementById('dc-sum').textContent"))
    check("still read-only with damaged data",await E("JSON.stringify(state)")==snap1)
    check("hide balances: amounts in the report are masked",(await E("(state.hideBalances=true,FinDataCheck.open(),document.getElementById('dc-list').textContent)")).count('•••')>=2)
    await E("state.hideBalances=false;FinDataCheck.close(true)")
    dup=await E("(()=>{const c={};document.querySelectorAll('[id]').forEach(e=>c[e.id]=(c[e.id]||0)+1);return Object.entries(c).filter(([k,v])=>v>1).map(([k])=>k)})()")
    check("no duplicate ids on the page",dup==[],dup)
    check("no page or console errors",not errs,errs[:3])
asyncio.run(boot.run(cb,os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))),390,844,port=9121))
print('ALL PASS' if ok else 'SOME FAILED')
