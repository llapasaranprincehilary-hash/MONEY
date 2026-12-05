import asyncio, json, datetime
STUB = r"""
(function(){
  const doc={exists:false,data:()=>({})};
  function mk(){return new Proxy(function(){},{get(t,k){
    if(k==='then')return undefined;
    if(k==='get')return ()=>Promise.resolve(doc);
    if(k==='set'||k==='update'||k==='delete')return ()=>Promise.resolve();
    if(k==='onSnapshot')return (cb)=>{try{setTimeout(()=>cb(doc),10)}catch(e){};return ()=>{}};
    if(k==='enablePersistence')return ()=>Promise.resolve();
    return mk();},apply(){return mk();}});}
  const user={uid:'u1',email:'t@t.com',isAnonymous:false,displayName:'Tester',getIdToken:()=>Promise.resolve('x')};
  const auth={currentUser:user,onAuthStateChanged(cb){setTimeout(()=>cb(user),30);return ()=>{}},signOut(){return Promise.resolve()}};
  window.firebase={initializeApp(){},auth:Object.assign(()=>auth,{GoogleAuthProvider:function(){}}),firestore:Object.assign(()=>mk(),{FieldValue:{serverTimestamp:()=>0}})};
})();
"""
def seed(name='Tester', empty=False):
    t=datetime.date.today(); d=lambda n:(t-datetime.timedelta(days=n)).isoformat(); mon=t.strftime('%B')
    st={'username':name,'avatar':'','termsAccepted':{'version':'3.0','at':1},'nextId':100,'hideBalances':False,
     'wallets':[{'id':'maya','label':'Maya','balance':5119.43,'updated':d(1),'type':'ewallet'},{'id':'gcash','label':'GCash','balance':9218.59,'updated':d(2),'type':'ewallet'},
                {'id':'mari','label':'MARIBank','balance':5289.37,'updated':d(8),'type':'savings'},{'id':'coh','label':'Cash on Hand','balance':4188,'updated':d(1),'type':'cash'}],
     'income':[{'id':1,'type':'Salary','amount':6302.71,'dateAdded':d(3),'month':mon,'year':t.year}],
     'expenses':[{'id':2,'desc':'Groceries','amount':420,'cat':'food','date':d(1)},{'id':3,'desc':'Jeep','amount':180,'cat':'transport','date':d(2)},
                 {'id':4,'desc':'Shopee','amount':640,'cat':'shopping','date':d(2)},{'id':5,'desc':'Wi-Fi','amount':1299,'cat':'utilities','date':d(4)},
                 {'id':6,'desc':'Meds','amount':250,'cat':'health','date':d(4)},{'id':7,'desc':'Movie','amount':320,'cat':'entertainment','date':d(5)}],
     'loans':[{'id':10,'type':'payable','name':'Shoppee','note':'Air filter','amount':175,'due':d(-5)},{'id':12,'type':'receivable','name':'Friend Tita','note':'Loan','amount':5500,'due':d(-30)}],
     'goals':[],'budgetLimit':2000,'bills':[{'id':'b1','name':'Rent','amount':3500,'day':5},{'id':'b2','name':'Electric','amount':1800,'day':20}]}
    if empty: st['income']=[]; st['expenses']=[]; st['loans']=[]; st['bills']=[]; st['wallets']=st['wallets'][:1]; st['budgetLimit']=0
    return st
async def run(cb, root, width=412, height=900, state=None, theme=None, port=8765):
    import subprocess, time
    from playwright.async_api import async_playwright
    p=subprocess.Popen(['python3','-m','http.server',str(port)],cwd=root,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1.2)
    try:
        async with async_playwright() as pw:
            b=await pw.chromium.launch()
            ctx=await b.new_context(viewport={'width':width,'height':height},device_scale_factor=2)
            async def route(r):
                u=r.request.url
                if 'gstatic.com/firebasejs' in u: await r.fulfill(body=STUB if 'app-compat' in u else '',content_type='application/javascript')
                elif u.startswith('http://localhost'): await r.continue_()
                else: await r.abort()
            await ctx.route('**/*',route)
            st=state or seed()
            await ctx.add_init_script("localStorage.setItem('kwentadoV1',%s);localStorage.setItem('mtTutDone','1');%s"%(json.dumps(json.dumps(st)),("localStorage.setItem('mtTheme','%s');"%theme) if theme else ''))
            pg=await ctx.new_page(); pg.set_default_timeout(8000); errs=[]
            pg.on('pageerror',lambda e:errs.append(str(e)))
            pg.on('console',lambda m: errs.append('console.error: '+m.text) if m.type=='error' and 'Failed to load' not in m.text and 'net::' not in m.text else None)
            await pg.goto('http://localhost:%d/index.html'%port); await pg.wait_for_timeout(2200)
            await cb(pg,errs)
            await b.close()
    finally:
        p.terminate()
