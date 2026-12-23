"""Savings jars: form, deposits, daily plan, jar contents, photo goals, edit/delete/pay out, dashboard card, persistence."""
import sys,asyncio,os,base64,io
sys.path.insert(0,os.path.dirname(__file__)); import boot
ok=True
def check(name,cond,detail=''):
    global ok; ok&=bool(cond); print(('PASS ' if cond else 'FAIL ')+name,('' if cond else detail))
PNG=base64.b64decode('iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAFUlEQVR42mP8z8Dwn4EIwDiqkL4KAcT9GO0U4BxoAAAAAElFTkSuQmCC')
async def cb(pg,errs):
    E=lambda js:pg.evaluate(js)
    try: await pg.click("text=Let's go",timeout=2000)
    except Exception: pass
    await pg.wait_for_timeout(1200)
    await E("document.getElementById('fin-pet-root').style.display='none'")   # Fin's first-visit tip floats over the lower page and would block clicks
    await E("""()=>{state.goals=[];state.goalsDone=[];state.wallets.find(w=>w.id==='maya').balance=50000;state.wallets.find(w=>w.id==='gcash').balance=1000;save();show('goals')}""")
    await pg.wait_for_timeout(500)
    # ---- add a goal through the real form, with a photo
    await pg.fill('#goal-name','Trip to Siargao'); await pg.fill('#goal-target','30000'); await pg.fill('#goal-saved','0')
    await pg.select_option('#goal-wal','maya')
    d=await E("(()=>{const x=new Date();x.setDate(x.getDate()+30);return x.toISOString().slice(0,10)})()")
    await pg.fill('#goal-due',d); await pg.fill('#goal-note','Surf trip')
    await pg.click('#goal-skip button[data-d="0"]')
    await pg.click('#gf-save'); await pg.wait_for_timeout(500)
    g=await E("state.goals[0]")
    check("form: goal saved with deadline, wallet, purpose, no-deposit day",g and g['name']=='Trip to Siargao' and g['target']==30000 and g['due']==d and g['wal']=='maya' and g['note']=='Surf trip' and g['skip']==[0] and g['saved']==0,g)
    check("form: card + jar rendered",await E("document.querySelectorAll('#goals-list .gj-card').length===1 && !!document.querySelector('#goals-list svg.gj-jar')"))
    check("form: reset after saving",await E("document.getElementById('goal-name').value===''") )
    # photo goal
    open('/tmp/p.png','wb').write(PNG)
    await pg.fill('#goal-name','New chair'); await pg.fill('#goal-target','9000')
    await pg.set_input_files('#goal-photo','/tmp/p.png'); await pg.wait_for_timeout(600)
    await pg.click('#gf-save'); await pg.wait_for_timeout(500)
    g2=await E("state.goals[1]")
    check("photo: stored as a small jpeg data URL",g2 and g2['photo'].startswith('data:image/jpeg') and len(g2['photo'])<200000,(g2 or {}).get('photo','')[:40])
    check("photo: card shows the photo instead of a jar",await E("!!document.querySelector('#goals-list .gj-photo img')"))
    # validation
    n0=await E("state.goals.length")
    await pg.fill('#goal-name',''); await pg.fill('#goal-target','100'); await pg.click('#gf-save')
    await pg.fill('#goal-name','x'); await pg.fill('#goal-target','0'); await pg.click('#gf-save')
    await pg.fill('#goal-name','x'); await pg.fill('#goal-target','-5'); await pg.click('#gf-save')
    await pg.fill('#goal-name','x'); await pg.fill('#goal-target','100')
    for i in range(7): await pg.click(f'#goal-skip button[data-d="{i}"]')
    await pg.click('#gf-save')
    check("form: empty name / zero / negative target / all 7 days skipped are rejected",await E("state.goals.length")==n0,await E("state.goals.length"))
    await E("FinJars.edit(null)")
    # ---- deposits
    gid=g['id']
    daily0=await E(f"FinJars.info(state.goals.find(x=>x.id=={gid})).daily")
    for bad in ['','0','-50']:
        await pg.fill(f'#gs-{gid}',bad); await pg.click(f'#gs-{gid} + button')
    check("deposit: empty / 0 / negative rejected",await E(f"state.goals.find(x=>x.id=={gid}).saved")==0)
    await pg.fill(f'#gs-{gid}','300'); await pg.click(f'#gs-{gid} + button'); await pg.wait_for_timeout(300)
    g=await E(f"state.goals.find(x=>x.id=={gid})")
    check("deposit: small deposit adds + logs",g['saved']==300 and len(g['log'])==1 and g['log'][0]['a']==300,g)
    await pg.fill(f'#gs-{gid}','9000'); await pg.click(f'#gs-{gid} + button'); await pg.wait_for_timeout(300)
    daily1=await E(f"FinJars.info(state.goals.find(x=>x.id=={gid})).daily")
    check("daily plan: a big deposit lowers the daily amount automatically",daily1<daily0*0.75,(daily0,daily1))
    await pg.fill(f'#gs-{gid}','999999'); await pg.click(f'#gs-{gid} + button'); await pg.wait_for_timeout(300)
    check("deposit: more than the wallet has free is blocked",await E(f"state.goals.find(x=>x.id=={gid}).saved")==9300)
    check("wallet: deposits are set aside, the wallet balance itself is unchanged",await E("state.wallets.find(w=>w.id==='maya').balance")==50000)
    # ---- jar contents
    res=await E("""()=>{const mk=(saved,log)=>({id:900+saved,name:'T',target:10000,saved,log,wal:'',skip:[]});
      const dom=h=>{const d=document.createElement('div');d.innerHTML=h;return d};
      const out={};[[0,[]],[500,[{a:100},{a:400}]],[6000,[{a:3000},{a:3000}]],[10000,[{a:5000},{a:5000}]]].forEach(([s,l])=>{const g=mk(s,l);const el=dom(FinJars._jar(g,100));
        out[s]={items:el.querySelectorAll('.it').length,bills:el.querySelectorAll('.it ellipse[rx="4.4"]').length,plant:el.querySelectorAll('.plant').length}});return out}""")
    check("jar: empty jar has nothing in it",res['0']['items']==0,res)
    check("jar: small deposits are coins only",res['500']['items']>=3 and res['500']['bills']==0,res)
    check("jar: big deposits fill with bills",res['6000']['bills']>res['6000']['items']*0.5,res)
    check("jar: a sprout grows past ~55% and a full plant at 100%",res['6000']['plant']==1 and res['10000']['plant']==1,res)
    check("jar: fuller jars hold more",res['10000']['items']>res['6000']['items']>res['500']['items'],res)
    # ---- photo size guard + reset
    n1=await E("state.goals.length")
    await E("(()=>{const need=850000-JSON.stringify(state).length+5000;state.goals.push({id:uid(),name:'big',target:100,saved:0,photo:'data:image/jpeg;base64,'+'A'.repeat(need),log:[],skip:[]})})()")
    await pg.fill('#goal-name','Another'); await pg.fill('#goal-target','500')
    await pg.set_input_files('#goal-photo',[]); await pg.set_input_files('#goal-photo','/tmp/p.png'); await pg.wait_for_timeout(700)
    check("photo guard setup: the photo was picked",await E("!document.getElementById('goal-photo-prev').hidden"))
    await pg.click('#gf-save'); await pg.wait_for_timeout(400)
    check("photo guard: a photo that would overflow the cloud document is refused",await E("state.goals.length")==n1+1 and await E("!state.goals.some(g=>g.name==='Another')"))
    await E("state.goals=state.goals.filter(g=>g.name!=='big');FinJars.pick(null);FinJars.edit(null)")
    # ---- edit
    await E(f"openEditGoal({gid})"); await pg.wait_for_timeout(300)
    check("edit: form is filled from the goal",await E("document.getElementById('goal-name').value")=='Trip to Siargao' and await E("document.getElementById('goal-wal').value")=='maya' and await E("document.getElementById('gf-save').textContent")=='Save changes')
    await pg.fill('#goal-target','35000'); await pg.click('#gf-save'); await pg.wait_for_timeout(400)
    g=await E(f"state.goals.find(x=>x.id=={gid})")
    check("edit: changes saved, deposits kept, no duplicate",g['target']==35000 and g['saved']==9300 and len(g['log'])==2 and await E("state.goals.length")==2,g)
    # ---- pay out
    bal0=await E("state.wallets.find(w=>w.id==='maya').balance"); ne=await E("state.expenses.length")
    async def confirm(): await pg.wait_for_timeout(400); await pg.click('#confirm-ok-btn')
    t=asyncio.ensure_future(confirm()); await E(f"FinJars.payout({gid})"); await t; await pg.wait_for_timeout(300)
    e=await E("state.expenses[state.expenses.length-1]")
    check("pay out: expense logged for the goal, from the right wallet",await E("state.expenses.length")==ne+1 and e['desc']=='Goal: Trip to Siargao' and e['amount']==9300 and e['source']=='maya',e)
    check("pay out: wallet reduced by exactly the saved amount",await E("state.wallets.find(w=>w.id==='maya').balance")==bal0-9300)
    check("pay out: jar closed and listed under Completed",await E("!state.goals.find(x=>x.id=="+str(gid)+")")and await E("state.goalsDone.length")==1 and await E("document.querySelector('.gj-done')?.textContent.includes('Siargao')"))
    # ---- delete
    cid=await E("state.goals[0].id")
    async def yes(): await pg.wait_for_timeout(400); await pg.click('#confirm-ok-btn')
    t=asyncio.ensure_future(yes()); await E(f"delGoal({cid})"); await t; await pg.wait_for_timeout(300)
    check("delete: goal removed, empty state shows a jar",await E("state.goals.length")==0 and await E("document.querySelectorAll('#goals-list .empty').length")==1)
    # ---- daily plan edge cases
    r=await E("""()=>{const d=n=>{const x=new Date();x.setDate(x.getDate()+n);return x.toISOString().slice(0,10)};const I=FinJars.info;
      return {noDue:I({target:100,saved:0}),late:I({target:100,saved:0,due:d(-2)}),done:I({target:100,saved:100,due:d(5)}),today:I({target:100,saved:0,due:d(0),skip:[]}),
              none:I({target:100,saved:0,due:d(3),skip:[0,1,2,3,4,5,6]}),over:I({target:100,saved:250,due:d(5)})}}""")
    check("plan: no date / past date / reached / all days skipped / over-saved",r['noDue'].get('noDue') and r['late'].get('late') and r['done'].get('done') and r['none'].get('noDays') and r['over'].get('done'),r)
    check("plan: due today still asks for the full amount today",r['today'].get('daily')==100 and r['today'].get('days')==1,r['today'])
    # ---- dashboard
    await E("show('dashboard')"); await pg.wait_for_timeout(500)
    check("dashboard: no goals -> a single 'Start a savings jar' prompt",await E("document.querySelector('#dash-goals .gj-start')!==null"))
    await E("""()=>{const d=n=>{const x=new Date();x.setDate(x.getDate()+n);return x.toISOString().slice(0,10)};state.goals=[{id:uid(),name:'Rainy day',target:5000,saved:200,wal:'gcash',due:d(30),skip:[],log:[{t:'x',a:200}]}];save();renderDash()}""".replace("()=>{","(()=>{",1)+")()")
    await pg.wait_for_timeout(400)
    check("dashboard: the jar sits on a shelf with its name and a New jar slot",await E("document.querySelectorAll('#dash-goals .gj-shelf .gj-slot').length")==2 and await E("!!document.querySelector('#dash-goals .gj-plank')") and await E("document.querySelector('.gj-slot .gj-slot-n').textContent")=='Rainy day')
    check("dashboard: More button is at the bottom right and opens Goals",await E("(()=>{const m=document.querySelector('.gj-more');return !!m&&getComputedStyle(m.parentElement).display==='flex'&&m.getBoundingClientRect().left>document.querySelector('.gj-sub').getBoundingClientRect().left})()"))
    await pg.click('.gj-slot:not(.gj-slot-new)'); await pg.wait_for_timeout(350)
    check("tap a jar: its panel opens with plan, deposit box and the right focus",await E("!document.getElementById('gj-ov').hidden && document.getElementById('gj-sh-t').textContent==='Rainy day' && document.activeElement.classList.contains('gj-x')"))
    await pg.fill('#gj-sh-in','100'); await pg.click('.gj-sh .btn-primary'); await pg.wait_for_timeout(400)
    check("panel deposit works and the panel + shelf refresh",await E("state.goals[0].saved")==300 and 'P300' in (await E("document.querySelector('.gj-sh .goal-saved').textContent")).replace('\u20b1','P').replace(',',''))
    await pg.fill('#gj-sh-in','5000'); await pg.click('.gj-sh .btn-primary'); await pg.wait_for_timeout(300)
    check("panel deposit above the wallet's free money is blocked",await E("state.goals[0].saved")==300)
    await pg.keyboard.press('Escape'); await pg.wait_for_timeout(250)
    check("Escape closes the panel and gives focus back to the jar",await E("document.getElementById('gj-ov').hidden") and await E("document.activeElement.classList.contains('gj-slot')"))
    await pg.click('.gj-slot:not(.gj-slot-new)'); await pg.click('.gj-ov',position={'x':5,'y':5}); await pg.wait_for_timeout(250)
    check("tapping outside the panel closes it",await E("document.getElementById('gj-ov').hidden"))
    await pg.click('.gj-slot-new'); await pg.wait_for_timeout(500)
    check("empty slot opens the add-goal form",await E("document.getElementById('goals').classList.contains('active') && document.activeElement.id==='goal-name'"))
    await E("""(()=>{const d=new Date();d.setDate(d.getDate()+20);const s=d.toISOString().slice(0,10);for(let i=0;i<9;i++)state.goals.push({id:uid(),name:'J'+i,target:1000,saved:100,wal:'',due:s,skip:[],log:[]});save();show('dashboard');renderDash()})()""")
    await pg.wait_for_timeout(300)
    check("dashboard: more than 8 jars -> 8 on the shelves and '+N more'",await E("document.querySelectorAll('#dash-goals .gj-slot:not(.gj-slot-new)').length")==8 and '+2 more' in await E("document.querySelector('.gj-more').textContent"))
    await E("state.goals=state.goals.slice(0,1);save();renderDash()")
    await E("show('goals')"); await pg.wait_for_timeout(300)
    dup=await E("(()=>{const c={};document.querySelectorAll('[id]').forEach(e=>c[e.id]=(c[e.id]||0)+1);return Object.entries(c).filter(([k,v])=>v>1).map(([k])=>k)})()")
    check("no duplicate ids when the same jar is drawn on the dashboard and the Goals page",dup==[],dup)
    # ---- persistence + sanitiser
    raw=await E("JSON.parse(localStorage.getItem('kwentadoV1'))")
    back=await E("normalizeState(JSON.parse(localStorage.getItem('kwentadoV1')))")
    check("persistence: the saved goal is in storage and comes back intact when loaded",raw['goals'][0]['saved']==300 and raw['goals'][0]['name']=='Rainy day' and back['goals'][0]['saved']==300 and back['goals'][0]['wal']=='gcash' and back['goals'][0]['due'],raw['goals'])
    bad=await E("""()=>{const s=normalizeState({goals:[{id:5,name:'a',target:'100',saved:'20',skip:['x',9,'3'],log:[{a:-1},{a:'5',t:7},null],due:'tomorrow',wal:42,photo:'javascript:alert(1)'}],goalsDone:'nope'});return s}""")
    g=bad['goals'][0]
    check("sanitiser: junk goal fields are cleaned (skip days, log, due, wallet, photo)",g['skip']==[3] and g['log']==[{'t':'7','a':5}] and g['due']=='' and g['wal']=='' and g['photo']=='' and bad['goalsDone']==[],g)
    # ---- dark theme + jar markup safety
    await E("""()=>{state.goals=[{id:777,name:'<img src=x onerror=window.__xss=1>',target:100,saved:50,log:[],skip:[]}];save();show('goals')}""".replace("()=>{","(()=>{",1)+")()")
    await pg.wait_for_timeout(500)
    check("security: goal names are escaped everywhere (no injected markup)",await E("!window.__xss && !document.querySelector('#goals-list img[src=x]') && !document.querySelector('#goals-list svg img')"))
    await E("document.body.classList.remove('light')") ; await pg.wait_for_timeout(300)
    check("dark theme: jar still renders",await E("document.querySelectorAll('#goals-list svg.gj-jar').length")==1)
    # ---- the three audit findings
    await E("(()=>{state.wallets.find(w=>w.id==='gcash').balance=500;state.goals=[{id:41,name:'Held',target:5000,saved:2000,wal:'gcash',due:'2099-01-01',skip:[],log:[]}];save();show('goals')})()")
    await pg.wait_for_timeout(400)
    check("shortfall: a jar says so when its wallet holds less than the jars hold",'short' in await E("document.querySelector('#goals-list .gj-plan.warn')?.textContent||''"))
    msg=[]
    async def watch():
        await pg.wait_for_timeout(400); msg.append(await pg.evaluate("document.getElementById('confirm-msg')?.textContent||document.querySelector('.confirm-box, #confirm-modal')?.textContent||''")); await pg.click('#confirm-cancel-btn') if await pg.query_selector('#confirm-cancel-btn') else await pg.keyboard.press('Escape')
    t2=asyncio.ensure_future(watch()); await E("FinJars.payout(41)"); await t2
    check("pay out: warns before taking a wallet negative, and nothing changes if you cancel",'only has' in msg[0] and await E("state.wallets.find(w=>w.id==='gcash').balance")==500 and await E("state.goals.length")==1,msg)
    await E("state.hideBalances=true;document.body.classList.add('nums-hidden');renderGoals();renderDash()")
    check("hide balances: jar amounts are blanked like the rest of the app",await E("(()=>{const q=s=>[...document.querySelectorAll(s)];return q('#goals-list .goal-saved .mv').length>0&&q('#goals-list .gj-plan .mv').length>0&&getComputedStyle(q('#goals-list .goal-saved .mv')[0]).webkitTextFillColor==='rgba(0, 0, 0, 0)'})()"))
    await E("state.hideBalances=false;document.body.classList.remove('nums-hidden')")
    await E("(()=>{state.goals=[{id:61,name:'x\" onfocus=\"window.__q=1\" autofocus=\" y',target:100,saved:50,wal:'',due:'2099-01-01',skip:[],log:[]}];save();show('goals');renderDash()})()")
    await pg.wait_for_timeout(600)
    check("security: a goal name with quote marks cannot break out of an attribute",await E("!window.__q && ![...document.querySelectorAll('#goals-list *, #dash-goals *')].some(e=>e.hasAttribute('onfocus')||e.hasAttribute('autofocus'))") and await E("document.querySelectorAll('#goals-list .gj-card').length")==1)
    # ---- the free-plan limit rolls a save back: the form must keep what was typed
    await E("state.goals=[];save();show('goals');FinJars.edit(null)"); await pg.wait_for_timeout(300)
    await pg.fill('#goal-name','Dream house'); await pg.fill('#goal-target','900000000')
    await pg.click('#gf-save'); await pg.wait_for_timeout(900)
    check("plan limit: an over-limit goal is not kept, the paywall appears, and the form keeps what you typed",await E("state.goals.length")==0 and await E("!!document.querySelector('.vp-back')") and await E("document.getElementById('goal-name').value")=='Dream house')
    check("no page or console errors",not errs,errs[:3])
asyncio.run(boot.run(cb,os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))),390,844,port=8811))
print('ALL PASS' if ok else 'SOME FAILED')
