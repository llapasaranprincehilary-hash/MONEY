"""Jar layout on real screen sizes: cards stay usable (not crushed on laptops), nothing spills out, labels/dates read well,
jars come first on the Goals page, and the dashboard 'More' link is a comfortable tap target."""
import sys, asyncio, re
from pathlib import Path
ROOT=str(Path(__file__).resolve().parents[2]); sys.path.insert(0,str(Path(__file__).resolve().parent))
import boot
ok=True
SEED="""async()=>{const W=state.wallets,d=(n)=>{const t=new Date();t.setDate(t.getDate()+n);return t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0')};
  state.goals=[
   {id:uid(),name:'Trip to Siargao with the whole family',target:25000,saved:4200,note:'',due:d(240),wal:W[0].id,skip:[0],log:[{t:today(),a:4200}],photo:''},
   {id:uid(),name:'Birthday party',target:8000,saved:6100,note:'August',due:d(60),wal:W[1].id,skip:[],log:[{t:today(),a:6100}],photo:''},
   {id:uid(),name:'Emergency fund',target:3000,saved:3000,note:'',due:'',wal:'',skip:[],log:[],photo:''},
   {id:uid(),name:'New phone',target:30000,saved:120,note:'',due:'',wal:'',skip:[],log:[{t:today(),a:120}],photo:''}];
  save();renderAfterGoal();}"""
CARDS="""()=>[...document.querySelectorAll('#goals-list .goal-card')].map(c=>{const r=c.getBoundingClientRect(),inp=c.querySelector('.gj-act input'),add=c.querySelector('.gj-act .btn'),pay=c.querySelector('.gj-pay');
  const spill=[...c.querySelectorAll('*')].filter(e=>{const b=e.getBoundingClientRect(),cs=getComputedStyle(e);return b.width>0&&cs.display!=='none'&&!e.closest('svg')&&(b.right>r.right+1||b.left<r.left-1)}).length;
  return {w:Math.round(r.width),inp:inp?Math.round(inp.getBoundingClientRect().width):0,add:add?Math.round(add.getBoundingClientRect().width):0,payH:pay?Math.round(pay.getBoundingClientRect().height):0,spill,
    label:[...c.querySelectorAll('svg text')].map(t=>t.textContent).join('|'),meta:(c.querySelector('.goal-meta')||{}).textContent||''}})"""
async def cb(pg, errs):
    global ok
    def check(name,cond,detail=''):
        global ok; ok&=bool(cond); print(('PASS ' if cond else 'FAIL ')+name,('' if cond else detail))
    await pg.evaluate("localStorage.setItem('finPetSettings',JSON.stringify({frequency:'quiet'}))"); await pg.wait_for_timeout(600)
    try: await pg.click("text=Let's go")
    except Exception: pass
    await pg.wait_for_timeout(1200); await pg.evaluate("document.getElementById('fin-pet-root').style.display='none'")
    await pg.evaluate(SEED); await pg.wait_for_timeout(400)
    await pg.evaluate("show('goals')"); await pg.wait_for_timeout(1300)
    cs=await pg.evaluate(CARDS); vw=await pg.evaluate("innerWidth")
    check("every jar card is wide enough to use (>= 300px)",all(c['w']>=300 for c in cs),[c['w'] for c in cs])
    check("amount box and Add button are never crushed",all(c['inp']>=60 and c['add']>=50 for c in cs),[(c['inp'],c['add']) for c in cs])
    check("nothing spills out of a card",all(c['spill']==0 for c in cs),[c['spill'] for c in cs])
    check("no horizontal scrolling on the page",not await pg.evaluate("document.documentElement.scrollWidth>innerWidth+1"))
    check("every jar has a visible label (never blank)",all(c['label'].strip() for c in cs),[c['label'] for c in cs])
    check("jar labels break on whole words (no 'TRIP TO S')",any(l=='TRIP TO' or l.startswith('TRIP TO|') or '|TRIP TO|' in '|'+l+'|' for l in [c['label'] for c in cs]) and not any('TRIP TO S' in c['label'] for c in cs),[c['label'] for c in cs])
    check("dates read as 'Feb 19, 2027' (not 02/19/27)",any(re.search(r'by [A-Z][a-z]{2} \d{1,2}, \d{4}',c['meta']) for c in cs) and not any(re.search(r'\d\d/\d\d/\d\d',c['meta']) for c in cs),[c['meta'] for c in cs])
    ys=await pg.evaluate("(()=>{const y=s=>document.querySelector(s).getBoundingClientRect().top;return {jars:y('#goals-list'),budget:y('[data-tour=budget-card]'),form:y('#goal-form-card')}})()")
    check("Goals page order: jars, then budget, then the add form",ys['jars']<ys['budget']<ys['form'],ys)
    await pg.evaluate("show('dashboard')"); await pg.wait_for_timeout(1200)
    more=await pg.evaluate("(()=>{const b=document.querySelector('.gj-more');if(!b)return null;const r=b.getBoundingClientRect();return Math.round(r.height)})()")
    check("dashboard 'More' link is a comfortable tap target (>= 36px tall)",more is not None and more>=36,more)
    check("no page or console errors",not errs,errs); print("ALL PASS" if ok else "SOME FAILED")
asyncio.run(boot.run(cb,ROOT,width=int(sys.argv[2]) if len(sys.argv)>2 else 1280,height=int(sys.argv[3]) if len(sys.argv)>3 else 800,theme='light',port=int(sys.argv[1]) if len(sys.argv)>1 else 9970))
