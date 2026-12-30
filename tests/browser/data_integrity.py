"""Data management: unique numeric ids everywhere, backup/restore round trip, wallet removal, orphan edits, money conservation."""
import sys,asyncio,os,json
sys.path.insert(0,os.path.dirname(__file__)); import boot
ok=True
def check(name,cond,detail=''):
    global ok; ok&=bool(cond); print(('PASS ' if cond else 'FAIL ')+name,('' if cond else detail))
async def cb(pg,errs):
    E=pg.evaluate
    try: await pg.click("text=Let's go",timeout=2000)
    except Exception: pass
    await pg.wait_for_timeout(1300)
    # ---- ids
    r=await E("""()=>{const raw={nextId:3,wallets:[{id:'w',label:'W',balance:1}],expenses:[{id:40,desc:'a',amount:1,cat:'food',date:'2026-12-01',source:'w'},{id:40,desc:'dup',amount:2,cat:'food',date:'2026-12-01',source:'w'},{desc:'noid',amount:3,cat:'food',date:'2026-12-01',source:'w'}],income:[],loans:[],bills:[],
        goals:[{id:7,name:'a',target:10,saved:1},{id:7,name:'dup',target:10,saved:1}],goalsDone:[{id:'9',name:'x',amount:1},{name:'noid',amount:2}],
        transfers:[{id:5,amount:10,from:'w'},{id:5,amount:20,from:'w'},{amount:30,from:'w'},{id:'12',amount:40,from:'w'}]};
      const n=normalizeState(raw),ids=k=>n[k].map(x=>x.id),all=[].concat(ids('expenses'),ids('goals'),ids('goalsDone'),ids('transfers'));
      return {allNumbers:all.every(i=>typeof i==='number'),unique:['expenses','goals','goalsDone','transfers'].every(k=>new Set(ids(k)).size===ids(k).length),counterAbove:n.nextId>=Math.max.apply(null,all)}}""")
    check("ids: missing, duplicate and text ids are repaired into unique numbers in every collection, and the counter stays above them",r['allNumbers'] and r['unique'] and r['counterAbove'],r)
    check("ids: new ids never collide with existing ones",await E("(()=>{const have=new Set([].concat(state.expenses,state.income,state.loans,state.goals).map(x=>x.id));for(let i=0;i<200;i++){if(have.has(uid()))return false}return true})()"))
    # ---- backup round trip
    d=await E("""()=>{state.goals=[{id:uid(),name:'Trip',target:5000,saved:500,wal:'maya',due:'2099-01-01',skip:[0,6],note:'n',photo:'data:image/jpeg;base64,AAAA',log:[{t:'2026-12-01',a:500}]}];
      state.goalsDone=[{id:uid(),name:'Old',amount:100,target:100,date:today(),wal:'maya',note:''}];
      state.transfers=[{id:uid(),date:today(),mode:'own',from:'maya',fromLabel:'Maya',to:'gcash',toLabel:'GCash',amount:200,fee:10,inside:false,note:'x',payback:false}];
      const before=JSON.parse(JSON.stringify(state));replaceState(JSON.parse(JSON.stringify(state)));const after=JSON.parse(JSON.stringify(state));
      return Object.keys(before).filter(k=>JSON.stringify(before[k])!==JSON.stringify(after[k]))}""")
    check("backup & restore: a full round trip changes nothing (wallets, expenses, income, loans, bills, jars, transfers)",d==[],d)
    # ---- wallet removal
    r=await E("""()=>{const w=id=>state.wallets.find(x=>x.id===id);w('gcash').balance=5000;
      state.expenses.push({id:uid(),desc:'On gcash',amount:100,cat:'food',date:today(),source:'gcash'});
      state.goals=[{id:uid(),name:'Trip',target:5000,saved:500,wal:'gcash',due:'2099-01-01',skip:[],log:[]}];
      removeWallet('gcash');const e=state.expenses.find(x=>x.desc==='On gcash');
      try{renderBalances();renderDash();renderExpenses();renderGoals();renderLoans();renderIncome()}catch(x){return {err:String(x)}}
      return {src:e.source,goalWal:state.goals[0].wal,walletGone:!state.wallets.some(x=>x.id==='gcash')}}""")
    check("removing a wallet: its expenses keep the wallet's name, its jars are un-tied, nothing crashes",r.get('src')=='GCash' and r.get('goalWal')=='' and r.get('walletGone'),r)
    # ---- editing an expense whose wallet is gone must not charge another wallet
    r=await E("""()=>{const snap=()=>state.wallets.map(w=>w.id+':'+w.balance).join();
      state.expenses.push({id:uid(),desc:'Old lunch',amount:250,cat:'food',date:today(),source:'cash-that-was-removed'});const e=state.expenses[state.expenses.length-1];
      const b=snap();openEditExpense(e.id);document.getElementById('edit-exp-desc').value='Old lunch (fixed typo)';saveEditExpense();
      return {same:snap()===b,source:e.source,desc:e.desc,opt:document.getElementById('edit-exp-source').innerHTML.includes('removed wallet')}}""")
    check("editing an expense whose wallet is gone changes no wallet balance and keeps its source",r['same'] and r['source']=='cash-that-was-removed' and r['desc'].endswith('typo)'),r)
    # ---- expense add / edit / delete keep wallets exact
    r=await E("""()=>{const w=id=>state.wallets.find(x=>x.id===id),b0=w('maya').balance,g0=w('mari').balance;
      state.expenses.push({id:uid(),desc:'t',amount:100,cat:'food',date:today(),source:'maya'});deductWalletBalance('maya',100);const e=state.expenses[state.expenses.length-1];
      openEditExpense(e.id);document.getElementById('edit-exp-amount').value='160';saveEditExpense();const afterEdit=w('maya').balance-b0;
      openEditExpense(e.id);document.getElementById('edit-exp-source').value='mari';saveEditExpense();
      return {afterEdit,mayaBack:w('maya').balance-b0,mariCharged:w('mari').balance-g0}}""")
    check("expense edits: changing the amount applies only the difference; moving it to another wallet refunds the old one and charges the new one exactly",r['afterEdit']==-160 and r['mayaBack']==0 and r['mariCharged']==-160,r)
    # ---- randomized money-conservation: many transfers, undone in random order, must return to the exact start
    await E("""(()=>{state.wallets.forEach(w=>w.balance=30000);state.transfers=[];state.goals=[];state.hideBalances=false;save();show('balances')})()""")
    await pg.wait_for_timeout(400)
    snap0=await E("({b:state.wallets.map(w=>w.id+':'+w.balance).join(),e:state.expenses.length,l:state.loans.length,t:state.wallets.reduce((a,w)=>a+w.balance,0)})")
    import random; random.seed(2026)
    ids=[w['id'] for w in await E("state.wallets.map(w=>({id:w.id}))")]
    for i in range(40):
        frm=random.choice(ids); to=random.choice([x for x in ids if x!=frm]); amt=random.choice([10,99.5,250,500,1234.56]); fee=random.choice([0,0,5,12.5,20]); inside=random.random()<.4; friend=random.random()<.4; pay=random.random()<.5
        if inside and fee>=amt: inside=False
        await E(f"""(async()=>{{FinTransfer.open();const s=(i,v)=>{{document.getElementById(i).value=v}};s('xf-from','{frm}');document.getElementById('xf-from').dispatchEvent(new Event('change'));s('xf-to','{to}');s('xf-amount','{amt}');s('xf-fee','{fee}');s('xf-mode','{'inside' if inside and not friend else 'top'}');
          if({str(friend).lower()}){{FinTransfer.mode('friend');s('xf-name','F{i}');document.getElementById('xf-payback').checked={str(pay).lower()}}}
          await FinTransfer.submit()}})()""")
        await pg.wait_for_timeout(60)
        try: await pg.click('#confirm-ok-btn',timeout=150)
        except Exception: pass
    n=await E("state.transfers.length")
    check("stress: 40 random transfers (own/friend, fee on top/inside, loans) were all recorded",n==40,n)
    mid=await E("state.wallets.reduce((a,w)=>a+w.balance,0)")
    ids_t=await E("state.transfers.map(t=>t.id)"); random.shuffle(ids_t)
    for tid in ids_t:
        fut=asyncio.ensure_future(E(f"FinTransfer.undo({tid})"))
        await pg.wait_for_selector('#confirm-ok-btn',state='visible',timeout=4000); await pg.click('#confirm-ok-btn'); await fut
    snap1=await E("({b:state.wallets.map(w=>w.id+':'+w.balance).join(),e:state.expenses.length,l:state.loans.length,t:state.wallets.reduce((a,w)=>a+w.balance,0),tr:state.transfers.length})")
    check("stress: undoing all 40 in random order restores every wallet, expense and loan exactly",snap1['b']==snap0['b'] and snap1['e']==snap0['e'] and snap1['l']==snap0['l'] and snap1['tr']==0,(snap0,snap1))
    check("stress: money was only ever lost to charges (never created or vanished)",mid<=snap0['t'] and snap1['t']==snap0['t'],(snap0['t'],mid,snap1['t']))
    # ---- transfers with a removed wallet cannot be undone half-way
    r=await E("""()=>{state.transfers=[];const w=state.wallets;const a=w[0].id,b=w[1].id;state.transfers.push({id:uid(),date:today(),mode:'own',from:a,fromLabel:'A',to:b,toLabel:'B',amount:5,fee:0,inside:false,note:'',payback:false});
      state.wallets=state.wallets.filter(x=>x.id!==b);save();return state.transfers.length}""")
    await E("FinTransfer.undo(state.transfers[0].id)"); await pg.wait_for_timeout(400)
    check("undo is refused when a wallet in the transfer was removed (no half-undo)",await E("state.transfers.length")==1 and await E("document.getElementById('confirm-modal').style.display")!='flex')
    check("no page or console errors",not errs,errs[:3])
asyncio.run(boot.run(cb,os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))),390,844,port=9101))
print('ALL PASS' if ok else 'SOME FAILED')
