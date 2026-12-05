/* FINUITY Learn
   Micro-lessons, a before/after literacy quiz, and money tips that use the person's own numbers.
   General financial education only. It never tells anyone what to do with their specific money. */
(function(){
'use strict';
var W=window;
function S(){try{return state}catch(e){return{}}}
function LS(){var s=S();if(!s.learn||typeof s.learn!=='object')s.learn={};var l=s.learn;if(!l.done)l.done={};return l}
function persist(){try{save()}catch(e){}}
function $(id){return document.getElementById(id)}
function esc(x){return String(x==null?'':x).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function money(n){try{return fmt(n)}catch(e){return '₱'+Math.round(n).toLocaleString()}}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function ico(n){return window.FinIcons?FinIcons.ic(n):''}
function pick(a){return a[Math.floor(Math.random()*a.length)]}

var POST_UNLOCK=4;   // lessons to finish before the Progress Quiz opens
var TOPICS={budgeting:'Budgeting',saving:'Saving',tracking:'Tracking',spending:'Smart spending',debt:'Debt & credit',safety:'Scams & safety',investing:'Investing'};

/* ───────── lessons ─────────
   In every question the FIRST option is the correct one; options are shuffled when shown. */
var LESSONS=[
{id:'budgeting',topic:'budgeting',e:'pie',title:'Budgeting 101',min:2,intro:'A plan for your money, before it disappears.',
 cards:[
  {h:'A budget is a plan, not a punishment',p:'A budget just tells your money where to go before you spend it. It is not about cutting everything. It is about choosing what matters to you.'},
  {h:'Try 50/30/20',p:'A popular starting point: about 50% of your money for needs, 30% for wants and 20% for savings or paying debt.',ex:'Allowance of ₱5,000 → ₱2,500 needs, ₱1,500 wants, ₱1,000 savings. Your split can be different. It is only a start.'},
  {h:'Needs vs wants',p:'Needs keep life running: food, fare to school, bills, load for class. Wants are nice to have: milk tea runs, new skins, extra shoes.',ex:'Some things are both. A phone for school is a need. The newest model is a want.'},
  {h:'Make it realistic',p:'A budget that is too tight gets dropped in two weeks. Look at what you actually spent last month, set limits you can really follow, and adjust once a month.'}],
 check:[
  {q:'Using 50/30/20 on ₱10,000 a month, how much goes to savings?',o:['₱2,000','₱1,000','₱3,000','₱5,000'],e:'20% of ₱10,000 is ₱2,000.'},
  {q:'Which is most likely a want?',o:['A third pair of limited-edition sneakers','Fare to school','Groceries for the week','Materials for a school project'],e:'Wants are nice to have. Fare, food and school materials are needs.'},
  {q:'Your budget keeps failing within two weeks. Best first fix?',o:['Check what you really spend and set limits you can follow','Make the limits even smaller','Stop budgeting','Ignore overspending'],e:'Realistic limits based on real spending are the ones people stick to.'}],
 tryIt:{label:'Set your monthly budget',page:'goals'}},

{id:'saving',topic:'saving',e:'savings',title:'Save First, Spend Next',min:2,intro:'Build the habit that protects you from surprises.',
 cards:[
  {h:'Pay yourself first',p:'Move your savings the moment money arrives, before you spend. Saving "whatever is left" usually means saving nothing.'},
  {h:'The emergency fund',p:'Money for surprises: a broken phone, a medical bill, a lost allowance. A common target is 3 to 6 months of essential expenses.',ex:'Starting small is fine. First target ₱1,000, then one month of needs, then build up.'},
  {h:'Give your goal a number',p:'"Save for a laptop" is a wish. A plan has an amount and a date.',ex:'₱30,000 by June means about ₱2,500 a month for 12 months.'},
  {h:'Let interest work for you',p:'Money in a savings account can earn interest, and over time interest earns interest too. Starting early, even small, gives your money more time to grow.'}],
 check:[
  {q:'You get ₱4,000 and want to save ₱400. What is the best habit?',o:['Move ₱400 to savings right away','Save what is left on the last day','Spend first, then see','Wait until you feel rich'],e:'Setting savings aside first makes it automatic.'},
  {q:'Which savings goal is easiest to follow?',o:['₱12,000 for a phone by December (₱2,000 a month)','Save more','Try to save someday','Spend less'],e:'A clear amount and deadline turns a wish into a plan.'},
  {q:'Why start saving early, even small amounts?',o:['More time for interest to build on itself','Small amounts do not matter','Banks require it','So you can spend more now'],e:'Time is the biggest ingredient in growth.'}],
 tryIt:{label:'Create a savings goal',page:'goals'}},

{id:'tracking',topic:'tracking',e:'search',title:'Where Did It Go?',min:2,intro:'See your money clearly, and the rest gets easier.',
 cards:[
  {h:'Small things add up',p:'A ₱60 milk tea, ₱20 load and ₱30 snack every day feels like nothing. It is ₱110 a day.',ex:'₱110 × 30 days = ₱3,300 a month.'},
  {h:'Log it when it happens',p:'By tonight you will have forgotten half of your purchases. Add each expense right after you pay. It takes ten seconds.'},
  {h:'Review by category',p:'Once a month, look at where most of your money went. One category usually surprises you, and that is the easiest place to adjust.'},
  {h:'Know your net worth',p:'Net worth is what you own minus what you owe. One number tells you little. Watching it move over months tells you a lot.'}],
 check:[
  {q:'₱50 a day on small treats is about how much in 30 days?',o:['₱1,500','₱500','₱150','₱15,000'],e:'₱50 × 30 = ₱1,500.'},
  {q:'When is the best time to log an expense?',o:['Right after you spend','At the end of the month','Only when it is big','Never, you will remember'],e:'Fresh entries are accurate and take seconds.'},
  {q:'You own ₱8,000 (cash and savings) and owe ₱3,000. Your net worth is…',o:['₱5,000','₱11,000','₱3,000','₱8,000'],e:'Net worth = what you own − what you owe = ₱5,000.'}],
 tryIt:{label:'Log an expense',page:'expenses'}},

{id:'spending',topic:'spending',e:'bag',title:'Smart Spending',min:2,intro:'Enjoy your money without regret.',
 cards:[
  {h:'The 24-hour rule',p:'For anything you did not plan to buy, wait a day. Many wants fade by tomorrow, and the ones that stay are easier to justify.'},
  {h:'A sale is not savings',p:'A 50% discount on something you did not plan to buy is still money spent. A discount only saves you money on things you already needed.'},
  {h:'Pay later is still pay',p:'Installments and pay-later options make things feel cheaper because the cost is spread out. Each payment is a real bill. Add it to your budget the day you sign up, and check for fees.'},
  {h:'Compare before you pay',p:'Check prices in two places and watch the small fees: transfer fees, delivery fees, cash-in fees. They quietly add up.'}],
 check:[
  {q:'A flash sale on shoes you did not plan to buy. Best move?',o:['Use the 24-hour rule','Buy now before it ends','Buy two','Borrow to buy them'],e:'Waiting removes the pressure of the countdown.'},
  {q:'A 50% discount actually saves you money when…',o:['It is on something you already planned and needed','You were not planning to buy it','It is limited stock','Your friends bought it'],e:'A discount only helps if you would have bought it anyway.'},
  {q:'Pay-later installments should be treated as…',o:['Real bills to include in your budget','Free money','Optional','Someone else’s problem'],e:'They are debt that you will have to pay.'}],
 tryIt:{label:'Review your spending',page:'expenses'}},

{id:'debt',topic:'debt',e:'card',title:'Debt & Credit, Explained',min:3,intro:'Borrow smart, and know what it costs.',
 cards:[
  {h:'Interest is the price of borrowing',p:'When you borrow, you usually pay back more than you took. Rates quoted per month add up fast.',ex:'₱10,000 at 3% per month = ₱300 interest every month.'},
  {h:'Minimum payments are a trap',p:'Paying only the minimum keeps the balance alive longer and costs far more in interest. When you can, pay more than the minimum.'},
  {h:'Credit cards: stay light',p:'A common guideline is to use less than about 30% of your limit, and to pay the full statement on time.',ex:'On a ₱20,000 limit, 30% is ₱6,000.'},
  {h:'Utang to friends and apps',p:'Write down every utang with the date and amount, even with friends. For lending apps, check that the lender is registered with the SEC, read the total cost, and be wary of any app that asks for your contacts or uses pressure.'}],
 check:[
  {q:'You borrow ₱10,000 at 3% interest per month. About how much interest after one month?',o:['₱300','₱30','₱3,000','₱30,000'],e:'3% of ₱10,000 is ₱300.'},
  {q:'Paying only the minimum on a credit card usually…',o:['Keeps you in debt longer and costs more','Clears the debt fastest','Removes the interest','Raises your limit'],e:'Interest keeps building on the unpaid balance.'},
  {q:'A card has a ₱20,000 limit. Which balance is closest to the common 30% guideline?',o:['₱6,000','₱18,000','₱20,000','₱12,000'],e:'30% of ₱20,000 is ₱6,000.'}],
 tryIt:{label:'Track a loan',page:'loans'}},

{id:'safety',topic:'safety',e:'shield',title:'Scams & Money Safety',min:2,intro:'Keep what you worked for.',
 cards:[
  {h:'Your OTP and PIN are yours alone',p:'Banks and e-wallets do not need your OTP or PIN, ever. If someone asks, it is a scammer, even if they sound official and know your name.'},
  {h:'Too good to be true',p:'"Double your money in a week", "guaranteed returns" and pressure to invite friends are classic red flags for pyramid and Ponzi schemes. Real investments can lose value.'},
  {h:'Check the link',p:'Fake texts and pages copy real ones. Do not tap links in surprise messages. Open the official app or type the website yourself.'},
  {h:'Lock things down',p:'Use a different strong password for each money app, lock your phone, and turn on app lock or fingerprint. If a phone or SIM is lost, tell your bank or wallet right away.'}],
 check:[
  {q:'A caller from "e-wallet support" asks for your OTP. You should…',o:['Hang up and contact official support yourself','Give it, they sound legit','Send it by text instead','Ask them to call back later'],e:'Real support never needs your OTP.'},
  {q:'"Invest ₱5,000, get ₱10,000 in one week, guaranteed!" is most likely…',o:['A scam','A great deal','A bank promo','Government-backed'],e:'Guaranteed fast doubling is a major red flag.'},
  {q:'Which is a strong way to protect your accounts?',o:['A different password for each app plus a phone lock','One easy password everywhere','Sharing your PIN with a friend','Writing your PIN on your phone case'],e:'Unique passwords and a lock limit the damage of any single leak.'}],
 tryIt:{label:'Check your PIN & security',page:'settings'}},

{id:'investing',topic:'investing',e:'trend-up',title:'Investing for Beginners',min:3,intro:'The basics before you ever put in a peso.',
 cards:[
  {h:'First things first',p:'Build an emergency fund and clear high-interest debt before investing. Only invest money you will not need soon.'},
  {h:'Risk and return travel together',p:'Higher possible returns usually come with a higher chance of losing money. Savings accounts are lower risk and lower return. Stocks are higher risk with higher possible return.'},
  {h:'Do not put all your eggs in one basket',p:'Diversification means spreading money across different things, so one bad result does not sink everything. Funds hold many investments in one.'},
  {h:'Time beats timing',p:'Investing small amounts regularly over many years usually matters more than trying to find the perfect moment. Learn from official sources, and be careful with "hot tips" on social media. This is education, not advice.'}],
 check:[
  {q:'Before investing, it is wise to first…',o:['Build an emergency fund and clear costly debt','Borrow money to invest','Put everything in one stock','Wait for a hot tip'],e:'A safety net lets you ride out rough patches.'},
  {q:'Higher possible returns usually come with…',o:['Higher risk of loss','No risk','Guaranteed profit','Lower fees'],e:'Risk and potential return rise together.'},
  {q:'Why do people spread money across several investments?',o:['To limit the damage if one does badly','To pay more fees','To avoid ever earning','Because it is required'],e:'That is diversification.'}],
 tryIt:{label:'Check your goals',page:'goals'}}
];
var LMAP={};LESSONS.forEach(function(l){LMAP[l.id]=l});

/* ───────── before / after quiz (two matched forms, 10 questions each) ───────── */
var FORM_A=[
 {id:'a1',t:'budgeting',q:'Which best describes a budget?',o:['A plan for where your money will go','A list of things you cannot buy','Only a record of past spending','A type of savings account'],e:'A budget is a plan made before you spend.'},
 {id:'a2',t:'budgeting',q:'In the 50/30/20 rule, the "30" usually stands for…',o:['Wants','Needs','Savings','Debt'],e:'50% needs, 30% wants, 20% savings or debt.'},
 {id:'a3',t:'saving',q:'What is an emergency fund for?',o:['Unexpected costs like a medical bill or a broken phone','Shopping sales','Paying for vacations','Lending to friends'],e:'It is a cushion for surprises.'},
 {id:'a4',t:'saving',q:'You get ₱3,000 allowance and want to save ₱300. Which habit works best?',o:['Move ₱300 to savings as soon as you get it','Save whatever is left at month end','Spend first, then decide','Save only if you feel like it'],e:'Paying yourself first makes saving automatic.'},
 {id:'a5',t:'tracking',q:'Why is it useful to track small expenses?',o:['They add up and show where your money really goes','They do not matter','Only large purchases count','It is only for accountants'],e:'Small daily spending can add up to thousands each month.'},
 {id:'a6',t:'spending',q:'You see a sale on something you had not planned to buy. A good first step is to…',o:['Wait 24 hours before deciding','Buy it before the sale ends','Buy two to save more','Borrow so you do not miss out'],e:'The 24-hour rule beats sale pressure.'},
 {id:'a7',t:'debt',q:'Interest on a loan is…',o:['The cost of borrowing money','A free bonus','A government tax','Money the lender gives you'],e:'Interest is what you pay for using someone else’s money.'},
 {id:'a8',t:'debt',q:'Paying only the minimum on a credit card balance usually…',o:['Costs more in interest over time','Clears the debt fastest','Cancels the interest','Increases your savings'],e:'The unpaid balance keeps collecting interest.'},
 {id:'a9',t:'safety',q:'Someone claiming to be from your bank asks for the OTP sent to your phone. You…',o:['Refuse and contact the bank yourself','Share it to verify your account','Send it by chat','Share only the first 3 digits'],e:'Banks never need your OTP.'},
 {id:'a10',t:'investing',q:'Which statement about investing is most accurate?',o:['Higher possible returns usually come with higher risk','Returns are always guaranteed','There is no risk if many people invest','Only rich people can invest'],e:'Risk and return rise together.'}
];
var FORM_B=[
 {id:'b1',t:'budgeting',q:'The main purpose of a budget is to…',o:['Decide ahead of time how your money will be used','Stop you from ever having fun','Track only your debts','Impress your friends'],e:'A budget gives your money a job before you spend it.'},
 {id:'b2',t:'budgeting',q:'Which is a "need" for most students?',o:['Fare to get to school','A concert ticket','A new game skin','Branded accessories'],e:'Needs are the basics that keep daily life going.'},
 {id:'b3',t:'saving',q:'A commonly suggested full emergency fund is about…',o:['3 to 6 months of essential expenses','One day of expenses','₱100','Whatever is in your pocket'],e:'Three to six months of essentials is the usual guide.'},
 {id:'b4',t:'saving',q:'Which savings goal is the best?',o:['₱6,000 for a bike by March (₱1,000 a month)','Save more money','Try saving someday','Save if possible'],e:'A clear amount and date make a goal trackable.'},
 {id:'b5',t:'tracking',q:'Net worth is…',o:['What you own minus what you owe','Your monthly income','Your total debt','Your savings goal'],e:'Assets minus liabilities.'},
 {id:'b6',t:'spending',q:'"Buy now, pay later" installments should be…',o:['Counted as real bills in your budget','Ignored until due','Treated as free','Skipped when you are busy'],e:'Each installment is a payment you owe.'},
 {id:'b7',t:'debt',q:'You borrow ₱5,000 at 2% interest per month. About how much interest after one month?',o:['₱100','₱10','₱1,000','₱10,000'],e:'2% of ₱5,000 is ₱100.'},
 {id:'b8',t:'debt',q:'A common guideline is to keep credit card use below about…',o:['30% of your limit','90% of your limit','100% of your limit','Any amount is fine'],e:'Lower use is easier to pay off and is seen as healthier.'},
 {id:'b9',t:'safety',q:'A text says "Your account is locked! Tap this link to fix it." Best response?',o:['Do not tap. Open the official app or website yourself','Tap and enter your details','Forward it to friends','Reply with your PIN'],e:'Fake links are a common phishing trick.'},
 {id:'b10',t:'investing',q:'Diversification means…',o:['Spreading your money across different investments','Putting everything in one stock','Keeping all money as cash at home','Borrowing to invest'],e:'Spreading money limits the damage when one thing does badly.'}
];
var QUIZ_MIN={pre:'3 min',post:'3 min'};

/* ───────── short general tips (splash, Fin, dashboard) ───────── */
var TIPS=[
 {t:'Milk tea three times a week at ₱120 each is about ₱1,440 a month. Not wrong, just good to know.',l:'tracking'},
 {t:'Move your savings the same day money arrives. What is left at month end is often zero.',l:'saving'},
 {t:'Before buying something you did not plan for, wait 24 hours. Many wants fade by tomorrow.',l:'spending'},
 {t:'Write down every utang, even small ones, with the date. Clear numbers keep friendships easy.',l:'debt'},
 {t:'Your OTP is yours alone. No bank, e-wallet or "support agent" will ever need it.',l:'safety'},
 {t:'Got a 13th month pay or a bonus? Decide your savings share before it arrives.',l:'saving'},
 {t:'Start an emergency fund small: ₱1,000 first, then one month of needs.',l:'saving'},
 {t:'50/30/20 is a starting point, not a rule. Adjust it until it fits your life.',l:'budgeting'},
 {t:'A 50% discount on something you did not need still costs you 50% of its price.',l:'spending'},
 {t:'Installments are real bills. Add each payment to your budget the day you sign up.',l:'spending'},
 {t:'Paying even a little more than the minimum cuts the total interest you pay.',l:'debt'},
 {t:'"Guaranteed fast money" is almost always a scam. Real investments can lose value.',l:'safety'},
 {t:'Check your biggest spending category once a month. It often hides one easy fix.',l:'tracking'},
 {t:'Give each goal a number and a date. "Save more" is a wish. "₱3,000 by March" is a plan.',l:'saving'},
 {t:'Invest only after you have an emergency fund and no high-interest debt.',l:'investing'},
 {t:'Small amounts invested regularly for years usually beat trying to time the market.',l:'investing'},
 {t:'Interest earns interest. The earlier you start saving, even a little, the more it can grow.',l:'saving'},
 {t:'Keep credit card use under about 30% of the limit and pay the full statement on time.',l:'debt'},
 {t:'Use a different password for every money app, and turn on app lock.',l:'safety'},
 {t:'Log an expense right when you spend. By tonight you will have forgotten half of them.',l:'tracking'}
];

/* ───────── insights from the person's own numbers ───────── */
function td(){try{return today()}catch(e){return new Date().toISOString().slice(0,10)}}
function monthSum(arr,mk){return arr.filter(function(e){return String(e.date||'').slice(0,7)===mk}).reduce(function(a,b){return a+(+b.amount||0)},0)}
function insights(){
  var s=S(),out=[],ex=s.expenses||[],inc=s.income||[],ws=s.wallets||[],loans=s.loans||[],goals=s.goals||[];
  var mk=td().slice(0,7),now=new Date(),yr=now.getFullYear(),mi=now.getMonth(),MO=[];
  try{MO=MONTH_ORDER}catch(e){}
  var exM=ex.filter(function(e){return String(e.date||'').slice(0,7)===mk}),spent=exM.reduce(function(a,b){return a+(+b.amount||0)},0);
  var earned=inc.filter(function(i){return i.month===MO[mi]&&(i.year||yr)===yr}).reduce(function(a,b){return a+(+b.amount||0)},0);
  if(!ex.length)out.push({id:'first',icon:'edit',title:'Log your first expense',text:'One entry a day is enough to start. You can\'t manage what you can\'t see.',lesson:'tracking',cta:{label:'Log an expense',page:'expenses'}});
  else{
    var last=ex.map(function(e){return String(e.date||'')}).sort().pop(),days=Math.floor((new Date(td())-new Date(last))/864e5);
    if(days>=3)out.push({id:'stale',icon:'clock',title:'Last log was '+days+' days ago',text:'Logging as you go keeps things accurate. Anything to catch up on?',lesson:'tracking',cta:{label:'Log an expense',page:'expenses'}});
  }
  if(earned>0&&exM.length){
    var rate=Math.round((earned-spent)/earned*100);
    if(spent>earned)out.push({id:'over',icon:'alert',title:'You\'re '+money(spent-earned)+' over your income this month',text:'It happens. Look at your biggest category first — that\'s usually where the room is.',lesson:'budgeting',cta:{label:'Set a budget',page:'goals'}});
    else if(rate>=20)out.push({id:'rate',icon:'trend-up',title:'Saving about '+rate+'% of income this month',text:'That\'s the 50/30/20 target. Keep going — that habit compounds.',lesson:'saving'});
    else out.push({id:'rate',icon:'chart',title:'Saving about '+rate+'% of income this month',text:'Around 20% is a solid target. Even bumping it by 2–3% makes a difference over a year.',lesson:'saving'});
  }
  if(exM.length>=3){
    var by={};exM.forEach(function(e){by[e.cat||'other']=(by[e.cat||'other']||0)+(+e.amount||0)});
    var k=Object.keys(by).sort(function(a,b){return by[b]-by[a]})[0],pct=Math.round(by[k]/spent*100),lab=k;
    try{lab=(CAT_LABELS[k]||k)}catch(e){}
    if(pct>=40)out.push({id:'cat',icon:'search',title:String(lab).replace(/^[^\p{L}\p{N}]+/u,'')+' is '+pct+'% of your spending this month',text:'One category carrying this much is worth a closer look. Is it a need, a want, or just a habit?',lesson:'spending'});
  }
  var lim=+s.budgetLimit||0;
  if(!lim)out.push({id:'nobud',icon:'target',title:'No monthly budget set',text:'A budget isn\'t a restriction — it\'s just a plan. Start with a number you can actually stick to.',lesson:'budgeting',cta:{label:'Set a budget',page:'goals'}});
  else if(spent>=lim*.8)out.push({id:'bud',icon:'gauge',title:'At '+Math.round(spent/lim*100)+'% of your budget',text:'Getting close. Focus on needs for the rest of the month — wants can wait.',lesson:'budgeting'});
  var cash=ws.filter(function(w){return(w.type!=='credit')&&(+w.balance>0)}).reduce(function(a,b){return a+(+b.balance)},0);
  var months={};ex.forEach(function(e){var m=String(e.date||'').slice(0,7);if(m)months[m]=(months[m]||0)+(+e.amount||0)});
  var mkeys=Object.keys(months).sort().slice(-3);
  if(mkeys.length){
    var avg=mkeys.reduce(function(a,m){return a+months[m]},0)/mkeys.length;
    if(avg>0){var cover=cash/avg;
      out.push({id:'fund',icon:'lifering',title:'Your cash covers about '+(cover<1?Math.max(1,Math.round(cover*4))+' week'+(Math.round(cover*4)===1?'':'s'):cover.toFixed(1)+' months')+' of spending',text:'Most people aim for 3–6 months of expenses saved. Even a small goal is a start.',lesson:'saving',cta:{label:'Make a goal',page:'goals'}});}
  }
  if(!goals.length)out.push({id:'nogoal',icon:'flag',title:'No savings goal yet',text:'A goal with a number and a date beats "save more" every time. Even a small one.',lesson:'saving',cta:{label:'Create a goal',page:'goals'}});
  var owe=loans.filter(function(l){return l.type==='payable'&&!l.settled}).reduce(function(a,b){return a+(+b.amount||0)},0);
  if(owe>0)out.push({id:'owe',icon:'swap',title:'Owing '+money(owe)+' in total',text:'Know what\'s due and when. Even a little extra on the minimum saves real money on interest.',lesson:'debt',cta:{label:'See loans',page:'loans'}});
  ws.forEach(function(w){
    var l=+w.limit||0,used=Math.max(0,-(+w.balance||0));
    if(w.type==='credit'&&l>0&&used/l>.3)out.push({id:'util-'+w.id,icon:'card',title:w.label+' is at '+Math.round(used/l*100)+'% of its limit',text:'Keeping it under 30% and paying the full statement on time is a good habit — your credit score notices.',lesson:'debt'});
  });
  return out;
}
function insightOfDay(){var a=insights();return a.length?pick(a.slice(0,5)):null}
function tipOfDay(){
  var ins=Math.random()<.6?insightOfDay():null;
  if(ins)return{text:ins.title+'. '+ins.text,ref:'From your numbers · '+LMAP[ins.lesson].title,lesson:ins.lesson};
  var t=pick(TIPS);return{text:t.t,ref:LMAP[t.l].title+' · '+LMAP[t.l].min+' min lesson',lesson:t.l};
}
function insightMessage(){
  var i=insightOfDay();if(!i)return null;
  return{text:i.title+'. '+i.text,mood:'idle',actions:[{label:'📚 '+LMAP[i.lesson].title,kind:'learn',id:i.lesson},{label:'Another tip',kind:'tip'},{label:'Menu',kind:'menu'}]};
}

/* ───────── levels ───────── */
function doneCount(){return Object.keys(LS().done).filter(function(k){return LMAP[k]}).length}
function level(n){return n>=7?{e:'trophy',n:'Money Pro'}:n>=5?{e:'pie',n:'Budgeter'}:n>=3?{e:'savings',n:'Saver'}:n>=1?{e:'star',n:'Getting started'}:{e:'sprout',n:'Money newbie'}}

/* ───────── view state ───────── */
var V={t:'home'};
function active(){var el=$('learn');return !!(el&&el.classList.contains('active'))}
function go(v){V=v;render();try{window.scrollTo({top:0,behavior:'smooth'})}catch(e){}}
function home(){go({t:'home'})}

function render(){
  if(!active())return;
  var root=$('learn-root');if(!root)return;
  var h='';
  if(V.t==='lesson')h=viewLesson();
  else if(V.t==='personal')h=viewPersonalLesson();
  else if(V.t==='check')h=viewCheck();
  else if(V.t==='done')h=viewDone();
  else if(V.t==='quiz')h=viewQuiz();
  else if(V.t==='result')h=viewResult();
  else h=viewHome();
  var out='<div class="lrn-view">'+h+'</div>';
  if(root._h===out&&root.childNodes.length)return;
  root._h=out;root.innerHTML=out;
}

/* ── home (redesigned) ──────────────────────────────────────── */

// ── Learn background ──────────────────────────────────────────
var _lbg='bg1';
try{_lbg=localStorage.getItem('finLearnBg')||'bg1';}catch(e){}   // storage can be blocked (private mode): fall back to the first picture
function setLearnBg(k){
  _lbg=k;
  try{localStorage.setItem('finLearnBg',k);}catch(e){}
  var el=document.getElementById('lrn-bg-img');
  if(el&&window.LEARN_IMAGES&&window.LEARN_IMAGES[k]){
    // swap in place: no full re-render, so the page does not jump or flash
    el.src=window.LEARN_IMAGES[k];
    var dots=document.querySelectorAll('.lrn-bg-dot');
    for(var i=0;i<dots.length;i++){var on=dots[i].getAttribute('data-k')===k;dots[i].classList.toggle('on',on);dots[i].setAttribute('aria-pressed',on?'true':'false');}
  }else render();
}
var _lf='all';
function setFilter(f){_lf=f;render();}

/* ── Personalized micro-lessons (local, data-derived, no AI/network calls) ── */
function personalLessons(){
 var a=insights(),s=S(),ex=s.expenses||[],todayStr=td(),month=todayStr.slice(0,7),recent=ex.filter(function(e){return String(e.date||'').slice(0,7)===month}),by={},total=0;
 recent.forEach(function(e){var k=e.cat||'other';by[k]=(by[k]||0)+(+e.amount||0);total+=(+e.amount||0)});
 var lessons=[],top=Object.keys(by).sort(function(x,y){return by[y]-by[x]})[0],pct=top&&total?Math.round(by[top]/total*100):0,label=top||'your spending';
 function add(id,title,observation,why,challenge,days,confidence){lessons.push({id:id,title:title,observation:observation,why:why,challenge:challenge,days:days,confidence:confidence})}
 if(!ex.length)add('starter','Start with one small money habit','FINUITY has no expense records yet, so it cannot spot a spending pattern.', 'A few accurate entries help turn guesses into useful observations.', 'Log every expense for the next 3 days. Include small snacks, fare, and e-wallet purchases.',3,'Starter');
 else {
  var last=ex.map(function(e){return String(e.date||'')}).sort().pop(),age=last?Math.floor((new Date(todayStr)-new Date(last))/864e5):0;
  if(age>=2)add('logging','Build a consistent tracking habit','Your last recorded expense was '+age+' days ago.', 'Tracking is most useful when entries are recorded close to the time you spend.', 'For 3 days, log expenses immediately after paying. At night, check for anything you missed.',3,'Early signal');
  if(recent.length>=3&&top&&pct>=30){var safeLabel=String(label).replace(/^[^\p{L}\p{N}]+/u,'');try{safeLabel=CAT_LABELS[top]||safeLabel}catch(e){}add('category','Understand your biggest category',safeLabel+' represents '+pct+'% of expenses recorded this month.', 'A large category is not automatically a problem—it may be an essential expense. The useful step is understanding what makes it up.', 'For 7 days, split this category into needs and optional purchases. Review the totals at the end without judging yourself.',7,'Pattern');}
  if(total>0)add('review','Try a weekly money review','You recorded '+recent.length+(recent.length===1?' expense entry':' expense entries')+' this month, totaling '+money(total)+'.', 'A short review can reveal patterns that are hard to notice transaction by transaction.', 'Set aside 5 minutes this week: review the three largest expenses and decide whether any need a plan next week.',7,recent.length>=7?'Pattern':'Early signal');
 }
 if(a.some(function(i){return i.id==='bud'||i.id==='over'}))add('budget','Check your spending plan','FINUITY detected a budget-related signal from your current entries.', 'Budget limits work best when based on actual needs and realistic spending—not punishment.', 'Review your budget once. Adjust one limit if it does not reflect your real school or living expenses.',7,'Pattern');
 if(a.some(function(i){return i.id==='rate'||i.id==='fund'}))add('saving','Make saving feel achievable','Your current data suggests savings may deserve attention.', 'Small, repeatable savings goals can be more realistic than aiming for a large amount immediately.', 'Choose a starter target you can comfortably keep. Track it for one week and reassess.',7,'Early signal');
 return lessons;
}
function personalDone(id){var l=LS();return !!(l.personalDone&&l.personalDone[id]);}
function finishPersonal(id){var l=LS();if(!l.personalDone)l.personalDone={};l.personalDone[id]=Date.now();persist();V={t:'home'};render();}
function viewPersonalLesson(){var item=personalLessons().filter(function(x){return x.id===V.id})[0];if(!item)return viewHome();
 return '<button class="lrn-back" onclick="FinLearn.home()">← Learn</button><div class="lrn-personal"><div class="lrn-personal-k">PERSONAL LESSON · '+esc(item.confidence)+'</div><h2>'+esc(item.title)+'</h2><div class="lrn-personal-box"><b>What Finuity noticed</b><p>'+esc(item.observation)+'</p></div><div class="lrn-personal-box"><b>Why it matters</b><p>'+esc(item.why)+'</p></div><div class="lrn-personal-box challenge"><b>Your '+item.days+'-day challenge</b><p>'+esc(item.challenge)+'</p></div><p class="lrn-personal-note">This is an educational observation based on the data you entered. It may be incomplete; it is not financial advice.</p><button class="lrn-btn" onclick="FinLearn.finishPersonal(\''+item.id+'\')">I completed this challenge ✓</button></div>';
}

function viewHome(){
  var L=LS(),n=doneCount(),lv=level(n),pre=L.pre,post=L.post,h='';

  /* background image + switcher */
  var bgSrc=(window.LEARN_IMAGES&&window.LEARN_IMAGES[_lbg])||'';
  h+='<div class="lrn-bghero" id="lrn-bghero">'
    +(bgSrc?'<img id="lrn-bg-img" src="'+bgSrc+'" alt="" class="lrn-bg-img" aria-hidden="true">':'<div class="lrn-bg-placeholder"></div>')
    +'<div class="lrn-bg-overlay"></div>'
    +'<div class="lrn-bg-switcher">'
    +(window.LEARN_IMAGES&&window.LEARN_BG_KEYS?window.LEARN_BG_KEYS.map(function(k,i){
      return '<button type="button" class="lrn-bg-dot'+(_lbg===k?' on':'')+'" data-k="'+k+'" aria-pressed="'+(_lbg===k)+'" onclick="FinLearn.setLearnBg(\''+k+'\')" aria-label="Background picture '+(i+1)+'"></button>';
    }).join(''):'')
    +'</div>'
    +'</div>';

  /* level strip */
  h+='<div class="lrn-lvstrip" data-tour="learn-hero">'
    +'<div class="lrn-lvstrip-left"><span class="lrn-lvstrip-e">'+ico(lv.e)+'</span>'
    +'<div><div class="lrn-lvstrip-n">'+lv.n+'</div>'
    +'<div class="lrn-lvstrip-s">'+n+' of '+LESSONS.length+' done</div></div></div>'
    +'<div class="lrn-lvstrip-xp">'+Math.round(n/LESSONS.length*100)+'%</div>'
    +'</div>'
    +'<div class="lrn-bar" style="margin-bottom:16px"><i style="width:'+Math.round(n/LESSONS.length*100)+'%"></i></div>';

  /* pinned insight from your numbers */
  var allIns=insights(),ins=allIns[0];
  if(ins){
    h+='<div class="lrn-insight" onclick="FinLearn.openLesson(\''+ins.lesson+'\')">'
      +'<div class="lrn-insight-i">'+ico(ins.icon)+'</div>'
      +'<div class="lrn-insight-b"><div class="lrn-insight-t">'+esc(ins.title)+'</div>'
      +'<div class="lrn-insight-x">'+esc(ins.text)+'</div></div>'
      +'<div class="lrn-insight-arr">→</div></div>';
  }

  /* personalized micro-lessons */
  var pLessons=personalLessons();
  if(pLessons.length){h+='<div class="lrn-personal-list"><div class="lrn-personal-head"><b>Lessons shaped by your habits</b><span>Based on your entries · updates as your data changes</span></div>';
   h+=pLessons.map(function(p){var done=personalDone(p.id);return '<button class="lrn-personal-card" type="button" onclick="FinLearn.openPersonal(\''+p.id+'\')"><span class="lrn-personal-badge">'+esc(p.confidence)+'</span><b>'+esc(p.title)+'</b><span>'+esc(p.observation)+'</span><small>'+p.days+'-day challenge'+(done?' · ✓ Completed':' · Explore lesson →')+'</small></button>';}).join('');
   h+='</div>';}

  /* quiz banner */
  if(!pre){
    h+='<div class="lrn-ban" data-tour="learn-quiz">'
      +'<div class="lrn-ban-t"><b>Quick quiz before you start</b>'
      +'<span>About '+QUIZ_MIN.pre+'. No right or wrong — it shows where you\'re at so the lessons actually fit.</span></div>'
      +'<button class="lrn-btn" onclick="FinLearn.startQuiz(\'pre\')">Start →</button></div>';
  } else if(!post){
    var ready=n>=POST_UNLOCK;
    h+='<div class="lrn-ban'+(ready?'':' off')+'" data-tour="learn-quiz">'
      +'<div class="lrn-ban-t"><b>Progress Quiz</b>'
      +'<span>'+(ready?'Same topics, new questions. See how much has sunk in.':'Finish '+(POST_UNLOCK-n)+' more lesson'+(POST_UNLOCK-n===1?'':'s')+' to unlock. Starter score: '+pre.pct+'%.')+'</span></div>'
      +(ready?'<button class="lrn-btn" onclick="FinLearn.startQuiz(\'post\')">Take it →</button>':'<span class="lrn-lock"><svg class="ic" aria-hidden="true"><use href="#i-lock"/></svg></span>')
      +'</div>';
  } else {
    var d=post.pct-pre.pct;
    h+='<div class="lrn-ban done" data-tour="learn-quiz">'
      +'<div class="lrn-ban-t"><b>Starter '+pre.pct+'% → Progress '+post.pct+'%</b>'
      +'<span>'+(d>0?'Up '+d+' points. That\'s real progress.':d===0?'Holding steady. Revisit a lesson to push higher.':'Down a bit. Retry a lesson and see what changed.')+'</span></div>'
      +'<button class="lrn-btn ghost" onclick="FinLearn.showResult(\'post\')">View</button></div>';
  }

  /* filter chips */
  var chips=[{k:'all',l:'All'}].concat(Object.keys(TOPICS).map(function(k){return{k:k,l:TOPICS[k]};}));
  h+='<div class="lrn-chips">'+chips.map(function(c){
    return '<button class="lrn-chip'+((_lf===c.k)?' on':'')+'" onclick="FinLearn.setFilter(\''+c.k+'\')" type="button">'+c.l+'</button>';
  }).join('')+'</div>';

  /* lesson shelf */
  var visible=_lf==='all'?LESSONS:LESSONS.filter(function(l){return l.topic===_lf||l.id===_lf;});
  if(!visible.length)visible=LESSONS;

  h+='<div class="lrn-shelf">'+visible.map(function(l){
    var done=L.done[l.id];
    var imgSrc=window.LEARN_IMAGES&&window.LEARN_IMAGES[l.id]?window.LEARN_IMAGES[l.id]:'';
    return '<button type="button" class="lrn-scard'+(done?' done':'')+'" onclick="FinLearn.openLesson(\''+l.id+'\')">'
      +(imgSrc?'<div class="lrn-scard-img"><img src="'+imgSrc+'" alt="" loading="lazy" aria-hidden="true"></div>'
              :'<div class="lrn-scard-icon">'+ico(l.e)+'</div>')
      +'<div class="lrn-scard-body">'
        +'<div class="lrn-scard-title">'+l.title+'</div>'
        +'<div class="lrn-scard-sub">'+l.intro+'</div>'
      +'</div>'
      +'<div class="lrn-scard-right">'
        +'<span class="lrn-scard-pill'+(done?' done':'')+'">'+( done?'✓ Done':l.min+' min')+'</span>'
        +(done?'<span class="lrn-scard-score">'+done.score+'/'+done.total+'</span>':'<span class="lrn-scard-arr">›</span>')
      +'</div>'
      +'</button>';
  }).join('')+'</div>';

  h+='<div class="lrn-note">General financial education, not personal advice. Quiz scores are saved to your account and may be used, without your name, in our school research.</div>';
  return h;
}
/* lesson reader */
function viewLesson(){
  var l=LMAP[V.id];if(!l)return viewHome();
  var c=l.cards[V.i],last=V.i===l.cards.length-1;
  var dots=l.cards.map(function(_,i){return '<i class="'+(i<=V.i?'on':'')+'"></i>'}).join('');
  return '<button class="lrn-back" onclick="FinLearn.home()">← All lessons</button>'
   +'<div class="lrn-rd"><div class="lrn-rd-top"><span class="lrn-rd-e">'+ico(l.e)+'</span><span class="lrn-rd-t">'+l.title+'</span></div><div class="lrn-dots">'+dots+'</div>'
   +'<div class="lrn-rd-b" key="'+V.i+'"><h2>'+c.h+'</h2><p>'+c.p+'</p>'+(c.ex?'<div class="lrn-ex"><b>Example</b>'+c.ex+'</div>':'')+'</div>'
   +'<div class="lrn-nav">'+(V.i>0?'<button class="lrn-btn ghost" onclick="FinLearn.step(-1)">← Back</button>':'<span></span>')
   +'<button class="lrn-btn" onclick="FinLearn.step(1)">'+(last?'Check yourself →':'Next →')+'</button></div></div>';
}
function step(d){
  var l=LMAP[V.id];if(!l)return;
  var i=V.i+d;
  if(i>=l.cards.length){go({t:'check',id:V.id,i:0,qs:l.check.map(prep),picks:[],picked:null,score:0});return}
  if(i<0)i=0;
  go({t:'lesson',id:V.id,i:i});
}
function prep(q){return{id:q.id||'',t:q.t||'',q:q.q,e:q.e,opts:shuffle(q.o.map(function(x,i){return{t:x,ok:i===0}}))}}

/* lesson check (instant feedback) */
function viewCheck(){
  var l=LMAP[V.id],q=V.qs[V.i];if(!l||!q)return viewHome();
  var h='<button class="lrn-back" onclick="FinLearn.openLesson(\''+l.id+'\')">← Back to lesson</button><div class="lrn-rd"><div class="lrn-rd-top"><span class="lrn-rd-e">'+ico(l.e)+'</span><span class="lrn-rd-t">'+l.title+' · '+(V.i+1)+' of '+V.qs.length+'</span></div>'
   +'<div class="lrn-bar sm"><i style="width:'+Math.round(V.i/V.qs.length*100)+'%"></i></div><h2 class="lrn-q">'+q.q+'</h2><div class="lrn-opts">';
  q.opts.forEach(function(o,i){
    var cls='lrn-opt';
    if(V.picked!==null){
      if(o.ok) cls+=' ok';
      else if(i===V.picked) cls+=' bad';
      else cls+=' dim';
    }
    h+='<button type="button" class="'+cls+'" '+(V.picked!==null?'disabled':'')+' onclick="FinLearn.answer('+i+')"><span>'+o.t+'</span></button>';
  });
  h+='</div>';
  if(V.picked!==null){
    var good=q.opts[V.picked].ok;
    var label=good?'That\'s right.':'Not quite.';
    h+='<div class="lrn-fb '+(good?'ok':'bad')+' lrn-fb-in"><span class="lrn-fb-icon">'+(good?'✓':'✗')+'</span><div><b>'+label+'</b><span>'+q.e+'</span></div></div>'
      +'<div class="lrn-nav"><span></span><button class="lrn-btn" onclick="FinLearn.next()">'+(V.i===V.qs.length-1?'See results →':'Next question →')+'</button></div>';
  }
  return h+'</div>';
}
function answer(i){
  if(V.picked!==null)return;
  var q=V.qs[V.i];V.picked=i;
  var ok=q.opts[i].ok;
  if(ok)V.score++;
  if(!V.picks)V.picks=[];
  V.picks.push({ok:ok,q:q.q,correct:q.opts.filter(function(o){return o.ok})[0].t,e:q.e});
  render();
}
function next(){
  if(V.i<V.qs.length-1){V.i++;V.picked=null;render();return}
  var L=LS(),prev=L.done[V.id],sc=V.score,tot=V.qs.length;
  L.done[V.id]={score:prev?Math.max(prev.score,sc):sc,total:tot,at:new Date().toISOString(),tries:(prev?(prev.tries||1)+1:1)};
  persist();
  try{W.dispatchEvent(new CustomEvent('fin:learn-complete',{detail:{id:V.id,score:sc,total:tot}}))}catch(e){}
  go({t:'done',id:V.id,score:sc,total:tot,qs:V.qs,picks:V.picks});
}
function viewDone(){
  var l=LMAP[V.id],idx=LESSONS.indexOf(l),nx=LESSONS[idx+1],n=doneCount();
  var msg=V.score===V.total?'Every question right. The habit part comes next.':V.score>=2?'Solid. Check the ones you missed below.':'Take another look at the lesson, then come back.';
  var ready=LS().pre&&!LS().post&&n>=POST_UNLOCK;
  return '<div class="lrn-rd center"><div class="lrn-big">'+ico(l.e)+'</div><h2>'+l.title+' complete</h2><div class="lrn-score">'+V.score+' / '+V.total+'</div><p>'+msg+'</p>'
   +(l.tryIt?'<div class="lrn-try"><b>Try it in FINUITY</b><button class="lrn-btn" onclick="show(\''+l.tryIt.page+'\')">'+l.tryIt.label+' →</button></div>':'')
   +(ready?'<div class="lrn-try"><b>The Progress Quiz is unlocked</b><button class="lrn-btn" onclick="FinLearn.startQuiz(\'post\')">Take it →</button></div>':'')
   +(V.qs&&V.qs.length?'<div class="lrn-review">'+V.qs.map(function(q,i){
    var pick=V.picks?V.picks[i]:null,good=pick&&pick.ok,right=q.opts.filter(function(o){return o.ok})[0].t;
    return '<div class="lrn-ri '+(good?'ok':'bad')+'"><span class="lrn-ri-icon">'+(good?'✓':'✗')+'</span><div class="lrn-ri-body"><b>'+q.q+'</b>'+(good?'':'<span>Answer: '+right+'</span><em>'+q.e+'</em>')+'</div></div>';
  }).join('')+'</div>':'')
  +'<div class="lrn-nav stack">'+(nx?'<button class="lrn-btn" onclick="FinLearn.openLesson(\''+nx.id+'\')">Next: '+nx.title+' →</button>':'')+'<button class="lrn-btn ghost" onclick="FinLearn.home()">Back to Learn</button></div></div>';
}

/* quiz (no feedback until the end, so the score is honest) */
function startQuiz(which){
  var L=LS();
  if(which==='pre'&&L.pre){showResult('pre');return}
  if(which==='post'){
    if(!L.pre){startQuiz('pre');return}
    if(L.post){showResult('post');return}
    if(doneCount()<POST_UNLOCK){home();return}
  }
  var qs=shuffle(which==='pre'?FORM_A:FORM_B).map(prep);
  show('learn');go({t:'quiz',which:which,i:0,qs:qs,picks:[],picked:null});
}
function viewQuiz(){
  var q=V.qs[V.i];if(!q)return viewHome();
  var title=V.which==='pre'?'Starter Quiz':'Progress Quiz';
  var h='<button class="lrn-back" onclick="FinLearn.quitQuiz()">← Leave quiz</button><div class="lrn-rd"><div class="lrn-rd-top"><span class="lrn-rd-e"><svg class="ic" aria-hidden="true"><use href="#i-edit"/></svg></span><span class="lrn-rd-t">'+title+' · '+(V.i+1)+' of '+V.qs.length+'</span></div>'
   +'<div class="lrn-bar sm"><i style="width:'+Math.round(V.i/V.qs.length*100)+'%"></i></div><h2 class="lrn-q">'+q.q+'</h2><div class="lrn-opts">';
  q.opts.forEach(function(o,i){h+='<button type="button" class="lrn-opt'+(V.picked===i?' sel':'')+'" onclick="FinLearn.qpick('+i+')"><span>'+o.t+'</span></button>'});
  return h+'</div><div class="lrn-nav"><span></span><button class="lrn-btn" '+(V.picked===null?'disabled':'')+' onclick="FinLearn.qnext()">'+(V.i===V.qs.length-1?'Finish':'Next')+' →</button></div></div>';
}
function qpick(i){V.picked=i;render()}
function quitQuiz(){home()}
function qnext(){
  if(V.picked===null)return;
  var q=V.qs[V.i];V.picks.push({id:q.id,t:q.t,ok:!!q.opts[V.picked].ok});
  if(V.i<V.qs.length-1){V.i++;V.picked=null;render();return}
  var ok=V.picks.filter(function(p){return p.ok}).length,tot=V.picks.length,by={};
  V.picks.forEach(function(p){by[p.t]=by[p.t]||[0,0];by[p.t][1]++;if(p.ok)by[p.t][0]++});
  var rec={form:V.which==='pre'?'A':'B',score:ok,total:tot,pct:Math.round(ok/tot*100),by:by,items:V.picks.map(function(p){return[p.id,p.ok?1:0]}),at:new Date().toISOString()};
  var L=LS();
  if(V.which==='pre'){rec.lessonsBefore=doneCount();L.pre=rec}else{rec.lessonsDone=doneCount();L.post=rec}
  persist();
  try{W.dispatchEvent(new CustomEvent('fin:learn-quiz',{detail:{which:V.which,pct:rec.pct}}))}catch(e){}
  go({t:'result',which:V.which,qs:V.qs,picks:V.picks});
}
function showResult(which){
  var L=LS();if(!L[which]){home();return}
  show('learn');
  go({t:'result',which:which,qs:null,picks:null});
}
function viewResult(){
  var L=LS(),r=L[V.which],pre=L.pre,post=L.post;if(!r)return viewHome();
  var msg=r.pct>=80?'Great work.':r.pct>=50?'A solid base.':'A good place to start.';
  var h='<button class="lrn-back" onclick="FinLearn.home()">← Back to Learn</button><div class="lrn-rd center"><div class="lrn-ring" style="--p:'+r.pct+'"><b>'+r.pct+'%</b></div><h2>'+(V.which==='pre'?'Starter Quiz':'Progress Quiz')+': '+r.score+' of '+r.total+'</h2><p>'+msg+'</p>';
  if(V.which==='post'&&pre){
    var d=post.pct-pre.pct;
    h+='<div class="lrn-cmp"><div><span>Starter</span><b>'+pre.pct+'%</b></div><div class="arr">→</div><div><span>Now</span><b>'+post.pct+'%</b></div><div class="gain '+(d>0?'up':d<0?'dn':'')+'">'+(d>0?'+':'')+d+' pts</div></div>';
  }
  h+='<div class="lrn-topics">'+Object.keys(r.by||{}).map(function(k){var a=r.by[k],p=Math.round(a[0]/a[1]*100);return '<div class="lrn-tp"><span>'+(TOPICS[k]||k)+'</span><div class="lrn-bar sm"><i style="width:'+p+'%"></i></div><em>'+a[0]+'/'+a[1]+'</em></div>'}).join('')+'</div>';
  if(V.qs&&V.picks){
    h+='<details class="lrn-rev"><summary>Review answers</summary>'+V.qs.map(function(q,i){
      var good=V.picks[i].ok,right=q.opts.filter(function(o){return o.ok})[0].t;
      return '<div class="lrn-ri '+(good?'ok':'bad')+'"><b>'+(good?ico('check'):ico('x'))+' '+q.q+'</b><span>Answer: '+right+'</span><em>'+q.e+'</em></div>'}).join('')+'</details>';
  }
  if(V.which==='pre'){h+='<div class="lrn-try"><b>Now learn something</b><button class="lrn-btn" onclick="FinLearn.openLesson(\'budgeting\')">Start with Budgeting 101 →</button></div>'}
  return h+'<div class="lrn-nav stack"><button class="lrn-btn ghost" onclick="FinLearn.home()">Back to Learn</button></div></div>';
}

/* ───────── dashboard card ─────────
   First visit: a proper banner with a picture (quiz invite). After the quiz: a smaller card in the same family
   that surfaces the lesson that fits what the person just did. */
// hero: a bamboo alkansya (the traditional Filipino coin bank) in a soft frame, with a coin dropping into the slot
var ART_ALKANSYA='<svg viewBox="140 0 190 200" aria-hidden="true" focusable="false">'
 +'<ellipse class="a-shadow" cx="235" cy="189" rx="54" ry="6"/>'
 // slender bamboo leaves rising from behind the top
 +'<path class="bb-leaf" d="M204 64C192 52 176 42 156 26C176 28 196 38 212 56z"/><path class="bb-leaf2" d="M207 60C201 46 195 34 184 20C198 26 211 40 214 56z"/>'
 +'<path class="bb-leaf" d="M266 64C278 52 294 42 314 26C294 28 274 38 258 56z"/><path class="bb-leaf2" d="M263 60C269 46 275 34 286 20C272 26 259 40 256 56z"/>'
 // the tube
 +'<path class="bb-body" d="M197 62v116a38 9 0 0 0 76 0V62z"/>'
 +'<rect class="bb-hi" x="204" y="70" width="7" height="102" rx="3.5"/><path class="bb-sh" d="M259 68h14v110a38 9 0 0 1-14 7z"/>'
 +'<path class="bb-grain" d="M222 72v32M247 70v30M221 163v9M250 164v8"/>'
 // thin nodes, slightly wider than the tube
 +'<path class="bb-node" d="M193 106Q235 124 277 106V112Q235 130 193 112z"/><path class="bb-node" d="M193 150Q235 168 277 150V156Q235 174 193 156z"/>'
 // cut top with the coin slot
 +'<ellipse class="bb-top" cx="235" cy="62" rx="38" ry="9"/><rect class="bb-slot" x="219" y="58.5" width="32" height="7" rx="3.5"/>'
 // face
 +'<ellipse class="bb-cheek" cx="213" cy="142" rx="6" ry="3.4"/><ellipse class="bb-cheek" cx="257" cy="142" rx="6" ry="3.4"/>'
 +'<circle class="bb-ink" cx="222" cy="134" r="4"/><circle class="bb-ink" cx="248" cy="134" r="4"/><circle class="a-white" cx="223.3" cy="132.7" r="1.3"/><circle class="a-white" cx="249.3" cy="132.7" r="1.3"/>'
 +'<path class="bb-smile" d="M228 142q7 7 14 0"/>'
 // coin dropping in
 +'<g><path class="a-motion" d="M235 2v8M226 5v7M244 5v7"/><circle class="a-ac" cx="235" cy="29" r="14"/><circle class="a-coin-ring" cx="235" cy="29" r="9.5"/><text class="a-peso" x="235" y="34.4" text-anchor="middle">₱</text></g>'
 +'<path class="m-b" d="M152 112l2.4 6.4 6.4 2.4-6.4 2.4-2.4 6.4-2.4-6.4-6.4-2.4 6.4-2.4z"/><path class="m-c" d="M318 128l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/>'
 +'</svg>';
// little pictures for the four floating cards (real lessons from LESSONS)
var MINI={
 pie:'<svg viewBox="0 0 40 40" aria-hidden="true"><circle class="m-a" cx="20" cy="20" r="15"/><path class="m-b" d="M20 20V5a15 15 0 0 1 13 22.5z"/><path class="m-c" d="M20 20l13 7.5A15 15 0 0 1 12 33z"/></svg>',
 sprout:'<svg viewBox="0 0 40 40" aria-hidden="true"><path class="m-c" d="M11 26h18l-2.4 11H13.4z"/><path class="m-line" d="M20 26V15"/><path class="m-a" d="M20 17c-1-6-6-8-11-7 0 6 4 9 11 7z"/><path class="m-b" d="M20 14c1-5 5-8 11-7-1 6-5 9-11 7z"/></svg>',
 bag:'<svg viewBox="0 0 40 40" aria-hidden="true"><path class="m-line" d="M14 15v-3a6 6 0 0 1 12 0v3"/><rect class="m-b" x="8" y="14" width="24" height="22" rx="5"/><path class="m-tick" d="M15 25l4 4 7-8"/></svg>',
 shield:'<svg viewBox="0 0 40 40" aria-hidden="true"><path class="m-a" d="M20 4l13 5v10c0 9-6 15-13 17C13 34 7 28 7 19V9z"/><path class="m-tick" d="M14 20l5 5 8-10"/></svg>'
};
function chip(cls,label,icon){return '<div class="dl-chip '+cls+'"><b>'+label+'</b><i class="dl-play"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg></i><span class="dl-mini">'+MINI[icon]+'</span></div>'}
var TICKS='<svg class="dl-ticks t1" viewBox="0 0 30 30" aria-hidden="true"><path d="M5 6l8 4M2 16h10M5 26l8-5"/></svg><svg class="dl-ticks t2" viewBox="0 0 30 30" aria-hidden="true"><path d="M25 6l-8 4M28 16H18M25 26l-8-5"/></svg>';
function renderDash(){
  var el=$('dash-learn');if(!el)return;
  var L=LS(),h='';
  var kb=' role="button" tabindex="0" onkeydown="if(event.key===\'Enter\'||event.key===\' \'){event.preventDefault();this.click()}"';
  var arrow='<svg class="dl-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  if(!L.pre){
    h='<div class="dl-ad dl-hero"'+kb+' onclick="FinLearn.startQuiz(\'pre\')" aria-label="Take the 10 question money quiz, about 3 minutes">'
     +'<div class="dl-stage" aria-hidden="true">'+TICKS
     +'<div class="dl-frame">'+ART_ALKANSYA+'</div>'
     +chip('c1','Budgeting<br>101','pie')+chip('c2','Save<br>First','sprout')+chip('c3','Smart<br>Spending','bag')+chip('c4','Money<br>Safety','shield')
     +'</div>'
     +'<div class="dl-ad-body"><div class="dl-ad-t">Money for every you.</div>'
     +'<div class="dl-ad-x">Take a 3-minute quiz, then unlock short lessons built around how you actually spend.</div>'
     +'<div class="dl-dots" aria-hidden="true"><i class="on"></i><i></i><i></i></div><span class="sr-only">Step 1 of 3: take the quiz. Then lessons. Then level up.</span>'
     +'<span class="dl-pill"><span>Take the quiz</span><span class="dl-go-c">'+arrow+'</span></span></div></div>';
  }else{
    var day=Math.floor(Date.now()/864e5),arr=insights().slice(0,5),i=arr.length?arr[day%arr.length]:null,t=null;
    if(!i)t=TIPS[day%TIPS.length];
    var title=i?i.title:'Money tip',text=i?i.text:t.t,lesson=i?i.lesson:t.l;
    h='<div class="dl-ad sm"'+kb+' onclick="FinLearn.openLesson(\''+lesson+'\')">'
     +'<div class="dl-ad-art" aria-hidden="true"><span class="dl-ad-ico">'+ico(i?i.icon:'bulb')+'</span></div>'
     +'<div class="dl-ad-body"><div class="dl-ad-kicker">For you today</div><div class="dl-ad-t">'+esc(title)+'</div><div class="dl-ad-x">'+esc(text)+'</div>'
     +'<div class="dl-ad-row"><span class="dl-ad-cta ghost">Read the lesson'+arrow+'</span></div></div></div>';
  }
  if(el._h===h)return;el._h=h;el.innerHTML=h;
}

/* ───────── public ───────── */
function openLesson(id){
  var l=LMAP[id];
  if(!l){show('learn');home();return}
  V={t:'lesson',id:id,i:0};
  try{if(window.closeSplashNow)closeSplashNow()}catch(e){}
  show('learn');render();
}
W.FinLearn={render:function(){try{render();renderDash()}catch(e){console.error('learn',e)}},
  open:openLesson,openLesson:openLesson,home:home,step:step,answer:answer,next:next,startQuiz:startQuiz,qpick:qpick,qnext:qnext,quitQuiz:quitQuiz,showResult:showResult,setFilter:setFilter,setLearnBg:setLearnBg,openPersonal:function(id){V={t:'personal',id:id};show('learn');render();},finishPersonal:finishPersonal,personalLessons:personalLessons,
  tipOfDay:tipOfDay,insights:insights,insightMessage:insightMessage,lessons:LESSONS,tips:TIPS,forms:{A:FORM_A,B:FORM_B},
  _state:function(){return LS()}};
})();
