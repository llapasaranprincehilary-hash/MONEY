"""Top card: 'You can spend today' from the monthly budget (or this month's money when no budget is set)."""
import sys,asyncio,os,re
sys.path.insert(0,os.path.dirname(__file__)); import boot
ok=True
def check(name,cond,detail=''):
    global ok; ok&=bool(cond); print(('PASS ' if cond else 'FAIL ')+name,('' if cond else detail))
SET="""(a)=>{const n=new Date(),pad=x=>String(x).padStart(2,'0'),ym=n.getFullYear()+'-'+pad(n.getMonth()+1)+'-';
  state.budgetLimit=a.budget;state.goals=a.goals||[];
  state.expenses=[];if(a.before&&n.getDate()>1)state.expenses.push({id:uid(),desc:'earlier',amount:a.before,cat:'other-exp',date:ym+'01',source:''});
  if(a.today)state.expenses.push({id:uid(),desc:'today',amount:a.today,cat:'other-exp',date:ym+pad(n.getDate()),source:''});
  if(a.noIncome)state.income=[];save();show('dashboard');renderDash();
  const last=new Date(n.getFullYear(),n.getMonth()+1,0).getDate();return {day:n.getDate(),daysLeftInclToday:last-n.getDate()+1,hasEarlier:n.getDate()>1}}"""
def num(t): return float(re.sub(r'[^\d.]','',t))
async def cb(pg,errs):
    E=lambda js,a=None:pg.evaluate(js,a) if a is not None else pg.evaluate(js)
    try: await pg.click("text=Let's go",timeout=2000)
    except Exception: pass
    await pg.wait_for_timeout(1300)
    # A: budget, some spent earlier, some today
    m=await E(SET,{'budget':31000,'before':4000,'today':200})
    before=4000 if m['hasEarlier'] else 0
    ub=await E("FinBills.unpaid()")   # unpaid bills are held back from the allowance (bills first)
    pool=31000-before-ub; per=pool/m['daysLeftInclToday']; left=per-200
    t=await E("document.querySelector('.hs-today .ht-v')?.textContent||''"); of=await E("document.querySelector('.ht-of')?.textContent||''")
    check("budget: shows what you can still spend today",abs(num(t)-left)<1.01 and abs(num(of)-per)<1.01,(t,of,left,per))
    check("budget: says it comes from the monthly budget",'budget' in await E("document.querySelector('.ht-foot span').textContent"))
    w=await E("document.querySelector('.ht-bar i').style.width"); check("budget: bar shows today's spend vs allowance",abs(float(w[:-1])-round(200/per*100))<=1,w)
    # B: spending today more than the allowance
    await E(SET,{'budget':31000,'before':0,'today':40000})
    check("overspent today: says so, in red",'Over today' in await E("document.querySelector('.ht-k').textContent") and await E("!!document.querySelector('.ht-v.neg')"))
    check("budget: with bills still unpaid, the allowance is smaller and the footer says why",ub>0 and 'bills' in await E("document.querySelector('.ht-foot span').textContent"),ub)
    await E(SET,{'budget':31000,'before':4000,'today':200})
    await E("state.bills&&state.bills.forEach(b=>{b.paid=b.paid||{}});1")
    # (all bills paid -> nothing is held back and the footer does not mention bills)
    paid=await E("(()=>{const o=FinBills.unpaid;FinBills.unpaid=()=>0;renderDash();const t=document.querySelector('.ht-foot span').textContent;FinBills.unpaid=o;renderDash();return t})()")
    check("budget: no unpaid bills -> footer does not mention bills",'bills' not in paid,paid)
    # C: month budget already blown
    await E(SET,{'budget':100,'before':500,'today':50})
    check("over budget: shows how far over and offers to adjust",'budget' in (await E("document.querySelector('.hs-today.over .ht-k')?.textContent||''")) and 'Adjust' in await E("document.querySelector('.hs-today.over .hs-link')?.textContent||''"))
    # D: no budget, income present -> falls back to this month's money
    await E(SET,{'budget':0,'before':0,'today':0})
    k=await E("document.querySelector('.hs-today')?.textContent||''")
    check("no budget: uses this month's money and offers to set a budget",("month" in k) and 'Set budget' in k,k)
    # E: no budget, no income -> nothing to base it on, row hidden
    await E(SET,{'budget':0,'before':0,'today':0,'noIncome':True})
    check("nothing to base it on: row is hidden (no empty box)",await E("!document.querySelector('.hs-today')"))
    # F: jars add their daily amount; Adjust opens the budget page
    await E(SET,{'budget':31000,'before':0,'today':0,'goals':[{'id':901,'name':'Trip','target':9000,'saved':0,'wal':'','due':None,'skip':[],'log':[]}]})
    await E("(()=>{const d=new Date();d.setDate(d.getDate()+30);state.goals[0].due=d.toISOString().slice(0,10);save();renderDash()})()")
    check("with a jar: footer also shows the daily amount going to goals",'to goals' in await E("document.querySelector('.ht-foot span').textContent"))
    await pg.click('.hs-today .hs-link'); await pg.wait_for_timeout(400)
    check("Adjust opens the Goals & Budget page",await E("document.getElementById('goals').classList.contains('active')"))
    check("no page or console errors",not errs,errs[:3])
asyncio.run(boot.run(cb,os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))),390,844,port=8831))
print('ALL PASS' if ok else 'SOME FAILED')
