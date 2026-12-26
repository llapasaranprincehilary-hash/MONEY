"""Every Edit in the app opens an editor you can actually see (from the bottom of the page), and no control is stuck under Fin's avatar."""
import sys,asyncio,os
sys.path.insert(0,os.path.dirname(__file__)); import boot
ok=True
def check(name,cond,detail=''):
    global ok; ok&=bool(cond); print(('PASS ' if cond else 'FAIL ')+name,('' if cond else detail))
ON="""()=>{const out=[];document.querySelectorAll('input,select,textarea').forEach(e=>{const cs=getComputedStyle(e);if(cs.display==='none'||cs.visibility==='hidden'||e.type==='hidden'||e.type==='file')return;const r=e.getBoundingClientRect();if(r.width<4||r.height<4||r.bottom<0||r.top>innerHeight||r.right<0||r.left>innerWidth)return;const t=document.elementFromPoint(Math.min(innerWidth-1,Math.max(0,r.x+r.width/2)),Math.min(innerHeight-1,Math.max(0,r.y+Math.min(r.height/2,10))));if(t===e||e.contains(t))out.push(e.id||e.name||e.type)});return out}"""
COVER="""()=>{const fin=document.querySelector('.fin-avatar-wrap');if(!fin)return [];const f=fin.getBoundingClientRect(),out=[];
  document.querySelectorAll('button,a[href],input,select,textarea,[role=button]').forEach(e=>{const cs=getComputedStyle(e);if(cs.display==='none'||cs.visibility==='hidden'||e.disabled||e.closest('[hidden]')||e.closest('.fin-pet-root,.fin-avatar-wrap'))return;const r=e.getBoundingClientRect();if(r.width<8||r.height<8)return;
    const cx=r.x+r.width/2,cy=r.y+r.height/2;if(cx<0||cy<0||cx>innerWidth||cy>innerHeight)return;if(!(cx>f.left-4&&cx<f.right+4&&cy>f.top-4&&cy<f.bottom+4))return;const t=document.elementFromPoint(cx,cy);if(t&&(t===e||e.contains(t)))return;out.push((e.id||e.className||e.tagName).toString().slice(0,40))});return out}"""
async def cb(pg,errs):
    E=pg.evaluate
    try: await pg.click("text=Let's go",timeout=2000)
    except Exception: pass
    await pg.wait_for_timeout(1300)
    await E("(()=>{state.goals=[{id:91,name:'Trip',target:5000,saved:500,wal:'maya',due:'2099-01-01',skip:[],log:[]}];save()})()")
    ids=await E("({exp:state.expenses[0].id,inc:state.income[0].id,loan:state.loans[0].id})")
    async def dismiss():
        try: await pg.click('button:has-text("Got it")',timeout=400)
        except Exception: pass
    async def fromBottom(page):
        await E(f"show('{page}')"); await pg.wait_for_timeout(450); await dismiss(); await E("window.scrollTo(0,document.body.scrollHeight)"); await pg.wait_for_timeout(200)
    for name,js,page in [('expense',f"openEditExpense({ids['exp']})",'expenses'),('income',f"openEditIncome({ids['inc']})",'income'),('loan',f"openEditLoan({ids['loan']})",'loans'),('jar',"openEditGoal(91)",'goals')]:
        await fromBottom(page); await E(js); await pg.wait_for_timeout(700)
        vis=await E(ON); check(f"{name}: Edit opens an editor you can see, even from the bottom of the page",len(vis)>=2,vis)
        await E("document.querySelectorAll('[id$=-modal]').forEach(m=>{if(m.id!=='confirm-modal')m.style.display='none'});FinJars.closeEdit(true);window.scrollTo(0,0)")
    await E("show('balances')"); await pg.wait_for_timeout(450); await dismiss()
    m=pg.locator('.wc-more').first; await m.evaluate("e=>e.scrollIntoView({block:'center'})"); await pg.wait_for_timeout(250); await m.click(); await pg.wait_for_timeout(250)
    await pg.click('#wc-menu button:has-text("Edit")'); await pg.wait_for_timeout(700)
    vis=await E(ON); check("wallet: Edit opens an editor you can see",len(vis)>=2,vis); await E("closeWalModal()")
    await E("show('dashboard')"); await pg.wait_for_timeout(600); await dismiss()
    await E("(()=>{const n=new Date();state.income[0].month=MONTH_ORDER[n.getMonth()];state.income[0].year=n.getFullYear();state.bills=[{id:'b1',name:'Rent',amount:5000,day:20,cat:'other-exp'}];save();renderDash()})()"); await pg.wait_for_timeout(500)
    b=pg.locator('[data-bl-edit]').first; await b.evaluate("e=>e.scrollIntoView({block:'center'})"); await pg.wait_for_timeout(250); await b.click(); await pg.wait_for_timeout(700)
    vis=await E(ON); check("bill: Edit opens an editor you can see",len(vis)>=2,vis)
    await E("document.querySelectorAll('[class*=bl-ov],[id^=bl-sheet],[class*=bl-sheet]').forEach(e=>e.remove())")
    for page in ['dashboard','income','learn','balances','expenses','loans','goals','settings','export']:
        await fromBottom(page); stuck=await E(COVER); check(f"{page}: nothing is stuck under Fin's avatar at the bottom of the page",stuck==[],stuck)
    check("no page or console errors",not errs,errs[:3])
asyncio.run(boot.run(cb,os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))),390,844,port=8991))
print('ALL PASS' if ok else 'SOME FAILED')
