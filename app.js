
/* ── BIBLE VERSES (money / provision / stewardship) ── */
const VERSES=[
  {text:"For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you, plans to give you hope and a future.",ref:"Jeremiah 29:11"},
  {text:"Keep your life free from love of money, and be content with what you have, for he has said, 'I will never leave you nor forsake you.'",ref:"Hebrews 13:5"},
  {text:"Bring the whole tithe into the storehouse, that there may be food in my house. Test me in this, and see if I will not throw open the floodgates of heaven.",ref:"Malachi 3:10"},
  {text:"The Lord is my shepherd; I shall not want.",ref:"Psalm 23:1"},
  {text:"And my God will meet all your needs according to the riches of his glory in Christ Jesus.",ref:"Philippians 4:19"},
  {text:"Dishonest money dwindles away, but whoever gathers money little by little makes it grow.",ref:"Proverbs 13:11"},
  {text:"Honor the Lord with your wealth, with the firstfruits of all your crops; then your barns will be filled to overflowing.",ref:"Proverbs 3:9-10"},
  {text:"The blessing of the Lord makes rich, and he adds no sorrow with it.",ref:"Proverbs 10:22"},
  {text:"No one can serve two masters. Either you will hate the one and love the other... You cannot serve both God and money.",ref:"Matthew 6:24"},
  {text:"A good person leaves an inheritance for their children's children.",ref:"Proverbs 13:22"},
  {text:"Owe no one anything, except to love each other, for the one who loves another has fulfilled the law.",ref:"Romans 13:8"},
  {text:"Plans fail for lack of counsel, but with many advisers they succeed.",ref:"Proverbs 15:22"},
  {text:"Whoever is faithful in a very little is also faithful in much, and whoever is dishonest in a very little is also dishonest in much.",ref:"Luke 16:10"},
  {text:"Give, and it will be given to you. A good measure, pressed down, shaken together and running over, will be poured into your lap.",ref:"Luke 6:38"},
  {text:"Commit to the Lord whatever you do, and he will establish your plans.",ref:"Proverbs 16:3"},
  {text:"The rich rules over the poor, and the borrower is the slave of the lender.",ref:"Proverbs 22:7"},
  {text:"For the love of money is a root of all kinds of evils.",ref:"1 Timothy 6:10"},
  {text:"Seek first the kingdom of God and his righteousness, and all these things will be added to you.",ref:"Matthew 6:33"},
  {text:"Be not one of those who give pledges, who put up security for debts. If you have nothing with which to pay, why should your bed be taken from under you?",ref:"Proverbs 22:26-27"},
  {text:"I have learned, in whatever situation I am, to be content.",ref:"Philippians 4:11"},
  {text:"The plans of the diligent lead surely to abundance, but everyone who is hasty comes only to poverty.",ref:"Proverbs 21:5"},
  {text:"Cast your bread upon the waters, for you will find it after many days.",ref:"Ecclesiastes 11:1"},
  {text:"A feast is made for laughter, wine makes life merry, and money is the answer for everything - but wisdom is better than weapons of war.",ref:"Ecclesiastes 10:19"},
  {text:"Do not store up for yourselves treasures on earth... but store up for yourselves treasures in heaven.",ref:"Matthew 6:19-20"},
  {text:"In all toil there is profit, but mere talk tends only to poverty.",ref:"Proverbs 14:23"},
  {text:"Whoever loves money never has enough; whoever loves wealth is never satisfied with their income.",ref:"Ecclesiastes 5:10"},
  {text:"Lazy hands make for poverty, but diligent hands bring wealth.",ref:"Proverbs 10:4"},
  {text:"Suppose one of you wants to build a tower. Won't you first sit down and estimate the cost to see if you have enough money to complete it?",ref:"Luke 14:28"},
  {text:"Now godliness with contentment is great gain.",ref:"1 Timothy 6:6"},
  /* w:[...] = optional "when" tags: weekday (sun..sat), am/pm/eve/night, start/end of month, payday, jan, dec */
  {text:"This is the day that the Lord has made; let us rejoice and be glad in it.",ref:"Psalm 118:24",w:["am"]},
  {text:"The steadfast love of the Lord never ceases; his mercies never come to an end; they are new every morning; great is your faithfulness.",ref:"Lamentations 3:22-23",w:["am", "jan"]},
  {text:"Let me hear in the morning of your steadfast love, for in you I trust.",ref:"Psalm 143:8",w:["am"]},
  {text:"Whatever you do, work heartily, as for the Lord and not for men.",ref:"Colossians 3:23",w:["am", "mon"]},
  {text:"Whatever your hand finds to do, do it with all your might.",ref:"Ecclesiastes 9:10",w:["mon", "am"]},
  {text:"Do you see someone skilled in their work? They will serve before kings; they will not serve before officials of low rank.",ref:"Proverbs 22:29",w:["mon"]},
  {text:"Those who hope in the Lord will renew their strength. They will soar on wings like eagles; they will run and not grow weary.",ref:"Isaiah 40:31",w:["mon", "am"]},
  {text:"Be strong and courageous. Do not be afraid or terrified because of them, for the Lord your God goes with you; he will never leave you nor forsake you.",ref:"Deuteronomy 31:6",w:["mon"]},
  {text:"I can do all this through him who gives me strength.",ref:"Philippians 4:13",w:["mon", "tue"]},
  {text:"The sluggard craves and gets nothing, but the desires of the diligent are fully satisfied.",ref:"Proverbs 13:4",w:["am", "mon"]},
  {text:"Go to the ant, you sluggard; consider its ways and be wise!",ref:"Proverbs 6:6",w:["mon", "am"]},
  {text:"Let us not become weary in doing good, for at the proper time we will reap a harvest if we do not give up.",ref:"Galatians 6:9",w:["tue", "wed", "thu"]},
  {text:"Let us run with perseverance the race marked out for us.",ref:"Hebrews 12:1",w:["wed", "thu"]},
  {text:"The Lord is my strength and my shield; my heart trusts in him, and he helps me.",ref:"Psalm 28:7",w:["wed"]},
  {text:"Trust in the Lord with all your heart and lean not on your own understanding; in all your ways submit to him, and he will make your paths straight.",ref:"Proverbs 3:5-6",w:["wed", "tue"]},
  {text:"Blessed is the one who trusts in the Lord, whose confidence is in him.",ref:"Jeremiah 17:7",w:["wed", "thu"]},
  {text:"Two are better than one, because they have a good return for their labor.",ref:"Ecclesiastes 4:9",w:["tue", "thu"]},
  {text:"Unless the Lord builds the house, the builders labor in vain.",ref:"Psalm 127:1",w:["tue", "wed"]},
  {text:"May he give you the desire of your heart and make all your plans succeed.",ref:"Psalm 20:4",w:["thu"]},
  {text:"Write down the vision; make it plain on tablets, so that a runner may read it.",ref:"Habakkuk 2:2",w:["tue", "start"]},
  {text:"The laborer deserves his wages.",ref:"Luke 10:7",w:["fri", "payday"]},
  {text:"Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver.",ref:"2 Corinthians 9:7",w:["payday", "sun"]},
  {text:"It is more blessed to give than to receive.",ref:"Acts 20:35",w:["payday", "sun"]},
  {text:"A generous person will prosper; whoever refreshes others will be refreshed.",ref:"Proverbs 11:25",w:["payday", "fri"]},
  {text:"Whoever is generous to the poor lends to the Lord, and he will reward them for what they have done.",ref:"Proverbs 19:17",w:["payday"]},
  {text:"The generous will themselves be blessed, for they share their food with the poor.",ref:"Proverbs 22:9",w:["payday", "sun"]},
  {text:"Do not withhold good from those to whom it is due, when it is in your power to act.",ref:"Proverbs 3:27",w:["payday"]},
  {text:"Do not forget to do good and to share with others, for with such sacrifices God is pleased.",ref:"Hebrews 13:16",w:["payday", "sun"]},
  {text:"Whoever gives to the poor will lack nothing, but those who close their eyes to them receive many curses.",ref:"Proverbs 28:27",w:["payday"]},
  {text:"Anyone who has been stealing must steal no longer, but must work, doing something useful with their own hands, that they may have something to share with those in need.",ref:"Ephesians 4:28",w:["fri", "payday"]},
  {text:"For everything comes from you, and we have given you only what comes from your hand.",ref:"1 Chronicles 29:14",w:["payday", "sun"]},
  {text:"Command those who are rich in this present world... to do good, to be rich in good deeds, and to be generous and willing to share.",ref:"1 Timothy 6:17-18",w:["payday"]},
  {text:"If anyone has material possessions and sees a brother or sister in need but has no pity on them, how can the love of God be in that person?",ref:"1 John 3:17",w:["payday"]},
  {text:"Remember the Sabbath day by keeping it holy.",ref:"Exodus 20:8",w:["sun"]},
  {text:"I rejoiced with those who said to me, \"Let us go to the house of the Lord.\"",ref:"Psalm 122:1",w:["sun"]},
  {text:"Come, let us bow down in worship, let us kneel before the Lord our Maker.",ref:"Psalm 95:6",w:["sun"]},
  {text:"Let us not give up meeting together, as some are in the habit of doing, but let us encourage one another.",ref:"Hebrews 10:25",w:["sun"]},
  {text:"Be still, and know that I am God.",ref:"Psalm 46:10",w:["sun", "sat"]},
  {text:"Give thanks to the Lord, for he is good; his love endures forever.",ref:"Psalm 107:1",w:["sun", "sat"]},
  {text:"Taste and see that the Lord is good; blessed is the one who takes refuge in him.",ref:"Psalm 34:8",w:["sun", "sat"]},
  {text:"Rejoice always, pray continually, give thanks in all circumstances; for this is God's will for you in Christ Jesus.",ref:"1 Thessalonians 5:16-18",w:["sun", "sat"]},
  {text:"The earth is the Lord's, and everything in it, the world, and all who live in it.",ref:"Psalm 24:1",w:["sun", "sat"]},
  {text:"Every good and perfect gift is from above, coming down from the Father of the heavenly lights.",ref:"James 1:17",w:["sun", "sat"]},
  {text:"The Lord has done great things for us, and we are filled with joy.",ref:"Psalm 126:3",w:["sat", "sun"]},
  {text:"Delight yourself in the Lord, and he will give you the desires of your heart.",ref:"Psalm 37:4",w:["sat"]},
  {text:"In peace I will lie down and sleep, for you alone, Lord, make me dwell in safety.",ref:"Psalm 4:8",w:["night", "eve"]},
  {text:"Come to me, all you who are weary and burdened, and I will give you rest.",ref:"Matthew 11:28",w:["eve", "night"]},
  {text:"In vain you rise early and stay up late, toiling for food to eat - for he grants sleep to those he loves.",ref:"Psalm 127:2",w:["night", "eve"]},
  {text:"When you lie down, you will not be afraid; when you lie down, your sleep will be sweet.",ref:"Proverbs 3:24",w:["night"]},
  {text:"Weeping may stay for the night, but rejoicing comes in the morning.",ref:"Psalm 30:5",w:["night", "eve"]},
  {text:"Cast all your anxiety on him because he cares for you.",ref:"1 Peter 5:7",w:["eve", "night"]},
  {text:"Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God.",ref:"Philippians 4:6",w:["eve", "night"]},
  {text:"Therefore do not worry about tomorrow, for tomorrow will worry about itself. Each day has enough trouble of its own.",ref:"Matthew 6:34",w:["night", "eve"]},
  {text:"I lift up my eyes to the hills - where does my help come from? My help comes from the Lord, the Maker of heaven and earth.",ref:"Psalm 121:1-2",w:["night", "eve"]},
  {text:"Cast your cares on the Lord and he will sustain you; he will never let the righteous be shaken.",ref:"Psalm 55:22",w:["night", "eve", "end"]},
  {text:"The prudent see danger and take refuge, but the simple keep going and pay the penalty.",ref:"Proverbs 22:3",w:["start"]},
  {text:"The wise store up choice food and olive oil, but fools gulp theirs down.",ref:"Proverbs 21:20",w:["start"]},
  {text:"Be sure you know the condition of your flocks, give careful attention to your herds; for riches do not endure forever.",ref:"Proverbs 27:23-24",w:["start"]},
  {text:"Put your outdoor work in order and get your fields ready; after that, build your house.",ref:"Proverbs 24:27",w:["start"]},
  {text:"By wisdom a house is built, and through understanding it is established; through knowledge its rooms are filled with rare and beautiful treasures.",ref:"Proverbs 24:3-4",w:["start"]},
  {text:"Ants are creatures of little strength, yet they store up their food in the summer.",ref:"Proverbs 30:25",w:["start"]},
  {text:"But everything should be done in a fitting and orderly way.",ref:"1 Corinthians 14:40",w:["start", "mon"]},
  {text:"The simple believe anything, but the prudent give thought to their steps.",ref:"Proverbs 14:15",w:["start"]},
  {text:"The wise woman builds her house, but with her own hands the foolish one tears hers down.",ref:"Proverbs 14:1",w:["start"]},
  {text:"A false balance is an abomination to the Lord, but a just weight is his delight.",ref:"Proverbs 11:1",w:["start"]},
  {text:"Let the wise listen and add to their learning, and let the discerning get guidance.",ref:"Proverbs 1:5",w:["start", "mon"]},
  {text:"Do not wear yourself out to get rich; do not trust your own cleverness. Cast but a glance at riches, and they are gone, for they will surely sprout wings and fly off to the sky.",ref:"Proverbs 23:4-5",w:["start", "end"]},
  {text:"Give us today our daily bread.",ref:"Matthew 6:11",w:["end"]},
  {text:"Look at the birds of the air; they do not sow or reap or store away in barns, and yet your heavenly Father feeds them. Are you not much more valuable than they?",ref:"Matthew 6:26",w:["end"]},
  {text:"I was young and now I am old, yet I have never seen the righteous forsaken or their children begging bread.",ref:"Psalm 37:25",w:["end"]},
  {text:"So Abraham called that place The Lord Will Provide.",ref:"Genesis 22:14",w:["end"]},
  {text:"The eyes of all look to you, and you give them their food at the proper time.",ref:"Psalm 145:15",w:["end"]},
  {text:"Better a little with the fear of the Lord than great wealth with turmoil.",ref:"Proverbs 15:16",w:["end"]},
  {text:"Better a little with righteousness than much gain with injustice.",ref:"Proverbs 16:8",w:["end"]},
  {text:"The Lord your God has blessed you in all the work of your hands... and you have lacked nothing.",ref:"Deuteronomy 2:7",w:["end"]},
  {text:"God is our refuge and strength, an ever-present help in trouble.",ref:"Psalm 46:1",w:["end"]},
  {text:"A little that the righteous have is better than the wealth of many wicked.",ref:"Psalm 37:16",w:["end"]},
  {text:"Whoever trusts in his riches will fall, but the righteous will thrive like a green leaf.",ref:"Proverbs 11:28",w:["end"]},
  {text:"Life is more than food, and the body more than clothes.",ref:"Luke 12:23",w:["end"]},
  {text:"Watch out! Be on your guard against all kinds of greed; life does not consist in an abundance of possessions.",ref:"Luke 12:15",w:["end"]},
  {text:"And we know that in all things God works for the good of those who love him, who have been called according to his purpose.",ref:"Romans 8:28",w:["end", "night"]},
  {text:"Forgetting what is behind and straining toward what is ahead, I press on toward the goal.",ref:"Philippians 3:13-14",w:["jan"]},
  {text:"See, I am doing a new thing! Now it springs up; do you not perceive it?",ref:"Isaiah 43:19",w:["jan"]},
  {text:"Therefore, if anyone is in Christ, the new creation has come: The old has gone, the new is here!",ref:"2 Corinthians 5:17",w:["jan"]},
  {text:"Teach us to number our days, that we may gain a heart of wisdom.",ref:"Psalm 90:12",w:["jan", "start"]},
  {text:"Trust in the Lord and do good; dwell in the land and enjoy safe pasture.",ref:"Psalm 37:3",w:["jan", "mon"]},
  {text:"Thanks be to God for his indescribable gift!",ref:"2 Corinthians 9:15",w:["dec"]},
  {text:"For to us a child is born, to us a son is given.",ref:"Isaiah 9:6",w:["dec"]},
  {text:"Glory to God in the highest heaven, and on earth peace to those on whom his favor rests.",ref:"Luke 2:14",w:["dec"]},
  {text:"Remember the Lord your God, for it is he who gives you the ability to produce wealth.",ref:"Deuteronomy 8:18"},
  {text:"Well done, good and faithful servant! You have been faithful with a few things; I will put you in charge of many things.",ref:"Matthew 25:21"},
  {text:"For where your treasure is, there your heart will be also.",ref:"Matthew 6:21"},
  {text:"What good will it be for someone to gain the whole world, yet forfeit their soul?",ref:"Matthew 16:26"},
  {text:"Some trust in chariots and some in horses, but we trust in the name of the Lord our God.",ref:"Psalm 20:7"},
  {text:"Be joyful in hope, patient in affliction, faithful in prayer.",ref:"Romans 12:12"},
  {text:"The fear of the Lord is the beginning of wisdom, and knowledge of the Holy One is understanding.",ref:"Proverbs 9:10"},
  {text:"How much better to get wisdom than gold, to get insight rather than silver!",ref:"Proverbs 16:16"},
  {text:"For the Lord gives wisdom; from his mouth come knowledge and understanding.",ref:"Proverbs 2:6"},
  {text:"Whoever loves pleasure will become poor; whoever loves wine and olive oil will never be rich.",ref:"Proverbs 21:17"},
  {text:"The wicked borrow and do not repay, but the righteous give generously.",ref:"Psalm 37:21"},
  {text:"The Lord is good to those whose hope is in him, to the one who seeks him.",ref:"Lamentations 3:25"},
  {text:"A person who lacks judgment shakes hands in pledge and puts up security for a neighbor.",ref:"Proverbs 17:18"},
];

// Which "moments" is it right now? Used to lean verses toward the day / time.
function verseContext(d){
  d=d||new Date();
  const h=d.getHours(),dt=d.getDate(),m=d.getMonth();
  const dim=new Date(d.getFullYear(),m+1,0).getDate();
  const tags=[['sun','mon','tue','wed','thu','fri','sat'][d.getDay()], h<12?'am':h<18?'pm':'eve'];
  if(h>=21||h<4)tags.push('night');
  if(dt<=5)tags.push('start');
  if(dt>=dim-4)tags.push('end');
  if((dt>=14&&dt<=16)||dt>=dim-1||dt<=1)tags.push('payday');   // 15th / 30th pay cycle
  if(m===0)tags.push('jan');
  if(m===11)tags.push('dec');
  return tags;
}
// No-repeat picker: remembers what was shown (per storeKey) and only starts over once
// EVERY verse has been seen. `bias` = chance to prefer verses that fit today/right now.
function pickVerse(storeKey,bias){
  const tags=verseContext();
  let seen=[];
  try{seen=JSON.parse(localStorage.getItem(storeKey)||'[]');if(!Array.isArray(seen))seen=[];}catch(e){seen=[];}
  let pool=VERSES.filter(v=>seen.indexOf(v.ref)===-1);
  if(!pool.length){                       // whole list read -> new round, but skip the last few
    seen=seen.slice(-Math.min(5,VERSES.length-1));
    pool=VERSES.filter(v=>seen.indexOf(v.ref)===-1);
  }
  const fit=pool.filter(v=>v.w&&v.w.some(x=>tags.indexOf(x)!==-1));
  const from=(fit.length&&Math.random()<bias)?fit:pool;
  const v=from[Math.floor(Math.random()*from.length)];
  seen.push(v.ref);
  try{localStorage.setItem(storeKey,JSON.stringify(seen));}catch(e){}
  return v;
}
// One verse per calendar day (stable all day), never repeating until the whole list
// has been shown, and leaning toward verses that suit the day (Sunday, payday, month start...).
function getDailyVerse(){
  const today=new Date().toDateString();
  try{
    const s=JSON.parse(localStorage.getItem('finDailyVerse')||'null');
    if(s&&s.d===today){const f=VERSES.find(v=>v.ref===s.ref);if(f)return f;}
  }catch(e){}
  const v=pickVerse('finSeenDailyVerses',0.85);
  try{localStorage.setItem('finDailyVerse',JSON.stringify({d:today,ref:v.ref}));}catch(e){}
  return v;
}

function closeSplash(){
  const el=document.getElementById('welcome-splash');
  el.style.transition='opacity .4s ease, transform .4s ease';
  el.style.opacity='0';el.style.transform='scale(.97)';
  setTimeout(()=>{el.style.display='none';clearTimeout(verseTimer);clearInterval(verseProgTimer);},400);
  sessionStorage.setItem('mtUnlocked','1');
}
function showSplash(){
  // Set SPLASH_ONCE_PER_DAY=true to only show "Word for Today" the first time you get in each day.
  // (false = every time you open/unlock, with a different verse each time.)
  const SPLASH_ONCE_PER_DAY=false;
  if(SPLASH_ONCE_PER_DAY){
    try{
      if(localStorage.getItem('finSplashDay')===today()){closeSplash();return;}
      localStorage.setItem('finSplashDay',today());
    }catch(e){}
  }
  // show welcome splash for returning user after unlock or no-pin scenario
  const el=document.getElementById('welcome-splash');
  if(el){el.style.display='flex';el.style.opacity='1';el.style.transform='';}
  initSplash();
  sessionStorage.setItem('mtUnlocked','1');
}

const MONTH_ORDER=['January','February','March','April','May','June','July','August','September','October','November','December'];
const PAGE_TITLES={dashboard:'Dashboard',income:'Income',balances:'Balances',expenses:'Expenses',loans:'Loans',goals:'Goals & Budget',learn:'Learn',settings:'Profile',export:'Export',vipacademy:'Fin Academy'};
const CAT_LABELS={food:'Food',transport:'Transport',shopping:'Shopping',utilities:'Utilities',health:'Health',entertainment:'Entertainment','loan-payment':'Loan Payment','other-exp':'Other'};
const CAT_ICON={food:'utensils',transport:'bus',shopping:'bag',utilities:'bolt',health:'heart',entertainment:'gamepad','loan-payment':'swap','other-exp':'box'};
// icon + name, coloured per category (plain names stay in CAT_LABELS for CSV, reports and charts)
function catHTML(k){return '<span class="cat-ic cat-'+esc(k)+'">'+FinIcons.ic(CAT_ICON[k]||'box')+esc(CAT_LABELS[k]||'Other')+'</span>';}
let expFilter='all';

function cents(v){return Math.round(v*100)/100;} // amounts are stored in whole centavos (0.004 -> 0 is rejected, 12.345 -> 12.35)
function today(dt){
  // Local calendar date, not UTC - toISOString() converts to UTC first, which
  // in timezones ahead of UTC (e.g. UTC+8) mislabels anything logged between
  // midnight and sunrise as the previous day. Pass a Date to format that date the same way.
  const d=(dt instanceof Date&&!isNaN(dt))?dt:new Date();
  return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
}

/* ── SAFE DATE / STATE HELPERS ──
   ldate(): parse "YYYY-MM-DD" as a LOCAL date. new Date('2026-10-01') is UTC midnight, which is
   the previous day west of UTC, so budgets, reports and due-dates were off by a day/month there. */
function ldate(s){
  if(typeof s==='string'){const m=/^(\d{4})-(\d{2})-(\d{2})/.exec(s);if(m)return new Date(+m[1],+m[2]-1,+m[3]);}
  return new Date(s);
}
/* Run fn once the user is signed in, unlocked and the first cloud sync has settled (or failed).
   The startup reminders used to fire on a fixed timer: on the login/PIN screen, or before cloud data arrived. */
function whenAppReady(fn,tries){
  tries=tries||0;
  let unlocked=false;try{unlocked=!!sessionStorage.getItem('mtUnlocked');}catch(e){}
  if(cloudUser&&unlocked&&!cloudLoadInFlight){fn();return;}
  if(tries<45)setTimeout(function(){whenAppReady(fn,tries+1);},1000);
}
/* Turn ANY saved/synced/backup object into a complete, safe state: fills missing fields, migrates the
   old balances format, forces arrays + numbers (a string amount would turn sums into string concatenation),
   and makes sure nextId can never hand out an id that is already in use. */
function normalizeState(raw){
  const def=defaultState();
  const s=Object.assign({},(raw&&typeof raw==='object'&&!Array.isArray(raw))?raw:{});
  if(s.balances&&!s.wallets){
    const b=s.balances;const d=s.balanceDates||{};
    s.wallets=[
      {id:'maya',label:'Maya',balance:b.maya||0,updated:d.maya||today()},
      {id:'gcash',label:'GCash',balance:b.gcash||0,updated:d.gcash||today()},
      {id:'coh',label:'Cash on Hand',balance:b.coh||0,updated:d.coh||today()},
    ];
  }
  delete s.balances;delete s.balanceDates;
  const out=Object.assign({},def,s);
  ['wallets','income','expenses','loans','goals'].forEach(k=>{
    out[k]=Array.isArray(out[k])?out[k].filter(x=>x&&typeof x==='object'):[];
  });
  if(!out.wallets.length)out.wallets=def.wallets;
  out.wallets.forEach(w=>{
    w.balance=Number(w.balance)||0;
    if(!w.interestRate)w.interestRate=0;
    if(!w.interestFreq)w.interestFreq='none';
    if(!w.interestStart)w.interestStart=w.created||today();
    if(!w.lastAccrual)w.lastAccrual=w.interestStart;
  });
  out.income.forEach(e=>{e.amount=Number(e.amount)||0;});
  out.expenses.forEach(e=>{e.amount=Number(e.amount)||0;});
  out.loans.forEach(l=>{
    l.amount=Number(l.amount)||0;
    if(!l.interestRate)l.interestRate=0;
    if(!l.interestFreq)l.interestFreq='none';
    if(!l.interestStart)l.interestStart=l.dateAdded||today();
    if(!l.lastAccrual)l.lastAccrual=l.interestStart;
    if(!l.rateHistory)l.rateHistory=[];
  });
  out.goals.forEach(g=>{g.target=Number(g.target)||0;g.saved=Number(g.saved)||0;});
  out.expenses.forEach(e=>{if(typeof e.desc!=='string')e.desc=String(e.desc==null?'':e.desc);});
  out.loans.forEach(l=>{if(typeof l.name!=='string')l.name=String(l.name==null?'':l.name);});
  out.goals.forEach(g=>{g.skip=Array.isArray(g.skip)?g.skip.map(Number).filter(n=>n>=0&&n<=6):[];g.log=Array.isArray(g.log)?g.log.filter(x=>x&&Number(x.a)>0).map(x=>({t:String(x.t||''),a:Number(x.a)})):[];g.due=/^\d{4}-\d\d-\d\d$/.test(g.due||'')?g.due:'';g.wal=typeof g.wal==='string'?g.wal:'';g.photo=/^data:image\//.test(g.photo||'')?g.photo:'';});
  out.transfers=Array.isArray(out.transfers)?out.transfers.filter(t=>t&&typeof t==='object'&&Number(t.amount)>0).slice(-200).map(t=>({id:t.id,date:/^\d{4}-\d\d-\d\d$/.test(t.date||'')?t.date:today(),mode:t.mode==='friend'?'friend':'own',from:String(t.from||''),fromLabel:String(t.fromLabel||'').slice(0,60),to:String(t.to||''),toLabel:String(t.toLabel||'').slice(0,60),amount:Number(t.amount),fee:Math.max(0,Number(t.fee)||0),inside:!!t.inside,note:String(t.note||'').slice(0,80),payback:!!t.payback,loanId:t.loanId,expenseId:t.expenseId,feeExpenseId:t.feeExpenseId})):[];
  out.goalsDone=Array.isArray(out.goalsDone)?out.goalsDone.filter(x=>x&&typeof x==='object').slice(-50):[];
  out.goals.forEach(g=>{if(typeof g.name!=='string')g.name=String(g.name==null?'':g.name);});
  out.budgetLimit=Math.max(0,Number(out.budgetLimit)||0);
  delete out.allowance;delete out.dashboardMode; // Allowance Mode was removed; drop leftovers from old saves, backups and cloud copies
  // ids must be unique NUMBERS: the UI compares them with === and prints them inside onclick="..."
  let maxId=0;
  const lists=['income','expenses','loans','goals','goalsDone','transfers'];
  lists.forEach(k=>out[k].forEach(x=>{
    if(typeof x.id==='string'&&x.id.trim()!==''&&isFinite(Number(x.id)))x.id=Number(x.id);
    if(typeof x.id==='number'&&isFinite(x.id)&&x.id>maxId)maxId=x.id;
  }));
  maxId=Math.max(Number(out.nextId)||0,maxId);
  lists.forEach(k=>{
    const seen=new Set();
    out[k].forEach(x=>{
      if(typeof x.id!=='number'||!isFinite(x.id)||seen.has(x.id))x.id=++maxId;   // missing/duplicate id -> unremovable row
      seen.add(x.id);
    });
  });
  out.nextId=maxId;
  // PATCH v3: explicitly preserve streak data through normalization.
  // Object.assign(def, s) copies streak shallowly but defaultState() has no streak key,
  // so a missing streak in raw would leave out.streak undefined — streak.js then calls
  // bootstrap() against whatever expenses/income survived, which may be empty after a bad merge.
  if(s.streak&&typeof s.streak==='object'){
    out.streak=Object.assign({},s.streak);
    if(!Array.isArray(out.streak.days))out.streak.days=[];
    if(!out.streak.badges||typeof out.streak.badges!=='object')out.streak.badges={};
    if(!out.streak.frozen||typeof out.streak.frozen!=='object')out.streak.frozen={};
    if(typeof out.streak.freezes!=='number'||out.streak.freezes<0)out.streak.freezes=0;
    if(typeof out.streak.total!=='number')out.streak.total=out.streak.days.length;
    if(typeof out.streak.best!=='number')out.streak.best=0;
  }
  return out;
}
function replaceState(raw){
  const n=normalizeState(raw);
  Object.keys(state).forEach(k=>delete state[k]);
  Object.assign(state,n);
}

/* ── SECRET HASHING (PIN / recovery answer) ──
   PINs and recovery answers are never stored in plaintext. Each is hashed with
   a per-account random salt via SHA-256 (Web Crypto), and only the hash+salt
   are persisted to localStorage/Firestore. */
function randomSalt(len=16){
  const arr=new Uint8Array(len);
  crypto.getRandomValues(arr);
  return Array.from(arr).map(b=>b.toString(16).padStart(2,'0')).join('');
}
async function hashSecret(secret,salt){
  const enc=new TextEncoder().encode(salt+':'+secret);
  const buf=await crypto.subtle.digest('SHA-256',enc);
  return Array.from(new Uint8Array(buf)).map(b=>b.toString(16).padStart(2,'0')).join('');
}
// One-time (and restore-time) migration: upgrades any legacy plaintext pin/
// securityAnswer left over from before hashing existed, or found in an old
// backup file, into salted hashes - then wipes the plaintext.
async function migratePlaintextSecrets(){
  let changed=false;
  if(state.pin && !state.pinHash){
    const salt=randomSalt();
    state.pinHash=await hashSecret(state.pin,salt);
    state.pinSalt=salt;
    changed=true;
  }
  if(state.pin){state.pin='';changed=true;}
  if(state.securityAnswer && !state.securityAnswerHash){
    const salt=randomSalt();
    state.securityAnswerHash=await hashSecret(state.securityAnswer,salt);
    state.securityAnswerSalt=salt;
    changed=true;
  }
  if(state.securityAnswer){state.securityAnswer='';changed=true;}
  if(changed)save();
}
function defaultState(){
  return {
    username:'',
    avatar:'',
    wallets:[
      {id:'maya',label:'Maya',balance:0,updated:today()},
      {id:'gcash',label:'GCash',balance:0,updated:today()},
      {id:'coh',label:'Cash on Hand',balance:0,updated:today()},
    ],
    income:[],
    expenses:[],
    loans:[],
    goals:[],
    budgetLimit:0,
    pin:'', // legacy plaintext field - kept only so old backups load; migrated to pinHash on read
    pinHash:'',
    pinSalt:'',
    nextId:0,
    hideBalances:false,
    termsAccepted:null,
    securityQuestion:'',
    securityAnswer:'', // legacy plaintext field - migrated to securityAnswerHash on read
    securityAnswerHash:'',
    securityAnswerSalt:''
  };
}
function loadState(){
  const def=defaultState();
  try{
    let s=localStorage.getItem('kwentadoV1');
    if(!s){
      // one-time migration from the old "Money Things" storage key
      const legacy=localStorage.getItem('moneyThingsV3');
      if(legacy){
        s=legacy;
        localStorage.setItem('kwentadoV1',legacy);
      }
    }
    if(!s)return def;
    return normalizeState(JSON.parse(s));
  }
  catch(e){return def;}
}
function save(){
  // Written synchronously on purpose: vip.js treats the stored copy as the "last good copy" when it
  // blocks a change that crosses a free-plan limit, so it must never lag behind. The cloud push is
  // already debounced inside queueCloudPush(), so this stays cheap.
  localStorage.setItem('kwentadoV1',JSON.stringify(state));
  queueCloudPush();
}
function saveImmediate(){save();}

// ── Cloud Sync (Firebase) ──────────────────────────────────
let cloudUser=null;
let cloudSyncTimer=null;
let lastCloudUpdatedAt=0,cloudPushPending=false,cloudPushing=false,cloudPulling=false,lastCloudPullAt=0;

function queueCloudPush(){
  if(!cloudUser)return;
  clearTimeout(cloudSyncTimer);
  cloudPushPending=true;
  cloudSyncTimer=setTimeout(pushToCloud,800);
}

function setCloudSpinner(on){
  const s=document.getElementById('cloud-sync-spinner');
  if(s)s.style.display=on?'inline':'none';
}

function stripUndefined(val){
  if(Array.isArray(val)){
    return val.map(stripUndefined);
  }else if(val && typeof val==='object'){
    const out={};
    Object.keys(val).forEach(k=>{
      const v=val[k];
      if(v!==undefined)out[k]=stripUndefined(v);
    });
    return out;
  }
  return val;
}

async function pushToCloud(force){
  if(!cloudUser)return;
  // Never overwrite the cloud copy before we've compared with it (first sync failed/offline): that could
  // replace newer data from another device with this device's stale copy. It is retried by pullCloudIfNewer().
  if(force!==true&&stateLoadedForUid!==cloudUser.uid){cloudPushPending=true;return;}
  // PATCH v3 SAFETY: never push a blank/default state over real cloud data.
  // A cleared localStorage or new device would otherwise silently erase everything.
  const _hasRealData=!!state.username||
    (state.income&&state.income.length>0)||
    (state.expenses&&state.expenses.length>0)||
    (state.wallets||[]).some(w=>w.balance>0)||
    (state.goals&&state.goals.length>0)||
    (state.streak&&state.streak.days&&state.streak.days.length>0);
  if(!_hasRealData&&force!==true){
    console.warn('[FINUITY] pushToCloud blocked: local state appears empty. Waiting for cloud sync to complete before writing.');
    cloudPushPending=true;
    return;
  }
  cloudPushPending=false;cloudPushing=true;
  setCloudSpinner(true);
  try{
    const ts=Date.now();
    await fbDb.collection('users').doc(cloudUser.uid).set({data:stripUndefined(state),updatedAt:ts});
    lastCloudUpdatedAt=ts;
    markCloudLinked(cloudUser.uid,ts);
  }catch(e){
    console.error('Cloud sync failed',e);
    cloudPushPending=true;   // the change is still un-uploaded - don't let a later pull overwrite it
    toast('Cloud sync failed - check your connection','error');
  }
  cloudPushing=false;
  setCloudSpinner(false);
}

let stateLoadedForUid=null;

/* Remember that THIS device's copy is already linked to a cloud account (and when it last matched),
   so the "cloud vs device" question is only asked for a genuine first-time conflict. */
function markCloudLinked(uid,at){
  try{localStorage.setItem('finCloudLinked',JSON.stringify({uid:uid,at:at||Date.now()}));}catch(e){}
}
function getCloudLinked(uid){
  try{const l=JSON.parse(localStorage.getItem('finCloudLinked')||'null');if(l&&l.uid===uid)return l;}catch(e){}
  return null;
}
function clearCloudLinked(){try{localStorage.removeItem('finCloudLinked');}catch(e){}}

let _cloudLoadP=null,_cloudLoadUid=null,cloudLoadInFlight=false;
function loadStateForUser(user){
  if(stateLoadedForUid===user.uid)return Promise.resolve(); // already synced this session, avoid re-prompting on token refresh
  if(_cloudLoadP&&_cloudLoadUid===user.uid)return _cloudLoadP;   // never run two loads (and two prompts) at once
  _cloudLoadUid=user.uid;cloudLoadInFlight=true;
  _cloudLoadP=_loadStateForUser(user).finally(()=>{_cloudLoadP=null;cloudLoadInFlight=false;});
  return _cloudLoadP;
}
async function _loadStateForUser(user){
  setCloudSpinner(true);
  try{
    const doc=await fbDb.collection('users').doc(user.uid).get();
    if(doc.exists && doc.data().data){
      const raw=doc.data().data;
      const remote=(typeof raw==='string')?JSON.parse(raw):raw;
      lastCloudUpdatedAt=doc.data().updatedAt||0;
      const localHasData=!!state.username||(state.income&&state.income.length)||(state.expenses&&state.expenses.length)||(state.wallets||[]).some(w=>w.balance);
      const remoteAt=doc.data().updatedAt||0;
      const linked=getCloudLinked(user.uid);
      let useRemote=true;
      if(localHasData){
        if(linked){
          // Already connected to this account before: no question needed.
          // Cloud newer (edited on another device) -> take it; otherwise keep this device's copy.
          // PATCH v3: also take cloud if it has significantly more data (guards against blank-local overwrite after cache clear)
          const remoteData=remote||{};
          const remoteEntries=((remoteData.income||[]).length)+((remoteData.expenses||[]).length)+((remoteData.streak&&remoteData.streak.days&&remoteData.streak.days.length)||0);
          const localEntries=((state.income||[]).length)+((state.expenses||[]).length)+((state.streak&&state.streak.days&&state.streak.days.length)||0);
          const cloudHasSignificantlyMore=remoteEntries>localEntries+5;
          useRemote=remoteAt>linked.at||cloudHasSignificantlyMore;
        }else{
          // No prior link on this device: cloud is authoritative unless local has MORE data than remote.
          // This prevents a fresh/cleared device from silently overwriting real cloud data.
          const remoteData=remote||{};
          const remoteEntries=((remoteData.income||[]).length)+((remoteData.expenses||[]).length);
          const localEntries=((state.income||[]).length)+((state.expenses||[]).length);
          if(remoteEntries>=localEntries){
            useRemote=true;
          }else{
            useRemote=await showMergeChoice(remote,doc.data().updatedAt);
          }
        }
      }
      if(useRemote){
        replaceState(remote);   // fills any missing fields + keeps nextId above every existing id
        clearTimeout(cloudSyncTimer);cloudPushPending=false;
        localStorage.setItem('kwentadoV1',JSON.stringify(state));
        markCloudLinked(user.uid,remoteAt||Date.now());
      }else{
        await pushToCloud(true);
      }
    }else{
      // brand-new account - seed the cloud with whatever's local (usually defaults)
      await pushToCloud(true);
    }
    stateLoadedForUid=user.uid;   // only after a REAL comparison with the cloud copy
  }catch(e){
    console.error('Cloud load failed',e);
    toast('Could not reach cloud data - working offline for now','error');
  }
  setCloudSpinner(false);
}

/* Another phone/tablet may have saved newer data while this one sat open. Without this,
   the stale copy would overwrite it on the next save. We re-check when the app comes
   back to the foreground (throttled) and only pull when nothing local is waiting to upload. */
async function pullCloudIfNewer(){
  if(!cloudUser)return;
  if(stateLoadedForUid!==cloudUser.uid){
    // The first sync never completed (app was opened offline). Retry it now that we're back.
    if(cloudLoadInFlight||Date.now()-lastCloudPullAt<15000)return;
    lastCloudPullAt=Date.now();
    await loadStateForUser(cloudUser);
    if(stateLoadedForUid===cloudUser.uid){render();updateSidebarUsername();}
    return;
  }
  if(cloudPushPending||cloudPushing||cloudPulling)return;
  if(Date.now()-lastCloudPullAt<15000)return;
  lastCloudPullAt=Date.now();cloudPulling=true;
  try{
    const doc=await fbDb.collection('users').doc(cloudUser.uid).get();
    if(doc.exists&&doc.data().data){
      const at=doc.data().updatedAt||0;
      if(at>lastCloudUpdatedAt&&!cloudPushPending&&!cloudPushing){
        const raw=doc.data().data;
        const remote=(typeof raw==='string')?JSON.parse(raw):raw;
        replaceState(remote);
        lastCloudUpdatedAt=at;
        markCloudLinked(cloudUser.uid,at);
        localStorage.setItem('kwentadoV1',JSON.stringify(state));
        scheduleRender();updateSidebarUsername();
        toast('Updated with your latest data from another device ✓');
      }
    }
  }catch(e){console.warn('Cloud refresh failed',e);}
  cloudPulling=false;
}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')pullCloudIfNewer();});
window.addEventListener('online',pullCloudIfNewer);
window.addEventListener('focus',pullCloudIfNewer);

function updateAccountSettingsUI(){
  updateSettingsHome();
  const statusEl=document.getElementById('cloud-status-text');
  const outBtn=document.getElementById('cloud-signout-btn');
  const linkBtn=document.getElementById('cloud-link-btn');
  const guestSignoutWrap=document.getElementById('guest-signout-link-wrap');
  if(!cloudUser){
    if(statusEl)statusEl.textContent='Not signed in.';
    if(outBtn)outBtn.style.display='none';
    if(linkBtn)linkBtn.style.display='none';
    if(guestSignoutWrap)guestSignoutWrap.style.display='none';
    return;
  }
  if(cloudUser.isAnonymous){
    if(statusEl)statusEl.textContent='Signed in as a Guest - this account has no email attached. Link it to Google to make sure you never lose access.';
    if(linkBtn)linkBtn.style.display='';
    // Guests don't get the plain Sign Out button - signing out here is unrecoverable,
    // so it's tucked behind a smaller link that routes through a dedicated warning instead.
    if(outBtn)outBtn.style.display='none';
    if(guestSignoutWrap)guestSignoutWrap.style.display='block';
  }else{
    if(statusEl)statusEl.textContent='Signed in as '+(cloudUser.email||cloudUser.displayName||'your account')+' - data syncs automatically across your devices.';
    if(linkBtn)linkBtn.style.display='none';
    if(outBtn)outBtn.style.display='';
    if(guestSignoutWrap)guestSignoutWrap.style.display='none';
  }
}

function openGuestSignoutWarning(){
  document.getElementById('guest-signout-modal').style.display='flex';
}
function closeGuestSignoutWarning(){
  document.getElementById('guest-signout-modal').style.display='none';
}
function confirmGuestSignoutAnyway(){
  closeGuestSignoutWarning();
  doSignOut();
}
function authSignOut(){
  // Only reached for non-guest accounts now (real Sign Out button is hidden for guests).
  mtConfirm('Sign out of FINUITY on this device? Your data stays saved to your account in the cloud, and this device will reset to a clean app so someone else can use it.','🚪','Sign Out','var(--red)').then(ok=>{
    if(!ok)return;
    doSignOut();
  });
}
function doSignOut(){
  sessionStorage.removeItem('mtUnlocked');
  stateLoadedForUid=null;
  // wipe this device's local copy so the next person gets a fresh app, not your leftover data
  Object.keys(state).forEach(k=>delete state[k]);
  Object.assign(state,defaultState());
  localStorage.removeItem('kwentadoV1');
  localStorage.removeItem('mtTutDone');
  clearCloudLinked();bioClear();
  fbAuth.signOut();
}

async function authLinkToGoogle(){
  if(!cloudUser||!cloudUser.isAnonymous)return;
  const provider=new firebase.auth.GoogleAuthProvider();
  try{
    await cloudUser.linkWithPopup(provider);
    updateAccountSettingsUI();
    renderGuestBanner();
    toast('Linked to Google - your data is now backed by a real account ✓');
  }catch(e){
    console.error(e);
    toast('Linking failed: '+authFriendlyError(e),'error');
  }
}

/* ── CENTRAL AUTH CONTROLLER ── */
async function handleAuthState(user){
  cloudUser=user;
  updateAccountSettingsUI();
  if(!user){
    showLoginScreen();
    return;
  }
  await loadStateForUser(user);
  await migratePlaintextSecrets();
  if(!state.termsAccepted||state.termsAccepted.version!==LEGAL_VERSION){
    showTermsScreen();
    return;
  }
  if(!state.username){
    showOnboardingOrRegister();
    return;
  }
  if(forcePinResetAfterAuth){
    forcePinResetAfterAuth=false;
    pinClearFails('finAnswerLock');
    pinRecoveryActive=true;
    showPinSetup();
    return;
  }
  if(state.pinHash && !sessionStorage.getItem('mtUnlocked')){
    const pe=document.getElementById('auth-pin'),oe=document.getElementById('auth-overlay');
    // already showing (shown instantly at startup): leave it alone so typed digits aren't wiped
    if(!(pe&&pe.style.display==='block'&&oe&&oe.style.display==='flex'))showPinScreen();
    return;
  }
  sessionStorage.setItem('mtUnlocked','1');
  document.getElementById('auth-overlay').style.display='none';
  finAuthBootReveal();
  scheduleRender();
  updateSidebarUsername();
  if(!localStorage.getItem('mtTutDone')){showTutorial();}else{showSplash();}
}

if(window.firebaseInitFailed || typeof fbAuth==='undefined' || !fbAuth){
  // Firebase never came up - show a clear, honest error instead of letting
  // the rest of this script (150+ functions incl. render/show/toast) go
  // undefined and leaving a blank-looking dashboard on screen.
  document.addEventListener('DOMContentLoaded', showConnectionErrorScreen);
  if(document.readyState!=='loading') showConnectionErrorScreen();
}else{
  fbAuth.onAuthStateChanged(function(user){
    handleAuthState(user);
  });
}
function showConnectionErrorScreen(){
  finAuthBootReveal();
  const overlay=document.getElementById('auth-overlay');
  if(!overlay)return;
  overlay.style.display='flex';
  overlay.innerHTML=`<div style="max-width:340px;width:100%;text-align:center;padding:30px">
    <div style="width:52px;height:52px;margin:0 auto 18px;background:rgba(239,68,68,.12);border:1px solid rgba(239,68,68,.3);border-radius:14px;display:flex;align-items:center;justify-content:center">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="1" y1="1" x2="23" y2="23"/><path d="M16.72 11.06A10.94 10.94 0 0119 12.55"/><path d="M5 12.55a10.94 10.94 0 015.17-2.39"/><path d="M10.71 5.05A16 16 0 0122.58 9"/><path d="M1.42 9a15.91 15.91 0 014.7-2.88"/><path d="M8.53 16.11a6 6 0 016.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>
    </div>
    <div style="font-size:16px;font-weight:700;margin-bottom:8px">Can't connect right now</div>
    <div style="font-size:13px;color:var(--muted);line-height:1.6;margin-bottom:22px">FINUITY needs a connection to reach your account. Check your internet connection, then try again.</div>
    <button onclick="location.reload()" style="background:var(--accent);color:#080808;border:none;padding:11px 28px;border-radius:10px;font-size:14px;font-weight:700;cursor:pointer">Retry</button>
  </div>`;
}
const state=loadState();
document.body.classList.toggle('nums-hidden',!!state.hideBalances);
function finStock(el){finDrawStock(el);if(!el._ro&&window.ResizeObserver){el._ro=new ResizeObserver(function(){var w=el.clientWidth;if(w&&w!==el._w)finDrawStock(el)});el._ro.observe(el)}}
function finBuckets(tf){var iso=function(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')},ev=[],ok=/^\d{4}-\d\d-\d\d$/;
 (state.income||[]).forEach(function(e){var d=String(e.dateAdded||'').slice(0,10);if(!ok.test(d)){var m=new Date(e.month+' 1, '+e.year);if(isNaN(m))return;d=iso(m)}ev.push([d,1,+e.amount||0])});
 (state.expenses||[]).forEach(function(e){var d=String(e.date||'').slice(0,10);if(ok.test(d))ev.push([d,0,+e.amount||0])});
 if(!ev.length)return{b:[],tf:'D'};ev.sort(function(a,b){return a[0]<b[0]?-1:1});
 var span=(new Date(ev[ev.length-1][0])-new Date(ev[0][0]))/864e5;tf=tf||(span<=45?'D':span<=250?'W':'M');
 var key=function(d){if(tf==='D')return d;if(tf==='M')return d.slice(0,7)+'-01';var t=new Date(d+'T00:00:00');t.setDate(t.getDate()-(t.getDay()+6)%7);return iso(t)},map={};
 ev.forEach(function(e){var k=key(e[0]),b=map[k]||(map[k]={k:k,i:0,x:0});if(e[1])b.i+=e[2];else b.x+=e[2]});
 var out=[],t=new Date(key(ev[0][0])+'T00:00:00'),end=key(ev[ev.length-1][0]),g=0;
 while(iso(t)<=end&&g++<800){var k=iso(t);out.push(map[k]||{k:k,i:0,x:0});if(tf==='D')t.setDate(t.getDate()+1);else if(tf==='W')t.setDate(t.getDate()+7);else t.setMonth(t.getMonth()+1)}
 return{b:out,tf:tf}}
function finDrawStock(el){var D=finBuckets(el._tf),tf=D.tf,W=el._w=el.clientWidth||320,H=210,L=46,R=20,T=14,B=22,sy=window.FinX?FinX.sym():'₱',BL='#5b7be0',RD='#f04848';
 if(!D.b.length){el.innerHTML='<div class="empty"><div class="empty-sub">Add income and expenses to see your chart.</div></div>';return}
 var pw=W-L-R,bs=D.b.slice(-Math.max(7,Math.floor(pw/12))),n=bs.length,mx=Math.max.apply(null,[1].concat(bs.map(function(c){return Math.max(c.i,c.x)}))),top=mx*1.1;
 var x=function(i){return n<2?L+pw/2:L+i*pw/(n-1)},y=function(v){return T+(H-T-B)*(1-v/top)},cp=function(v){return sy+(v>=1e6?(v/1e6).toFixed(1)+'M':v>=1e4?Math.round(v/1e3)+'k':v>=1e3?(v/1e3).toFixed(1)+'k':Math.round(v))};
 var lab=function(k,long){var t=new Date(k+'T00:00:00');return tf==='M'?t.toLocaleDateString(undefined,long?{month:'long',year:'numeric'}:{month:'short',year:'2-digit'}):(tf==='W'&&long?'Week of ':'')+t.toLocaleDateString(undefined,{month:'short',day:'numeric'})};
 var g='<defs><pattern id="fsg" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M16 0H0V16" fill="none" stroke="rgba(120,160,220,.13)"/></pattern></defs><rect x="0" y="0" width="'+W+'" height="'+H+'" fill="url(#fsg)"/>',i,every=Math.max(1,Math.ceil(n/Math.max(2,Math.floor(pw/56))));
 for(i=0;i<=4;i++){var v=top*i/4,yy=y(v).toFixed(1);g+='<line x1="'+L+'" x2="'+(W-R)+'" y1="'+yy+'" y2="'+yy+'" stroke="rgba(120,160,220,.22)"/><text x="'+(L-6)+'" y="'+(+yy+3)+'" text-anchor="end" font-size="9" fill="var(--muted)">'+cp(v)+'</text>'}
 bs.forEach(function(c,j){if((n-1-j)%every===0)g+='<text x="'+x(j).toFixed(1)+'" y="'+(H-7)+'" text-anchor="middle" font-size="9" fill="var(--muted)">'+lab(c.k)+'</text>'});
 var ln=function(f,col){var p=bs.map(function(c,j){return x(j).toFixed(1)+','+y(c[f]).toFixed(1)}),s='';
  if(n<2)return '<circle cx="'+x(0)+'" cy="'+y(bs[0][f])+'" r="5" fill="'+col+'"/>';
  var ax=x(n-1),ay=y(bs[n-1][f]),bx=x(n-2),by=y(bs[n-2][f]),a=Math.atan2(ay-by,ax-bx),tx=ax+7*Math.cos(a),ty=ay+7*Math.sin(a);
  return '<polyline points="'+p.join(' ')+'" fill="none" stroke="'+col+'" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/><polygon points="'+tx.toFixed(1)+','+ty.toFixed(1)+' '+(tx-13*Math.cos(a-.5)).toFixed(1)+','+(ty-13*Math.sin(a-.5)).toFixed(1)+' '+(tx-13*Math.cos(a+.5)).toFixed(1)+','+(ty-13*Math.sin(a+.5)).toFixed(1)+'" fill="'+col+'"/>'};
 var bt=[['D','Day'],['W','Week'],['M','Month']].map(function(b){var on=tf===b[0];return '<button data-t="'+b[0]+'" title="'+b[1]+'s" style="border:1px solid '+(on?'var(--accent)':'var(--border2)')+';background:'+(on?'var(--accent-bg)':'transparent')+';color:'+(on?'var(--accent)':'var(--muted)')+';font:700 11px var(--font-b);padding:3px 9px;border-radius:6px;cursor:pointer">'+b[0]+'</button>'}).join('');
 var sum=function(f){return bs.reduce(function(s,c){return s+c[f]},0)},head=function(c){var I=c?c.i:sum('i'),X=c?c.x:sum('x');return '<span style="font-size:11px;color:var(--muted)">'+(c?lab(c.k,1):'Whole chart')+'</span><div style="display:flex;gap:14px;flex-wrap:wrap"><span style="font:700 15px var(--font-d);color:'+BL+'">&#9650; '+fmt(I)+'</span><span style="font:700 15px var(--font-d);color:'+RD+'">&#9660; '+fmt(X)+'</span></div>'};
 el.innerHTML='<div style="display:flex;align-items:flex-start;gap:10px;margin-bottom:8px;flex-wrap:wrap"><div id="fs-head" style="min-height:38px">'+head()+'</div><span style="margin-left:auto;display:flex;gap:4px">'+bt+'</span></div><div style="display:flex;gap:14px;font-size:11px;color:var(--muted);margin-bottom:6px"><span><b style="color:'+BL+'">&#9472;&#9472;</b> Income</span><span><b style="color:'+RD+'">&#9472;&#9472;</b> Expenses</span></div>'
 +'<div style="position:relative;background:var(--surface2);border:1px solid var(--border);border-radius:10px;overflow:hidden"><svg width="'+W+'" height="'+H+'" style="display:block;touch-action:pan-y;user-select:none">'+g+ln('x',RD)+ln('i',BL)
 +'<line id="fs-x" y1="'+T+'" y2="'+(H-B)+'" stroke="var(--muted)" stroke-dasharray="3 3" style="display:none"/><circle id="fs-di" r="5" fill="'+BL+'" stroke="var(--surface2)" stroke-width="2" style="display:none"/><circle id="fs-de" r="5" fill="'+RD+'" stroke="var(--surface2)" stroke-width="2" style="display:none"/><rect id="fs-hit" x="'+L+'" y="0" width="'+pw+'" height="'+H+'" fill="transparent"/></svg><div id="fs-tip" style="display:none;position:absolute;top:6px;pointer-events:none;background:var(--surface3);border:1px solid var(--border2);border-radius:10px;padding:8px 10px;font-size:12px;line-height:1.6;box-shadow:var(--shadow);white-space:nowrap;z-index:3"></div></div>';
 el.querySelectorAll('button[data-t]').forEach(function(b){b.onclick=function(){el._tf=b.dataset.t;finDrawStock(el)}});
 var q=function(s){return el.querySelector(s)},hit=q('#fs-hit'),tip=q('#fs-tip'),hd=q('#fs-head');
 var show=function(e){var bx=hit.getBoundingClientRect(),j=n<2?0:Math.max(0,Math.min(n-1,Math.round((e.clientX-bx.left)/bx.width*(n-1)))),c=bs[j],px=x(j),net=c.i-c.x;
  q('#fs-x').setAttribute('x1',px);q('#fs-x').setAttribute('x2',px);q('#fs-x').style.display='';hd.innerHTML=head(c);
  [['#fs-di',c.i],['#fs-de',c.x]].forEach(function(a){var d=q(a[0]);d.setAttribute('cx',px);d.setAttribute('cy',y(a[1]));d.style.display=''});
  var row=function(a,b,col){return '<div>'+a+' <b style="float:right;margin-left:14px;color:'+col+'">'+b+'</b></div>'};
  tip.innerHTML='<div style="font-weight:700;margin-bottom:2px">'+lab(c.k,1)+'</div>'+row('Income',fmt(c.i),BL)+row('Expenses',fmt(c.x),RD)+'<div style="border-top:1px solid var(--border2);margin-top:3px;padding-top:2px">'+row('Net',fmt(net),net>=0?BL:RD)+'</div>';
  tip.style.display='block';var tw=tip.offsetWidth;tip.style.left=(px+tw+18>W?Math.max(0,px-tw-10):px+12)+'px'};
 var hide=function(){['#fs-x','#fs-di','#fs-de','#fs-tip'].forEach(function(s){q(s).style.display='none'});hd.innerHTML=head()};
 hit.addEventListener('pointermove',show);hit.addEventListener('pointerdown',show);hit.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse')hide()})}
function toggleHeroWallets(){window._heroWalletsOpen=!window._heroWalletsOpen;_schedulePartial([renderDash]);}
function toggleHeroPanel(){const c=document.querySelector('.hero-card');if(!c)return;const o=c.classList.toggle('open');const b=document.getElementById('hero-toggle');if(b)b.setAttribute('aria-expanded',o);}
function dashTab(t){
  ['recent','trend'].forEach(k=>{const p=document.getElementById('pane-'+k),b=document.getElementById('tab-'+k);if(p)p.hidden=(k!==t);if(b){b.classList.toggle('on',k===t);b.setAttribute('aria-selected',k===t);}});
  if(t==='trend')_schedulePartial([renderDash]);
}
function fmt(n){return window.FinX?FinX.money(n):'₱'+Number(n).toLocaleString('en-PH',{minimumFractionDigits:2,maximumFractionDigits:2});}
const EYE_ON_ICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';
const EYE_OFF_ICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.94 10.94 0 0112 20c-7 0-11-8-11-8a21.8 21.8 0 015.06-6.06M9.9 4.24A10.94 10.94 0 0112 4c7 0 11 8 11 8a21.77 21.77 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>';
// Every amount that can be hidden is wrapped in <span class="mv">. The real number is always in the page and a CSS rule
// (body.nums-hidden .mv) covers it with bullets, so hide/show is a smooth crossfade: no re-render, no layout jump.
function fmtBal(n){return '<span class="mv">'+fmt(n)+'</span>';}
function toggleHideBalances(){state.hideBalances=!state.hideBalances;save();syncEyeButtons();}
function syncEyeButtons(){
  const hidden=!!state.hideBalances;
  document.body.classList.toggle('nums-hidden',hidden);
  // hidden amounts are removed from the accessibility tree too, so a screen reader does not read them out
  document.querySelectorAll('.mv').forEach(el=>{if(hidden){if(el.getAttribute('aria-hidden')!=='true')el.setAttribute('aria-hidden','true');}else if(el.hasAttribute('aria-hidden'))el.removeAttribute('aria-hidden');});
  ['eye-hero','eye-balpage'].forEach(id=>{
    const b=document.getElementById(id);
    if(!b)return;
    if(b.dataset.on!==String(hidden)){b.innerHTML=hidden?EYE_OFF_ICON:EYE_ON_ICON;b.dataset.on=String(hidden);}
    b.classList.toggle('on',hidden);
    b.setAttribute('aria-pressed',String(hidden));
    b.setAttribute('aria-label',hidden?'Show numbers':'Hide numbers');
    b.title=hidden?'Show numbers':'Hide numbers';
  });
}
function fmtDate(d){if(!d)return'';const p=d.split('-');if(p.length===3)return p[1]+'/'+p[2]+'/'+p[0].slice(2);return d;}
function uid(){return ++state.nextId;}
function clamp(v,lo,hi){return Math.min(hi,Math.max(lo,v));}

function esc(s){const d=document.createElement('div');d.textContent=s;return d.innerHTML;}
function escAttr(s){return esc(s).replace(/"/g,'&quot;').replace(/'/g,'&#39;');} // esc() alone doesn't escape quotes - needed when inserting into an HTML attribute value
function toast(msg,type='ok'){
  const el=document.getElementById('toast');
  const icon=document.getElementById('toast-icon');
  const text=document.getElementById('toast-text');
  text.textContent=(window.FinIcons?FinIcons.strip(msg):msg);
  if(type==='error'){icon.innerHTML='<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>';icon.style.stroke='var(--red)';}
  else{icon.innerHTML='<polyline points="20,6 9,17 4,12"/>';icon.style.stroke='var(--accent)';}
  el.classList.add('show');clearTimeout(el._t);
  el._t=setTimeout(()=>el.classList.remove('show'),2400);
}

/* ── Settings menu navigation ── */
const SET_TITLES={streak:'Streak & Badges',personal:'Personal Information',appearance:'Appearance',region:'Language & Currency',security:'PIN & Security',auto:'Automation & Recurring',data:'Data & Backup',legal:'Privacy & Legal',about:'About'};
function openSetPanel(key){
  const home=document.getElementById('set-home'),det=document.getElementById('set-detail');
  if(!home||!det)return;
  document.querySelectorAll('#set-detail .set-panel').forEach(p=>p.classList.toggle('open',p.dataset.panel===key));
  const t=document.getElementById('set-detail-title');if(t)t.textContent=SET_TITLES[key]||'';
  home.style.display=key?'none':'';
  det.style.display=key?'block':'none';
  window.scrollTo({top:0});
}
function closeSetPanel(){openSetPanel(null);}
function logOutFromSettings(){
  if(cloudUser&&cloudUser.isAnonymous)openGuestSignoutWarning();else authSignOut();
}
function updateSettingsHome(){
  const box=document.getElementById('set-sync');if(!box)return;
  const ic=document.getElementById('set-sync-ic'),t=document.getElementById('set-sync-t'),sub=document.getElementById('set-sync-s'),btn=document.getElementById('set-sync-btn'),mail=document.getElementById('set-pmail');
  if(!cloudUser){box.style.display='none';if(mail)mail.textContent='Not signed in';return;}
  box.style.display='flex';
  if(cloudUser.isAnonymous){
    box.classList.add('guest');ic.innerHTML=FinIcons.ic('alert');t.textContent='Guest account';
    sub.textContent='Data is stored only on this device. Link Google to back it up.';
    btn.style.display='';if(mail)mail.textContent='Guest account';
  }else{
    box.classList.remove('guest');ic.innerHTML=FinIcons.ic('cloud');t.textContent='Cloud sync is on';
    sub.textContent='Your data syncs automatically across your devices.';
    btn.style.display='none';if(mail)mail.textContent=cloudUser.email||cloudUser.displayName||'Signed in';
  }
}

const MONEY_PAGES=['income','expenses','loans','balances','goals'];
function openMoney(){let p='expenses';try{const v=localStorage.getItem('mtMoneyTab');if(MONEY_PAGES.includes(v))p=v;}catch(e){}show(p);}
function show(id){
  document.querySelectorAll('.section').forEach(s=>s.classList.remove('active'));
  document.querySelectorAll('.nav-item,.bnav-item,.mt-tab').forEach(b=>b.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  document.querySelectorAll(`[data-page="${id}"]`).forEach(el=>el.classList.add('active'));
  if(MONEY_PAGES.includes(id)){try{localStorage.setItem('mtMoneyTab',id);}catch(e){}document.querySelectorAll('.bnav-item[data-group="money"]').forEach(el=>el.classList.add('active'));}
  if(id==='export')document.querySelectorAll('[data-page="settings"]').forEach(el=>el.classList.add('active'));
  document.getElementById('topbar-title').textContent=PAGE_TITLES[id]||id;
  document.body.dataset.page=id;
  document.querySelectorAll('.mt-tab.active').forEach(t=>{const bar=t.parentElement;if(bar&&bar.clientWidth)bar.scrollLeft=t.offsetLeft-(bar.clientWidth-t.offsetWidth)/2;});
  if(id==='settings')openSetPanel(null);
  _schedulePartial([]); // renders only the page being opened (full render for pages without a mapping)
  window.scrollTo({top:0,behavior:'smooth'});
}

let gPressed=false,gTimer;
document.addEventListener('keydown',e=>{
  if(e.target.tagName==='INPUT'||e.target.tagName==='SELECT'||e.target.tagName==='TEXTAREA')return;
  if(e.key==='Escape'){document.getElementById('shortcuts-overlay').classList.remove('show');return;}
  if(e.key==='?'){document.getElementById('shortcuts-overlay').classList.add('show');return;}
  if(e.key==='g'||e.key==='G'){gPressed=true;clearTimeout(gTimer);gTimer=setTimeout(()=>{gPressed=false;},1500);return;}
  if(gPressed){const map={d:'dashboard',i:'income',b:'balances',e:'expenses',l:'loans',x:'export'};const dest=map[e.key.toLowerCase()];if(dest){show(dest);gPressed=false;}}
});
function closeShortcuts(e){if(e.target===document.getElementById('shortcuts-overlay'))document.getElementById('shortcuts-overlay').classList.remove('show');}
function setExpFilter(val,el){expFilter=val;document.querySelectorAll('#exp-filter-bar .pill').forEach(p=>p.classList.remove('active'));el.classList.add('active');renderExpenses();}

function renderGuestBanner(){
  // Guest safety reminder: a small "Not backed up" pill in the top bar (always there, never in the way).
  // The full explanation lives in a bottom sheet that opens when the pill is tapped, once automatically
  // when real data first builds up (3+ entries), and again 7 days after "Remind me in 7 days".
  const pill=document.getElementById('guest-pill');
  const isGuest=!!(cloudUser&&cloudUser.isAnonymous);
  if(pill)pill.style.display=isGuest?'inline-flex':'none';
  if(!isGuest)return;
  const entryCount=(state.income||[]).length+(state.expenses||[]).length+(state.loans||[]).length+(state.goals||[]).length;
  const milestoneDue=entryCount>=3&&localStorage.getItem('mtGuestNudge3Shown')!=='1';
  const remindAt=parseInt(localStorage.getItem('mtGuestRemindAt')||'0');
  const remindDue=!!remindAt&&Date.now()>=remindAt;
  if(milestoneDue||remindDue)scheduleGuestSheet();
}
let _gsTimer=null;
function _overlayBusy(){
  const ids=['auth-overlay','welcome-splash','tutorial-overlay','shortcuts-overlay','fa-quick','guest-signout-modal'];
  const els=ids.map(i=>document.getElementById(i)).concat([...document.querySelectorAll('.pin-overlay,[id$="-modal"]')]);
  if(els.some(e=>e&&getComputedStyle(e).display!=='none'&&getComputedStyle(e).visibility!=='hidden'))return true;
  try{if(window.FinTour&&FinTour.isActive&&FinTour.isActive())return true;}catch(e){}
  return false;
}
function scheduleGuestSheet(){
  if(_gsTimer)return;
  _gsTimer=setTimeout(()=>{
    _gsTimer=null;
    const dash=document.getElementById('dashboard');
    if(!dash||!dash.classList.contains('active')||_overlayBusy())return; // try again on the next render
    if(!(cloudUser&&cloudUser.isAnonymous))return;
    localStorage.setItem('mtGuestNudge3Shown','1');
    localStorage.removeItem('mtGuestRemindAt');
    openGuestSheet();
  },900);
}
function openGuestSheet(){
  const el=document.getElementById('guest-sheet');if(!el)return;
  el.classList.add('show');el.setAttribute('aria-hidden','false');
  const b=el.querySelector('.gs-btn');if(b)setTimeout(()=>b.focus({preventScroll:true}),60);
}
function closeGuestSheet(){
  const el=document.getElementById('guest-sheet');if(!el)return;
  el.classList.remove('show');el.setAttribute('aria-hidden','true');
}
function guestRemindLater(){
  localStorage.setItem('mtGuestRemindAt',String(Date.now()+7*24*60*60*1000));
  closeGuestSheet();
  toast("OK - we'll remind you in 7 days");
}
function populateReportYears(){
  const sel=document.getElementById('report-month');if(!sel)return;
  const cur=new Date().getFullYear();const ys=new Set([cur,cur-1,cur-2]);
  state.income.forEach(i=>{if(i.year)ys.add(i.year);});
  state.expenses.forEach(e=>{const d=ldate(e.date);if(!isNaN(d))ys.add(d.getFullYear());});
  const prev=sel.value;
  sel.querySelectorAll('option[data-yr]').forEach(o=>o.remove());
  const anchor=sel.querySelector('option[disabled]');
  [...ys].sort((a,b)=>b-a).forEach(y=>{const o=document.createElement('option');o.value='year-'+y;o.textContent='Year '+y;o.setAttribute('data-yr','1');sel.insertBefore(o,anchor);});
  if([...sel.options].some(o=>o.value===prev))sel.value=prev;
}
let _renderPending=false;
let _partialPending=false;
const _pendingRenders=new Set();
function scheduleRender(){
  // Coalesces multiple back-to-back render() calls into a single paint frame.
  // A full render always wins over any queued partial one.
  if(_renderPending)return;
  _renderPending=true;
  _pendingRenders.clear();
  requestAnimationFrame(function(){ _renderPending=false; _pendingRenders.clear(); render(); });
}

// Deferred feature scripts (Fin's week, VIP, Bills, the pet) run after this file, so a fast sign-in can paint the first
// screen before they exist. Render once more when they have all loaded so nothing is missing or computed without them.
document.addEventListener('DOMContentLoaded',function(){try{if(state&&state.username)scheduleRender();}catch(e){}});

// ── PARTIAL RENDER SYSTEM (speed) ─────────────────────────────────────────
// A full render() rebuilds every section. After a single action only what changed
// needs rebuilding, 3-5x less work. Two rules keep it correct:
//  1. whatever page the person is looking at is ALWAYS refreshed too, so nothing visible
//     can go stale (e.g. goals use expenses, a settled loan adds an income row);
//  2. pages that are not on screen are rebuilt by show() the moment they are opened.
// Anything this table does not know about (e.g. the Export page) falls back to a full render.
function renderExtras(){
  // things the full render() also did: guest reminder, Learn card/insights, streak
  renderGuestBanner();
  try{if(window.FinLearn)FinLearn.render();}catch(e){}
  try{if(window.FinStreak)FinStreak.tick();}catch(e){}
  try{if(window.FinLife)FinLife.tick();}catch(e){}   // Fin's week card on the dashboard
  try{if(window.FinVip)FinVip.tick();}catch(e){}     // VIP card (Settings) + wallet meter (Balances)
  try{if(window.FinBills)FinBills.tick();}catch(e){} // Bills first card on the dashboard
  // one-tap repeat chips (Expenses) and the Automation card (Settings) are added after a full render, so refresh them here
  try{const _s=document.querySelector('.section.active');if(_s&&(_s.id==='expenses'||_s.id==='settings')&&window.finAutoPost)finAutoPost();}catch(e){}
}
const _PAGE_RENDER={
  dashboard:[renderDash,renderBalances,syncEyeButtons,renderExtras],
  income:[renderIncome,updateBadges,renderExtras],
  expenses:[renderExpenses,updateBadges,renderExtras],
  loans:[renderLoans,updateBadges,renderExtras],
  balances:[renderBalances,syncEyeButtons,renderExtras],
  goals:[renderGoals,updateBadges,renderExtras],
  settings:[renderSettings,renderGuestBanner,renderExtras],
  learn:[renderExtras]
};
// The big list/page builders only matter while their own page is on screen; show() rebuilds a page
// the moment it is opened, so skipping them while hidden never leaves anything stale.
const _PAGE_OWNED=new Map([[renderExpenses,'expenses'],[renderIncome,'income'],[renderLoans,'loans'],[renderGoals,'goals'],[renderSettings,'settings']]);
function _schedulePartial(fns){
  const sec=document.querySelector('.section.active');
  const pageFns=sec?_PAGE_RENDER[sec.id]:null;
  if(!pageFns){scheduleRender();return;}
  fns.concat(pageFns).forEach(function(f){_pendingRenders.add(f);});
  if(_renderPending||_partialPending)return;
  _partialPending=true;
  requestAnimationFrame(function(){
    _partialPending=false;
    if(_renderPending)return; // a full render was requested meanwhile and will cover everything
    const now=document.querySelector('.section.active'),nowId=now?now.id:'';
    const toRun=[..._pendingRenders];_pendingRenders.clear();
    if(!_PAGE_RENDER[nowId]){scheduleRender();return;} // moved to a page without a partial mapping (e.g. Export)
    toRun.forEach(function(fn){
      const owner=_PAGE_OWNED.get(fn);
      if(owner&&owner!==nowId)return; // hidden page: rebuilt by show() when opened
      try{fn();}catch(e){console.warn('render',e);}
    });
  });
}
// Targeted helpers: used instead of save();scheduleRender() at each call site
function renderAfterExpense(){_schedulePartial([renderExpenses,renderDash,renderBalances,updateBadges,syncEyeButtons,renderExtras]);}
function renderAfterIncome(){_schedulePartial([renderIncome,renderDash,renderBalances,updateBadges,syncEyeButtons,renderExtras]);}
function renderAfterLoan(){_schedulePartial([renderLoans,renderDash,renderBalances,updateBadges,renderExtras]);}
function renderAfterGoal(){_schedulePartial([renderGoals,renderDash,renderBalances,updateBadges,renderExtras]);}
function renderAfterWallet(){_schedulePartial([renderBalances,renderDash,renderIncome,renderExpenses,renderLoans,updateBadges,syncEyeButtons]);}
function renderAfterSettings(){_schedulePartial([renderSettings,renderDash,renderGuestBanner,syncEyeButtons]);}
function renderAfterBudget(){_schedulePartial([renderGoals,renderDash]);}
function renderAfterBills(){_schedulePartial([renderDash,renderExtras]);}
function renderAfterHide(){_schedulePartial([renderBalances,renderDash,renderIncome,renderExpenses,renderLoans,renderGoals,syncEyeButtons]);}
function render(){renderBalances();renderDash();renderIncome();renderExpenses();renderLoans();renderGoals();renderSettings();updateBadges();syncEyeButtons();renderGuestBanner();populateReportYears();try{if(window.FinLearn)FinLearn.render();}catch(e){}try{if(window.FinStreak)FinStreak.tick();}catch(e){}try{if(window.FinLife)FinLife.tick();}catch(e){}try{if(window.FinVip)FinVip.tick();}catch(e){}try{if(window.FinBills)FinBills.tick();}catch(e){}}
function updateBadges(){
  document.getElementById('nav-badge-income').textContent=state.income.length;
  document.getElementById('nav-badge-expenses').textContent=state.expenses.length;
  document.getElementById('nav-badge-loans').textContent=state.loans.filter(l=>!l.settled).length;
  document.getElementById('nav-badge-goals').textContent=(state.goals||[]).length;
}

/* ── DASHBOARD ── */
function renderDash(){
  const now=new Date();
  document.getElementById('dash-date').textContent=now.toLocaleDateString('en-PH',{weekday:'long',year:'numeric',month:'long',day:'numeric'});
  // Personalized greeting
  const _h=now.getHours();
  const _gr=_h<12?'Good morning':_h<17?'Good afternoon':'Good evening';
  const _nm=state.username?(', '+esc(state.username)):'';
  const _gEl=document.getElementById('dash-greeting');
  if(_gEl)_gEl.innerHTML=_gr+_nm+' <span class="wave" aria-hidden="true">\u{1F44B}</span>';
  document.getElementById('topbar-date').textContent=now.toLocaleDateString('en-PH',{month:'short',day:'numeric',year:'numeric'});

  const totalBal=(state.wallets||[]).reduce((a,w)=>a+w.balance,0);
  const totalInc=state.income.reduce((a,b)=>a+b.amount,0);
  const totalExp=state.expenses.reduce((a,b)=>a+b.amount,0);
  const totalPay=state.loans.filter(l=>l.type==='payable'&&!l.settled).reduce((a,b)=>a+b.amount,0);
  const totalRec=state.loans.filter(l=>l.type==='receivable'&&!l.settled).reduce((a,b)=>a+b.amount,0);
  const net=totalInc-totalExp;

  // THIS MONTH SNAPSHOT
  const curMonthName=MONTH_ORDER[now.getMonth()];
  const curYear=now.getFullYear();
  const curInc=state.income.filter(i=>i.month===curMonthName&&(i.year||curYear)===curYear).reduce((a,b)=>a+b.amount,0);
  // Filter this month's expenses once - reused for the total and the category breakdown
  const _curMonthExp=state.expenses.filter(e=>{const d=ldate(e.date);return !isNaN(d)&&d.getMonth()===now.getMonth()&&d.getFullYear()===curYear;});
  const curExp=_curMonthExp.reduce((a,b)=>a+b.amount,0);
  // Bills first: money already promised to bills not yet paid this month is not "left to spend"
  const _bills=(window.FinBills&&FinBills.count&&FinBills.count())?1:0;
  const _unpaidBills=_bills?FinBills.unpaid():0;
  const curRem=curInc-curExp-_unpaidBills;
  // Biggest category this month
  const catTotals={};
  _curMonthExp.forEach(e=>{const c=e.cat||'other-exp';catTotals[c]=(catTotals[c]||0)+e.amount;});
  const topCatEntry=Object.entries(catTotals).sort((a,b)=>b[1]-a[1])[0];
  const topCatStr=topCatEntry?`${catHTML(topCatEntry[0])} ate <strong>${curExp>0?Math.round(topCatEntry[1]/curExp*100):0}%</strong> of your spend`:'No expenses yet this month';
  const _f=n=>'<span class="mv">'+fmt(n).replace(/\.00$/,'')+'</span>';
  const _m=n=>fmtBal(n);
  const _daysLeft=new Date(curYear,now.getMonth()+1,0).getDate()-now.getDate();
  const _elapsed=now.getDate()/new Date(curYear,now.getMonth()+1,0).getDate();
  const _tl=(function(){try{return (localStorage.getItem('finLang')||'')==='tl';}catch(e){return false;}})();
  let _say,_tone;
  if(curInc<=0){_tone='idle';_say=(state.income.length===0&&state.expenses.length===0)?(_tl?'Uy, tara! Simulan natin sa unang kita o gastos mo. Tutulungan kitang gumawa ng mas malinaw na plan—walang judgment.':"Hey, let's start small. Log your first income or expense, and I'll help you make sense of your money—no judgment."):(_tl?'I-add mo muna ang kita mo para makita natin kung ano ang natitira.':"Add your income so we can work out what is available to you this month.");}
  else if(curRem<0){_tone='over';_say=_tl?`${_m(Math.abs(curRem))} na ang lampas mo ngayong buwan. Tingnan natin kung ano ang puwedeng bawasan.`:`You're ${_m(Math.abs(curRem))} over this month. Let's look at what to trim first.`;}
  else if(curRem<curInc*0.1){_tone='tight';_say=_tl?`${_m(curRem)} na lang at ${_daysLeft} araw pa. Mga kailangan lang muna.`:`Only ${_m(curRem)} left with ${_daysLeft} day${_daysLeft===1?'':'s'} to go. Essentials only for now.`;}
  else if(curExp/curInc>_elapsed+0.15){_tone='watch';_say=_tl?'Mas mabilis ang gastos mo kaysa sa takbo ng buwan. Dahan-dahan muna.':"You're spending faster than the month is moving. Ease off a little.";}
  else{_tone='good';
    const _bl=state.budgetLimit>0?state.budgetLimit:0;
    if(_bl&&curExp>_bl)_say=_tl?`${_f(curExp-_bl)} na ang lampas mo sa budget. Kaya pa ng kita mo, pero dahan-dahan na.`:`You're ${_f(curExp-_bl)} past your budget. Your income still covers it, but ease off.`;
    else if(_bl)_say=_tl?`Maayos ang takbo mo. ${_f(_bl-curExp)} pa ang natitira sa ${_f(_bl)} na budget mo.`:`You're on pace. ${_f(_bl-curExp)} left in your ${_f(_bl)} budget.`;
    else _say=_tl?`Maayos ang takbo mo. ${_f(curRem)} pa ang natitira.`:`You're on pace. ${_f(curRem)} is still yours this month.`;
  }
  // second line: say where the money went in plain words (no percentages)
  let _ins='';
  if(_tone!=='idle'&&topCatEntry&&curExp>0){
    const _k=topCatEntry[0],_a=_f(topCatEntry[1]),_most=topCatEntry[1]/curExp>=0.6;
    const _EN={food:['Food is the biggest bite so far, ','Most of it went to food, '],transport:['Rides and fares are the biggest bite, ','Most of it went to rides and fares, '],shopping:['Shopping is leading at ','Most of it went to shopping, '],utilities:['Bills are the biggest bite, ','Most of it went to bills, '],entertainment:['Fun is leading at ','Most of it went to fun stuff, '],health:['Health is the biggest bite, ','Most of it went to health, '],'loan-payment':['Loan payments are the biggest bite, ','Most of it went to loan payments, '],'other-exp':['"Other" is the biggest bite, ','Most of it went to "other", ']};
    const _TL={food:['Pagkain ang pinakamalaki mong gastos, ','Karamihan napunta sa pagkain, '],transport:['Pamasahe ang pinakamalaki mong gastos, ','Karamihan napunta sa pamasahe, '],shopping:['Pamimili ang nangunguna, ','Karamihan napunta sa pamimili, '],utilities:['Mga bayarin ang pinakamalaki, ','Karamihan napunta sa mga bayarin, '],entertainment:['Libangan ang nangunguna, ','Karamihan napunta sa libangan, '],health:['Kalusugan ang pinakamalaki, ','Karamihan napunta sa kalusugan, '],'loan-payment':['Bayad sa utang ang pinakamalaki, ','Karamihan napunta sa bayad sa utang, '],'other-exp':['Iba-iba ang pinakamalaki, ','Karamihan napunta sa iba-iba, ']};
    const _pair=(_tl?_TL:_EN)[_k];
    if(_pair)_ins=_pair[_most?1:0]+_a+'.';
  }

  const _insBase=_ins;   // where the money went, without the bills sentence (that has its own topic)
  const _spentPct=curInc>0?clamp(Math.round(curExp/curInc*100),0,100):0;
  if(_unpaidBills>0&&_tone!=='idle'){const _bt=_tl?`${_f(_unpaidBills)} pa ang bayarin na hindi pa bayad.`:`${_f(_unpaidBills)} in bills still to pay.`;_ins=_ins?_ins+' '+_bt:_bt;}

  // -- Fin talks like a person: a greeting, then one topic at a time. fin-dock.js plays these lines in his bubble;
  //    the page keeps the status line (_say) as its own copy for when Fin is minimized or switched off. --
  const _talk=[];
  try{
    const _wd=now.getDay();
    const _flav=(_tl?['Masayang Linggo!','Bagong linggo, bagong simula.','','Kalagitnaan na ng linggo.','','Biyernes na!','Enjoy ang weekend.']
                    :['Enjoy your Sunday.','New week, fresh start.','','Halfway through the week.','','Happy Friday!','Enjoy the weekend.'])[_wd];
    const _hi=(_tl?(_h<12?'Magandang umaga':_h<17?'Magandang hapon':'Magandang gabi'):_gr)+(state.username?', '+esc(state.username):'')+'!';
    _talk.push({k:'greet',t:_hi+' <span aria-hidden="true">\u{1F44B}</span>'+(_flav?' '+_flav:'')});
    _talk.push({k:'status',t:_say});
    if(_tone!=='idle'){
      const _ord=n=>{const q=['th','st','nd','rd'],v=n%100;return n+(q[(v-20)%10]||q[v]||q[0]);};
      // bills due or overdue
      if(window.FinBills&&FinBills.count&&FinBills.count()){
        const _bv=FinBills.view().items.filter(it=>it.st==='over'||it.st==='today'||it.st==='soon');
        if(_bv.length){
          const it=_bv[0],nm=esc(it.b.name),amt=_f(it.b.amount),dd=it.due-now.getDate(),more=_bv.length-1;
          let t;
          if(it.st==='over')t=_tl?`Paalala: ${nm} (${amt}) ay due noong ika-${it.due} at hindi pa bayad.`:`Quick heads-up: ${nm} (${amt}) was due on the ${_ord(it.due)} and isn't marked paid yet.`;
          else if(it.st==='today')t=_tl?`Due ngayon ang ${nm}, ${amt}.${more?` May ${more} pang paparating.`:''}`:`${nm} is due today, ${amt}.${more?` And ${more} more coming up.`:''}`;
          else t=_tl?`${dd} araw na lang bago ang ${nm} (${amt}).`:`${nm} (${amt}) is due in ${dd} day${dd===1?'':'s'}.`;
          _talk.push({k:'bills',t});
        }
      }
      // loans due within a week (or overdue)
      const _t0=new Date(now).setHours(0,0,0,0);
      const _lo=state.loans.filter(l=>!l.settled&&l.due&&l.amount>0).map(l=>({l,d:Math.round((ldate(l.due).setHours(0,0,0,0)-_t0)/864e5)})).filter(x=>!isNaN(x.d)&&x.d<=7).sort((a,b)=>a.d-b.d)[0];
      if(_lo){
        const nm=esc(_lo.l.name),amt=_f(_lo.l.amount),d=_lo.d,pay=_lo.l.type==='payable';
        const when=_tl?(d<0?'lampas na sa due date':d===0?'due ngayon':`due sa ${d} araw`):(d<0?'it\'s overdue':d===0?'it\'s due today':`due in ${d} day${d===1?'':'s'}`);
        _talk.push({k:'loan',t:pay?(_tl?`Utang mo kay ${nm}: ${amt}, ${when}.`:`You owe ${nm} ${amt}, ${when}.`)
                                 :(_tl?`May utang sa iyo si ${nm}: ${amt}, ${when}. Baka puwede mo nang paalalahanan.`:`${nm} owes you ${amt}, ${when}. Maybe a gentle reminder?`)});
      }
      // streak
      const _sk=(window.FinStreak&&FinStreak.status)?FinStreak.status():null;
      if(_sk&&_sk.current>=2){
        const c=_sk.current;
        _talk.push({k:'streak',t:_sk.atRisk?(_tl?`${c} araw na ang streak mo. Mag-log ka ngayon para tuloy-tuloy.`:`You're on a ${c}-day streak. Log something today to keep it alive.`)
                                            :(_tl?`${c} araw na streak, ang galing! Balik ka bukas.`:`${c}-day streak, nice. See you tomorrow!`)});
      }
      // closest goal
      const _gl=(state.goals||[]).filter(g=>g.target>0&&g.saved<g.target).sort((a,b)=>b.saved/b.target-a.saved/a.target)[0];
      if(_gl){
        const nm=esc(_gl.name),pct=Math.floor(_gl.saved/_gl.target*100),rem=_f(_gl.target-_gl.saved);
        _talk.push({k:'goal',t:pct>0?(_tl?`${pct}% na ang goal mong ${nm}. ${rem} na lang!`:`Your ${nm} goal is ${pct}% there, with ${rem} to go.`)
                                  :(_tl?`Hinihintay pa ng ${nm} ang una mong ipon. Kahit maliit, ayos na.`:`${nm} is waiting for its first deposit. Even a small amount counts.`)});
      }
      // where the money went
      if(_insBase)_talk.push({k:'where',t:_insBase});
    }
  }catch(e){ if(!_talk.some(x=>x.k==='status'))_talk.push({k:'status',t:_say}); }
  const _barCls=curRem<0?'over':_spentPct>=90?'warn':'';
  // ── hero scene ──  soft hill + Fin peeking over the card + speech bubble, then the card: label and bar on the left, amount on the right
  const _hasData=(state.income.length>0||state.expenses.length>0);
  const _used=Math.max(0,curInc-curRem);                       // spent so far + bills still to pay
  const _usedPct=curInc>0?clamp(Math.round(_used/curInc*100),0,100):0;
  const _fillCls=curRem<0?'over':_usedPct>=90?'warn':'';
  const _hill='<svg class="hs-hill" viewBox="0 0 400 120" preserveAspectRatio="xMinYMax meet" aria-hidden="true" focusable="false"><defs><linearGradient id="hf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="sf1"/><stop offset="1" class="sf2"/></linearGradient><linearGradient id="hm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="sl"/><stop offset="0.45" class="sm"/><stop offset="1" class="ss"/></linearGradient><linearGradient id="hs" x1="0" y1="0" x2="1" y2="0"><stop offset="0" class="sw" stop-opacity="0.28"/><stop offset="0.45" class="sw" stop-opacity="0"/><stop offset="1" class="sk" stop-opacity="0.34"/></linearGradient><linearGradient id="hn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="sm"/><stop offset="1" class="sd"/></linearGradient><linearGradient id="hb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" class="bl"/><stop offset="0.5" class="bm"/><stop offset="1" class="bd"/></linearGradient><linearGradient id="hmist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".5"/></linearGradient><radialGradient id="hsun" cx=".12" cy=".05" r=".7"><stop offset="0" stop-color="#fff6c9" stop-opacity=".55"/><stop offset="1" stop-color="#fff6c9" stop-opacity="0"/></radialGradient><filter id="hrelief" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".16 .85" numOctaves="2" seed="7" result="n"/><feDiffuseLighting in="n" lighting-color="#fff" surfaceScale="2.2" diffuseConstant="1.05" result="l"><feDistantLight azimuth="225" elevation="52"/></feDiffuseLighting><feColorMatrix in="l" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0 1"/></filter></defs><clipPath id="hall"><path d="M0 58L18 46L30 52L52 34L70 46L92 38L118 54L150 44L176 56L210 38L236 50L262 28L290 44L318 30L346 46L372 36L400 44V120H0Z"/><path d="M0 66C12 50 30 28 58 25C88 22 108 50 140 62C176 75 232 74 272 66C300 60 318 26 350 22C378 19 392 40 400 56V120H0Z"/><path d="M0 98C40 86 84 92 132 94C190 97 250 86 304 91C350 95 380 90 400 86V120H0Z"/></clipPath><clipPath id="hclip"><path d="M0 66C12 50 30 28 58 25C88 22 108 50 140 62C176 75 232 74 272 66C300 60 318 26 350 22C378 19 392 40 400 56V120H0Z"/><path d="M0 98C40 86 84 92 132 94C190 97 250 86 304 91C350 95 380 90 400 86V120H0Z"/></clipPath><path class="cfar" d="M0 58L18 46L30 52L52 34L70 46L92 38L118 54L150 44L176 56L210 38L236 50L262 28L290 44L318 30L346 46L372 36L400 44V120H0Z"/><path class="cfar2" d="M120 120L120 70L160 58L205 50L250 40L300 44L352 36L400 42V120Z"/><rect x="0" y="40" width="400" height="60" fill="url(#hmist)" opacity=".6" clip-path="url(#hall)"/><path d="M0 66C12 50 30 28 58 25C88 22 108 50 140 62C176 75 232 74 272 66C300 60 318 26 350 22C378 19 392 40 400 56V120H0Z" fill="url(#hm)"/><path d="M0 66C12 50 30 28 58 25C88 22 108 50 140 62C176 75 232 74 272 66C300 60 318 26 350 22C378 19 392 40 400 56V120H0Z" fill="url(#hs)"/><rect width="400" height="120" filter="url(#hrelief)" clip-path="url(#hclip)" class="relief"/><rect width="400" height="120" fill="url(#hsun)" clip-path="url(#hall)"/><path class="hrim" d="M0 66C12 50 30 28 58 25C88 22 108 50 140 62" fill="none"/><path class="hrim" d="M272 66C300 60 318 26 350 22C378 19 392 40 400 56" fill="none"/><path class="cast" d="M120 60C156 74 220 78 268 68C250 80 190 86 140 76Z"/><path class="cast" d="M330 62C352 60 380 62 400 70V82C380 76 350 72 322 74Z"/><path class="pbank" d="M178 121C183 108 211 106 224 98C240 88 262 88 280 77C296 68 308 58 322 49" fill="none"/><path class="path" d="M178 121C183 108 211 106 224 98C240 88 262 88 280 77C296 68 308 58 322 49" fill="none"/><path class="phl" d="M181 118C187 108 213 105 226 97C242 87 262 87 281 76" fill="none"/><ellipse class="peb" cx="205" cy="106" rx="1.4" ry=".9"/><ellipse class="peb" cx="236" cy="93" rx="1.4" ry=".9"/><ellipse class="peb" cx="262" cy="85" rx="1.4" ry=".9"/><ellipse class="peb" cx="290" cy="71" rx="1.4" ry=".9"/><ellipse class="peb" cx="300" cy="64" rx="1.4" ry=".9"/><path d="M0 98C40 86 84 92 132 94C190 97 250 86 304 91C350 95 380 90 400 86V120H0Z" fill="url(#hn)"/><path class="hrim2" d="M0 98C40 86 84 92 132 94C190 97 250 86 304 91C350 95 380 90 400 86" fill="none"/><ellipse class="cast" cx="53.1" cy="87" rx="6.050000000000001" ry="1.7"/><path class="rk-d" d="M46.5 86L49.0 82.2L52.5 82.0L57.5 85.2L56.4 86Z"/><path class="rk-l" d="M49.0 82.2L52.5 82.0L53.1 84.3L48.7 84.8Z"/><ellipse class="cast" cx="138.8" cy="78" rx="4.4" ry="1.2"/><path class="rk-d" d="M134 77L135.8 74.2L138.4 74.1L142 76.4L141.2 77Z"/><path class="rk-l" d="M135.8 74.2L138.4 74.1L138.8 75.7L135.6 76.2Z"/><ellipse class="cast" cx="161.3" cy="105" rx="7.15" ry="2.0"/><path class="rk-d" d="M153.5 104L156.4 99.5L160.7 99.2L166.5 103.1L165.2 104Z"/><path class="rk-l" d="M156.4 99.5L160.7 99.2L161.3 102.0L156.1 102.6Z"/><ellipse class="cast" cx="259.0" cy="99" rx="5.5" ry="1.5"/><path class="rk-d" d="M253 98L255.2 94.5L258.5 94.3L263 97.3L262.0 98Z"/><path class="rk-l" d="M255.2 94.5L258.5 94.3L259.0 96.4L255.0 97.0Z"/><ellipse class="cast" cx="352.9" cy="91" rx="4.95" ry="1.4"/><path class="rk-d" d="M347.5 90L349.5 86.8L352.4 86.7L356.5 89.4L355.6 90Z"/><path class="rk-l" d="M349.5 86.8L352.4 86.7L352.9 88.6L349.3 89.1Z"/><ellipse class="cast" cx="122.55" cy="71" rx="7.6499999999999995" ry="2.1"/><path class="trk" d="M119.0 70L119.3 62.4L120.7 62.4L121.0 70Z"/><circle class="cd" cx="116.6" cy="59.8" r="4.6"/><circle class="cd" cx="123.4" cy="59.8" r="4.6"/><circle class="cm" cx="120.0" cy="56.4" r="5.3"/><circle class="cl" cx="118.1" cy="54.3" r="3.2"/><circle class="cl" cx="122.2" cy="56.2" r="2.7"/><ellipse class="cast" cx="238.1" cy="77" rx="6.3" ry="1.8"/><path class="trk" d="M235.2 76L235.4 69.7L236.6 69.7L236.8 76Z"/><circle class="cd" cx="233.2" cy="67.6" r="3.8"/><circle class="cd" cx="238.8" cy="67.6" r="3.8"/><circle class="cm" cx="236.0" cy="64.8" r="4.3"/><circle class="cl" cx="234.5" cy="63.0" r="2.7"/><circle class="cl" cx="237.8" cy="64.7" r="2.2"/><ellipse class="cast" cx="385.0" cy="69" rx="9.0" ry="2.5"/><path class="trk" d="M380.8 68L381.2 59.0L382.8 59.0L383.2 68Z"/><circle class="cd" cx="378.0" cy="56.0" r="5.4"/><circle class="cd" cx="386.0" cy="56.0" r="5.4"/><circle class="cm" cx="382.0" cy="52.0" r="6.2"/><circle class="cl" cx="379.8" cy="49.5" r="3.8"/><circle class="cl" cx="384.6" cy="51.8" r="3.2"/><ellipse class="cast" cx="30.7" cy="93" rx="8.1" ry="2.3"/><path class="trk" d="M26.9 92L27.3 83.9L28.7 83.9L29.1 92Z"/><circle class="cd" cx="24.4" cy="81.2" r="4.9"/><circle class="cd" cx="31.6" cy="81.2" r="4.9"/><circle class="cm" cx="28.0" cy="77.6" r="5.6"/><circle class="cl" cx="26.0" cy="75.3" r="3.4"/><circle class="cl" cx="30.3" cy="77.4" r="2.9"/><path class="pine" d="M300 41.0l-3.6 5.2h7.2z"/><path class="pine" d="M300 44.4l-4.8 5.2h9.6z"/><path class="pine" d="M300 47.8l-6.0 5.2h12.0z"/><path class="pine" d="M310 40.0l-3.6 5.2h7.2z"/><path class="pine" d="M310 43.4l-4.8 5.2h9.6z"/><path class="pine" d="M310 46.8l-6.0 5.2h12.0z"/><path class="pine" d="M322 37.0l-3.6 5.2h7.2z"/><path class="pine" d="M322 40.4l-4.8 5.2h9.6z"/><path class="pine" d="M322 43.8l-6.0 5.2h12.0z"/><path class="pine" d="M100 45.0l-3.6 5.2h7.2z"/><path class="pine" d="M100 48.4l-4.8 5.2h9.6z"/><path class="pine" d="M100 51.8l-6.0 5.2h12.0z"/><path class="pine" d="M110 47.0l-3.6 5.2h7.2z"/><path class="pine" d="M110 50.4l-4.8 5.2h9.6z"/><path class="pine" d="M110 53.8l-6.0 5.2h12.0z"/><rect x="318.5" y="38" width="3" height="36" rx="1.4" fill="url(#hb)"/><rect class="nd" x="317.9" y="65" width="4.2" height="1.5" rx=".7"/><rect class="nd" x="317.9" y="56" width="4.2" height="1.5" rx=".7"/><rect class="nd" x="317.9" y="47" width="4.2" height="1.5" rx=".7"/><rect class="nd" x="317.9" y="38" width="4.2" height="1.5" rx=".7"/><path class="lf" d="M320 42q-9 -1 -12 -8q8 0 12 8zM320 40q9 -2 12 -9q-9 1 -12 9zM320 46q-7 2 -10 -3q7 -1 10 3z"/><rect x="324.5" y="27" width="3" height="47" rx="1.4" fill="url(#hb)"/><rect class="nd" x="323.9" y="65" width="4.2" height="1.5" rx=".7"/><rect class="nd" x="323.9" y="56" width="4.2" height="1.5" rx=".7"/><rect class="nd" x="323.9" y="47" width="4.2" height="1.5" rx=".7"/><rect class="nd" x="323.9" y="38" width="4.2" height="1.5" rx=".7"/><rect class="nd" x="323.9" y="29" width="4.2" height="1.5" rx=".7"/><path class="lf" d="M326 31q-9 -1 -12 -8q8 0 12 8zM326 29q9 -2 12 -9q-9 1 -12 9zM326 35q-7 2 -10 -3q7 -1 10 3z"/><rect x="330.5" y="42" width="3" height="32" rx="1.4" fill="url(#hb)"/><rect class="nd" x="329.9" y="65" width="4.2" height="1.5" rx=".7"/><rect class="nd" x="329.9" y="56" width="4.2" height="1.5" rx=".7"/><rect class="nd" x="329.9" y="47" width="4.2" height="1.5" rx=".7"/><path class="lf" d="M332 46q-9 -1 -12 -8q8 0 12 8zM332 44q9 -2 12 -9q-9 1 -12 9zM332 50q-7 2 -10 -3q7 -1 10 3z"/><ellipse class="cast" cx="328" cy="75" rx="12" ry="3.4"/><rect x="338.5" y="44" width="3" height="29" rx="1.4" fill="url(#hb)"/><rect class="nd" x="337.9" y="64" width="4.2" height="1.5" rx=".7"/><rect class="nd" x="337.9" y="55" width="4.2" height="1.5" rx=".7"/><rect class="nd" x="337.9" y="46" width="4.2" height="1.5" rx=".7"/><path class="lf" d="M340 48q-9 -1 -12 -8q8 0 12 8zM340 46q9 -2 12 -9q-9 1 -12 9zM340 52q-7 2 -10 -3q7 -1 10 3z"/><rect x="344.5" y="33" width="3" height="40" rx="1.4" fill="url(#hb)"/><rect class="nd" x="343.9" y="64" width="4.2" height="1.5" rx=".7"/><rect class="nd" x="343.9" y="55" width="4.2" height="1.5" rx=".7"/><rect class="nd" x="343.9" y="46" width="4.2" height="1.5" rx=".7"/><rect class="nd" x="343.9" y="37" width="4.2" height="1.5" rx=".7"/><path class="lf" d="M346 37q-9 -1 -12 -8q8 0 12 8zM346 35q9 -2 12 -9q-9 1 -12 9zM346 41q-7 2 -10 -3q7 -1 10 3z"/><ellipse class="cast" cx="348" cy="74" rx="12" ry="3.4"/><rect x="168.5" y="66" width="3" height="22" rx="1.4" fill="url(#hb)"/><rect class="nd" x="167.9" y="79" width="4.2" height="1.5" rx=".7"/><rect class="nd" x="167.9" y="70" width="4.2" height="1.5" rx=".7"/><path class="lf" d="M170 70q-9 -1 -12 -8q8 0 12 8zM170 68q9 -2 12 -9q-9 1 -12 9zM170 74q-7 2 -10 -3q7 -1 10 3z"/><rect x="174.5" y="58" width="3" height="30" rx="1.4" fill="url(#hb)"/><rect class="nd" x="173.9" y="79" width="4.2" height="1.5" rx=".7"/><rect class="nd" x="173.9" y="70" width="4.2" height="1.5" rx=".7"/><rect class="nd" x="173.9" y="61" width="4.2" height="1.5" rx=".7"/><path class="lf" d="M176 62q-9 -1 -12 -8q8 0 12 8zM176 60q9 -2 12 -9q-9 1 -12 9zM176 66q-7 2 -10 -3q7 -1 10 3z"/><rect x="180.5" y="68" width="3" height="20" rx="1.4" fill="url(#hb)"/><rect class="nd" x="179.9" y="79" width="4.2" height="1.5" rx=".7"/><rect class="nd" x="179.9" y="70" width="4.2" height="1.5" rx=".7"/><path class="lf" d="M182 72q-9 -1 -12 -8q8 0 12 8zM182 70q9 -2 12 -9q-9 1 -12 9zM182 76q-7 2 -10 -3q7 -1 10 3z"/><ellipse class="cast" cx="178" cy="89" rx="12" ry="3.4"/><rect x="6.5" y="78" width="3" height="17" rx="1.4" fill="url(#hb)"/><rect class="nd" x="5.9" y="86" width="4.2" height="1.5" rx=".7"/><path class="lf" d="M8 82q-9 -1 -12 -8q8 0 12 8zM8 80q9 -2 12 -9q-9 1 -12 9zM8 86q-7 2 -10 -3q7 -1 10 3z"/><rect x="12.5" y="72" width="3" height="23" rx="1.4" fill="url(#hb)"/><rect class="nd" x="11.9" y="86" width="4.2" height="1.5" rx=".7"/><rect class="nd" x="11.9" y="77" width="4.2" height="1.5" rx=".7"/><path class="lf" d="M14 76q-9 -1 -12 -8q8 0 12 8zM14 74q9 -2 12 -9q-9 1 -12 9zM14 80q-7 2 -10 -3q7 -1 10 3z"/><ellipse class="cast" cx="16" cy="96" rx="12" ry="3.4"/><ellipse class="cast" cx="153" cy="70.52" rx="6.6000000000000005" ry="1.8"/><circle class="cd" cx="152" cy="67" r="4.4"/><circle class="cm" cx="150.9" cy="65.7" r="3.2"/><circle class="cl" cx="150.2" cy="64.8" r="1.5"/><ellipse class="cast" cx="161" cy="70.56" rx="4.800000000000001" ry="1.3"/><circle class="cd" cx="160" cy="68" r="3.2"/><circle class="cm" cx="159.2" cy="67.0" r="2.3"/><circle class="cl" cx="158.7" cy="66.4" r="1.1"/><ellipse class="cast" cx="205" cy="84.88" rx="5.4" ry="1.5"/><circle class="cd" cx="204" cy="82" r="3.6"/><circle class="cm" cx="203.1" cy="80.9" r="2.6"/><circle class="cl" cx="202.6" cy="80.2" r="1.2"/><ellipse class="cast" cx="89" cy="100.2" rx="6.0" ry="1.7"/><circle class="cd" cx="88" cy="97" r="4"/><circle class="cm" cx="87.0" cy="95.8" r="2.9"/><circle class="cl" cx="86.4" cy="95.0" r="1.4"/><path class="gb3" d="M249.2 112.8q0.7 -3.8 1.8 -6.3" fill="none"/><path class="gb1" d="M260.8 106.8q0.4 -3.9 1.1 -6.4" fill="none"/><path class="gb1" d="M259.6 117.2q-0.0 -2.3 -0.1 -3.9" fill="none"/><path class="gb2" d="M152.3 94.9q0.4 -2.6 0.9 -4.4" fill="none"/><path class="gb1" d="M111.8 117.7q-0.5 -3.7 -1.4 -6.2" fill="none"/><path class="gb1" d="M55.5 109.3q-0.8 -2.4 -2.0 -3.9" fill="none"/><path class="gb2" d="M83.8 98.0q0.6 -4.2 1.5 -6.9" fill="none"/><path class="gb1" d="M125.5 97.6q0.2 -3.9 0.5 -6.6" fill="none"/><path class="gb2" d="M376.4 111.3q0.6 -4.1 1.6 -6.9" fill="none"/><path class="gb2" d="M8.6 103.6q-0.4 -4.1 -0.9 -6.8" fill="none"/><path class="gb2" d="M120.5 108.9q0.3 -2.1 0.7 -3.5" fill="none"/><path class="gb1" d="M26.4 101.9q0.3 -2.7 0.8 -4.6" fill="none"/><path class="gb1" d="M192.5 111.7q0.8 -2.2 1.9 -3.7" fill="none"/><path class="gb2" d="M379.7 102.0q0.1 -2.9 0.2 -4.9" fill="none"/><path class="gb1" d="M146.5 108.2q-0.7 -2.1 -1.8 -3.5" fill="none"/><path class="gb2" d="M249.5 118.7q-0.4 -2.3 -1.0 -3.9" fill="none"/><path class="gb1" d="M137.8 101.9q0.4 -3.2 1.1 -5.3" fill="none"/><path class="gb2" d="M235.9 113.9q-0.3 -2.9 -0.8 -4.8" fill="none"/><path class="gb1" d="M378.3 94.6q0.2 -2.8 0.4 -4.7" fill="none"/><path class="gb2" d="M136.0 117.9q-0.3 -3.2 -0.8 -5.4" fill="none"/><path class="gb2" d="M122.5 114.4q0.4 -3.4 0.9 -5.7" fill="none"/><path class="gb3" d="M398.7 96.5q0.8 -2.2 1.9 -3.7" fill="none"/><path class="gb2" d="M369.4 92.9q-0.2 -3.7 -0.6 -6.1" fill="none"/><path class="gb1" d="M182.3 103.8q0.7 -2.2 1.7 -3.7" fill="none"/><path class="gb3" d="M320.7 101.4q0.8 -2.5 1.9 -4.2" fill="none"/><path class="gb2" d="M379.9 109.7q-0.6 -3.8 -1.6 -6.3" fill="none"/><path class="gb3" d="M149.2 93.6q-0.6 -3.0 -1.4 -5.0" fill="none"/><path class="gb3" d="M340.9 119.3q-0.0 -3.1 -0.0 -5.1" fill="none"/><path class="gb1" d="M127.1 99.7q0.6 -3.1 1.6 -5.1" fill="none"/><path class="gb2" d="M150.8 119.7q0.2 -4.1 0.5 -6.9" fill="none"/><path class="gb3" d="M347.1 97.0q0.0 -3.1 0.1 -5.2" fill="none"/><path class="gb3" d="M347.0 102.1q0.4 -3.8 1.1 -6.3" fill="none"/><path class="gb3" d="M235.0 93.0q0.1 -2.7 0.2 -4.6" fill="none"/><path class="gb2" d="M112.3 105.6q0.3 -3.7 0.8 -6.2" fill="none"/><path class="gb2" d="M382.8 101.5q0.6 -2.5 1.4 -4.1" fill="none"/><path class="gb3" d="M218.8 99.0q-0.1 -3.5 -0.1 -5.9" fill="none"/><path class="gb3" d="M259.0 114.3q0.2 -2.8 0.6 -4.7" fill="none"/><path class="gb3" d="M375.0 103.4q-0.5 -4.0 -1.3 -6.7" fill="none"/><path class="gb1" d="M179.9 102.2q-0.6 -2.8 -1.4 -4.7" fill="none"/><path class="gb1" d="M79.5 102.1q-0.3 -3.9 -0.9 -6.5" fill="none"/><path class="gb3" d="M287.9 112.4q0.4 -2.5 1.1 -4.1" fill="none"/><path class="gb3" d="M206.6 118.2q0.1 -2.7 0.2 -4.6" fill="none"/><path class="gb3" d="M108.3 119.9q0.1 -2.5 0.3 -4.2" fill="none"/><path class="gb1" d="M260.0 98.1q0.2 -3.5 0.5 -5.9" fill="none"/><path class="gb1" d="M394.6 119.4q0.6 -2.4 1.6 -4.1" fill="none"/><path class="gb2" d="M126.9 97.1q-0.7 -2.5 -1.9 -4.2" fill="none"/><path class="gb3" d="M140.4 110.6q-0.5 -2.3 -1.2 -3.8" fill="none"/><path class="gb2" d="M361.3 92.0q-0.4 -3.0 -0.9 -4.9" fill="none"/><path class="gb3" d="M346.6 111.3q0.7 -3.2 1.9 -5.4" fill="none"/><path class="gb3" d="M245.4 94.7q-0.3 -3.2 -0.6 -5.4" fill="none"/><path class="gb3" d="M117.3 101.8q-0.1 -2.4 -0.4 -4.0" fill="none"/><path class="gb3" d="M256.9 102.3q0.2 -2.4 0.4 -4.0" fill="none"/><path class="gb3" d="M190.8 97.6q-0.7 -2.4 -1.6 -4.0" fill="none"/><path class="gb1" d="M0.4 95.0q0.2 -3.3 0.5 -5.5" fill="none"/><path class="gb1" d="M130.2 116.5q-0.1 -3.3 -0.3 -5.5" fill="none"/><path class="gb1" d="M197.4 105.4q-0.2 -3.6 -0.5 -6.0" fill="none"/><path class="gb2" d="M238.3 99.3q-0.0 -4.2 -0.0 -6.9" fill="none"/><path class="gb1" d="M7.9 118.5q0.7 -2.7 1.7 -4.6" fill="none"/><path class="gb2" d="M190.8 95.4q-0.1 -3.4 -0.2 -5.7" fill="none"/><path class="gb3" d="M16.0 95.8q-0.0 -2.9 -0.1 -4.9" fill="none"/><path class="gb2" d="M109.5 118.2q-0.4 -3.7 -1.0 -6.2" fill="none"/><path class="gb2" d="M337.6 112.2q-0.0 -2.7 -0.0 -4.5" fill="none"/><path class="gb1" d="M207.3 116.2q0.6 -3.9 1.6 -6.6" fill="none"/><path class="gb2" d="M304.2 100.4q-0.3 -3.2 -0.7 -5.4" fill="none"/><path class="gb3" d="M292.5 92.7q0.3 -2.8 0.7 -4.7" fill="none"/><path class="gb1" d="M53.0 92.1q0.3 -3.3 0.7 -5.4" fill="none"/><path class="gb2" d="M355.2 107.3q0.4 -2.1 1.1 -3.6" fill="none"/><path class="gb2" d="M238.0 111.3q0.2 -4.1 0.6 -6.8" fill="none"/><path class="gb2" d="M190.3 111.1q0.6 -3.6 1.6 -6.0" fill="none"/><path class="gb2" d="M332.0 93.8q0.3 -3.9 0.8 -6.4" fill="none"/><path class="gb1" d="M232.8 110.2q-0.3 -3.1 -0.8 -5.2" fill="none"/><path class="gb1" d="M191.4 107.4q-0.3 -3.1 -0.7 -5.2" fill="none"/><path class="gb2" d="M170.2 107.2q0.4 -2.2 0.9 -3.7" fill="none"/><path class="gb3" d="M327.8 114.2q-0.8 -3.5 -1.9 -5.8" fill="none"/><path class="gb1" d="M171.7 93.9q-0.0 -3.0 -0.1 -4.9" fill="none"/><path class="gb3" d="M336.8 98.1q0.7 -3.5 1.8 -5.8" fill="none"/><path class="gb1" d="M357.9 119.8q-0.1 -3.6 -0.2 -6.0" fill="none"/><path class="gb1" d="M244.2 103.6q0.2 -2.4 0.5 -4.1" fill="none"/><path class="gb3" d="M222.2 110.5q-0.4 -3.7 -0.9 -6.1" fill="none"/><path class="gb2" d="M230.1 112.8q-0.6 -3.9 -1.5 -6.6" fill="none"/><path class="gb3" d="M36.6 111.2q-0.2 -3.1 -0.6 -5.2" fill="none"/><path class="gb3" d="M149.7 93.6q-0.6 -3.6 -1.4 -5.9" fill="none"/><path class="gb1" d="M271.2 100.1q0.1 -4.1 0.2 -6.8" fill="none"/><path class="gb3" d="M105.3 107.4q0.4 -2.6 1.0 -4.4" fill="none"/><path class="gb2" d="M390.0 114.6q-0.1 -3.9 -0.2 -6.5" fill="none"/><path class="gb3" d="M71.7 112.0q-0.7 -3.5 -1.7 -5.8" fill="none"/><path class="gb2" d="M14.4 116.2q-0.1 -3.2 -0.2 -5.3" fill="none"/><path class="gb1" d="M350.8 105.5q0.5 -2.8 1.2 -4.6" fill="none"/><path class="gb2" d="M216.8 102.8q0.7 -3.9 1.8 -6.5" fill="none"/><path class="gb3" d="M272.4 98.2q0.8 -2.3 1.9 -3.9" fill="none"/><path class="gb1" d="M196.6 97.9q-0.2 -3.6 -0.5 -6.0" fill="none"/><path class="gb2" d="M115.9 118.1q0.5 -3.6 1.2 -6.0" fill="none"/><path class="gb2" d="M54.6 115.3q0.5 -3.5 1.2 -5.8" fill="none"/><path class="gb1" d="M384.5 102.1q0.8 -2.2 2.0 -3.6" fill="none"/><path class="gb1" d="M296.1 103.1q-0.7 -2.3 -1.9 -3.8" fill="none"/><path class="gb2" d="M78.2 105.7q0.3 -4.1 0.6 -6.8" fill="none"/><path class="gb2" d="M0.2 105.2q0.2 -4.0 0.5 -6.6" fill="none"/><path class="gb1" d="M129.3 104.9q0.2 -2.5 0.6 -4.2" fill="none"/><path class="gb2" d="M149.9 102.8q-0.6 -3.9 -1.4 -6.6" fill="none"/><path class="gb1" d="M44.1 114.9q0.3 -3.7 0.7 -6.1" fill="none"/><path class="gb1" d="M192.8 92.9q-0.2 -4.0 -0.5 -6.7" fill="none"/><path class="gb1" d="M275.1 110.9q0.7 -3.1 1.8 -5.2" fill="none"/><path class="gb1" d="M314.1 101.1q-0.4 -3.1 -1.0 -5.1" fill="none"/><path class="gb3" d="M13.4 112.0q0.3 -3.3 0.6 -5.5" fill="none"/><path class="gb2" d="M160.4 119.3q-0.3 -2.9 -0.8 -4.8" fill="none"/><path class="gb1" d="M144.6 93.9q-0.1 -4.2 -0.1 -7.0" fill="none"/><path class="gb3" d="M70.3 97.8q0.2 -2.2 0.4 -3.7" fill="none"/><path class="gb2" d="M390.2 92.2q0.4 -2.2 1.1 -3.7" fill="none"/><path class="gb3" d="M67.9 92.9q0.5 -3.9 1.3 -6.4" fill="none"/><path class="gb2" d="M140.0 94.6q0.6 -2.2 1.6 -3.7" fill="none"/><path class="gb2" d="M36.8 105.2q0.2 -3.5 0.6 -5.9" fill="none"/><path class="gb2" d="M158.9 93.7q-0.1 -2.6 -0.4 -4.4" fill="none"/><path class="gb3" d="M256.2 116.5q-0.5 -4.1 -1.2 -6.8" fill="none"/><path class="gb2" d="M203.5 103.3q-0.7 -3.2 -1.7 -5.4" fill="none"/><path class="gb1" d="M316.3 94.4q-0.5 -4.2 -1.4 -6.9" fill="none"/><path class="gb2" d="M342.7 98.0q0.1 -2.1 0.2 -3.6" fill="none"/><path class="gb1" d="M169.3 113.5q-0.6 -3.2 -1.5 -5.3" fill="none"/><path class="gb1" d="M365.2 100.6q0.5 -3.0 1.3 -5.1" fill="none"/><path class="gb2" d="M221.8 95.9q0.4 -3.1 1.1 -5.2" fill="none"/><path class="gb1" d="M327.8 100.8q-0.7 -2.4 -1.7 -4.0" fill="none"/><path class="stem" d="M277.3 116.2V113.2"/><circle class="fl3" cx="277.3" cy="112.8" r="1.6"/><circle class="fc" cx="277.3" cy="112.8" r=".5"/><path class="stem" d="M265.2 103.6V100.6"/><circle class="fl2" cx="265.2" cy="100.2" r="1.6"/><circle class="fc" cx="265.2" cy="100.2" r=".5"/><path class="stem" d="M278.6 98.2V95.2"/><circle class="fl1" cx="278.6" cy="94.8" r="1.6"/><circle class="fc" cx="278.6" cy="94.8" r=".5"/><path class="stem" d="M316.1 118.2V115.2"/><circle class="fl1" cx="316.1" cy="114.8" r="1.6"/><circle class="fc" cx="316.1" cy="114.8" r=".5"/><path class="stem" d="M32.2 115.5V112.5"/><circle class="fl2" cx="32.2" cy="112.1" r="1.6"/><circle class="fc" cx="32.2" cy="112.1" r=".5"/><path class="stem" d="M298.9 110.3V107.3"/><circle class="fl2" cx="298.9" cy="106.9" r="1.6"/><circle class="fc" cx="298.9" cy="106.9" r=".5"/><path class="stem" d="M260.4 115.2V112.2"/><circle class="fl3" cx="260.4" cy="111.8" r="1.6"/><circle class="fc" cx="260.4" cy="111.8" r=".5"/><path class="stem" d="M15.1 100.4V97.4"/><circle class="fl3" cx="15.1" cy="97.0" r="1.6"/><circle class="fc" cx="15.1" cy="97.0" r=".5"/><path class="stem" d="M260.9 119.9V116.9"/><circle class="fl3" cx="260.9" cy="116.5" r="1.6"/><circle class="fc" cx="260.9" cy="116.5" r=".5"/><path class="stem" d="M22.5 107.3V104.3"/><circle class="fl1" cx="22.5" cy="103.9" r="1.6"/><circle class="fc" cx="22.5" cy="103.9" r=".5"/><path class="stem" d="M322.3 106.2V103.2"/><circle class="fl1" cx="322.3" cy="102.8" r="1.6"/><circle class="fc" cx="322.3" cy="102.8" r=".5"/><path class="stem" d="M129.9 104.4V101.4"/><circle class="fl1" cx="129.9" cy="101.0" r="1.6"/><circle class="fc" cx="129.9" cy="101.0" r=".5"/><path class="stem" d="M106.9 113.2V110.2"/><circle class="fl2" cx="106.9" cy="109.8" r="1.6"/><circle class="fc" cx="106.9" cy="109.8" r=".5"/><path class="stem" d="M17.3 110.0V107.0"/><circle class="fl3" cx="17.3" cy="106.6" r="1.6"/><circle class="fc" cx="17.3" cy="106.6" r=".5"/><path class="stem" d="M222.4 97.7V94.7"/><circle class="fl1" cx="222.4" cy="94.3" r="1.6"/><circle class="fc" cx="222.4" cy="94.3" r=".5"/><path class="stem" d="M384.1 116.8V113.8"/><circle class="fl2" cx="384.1" cy="113.4" r="1.6"/><circle class="fc" cx="384.1" cy="113.4" r=".5"/><path class="stem" d="M341.0 119.8V116.8"/><circle class="fl3" cx="341.0" cy="116.4" r="1.6"/><circle class="fc" cx="341.0" cy="116.4" r=".5"/><path class="stem" d="M10.5 109.7V106.7"/><circle class="fl1" cx="10.5" cy="106.3" r="1.6"/><circle class="fc" cx="10.5" cy="106.3" r=".5"/><path class="stem" d="M146.1 104.9V101.9"/><circle class="fl1" cx="146.1" cy="101.5" r="1.6"/><circle class="fc" cx="146.1" cy="101.5" r=".5"/><path class="stem" d="M68.0 111.9V108.9"/><circle class="fl1" cx="68.0" cy="108.5" r="1.6"/><circle class="fc" cx="68.0" cy="108.5" r=".5"/><path class="stem" d="M288.9 99.3V96.3"/><circle class="fl3" cx="288.9" cy="95.9" r="1.6"/><circle class="fc" cx="288.9" cy="95.9" r=".5"/><path class="stem" d="M241.5 112.1V109.1"/><circle class="fl1" cx="241.5" cy="108.7" r="1.6"/><circle class="fc" cx="241.5" cy="108.7" r=".5"/><path class="stem" d="M178.9 119.5V116.5"/><circle class="fl2" cx="178.9" cy="116.1" r="1.6"/><circle class="fc" cx="178.9" cy="116.1" r=".5"/><path class="stem" d="M50.3 104.6V101.6"/><circle class="fl1" cx="50.3" cy="101.2" r="1.6"/><circle class="fc" cx="50.3" cy="101.2" r=".5"/><path class="stem" d="M184.7 107.4V104.4"/><circle class="fl2" cx="184.7" cy="104.0" r="1.6"/><circle class="fc" cx="184.7" cy="104.0" r=".5"/><path class="stem" d="M23.0 113.0V110.0"/><circle class="fl1" cx="23.0" cy="109.6" r="1.6"/><circle class="fc" cx="23.0" cy="109.6" r=".5"/></svg>';
  const _spark=(c)=>'<svg class="hs-spark '+c+'" viewBox="0 0 26 26" aria-hidden="true" focusable="false"><path d="M4 21L9 15M12 13V5M16 17L23 13"/></svg>';
  const _rightHTML=curInc<=0
    ? `<div class="snap-big idle">${fmtBal(0)}</div><button type="button" class="hs-cta" onclick="show('income');setTimeout(()=>document.getElementById('inc-amount')?.focus(),100)">+ Add income</button>`
    : `<div class="snap-big ${curRem<0?'neg':''}">${fmtBal(curRem)}</div><div class="hs-of">of ${fmtBal(curInc)}</div>`;
  const _insHTML=(!_hasData&&curInc<=0)
    ? `<div class="hs-ins"><button type="button" class="hs-link" onclick="show('expenses');setTimeout(()=>document.getElementById('exp-desc')?.focus(),100)">Or log your first expense</button></div>`
    : (_ins?`<div class="hs-ins snap-say-2">${_ins}</div>`:'');
  // Today's allowance: what is left of the monthly budget (or of this month's money if no budget is set), spread over the days still to go
  const _spentToday=_curMonthExp.filter(e=>ldate(e.date).getDate()===now.getDate()).reduce((a,b)=>a+b.amount,0);
  const _hasBudget=state.budgetLimit>0;
  const _pool=_hasBudget?state.budgetLimit-(curExp-_spentToday)-_unpaidBills:(curRem+_spentToday);   // bills first: unpaid bills are held back, exactly like the number above
  const _perDay=Math.max(0,_pool)/(_daysLeft+1);
  const _leftToday=_perDay-_spentToday;
  const _goalDay=window.FinJars?FinJars.dailyTotal():0;
  const _todayHTML=(!_hasBudget&&curInc<=0)?'':(_pool<=0
    ? `<div class="hs-today over"><div><span class="ht-k">${_hasBudget?'Over this month\'s budget':'Nothing left for the month'}</span><b class="ht-v">${_hasBudget?'by '+fmtBal(Math.abs(_pool)):''}</b></div><button type="button" class="hs-link" onclick="show('goals')">${_hasBudget?'Adjust budget':'Set a budget'}</button></div>`
    : `<div class="hs-today"><div><span class="ht-k">${_leftToday>=0?'You can spend today':'Over today by'}</span><b class="ht-v ${_leftToday<0?'neg':''}">${fmtBal(Math.abs(_leftToday))}</b><span class="ht-of">${_leftToday>=0?'of '+fmtBal(_perDay):''}</span></div><div class="ht-bar" role="progressbar" aria-label="Today's spending against today's allowance" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${_perDay>0?clamp(Math.round(_spentToday/_perDay*100),0,100):0}"><i class="${_leftToday<0?'over':''}" style="width:${_perDay>0?clamp(Math.round(_spentToday/_perDay*100),0,100):100}%"></i></div><div class="ht-foot"><span>${_hasBudget?'From your '+fmtBal(state.budgetLimit)+' budget'+(_unpaidBills>0?' · after '+fmtBal(_unpaidBills)+' of bills':''):'From this month\'s money'}${_goalDay?' · '+fmtBal(_goalDay)+' to goals':''}</span><button type="button" class="hs-link" onclick="show('goals')">${_hasBudget?'Adjust':'Set budget'}</button></div></div>`);
  document.getElementById('month-snapshot').innerHTML=`
    <div class="hs">
      <div class="hs-stage">
        ${_hill}
        <div class="snap-fin-slot" id="fin-slot" aria-hidden="true"></div>
        ${_spark('hs-spark-a')}${_spark('hs-spark-b')}
        <div class="snap-say tone-${_tone}" role="status"><span>${_say}</span><template class="snap-lines">${_talk.map(x=>`<i data-k="${x.k}">${x.t}</i>`).join('')}</template></div>
      </div>
      <div class="hs-card">
        <div class="hs-row">
          <div class="snap-kicker">${_bills?'Yours to spend in '+curMonthName:'Left to spend in '+curMonthName}</div>
          <div class="hs-amount">${_rightHTML}</div>
          <div class="snap-track" role="progressbar" aria-label="Share of this month's income already spent or promised to bills" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${_usedPct}"><i class="${_fillCls}" style="width:${_usedPct}%"></i></div>
        </div>
        ${_todayHTML}
        <div class="snap-pair">
          <button type="button" class="snap-mini in" onclick="openStatsModal('income','month')"><span>Income</span><b>${fmtBal(curInc)}</b><i aria-hidden="true">›</i></button>
          <button type="button" class="snap-mini out" onclick="openStatsModal('expenses','month')"><span>Spent</span><b>${fmtBal(curExp)}</b><i aria-hidden="true">›</i></button>
        </div>
        ${_insHTML}
      </div>
    </div>`;

  // Hero
  const balStr=Number(totalBal).toLocaleString('en-PH',{minimumFractionDigits:2,maximumFractionDigits:2});
  document.getElementById('hero-bal').textContent=balStr;
  // hero wallets - dynamic
  const hwContainer=document.getElementById('hero-wallets-inner');
  if(hwContainer){
    const _HW_LIMIT=99,_all=(state.wallets||[]),_many=_all.length>_HW_LIMIT,_open=!!window._heroWalletsOpen;
    // with many wallets: overdrawn ones first (never hidden), then biggest balances; fold the rest
    const _ws=_many?_all.slice().sort((a,b)=>((b.balance<0)-(a.balance<0))||(b.balance-a.balance)):_all;
    const _show=(_many&&!_open)?_ws.slice(0,_HW_LIMIT):_ws;
    hwContainer.classList.toggle('is-open',_many&&_open);
    hwContainer.innerHTML=_show.map(walMiniHTML).join('')
      +(_many?`<div class="hw-actions"><button type="button" class="hw hw-more" onclick="toggleHeroWallets()" aria-expanded="${_open}">${_open?'Show fewer':'+'+(_all.length-_HW_LIMIT)+' more'}</button>${_open?`<button type="button" class="hw hw-more" onclick="show('balances')">Manage wallets →</button>`:''}</div>`:'');
  }

  // Stats
  document.getElementById('dash-stats').innerHTML=`
    <div class="stat g clickable" onclick="openStatsModal('income')"><span class="stat-tap-hint">view ›</span><label>Total Earned</label><div class="sv g">${fmt(totalInc)}</div><div class="sd">${state.income.length} entr${state.income.length===1?'y':'ies'}</div></div>
    <div class="stat a clickable" onclick="openStatsModal('expenses')"><span class="stat-tap-hint">view ›</span><label>Total Spent</label><div class="sv a">${fmt(totalExp)}</div><div class="sd">${state.expenses.length} transactions</div></div>
    <div class="stat r"><label>I Owe</label><div class="sv r">${fmt(totalPay)}</div><div class="sd">outstanding</div></div>
    <div class="stat b"><label>Owed to Me</label><div class="sv b">${fmt(totalRec)}</div><div class="sd">outstanding</div></div>
  `;

  // Budget Goal Card
  const budgetEl=document.getElementById('budget-goal-card');
  if(state.budgetLimit>0){
    const pct=clamp(Math.round((curExp/state.budgetLimit)*100),0,100);
    const cls=pct>=100?'over':pct>=75?'warn':'safe';
    const clsColor=pct>=100?'var(--red)':pct>=75?'var(--amber)':'var(--accent)';
    budgetEl.innerHTML=`<div class="card" style="margin-bottom:14px">
      <div class="card-hd"><div class="card-title">Monthly Budget · ${curMonthName}</div><span style="font-size:12px;color:${clsColor};font-weight:700">${pct}% used</span></div>
      <div style="display:flex;align-items:baseline;gap:6px;margin-bottom:10px">
        <span style="font-family:var(--font-d);font-size:24px;font-weight:700;color:${clsColor}">${fmtBal(curExp)}</span>
        <span style="font-size:13px;color:var(--muted)">of ${fmtBal(state.budgetLimit)}</span>
      </div>
      ${safeToSpendHTML(curExp)}
      <div class="prog-track"><div class="prog-fill ${cls}" style="width:${pct}%"></div></div>
      <div style="font-size:11px;color:var(--muted);margin-top:6px">${state.budgetLimit-curExp>=0?fmtBal(state.budgetLimit-curExp)+' remaining':'Over budget by '+fmtBal(curExp-state.budgetLimit)}</div>
    </div>`;
  } else {
    budgetEl.innerHTML=`<div style="font-size:12px;color:var(--muted2);padding:6px 0 10px;cursor:pointer;text-decoration:underline" onclick="show('goals')">+ Set a monthly budget goal →</div>`;
  }

  // Income vs Expense bar chart
  const incByKey={},expByKey={},keyMeta={};
  state.income.forEach(i=>{
    const yr=i.year||new Date().getFullYear();
    const k=`${yr}-${String(MONTH_ORDER.indexOf(i.month)+1).padStart(2,'0')}`;
    incByKey[k]=(incByKey[k]||0)+i.amount;
    keyMeta[k]={month:i.month,year:yr};
  });
  state.expenses.forEach(e=>{
    const d=ldate(e.date);if(isNaN(d))return;
    const yr=d.getFullYear();const mo=d.getMonth();
    const k=`${yr}-${String(mo+1).padStart(2,'0')}`;
    expByKey[k]=(expByKey[k]||0)+e.amount;
    keyMeta[k]={month:MONTH_ORDER[mo],year:yr};
  });
  const allKeys=[...new Set([...Object.keys(incByKey),...Object.keys(expByKey)])].sort();
  const curKey=`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}`;
  const _dashChart=document.getElementById('dash-chart');
  if(allKeys.length){
    finStock(_dashChart);
  } else {
    _dashChart.innerHTML='<div class="empty"><div class="empty-icon"><svg class="ic" aria-hidden="true"><use href="#i-chart"/></svg></div><div class="empty-title">No data yet</div><div class="empty-sub">Add income and expenses to see your chart.</div></div>';
  }

  // Loans
  const nowMs2=new Date().setHours(0,0,0,0);
  const payable=state.loans.filter(l=>l.type==='payable'&&!l.settled);
  const rec=state.loans.filter(l=>l.type==='receivable'&&!l.settled);
  let lh='';
  function dashLoanStatus(l){
    if(!l.due)return '';
    const dueMs=ldate(l.due).setHours(0,0,0,0);
    const diff=Math.round((dueMs-nowMs2)/(1000*60*60*24));
    if(diff<0)return `<span style="font-size:11px;color:var(--red);font-weight:700;margin-left:4px">⚠ overdue ${Math.abs(diff)}d</span>`;
    if(diff<=7)return `<span style="font-size:11px;color:var(--amber);font-weight:700;margin-left:4px">⏰ due in ${diff===0?'today':diff+'d'}</span>`;
    return `<span style="font-size:11px;color:var(--muted);margin-left:4px">due ${fmtDate(l.due)}</span>`;
  }
  payable.forEach(l=>lh+=`<div class="row"><span class="lbl">${esc(l.name)}${l.note?' · '+esc(l.note):''}${dashLoanStatus(l)}</span><span class="val an">${fmt(l.amount)}</span></div>`);
  rec.forEach(l=>lh+=`<div class="row"><span class="lbl">${esc(l.name)}${l.note?' · '+esc(l.note):''}${dashLoanStatus(l)}</span><span class="val ap">${fmt(l.amount)}</span></div>`);
  document.getElementById('dash-loans').innerHTML=lh||'<div class="empty"><div class="empty-icon"><svg class="ic" aria-hidden="true"><use href="#i-swap"/></svg></div><div class="empty-title">No outstanding loans</div></div>';
  const _lw=document.getElementById('dash-loans-wrap');if(_lw)_lw.classList.toggle('is-empty',!lh);
  const _od=document.getElementById('dash-owed');
  if(_od){
    // two cards: money going out (You owe) and money coming in (Owed to you)
    const _t0=new Date().setHours(0,0,0,0);
    const _card=(type,cls,label,total,arrow)=>{
      const ls=state.loans.filter(l=>l.type===type&&!l.settled);
      if(!(total>0)||!ls.length)return '';
      let next=null;
      ls.forEach(l=>{if(!l.due)return;const d=ldate(l.due);if(isNaN(d))return;const diff=Math.round((d.setHours(0,0,0,0)-_t0)/864e5);if(next===null||diff<next)next=diff;});
      const init=n=>String(n||'?').trim().split(/\s+/).slice(0,2).map(x=>x[0]).join('').toUpperCase()||'?';
      const seen=[],people=[];
      ls.forEach(l=>{const k=String(l.name||'').trim().toLowerCase();if(seen.indexOf(k)<0){seen.push(k);people.push(l.name)}});
      const av=people.slice(0,3).map(n=>'<i class="od-av">'+esc(init(n))+'</i>').join('')+(people.length>3?'<i class="od-av more">+'+(people.length-3)+'</i>':'');
      let due='';
      if(next!==null&&next<0)due='<span class="od-due hot">Overdue '+Math.abs(next)+'d</span>';
      else if(next!==null&&next<=7)due='<span class="od-due">'+(next===0?'Due today':'Due in '+next+'d')+'</span>';
      const who=people.length===1?esc(people[0]):people.length+' people';
      return '<button type="button" class="od-card '+cls+'" onclick="show(\'loans\')" aria-label="'+label+', '+who+'. Open loans">'
        +'<span class="od-top"><span class="od-ic"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+arrow+'"/></svg></span><span class="od-l">'+label+'</span></span>'
        +'<span class="od-v">'+fmtBal(total)+'</span>'
        +'<span class="od-foot"><span class="od-avs">'+av+'</span>'+(due||'<span class="od-who">'+who+'</span>')+'</span></button>';
    };
    const _cards=[_card('payable','out','You owe',totalPay,'M7 17L17 7M9 7h8v8'),_card('receivable','in','Owed to you',totalRec,'M17 7L7 17M7 9v8h8')].filter(Boolean);
    _od.innerHTML=_cards.length?'<div class="owed-grid'+(_cards.length===1?' one':'')+'">'+_cards.join('')+'</div>':'';
  }

  // Recent expenses
  const recent=[...state.expenses].reverse().slice(0,5);
  if(window.FinJars)FinJars.renderDash();
  document.getElementById('dash-recent-exp').innerHTML=recent.length
    ?recent.map(e=>`<div class="row"><span class="lbl">${esc(e.desc)}${e.note?' <span style="color:var(--muted2);font-size:11px">· '+esc(e.note)+'</span>':''}</span><span class="val an">${fmtBal(e.amount)}</span></div>`).join('')
    :'<div class="empty"><div class="empty-icon"><svg class="ic" aria-hidden="true"><use href="#i-receipt"/></svg></div><div class="empty-title">No expenses logged yet</div></div>';

  // Monthly spend progress
  if(curInc>0||curExp>0){
    const pct=curInc>0?clamp(Math.round((curExp/curInc)*100),0,100):100;
    const cls=pct>=100?'over':pct>=75?'warn':'safe';
    const _dsp=document.getElementById('dash-spend-progress');
    _dsp.innerHTML=`<div class="prog-wrap"><div class="prog-lbl"><span>${curMonthName} spend</span><span>${pct}% of income</span></div><div class="prog-track"><div class="prog-fill ${cls}" style="width:${pct}%"></div></div></div>`;
  } else {
    document.getElementById('dash-spend-progress').innerHTML='';
  }
}

// ===== STATS BREAKDOWN MODAL =====
let statsModalType='expenses';
let statsModalRange='month';
let statsModalMonthIdx=new Date().getMonth();
let statsModalYear=new Date().getFullYear();
const SBM_PALETTE=['var(--accent)','var(--blue)','var(--purple)','var(--amber)','var(--teal)','#e8608a','var(--muted)'];

function openStatsModal(type,range){
  statsModalType=type;
  statsModalRange=range||'month';
  statsModalMonthIdx=new Date().getMonth();
  statsModalYear=new Date().getFullYear();
  document.getElementById('stats-modal').style.display='flex';
  renderStatsModal();
}
function closeStatsModal(){
  document.getElementById('stats-modal').style.display='none';
}
function setStatsRange(r){
  statsModalRange=r;
  renderStatsModal();
}
function setStatsMonth(v){
  statsModalMonthIdx=parseInt(v,10);
  renderStatsModal();
}
function setStatsYear(v){
  statsModalYear=parseInt(v,10);
  renderStatsModal();
}
function sbmRangeLabel(){
  return statsModalRange==='month'?(MONTH_ORDER[statsModalMonthIdx]+' '+statsModalYear):'All Time';
}
function sbmRangeToggle(){
  const monthOpts=MONTH_ORDER.map((m,i)=>`<option value="${i}" ${i===statsModalMonthIdx?'selected':''}>${m}</option>`).join('');
  let yearOpts='';for(let y=2030;y>=2018;y--){yearOpts+=`<option value="${y}" ${y===statsModalYear?'selected':''}>${y}</option>`;}
  return `<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px">
    <div class="sbm-range" style="margin-bottom:0;flex:1;min-width:140px">
      <button class="${statsModalRange==='month'?'active':''}" onclick="setStatsRange('month')">Monthly</button>
      <button class="${statsModalRange==='all'?'active':''}" onclick="setStatsRange('all')">All Time</button>
    </div>
    ${statsModalRange==='month'?`
    <select onchange="setStatsMonth(this.value)" style="flex:1;min-width:100px;padding:7px 10px;font-size:12px">${monthOpts}</select>
    <select onchange="setStatsYear(this.value)" style="flex:0 0 90px;padding:7px 10px;font-size:12px">${yearOpts}</select>
    `:''}
  </div>`;
}
function renderStatsModal(){
  if(statsModalType==='expenses')renderExpenseStatsModal();
  else renderIncomeStatsModal();
}

function renderExpenseStatsModal(){
  document.getElementById('sbm-title').textContent='Expense Breakdown';
  const list=statsModalRange==='month'
    ?state.expenses.filter(e=>{const d=ldate(e.date);return !isNaN(d)&&d.getMonth()===statsModalMonthIdx&&d.getFullYear()===statsModalYear;})
    :state.expenses.slice();
  const total=list.reduce((a,b)=>a+b.amount,0);
  const body=document.getElementById('sbm-body');

  if(!list.length){
    body.innerHTML=sbmRangeToggle()+`<div class="empty" style="padding:30px 0"><div class="empty-icon"><svg class="ic" aria-hidden="true"><use href="#i-receipt"/></svg></div><div class="empty-title">No expenses ${statsModalRange==='month'?'in '+sbmRangeLabel():'yet'}</div><div class="empty-sub">Log an expense to see your breakdown here.</div></div>`;
    return;
  }

  // category totals
  const catTotals={};
  list.forEach(e=>{const c=e.cat||'other-exp';catTotals[c]=(catTotals[c]||0)+e.amount;});
  const catSorted=Object.entries(catTotals).sort((a,b)=>b[1]-a[1]);

  // biggest single expense
  const sortedByAmt=[...list].sort((a,b)=>b.amount-a.amount);
  const biggest=sortedByAmt[0];
  const avg=total/list.length;

  const catRows=catSorted.map(([cat,amt],i)=>{
    const pct=total>0?Math.round(amt/total*100):0;
    const cnt=list.filter(e=>(e.cat||'other-exp')===cat).length;
    const color=SBM_PALETTE[i%SBM_PALETTE.length];
    return `<div class="sbm-cat-row">
      <div class="sbm-cat-top">
        <span class="sbm-cat-name">${catHTML(cat)}</span>
        <span class="sbm-cat-meta">${cnt} tx · ${pct}%</span>
      </div>
      <div class="sbm-cat-track"><div class="sbm-cat-fill" style="width:${pct}%;background:${color}"></div></div>
      <div style="text-align:right;margin-top:3px"><span class="sbm-cat-val" style="color:${color};font-size:13px">${fmt(amt)}</span></div>
    </div>`;
  }).join('');

  const topList=sortedByAmt.slice(0,5).map((e,i)=>`
    <div class="sbm-top-row">
      <div style="display:flex;align-items:center;gap:10px;min-width:0">
        <div class="sbm-top-rank">${i+1}</div>
        <div style="min-width:0">
          <div style="font-size:13px;font-weight:600;color:var(--text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(e.desc)}</div>
          <div style="font-size:11px;color:var(--muted)">${catHTML(e.cat||'other-exp')} · ${fmtDate(e.date)}</div>
        </div>
      </div>
      <div style="font-family:var(--font-d);font-weight:700;color:var(--red);white-space:nowrap;margin-left:8px">${fmt(e.amount)}</div>
    </div>`).join('');

  document.getElementById('sbm-body').innerHTML=`
    ${sbmRangeToggle()}
    <div class="sbm-hero">
      <div class="sbm-hero-label">${sbmRangeLabel()}</div>
      <div class="sbm-hero-val" style="color:var(--red)">${fmt(total)}</div>
      <div class="sbm-hero-sub">${list.length} transaction${list.length===1?'':'s'} · avg ${fmt(avg)}</div>
    </div>
    <div class="sbm-highlight">
      <div>
        <div class="sbm-highlight-lbl">Biggest expense</div>
        <div class="sbm-highlight-name">${esc(biggest.desc)}</div>
        <div class="sbm-highlight-meta">${catHTML(biggest.cat||'other-exp')} · ${fmtDate(biggest.date)}</div>
      </div>
      <div style="font-family:var(--font-d);font-size:16px;font-weight:700;color:var(--red);white-space:nowrap">${fmt(biggest.amount)}</div>
    </div>
    <div class="sbm-section-title">Where it went</div>
    ${catRows}
    <div class="sbm-section-title">Top transactions</div>
    ${topList}
  `;
}

function renderIncomeStatsModal(){
  document.getElementById('sbm-title').textContent='Income Breakdown';
  const curYear=statsModalYear;
  const list=statsModalRange==='month'
    ?state.income.filter(i=>i.month===MONTH_ORDER[statsModalMonthIdx]&&(i.year||new Date().getFullYear())===statsModalYear)
    :state.income.slice();
  const total=list.reduce((a,b)=>a+b.amount,0);
  const body=document.getElementById('sbm-body');

  if(!list.length){
    body.innerHTML=sbmRangeToggle()+`<div class="empty" style="padding:30px 0"><div class="empty-icon"><svg class="ic" aria-hidden="true"><use href="#i-cash"/></svg></div><div class="empty-title">No income ${statsModalRange==='month'?'in '+sbmRangeLabel():'yet'}</div><div class="empty-sub">Add an income entry to see your breakdown here.</div></div>`;
    return;
  }

  // type totals
  const typeTotals={};
  list.forEach(i=>{const t=i.type||'Other';typeTotals[t]=(typeTotals[t]||0)+i.amount;});
  const typeSorted=Object.entries(typeTotals).sort((a,b)=>b[1]-a[1]);

  const sortedByAmt=[...list].sort((a,b)=>b.amount-a.amount);
  const biggest=sortedByAmt[0];
  const avg=total/list.length;

  const typeRows=typeSorted.map(([type,amt],i)=>{
    const pct=total>0?Math.round(amt/total*100):0;
    const cnt=list.filter(e=>(e.type||'Other')===type).length;
    const color=SBM_PALETTE[i%SBM_PALETTE.length];
    return `<div class="sbm-cat-row">
      <div class="sbm-cat-top">
        <span class="sbm-cat-name">${esc(type)}</span>
        <span class="sbm-cat-meta">${cnt} entr${cnt===1?'y':'ies'} · ${pct}%</span>
      </div>
      <div class="sbm-cat-track"><div class="sbm-cat-fill" style="width:${pct}%;background:${color}"></div></div>
      <div style="text-align:right;margin-top:3px"><span class="sbm-cat-val" style="color:${color};font-size:13px">${fmt(amt)}</span></div>
    </div>`;
  }).join('');

  const topList=sortedByAmt.slice(0,5).map((e,i)=>`
    <div class="sbm-top-row">
      <div style="display:flex;align-items:center;gap:10px;min-width:0">
        <div class="sbm-top-rank">${i+1}</div>
        <div style="min-width:0">
          <div style="font-size:13px;font-weight:600;color:var(--text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(e.type||'Other')}${e.note?' · '+esc(e.note):''}</div>
          <div style="font-size:11px;color:var(--muted)">${e.month} ${e.year||curYear}</div>
        </div>
      </div>
      <div style="font-family:var(--font-d);font-weight:700;color:var(--accent);white-space:nowrap;margin-left:8px">${fmt(e.amount)}</div>
    </div>`).join('');

  document.getElementById('sbm-body').innerHTML=`
    ${sbmRangeToggle()}
    <div class="sbm-hero">
      <div class="sbm-hero-label">${sbmRangeLabel()}</div>
      <div class="sbm-hero-val" style="color:var(--accent)">${fmt(total)}</div>
      <div class="sbm-hero-sub">${list.length} entr${list.length===1?'y':'ies'} · avg ${fmt(avg)}</div>
    </div>
    <div class="sbm-highlight">
      <div>
        <div class="sbm-highlight-lbl">Biggest source</div>
        <div class="sbm-highlight-name">${esc(biggest.type||'Other')}${biggest.note?' · '+esc(biggest.note):''}</div>
        <div class="sbm-highlight-meta">${biggest.month} ${biggest.year||curYear}</div>
      </div>
      <div style="font-family:var(--font-d);font-size:16px;font-weight:700;color:var(--accent);white-space:nowrap">${fmt(biggest.amount)}</div>
    </div>
    <div class="sbm-section-title">Where it came from</div>
    ${typeRows}
    <div class="sbm-section-title">Top entries</div>
    ${topList}
  `;
}

function populateYearDropdown(){
  const sel=document.getElementById('inc-year');if(!sel)return;
  const curYear=new Date().getFullYear();sel.innerHTML='';
  for(let y=2030;y>=2018;y--){const opt=document.createElement('option');opt.value=y;opt.textContent=y;if(y===curYear)opt.selected=true;sel.appendChild(opt);}
  // Set current month as default
  const moSel=document.getElementById('inc-month');
  if(moSel)moSel.value=MONTH_ORDER[new Date().getMonth()];
}

function renderIncome(){
  const totalInc=state.income.reduce((a,b)=>a+b.amount,0);
  const badge=document.getElementById('inc-total-badge');
  if(badge)badge.textContent=state.income.length?fmt(totalInc):'';
  // Type breakdown
  const bCard=document.getElementById('inc-breakdown-card');
  const bEl=document.getElementById('inc-breakdown');
  if(bCard&&bEl&&state.income.length){
    bCard.style.display='';
    const _typeColors={Salary:'var(--accent)',Bonus:'var(--amber)','Loan Repayment':'var(--blue)'};
    const types=[...new Set(state.income.map(e=>e.type||'Other'))].map(k=>({key:k,color:_typeColors[k]||'var(--muted)'}));
    bEl.innerHTML=types.map(t=>{
      const _tEntries=state.income.filter(e=>(e.type||'Other')===t.key);
      const tot=_tEntries.reduce((a,b)=>a+b.amount,0);
      const cnt=_tEntries.length;
      if(!cnt)return '';
      return `<div style="flex:1;min-width:120px;background:var(--surface2);border:1px solid var(--border2);border-radius:10px;padding:12px 14px">
        <div style="font-size:11px;text-transform:uppercase;letter-spacing:.08em;color:${t.color};font-weight:600;margin-bottom:4px">${esc(t.key)}</div>
        <div style="font-family:var(--font-d);font-size:18px;font-weight:700;color:${t.color}">${fmt(tot)}</div>
        <div style="font-size:11px;color:var(--muted);margin-top:2px">${cnt} entr${cnt===1?'y':'ies'}</div>
      </div>`;
    }).join('');
  } else if(bCard){bCard.style.display='none';}
  const sortedAll=[...state.income].sort((a,b)=>{
    const ya=a.year||new Date().getFullYear(),yb=b.year||new Date().getFullYear();
    if(ya!==yb)return yb-ya;
    const ma=MONTH_ORDER.indexOf(a.month),mb=MONTH_ORDER.indexOf(b.month);
    if(ma!==mb)return mb-ma;
    // Same month & year - tie-break by which was actually entered most recently
    const da=a.dateAdded||'',db=b.dateAdded||'';
    if(da!==db)return db.localeCompare(da);
    return (b.id||0)-(a.id||0);
  });
  const _q=incQ.trim().toLowerCase();
  const sorted=sortedAll.filter(e=>(!incType||(e.type||'Other')===incType)&&(!_q||[e.month,e.year,e.type,e.note,e.amount].join(' ').toLowerCase().includes(_q)));
  const _ts=document.getElementById('inc-filter-type');
  if(_ts){const ts=[...new Set(state.income.map(e=>e.type||'Other'))];_ts.innerHTML='<option value="">All types</option>'+ts.map(t=>`<option${t===incType?' selected':''}>${esc(t)}</option>`).join('');}
  const _incList=document.getElementById('income-list');
  if(sortedAll.length&&!sorted.length){_incList.innerHTML='<div class="empty"><div class="empty-icon"><svg class="ic" aria-hidden="true"><use href="#i-search"/></svg></div><div class="empty-title">No matches</div><div class="empty-sub">Try a different search or filter.</div></div>';return;}
  if(!sorted.length){_incList.innerHTML='<div class="empty"><div class="empty-icon"><svg class="ic" aria-hidden="true"><use href="#i-cash"/></svg></div><div class="empty-title">No income entries yet</div><div class="empty-sub">Add your first entry above.</div></div>';return;}
  const latestId=sortedAll[0].id;
  const years=[...new Set(sorted.map(e=>e.year||new Date().getFullYear()))].sort((a,b)=>b-a);
  let html='';
  years.forEach(yr=>{
    const entries=sorted.filter(e=>(e.year||new Date().getFullYear())===yr);
    const yrTotal=entries.reduce((a,b)=>a+b.amount,0);
    html+=`<div style="margin-bottom:6px"><div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0 6px;border-bottom:1px solid var(--border);margin-bottom:2px"><span style="font-size:11px;text-transform:uppercase;letter-spacing:.09em;color:var(--muted2);font-weight:600">${yr}</span><span style="font-size:13px;font-weight:700;color:var(--accent)">${fmt(yrTotal)}</span></div>`;
    entries.forEach(e=>{
      const _iw=(state.wallets||[]).find(w=>w.id===e.wallet);
      const _isLatest=e.id===latestId,_ti=incTypeInfo(e.type);
      const _dateStr=e.dateAdded?`<span class="inc-date">added ${fmtDate(e.dateAdded)}</span>`:'';
      const _latestTag=_isLatest?'<span class="inc-new"><i></i>Latest</span>':'';
      const _walTag=_iw?`<span class="inc-wal">${walDot(_iw)}${esc(_iw.label)}</span>`:'';
      html+=`<div class="entry inc-row${_isLatest?' is-latest':''}"><div class="inc-ico" style="--tc:${_ti.c}" aria-hidden="true">${_ti.e}</div><div class="info"><div class="name">${esc(e.month)}${e.note?' - '+esc(e.note):''}</div><div class="meta"><span class="badge badge-${String(e.type).toLowerCase().replace(/[^a-z0-9]+/g,'-')}">${esc(e.type)}</span>${_latestTag}${_walTag}${_dateStr}</div></div><div class="right"><span class="amt ap">${fmt(e.amount)}</span><button type="button" class="row-more" aria-label="More actions" aria-haspopup="menu" onclick="rowMenu(event,'income',${e.id})">${FinIcons.ic('more')}</button></div></div>`;
    });
    html+='</div>';
  });
  _incList.innerHTML=html;
}

/* ── WALLET CARDS: brand colors, card type, credit usage ── */
const WAL_TYPES={ewallet:'E-Wallet',debit:'Debit',savings:'Savings',credit:'Credit',cash:'Cash',crypto:'Crypto',invest:'Investment'};
// a/b = gradient colors (approximations of each brand's look), d = dark text, m = badge mark
const WAL_BRANDS=[
  {g:'E-wallets',k:'gcash',n:'GCash',t:'ewallet',a:'#2a7bff',b:'#0b4fd6',m:'G',re:/g[\s-]?cash/i},
  {g:'E-wallets',k:'maya',n:'Maya',t:'ewallet',a:'#19c474',b:'#067a4a',m:'M',re:/\bmaya\b|pay\s?maya/i},
  {g:'E-wallets',k:'gotyme',n:'GoTyme',t:'debit',a:'#9b6bf5',b:'#5b2bc4',m:'GT',re:/go\s?tyme/i},
  {g:'E-wallets',k:'seabank',n:'SeaBank',t:'savings',a:'#ff8a4a',b:'#e5530c',m:'SB',re:/sea\s?bank/i},
  {g:'E-wallets',k:'shopeepay',n:'ShopeePay',t:'ewallet',a:'#ff7a4d',b:'#ea4a22',m:'SP',re:/shopee/i},
  {g:'E-wallets',k:'grabpay',n:'GrabPay',t:'ewallet',a:'#22c55e',b:'#0a8f3c',m:'GP',re:/grab/i},
  {g:'E-wallets',k:'coinsph',n:'Coins.ph',t:'ewallet',a:'#3b95ff',b:'#1658d6',m:'C',re:/coins\.?\s?ph/i},
  {g:'E-wallets',k:'paypal',n:'PayPal',t:'ewallet',a:'#2f8cf4',b:'#0b2f7c',m:'PP',re:/pay\s?pal/i},
  {g:'E-wallets',k:'wise',n:'Wise',t:'ewallet',a:'#a6ee7a',b:'#74d44a',m:'W',d:1,re:/\bwise\b|transferwise/i},
  {g:'Banks',k:'bpi',n:'BPI',t:'debit',a:'#f05a56',b:'#c42828',m:'BPI',re:/\bbpi\b|bank of the philippine islands/i},
  {g:'Banks',k:'bdo',n:'BDO',t:'debit',a:'#2557d6',b:'#0a2a7a',m:'BDO',re:/\bbdo\b/i},
  {g:'Banks',k:'metrobank',n:'Metrobank',t:'debit',a:'#2f6ee0',b:'#10398a',m:'MB',re:/metro\s?bank/i},
  {g:'Banks',k:'unionbank',n:'UnionBank',t:'debit',a:'#ffa040',b:'#e86a00',m:'UB',re:/union\s?bank/i},
  {g:'Banks',k:'landbank',n:'Landbank',t:'debit',a:'#2bb066',b:'#0b6b36',m:'LB',re:/land\s?bank/i},
  {g:'Banks',k:'rcbc',n:'RCBC',t:'debit',a:'#348cf2',b:'#0c56b8',m:'RC',re:/\brcbc\b/i},
  {g:'Banks',k:'pnb',n:'PNB',t:'debit',a:'#3a78dc',b:'#0f3f8c',m:'PNB',re:/\bpnb\b/i},
  {g:'Banks',k:'chinabank',n:'China Bank',t:'debit',a:'#e5484d',b:'#a3141b',m:'CB',re:/china\s?bank/i},
  {g:'Banks',k:'eastwest',n:'EastWest',t:'debit',a:'#9a52d0',b:'#5a2290',m:'EW',re:/east\s?west/i},
  {g:'Banks',k:'cimb',n:'CIMB',t:'savings',a:'#f2494d',b:'#b3121a',m:'CIMB',re:/\bcimb\b/i},
  {g:'Banks',k:'maribank',n:'Mari',t:'savings',a:'#b266f8',b:'#6d28d9',m:'MR',re:/mari\s?bank|\bmari\b/i},
  {g:'Crypto & more',k:'binance',n:'Binance',t:'crypto',a:'#fcd535',b:'#e8ae00',m:'B',d:1,re:/binance/i},
  {g:'Crypto & more',k:'bitcoin',n:'Bitcoin',t:'crypto',a:'#f9ab45',b:'#e8710a',m:'₿',re:/bitcoin|\bbtc\b/i},
  {g:'Crypto & more',k:'invest',n:'Investments',t:'invest',a:'#1fc5b4',b:'#0e766e',m:'↗',re:/invest|stocks?\b|mutual fund|mp2|uitf/i},
  {g:'Basics',k:'cash',n:'Cash on Hand',t:'cash',a:'#3cc98f',b:'#0f8a5f',m:'$',re:/\bcash\b|cash on hand|\bcoh\b|\bpera\b/i},
  {g:'Basics',k:'savings',n:'Savings',t:'savings',a:'#6c70f2',b:'#3730a3',m:'S',re:/\bsavings?\b|\bipon\b/i},
  {g:'Basics',k:'credit',n:'Credit Card',t:'credit',a:'#4b5a70',b:'#111a2b',m:'CC',re:/credit\s?card|\bcc\b/i}
];
const WAL_MAP={};WAL_BRANDS.forEach(b=>WAL_MAP[b.k]=b);
const WAL_SWATCHES=[['#7fb82a','#3f6b0c'],['#2a7bff','#0b4fd6'],['#f05a56','#c42828'],['#ffa040','#e86a00'],['#9b6bf5','#5b2bc4'],['#1fc5b4','#0e766e'],['#ec4899','#be185d'],['#fcd535','#e8ae00',1],['#4b5a70','#111a2b'],['#2b2b2b','#000000']];
const WAL_DEFAULT=['#7fb82a','#3f6b0c'];

function walDetect(name){name=String(name||'');if(!name.trim())return null;for(const b of WAL_BRANDS){if(b.re.test(name))return b;}return null;}
function walBrandOf(w){return(w.brand&&WAL_MAP[w.brand])||walDetect(w.label);}
function walType(w){const b=walBrandOf(w);return(w.type&&WAL_TYPES[w.type])?w.type:(b?b.t:'');}
function walStyle(w){
  const b=walBrandOf(w),own=!!w.c1;
  const c1=w.c1||(b?b.a:WAL_DEFAULT[0]),c2=w.c2||(b?b.b:WAL_DEFAULT[1]),dark=own?!!w.dark:(b?!!b.d:false);
  let m=b?b.m:String(w.label||'?').trim().split(/\s+/).slice(0,2).map(x=>x[0]).join('').toUpperCase();
  if(w.brand&&!b)m=String(w.label||'?').trim().slice(0,2).toUpperCase();
  if(m==='$')m=(window.FinX?FinX.sym().trim():'₱').slice(0,3);
  return{c1:c1,c2:c2,dark:dark,mono:m||'?',b:b};
}
function walLogoHTML(w,st){
  if(w.logo)return '<span class="wc-logo"><img src="'+escAttr(w.logo)+'" alt=""></span>';
  const m=st.mono,fs=m.length>=4?10:m.length===3?12:m.length===2?15:18;
  return '<span class="wc-logo" style="font-size:'+fs+'px;color:'+(st.dark?'#15200d':st.c2)+'">'+esc(m)+'</span>';
}
function walDot(w){const st=walStyle(w);return '<span class="wal-dot" style="background:linear-gradient(135deg,'+st.c1+','+st.c2+')"></span>';}
// Corner emblem per account type: real bank cards get the metal chip (+ contactless on the full card),
// everything else gets a simple glyph that fits what it is. Unknown types get nothing.
const WAL_EMB={
  ewallet:null,
  cash:'<rect x="2.5" y="6.5" width="19" height="11" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6 12h0M18 12h0"/>',
  crypto:'<circle cx="12" cy="12" r="8.6"/><path d="M9.6 7.5v9M9.6 8h3.9a2 2 0 0 1 0 4H9.6m0 0h4.3a2 2 0 0 1 0 4H9.6"/>',
  invest:'<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>'
};
const WAL_WALLET_SVG='<svg viewBox="0 0 64 56" aria-hidden="true"><rect x="4" y="15" width="16" height="12" rx="4.5" fill="#b05a26"/><rect x="11" y="3" width="31" height="25" rx="3" fill="#bfe3a8" transform="rotate(-27 28 30)"/><rect x="15" y="6" width="31" height="25" rx="3" fill="#8fd078" transform="rotate(-13 28 30)"/><rect x="18" y="9" width="33" height="24" rx="3" fill="#6cbd5c" transform="rotate(1 28 30)"/><rect x="4" y="22" width="52" height="31" rx="5.5" fill="#df8742"/><path d="M10 28.5h33M10 47.5h33" stroke="#b9602a" stroke-width="1.7" stroke-dasharray="3.2 2.5" stroke-linecap="round" fill="none"/><rect x="47" y="30" width="14" height="14" rx="4.5" fill="#bf6128"/><circle cx="54" cy="37" r="2.6" fill="#ffc933"/></svg>';
function walChipHTML(w,mini){
  const t=walType(w),cls=mini?'hwm':'wc';
  if(t==='debit'||t==='savings'||t==='credit'){
    const lines='<svg viewBox="0 0 40 30" aria-hidden="true"><path d="M0 10h13M0 20h13M27 10h13M27 20h13M20 0v9M20 21v9"/><rect x="13" y="9" width="14" height="12" rx="3.5"/></svg>';
    const nfc=(mini||t==='credit')?'':'<span class="wc-nfc" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 8.5a5.2 5.2 0 0 1 0 7"/><path d="M11 6a9 9 0 0 1 0 12"/><path d="M15 3.5a12.8 12.8 0 0 1 0 17"/></svg></span>';
    return '<span class="'+cls+'-chip'+(t==='credit'&&!mini?' is-credit':'')+'" aria-hidden="true">'+lines+'</span>'+nfc;
  }
  if(t==='ewallet')return '<span class="'+cls+'-emb is-wallet" aria-hidden="true">'+WAL_WALLET_SVG+'</span>';
  if(t==='cash'&&window.FinArt)return '<span class="'+cls+'-emb is-cash" aria-hidden="true">'+FinArt.handMoney()+'</span>';
  if(WAL_EMB[t])return '<span class="'+cls+'-emb" aria-hidden="true"><svg viewBox="0 0 24 24">'+WAL_EMB[t]+'</svg></span>';
  return '';
}
function walCardHTML(w,o){
  o=o||{};const st=walStyle(w),t=walType(w),F=o.preview?fmt:fmtBal,cur=(window.FinX&&FinX.getCur)?FinX.getCur():'PHP';
  const credit=t==='credit',bal=+w.balance||0,limit=+w.limit||0,used=Math.max(0,-bal);
  const pct=limit?Math.min(100,Math.round(used/limit*100)):0,left=Math.max(0,limit-used);
  let body;
  if(credit){
    body=(limit?'<div class="wc-bar"><i style="width:'+pct+'%"></i></div><div class="wc-meta"><span>'+pct+'% used</span><span>'+F(left)+' left</span></div>':'')
      +'<div class="wc-bal-l">Used credit</div><div class="wc-bal">'+F(used)+'</div>';
  }else body='<div class="wc-bal-l">Balance</div><div class="wc-bal">'+F(bal)+'</div>';
  const dots='<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>';
  const attrs=o.preview?'':' id="walcard-'+w.id+'" tabindex="0" role="button" aria-label="'+escAttr(w.label)+', update balance" onclick="openWalModal(\'bal\',\''+w.id+'\')" onkeydown="if(event.key===\'Enter\')openWalModal(\'bal\',\''+w.id+'\')"';
  return '<div class="wc'+(st.dark?' dark':'')+((w.label||'').length>7?' wc-long':'')+(o.preview?' preview':'')+'" style="--c1:'+st.c1+';--c2:'+st.c2+'"'+attrs+'>'
    +'<div><div class="wc-top">'+walLogoHTML(w,st)+'<div class="wc-name">'+esc(w.label||'Account name')+'</div>'
    +(o.preview?'':'<button type="button" class="wc-more" aria-label="Card options" onclick="event.stopPropagation();walMenu(event,\''+w.id+'\')">'+dots+'</button>')
    +'</div><div class="wc-sub">'+(t?WAL_TYPES[t]:'Wallet')+' • '+cur+'</div></div>'
    +'<div>'+body+(o.preview?'':'<div class="wc-upd">Updated '+(fmtDate(w.updated)||'-')+(w.interestRate>0&&w.interestFreq&&w.interestFreq!=='none'?' · <span class="wc-int">'+w.interestRate+'% '+w.interestFreq+'</span>':'')+'</div>')+'</div>'+walChipHTML(w,false)+'</div>';
}
// mini version of the wallet card, used in the dashboard hero
function walMiniHTML(w){
  const st=walStyle(w),m=st.mono,fs=m.length>=4?7.5:m.length===3?9:m.length===2?11:13;
  const logo=w.logo?'<span class="hwm-logo"><img src="'+escAttr(w.logo)+'" alt=""></span>'
    :'<span class="hwm-logo" style="font-size:'+fs+'px;color:'+(st.dark?'#15200d':st.c2)+'">'+esc(m)+'</span>';
  return '<button type="button" class="hwm'+(st.dark?' dark':'')+'" style="--c1:'+st.c1+';--c2:'+st.c2+'" onclick="show(\'balances\')" aria-label="'+escAttr(w.label)+'. Open balances">'
    +'<span class="hwm-top">'+logo+'<span class="hwm-name">'+esc(w.label)+'</span></span>'
    +'<span class="hwm-bal">'+fmtBal(w.balance)+'</span></button>';
}
function walAddTile(){
  return '<button type="button" class="wc-add" data-tour="add-wallet" onclick="openWalModal(\'add\')"><span class="wc-plus">+</span><span>Add account</span><small>Banks, e-wallets, cards, cash</small></button>';
}
// spending checks that understand credit limits
function walShort(w,amt){
  if(walType(w)==='credit'){const lim=+w.limit||0;return lim>0&&(Math.max(0,-w.balance)+amt)>lim;}
  return w.balance<amt;
}
function walShortMsg(w){
  return walType(w)==='credit'?'This will go over the credit limit on '+w.label+'. Continue?':'This will put your '+w.label+' balance below zero. Continue?';
}

/* card menu (floating, so the card's rounded edge never clips it) */
function closeWalMenu(){const m=document.getElementById('wc-menu');if(m)m.remove();}
function walMenu(ev,id){
  closeWalMenu();
  const ws=state.wallets||[],i=ws.findIndex(w=>w.id===id);if(i<0)return;
  const r=ev.currentTarget.getBoundingClientRect(),m=document.createElement('div');
  m.id='wc-menu';m.className='wc-menu';m.setAttribute('role','menu');
  m.innerHTML='<button type="button" onclick="closeWalMenu();openWalModal(\'bal\',\''+id+'\')">Update balance</button>'
    +'<button type="button" onclick="closeWalMenu();openWalModal(\'edit\',\''+id+'\')">Edit card</button>'
    +'<button type="button" '+(i===0?'disabled':'')+' onclick="closeWalMenu();walMove(\''+id+'\',-1)">Move earlier</button>'
    +'<button type="button" '+(i===ws.length-1?'disabled':'')+' onclick="closeWalMenu();walMove(\''+id+'\',1)">Move later</button>'
    +'<button type="button" class="danger" onclick="closeWalMenu();confirmRemoveWallet(\''+id+'\')">Remove</button>';
  document.body.appendChild(m);
  let top=r.bottom+6,left=r.right-m.offsetWidth;
  if(left<8)left=8;if(left+m.offsetWidth>innerWidth-8)left=innerWidth-m.offsetWidth-8;
  if(top+m.offsetHeight>innerHeight-8)top=Math.max(8,r.top-m.offsetHeight-6);
  m.style.top=top+'px';m.style.left=left+'px';
  setTimeout(function(){document.addEventListener('click',closeWalMenu,{once:true});window.addEventListener('scroll',closeWalMenu,{once:true,capture:true});},0);
}
/* entry actions: one "..." button per row instead of 2-4 text buttons (keeps Remove away from Edit) */
const ROW_ACTIONS={
  expense:function(id){return[{i:'repeat',t:'Repeat today',js:'autoRepeat('+id+')'},{i:'pencil',t:'Edit',js:'openEditExpense('+id+')'},{i:'trash',t:'Remove',js:"del('expenses',"+id+")",danger:1}]},
  income:function(id){return[{i:'pencil',t:'Edit',js:'openEditIncome('+id+')'},{i:'trash',t:'Remove',js:"del('income',"+id+")",danger:1}]},
  loan:function(id){var l=(state.loans||[]).find(function(x){return x.id===id})||{};
    return(l.type==='receivable'&&!l.settled?[{i:'clipboard',t:'Send reminder',js:'copyReminder('+id+')'}]:[]).concat([{i:'pencil',t:'Edit',js:'openEditLoan('+id+')'},{i:'trash',t:'Remove',js:"del('loans',"+id+")",danger:1}])},
  goal:function(id){return[{i:'pencil',t:'Edit',js:'openEditGoal('+id+')'},{i:'trash',t:'Delete',js:'delGoal('+id+')',danger:1}]}
};
function rowMenu(ev,kind,id){
  ev.stopPropagation();closeWalMenu();
  var items=(ROW_ACTIONS[kind]||function(){return[]})(id);if(!items.length)return;
  var r=ev.currentTarget.getBoundingClientRect(),m=document.createElement('div');
  m.id='wc-menu';m.className='wc-menu';m.setAttribute('role','menu');
  m.innerHTML=items.map(function(it){return '<button type="button" role="menuitem"'+(it.danger?' class="danger"':'')+' onclick="closeWalMenu();'+it.js.replace(/"/g,'&quot;')+'">'+FinIcons.ic(it.i)+'<span>'+it.t+'</span></button>'}).join('');
  document.body.appendChild(m);
  var top=r.bottom+6,left=r.right-m.offsetWidth;
  if(left<8)left=8;if(left+m.offsetWidth>innerWidth-8)left=innerWidth-m.offsetWidth-8;
  if(top+m.offsetHeight>innerHeight-8)top=Math.max(8,r.top-m.offsetHeight-6);
  m.style.top=top+'px';m.style.left=left+'px';
  setTimeout(function(){document.addEventListener('click',closeWalMenu,{once:true});window.addEventListener('scroll',closeWalMenu,{once:true,capture:true});},0);
}
function walMove(id,dir){
  const ws=state.wallets||[],i=ws.findIndex(w=>w.id===id),j=i+dir;
  if(i<0||j<0||j>=ws.length)return;
  const t=ws[i];ws[i]=ws[j];ws[j]=t;save();renderAfterWallet();
}

/* editor sheet: add / edit / quick balance update */
let WD=null;
function walBuildPickers(){
  let h='',grp='';
  WAL_BRANDS.forEach(function(b){
    if(b.g!==grp){if(grp)h+='</div>';grp=b.g;h+='<div class="wal-gl">'+b.g+'</div><div class="wal-bg">';}
    const m=b.m==='$'?'₱':b.m,fs=m.length>=4?9:m.length===3?11:m.length===2?13:15;
    h+='<button type="button" class="wal-brand" data-k="'+b.k+'" onclick="walPickBrand(\''+b.k+'\')"><span class="wal-bl" style="background:linear-gradient(135deg,'+b.a+','+b.b+');color:'+(b.d?'#15200d':'#fff')+';font-size:'+fs+'px">'+esc(m)+'</span><span>'+esc(b.n)+'</span></button>';
  });
  document.getElementById('wal-brands').innerHTML=h+'</div>';
  document.getElementById('wal-types').innerHTML=Object.keys(WAL_TYPES).map(function(k){return '<button type="button" class="wal-chip" data-k="'+k+'" onclick="walPickType(\''+k+'\')">'+WAL_TYPES[k]+'</button>';}).join('');
  document.getElementById('wal-colors').innerHTML=WAL_SWATCHES.map(function(s,i){return '<button type="button" class="wal-sw" data-i="'+i+'" aria-label="Color '+(i+1)+'" style="background:linear-gradient(135deg,'+s[0]+','+s[1]+')" onclick="walPickColor('+i+')"></button>';}).join('');
}
function openWalModal(mode,id){
  closeWalMenu();
  let w=null;
  if(id){w=(state.wallets||[]).find(x=>x.id===id);if(!w)return;}
  walBuildPickers();
  if(w){
    const st=walStyle(w),t=walType(w)||'ewallet',b=st.b;
    WD={mode:mode,id:w.id,brand:b?b.k:(w.brand||''),label:w.label,type:t,c1:st.c1,c2:st.c2,dark:st.dark,logo:w.logo||'',manual:!!w.c1&&!b,typeTouched:true,nameTouched:true,auto:false,interestRate:w.interestRate||0,interestFreq:w.interestFreq||'none',last:''};
    const shown=t==='credit'?Math.max(0,-(+w.balance||0)):(+w.balance||0);
    WD.orig=shown;WD.origShown=shown;WD.origCredit=(t==='credit');
    document.getElementById('wal-bal').value=shown||'';
    document.getElementById('wal-limit').value=w.limit||'';
  }else{
    WD={mode:'add',id:null,brand:'',label:'',type:'ewallet',c1:WAL_DEFAULT[0],c2:WAL_DEFAULT[1],dark:false,logo:'',manual:false,typeTouched:false,nameTouched:false,auto:false,last:'',orig:0};
    document.getElementById('wal-bal').value='';document.getElementById('wal-limit').value='';
  }
  document.getElementById('wal-name').value=WD.label;
  if(document.getElementById('wal-rate'))document.getElementById('wal-rate').value=WD.interestRate||0;
  if(document.getElementById('wal-freq'))document.getElementById('wal-freq').value=WD.interestFreq||'none';
  document.getElementById('wal-err').textContent='';
  const bal=WD.mode==='bal';
  ['wal-sec-brand','wal-sec-name','wal-sec-type','wal-sec-color','wal-sec-logo'].forEach(function(i){document.getElementById(i).style.display=bal?'none':'';});
  document.getElementById('wal-title').textContent=WD.mode==='add'?'Add account':bal?'Update balance':'Edit card';
  document.getElementById('wal-save').textContent=WD.mode==='add'?'Add account':bal?'Update':'Save changes';
  const ov=document.getElementById('wal-modal');ov.style.display='flex';document.body.style.overflow='hidden';
  walSync();
  setTimeout(function(){if(!WD)return;const f=document.getElementById(WD.mode==='add'?'wal-name':'wal-bal');if(f&&matchMedia('(hover:hover)').matches){f.focus();if(bal)f.select();}},120);
}
function closeWalModal(){document.getElementById('wal-modal').style.display='none';document.body.style.overflow='';WD=null;}
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&WD)closeWalModal();});
function walApply(b){WD.brand=b.k;WD.c1=b.a;WD.c2=b.b;WD.dark=!!b.d;WD.manual=false;if(!WD.typeTouched)WD.type=b.t;}
function walPickBrand(k){
  const b=WAL_MAP[k];if(!b||!WD)return;
  walApply(b);WD.auto=false;
  if(!WD.nameTouched||WD.label===WD.last){WD.label=b.n;WD.last=b.n;document.getElementById('wal-name').value=b.n;}
  walSync();
}
function walName(v){
  if(!WD)return;WD.label=v;WD.nameTouched=true;
  if(!WD.manual){
    const b=walDetect(v);
    if(b){walApply(b);WD.auto=true;}
    else if(WD.auto){WD.brand='';WD.c1=WAL_DEFAULT[0];WD.c2=WAL_DEFAULT[1];WD.dark=false;WD.auto=false;}
  }
  walSync();
}
function walPickType(t){
  if(!WD)return;
  const was=WD.type==='credit';
  WD.type=t;WD.typeTouched=true;
  if(WD.mode==='edit'){
    // "used credit" and "balance" mean opposite things, so a credit <-> non-credit switch needs a fresh amount
    const el=document.getElementById('wal-bal');
    if((t==='credit')!==WD.origCredit){
      if(was===WD.origCredit)el.value='';
      WD.orig=NaN;el.placeholder='Enter the current amount';
    }else{WD.orig=WD.origShown;el.value=WD.origShown||'';el.placeholder='0.00';}
  }
  walSync();
}
function walPickColor(i){const s=WAL_SWATCHES[i];if(!s||!WD)return;WD.c1=s[0];WD.c2=s[1];WD.dark=!!s[2];WD.manual=true;WD.auto=false;walSync();}
function walLogoRemove(){if(!WD)return;WD.logo='';walSync();}
function walLogoPick(inp){
  const f=inp.files&&inp.files[0];inp.value='';
  if(!f||!WD)return;
  if(!/^image\//.test(f.type)){toast('Please pick an image file','error');return;}
  const img=new Image(),url=URL.createObjectURL(f);
  img.onload=function(){
    const S=96,c=document.createElement('canvas');c.width=c.height=S;
    const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,S,S);
    const r=Math.min(img.width,img.height);x.drawImage(img,(img.width-r)/2,(img.height-r)/2,r,r,0,0,S,S);
    URL.revokeObjectURL(url);
    if(WD){WD.logo=c.toDataURL('image/jpeg',0.88);walSync();}
  };
  img.onerror=function(){URL.revokeObjectURL(url);toast('Could not read that image','error');};
  img.src=url;
}
function walDraft(){
  const credit=WD.type==='credit',n=parseFloat(document.getElementById('wal-bal').value)||0;
  return{id:'preview',label:WD.label,brand:WD.brand,type:WD.type,balance:credit?-Math.abs(n):n,limit:parseFloat(document.getElementById('wal-limit').value)||0,c1:WD.c1,c2:WD.c2,dark:WD.dark,logo:WD.logo,updated:today()};
}
function walSync(){
  if(!WD)return;
  const credit=WD.type==='credit',sym=(window.FinX?FinX.sym().trim():'₱');
  document.getElementById('wal-sec-limit').style.display=credit?'':'none';
  document.getElementById('wal-bal-l').textContent=(credit?'Used credit':WD.mode==='add'?'Starting balance':'Current balance')+' ('+sym+')';
  document.querySelectorAll('#wal-brands .wal-brand').forEach(function(e){e.classList.toggle('sel',e.getAttribute('data-k')===WD.brand);});
  document.querySelectorAll('#wal-types .wal-chip').forEach(function(e){e.classList.toggle('sel',e.getAttribute('data-k')===WD.type);});
  document.querySelectorAll('#wal-colors .wal-sw').forEach(function(e){e.classList.toggle('sel',WAL_SWATCHES[+e.getAttribute('data-i')][0]===WD.c1);});
  document.getElementById('wal-logo-rm').style.display=WD.logo?'':'none';
  document.getElementById('wal-prev').innerHTML=walCardHTML(walDraft(),{preview:true});
}
function walSave(){
  if(!WD)return;
  const err=function(m){document.getElementById('wal-err').textContent=m;};
  err('');
  const credit=WD.type==='credit',name=(WD.label||'').trim();
  if(WD.mode!=='bal'){
    if(!name)return err('Give this account a name.');
    if(name.length>24)return err('Name is too long (max 24 characters).');
    if((state.wallets||[]).some(w=>w.id!==WD.id&&w.label.toLowerCase()===name.toLowerCase()))return err('You already have an account with that name.');
  }
  const raw=document.getElementById('wal-bal').value,num=raw===''?0:cents(parseFloat(raw));
  if(isNaN(num))return err('Enter a valid amount.');
  const limit=credit?(parseFloat(document.getElementById('wal-limit').value)||0):0;
  if(credit&&limit<0)return err('Credit limit cannot be negative.');
  const r2=function(x){return Math.round(x*100)/100;};
  if(WD.mode==='edit'&&isNaN(WD.orig)&&raw==='')return err('Enter the current amount, because the card type changed.');
  const changed=WD.mode==='add'||isNaN(WD.orig)||r2(num)!==r2(WD.orig);
  if(changed&&!credit&&num<0)return err('Balance cannot be negative.');
  const newBal=r2(credit?-Math.abs(num):num);
  if(!state.wallets)state.wallets=[];
  if(WD.mode==='add'){
    const id='w'+Date.now();
    const wRate=Math.max(0,Math.min(1000,parseFloat(document.getElementById('wal-rate').value)||0));
    const wFreq=wRate>0?(document.getElementById('wal-freq').value||'none'):'none';
    state.wallets.push({id:id,label:name,balance:newBal,updated:today(),brand:WD.brand,type:WD.type,limit:limit,c1:WD.c1,c2:WD.c2,dark:WD.dark,logo:WD.logo,
      interestRate:wRate,interestFreq:wFreq,
      interestStart:today(),lastAccrual:today(),created:today()
    });
    save();closeWalModal();renderAfterWallet();toast(name+' added ✓');
    window.dispatchEvent(new CustomEvent('fin:wallet-added',{detail:{id:id,name:name}}));
    return;
  }
  const w=state.wallets.find(x=>x.id===WD.id);if(!w){closeWalModal();return;}
  if(WD.mode==='edit'){w.label=name;w.brand=WD.brand;w.type=WD.type;w.c1=WD.c1;w.c2=WD.c2;w.dark=WD.dark;w.logo=WD.logo;
    const eRate=Math.max(0,Math.min(1000,parseFloat(document.getElementById('wal-rate').value)||0));
    const eFreq=eRate>0?(document.getElementById('wal-freq').value||'none'):'none';
    if(eRate!==w.interestRate||eFreq!==w.interestFreq){
      w.interestRate=eRate;w.interestFreq=eFreq;
      // Reset lastAccrual on rate change so no back-charge at new rate
      w.lastAccrual=today();
    }
  }
  w.limit=limit;
  if(changed){w.balance=newBal;w.updated=today();}
  // PATCH v3: balance-update mode also exposes the interest controls — persist them here too.
  // Previously this branch saved the balance but silently discarded any rate edits.
  if(WD.mode==='bal'){
    const rateInput=document.getElementById('wal-rate');
    const freqInput=document.getElementById('wal-freq');
    const rawRate=rateInput?rateInput.value.trim():'';
    const parsedRate=rawRate===''?0:Number(rawRate);
    if(!Number.isFinite(parsedRate)||parsedRate<0||parsedRate>1000)return err('Enter a valid annual interest rate between 0 and 1000%.');
    const nextRate=Math.round(parsedRate*100)/100;
    const nextFreq=nextRate>0&&freqInput?freqInput.value:'none';
    const allowed=['none','daily','weekly','monthly','quarterly','annual'];
    if(!allowed.includes(nextFreq))return err('Choose a valid interest frequency.');
    if(nextRate!==Number(w.interestRate||0)||nextFreq!==(w.interestFreq||'none')){
      w.interestRate=nextRate;
      w.interestFreq=nextRate>0?nextFreq:'none';
      w.lastAccrual=today();
      if(!w.interestStart)w.interestStart=today();
    }
  }
  const balChanged=changed;
  const wasBal=WD.mode==='bal';
  save();closeWalModal();renderAfterWallet();toast(wasBal?w.label+' updated ✓':'Saved ✓');
  if(balChanged)window.dispatchEvent(new CustomEvent('fin:balance-updated',{detail:{id:w.id,label:w.label,amount:newBal}}));
}

/* income rows: a little icon per type */
function incTypeInfo(t){
  t=String(t||'');
  if(/salary|sahod|wage/i.test(t))return{e:FinIcons.ic('briefcase'),c:'var(--accent)'};
  if(/bonus|13th|incentive/i.test(t))return{e:FinIcons.ic('gift'),c:'var(--amber)'};
  if(/loan|repay|utang/i.test(t))return{e:FinIcons.ic('swap'),c:'var(--blue)'};
  if(/freelance|business|sales?|side/i.test(t))return{e:FinIcons.ic('receipt'),c:'var(--purple)'};
  if(/gift|allow|regalo/i.test(t))return{e:FinIcons.ic('gift'),c:'var(--purple)'};
  if(/interest|dividend|invest/i.test(t))return{e:FinIcons.ic('trend-up'),c:'var(--teal)'};
  return{e:FinIcons.ic('cash'),c:'var(--muted)'};
}

function renderBalances(){
  const wallets=state.wallets||[];
  const total=wallets.reduce((a,w)=>a+w.balance,0);
  document.getElementById('balance-cards').innerHTML=wallets.map(w=>walCardHTML(w)).join('')+walAddTile();
  // Net worth rows
  const nwRows=document.getElementById('nw-rows');
  if(nwRows){
    nwRows.innerHTML=wallets.map(w=>`<div class="row"><span class="lbl" style="display:inline-flex;align-items:center;gap:9px">${walDot(w)}${esc(w.label)}</span><span class="val ap">${fmtBal(w.balance)}</span></div>`).join('');
  }
  document.getElementById('nw-total').innerHTML=fmtBal(total);
  if(window.FinTransfer)FinTransfer.render();
  // update expense source dropdown
  const expSrc=document.getElementById('exp-source');
  if(expSrc){
    const cur=expSrc.value;
    expSrc.innerHTML=wallets.map(w=>`<option value="${w.id}">${esc(w.label)}</option>`).join('');
    if(wallets.find(w=>w.id===cur))expSrc.value=cur;
  }
  // update income wallet dropdown
  const incWal=document.getElementById('inc-wallet');
  if(incWal){
    const cur=incWal.value;
    incWal.innerHTML=wallets.map(w=>`<option value="${w.id}">${esc(w.label)}</option>`).join('');
    if(wallets.find(w=>w.id===cur))incWal.value=cur;
  }
  // update loan wallet dropdown (Add Loan form)
  const loanWal=document.getElementById('loan-wallet');
  if(loanWal){
    const cur=loanWal.value;
    loanWal.innerHTML='<option value=""> - Not tracked in a wallet - </option>'+wallets.map(w=>`<option value="${w.id}">${esc(w.label)}</option>`).join('');
    if(cur==='' || wallets.find(w=>w.id===cur))loanWal.value=cur;
  }
}

function renderExpenses(){
  // ── Recurring panel ──────────────────────────────────────
  var panel=document.getElementById('recurring-panel');
  if(panel){
    var n=new Date(), cm=n.getMonth(), cy=n.getFullYear();
    var loggedSet=new Set();
    state.expenses.forEach(function(e){
      var d=ldate(e.date);
      if(e.recurring && !isNaN(d) && d.getMonth()===cm && d.getFullYear()===cy) loggedSet.add(e.desc);
    });
    var templates=[];
    var seen={};
    for(var ti=state.expenses.length-1;ti>=0;ti--){
      var te=state.expenses[ti];
      if(te.recurring && !seen[te.desc]){ seen[te.desc]=true; templates.push(te); }
    }
    templates.reverse();
    if(templates.length){
      var rows=templates.map(function(e){
        var wl=(state.wallets||[]).find(function(w){return w.id===e.source;});
        var done=loggedSet.has(e.desc);
        var btn=done
          ? '<span style="font-size:12px;color:var(--accent);font-weight:600;white-space:nowrap">✓ Logged</span>'
          : '<button style="padding:6px 14px;background:var(--accent);color:#080808;border:none;border-radius:7px;font-size:12px;font-weight:700;cursor:pointer;font-family:var(--font-b)" onclick="window.logRecurring('+e.id+')">Log Now</button>';
        return '<div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid var(--border);gap:12px">'
          +'<div><div style="font-size:13px;font-weight:500">'+esc(e.desc)+'</div>'
          +'<div style="font-size:11px;color:var(--muted);margin-top:2px">'+fmt(e.amount)+(wl?' · '+esc(wl.label):'')+' · monthly</div></div>'
          +btn+'</div>';
      }).join('');
      panel.innerHTML='<div style="background:var(--surface);border:1px solid rgba(167,139,250,.35);border-radius:14px;padding:18px 20px;margin-bottom:14px">'
        +'<div style="font-size:11px;text-transform:uppercase;letter-spacing:.08em;color:var(--purple);font-weight:700;margin-bottom:12px">↺ Recurring This Month</div>'
        +rows+'</div>';
      panel.style.display='';
    } else {
      panel.style.display='none';
    }
  }

  // ── Expense list ─────────────────────────────────────────
  var _expSearch=document.getElementById('exp-search');var searchQ=(_expSearch?_expSearch.value:'').toLowerCase().trim();
  var list=[...state.expenses].reverse();
  if(expFilter!=='all') list=list.filter(function(e){return (e.cat||'other-exp')===expFilter;});
  if(searchQ) list=list.filter(function(e){return String(e.desc||'').toLowerCase().includes(searchQ)||String(e.source||'').toLowerCase().includes(searchQ)||(e.note||'').toLowerCase().includes(searchQ);});
  var totalExp=state.expenses.reduce(function(a,b){return a+b.amount;},0);
  var filtered=list.reduce(function(a,b){return a+b.amount;},0);
  var badge=document.getElementById('exp-total-badge');
  if(badge) badge.textContent=state.expenses.length?(searchQ||expFilter!=='all'?fmt(filtered)+' of '+fmt(totalExp):fmt(totalExp)):'';
  document.getElementById('expense-list').innerHTML=list.length
    ?list.map(function(e){
        var wl=(state.wallets||[]).find(function(w){return w.id===e.source;});
        var srcLabel=wl?wl.label:e.source;
        return '<div class="entry"><div class="info"><div class="name">'+esc(e.desc)+(e.recurring?'<span class="badge badge-recurring" style="margin-left:6px;font-size:11px">↺ recurring</span>':'')+'</div>'
          +'<div class="meta">'+fmtDate(e.date)+' · '+esc(srcLabel)+(e.note?' · <em style="color:var(--muted)">'+esc(e.note)+'</em>':'')+'<span class="badge badge-'+(e.cat||'other-exp')+'">'+catHTML(e.cat||'other-exp')+'</span></div></div>'
          +'<div class="right"><span class="amt an">'+fmt(e.amount)+'</span>'
          +'<button type="button" class="row-more" aria-label="More actions" aria-haspopup="menu" onclick="rowMenu(event,\'expense\','+e.id+')">'+FinIcons.ic('more')+'</button></div></div>';
      }).join('')
    :'<div class="empty"><div class="empty-icon">'+FinIcons.ic(searchQ?'search':'receipt')+'</div><div class="empty-title">'+(searchQ?'No matching expenses':'No expenses yet')+'</div><div class="empty-sub">'+(searchQ?'Try a different term.':'Start logging above.')+'</div></div>';
  renderExpPie();
}


/* ── Expenses: spending pie by category ── */
const CAT_COLOR={food:'var(--tri-c)',transport:'var(--tri-b)',shopping:'var(--accent)',utilities:'var(--tri-b-dim)',health:'var(--tri-c-dim)',entertainment:'var(--accent-dim)','loan-payment':'var(--muted)','other-exp':'var(--muted2)'};
window._expPieRange=window._expPieRange||'month';
function setExpPieRange(r){window._expPieRange=r;renderExpPie();}
function renderExpPie(){
  const box=document.getElementById('exp-pie');if(!box)return;
  const rng=window._expPieRange,now=new Date();
  const ym=(d)=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');
  const cur=ym(now),prev=ym(new Date(now.getFullYear(),now.getMonth()-1,1));
  const want=rng==='month'?cur:rng==='last'?prev:null;
  const by={};let tot=0;
  (state.expenses||[]).forEach(e=>{
    if(want&&String(e.date||'').slice(0,7)!==want)return;
    const v=+e.amount||0;if(v<=0)return;
    const k=CAT_LABELS[e.cat]?e.cat:'other-exp';by[k]=(by[k]||0)+v;tot+=v;
  });
  const rows=Object.keys(by).map(k=>({k:k,v:by[k]})).sort((a,b)=>b.v-a.v);
  const pills=[['month','This month'],['last','Last month'],['all','All time']].map(x=>'<button type="button" class="pill'+(rng===x[0]?' active':'')+'" onclick="setExpPieRange(\''+x[0]+'\')">'+x[1]+'</button>').join('');
  let body;
  if(!rows.length){
    body='<div class="ep-empty">'+(rng==='all'?'Log an expense and your spending pie shows up here.':'Nothing logged for this period.')+'</div>';
  }else{
    const R=48,pt=a=>[(50+R*Math.sin(a)).toFixed(2),(50-R*Math.cos(a)).toFixed(2)];
    let a0=0,paths='';
    if(rows.length===1)paths='<circle cx="50" cy="50" r="'+R+'" style="fill:'+CAT_COLOR[rows[0].k]+'"/>';
    else rows.forEach(r=>{
      const a1=a0+r.v/tot*Math.PI*2,p0=pt(a0),p1=pt(a1);
      paths+='<path d="M50 50L'+p0[0]+' '+p0[1]+'A'+R+' '+R+' 0 '+(a1-a0>Math.PI?1:0)+' 1 '+p1[0]+' '+p1[1]+'Z" style="fill:'+CAT_COLOR[r.k]+'"><title>'+esc(CAT_LABELS[r.k])+' '+fmt(r.v)+'</title></path>';
      a0=a1;
    });
    const leg=rows.map(r=>{const p=r.v/tot*100;
      return '<li><i style="background:'+CAT_COLOR[r.k]+'"></i><span class="ep-n">'+esc(CAT_LABELS[r.k])+'<small>'+fmt(r.v)+'</small></span><b>'+(p<1?'<1':Math.round(p))+'%</b></li>';}).join('');
    body='<div class="ep-main"><svg viewBox="0 0 100 100" role="img" aria-label="Spending by category">'+paths+'</svg><ul class="ep-leg">'+leg+'</ul></div>'
      +'<div class="ep-tot">Total <b>'+fmt(tot)+'</b></div>';
  }
  box.innerHTML='<div class="filter-bar ep-range">'+pills+'</div>'+body;
}

window._loanOpen=window._loanOpen||{};
function toggleLoan(id){
  const el=document.getElementById('loan-entry-'+id);if(!el)return;
  const on=el.classList.toggle('open');
  window._loanOpen[id]=on;
  const b=el.querySelector('.loan-sum');if(b)b.setAttribute('aria-expanded',on);
}
function renderLoans(){
  const today_=today();
  const nowMs=new Date().setHours(0,0,0,0);
  function loanStatus(l){
    if(l.settled||!l.due)return null;
    const dueMs=ldate(l.due).setHours(0,0,0,0);
    const diff=Math.round((dueMs-nowMs)/(1000*60*60*24));
    if(diff<0)return{type:'overdue',days:Math.abs(diff)};
    if(diff<=7)return{type:'due-soon',days:diff};
    return{type:'ok',days:diff};
  }
  const payTotal=state.loans.filter(l=>l.type==='payable'&&!l.settled).reduce((a,b)=>a+b.amount,0);
  const recTotal=state.loans.filter(l=>l.type==='receivable'&&!l.settled).reduce((a,b)=>a+b.amount,0);
  document.getElementById('payable-total').textContent=fmt(payTotal);
  document.getElementById('receivable-total').textContent=fmt(recTotal);
  // Sort: unsettled overdue first, then due-soon, then has-due-date, then no-date, then settled last
  function loanSortKey(l){
    if(l.settled)return 999;
    if(!l.due)return 50;
    const s=loanStatus(l);
    if(s.type==='overdue')return 0;
    if(s.type==='due-soon')return 1;
    return 10;
  }
  const sortedAll=[...state.loans].sort((a,b)=>loanSortKey(a)-loanSortKey(b));
  const _lq=loanQ.trim().toLowerCase();
  const sorted=sortedAll.filter(l=>{
    if(loanFilter==='payable'&&!(l.type==='payable'&&!l.settled))return false;
    if(loanFilter==='receivable'&&!(l.type==='receivable'&&!l.settled))return false;
    if(loanFilter==='overdue'){const s=loanStatus(l);if(!s||s.type!=='overdue')return false;}
    if(loanFilter==='settled'&&!l.settled)return false;
    return !_lq||[l.name,l.note,l.amount].join(' ').toLowerCase().includes(_lq);
  });
  document.getElementById('loan-list').innerHTML=sorted.length
    ?sorted.map(l=>{
      const st=loanStatus(l);
      let statusBadge='';
      let dueLine='';
      if(l.due&&!l.settled){
        const dueDisplay=fmtDate(l.due);
        if(st.type==='overdue'){
          statusBadge=`<span class="badge badge-overdue">⚠ Overdue by ${st.days}d</span>`;
          dueLine=`<span style="color:var(--red);font-size:11px">Due ${dueDisplay}</span>`;
        } else if(st.type==='due-soon'){
          statusBadge=`<span class="badge badge-due-soon">⏰ ${st.days===0?'Due Today':'Due in '+st.days+'d'}</span>`;
          dueLine=`<span style="color:var(--amber);font-size:11px">Due ${dueDisplay}</span>`;
        } else {
          dueLine=`<span style="font-size:11px;color:var(--muted)">Due ${dueDisplay}</span>`;
        }
      }
      const srcWallet=l.sourceWallet?(state.wallets||[]).find(w=>w.id===l.sourceWallet):null;
      const interestBadge=(!l.settled&&l.interestRate>0)
        ?'<span class="badge badge-interest" title="'+l.interestRate+'% '+l.interestFreq+'">'+l.interestRate+'% '+l.interestFreq+'</span>':'';
      const walletLine=srcWallet?`<span style="font-size:11px;color:var(--muted)">${l.type==='payable'?'→ ':'from '}${esc(srcWallet.label)}</span>`:'';
      // collapsed: description, due, price. Everything else (type, wallet, settle, adjust) opens on tap.
      const open=!!(window._loanOpen&&window._loanOpen[l.id]);
      let dueTxt='',dueCls='';
      if(l.settled){dueTxt='Settled';dueCls='is-ok';}
      else if(l.due){
        const dd=fmtDate(l.due);
        if(st.type==='overdue'){dueTxt='Overdue '+st.days+'d · '+dd;dueCls='is-hot';}
        else if(st.type==='due-soon'){dueTxt=(st.days===0?'Due today':'Due in '+st.days+'d')+' · '+dd;dueCls='is-soon';}
        else dueTxt='Due '+dd;
      }
      const kind=l.settled?'settled':l.type==='payable'?'payable':'receivable';
      return `<div class="entry loan-e ${kind}${open?' open':''}" style="flex-direction:column;align-items:stretch;gap:0" id="loan-entry-${l.id}">
      <button type="button" class="loan-sum" onclick="toggleLoan(${l.id})" aria-expanded="${open}" aria-controls="loan-more-${l.id}">
        <span class="loan-main"><span class="loan-name">${esc(l.name)}${l.note?' · '+esc(l.note):''}</span>${dueTxt?`<span class="loan-due ${dueCls}">${dueTxt}</span>`:''}</span>
        <span class="loan-amt ${l.settled?'aw':l.type==='payable'?'an':'ap'}">${fmt(l.amount)}</span>
        <span class="loan-chev" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></span>
      </button>
      <div class="loan-more" id="loan-more-${l.id}">
        <div class="loan-acts">
          <div class="meta"><span class="badge ${l.settled?'badge-settled':l.type==='payable'?'badge-payable':'badge-receivable'}">${l.settled?'Settled':l.type==='payable'?'I owe':'Owes me'}</span>${interestBadge}${walletLine}</div>
          <div class="loan-btns">
            <button class="btn btn-settle btn-sm" onclick="settle(${l.id})">${l.settled?'Undo':'Settle'}</button>
            <button type="button" class="row-more" aria-label="More actions" aria-haspopup="menu" onclick="rowMenu(event,'loan',${l.id})">${FinIcons.ic('more')}</button>
          </div>
        </div>
        ${!l.settled?`<div class="adj-row">
          <button class="btn btn-primary btn-sm" onclick="openLoanPayModal(${l.id})" style="flex:1">${FinIcons.ic('plus')} ${l.type==='receivable'?'Record payment received':'Make a payment'}</button>
          <button class="btn btn-ghost btn-sm" onclick="openLoanAdjModal(${l.id})" title="Adjust balance without logging" style="padding:5px 10px;color:var(--muted)">Adjust</button>
        </div>`:''}
        ${renderLoanPayHistory(l.id)}
      </div>
    </div>`;
    }).join('')
    :sortedAll.length?'<div class="empty"><div class="empty-icon"><svg class="ic" aria-hidden="true"><use href="#i-search"/></svg></div><div class="empty-title">No matches</div><div class="empty-sub">Try a different search or filter.</div></div>'
    :'<div class="empty"><div class="empty-icon"><svg class="ic" aria-hidden="true"><use href="#i-swap"/></svg></div><div class="empty-title">No loans tracked yet</div><div class="empty-sub">Add a loan above to get started.</div></div>';
}

/* ACTIONS */
function addIncome(){
  const month=document.getElementById('inc-month').value;
  const year=parseInt(document.getElementById('inc-year').value);
  const type=document.getElementById('inc-type').value;
  const amount=cents(parseFloat(document.getElementById('inc-amount').value));
  const note=document.getElementById('inc-note').value.trim();
  const walletId=document.getElementById('inc-wallet').value;
  if(!amount||amount<=0||isNaN(amount)){toast('Enter a valid amount','error');return;}
  // Add to wallet balance
  const wallet=(state.wallets||[]).find(w=>w.id===walletId);
  if(wallet){
    wallet.balance=Math.round((wallet.balance+amount)*100)/100;
    wallet.updated=today();
  }
  state.income.push({id:uid(),month,year,type,amount,note,wallet:walletId,dateAdded:today()});
  document.getElementById('inc-amount').value='';document.getElementById('inc-note').value='';
  save();renderAfterIncome();toast('Income added'+(wallet?' - '+wallet.label+' updated':'')+' ✓');
  window.dispatchEvent(new CustomEvent('fin:income-added',{detail:{amount,walletId}}));
}
function walletOptionsHTML(selectedId){
  // a record whose wallet was removed keeps its original value: without this the <select> falls back to the first wallet and a plain edit would charge that wallet
  const gone=selectedId&&!(state.wallets||[]).some(w=>w.id===selectedId)?`<option value="${escAttr(selectedId)}" selected>${esc(String(selectedId))} (removed wallet)</option>`:'';
  return gone+(state.wallets||[]).map(w=>`<option value="${w.id}"${w.id===selectedId?' selected':''}>${esc(w.label)}</option>`).join('');
}
function yearOptionsHTML(selectedYear){
  let html='';
  for(let y=2030;y>=2018;y--)html+=`<option value="${y}"${y===selectedYear?' selected':''}>${y}</option>`;
  return html;
}
function openEditIncome(id){
  const e=state.income.find(x=>x.id===id);
  if(!e)return;
  document.getElementById('edit-inc-id').value=e.id;
  document.getElementById('edit-inc-month').value=e.month;
  document.getElementById('edit-inc-year').innerHTML=yearOptionsHTML(e.year||new Date().getFullYear());
  document.getElementById('edit-inc-type').value=e.type;
  document.getElementById('edit-inc-amount').value=e.amount;
  document.getElementById('edit-inc-wallet').innerHTML=walletOptionsHTML(e.wallet);
  document.getElementById('edit-inc-note').value=e.note||'';
  document.getElementById('edit-income-modal').style.display='flex';
}
function closeEditIncome(){
  document.getElementById('edit-income-modal').style.display='none';
}
function saveEditIncome(){
  const id=parseInt(document.getElementById('edit-inc-id').value);
  const e=state.income.find(x=>x.id===id);
  if(!e)return;
  const amount=cents(parseFloat(document.getElementById('edit-inc-amount').value));
  if(!amount||amount<=0||isNaN(amount)){toast('Enter a valid amount','error');return;}
  const newWalletId=document.getElementById('edit-inc-wallet').value;
  // Revert old wallet effect, then apply new one
  const oldWallet=(state.wallets||[]).find(w=>w.id===e.wallet);
  if(oldWallet){oldWallet.balance=Math.round((oldWallet.balance-e.amount)*100)/100;oldWallet.updated=today();}
  const newWallet=(state.wallets||[]).find(w=>w.id===newWalletId);
  if(newWallet){newWallet.balance=Math.round((newWallet.balance+amount)*100)/100;newWallet.updated=today();}
  e.month=document.getElementById('edit-inc-month').value;
  e.year=parseInt(document.getElementById('edit-inc-year').value);
  e.type=document.getElementById('edit-inc-type').value;
  e.amount=amount;
  e.wallet=newWalletId;
  e.note=document.getElementById('edit-inc-note').value.trim();
  closeEditIncome();
  save();renderAfterIncome();toast('Income entry updated ✓');
}
function onExpCatChange(){
  const cat=document.getElementById('exp-cat').value;
  const grp=document.getElementById('loan-select-group');
  if(cat==='loan-payment'){
    grp.style.display='block';
    // populate with unsettled payable loans
    const sel=document.getElementById('exp-loan-id');
    const payable=state.loans.filter(l=>l.type==='payable'&&!l.settled);
    if(payable.length){
      sel.innerHTML=payable.map(l=>`<option value="${l.id}">${esc(l.name)}${l.note?' ('+esc(l.note)+')':''} - ${fmt(l.amount)}</option>`).join('');
    } else {
      sel.innerHTML='<option value="">No outstanding payable loans</option>';
    }
  } else {
    grp.style.display='none';
  }
}

function onLoanTypeChange(){
  const type=document.getElementById('loan-type').value;
  const grp=document.getElementById('loan-wallet-group');
  if(grp)grp.style.display=type==='receivable'?'block':'none';
}
function deductWalletBalance(walletId,amount){
  const wallet=(state.wallets||[]).find(w=>w.id===walletId);
  if(wallet){
    wallet.balance=Math.round((wallet.balance-amount)*100)/100;
    wallet.updated=today();
  }
  return wallet;
}
function pushExpense({desc,amount,cat,source,date,note,recurring,recurringTemplateId,loanId,loanApplied,billId}){
  const entry={id:uid(),desc,amount,cat,source,date,note,recurring:!!recurring};
  if(recurringTemplateId)entry.recurringTemplateId=recurringTemplateId;
  if(billId)entry.billId=billId;                    // which bill this payment settles (see bills.js)
  if(loanId){entry.loanId=loanId;entry.loanApplied=loanApplied||0;}   // remembers which loan this payment reduced, and by how much
  state.expenses.push(entry);
  return entry;
}
function openEditExpense(id){
  const e=state.expenses.find(x=>x.id===id);
  if(!e)return;
  document.getElementById('edit-exp-id').value=e.id;
  document.getElementById('edit-exp-desc').value=e.desc;
  document.getElementById('edit-exp-amount').value=e.amount;
  document.getElementById('edit-exp-cat').value=e.cat||'other-exp';
  document.getElementById('edit-exp-source').innerHTML=walletOptionsHTML(e.source);
  document.getElementById('edit-exp-date').value=e.date||today();
  document.getElementById('edit-exp-note').value=e.note||'';
  document.getElementById('edit-expense-modal').style.display='flex';
}
function closeEditExpense(){
  document.getElementById('edit-expense-modal').style.display='none';
}
function saveEditExpense(){
  const id=parseInt(document.getElementById('edit-exp-id').value);
  const e=state.expenses.find(x=>x.id===id);
  if(!e)return;
  const desc=document.getElementById('edit-exp-desc').value.trim();
  const amount=cents(parseFloat(document.getElementById('edit-exp-amount').value));
  if(!desc){toast('Add a description','error');return;}
  if(!amount||amount<=0||isNaN(amount)){toast('Enter a valid amount','error');return;}
  const newSource=document.getElementById('edit-exp-source').value;
  const newCat=document.getElementById('edit-exp-cat').value;
  // Keep a linked loan in step with the edited payment (amount changed, or no longer a loan payment).
  if(e.loanId){
    const ln=state.loans.find(l=>l.id===e.loanId);
    if(ln){
      const restored=Math.round((ln.amount+(e.loanApplied||0))*100)/100;   // loan balance before this payment
      if(newCat==='loan-payment'){
        const applied=Math.min(amount,restored);
        ln.amount=Math.round((restored-applied)*100)/100;
        e.loanApplied=applied;
      }else{
        ln.amount=restored;e.loanApplied=0;delete e.loanId;
      }
      if(!ln.settledTxn){
        if(ln.amount===0)ln.settled=true;
        else if(ln.settled)ln.settled=false;
      }
    }
  }
  // Revert old wallet effect (expense had subtracted), then apply new one
  const oldWallet=(state.wallets||[]).find(w=>w.id===e.source);
  if(oldWallet){oldWallet.balance=Math.round((oldWallet.balance+e.amount)*100)/100;oldWallet.updated=today();}
  const newWallet=(state.wallets||[]).find(w=>w.id===newSource);
  if(newWallet){newWallet.balance=Math.round((newWallet.balance-amount)*100)/100;newWallet.updated=today();}
  e.desc=desc;
  e.amount=amount;
  e.cat=newCat;
  e.source=newSource;
  e.date=document.getElementById('edit-exp-date').value||today();
  e.note=document.getElementById('edit-exp-note').value.trim();
  closeEditExpense();
  save();renderAfterExpense();toast('Expense updated ✓');
}
async function addExpense(){
  const desc=document.getElementById('exp-desc').value.trim();
  const amount=cents(parseFloat(document.getElementById('exp-amount').value));
  const cat=document.getElementById('exp-cat').value;
  const source=document.getElementById('exp-source').value;
  const date=document.getElementById('exp-date').value||today();
  const note=document.getElementById('exp-note').value.trim();
  const recurring=document.getElementById('exp-recurring').checked;
  if(!desc){toast('Add a description','error');return;}
  if(!amount||amount<=0){toast('Enter a valid amount','error');return;}

  const walletPreview=(state.wallets||[]).find(w=>w.id===source);
  if(walletPreview&&walShort(walletPreview,amount)){
    const goNeg=await mtConfirm(walShortMsg(walletPreview),'⚠️','Continue','var(--amber)');
    if(!goNeg)return;
  }
  const wallet=deductWalletBalance(source,amount);

  let loanRef='',payLoanId=0,payApplied=0;
  if(cat==='loan-payment'){
    const loanId=parseInt(document.getElementById('exp-loan-id').value);
    const loan=state.loans.find(l=>l.id===loanId);
    if(loan){
      const before=loan.amount;
      loan.amount=Math.max(0,Math.round((loan.amount-amount)*100)/100);
      payLoanId=loan.id;payApplied=Math.round((before-loan.amount)*100)/100;
      loanRef=` → ${loan.name}`;
      if(loan.amount===0){loan.settled=true;toast(`Loan to ${loan.name} fully settled ✓`);window.dispatchEvent(new CustomEvent('fin:loan-settled',{detail:{loan}}));}
    }
  }

  pushExpense({desc:desc+(loanRef?loanRef:''),amount,cat,source,date,note,recurring,loanId:payLoanId,loanApplied:payApplied});
  document.getElementById('exp-desc').value='';document.getElementById('exp-amount').value='';
  document.getElementById('exp-date').value=today();document.getElementById('exp-note').value='';
  document.getElementById('exp-recurring').checked=false;
  rcHideBanner();
  save();renderAfterExpense();toast('Expense logged'+(wallet?' - '+wallet.label+' updated':'')+' ✓');
  window.dispatchEvent(new CustomEvent('fin:expense-logged',{detail:{desc,amount,cat,source}}));
}
/* ══ RECEIPT SCANNER (on-device OCR via Tesseract.js; VIP perk with 3 free tries, see vip.js) ══
   The photo is read on the phone and never uploaded or stored. Only the reader software
   is downloaded (once) from a public CDN. It is a free reader, so it can misread - 
   the result always lands in the normal expense form to be checked before saving. */
/*RC-PARSE-START*/
const RC_MON={jan:1,feb:2,mar:3,apr:4,may:5,jun:6,jul:7,aug:8,sep:9,sept:9,oct:10,nov:11,dec:12};
function rcAmounts(str){
  const out=[],re=/(\d{1,3}(?:[,\s]\d{3})+|\d+)\s?[.,]\s?(\d{2})(?!\d)/g;let m;
  while((m=re.exec(str))){const v=parseFloat(m[1].replace(/[,\s]/g,'')+'.'+m[2]);if(v>0&&v<10000000)out.push(v);}
  return out;
}
function rcIntAmount(str){
  const re=/(\d{1,3}(?:,\d{3})+|\d+)(?![\d.,]\d)/g;let m,last=null;
  while((m=re.exec(str))){const v=parseFloat(m[1].replace(/,/g,''));if(v>0&&v<10000000)last=v;}
  return last;
}
function rcParseTotal(lines){
  const STRONG=/grand\s*total|amount\s*due|total\s*due|total\s*amount|amount\s*payable|balance\s*due|net\s*amount|amt\s*due|total\s*sales?/i;
  const WEAK=/\bt[o0]tal\b/i;
  const NOT_STRONG=/sub\s*-?\s*total/i;
  const EXCL=/sub\s*-?\s*total|vat|tax|change|cash|tender|discount|exempt|zero\s*rated|service\s*charge|items?\b|qty|pcs|card|gcash|maya|points?|tip|saving/i;
  const pick=(idx)=>{
    let a=rcAmounts(lines[idx]);
    if(a.length)return a[a.length-1];
    let n=rcIntAmount(lines[idx].replace(/total|due|amount|payable|balance|net|grand|sales?/ig,''));
    if(n)return n;
    for(let j=idx+1;j<Math.min(lines.length,idx+3);j++){a=rcAmounts(lines[j]);if(a.length)return a[0];}
    return null;
  };
  const strong=[],weak=[];
  lines.forEach((ln,i)=>{
    if(NOT_STRONG.test(ln))return;
    if(STRONG.test(ln)){const v=pick(i);if(v)strong.push(v);}
    else if(WEAK.test(ln)&&!EXCL.test(ln)){const v=pick(i);if(v)weak.push(v);}
  });
  if(strong.length)return {amount:Math.max.apply(null,strong),conf:'high'};
  if(weak.length)return {amount:Math.max.apply(null,weak),conf:'high'};
  // fallback: biggest plausible amount that isn't cash/change/etc - low confidence
  const BAD=/change|cash|tender|tel|phone|tin\b|vat\s*reg|acct|ref|invoice|terminal|serial|\d{1,2}:\d{2}|sub\s*-?\s*total/i;
  let best=0;lines.forEach(ln=>{if(BAD.test(ln))return;rcAmounts(ln).forEach(v=>{if(v>best)best=v;});});
  return best?{amount:best,conf:'low'}:{amount:0,conf:'none'};
}
function rcParseDate(text,now){
  now=now||new Date();
  const cands=[];let m;
  const r1=/(20\d{2})[\/\-.](\d{1,2})[\/\-.](\d{1,2})/g;
  while((m=r1.exec(text)))cands.push([+m[1],+m[2],+m[3]]);
  const r2=/(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4}|\d{2})(?!\d)/g;
  while((m=r2.exec(text))){let a=+m[1],b=+m[2],y=+m[3],mo,d;if(y<100)y+=2000;
    if(a>12){d=a;mo=b;}else if(b>12){mo=a;d=b;}else{mo=a;d=b;}   // PH receipts are usually MM/DD/YYYY
    cands.push([y,mo,d]);}
  const r3=/\b(jan|feb|mar|apr|may|jun|jul|aug|sept?|oct|nov|dec)[a-z]*\.?\s+(\d{1,2}),?\s+(20\d{2})/gi;
  while((m=r3.exec(text)))cands.push([+m[3],RC_MON[m[1].toLowerCase()],+m[2]]);
  const r4=/\b(\d{1,2})\s+(jan|feb|mar|apr|may|jun|jul|aug|sept?|oct|nov|dec)[a-z]*\.?,?\s+(20\d{2})/gi;
  while((m=r4.exec(text)))cands.push([+m[3],RC_MON[m[2].toLowerCase()],+m[1]]);
  const maxT=now.getTime()+86400000,minT=now.getTime()-400*86400000;
  for(const [y,mo,d] of cands){
    if(!(mo>=1&&mo<=12&&d>=1&&d<=31))continue;
    const dt=new Date(y,mo-1,d);
    if(dt.getMonth()!==mo-1)continue;
    const t=dt.getTime();if(t>maxT||t<minT)continue;
    return y+'-'+String(mo).padStart(2,'0')+'-'+String(d).padStart(2,'0');
  }
  return '';
}
function rcParseMerchant(lines){
  const SKIP=/receipt|invoice|official|\btin\b|vat\s*reg|non[\s-]?vat|\btel\b|phone|mobile|www\.|\.com|@|branch|\b(st|street|ave|avenue|blvd|brgy|barangay|road|rd|unit|floor|flr|bldg|bldg\.)\b|permit|serial|thank|welcome|cashier|terminal|\bpos\b|\bmin\b|date|time|total|qty|amount|subtotal|\bvat\b|cash\b|change/i;
  for(let i=0;i<Math.min(lines.length,8);i++){
    const ln=lines[i];
    const letters=(ln.match(/[a-z]/gi)||[]).length;
    if(letters<3||letters/ln.length<0.6||/\d{3,}/.test(ln)||SKIP.test(ln))continue;
    let s=ln.replace(/[^A-Za-z0-9'&.\- ]+/g,' ').replace(/\s+/g,' ').trim();
    if(s.length<3)continue;
    if(s===s.toUpperCase())s=s.split(' ').map(w=>(w.length<=2||/\d/.test(w))?w:w.charAt(0)+w.slice(1).toLowerCase()).join(' ');
    return s.slice(0,40);
  }
  return '';
}
function rcParse(text,now){
  const lines=String(text||'').split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
  const t=rcParseTotal(lines);
  const date=rcParseDate(text||'',now);
  const merchant=rcParseMerchant(lines);
  return {amount:t.amount,amountConf:t.conf,date:date,merchant:merchant};
}
/*RC-PARSE-END*/

let _rcBusy=false,_rcCancel=false,_rcWorker=null,_rcLoading=null;
function rcEl(id){return document.getElementById(id);}
function rcProgress(msg,pct){
  const s=rcEl('rc-status'),b=rcEl('rc-bar');
  if(s)s.textContent=msg;
  if(b&&pct!=null)b.style.width=Math.max(3,Math.min(100,pct))+'%';
}
function rcOpenProgress(){rcEl('receipt-progress-modal').style.display='flex';rcProgress('Preparing photo…',4);}
function rcCloseProgress(){rcEl('receipt-progress-modal').style.display='none';}
function scanReceiptStart(){
  if(_rcBusy)return;
  let seen=false;try{seen=!!localStorage.getItem('finScanInfoSeen');}catch(e){}
  if(!seen){rcEl('receipt-info-modal').style.display='flex';return;}
  rcEl('receipt-file').click();
}
function scanReceiptInfoOk(){
  try{localStorage.setItem('finScanInfoSeen','1');}catch(e){}
  rcEl('receipt-info-modal').style.display='none';
  rcEl('receipt-file').click();
}
function scanReceiptInfoClose(){rcEl('receipt-info-modal').style.display='none';}
function scanReceiptCancel(){
  _rcCancel=true;
  if(_rcWorker){try{_rcWorker.terminate();}catch(e){}_rcWorker=null;}
  rcCloseProgress();
}
function rcLoadTesseract(){
  if(window.Tesseract)return Promise.resolve();
  if(_rcLoading)return _rcLoading;
  _rcLoading=new Promise((res,rej)=>{
    const s=document.createElement('script');
    s.src='https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';
    s.onload=()=>res();
    s.onerror=()=>{_rcLoading=null;rej(new Error('reader-download'));};
    document.head.appendChild(s);
  });
  return _rcLoading;
}
/* shrink big phone photos, grayscale and stretch contrast so the reader is faster and more accurate */
async function rcPrepareImage(file){
  let bmp;
  try{bmp=await createImageBitmap(file,{imageOrientation:'from-image'});}
  catch(e){
    bmp=await new Promise((res,rej)=>{const u=URL.createObjectURL(file),im=new Image();im.onload=()=>{URL.revokeObjectURL(u);res(im);};im.onerror=()=>rej(new Error('bad-image'));im.src=u;});
  }
  const w0=bmp.width||bmp.naturalWidth,h0=bmp.height||bmp.naturalHeight;
  const longest=Math.max(w0,h0);
  const target=longest>2000?2000:(longest<1200?1400:longest);
  const k=target/longest,w=Math.round(w0*k),h=Math.round(h0*k);
  const c=document.createElement('canvas');c.width=w;c.height=h;
  const ctx=c.getContext('2d',{willReadFrequently:true});
  ctx.drawImage(bmp,0,0,w,h);
  const img=ctx.getImageData(0,0,w,h),d=img.data,hist=new Uint32Array(256);
  for(let i=0;i<d.length;i+=4){const g=(d[i]*0.299+d[i+1]*0.587+d[i+2]*0.114)|0;d[i]=g;hist[g]++;}
  const total=w*h;let acc=0,lo=0,hi=255;
  for(let v=0;v<256;v++){acc+=hist[v];if(acc>=total*0.02){lo=v;break;}}
  acc=0;for(let v=255;v>=0;v--){acc+=hist[v];if(acc>=total*0.02){hi=v;break;}}
  const span=Math.max(40,hi-lo);
  for(let i=0;i<d.length;i+=4){let g=(d[i]-lo)*255/span;g=g<0?0:g>255?255:g;d[i]=d[i+1]=d[i+2]=g;}
  ctx.putImageData(img,0,0);
  return c;
}
async function scanReceiptFile(inp){
  const f=inp.files&&inp.files[0];inp.value='';
  if(!f)return;
  if(!/^image\//.test(f.type||'')){toast('Please choose a photo of the receipt','error');return;}
  if(_rcBusy)return;
  _rcBusy=true;_rcCancel=false;rcOpenProgress();
  try{
    const canvas=await rcPrepareImage(f);
    if(_rcCancel)return;
    rcProgress('Loading the receipt reader… (first time needs internet)',10);
    await rcLoadTesseract();
    if(_rcCancel)return;
    const worker=await Tesseract.createWorker('eng',1,{logger:m=>{
      if(_rcCancel)return;
      const p=m.progress||0;
      if(m.status==='recognizing text')rcProgress('Reading the receipt…',45+p*50);
      else if(/language/.test(m.status||''))rcProgress('Downloading reader data… (one time)',20+p*20);
      else if(/loading tesseract core/.test(m.status||''))rcProgress('Loading the receipt reader…',12+p*8);
      else rcProgress('Getting ready…',40);
    }});
    _rcWorker=worker;
    try{await worker.setParameters({tessedit_pageseg_mode:'4',preserve_interword_spaces:'1'});}catch(e){}
    const res=await worker.recognize(canvas);
    try{await worker.terminate();}catch(e){}
    _rcWorker=null;
    if(_rcCancel)return;
    rcCloseProgress();
    rcApply(rcParse(res.data.text||''),res.data.text||'');
  }catch(e){
    if(!_rcCancel){
      rcCloseProgress();
      console.warn('Receipt scan failed',e);
      toast(e&&e.message==='reader-download'?'The receipt reader needs internet the first time - please connect and try again':'Could not read this receipt. Try a clearer photo, or type it in.','error');
    }
  }finally{
    if(_rcWorker){try{_rcWorker.terminate();}catch(e){}_rcWorker=null;}
    _rcBusy=false;
  }
}
function rcHideBanner(){const b=rcEl('receipt-banner');if(b)b.style.display='none';}
function rcApply(r,rawText){
  const gc=(typeof window.finGuessCat==='function')?window.finGuessCat:(()=>'');
  const catSel=rcEl('exp-cat');
  let cat=(r.merchant&&gc(r.merchant))||gc(String(rawText||'').split(/\r?\n/).slice(0,12).join(' '))||gc(rawText||'')||'other-exp';
  if(![...catSel.options].some(o=>o.value===cat))cat='other-exp';
  rcEl('exp-desc').value=r.merchant||'Receipt';
  if(r.amount)rcEl('exp-amount').value=r.amount.toFixed(2);
  rcEl('exp-date').value=r.date||today();
  catSel.value=cat;
  if(typeof onExpCatChange==='function')onExpCatChange();
  const warn=[];
  if(r.amountConf==='none')warn.push('I couldn\'t find the total - please type the amount.');
  else if(r.amountConf==='low')warn.push('I couldn\'t find a clear “TOTAL” line, so the amount is a guess - please check it.');
  if(!r.date)warn.push('No date found, so today\'s date is used.');
  if(!r.merchant)warn.push('Couldn\'t read the store name - please type it.');
  const b=rcEl('receipt-banner');
  if(b){
    b.innerHTML='<div style="display:flex;gap:8px;align-items:flex-start"><div style="flex:1"><strong style="color:var(--text)"><svg class="ic" aria-hidden="true"><use href="#i-receipt"/></svg> Receipt scanned</strong> - check the amount, date and store below, then tap <em>Add Expense</em>. This free on-device reader can misread blurry, faded or crumpled receipts.'
      +(warn.length?'<div style="color:var(--amber);margin-top:6px">'+warn.map(esc).join('<br>')+'</div>':'')
      +'</div><button class="btn btn-ghost btn-sm" style="padding:2px 9px" onclick="rcHideBanner()" aria-label="Dismiss"><svg class="ic" aria-hidden="true"><use href="#i-x"/></svg></button></div>';
    b.style.display='block';
  }
  ['exp-desc','exp-amount','exp-date'].forEach(id=>{const e=rcEl(id);if(e){e.style.transition='box-shadow .3s';e.style.boxShadow='0 0 0 2px var(--accent)';setTimeout(()=>{e.style.boxShadow='';},2400);}});
  try{rcEl('exp-desc').scrollIntoView({behavior:'smooth',block:'center'});}catch(e){}
  toast(r.amount?'Receipt read - please double-check the details':'Receipt read - some details need your input');
}

async function addLoan(){
  const name=document.getElementById('loan-name').value.trim();
  const amount=cents(parseFloat(document.getElementById('loan-amount').value)||0);
  const type=document.getElementById('loan-type').value;
  const note=document.getElementById('loan-note').value.trim();
  const due=document.getElementById('loan-due').value||'';
  const walletId=type==='receivable'?document.getElementById('loan-wallet').value:'';
  if(!name){toast('Enter a name','error');return;}
  if(!amount||amount<=0){toast('Enter a valid amount','error');return;}

  const rawRate=parseFloat(document.getElementById('loan-rate').value)||0;
  const freq=document.getElementById('loan-freq').value||'none';
  const interestRate=Math.max(0,Math.min(1000,rawRate));
  const interestFreq=interestRate>0?freq:'none';
  const loan={id:uid(),name,amount,type,note,due,settled:false,
    interestRate,interestFreq,
    interestStart:today(),lastAccrual:today(),
    rateHistory:interestRate>0?[{rate:interestRate,freq:interestFreq,from:today()}]:[]
  };
  let walletMsg='';
  if(walletId){
    const wallet=(state.wallets||[]).find(w=>w.id===walletId);
    if(wallet){
      if(walShort(wallet,amount)){
        const goNeg=await mtConfirm(walShortMsg(wallet),'⚠️','Continue','var(--amber)');
        if(!goNeg)return;
      }
      wallet.balance=Math.round((wallet.balance-amount)*100)/100;
      wallet.updated=today();
      loan.sourceWallet=walletId;
      walletMsg=' - '+wallet.label+' updated';
    }
  }
  state.loans.push(loan);
  document.getElementById('loan-name').value='';document.getElementById('loan-amount').value='';document.getElementById('loan-note').value='';document.getElementById('loan-due').value='';document.getElementById('loan-wallet').value='';
  save();renderAfterLoan();toast('Loan added'+walletMsg+' ✓');
  window.dispatchEvent(new CustomEvent('fin:loan-added',{detail:{loan}}));
}
function openEditLoan(id){
  const l=state.loans.find(x=>x.id===id);
  if(!l)return;
  document.getElementById('edit-loan-id').value=l.id;
  document.getElementById('edit-loan-name').value=l.name;
  document.getElementById('edit-loan-amount').value=l.amount;
  document.getElementById('edit-loan-type').value=l.type;
  document.getElementById('edit-loan-due').value=l.due||'';
  document.getElementById('edit-loan-note').value=l.note||'';
  document.getElementById('edit-loan-rate').value=l.interestRate||0;
  document.getElementById('edit-loan-freq').value=l.interestFreq||'none';
  document.getElementById('edit-loan-wallet').innerHTML='<option value=""> - Not tracked in a wallet - </option>'+walletOptionsHTML(l.sourceWallet||'');
  onEditLoanTypeChange();
  document.getElementById('edit-loan-modal').style.display='flex';
}
function onEditLoanTypeChange(){
  const type=document.getElementById('edit-loan-type').value;
  const grp=document.getElementById('edit-loan-wallet-group');
  if(grp)grp.style.display=type==='receivable'?'block':'none';
}
function closeEditLoan(){
  document.getElementById('edit-loan-modal').style.display='none';
}
async function saveEditLoan(){
  const id=parseInt(document.getElementById('edit-loan-id').value);
  const l=state.loans.find(x=>x.id===id);
  if(!l)return;
  const name=document.getElementById('edit-loan-name').value.trim();
  const amount=cents(parseFloat(document.getElementById('edit-loan-amount').value)||0);
  const type=document.getElementById('edit-loan-type').value;
  const due=document.getElementById('edit-loan-due').value||'';
  const note=document.getElementById('edit-loan-note').value.trim();
  const newWalletId=type==='receivable'?document.getElementById('edit-loan-wallet').value:'';
  if(!name){toast('Enter a name','error');return;}
  if(!amount||amount<=0){toast('Enter a valid amount','error');return;}

  // Revert the wallet deduction this loan originally had (if any - only ever set for "they owe me" loans)
  const oldWalletId=l.sourceWallet;
  const oldAmount=l.amount;
  if(oldWalletId){
    const oldWallet=(state.wallets||[]).find(w=>w.id===oldWalletId);
    if(oldWallet){
      oldWallet.balance=Math.round((oldWallet.balance+oldAmount)*100)/100;
      oldWallet.updated=today();
    }
  }
  let walletMsg='';
  if(newWalletId){
    const newWallet=(state.wallets||[]).find(w=>w.id===newWalletId);
    if(newWallet){
      if(walShort(newWallet,amount)){
        const goNeg=await mtConfirm(walShortMsg(newWallet),'⚠️','Continue','var(--amber)');
        if(!goNeg){
          // Undo the revert we just did, since we're bailing out
          if(oldWalletId){
            const oldWallet=(state.wallets||[]).find(w=>w.id===oldWalletId);
            if(oldWallet){oldWallet.balance=Math.round((oldWallet.balance-oldAmount)*100)/100;oldWallet.updated=today();}
          }
          return;
        }
      }
      newWallet.balance=Math.round((newWallet.balance-amount)*100)/100;
      newWallet.updated=today();
      walletMsg=' - '+newWallet.label+' updated';
    }
  }
  l.name=name;l.amount=amount;l.type=type;l.due=due;l.note=note;
  if(newWalletId)l.sourceWallet=newWalletId;else delete l.sourceWallet;
  // Interest rate change
  const newRate=Math.max(0,Math.min(1000,parseFloat(document.getElementById('edit-loan-rate').value)||0));
  const newFreq=newRate>0?(document.getElementById('edit-loan-freq').value||'none'):'none';
  if(newRate!==l.interestRate||newFreq!==l.interestFreq){
    if(!l.rateHistory)l.rateHistory=[];
    l.rateHistory.push({rate:newRate,freq:newFreq,from:today(),prev:l.interestRate});
    l.interestRate=newRate;l.interestFreq=newFreq;
    l.lastAccrual=today(); // reset so we don't back-charge at new rate
  }
  closeEditLoan();
  save();renderAfterLoan();toast('Loan updated'+walletMsg+' ✓');
}
async function confirmRemoveWallet(walletId){
  const w=(state.wallets||[]).find(x=>x.id===walletId);
  if(!w)return;
  if((state.wallets||[]).length<=1){toast('Cannot remove last wallet','error');return;}
  const ok=await mtConfirm(`Remove "${w.label}"? Balance of ${fmt(w.balance)} will be lost. Expenses logged to this wallet stay.${(state.goals||[]).some(g=>g.wal===walletId)?' Jars kept in it will no longer be tied to a wallet.':''}`,'⚠️','Yes, remove it');
  if(ok)removeWallet(walletId);
}
function removeWallet(walletId){
  if((state.wallets||[]).length<=1){toast('Cannot remove last wallet','error');return;}
  const w=state.wallets.find(x=>x.id===walletId);
  if(!w)return;
  state.wallets=state.wallets.filter(x=>x.id!==walletId);
  // keep history readable and consistent: expenses keep the wallet's NAME (the app already shows a text source as-is), jars stop pointing at a wallet that is gone
  (state.expenses||[]).forEach(e=>{if(e.source===walletId)e.source=w.label;});
  (state.goals||[]).forEach(g=>{if(g.wal===walletId)g.wal='';});
  save();renderAfterWallet();toast(w.label+' wallet removed');
}
function settle(id){
  const l=state.loans.find(x=>x.id===id);
  if(!l)return;
  if(l.settled){undoSettle(id);}
  else{openSettleLoan(id);}
}
function openSettleLoan(id){
  const l=state.loans.find(x=>x.id===id);
  if(!l)return;
  if(!(state.wallets||[]).length){toast('Add a wallet first','error');return;}
  document.getElementById('settle-loan-id').value=l.id;
  document.getElementById('settle-loan-label').textContent=(l.type==='payable'?'Paying off ':'Receiving payment from ')+l.name+' - '+fmt(l.amount);
  document.getElementById('settle-loan-wallet').innerHTML=walletOptionsHTML(state.wallets[0].id);
  document.getElementById('settle-loan-date').value=today();
  document.getElementById('settle-loan-note').value='';
  document.getElementById('settle-loan-modal').style.display='flex';
}
function closeSettleLoan(){
  document.getElementById('settle-loan-modal').style.display='none';
}
async function confirmSettleLoan(){
  const id=parseInt(document.getElementById('settle-loan-id').value);
  const l=state.loans.find(x=>x.id===id);
  if(!l){closeSettleLoan();return;}
  if(l.settled){closeSettleLoan();return;} // already settled elsewhere (e.g. two tabs) - avoid double-applying
  const walletId=document.getElementById('settle-loan-wallet').value;
  const date=document.getElementById('settle-loan-date').value||today();
  const note=document.getElementById('settle-loan-note').value.trim();
  const wallet=(state.wallets||[]).find(w=>w.id===walletId);
  if(!wallet){toast('Pick a wallet','error');return;}
  if(!l.amount||l.amount<=0){toast('This loan has no outstanding amount','error');closeSettleLoan();return;}

  if(l.type==='payable'){
    if(walShort(wallet,l.amount)){
      const goNeg=await mtConfirm(walShortMsg(wallet),'⚠️','Continue','var(--amber)');
      if(!goNeg)return;
    }
    deductWalletBalance(walletId,l.amount);
    const entry=pushExpense({desc:'Loan settled → '+l.name,amount:l.amount,cat:'loan-payment',source:walletId,date,note});
    l.settledTxn={kind:'expense',id:entry.id};
  } else {
    wallet.balance=Math.round((wallet.balance+l.amount)*100)/100;
    wallet.updated=today();
    const entryId=uid();
    const [dy,dm,dd]=date.split('-').map(Number);
    const dObj=new Date(dy,(dm||1)-1,dd||1);
    state.income.push({id:entryId,month:dObj.toLocaleString('en-US',{month:'long'}),year:dy,type:'Loan Repayment',amount:l.amount,note:('From '+l.name+(note?' · '+note:'')),wallet:walletId,dateAdded:date});
    l.settledTxn={kind:'income',id:entryId};
  }
  l.settledWallet=walletId;
  l.settledDate=date;
  l.settled=true;
  closeSettleLoan();
  save();renderAfterLoan();
  toast('Loan settled - '+wallet.label+' updated ✓');
  window.dispatchEvent(new CustomEvent('fin:loan-settled',{detail:{loan:l,wallet}}));
}
async function undoSettle(id){
  const l=state.loans.find(x=>x.id===id);
  if(!l)return;
  if(l.settledTxn){
    const ok=await mtConfirm('This will reverse the linked '+(l.settledTxn.kind==='expense'?'expense':'income')+' entry and restore the wallet balance. Continue?','↩️','Undo Settle','var(--amber)');
    if(!ok)return;
    if(l.settledTxn.kind==='expense'){
      const txn=state.expenses.find(e=>e.id===l.settledTxn.id);
      const txnAmt=txn?txn.amount:l.amount; // use the entry's live amount/wallet in case it was edited since settling
      const wallet=(state.wallets||[]).find(w=>w.id===(txn?txn.source:l.settledWallet));
      state.expenses=state.expenses.filter(e=>e.id!==l.settledTxn.id);
      if(wallet){wallet.balance=Math.round((wallet.balance+txnAmt)*100)/100;wallet.updated=today();}
    } else {
      const txn=state.income.find(e=>e.id===l.settledTxn.id);
      const txnAmt=txn?txn.amount:l.amount;
      const wallet=(state.wallets||[]).find(w=>w.id===(txn?txn.wallet:l.settledWallet));
      state.income=state.income.filter(e=>e.id!==l.settledTxn.id);
      if(wallet){wallet.balance=Math.round((wallet.balance-txnAmt)*100)/100;wallet.updated=today();}
    }
    delete l.settledTxn;delete l.settledWallet;delete l.settledDate;
    l.settled=false;
    save();renderAfterLoan();
    toast('Marked as outstanding - balance reverted');
    return;
  }
  l.settled=false;
  save();renderAfterLoan();
  toast('Marked as outstanding');
}

function renderLoanPayHistory(loanId){
  const l=(state.loans||[]).find(x=>x.id===loanId);
  const wname=id=>{const w=(state.wallets||[]).find(x=>x.id===id);return w?' · '+esc(w.label):'';};
  const rows=[]
    .concat((state.expenses||[]).filter(e=>e.loanId===loanId&&e.loanApplied>0).map(e=>({date:e.date||'',label:esc(e.desc)+wname(e.source),amt:e.loanApplied,k:'out'})))
    .concat((state.income||[]).filter(e=>e.loanId===loanId&&e.loanApplied>0).map(e=>({date:e.dateAdded||'',label:'Payment received'+wname(e.wallet),amt:e.loanApplied,k:'in'})))
    .concat(((l&&l.interestLog)||[]).map(x=>({date:x.date||'',label:'Interest · '+esc(x.note||''),amt:x.amount,k:'int'})))
    .sort((a,b)=>b.date>a.date?1:b.date<a.date?-1:0);
  if(!rows.length)return '';
  const html=rows.slice(0,5).map(r=>`<div class="lph-row"><span class="lph-date">${fmtDate(r.date)}</span><span class="lph-name">${r.label}</span><span class="lph-amt ${r.k}">${r.k==='int'?'+':'-'}${fmt(r.amt)}</span></div>`).join('');
  const tot=(l&&l.interestTotal>0)?`<div class="lph-more">Interest added so far: ${fmt(l.interestTotal)}</div>`:'';
  return `<div class="lph"><div class="lph-head">Recent activity</div>${html}${rows.length>5?'<div class="lph-more">+ '+(rows.length-5)+' older</div>':''}${tot}</div>`;
}

async function openLoanPayModal(id){
  const l=state.loans.find(x=>x.id===id);if(!l)return;
  const isRec=l.type==='receivable';           // money someone owes ME: a payment is money coming IN
  const wallets=(state.wallets||[]).filter(w=>!w.archived);
  const walOpts=wallets.length
    ?wallets.map(w=>`<option value="${w.id}">${esc(w.label)} (${fmt(w.balance)})</option>`).join('')
    :'<option value="">No wallets set up</option>';
  const html=`<div class="lpm-wrap">
    <div class="lpm-title">${isRec?'Payment from '+esc(l.name):'Pay '+esc(l.name)}</div>
    <div class="lpm-bal">Remaining balance: <b>${fmt(l.amount)}</b></div>
    <label class="lpm-label" for="lpm-amount">Amount</label>
    <input id="lpm-amount" type="number" min="0.01" step="0.01" placeholder="0.00" class="lpm-input" inputmode="decimal">
    <label class="lpm-label" for="lpm-wallet">${isRec?'Deposit to wallet':'Pay from wallet'}</label>
    <select id="lpm-wallet" class="lpm-select">${walOpts}</select>
    <label class="lpm-label" for="lpm-note">Note <span style="font-weight:400;text-transform:none;letter-spacing:0">(optional)</span></label>
    <input id="lpm-note" type="text" placeholder="e.g. monthly installment" class="lpm-input">
  </div>`;
  const ok=await mtConfirm(html,'💳','Record Payment','var(--accent)',{wide:true,rawHtml:true,confirmLabel:'Record Payment',cancelLabel:'Cancel'});
  if(!ok)return;
  let amount=cents(parseFloat(document.getElementById('lpm-amount')?.value)||0);
  const walletId=document.getElementById('lpm-wallet')?.value||'';
  const note=document.getElementById('lpm-note')?.value.trim()||'';
  if(!amount||amount<=0){toast('Enter a valid amount','error');return;}
  if(amount>l.amount){amount=l.amount;toast('Capped at the remaining balance');}   // an overpayment would not match the loan
  const wallet=wallets.find(w=>w.id===walletId);
  if(!isRec&&wallet&&walShort(wallet,amount)){
    const goNeg=await mtConfirm(walShortMsg(wallet),'⚠️','Continue anyway','var(--amber)');
    if(!goNeg)return;
  }
  const before=l.amount;
  l.amount=Math.max(0,Math.round((l.amount-amount)*100)/100);
  const applied=Math.round((before-l.amount)*100)/100;
  if(l.amount===0){l.settled=true;}
  if(isRec){
    if(wallet){wallet.balance=Math.round((wallet.balance+amount)*100)/100;wallet.updated=today();}
    const d=new Date();
    state.income.push({id:uid(),month:d.toLocaleString('en-US',{month:'long'}),year:d.getFullYear(),type:'Loan Repayment',amount,
      note:'From '+l.name+(note?' · '+note:''),wallet:walletId,dateAdded:today(),loanId:l.id,loanApplied:applied});
  }else{
    if(wallet){wallet.balance=Math.round((wallet.balance-amount)*100)/100;wallet.updated=today();}
    pushExpense({desc:'Loan payment'+(l.name?' – '+l.name:''),amount,cat:'loan-payment',source:walletId,date:today(),note,recurring:false,loanId:l.id,loanApplied:applied});
  }
  save();renderAfterLoan();
  toast(l.settled?'Loan fully settled ✓':(isRec?'Received '+fmt(amount):'Payment of '+fmt(amount)+' recorded')+(wallet?' – '+wallet.label+' updated':'')+' ✓');
  if(l.settled)window.dispatchEvent(new CustomEvent('fin:loan-settled',{detail:{loan:l,wallet:wallet}}));
  window.dispatchEvent(new CustomEvent('fin:loan-adjusted',{detail:{loan:l}}));
}

async function openLoanAdjModal(id){
  const l=state.loans.find(x=>x.id===id);if(!l)return;
  const html=`<div class="lpm-wrap">
    <div class="lpm-title">Adjust ${esc(l.name)}</div>
    <div class="lpm-bal">Current balance: <b>${fmt(l.amount)}</b></div>
    <div style="font-size:13px;color:var(--muted);margin-bottom:10px">This adjusts the balance only — no expense is logged and no wallet is changed. Use this to fix a typo or record an off-app payment.</div>
    <label class="lpm-label">Amount</label>
    <input id="ladj-amount" type="number" min="0.01" step="0.01" placeholder="₱ 0.00" class="lpm-input" inputmode="decimal">
    <div style="display:flex;gap:8px;margin-top:8px">
      <label style="flex:1;display:flex;align-items:center;gap:6px;font-size:13px;padding:9px 12px;border:1px solid var(--border2);border-radius:9px;cursor:pointer">
        <input type="radio" name="ladj-mode" value="deduct" checked> Deduct (payment)
      </label>
      <label style="flex:1;display:flex;align-items:center;gap:6px;font-size:13px;padding:9px 12px;border:1px solid var(--border2);border-radius:9px;cursor:pointer">
        <input type="radio" name="ladj-mode" value="add"> Add (more owed)
      </label>
    </div>
  </div>`;
  const ok=await mtConfirm(html,'⚙️','Adjust Balance','var(--muted)',{wide:true,rawHtml:true,confirmLabel:'Adjust',cancelLabel:'Cancel'});
  if(!ok)return;
  const amount=cents(parseFloat(document.getElementById('ladj-amount')?.value)||0);
  const mode=document.querySelector('input[name="ladj-mode"]:checked')?.value||'deduct';
  if(!amount||amount<=0){toast('Enter a valid amount','error');return;}
  adjustLoan(id,mode,amount);
}

// ── Interest Engine ──────────────────────────────────────────────────────────
// Called on every app load, after state is loaded and synced.
// Computes elapsed periods since last accrual, applies compound interest,
// logs transactions, and saves. Never double-charges: uses lastAccrual date.

const FREQ_PERIODS = {daily:365,weekly:52,monthly:12,quarterly:4,'semi-annual':2,annual:1};

function daysBetween(a,b){
  // a,b are 'YYYY-MM-DD' strings
  return Math.round((ldate(b)-ldate(a))/(1000*60*60*24));
}

function periodsElapsed(lastAccrual,freq){
  if(!lastAccrual||freq==='none')return 0;
  const days=daysBetween(lastAccrual,today());
  if(days<=0)return 0;
  const daysPerPeriod={daily:1,weekly:7,monthly:30.4375,quarterly:91.3125,'semi-annual':182.625,annual:365.25};
  return Math.floor(days/(daysPerPeriod[freq]||365.25));
}

function applyLoanInterest(){
  if(!state.loans)return;
  let changed=false;
  state.loans.forEach(function(l){
    if(l.settled||!l.interestRate||l.interestRate<=0||!l.interestFreq||l.interestFreq==='none')return;
    const periods=periodsElapsed(l.lastAccrual||l.interestStart,l.interestFreq);
    if(periods<=0)return;
    const ratePerPeriod=l.interestRate/100/FREQ_PERIODS[l.interestFreq];
    // Compound interest: balance grows by (1+r)^n
    const before=l.amount;
    const after=Math.round(before*Math.pow(1+ratePerPeriod,periods)*100)/100;
    const charged=Math.round((after-before)*100)/100;
    if(charged<=0)return;
    l.amount=after;
    // Advance lastAccrual by exactly the periods we charged
    const daysPerPeriod={daily:1,weekly:7,monthly:30.4375,quarterly:91.3125,'semi-annual':182.625,annual:365.25};
    const daysAdvanced=Math.round(periods*(daysPerPeriod[l.interestFreq]||30.4375));
    const newAccrual=new Date(ldate(l.lastAccrual||l.interestStart));
    newAccrual.setDate(newAccrual.getDate()+daysAdvanced);
    l.lastAccrual=today(newAccrual);
    // Interest only grows the balance. It is NOT spending (nothing left a wallet yet), and the payoff is logged
    // as a payment later, so logging it as an expense would count the same money twice. Keep a history on the loan.
    if(!l.interestLog)l.interestLog=[];
    l.interestLog.push({date:today(),amount:charged,note:l.interestFreq+' @ '+l.interestRate+'%'});
    if(l.interestLog.length>60)l.interestLog=l.interestLog.slice(-60);
    l.interestTotal=Math.round(((l.interestTotal||0)+charged)*100)/100;
    changed=true;
    try{toast(fmt(charged)+' interest added to '+l.name,'info',4000);}catch(e){}
  });
  if(changed){save();scheduleRender();}
}

function applyWalletInterest(){
  if(!state.wallets)return;
  let changed=false;
  state.wallets.forEach(function(w){
    if(w.type==='credit'||!w.interestRate||w.interestRate<=0||!w.interestFreq||w.interestFreq==='none')return;
    const periods=periodsElapsed(w.lastAccrual||w.interestStart,w.interestFreq);
    if(periods<=0)return;
    const ratePerPeriod=w.interestRate/100/FREQ_PERIODS[w.interestFreq];
    const before=w.balance;
    const after=Math.round(before*Math.pow(1+ratePerPeriod,periods)*100)/100;
    const earned=Math.round((after-before)*100)/100;
    if(earned<=0)return;
    w.balance=after;
    w.updated=today();
    // Advance lastAccrual
    const daysPerPeriod={daily:1,weekly:7,monthly:30.4375,quarterly:91.3125,'semi-annual':182.625,annual:365.25};
    const daysAdvanced=Math.round(periods*(daysPerPeriod[w.interestFreq]||365.25));
    const newAccrual=new Date(ldate(w.lastAccrual||w.interestStart));
    newAccrual.setDate(newAccrual.getDate()+daysAdvanced);
    w.lastAccrual=today(newAccrual);
    // Log as income
    const yr=new Date().getFullYear();
    const mo=new Date().toLocaleString('en-US',{month:'long'});
    state.income.push({
      id:uid(),
      month:mo,
      year:yr,
      type:'Interest income',
      amount:earned,
      note:w.interestFreq+' interest @ '+w.interestRate+'% — '+w.label,
      wallet:w.id,
      dateAdded:today(),
      isInterest:true
    });
    changed=true;
    try{toast(fmt(earned)+' interest credited to '+w.label,'info',4000);}catch(e){}
  });
  if(changed){save();scheduleRender();}
}

function runInterestEngine(){
  try{applyLoanInterest();}catch(e){console.error('Loan interest error',e);}
  try{applyWalletInterest();}catch(e){console.error('Wallet interest error',e);}
}

function adjustLoan(id,mode,amountOverride){
  const inp=document.getElementById('adj-'+id);
  const val=cents(amountOverride!==undefined?(parseFloat(amountOverride)||0):(parseFloat(inp&&inp.value)||0));
  if(isNaN(val)||val<=0){toast('Enter a valid amount','error');return;}
  const l=state.loans.find(x=>x.id===id);
  if(!l)return;
  if(mode==='add'){
    l.amount=Math.round((l.amount+val)*100)/100;
    toast(`Added ${fmt(val)} to ${l.name}'s loan ✓`);
  } else {
    l.amount=Math.max(0,Math.round((l.amount-val)*100)/100);
    if(l.amount===0){l.settled=true;toast(`Loan to ${l.name} fully settled ✓`);window.dispatchEvent(new CustomEvent('fin:loan-settled',{detail:{loan:l}}));}
    else toast(`Deducted ${fmt(val)} from ${l.name}'s loan ✓`);
  }
  if(inp)inp.value='';
  save();renderAfterLoan();
  window.dispatchEvent(new CustomEvent('fin:loan-adjusted',{detail:{loan:l}}));
}
async function del(type,id){
  const targetLoan=type==='loans'?state.loans.find(x=>x.id===id):null;
  const willUnwind=type==='loans'&&targetLoan&&(targetLoan.settledTxn||targetLoan.sourceWallet);
  const ok=await mtConfirm(willUnwind?'This loan is linked to a wallet. Removing it will also reverse that balance change. Continue?':'Remove this entry?','🗑️','Remove','var(--red)');
  if(!ok)return;
  // If removing income, reverse the wallet balance
  if(type==='income'){
    const entry=state.income.find(x=>x.id===id);
    if(entry&&entry.wallet){
      const w=(state.wallets||[]).find(w=>w.id===entry.wallet);
      if(w){w.balance=Math.round((w.balance-entry.amount)*100)/100;w.updated=today();}
    }
  }
  // If removing expense, restore the wallet balance
  if(type==='expenses'){
    const entry=state.expenses.find(x=>x.id===id);
    if(entry&&entry.source){
      const w=(state.wallets||[]).find(w=>w.id===entry.source);
      if(w){w.balance=Math.round((w.balance+entry.amount)*100)/100;w.updated=today();}
    }
    // A loan payment also reduced the loan: put that amount back, otherwise the debt silently stays paid off.
    if(entry&&entry.loanId&&entry.loanApplied>0){
      const ln=state.loans.find(l=>l.id===entry.loanId);
      if(ln){
        ln.amount=Math.round((ln.amount+entry.loanApplied)*100)/100;
        if(ln.settled&&!ln.settledTxn&&ln.amount>0)ln.settled=false;
      }
    }
  }
  // If this entry is the linked transaction for a settled loan, unlink it so a later
  // "Undo" on that loan doesn't try to reverse a balance change that's already been undone here.
  if(type==='income'||type==='expenses'){
    const kind=type==='income'?'income':'expense';
    const linkedLoan=state.loans.find(l=>l.settledTxn&&l.settledTxn.kind===kind&&l.settledTxn.id===id);
    if(linkedLoan){delete linkedLoan.settledTxn;delete linkedLoan.settledWallet;delete linkedLoan.settledDate;}
  }
  // If removing a loan, unwind BOTH its original lend/borrow wallet effect AND any settle-flow repayment
  if(type==='loans'&&targetLoan){
    // Reverse the original wallet deduction/addition made when the loan was created (or last edited)
    if(targetLoan.sourceWallet){
      const w=(state.wallets||[]).find(w=>w.id===targetLoan.sourceWallet);
      if(w){w.balance=Math.round((w.balance+(targetLoan.type==='receivable'?targetLoan.amount:-targetLoan.amount))*100)/100;w.updated=today();}
    }
    // Reverse the settle-flow repayment, if this loan was settled that way
    if(targetLoan.settledTxn){
      if(targetLoan.settledTxn.kind==='expense'){
        const txn=state.expenses.find(e=>e.id===targetLoan.settledTxn.id);
        const txnAmt=txn?txn.amount:targetLoan.amount;
        const w=(state.wallets||[]).find(w=>w.id===(txn?txn.source:targetLoan.settledWallet));
        state.expenses=state.expenses.filter(e=>e.id!==targetLoan.settledTxn.id);
        if(w){w.balance=Math.round((w.balance+txnAmt)*100)/100;w.updated=today();}
      } else {
        const txn=state.income.find(e=>e.id===targetLoan.settledTxn.id);
        const txnAmt=txn?txn.amount:targetLoan.amount;
        const w=(state.wallets||[]).find(w=>w.id===(txn?txn.wallet:targetLoan.settledWallet));
        state.income=state.income.filter(e=>e.id!==targetLoan.settledTxn.id);
        if(w){w.balance=Math.round((w.balance-txnAmt)*100)/100;w.updated=today();}
      }
    }
  }
  state[type]=state[type].filter(x=>x.id!==id);
  save();renderAfterLoan();toast('Removed');
}

/* EXPORT */
function dlFile(content,filename,mime){
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([content],{type:mime}));
  a.download=filename;a.style.display='none';
  document.body.appendChild(a);a.click();
  // revoking immediately can cancel the download on Safari/Firefox - give the browser time to start it
  setTimeout(function(){a.remove();URL.revokeObjectURL(a.href);},1500);
}
function exportCSV(type){
  let rows,filename;
  if(type==='income'){rows=[['Month','Year','Type','Amount','Note'],...state.income.map(e=>[e.month,e.year||new Date().getFullYear(),e.type,e.amount,e.note||''])];filename='income.csv';}
  else if(type==='expenses'){rows=[['Date','Description','Category','Amount','Source'],...state.expenses.map(e=>{const _w=(state.wallets||[]).find(w=>w.id===e.source);return [fmtDate(e.date),e.desc,CAT_LABELS[e.cat||'other-exp']||'Other',e.amount,_w?_w.label:e.source];})];filename='expenses.csv';}
  else{rows=[['Name','Amount','Type','Note','Due Date','Settled'],...state.loans.map(l=>[l.name,l.amount,l.type,l.note||'',l.due||'',l.settled?'Yes':'No'])];filename='loans.csv';}
  const csv=rows.map(r=>r.map(c=>{let v=String(c);if(typeof c==='string'&&/^[=+\-@\t\r]/.test(v))v="'"+v;return `"${v.replace(/"/g,'""')}"`;}).join(',')).join('\n');
  dlFile(csv,filename,'text/csv');toast('CSV downloaded ✓');
}
function backupData(){
  const backup=JSON.stringify(state,null,2);
  const d=today();
  dlFile(backup,`finuity-backup-${d}.json`,'application/json');toast('Backup saved ✓');
}
function migrateBackup(parsed){
  // Convert old balances/balanceDates format to wallets array
  if(parsed.balances && !parsed.wallets){
    const b=parsed.balances; const d=parsed.balanceDates||{};
    parsed.wallets=[
      {id:'maya',label:'Maya',balance:b.maya||0,updated:d.maya||today()},
      {id:'gcash',label:'GCash',balance:b.gcash||0,updated:d.gcash||today()},
      {id:'coh',label:'Cash on Hand',balance:b.coh||0,updated:d.coh||today()},
    ];
    delete parsed.balances; delete parsed.balanceDates;
  }
  // Add missing year to income entries
  if(Array.isArray(parsed.income)) parsed.income=parsed.income.map(i=>({year:(parseInt(String(i&&i.dateAdded||'').slice(0,4),10)||new Date().getFullYear()),...i}));
  // Fix expenses with old 'Cash' source to 'coh'
  if(Array.isArray(parsed.expenses)) parsed.expenses=parsed.expenses.map(e=>({...e,source:e.source==='Cash'?'coh':e.source}));
  return parsed;
}
async function restoreData(){
  const file=document.getElementById('restore-file').files[0];
  if(!file){toast('Pick a backup file first','error');return;}
  if(!(await confirmRestoreOverwrite()))return;
  const reader=new FileReader();
  reader.onload=async e=>{
    try{
      let parsed=JSON.parse(e.target.result);
      if(!parsed||typeof parsed!=='object'||Array.isArray(parsed)||(!parsed.income&&!parsed.wallets&&!parsed.balances)){toast('Invalid backup file','error');return;}
      parsed=migrateBackup(parsed);
      // Replace the WHOLE state (not merge): the old Object.assign kept stale loans/goals/expenses that the
      // backup didn't contain, and a backup with a low/missing nextId made new entries reuse existing ids.
      const keep={username:state.username,termsAccepted:state.termsAccepted,onboarding:state.onboarding};
      if(!parsed.username&&keep.username)parsed.username=keep.username;
      if(!parsed.termsAccepted&&keep.termsAccepted)parsed.termsAccepted=keep.termsAccepted;
      if(!parsed.onboarding&&keep.onboarding)parsed.onboarding=keep.onboarding;
      replaceState(parsed);
      await migratePlaintextSecrets();
      saveImmediate();scheduleRender();toast('Data restored ✓');
    }catch(err){toast('Could not read file','error');console.error(err);}
  };
  reader.readAsText(file);
}
// Restoring a file overwrites whatever is currently loaded - including cloud-synced
// data, since save() pushes to Firestore right after. Warn first if there's a cloud
// account attached (guest or signed-in) so a stale local file can't silently clobber it.
function confirmRestoreOverwrite(){
  if(!cloudUser)return Promise.resolve(true);
  return mtConfirm('This will replace your current data - including anything already synced to the cloud - with the contents of this backup file. This can\'t be undone. Continue?','⚠️','Restore & Overwrite','var(--red)');
}

/* FORMAL REPORT */
function buildReportHTML(){
  const sel=document.getElementById('report-month').value;
  const isAll=sel==='all';
  const isYear=sel.startsWith('year-');
  const filterYear=isYear?parseInt(sel.replace('year-','')):null;
  // For month filter, detect if it's a plain month name (filter current year only)
  const isMonthOnly=!isAll&&!isYear;
  const curYear=new Date().getFullYear();

  const totalBal=(state.wallets||[]).reduce((a,w)=>a+w.balance,0);
  const payTotal=state.loans.filter(l=>l.type==='payable'&&!l.settled).reduce((a,b)=>a+b.amount,0);
  const recTotal=state.loans.filter(l=>l.type==='receivable'&&!l.settled).reduce((a,b)=>a+b.amount,0);
  const genDate=new Date().toLocaleDateString('en-PH',{year:'numeric',month:'long',day:'numeric'});
  const genTime=new Date().toLocaleTimeString('en-PH',{hour:'2-digit',minute:'2-digit'});

  let filteredIncome=state.income,filteredExp=state.expenses;
  if(isYear){
    filteredIncome=state.income.filter(i=>(i.year||curYear)===filterYear);
    filteredExp=state.expenses.filter(e=>{const d=ldate(e.date);return !isNaN(d)&&d.getFullYear()===filterYear;});
  }else if(isMonthOnly){
    // Month name only → filter to current year
    filteredIncome=state.income.filter(i=>i.month===sel&&(i.year||curYear)===curYear);
    filteredExp=state.expenses.filter(e=>{const d=ldate(e.date);return !isNaN(d)&&MONTH_ORDER[d.getMonth()]===sel&&d.getFullYear()===curYear;});
  }
  // KPI totals derived from the filtered period (not all-time)
  const totalInc=filteredIncome.reduce((a,b)=>a+b.amount,0);
  const totalExp=filteredExp.reduce((a,b)=>a+b.amount,0);
  const netSav=totalInc-totalExp;

  const monthYearKeys=[];const seen=new Set();
  [...filteredIncome].forEach(i=>{const k=`${i.year||curYear}-${i.month}`;if(!seen.has(k)){seen.add(k);monthYearKeys.push({year:i.year||curYear,month:i.month});}});
  filteredExp.forEach(e=>{const d=ldate(e.date);if(isNaN(d))return;const month=MONTH_ORDER[d.getMonth()];const year=d.getFullYear();const k=`${year}-${month}`;if(!seen.has(k)){seen.add(k);monthYearKeys.push({year,month});}});
  monthYearKeys.sort((a,b)=>a.year!==b.year?a.year-b.year:MONTH_ORDER.indexOf(a.month)-MONTH_ORDER.indexOf(b.month));

  const fp=n=>fmt(n);

  const monthBlocks=monthYearKeys.map(({year,month:m})=>{
    const mInc=filteredIncome.filter(i=>i.month===m&&(i.year||new Date().getFullYear())===year);
    const mExp=filteredExp.filter(e=>{const d=ldate(e.date);return !isNaN(d)&&MONTH_ORDER[d.getMonth()]===m&&d.getFullYear()===year;});
    const mTI=mInc.reduce((a,b)=>a+b.amount,0);
    const mTE=mExp.reduce((a,b)=>a+b.amount,0);
    const mNet=mTI-mTE;
    const incRows=mInc.map(e=>`<tr><td>${esc(e.type)}</td><td>${esc(e.note)||'-'}</td><td class="num pos">${fp(e.amount)}</td></tr>`).join('');
    const expRows=mExp.map(e=>`<tr><td>${esc(e.desc)}</td><td>${CAT_LABELS[e.cat||'other-exp']||'Other'}</td><td>${esc(((state.wallets||[]).find(w=>w.id===e.source)||{label:e.source}).label)} · ${fmtDate(e.date)}</td><td class="num neg">${fp(e.amount)}</td></tr>`).join('');
    return `<div class="month-block">
      <div class="month-title">${m} ${year}</div>
      <div class="sum-row">
        <div class="sbox"><div class="sbox-l">Total Income</div><div class="sbox-v pos">${fp(mTI)}</div></div>
        <div class="sbox"><div class="sbox-l">Total Expenses</div><div class="sbox-v neg">${fp(mTE)}</div></div>
        <div class="sbox hl"><div class="sbox-l">Net Income</div><div class="sbox-v ${mNet>=0?'pos':'neg'}">${fp(mNet)}</div></div>
      </div>
      ${mInc.length?`<div class="section-lbl">Income</div><table><thead><tr><th>Type</th><th>Note</th><th class="num">Amount</th></tr></thead><tbody>${incRows}</tbody></table>`:''}
      ${mExp.length?`<div class="section-lbl">Expenses</div><table><thead><tr><th>Description</th><th>Category</th><th>Source / Date</th><th class="num">Amount</th></tr></thead><tbody>${expRows}</tbody></table>`:''}
    </div>`;
  }).join('');

  const loanRows=state.loans.map(l=>`<tr><td>${esc(l.name)}</td><td>${l.type==='payable'?'Payable (I Owe)':'Receivable (Owes Me)'}</td><td>${esc(l.note)||'-'}</td><td class="num ${l.type==='payable'?'neg':'pos'}">${fp(l.amount)}</td><td><span class="status-badge ${l.settled?'settled':'pending'}">${l.settled?'Settled':'Pending'}</span></td></tr>`).join('');
  const reportLabel=isAll?'All Time':isYear?`Year ${filterYear}`:sel;

  const reportHTML=`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Financial Report - ${reportLabel}</title>
<style>
  *{box-sizing:border-box;margin:0;padding:0}
  body{font-family:'Helvetica Neue',Arial,sans-serif;font-size:13px;color:#1a1a1a;background:#fff;padding:48px 56px;max-width:860px;margin:0 auto;line-height:1.5}
  /* HEADER */
  .report-header{display:flex;justify-content:space-between;align-items:flex-start;padding-bottom:20px;border-bottom:2.5px solid #1a1a1a;margin-bottom:28px}
  .report-brand{font-size:22px;font-weight:800;letter-spacing:-0.5px;color:#1a1a1a}
  .report-brand span{color:#5a8a1a}
  .report-meta{text-align:right;font-size:11px;color:#888;line-height:1.8}
  .report-meta strong{color:#1a1a1a;font-size:13px;display:block;margin-bottom:2px}
  /* SUMMARY SECTION */
  .summary-title{font-size:10px;text-transform:uppercase;letter-spacing:.1em;color:#999;font-weight:700;margin-bottom:10px}
  .kpi-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:10px;margin-bottom:20px}
  .kpi{border:1px solid #e8e8e8;border-radius:6px;padding:12px 14px;border-top:3px solid #e8e8e8}
  .kpi.green{border-top-color:#16a34a}.kpi.red{border-top-color:#dc2626}.kpi.amber{border-top-color:#d97706}.kpi.blue{border-top-color:#2563eb}
  .kpi-l{font-size:9.5px;text-transform:uppercase;letter-spacing:.07em;color:#999;font-weight:600;margin-bottom:5px}
  .kpi-v{font-size:16px;font-weight:800;color:#1a1a1a}
  .kpi-v.pos{color:#16a34a}.kpi-v.neg{color:#dc2626}.kpi-v.amb{color:#d97706}.kpi-v.blu{color:#2563eb}
  /* WALLET ROW */
  .wallet-row{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:28px}
  .wcard{background:#f9fafb;border:1px solid #ececec;border-radius:6px;padding:12px 14px}
  .wcard-l{font-size:9.5px;text-transform:uppercase;letter-spacing:.07em;color:#999;font-weight:600;margin-bottom:5px}
  .wcard-v{font-size:18px;font-weight:800;color:#16a34a}
  /* DIVIDER */
  .sec-divider{height:1px;background:#f0f0f0;margin:24px 0}
  /* MONTH BLOCK */
  .month-block{margin-bottom:32px}
  .month-title{font-size:15px;font-weight:800;color:#1a1a1a;margin-bottom:12px;padding-bottom:8px;border-bottom:1.5px solid #1a1a1a;display:flex;align-items:center;gap:8px}
  .sum-row{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-bottom:14px}
  .sbox{border:1px solid #ebebeb;border-radius:5px;padding:10px 12px}
  .sbox.hl{border-color:#1a1a1a;background:#fafafa}
  .sbox-l{font-size:9.5px;text-transform:uppercase;letter-spacing:.07em;color:#999;font-weight:600;margin-bottom:4px}
  .sbox-v{font-size:15px;font-weight:800}
  .section-lbl{font-size:9.5px;text-transform:uppercase;letter-spacing:.08em;color:#aaa;font-weight:700;margin:16px 0 6px;padding-bottom:5px;border-bottom:1px solid #ececec}
  table{width:100%;border-collapse:collapse;margin-bottom:6px}
  th{text-align:left;font-size:10px;text-transform:uppercase;letter-spacing:.06em;color:#aaa;padding:7px 10px;border-bottom:1px solid #e8e8e8;font-weight:700}
  td{padding:8px 10px;border-bottom:1px solid #f5f5f5;font-size:12px;vertical-align:middle}
  tr:last-child td{border-bottom:none}
  tr:hover td{background:#fafafa}
  .num{text-align:right;font-weight:700;font-size:12.5px}
  .pos{color:#16a34a}.neg{color:#dc2626}
  /* LOANS */
  .status-badge{display:inline-block;padding:2px 8px;border-radius:20px;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.05em}
  .status-badge.settled{background:#f0fdf4;color:#15803d;border:1px solid #bbf7d0}
  .status-badge.pending{background:#fef3c7;color:#92400e;border:1px solid #fde68a}
  /* FOOTER */
  .report-footer{margin-top:40px;padding-top:16px;border-top:1px solid #e8e8e8;display:flex;justify-content:space-between;font-size:10.5px;color:#bbb}
  @media print{body{padding:24px}tr{page-break-inside:avoid}.month-block{page-break-inside:avoid}}
</style>
</head>
<body>
  <div class="report-header">
    <div>
      <div class="report-brand">FIN<span>UITY</span></div>
      <div style="font-size:11px;color:#999;margin-top:3px">Personal Financial Report</div>
    </div>
    <div class="report-meta">
      <strong>${reportLabel}</strong>
      Generated on ${genDate} at ${genTime}
    </div>
  </div>

  <div class="summary-title">Financial Summary</div>
  <div class="kpi-grid">
    <div class="kpi green"><div class="kpi-l">Total Balance</div><div class="kpi-v pos">${fp(totalBal)}</div></div>
    <div class="kpi"><div class="kpi-l">Total Earned</div><div class="kpi-v">${fp(totalInc)}</div></div>
    <div class="kpi amber"><div class="kpi-l">Total Expenses</div><div class="kpi-v amb">${fp(totalExp)}</div></div>
    <div class="kpi ${netSav>=0?'green':'red'}"><div class="kpi-l">Net Income</div><div class="kpi-v ${netSav>=0?'pos':'neg'}">${fp(netSav)}</div></div>
    <div class="kpi blue"><div class="kpi-l">Owed to Me</div><div class="kpi-v blu">${fp(recTotal)}</div></div>
  </div>

  <div class="summary-title" style="margin-top:4px">Wallet Balances</div>
  <div class="wallet-row" style="grid-template-columns:repeat(${Math.min((state.wallets||[]).length,4)},1fr)">
    ${(state.wallets||[]).map(w=>`<div class="wcard"><div class="wcard-l">${esc(w.label)}</div><div class="wcard-v">${fp(w.balance)}</div></div>`).join('')}
  </div>

  <div class="sec-divider"></div>
  <div class="summary-title">Monthly Breakdown</div>
  ${monthBlocks||'<p style="color:#aaa;padding:16px 0">No data for this period.</p>'}

  <div class="sec-divider"></div>
  <div class="summary-title">Loans & Obligations</div>
  <table>
    <thead><tr><th>Person</th><th>Type</th><th>Note</th><th class="num">Amount</th><th>Status</th></tr></thead>
    <tbody>${loanRows||'<tr><td colspan="5" style="color:#aaa;text-align:center;padding:16px">No loans recorded.</td></tr>'}</tbody>
  </table>
  ${payTotal>0?`<div style="text-align:right;margin-top:6px;font-size:11px;color:#999">Total outstanding payable: <strong style="color:#dc2626">${fp(payTotal)}</strong></div>`:''}

  <div class="report-footer">
    <span>FINUITY v2.4 - Personal Finance Tracker</span>
    <span>Confidential · For personal use only</span>
  </div>

</body>
</html>`;

  return {reportHTML,reportLabel};
}
function exportMonthlyReport(){
  const {reportHTML,reportLabel}=buildReportHTML();
  const d=today();
  dlFile(reportHTML,`financial-report-${reportLabel.toLowerCase().replace(/\s+/g,'-')}-${d}.html`,'text/html');
  toast('Report downloaded ✓');
}
function printReport(){
  const {reportHTML}=buildReportHTML();
  const win=window.open('','_blank');
  if(!win){toast('Please allow pop-ups to print the report','error');return;}
  win.document.open();
  win.document.write(reportHTML);
  win.document.close();
  setTimeout(()=>{try{win.focus();win.print();}catch(e){}},350);
  toast('Opening print preview…');
}

/* ── GOALS ── */
function renderGoals(){
  const goals=state.goals||[];
  // Budget status
  const now=new Date();
  const curMonthName=MONTH_ORDER[now.getMonth()];
  const curYear=now.getFullYear();
  const curExp=state.expenses.filter(e=>{const d=ldate(e.date);return !isNaN(d)&&d.getMonth()===now.getMonth()&&d.getFullYear()===curYear;}).reduce((a,b)=>a+b.amount,0);
  const bs=document.getElementById('budget-status');
  if(bs){
    if(state.budgetLimit>0){
      const pct=clamp(Math.round((curExp/state.budgetLimit)*100),0,100);
      const cls=pct>=100?'over':pct>=75?'warn':'safe';
      const clr=pct>=100?'var(--red)':pct>=75?'var(--amber)':'var(--accent)';
      bs.innerHTML=`<div class="prog-wrap" style="margin-top:8px"><div class="prog-lbl"><span style="color:${clr};font-weight:600">${fmt(curExp)} spent of ${fmt(state.budgetLimit)}</span><span>${pct}%</span></div><div class="prog-track"><div class="prog-fill ${cls}" style="width:${pct}%"></div></div><div style="font-size:11px;color:var(--muted);margin-top:5px">${curMonthName} ${curYear} · ${state.budgetLimit-curExp>=0?fmt(state.budgetLimit-curExp)+' remaining':'Over by '+fmt(curExp-state.budgetLimit)}</div></div>`;
      const _bi=document.getElementById('budget-input');if(_bi)_bi.placeholder=state.budgetLimit>0?state.budgetLimit:'e.g. 15000';
    } else {
      bs.innerHTML='<div style="font-size:12px;color:var(--muted2);margin-top:6px">No budget set yet.</div>';
    }
  }
  // Goals list
  const gl=document.getElementById('goals-list');
  if(!gl)return;
  if(window.FinJars)FinJars.renderList(gl);
}
function saveBudget(){
  const v=cents(parseFloat(document.getElementById('budget-input').value));
  if(isNaN(v)||v<0){toast('Enter a valid amount','error');return;}
  setBudgetLimit(v);
}
// Pure direct-set path (no DOM input required) so Fin can apply a budget
// value on the person's behalf, e.g. a "carry over last month's budget" nudge.
function setBudgetLimit(v){
  if(isNaN(v)||v<0)return;
  const previous=state.budgetLimit;
  state.budgetLimit=v;save();renderAfterBudget();toast('Budget saved ✓');
  window.dispatchEvent(new CustomEvent('fin:budget-saved',{detail:{amount:v,previous}}));
}
window.setBudgetLimit=setBudgetLimit;
function addGoal(){
  const name=document.getElementById('goal-name').value.trim();
  const target=cents(parseFloat(document.getElementById('goal-target').value)||0);
  const saved=Math.max(0,cents(parseFloat(document.getElementById('goal-saved').value)||0));
  const note=document.getElementById('goal-note').value.trim();
  if(!name){toast('Enter a goal name','error');return;}
  if(!target||target<=0){toast('Enter a target amount','error');return;}
  if(!state.goals)state.goals=[];
  state.goals.push({id:uid(),name,target,saved,note});
  document.getElementById('goal-name').value='';document.getElementById('goal-target').value='';
  document.getElementById('goal-saved').value='';document.getElementById('goal-note').value='';
  save();renderAfterGoal();toast('Goal added ✓');
  window.dispatchEvent(new CustomEvent('fin:goal-added',{detail:{goal:state.goals[state.goals.length-1]}}));
}
function addToGoal(id,amountOverride){
  const g=state.goals.find(x=>x.id===id);
  const inp=document.getElementById('gs-'+id);
  const v=cents(amountOverride!==undefined?(parseFloat(amountOverride)||0):(parseFloat(inp&&inp.value)||0));
  if(!g||isNaN(v)||v<=0){toast('Enter a valid amount','error');return;}
  g.saved=Math.round((g.saved+v)*100)/100;
  const reached=g.saved>=g.target;
  if(reached){toast('🎉 Goal reached! '+g.name);}
  else toast(fmt(v)+' added to '+g.name+' ✓');
  save();renderAfterGoal();
  window.dispatchEvent(new CustomEvent('fin:goal-progress',{detail:{goal:g,reached,amountAdded:v}}));
}
async function delGoal(id){
  const ok=await mtConfirm('Remove this goal?','🗑️','Remove','var(--red)');
  if(!ok)return;
  state.goals=state.goals.filter(x=>x.id!==id);
  save();renderAfterGoal();toast('Goal removed');
}
function openEditGoal(id){
  const g=(state.goals||[]).find(x=>x.id===id);
  if(!g)return;
  document.getElementById('edit-goal-id').value=g.id;
  document.getElementById('edit-goal-name').value=g.name;
  document.getElementById('edit-goal-target').value=g.target;
  document.getElementById('edit-goal-saved').value=g.saved;
  document.getElementById('edit-goal-note').value=g.note||'';
  document.getElementById('edit-goal-modal').style.display='flex';
}
function closeEditGoal(){
  document.getElementById('edit-goal-modal').style.display='none';
}
function saveEditGoal(){
  const id=parseInt(document.getElementById('edit-goal-id').value);
  const g=(state.goals||[]).find(x=>x.id===id);
  if(!g)return;
  const name=document.getElementById('edit-goal-name').value.trim();
  const target=cents(parseFloat(document.getElementById('edit-goal-target').value)||0);
  const saved=Math.max(0,cents(parseFloat(document.getElementById('edit-goal-saved').value)||0));
  if(!name){toast('Enter a goal name','error');return;}
  if(!target||target<=0){toast('Enter a target amount','error');return;}
  g.name=name;g.target=target;g.saved=saved;
  g.note=document.getElementById('edit-goal-note').value.trim();
  closeEditGoal();
  save();renderAfterGoal();toast('Goal updated ✓');
}

/* ══════════════════════════════════════
   AUTH & ACCOUNT SYSTEM
═══════════════════════════════════════ */

/* Clear the first-paint auth gate only after a real auth destination is ready. */
function finAuthBootReveal(){document.documentElement.classList.remove('fin-auth-pending');}

/* ── AUTH SCREEN SWITCHER ── */
function hideAllAuthScreens(){
  ['auth-login','auth-terms','auth-onboard','auth-register','auth-secsetup','auth-forgot','auth-pin','auth-pinsetup','auth-clearconfirm'].forEach(id=>{
    const el=document.getElementById(id);
    if(el)el.style.display='none';
  });
  const _ov=document.getElementById('auth-overlay');if(_ov)_ov.classList.remove('lk-mode');   // only the PIN lock screen is full-bleed brand
}

/* ── ACCOUNT LOGIN (Google / Email+Password / Anonymous) ── */
let authMode='signin'; // 'signin' or 'register'
let pendingRegNameFromLogin='';

function showLoginScreen(){
  document.getElementById('auth-overlay').style.display='flex';
  finAuthBootReveal();
  hideAllAuthScreens();
  document.getElementById('auth-login').style.display='block';
  ['login-email','login-password','signup-email','signup-password','signup-confirm'].forEach(id=>{const e=document.getElementById(id);if(e){e.value='';e.type=id.includes('password')||id==='signup-confirm'?'password':'email';}});
  pendingRegNameFromLogin='';
  authShowView('landing');
  updateInstallBanner();
}

/* ── PWA INSTALL BUTTON ── */
let deferredInstallPrompt=null;
function isStandaloneApp(){return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone===true;}
function isIOSDevice(){return /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform==='MacIntel' && navigator.maxTouchPoints>1);}
function isAndroidDevice(){return /android/i.test(navigator.userAgent);}

function getInstallModal(){
  let modal=document.getElementById('pwa-install-modal');
  if(!modal){
    modal=document.createElement('div');
    modal.id='pwa-install-modal';
    modal.setAttribute('role','dialog');
    modal.setAttribute('aria-modal','true');
    modal.setAttribute('aria-labelledby','pwa-install-title');
    modal.innerHTML=`
      <div class="pwa-install-card">
        <div class="pwa-install-head">
          <div class="pwa-install-icon"><svg class="ic" aria-hidden="true"><use href="#i-phone"/></svg></div>
          <div>
            <div id="pwa-install-title" class="card-title" style="margin:0">Install FINUITY</div>
            <div id="pwa-install-device" style="font-size:11px;color:var(--muted);margin-top:2px"></div>
          </div>
        </div>
        <div id="pwa-install-steps" style="font-size:13px;color:var(--text);line-height:1.65"></div>
        <button class="btn btn-primary" style="width:100%;margin-top:18px" onclick="closeInstallInstructions()">Got it</button>
      </div>`;
    document.body.appendChild(modal);
  }else if(modal.parentElement!==document.body){
    document.body.appendChild(modal);
  }
  return modal;
}

function closeInstallInstructions(){
  const modal=document.getElementById('pwa-install-modal');
  if(modal){
    modal.classList.remove('pwa-install-open');
    modal.style.display='none';
    document.body.style.overflow='';
  }
}

function showInstallInstructions(){
  const modal=getInstallModal();
  const device=modal.querySelector('#pwa-install-device');
  const steps=modal.querySelector('#pwa-install-steps');
  if(!device||!steps)return;

  if(isIOSDevice()){
    device.textContent='iPhone / iPad';
    steps.innerHTML=`
      <div style="font-weight:700;margin-bottom:8px">Add FINUITY to your Home Screen</div>
      <ol style="margin:0;padding-left:20px">
        <li>Open FINUITY in <strong>Safari</strong>.</li>
        <li>Tap the <strong>Share</strong> button <strong>↗</strong>.</li>
        <li>Scroll down and tap <strong>Add to Home Screen</strong>.</li>
        <li>Tap <strong>Add</strong>.</li>
      </ol>
      <div style="margin-top:12px;padding:10px 12px;border-radius:10px;background:var(--surface2);color:var(--muted);font-size:12px">
        <strong>Important:</strong> iPhone/iPad installation must be done through Safari. FINUITY cannot open Apple’s Add to Home Screen menu automatically.
      </div>`;
  }else if(isAndroidDevice()){
    device.textContent='Android';
    steps.innerHTML=`
      <div style="font-weight:700;margin-bottom:8px">Install FINUITY</div>
      <ol style="margin:0;padding-left:20px">
        <li>Open FINUITY in <strong>Chrome</strong>.</li>
        <li>If an install prompt appears, tap <strong>Install</strong>.</li>
        <li>If it does not appear, tap Chrome’s <strong>⋮</strong> menu.</li>
        <li>Choose <strong>Install app</strong> or <strong>Add to Home screen</strong>.</li>
        <li>Confirm the installation.</li>
      </ol>
      <div style="margin-top:12px;padding:10px 12px;border-radius:10px;background:var(--surface2);color:var(--muted);font-size:12px">
        If FINUITY is installable, the <strong>Install FINUITY</strong> button can also open Chrome’s installation prompt directly.
      </div>`;
  }else{
    device.textContent='Computer / other browser';
    steps.innerHTML=`
      <div style="font-weight:700;margin-bottom:8px">Install FINUITY</div>
      <ol style="margin:0;padding-left:20px">
        <li>Use a supported browser such as <strong>Chrome</strong> or <strong>Edge</strong>.</li>
        <li>Use the browser's <strong>Install</strong> option.</li>
        <li>Choose <strong>Install FINUITY</strong> and confirm.</li>
      </ol>`;
  }

  modal.style.display='flex';
  modal.classList.add('pwa-install-open');
  document.body.style.overflow='hidden';
}

function updateInstallBanner(){
  const banner=document.getElementById('pwa-install-banner');
  const btn=document.getElementById('pwa-install-btn');
  const sub=document.getElementById('pwa-install-sub');
  const settingsItem=document.getElementById('settings-install-item');
  if(!banner&&!settingsItem)return;

  if(isStandaloneApp()){
    if(banner)banner.style.display='none';
    if(settingsItem)settingsItem.style.display='none';
    return;
  }

  if(banner)banner.style.display='block';
  if(settingsItem)settingsItem.style.display='flex';

  if(deferredInstallPrompt){
    if(btn){btn.style.display='block';btn.textContent='Install FINUITY';}
    if(sub)sub.textContent='Install FINUITY directly on your device - no browser menu needed.';
  }else if(isIOSDevice()){
    if(btn){btn.style.display='block';btn.textContent='How to Install';}
    if(sub)sub.textContent='Add FINUITY to your Home Screen from Safari.';
  }else if(isAndroidDevice()){
    if(btn){btn.style.display='block';btn.textContent='Install FINUITY';}
    if(sub)sub.textContent='Install directly when Android provides the install prompt.';
  }else{
    if(btn){btn.style.display='block';btn.textContent='How to Install';}
    if(sub)sub.textContent='Install FINUITY as an app from a supported browser.';
  }
}

document.addEventListener('DOMContentLoaded',()=>{
  updateInstallBanner();
});

window.addEventListener('beforeinstallprompt',e=>{
  e.preventDefault();
  deferredInstallPrompt=e;
  updateInstallBanner();
});

window.addEventListener('appinstalled',()=>{
  deferredInstallPrompt=null;
  updateInstallBanner();
  closeInstallInstructions();
  if(typeof toast==='function')toast('FINUITY installed ✓');
});

async function installApp(){
  if(deferredInstallPrompt){
    try{
      deferredInstallPrompt.prompt();
      const choice=await deferredInstallPrompt.userChoice;
      deferredInstallPrompt=null;
      updateInstallBanner();
      if(choice&&choice.outcome==='accepted'&&typeof toast==='function')toast('Installing FINUITY…');
    }catch(err){
      console.warn('FINUITY install prompt failed:',err);
      deferredInstallPrompt=null;
      updateInstallBanner();
      showInstallInstructions();
    }
    return;
  }
  showInstallInstructions();
}

function handleInstallClick(){
  if(isStandaloneApp())return;
  if(deferredInstallPrompt){installApp();}
  else{showInstallInstructions();}
}

function authShowView(view){
  // 'landing' | 'signin' | 'register'
  ['landing','signin','register'].forEach(v=>{
    const el=document.getElementById('auth-view-'+v);
    if(el)el.style.display=(v===view)?'flex':'none';
  });
  authMode=(view==='register')?'register':'signin';
  ['login-error','signup-error'].forEach(id=>{const e=document.getElementById(id);if(e){e.textContent='';e.style.color='';}});
}
function authSetMode(mode){authShowView(mode==='register'?'register':'signin');}
function authTogglePw(id,btn){
  const inp=document.getElementById(id);if(!inp)return;
  const show=inp.type==='password';
  inp.type=show?'text':'password';
  btn.innerHTML=show?EYE_OFF_ICON:EYE_ON_ICON;
}

function authFriendlyError(e){
  const map={
    'auth/invalid-email':'That email address looks invalid.',
    'auth/user-not-found':'No account found with that email. Try Register instead.',
    'auth/wrong-password':'Incorrect password.',
    'auth/invalid-credential':'Incorrect email or password.',
    'auth/email-already-in-use':'That email is already registered. Try Sign In instead.',
    'auth/weak-password':'Password should be at least 6 characters.',
    'auth/too-many-requests':'Too many attempts. Please wait a bit and try again.',
    'auth/network-request-failed':'Network error - check your connection.',
    'auth/popup-closed-by-user':'Sign-in was cancelled.'
  };
  return map[e.code]||(e.message||'Something went wrong. Please try again.');
}

async function authEmailSubmit(){
  const isReg=authMode==='register';
  const p=isReg?'signup':'login';
  const email=document.getElementById(p+'-email').value.trim();
  const pw=document.getElementById(p+'-password').value;
  const errEl=document.getElementById(p+'-error');
  errEl.textContent='';errEl.style.color='';
  if(!email||!pw){errEl.textContent='Please enter both email and password.';return;}
  if(pw.length<6){errEl.textContent='Password should be at least 6 characters.';return;}
  if(isReg&&pw!==document.getElementById('signup-confirm').value){errEl.textContent='Passwords do not match.';return;}
  pendingRegNameFromLogin=''; // name is collected on the next setup screen
  const btn=document.getElementById(p+'-submit-btn');
  btn.disabled=true;
  try{
    if(isReg){
      await fbAuth.createUserWithEmailAndPassword(email,pw);
    }else{
      await fbAuth.signInWithEmailAndPassword(email,pw);
    }
    // onAuthStateChanged picks up from here
  }catch(e){
    console.error(e);
    errEl.textContent=authFriendlyError(e);
  }
  btn.disabled=false;
}

async function authForgotPassword(){
  const email=document.getElementById('login-email').value.trim();
  const errEl=document.getElementById('login-error');
  if(!email){errEl.textContent='Enter your email above first, then tap "Forgot password?"';return;}
  try{
    await fbAuth.sendPasswordResetEmail(email);
    errEl.style.color='var(--accent)';
    errEl.textContent='Password reset email sent - check your inbox.';
  }catch(e){
    errEl.style.color='';
    errEl.textContent=authFriendlyError(e);
  }
}

async function authGoogleSignIn(){
  const errEl=document.getElementById('login-error');
  errEl.textContent='';
  const provider=new firebase.auth.GoogleAuthProvider();
  try{
    if(cloudUser&&cloudUser.isAnonymous){
      await cloudUser.linkWithPopup(provider);
      toast('Account linked - your guest data is now saved to Google ✓');
    }else{
      await fbAuth.signInWithPopup(provider);
    }
  }catch(e){
    console.error(e);
    if(e.code==='auth/credential-already-in-use'){
      // that Google account already has its own data - sign into it directly instead
      try{ await fbAuth.signInWithPopup(provider); }
      catch(e2){ errEl.textContent=authFriendlyError(e2); }
    }else{
      errEl.textContent=authFriendlyError(e);
    }
  }
}

async function authAnonymousSignIn(){
  const errEl=document.getElementById('login-error');
  errEl.textContent='';
  try{
    await fbAuth.signInAnonymously();
  }catch(e){
    console.error(e);
    errEl.textContent=authFriendlyError(e);
  }
}

/* ── FIRST-TIME ONBOARDING (language · currency · where did you hear about us) ── */
// Flag emoji don't render on some desktops (Windows shows "PH" letters). Detect that once and
// fall back to a tidy country-code chip so it never looks broken.
const OB_FLAG_OK=(function(){
  try{
    const c=document.createElement('canvas');c.width=c.height=32;
    const x=c.getContext('2d');x.textBaseline='top';x.font='24px sans-serif';x.fillText('\uD83C\uDDF5\uD83C\uDDED',0,0);
    const d=x.getImageData(0,0,32,32).data;
    for(let i=0;i<d.length;i+=4){if(d[i+3]>0&&(Math.abs(d[i]-d[i+1])>30||Math.abs(d[i+1]-d[i+2])>30))return true;}
    return false;
  }catch(e){return true;}
})();
function obFlagChar(cc){return String.fromCodePoint(0x1F1E6+cc.charCodeAt(0)-65,0x1F1E6+cc.charCodeAt(1)-65);}
function obFlag(cc){return OB_FLAG_OK?'<span class="ob-flag" aria-hidden="true">'+obFlagChar(cc)+'</span>':'<span class="ob-flag cc" aria-hidden="true">'+cc+'</span>';}
// shared with the Settings dropdowns (script below): emoji only, '' when flags can't render
window.finFlagText=function(cc){return(OB_FLAG_OK&&cc)?obFlagChar(cc)+' ':'';};
window.FIN_CUR_CC={PHP:'PH',USD:'US',EUR:'EU',GBP:'GB',JPY:'JP',KRW:'KR',CNY:'CN',INR:'IN',AUD:'AU',SGD:'SG',CAD:'CA',AED:'AE',SAR:'SA',HKD:'HK',MYR:'MY',THB:'TH',IDR:'ID'};
window.FIN_LANG_CC={en:'US',fil:'PH',ja:'JP',ko:'KR',es:'ES'};

const OB_LANGS=[
  {k:'en',cc:'US',n:'English',fb:'United States'},
  {k:'fil',cc:'PH',n:'Filipino',fb:'Philippines'},
  {k:'ja',cc:'JP',n:'日本語',fb:'Japan'},
  {k:'ko',cc:'KR',n:'한국어',fb:'South Korea'},
  {k:'es',cc:'ES',n:'Español',fb:'Spain'}
];
const OB_SRC=[
  {k:'friend',e:'<svg class="ic" aria-hidden="true"><use href="#i-users"/></svg>'},{k:'facebook',e:'<svg class="ic" aria-hidden="true"><use href="#i-chat"/></svg>'},{k:'tiktok',e:'<svg class="ic" aria-hidden="true"><use href="#i-music"/></svg>'},{k:'instagram',e:'<svg class="ic" aria-hidden="true"><use href="#i-camera"/></svg>'},
  {k:'youtube',e:'<svg class="ic" aria-hidden="true"><use href="#i-play"/></svg>'},{k:'google',e:'<svg class="ic" aria-hidden="true"><use href="#i-search"/></svg>'},{k:'church',e:'<svg class="ic" aria-hidden="true"><use href="#i-church"/></svg>'},{k:'other',e:'<svg class="ic" aria-hidden="true"><use href="#i-sparkle"/></svg>'}
];
const OB_T={
  en:{step:'Step {n} of 3',t1:'Choose your language',s1:'You can change this anytime in Settings.',t2:'Pick your currency',s2:'Only the symbol changes. Amounts are never converted.',t3:'Where did you hear about us?',s3:'Just curious. It helps us reach more people like you.',cont:'Continue',back:'Back',skip:'Skip for now',sug:'Suggested',oph:'Tell us where…',
    src:{friend:'Friend or family',facebook:'Facebook',tiktok:'TikTok',instagram:'Instagram',youtube:'YouTube',google:'Google search',church:'Church / community',other:'Somewhere else'}},
  fil:{step:'Hakbang {n} sa 3',t1:'Piliin ang iyong wika',s1:'Mababago mo ito anumang oras sa Settings.',t2:'Piliin ang iyong pera',s2:'Simbolo lang ang magbabago. Hindi kino-convert ang mga halaga.',t3:'Saan mo kami nalaman?',s3:'Gusto lang naming malaman para mas marami pa kaming matulungan.',cont:'Magpatuloy',back:'Bumalik',skip:'Laktawan muna',sug:'Mungkahi',oph:'Sabihin kung saan…',
    src:{friend:'Kaibigan o pamilya',facebook:'Facebook',tiktok:'TikTok',instagram:'Instagram',youtube:'YouTube',google:'Google search',church:'Simbahan / komunidad',other:'Iba pa'}},
  ja:{step:'ステップ {n} / 3',t1:'言語を選択',s1:'設定からいつでも変更できます。',t2:'通貨を選択',s2:'記号のみ変わります。金額は換算されません。',t3:'FINUITYをどこで知りましたか？',s3:'より多くの方に届けるための参考にします。',cont:'続ける',back:'戻る',skip:'今はスキップ',sug:'おすすめ',oph:'どこで知りましたか…',
    src:{friend:'友人・家族',facebook:'Facebook',tiktok:'TikTok',instagram:'Instagram',youtube:'YouTube',google:'Google検索',church:'教会・コミュニティ',other:'その他'}},
  ko:{step:'{n}/3 단계',t1:'언어를 선택하세요',s1:'설정에서 언제든 바꿀 수 있어요.',t2:'통화를 선택하세요',s2:'기호만 바뀝니다. 금액은 환산되지 않아요.',t3:'FINUITY를 어떻게 알게 되셨나요?',s3:'더 많은 분들께 다가가는 데 도움이 돼요.',cont:'계속',back:'뒤로',skip:'나중에 하기',sug:'추천',oph:'어디에서 알게 되셨나요…',
    src:{friend:'친구 또는 가족',facebook:'Facebook',tiktok:'TikTok',instagram:'Instagram',youtube:'YouTube',google:'구글 검색',church:'교회 / 커뮤니티',other:'기타'}},
  es:{step:'Paso {n} de 3',t1:'Elige tu idioma',s1:'Puedes cambiarlo cuando quieras en Ajustes.',t2:'Elige tu moneda',s2:'Solo cambia el símbolo. Los montos no se convierten.',t3:'¿Dónde te enteraste de nosotros?',s3:'Solo por curiosidad. Nos ayuda a llegar a más personas.',cont:'Continuar',back:'Atrás',skip:'Omitir por ahora',sug:'Sugerido',oph:'Cuéntanos dónde…',
    src:{friend:'Amigo o familia',facebook:'Facebook',tiktok:'TikTok',instagram:'Instagram',youtube:'YouTube',google:'Búsqueda en Google',church:'Iglesia / comunidad',other:'Otro lugar'}}
};
const OB_TICK='<span class="ob-tick" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M3.5 8.3L6.3 11.2L12.5 4.5"/></svg></span>';
const OB_ICONS=['globe','swap','megaphone'];
let OB={step:0,lang:'en',cur:'PHP',src:'',det:{}};

function obT(){return OB_T[OB.lang]||OB_T.en;}
function obEl(id){return document.getElementById(id);}
function obDN(type,code,fb){try{const n=new Intl.DisplayNames([OB.lang],{type:type}).of(code);if(n&&n!==code)return n;}catch(e){}return fb||code;}

// Best guess from the device so most people can just tap Continue.
function obDetect(){
  const nl=String((navigator.languages&&navigator.languages[0])||navigator.language||'en').toLowerCase();
  let lang='en',langFound=false;
  if(/^(fil|tl)/.test(nl)){lang='fil';langFound=true;}
  else if(nl.startsWith('ja')){lang='ja';langFound=true;}
  else if(nl.startsWith('ko')){lang='ko';langFound=true;}
  else if(nl.startsWith('es')){lang='es';langFound=true;}
  else if(nl.startsWith('en')){langFound=true;}
  let tz='';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||'';}catch(e){}
  const TZ={'Asia/Manila':'PHP','Asia/Tokyo':'JPY','Asia/Seoul':'KRW','Asia/Shanghai':'CNY','Asia/Kolkata':'INR','Asia/Calcutta':'INR','Asia/Singapore':'SGD','Asia/Dubai':'AED','Asia/Riyadh':'SAR','Asia/Hong_Kong':'HKD','Asia/Kuala_Lumpur':'MYR','Asia/Bangkok':'THB','Asia/Jakarta':'IDR','Australia/Sydney':'AUD','Australia/Melbourne':'AUD','Australia/Perth':'AUD','Australia/Brisbane':'AUD','Europe/London':'GBP','America/Toronto':'CAD','America/Vancouver':'CAD','America/New_York':'USD','America/Chicago':'USD','America/Denver':'USD','America/Los_Angeles':'USD'};
  let cur=TZ[tz],curFound=!!cur;
  if(!cur&&/^Europe\//.test(tz)){cur='EUR';curFound=true;}
  if(!cur)cur='PHP';
  return{lang:lang,langFound:langFound,cur:cur,curFound:curFound};
}

function showOnboarding(){
  const ov=obEl('auth-overlay'),box=obEl('auth-onboard');
  // already on screen (e.g. auth state re-fired): don't wipe what they picked
  if(box&&box.style.display==='block'&&ov&&ov.style.display==='flex')return;
  const det=obDetect();
  let saved='';try{saved=localStorage.getItem('finLang')||'';}catch(e){}
  OB={step:0,lang:OB_T[saved]?saved:det.lang,cur:det.cur,src:'',det:det};
  ov.style.display='flex';
  hideAllAuthScreens();
  box.style.display='block';
  finAuthBootReveal();
  if(window.FinX&&FinX.setLang)FinX.setLang(OB.lang);
  obRender();
}

function obRender(){
  const body=obEl('ob-body'),t=obT();let h='';
  if(OB.step===0){
    h='<div class="ob-list" role="radiogroup">'+OB_LANGS.map(function(l){
      const sug=OB.det.langFound&&OB.det.lang===l.k;
      return '<button type="button" role="radio" aria-checked="'+(OB.lang===l.k)+'" class="ob-opt'+(OB.lang===l.k?' sel':'')+'" data-k="'+l.k+'" lang="'+l.k+'" onclick="obPickLang(\''+l.k+'\')">'
        +obFlag(l.cc)
        +'<span class="ob-main"><span class="ob-name">'+l.n+(sug?'<span class="ob-tag" data-sug></span>':'')+'</span><span class="ob-meta" data-region="'+l.cc+'" data-fb="'+l.fb+'"></span></span>'
        +OB_TICK+'</button>';
    }).join('')+'</div>';
  }else if(OB.step===1){
    const curs=(window.FinX&&FinX.curs)?Object.keys(FinX.curs()):['PHP','USD'];
    const order=curs.slice().sort(function(a,b){
      const w=function(k){return k===OB.det.cur&&OB.det.curFound?0:k==='PHP'?1:k==='USD'?2:3;};
      return w(a)-w(b);
    });
    h='<div class="ob-grid" role="radiogroup">'+order.map(function(k){
      const c=FinX.curs()[k],cc=window.FIN_CUR_CC[k]||'';
      const sug=OB.det.curFound&&OB.det.cur===k;
      return '<button type="button" role="radio" aria-checked="'+(OB.cur===k)+'" class="ob-opt'+(OB.cur===k?' sel':'')+'" data-k="'+k+'" onclick="obPickCur(\''+k+'\')">'
        +(cc?obFlag(cc):'')+OB_TICK
        +'<span class="ob-main"><span class="ob-name">'+(c[0].trim()!==k?c[0].trim()+' · ':'')+k+(sug?'<span class="ob-tag" data-sug></span>':'')+'</span><span class="ob-meta">'+obDN('currency',k,c[3])+'</span></span></button>';
    }).join('')+'</div>';
  }else{
    h='<div class="ob-grid" role="radiogroup">'+OB_SRC.map(function(s){
      return '<button type="button" role="radio" aria-checked="'+(OB.src===s.k)+'" class="ob-opt'+(OB.src===s.k?' sel':'')+'" data-k="'+s.k+'" onclick="obPickSrc(\''+s.k+'\')">'
        +'<span class="ob-emo" aria-hidden="true">'+s.e+'</span>'+OB_TICK
        +'<span class="ob-main"><span class="ob-name">'+t.src[s.k]+'</span></span></button>';
    }).join('')+'</div>'
    +'<input type="text" id="ob-other" class="ob-other" maxlength="60" style="display:none" autocomplete="off" onkeydown="if(event.key===\'Enter\')obNext()">';
  }
  body.innerHTML=h;
  const _ov=obEl('auth-overlay');if(_ov)_ov.scrollTop=0;
  body.classList.remove('ob-anim');void body.offsetWidth;body.classList.add('ob-anim');
  obChrome();
}

// Texts that depend on the chosen language / step (kept separate so picking never rebuilds the list)
function obChrome(){
  const t=obT();
  obEl('ob-step').textContent=t.step.replace('{n}',OB.step+1);
  obEl('ob-ico').innerHTML=FinIcons.ic(OB_ICONS[OB.step]);
  obEl('ob-title').textContent=t['t'+(OB.step+1)];
  obEl('ob-sub').textContent=t['s'+(OB.step+1)];
  obEl('ob-back').textContent='←  '+t.back;
  obEl('ob-back').style.display=OB.step>0?'':'none';
  const nx=obEl('ob-next');nx.textContent=t.cont+'  →';nx.disabled=(OB.step===2&&!OB.src);
  const sk=obEl('ob-skip');sk.textContent=t.skip;sk.style.display=OB.step===2?'':'none';
  obEl('ob-prog').querySelectorAll('.ob-seg').forEach(function(s,i){s.classList.toggle('on',i<=OB.step);});
  document.querySelectorAll('#ob-body [data-sug]').forEach(function(e){e.textContent=t.sug;});
  document.querySelectorAll('#ob-body [data-region]').forEach(function(e){e.textContent=obDN('region',e.getAttribute('data-region'),e.getAttribute('data-fb'));});
  const o=obEl('ob-other');if(o)o.placeholder=t.oph;
}
function obMarkSel(k){
  document.querySelectorAll('#ob-body .ob-opt').forEach(function(b){
    const on=b.getAttribute('data-k')===k;
    b.classList.toggle('sel',on);b.setAttribute('aria-checked',on);
  });
}
function obPickLang(k){
  OB.lang=k;obMarkSel(k);
  if(window.FinX&&FinX.setLang)FinX.setLang(k);   // the whole app switches language right away
  obChrome();
}
function obPickCur(k){OB.cur=k;obMarkSel(k);}
function obPickSrc(k){
  OB.src=(OB.src===k)?'':k;            // tap again to un-pick
  obMarkSel(OB.src);
  const o=obEl('ob-other');
  if(o){const show=OB.src==='other';o.style.display=show?'block':'none';if(show)setTimeout(function(){o.scrollIntoView({block:'center',behavior:'smooth'});o.focus({preventScroll:true});},80);}
  obChrome();
}
function obNext(){if(OB.step<2){OB.step++;obRender();}else obFinish(false);}
function obBack(){if(OB.step>0){OB.step--;obRender();}}
function obFinish(skip){
  const o=obEl('ob-other'),other=(!skip&&OB.src==='other'&&o)?o.value.trim().slice(0,60):'';
  state.onboarding={done:true,lang:OB.lang,cur:OB.cur,heardFrom:skip?'':OB.src,heardOther:other,at:new Date().toISOString()};
  if(window.FinX){if(FinX.setLang)FinX.setLang(OB.lang);if(FinX.setCur)FinX.setCur(OB.cur,true);}
  save();
  showRegisterScreen();
}
function showOnboardingOrRegister(){
  if(state.onboarding&&state.onboarding.done)showRegisterScreen();else showOnboarding();
}

/* ── REGISTRATION (new user) ── */
let regPinBuf='', regPinFirst='', regPinPhase='set'; // 'set' or 'confirm'

function showRegisterScreen(){
  document.getElementById('auth-overlay').style.display='flex';
  finAuthBootReveal();
  hideAllAuthScreens();
  document.getElementById('auth-register').style.display='block';
  regPinBuf=''; regPinPhase='set';
  const nmInput=document.getElementById('reg-username');
  if(nmInput && !nmInput.value){
    if(pendingRegNameFromLogin){
      nmInput.value=pendingRegNameFromLogin;
    }else if(cloudUser && cloudUser.displayName){
      nmInput.value=cloudUser.displayName.split(' ')[0];
    }
  }
  updateRegDots();
}

function regPinKey(k){
  if(regPinPhase==='set'){
    if(regPinBuf.length>=4)return;
    regPinBuf+=k; updateRegDots();
    if(regPinBuf.length===4){
      // validate name first (optional for guest/anonymous accounts)
      const nmInput=document.getElementById('reg-username');
      let nm=nmInput.value.trim();
      const isGuest=cloudUser && cloudUser.isAnonymous;
      if(!nm && isGuest){ nm='Guest'; nmInput.value='Guest'; }
      if(!nm){
        document.getElementById('reg-pin-error').textContent='Please enter your name first.';
        nmInput.style.borderColor='var(--red)';
        regPinBuf=''; updateRegDots(); return;
      }
      regPinFirst=regPinBuf; regPinBuf=''; regPinPhase='confirm';
      document.getElementById('reg-pin-pad').style.display='none';
      document.getElementById('reg-confirm-wrap').style.display='block';
      document.getElementById('reg-confirm-pad').style.display='grid';
      document.getElementById('reg-pin-error').textContent='';
      updateRegConfirmDots();
    }
  }
}
function regPinBackspace(){
  if(regPinPhase!=='set')return;
  regPinBuf=regPinBuf.slice(0,-1); updateRegDots();
}
function updateRegDots(){
  for(let i=0;i<4;i++){const d=document.getElementById('rpd'+i);if(d)d.className='pin-dot'+(i<regPinBuf.length?' filled':'');}
}

let regConfirmBuf='';
function regConfirmKey(k){
  if(regConfirmBuf.length>=4)return;
  regConfirmBuf+=k; updateRegConfirmDots();
  if(regConfirmBuf.length===4){
    setTimeout(()=>{
      if(regConfirmBuf===regPinFirst){
        // PIN confirmed - hold username/pin, move to security question setup before finishing
        pendingRegUsername=document.getElementById('reg-username').value.trim();
        pendingRegPin=regPinFirst;
        regPinBuf=''; regConfirmBuf=''; regPinFirst=''; regPinPhase='set';
        if(cloudUser && cloudUser.isAnonymous){
          showSecSetupScreen();
        }else{
          finalizeRegistration('','');
        }
      } else {
        // shake and reset confirm
        shakeDotsEl('reg-confirm-dots');
        document.getElementById('reg-confirm-error').textContent="PINs don't match. Start over.";
        regConfirmBuf=''; regPinBuf=''; regPinFirst=''; regPinPhase='set';
        updateRegConfirmDots();
        setTimeout(()=>{
          document.getElementById('reg-confirm-wrap').style.display='none';
          document.getElementById('reg-confirm-pad').style.display='none';
          document.getElementById('reg-pin-pad').style.display='grid';
          document.getElementById('reg-pin-error').textContent='';
          document.getElementById('reg-confirm-error').textContent='';
        },600);
      }
    },120);
  }
}
function regConfirmBackspace(){
  regConfirmBuf=regConfirmBuf.slice(0,-1); updateRegConfirmDots();
}
function updateRegConfirmDots(){
  for(let i=0;i<4;i++){const d=document.getElementById('rpd2-'+i);if(d)d.className='pin-dot'+(i<regConfirmBuf.length?' filled':'');}
}

/* ── SECURITY QUESTION SETUP (registration step 2) ── */
let pendingRegUsername='', pendingRegPin='';

function showSecSetupScreen(){
  document.getElementById('auth-overlay').style.display='flex';
  hideAllAuthScreens();
  document.getElementById('auth-secsetup').style.display='block';
  document.getElementById('secsetup-question').value='What was the name of your first pet?';
  document.getElementById('secsetup-custom-wrap').style.display='none';
  document.getElementById('secsetup-custom-q').value='';
  document.getElementById('secsetup-answer').value='';
  document.getElementById('secsetup-error').textContent='';
}

async function finalizeRegistration(question,answer){
  state.username=pendingRegUsername;
  const pinSalt=randomSalt();
  state.pinHash=await hashSecret(pendingRegPin,pinSalt);
  state.pinSalt=pinSalt;
  state.pin='';
  state.securityQuestion=question||'';
  if(answer){
    const aSalt=randomSalt();
    state.securityAnswerHash=await hashSecret(answer,aSalt);
    state.securityAnswerSalt=aSalt;
  } else {
    state.securityAnswerHash='';
    state.securityAnswerSalt='';
  }
  state.securityAnswer='';
  save();
  document.getElementById('auth-overlay').style.display='none';
  pendingRegUsername=''; pendingRegPin=''; pendingRegNameFromLogin='';
  updateSidebarUsername();
  if(!localStorage.getItem('mtTutDone')){showTutorial();}else{showSplash();}
  toast('Welcome, '+state.username+'! 🎉');
}

function finishRegistrationWithSecurity(){
  const sel=document.getElementById('secsetup-question').value;
  const question=sel==='__custom__'?document.getElementById('secsetup-custom-q').value.trim():sel;
  const answer=document.getElementById('secsetup-answer').value.trim();
  if(sel==='__custom__'&&!question){
    document.getElementById('secsetup-error').textContent='Please write your custom question.';
    return;
  }
  if(!answer){
    document.getElementById('secsetup-error').textContent='Please enter an answer so you can recover your PIN later.';
    return;
  }
  finalizeRegistration(question,answer.toLowerCase());
}

async function skipSecuritySetup(){
  const ok=await mtConfirm('Without a recovery question, you will NOT be able to recover your PIN if you forget it - your only option would be Clear All Data, which erases everything. Skip anyway?','⚠️','Skip Anyway','var(--amber)');
  if(!ok)return;
  finalizeRegistration('','');
}

/* ── PIN CHECK (returning user unlock) ── */
/* Brute-force throttle for the 4-digit PIN: 5 wrong tries, then a growing lock-out (30s, 1m, 2m, ... max ~32m). */
const PIN_MAX_TRIES=5;
function pinLockRemaining(key='finPinLock'){
  try{const o=JSON.parse(localStorage.getItem(key)||'null');if(o&&o.until>Date.now())return Math.ceil((o.until-Date.now())/1000);}catch(e){}
  return 0;
}
function pinRegisterFail(key='finPinLock'){
  let o={};
  try{o=JSON.parse(localStorage.getItem(key)||'{}')||{};}catch(e){o={};}
  o.fails=(o.fails||0)+1;
  if(o.fails>=PIN_MAX_TRIES)o.until=Date.now()+30000*Math.pow(2,Math.min(6,o.fails-PIN_MAX_TRIES));
  try{localStorage.setItem(key,JSON.stringify(o));}catch(e){}
  return pinLockRemaining(key);
}
function pinClearFails(key='finPinLock'){try{localStorage.removeItem(key);}catch(e){}}
function pinLockMsg(sec){return 'Too many wrong attempts. Try again in '+(sec>=60?Math.ceil(sec/60)+' min':sec+'s')+'.';}
let pinBuffer='',pinTimer=0;
/* Seasonal lock-screen artwork (the bamboo Christmas tree): automatic from Dec 1 to Jan 6.
   Force it either way with localStorage.finLockSeason = 'on' | 'off' (or window.FIN_LOCK_SEASON). */
function finLockSeason(){
  try{const o=window.FIN_LOCK_SEASON||localStorage.getItem('finLockSeason');if(o==='on')return true;if(o==='off')return false;}catch(e){}
  const d=new Date();return d.getMonth()===11||(d.getMonth()===0&&d.getDate()<=6);
}
function showPinScreen(){
  pinBuffer='';
  document.getElementById('auth-overlay').style.display='flex';
  finAuthBootReveal();
  hideAllAuthScreens();
  const _ap=document.getElementById('auth-pin');
  _ap.classList.remove('lk-open');document.getElementById('lk-sheet').setAttribute('aria-hidden','true');   // always start on the landing
  _ap.classList.toggle('lk-xmas',finLockSeason());
  clearTimeout(pinTimer);
  document.getElementById('auth-overlay').classList.add('lk-mode');
  _ap.style.display='block';
  document.getElementById('pin-welcome-name').textContent=state.username?'Hi, '+state.username:'Welcome back';
  document.getElementById('lk-av').textContent=((state.username||'').trim().charAt(0)||'F').toUpperCase();
  document.getElementById('pin-error').textContent='';
  updatePinDots();
  updatePinBioButton();
  const _lk=pinLockRemaining();
  if(_lk>0){document.getElementById('pin-error').textContent=pinLockMsg(_lk);openPinSheet();}   // locked out: show why right away
  if(bioEnrolled()&&!pinRecoveryActive)setTimeout(()=>tryBiometricUnlock(true),400);   // silent auto-attempt
}
function pinKey(k){
  if(pinBuffer.length>=4)return;
  const _lock=pinLockRemaining();
  if(_lock>0){document.getElementById('pin-error').textContent=pinLockMsg(_lock);return;}
  pinBuffer+=k; updatePinDots();
  if(pinBuffer.length===4){
    const attempt=pinBuffer;
    pinTimer=setTimeout(async ()=>{
      const inputHash=state.pinSalt?await hashSecret(attempt,state.pinSalt):'';
      if(state.pinHash && inputHash===state.pinHash){
        pinClearFails();
        document.getElementById('auth-overlay').style.display='none';
        pinBuffer='';
        sessionStorage.setItem('mtUnlocked','1');
        showSplash();
      } else {
        shakeDotsEl('pin-dots');
        const _l=pinRegisterFail();
        document.getElementById('pin-error').textContent=_l>0?pinLockMsg(_l):'Incorrect PIN. Try again.';
        pinBuffer=''; updatePinDots();
      }
    },120);
  }
}
function pinBackspace(){if(pinBuffer.length>=4)return; pinBuffer=pinBuffer.slice(0,-1); updatePinDots();}
/* Lock screen: tap the "PIN Login" tile to bring up the keypad sheet; the X / scrim / Esc puts it away. */
function openPinSheet(){
  const a=document.getElementById('auth-pin'),sh=document.getElementById('lk-sheet');if(!a||!sh)return;
  a.classList.add('lk-open');sh.setAttribute('aria-hidden','false');
  setTimeout(()=>{const x=sh.querySelector('.lk-x');if(x)x.focus({preventScroll:true});},60);
}
function closePinSheet(){
  const a=document.getElementById('auth-pin'),sh=document.getElementById('lk-sheet');if(!a||!sh)return;
  a.classList.remove('lk-open');sh.setAttribute('aria-hidden','true');
  clearTimeout(pinTimer);pinBuffer='';updatePinDots();document.getElementById('pin-error').textContent='';
  const t=document.getElementById('lk-open');if(t)t.focus({preventScroll:true});
}
document.addEventListener('keydown',e=>{   // physical keyboard: digits open the sheet and type, Backspace deletes, Esc closes
  const a=document.getElementById('auth-pin'),ov=document.getElementById('auth-overlay');
  if(!a||!ov||ov.style.display==='none'||a.style.display==='none'||e.ctrlKey||e.metaKey||e.altKey)return;
  const open=a.classList.contains('lk-open');
  if(/^[0-9]$/.test(e.key)){e.preventDefault();if(!open)openPinSheet();pinKey(e.key);}
  else if(e.key==='Backspace'&&open){e.preventDefault();pinBackspace();}
  else if(e.key==='Escape'&&open){closePinSheet();}
  else if((e.key==='Enter'||e.key===' ')&&e.target&&e.target.classList&&e.target.classList.contains('pin-key')){e.preventDefault();e.target.click();}
});
function updatePinDots(){for(let i=0;i<4;i++){const d=document.getElementById('pd'+i);if(d)d.className='pin-dot'+(i<pinBuffer.length?' filled':'');}}

/* ── BIOMETRIC UNLOCK (WebAuthn: Face ID / Touch ID / Android fingerprint) ──
   The phone's OS does the face/fingerprint check; the app never sees any biometric data.
   Only an on-device credential reference is kept in this browser's localStorage (per device,
   never synced to the cloud). It is a convenience lock like the PIN, and the PIN always works. */
const BIO_KEY='finBioCred';
let _bioBusy=false;
function bioGet(){try{return JSON.parse(localStorage.getItem(BIO_KEY)||'null');}catch(e){return null;}}
function bioClear(){try{localStorage.removeItem(BIO_KEY);}catch(e){}}
function bioToB64(buf){let s='';new Uint8Array(buf).forEach(b=>s+=String.fromCharCode(b));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');}
function bioFromB64(str){str=str.replace(/-/g,'+').replace(/_/g,'/');while(str.length%4)str+='=';const bin=atob(str),a=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i);return a;}
async function bioSupported(){
  try{return !!(window.PublicKeyCredential&&window.isSecureContext&&navigator.credentials&&await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable());}
  catch(e){return false;}
}
function bioEnrolled(){return !!bioGet()&&!!state.pinHash;}
function updatePinBioButton(){
  const b=document.getElementById('pin-bio-btn');
  if(b)b.style.display=bioEnrolled()?'':'none';
}
async function updateBioSettingsUI(){
  const blk=document.getElementById('bio-block');if(!blk)return;
  const ok=await bioSupported();
  blk.style.display=ok?'':'none';
  if(!ok)return;
  const st=document.getElementById('bio-status-text'),btn=document.getElementById('bio-toggle-btn');
  if(bioGet()){
    st.innerHTML='<span style="color:var(--accent);font-weight:600">✓ Biometric unlock is on</span> for this device. Your PIN still works as a backup.';
    btn.textContent='Turn Off';btn.className='btn btn-ghost btn-sm';
  }else{
    st.textContent=state.pinHash?'Open the app with your face or fingerprint instead of typing your PIN. Your PIN always still works as a backup.':'Set a PIN first - biometrics are an add-on to your PIN.';
    btn.textContent='Enable';btn.className='btn btn-primary btn-sm';
  }
}
async function toggleBiometric(){
  if(bioGet()){
    const ok=await mtConfirm('Turn off biometric unlock on this device? You will use your PIN instead.','👆','Turn Off','var(--amber)');
    if(!ok)return;
    bioClear();toast('Biometric unlock turned off');updateBioSettingsUI();return;
  }
  await enableBiometric();
}
async function enableBiometric(){
  if(!state.pinHash){toast('Set a PIN first - it stays as your backup','error');return;}
  if(!(await bioSupported())){toast("This device or browser doesn't support biometric unlock",'error');return;}
  try{
    const cred=await navigator.credentials.create({publicKey:{
      challenge:crypto.getRandomValues(new Uint8Array(32)),
      rp:{name:'FINUITY'},
      user:{id:crypto.getRandomValues(new Uint8Array(16)),name:'finuity-device',displayName:state.username||'FINUITY'},
      pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],
      authenticatorSelection:{authenticatorAttachment:'platform',userVerification:'required',residentKey:'discouraged'},
      attestation:'none',timeout:60000
    }});
    if(!cred)throw new Error('no credential');
    localStorage.setItem(BIO_KEY,JSON.stringify({id:bioToB64(cred.rawId),at:Date.now()}));
    toast('Biometric unlock enabled ✓');
  }catch(e){
    if(e&&e.name==='NotAllowedError')toast('Cancelled - biometric unlock not enabled');
    else{console.warn('Biometric setup failed',e);toast('Could not set up biometrics on this device','error');}
  }
  updateBioSettingsUI();
}
async function tryBiometricUnlock(auto){
  const c=bioGet();
  if(!c||!state.pinHash||_bioBusy)return;
  const pinBox=document.getElementById('auth-pin');
  if(!pinBox||pinBox.style.display!=='block')return;      // only while the PIN screen is up
  _bioBusy=true;
  const errEl=document.getElementById('pin-error');
  try{
    const a=await navigator.credentials.get({publicKey:{
      challenge:crypto.getRandomValues(new Uint8Array(32)),
      allowCredentials:[{type:'public-key',id:bioFromB64(c.id),transports:['internal']}],
      userVerification:'required',timeout:60000
    }});
    if(a&&pinBox.style.display==='block'){
      document.getElementById('auth-overlay').style.display='none';
      pinBuffer='';
      sessionStorage.setItem('mtUnlocked','1');
      showSplash();
    }
  }catch(e){
    if(!auto&&errEl)errEl.textContent=(e&&e.name==='NotAllowedError')?'Biometric cancelled - enter your PIN.':'Biometric unavailable - use your PIN.';
  }
  _bioBusy=false;
}

/* ── FORGOT PIN (recovery) ── */
function showForgotPin(){
  document.getElementById('auth-overlay').style.display='flex';
  hideAllAuthScreens();
  document.getElementById('auth-forgot').style.display='block';
  const isAnon=!cloudUser||cloudUser.isAnonymous;
  const hasQ=!!state.securityQuestion&&!!state.securityAnswerHash;
  document.getElementById('forgot-reauth-view').style.display=isAnon?'none':'block';
  document.getElementById('forgot-has-q-view').style.display=(!isAnon)?'none':(hasQ?'block':'none');
  document.getElementById('forgot-no-q-view').style.display=(!isAnon)?'none':(hasQ?'none':'block');
  if(hasQ){
    document.getElementById('forgot-question-text').textContent=state.securityQuestion;
    document.getElementById('forgot-answer-input').value='';
    document.getElementById('forgot-error').textContent='';
  } else {
    document.getElementById('forgot-noq-error').textContent='';
  }
}

let forcePinResetAfterAuth=false;
function authForgotPinReauth(){
  forcePinResetAfterAuth=true;
  sessionStorage.removeItem('mtUnlocked');
  stateLoadedForUid=null;
  document.getElementById('auth-overlay').style.display='none';
  fbAuth.signOut();
}

async function verifySecurityAnswer(){
  const input=document.getElementById('forgot-answer-input').value.trim().toLowerCase();
  const errEl=document.getElementById('forgot-error');
  if(!input){errEl.textContent='Please type your answer.';return;}
  const wait=pinLockRemaining('finAnswerLock');
  if(wait>0){errEl.textContent=pinLockMsg(wait);return;}
  const inputHash=state.securityAnswerSalt?await hashSecret(input,state.securityAnswerSalt):'';
  if(state.securityAnswerHash && inputHash===state.securityAnswerHash){
    pinClearFails('finAnswerLock');   // earlier typos must not count against the next attempt
    pinRecoveryActive=true;
    showPinSetup();
  } else {
    const l=pinRegisterFail('finAnswerLock');
    errEl.textContent=l>0?pinLockMsg(l):"That doesn't match our records. Try again.";
    document.getElementById('forgot-answer-input').value='';
  }
}

function clearAndResetAccount(){
  const errEl=document.getElementById('forgot-noq-error');
  if(errEl)errEl.textContent='';
  mtConfirm('This account has no recovery question, so there\'s no way to verify your PIN. This will permanently delete ALL your data (income, expenses, loans, goals, wallet balances) and reset the account so you can start fresh. This cannot be undone.','⚠️','Yes, Clear Everything','var(--red)').then(ok=>{
    if(!ok)return;
    state.income=[];state.expenses=[];state.loans=[];state.goals=[];state.goalsDone=[];state.transfers=[];state.budgetLimit=0;
    state.wallets.forEach(w=>{w.balance=0;w.updated=today();});
    state.username='';state.pin='';state.pinHash='';state.pinSalt='';bioClear();
    state.securityQuestion='';state.securityAnswer='';state.securityAnswerHash='';state.securityAnswerSalt='';
    save();
    sessionStorage.removeItem('mtUnlocked');
    toast('Account reset. Please set up your profile again.');
    showRegisterScreen();
  });
}

/* ── PIN SETUP (change PIN from settings, or after recovery) ── */
let setupPinBuf='', setupPinFirst='', setupPinPhase='set1';
let pinRecoveryActive=false;
function showPinSetup(){
  setupPinBuf=''; setupPinFirst=''; setupPinPhase='set1';
  document.getElementById('auth-overlay').style.display='flex';
  finAuthBootReveal();
  hideAllAuthScreens();
  document.getElementById('auth-pinsetup').style.display='block';
  document.getElementById('pinsetup-sub').textContent=pinRecoveryActive?'Create a new 4-digit PIN':(state.pinHash?'Enter a new 4-digit PIN':'Set a 4-digit PIN to protect your app');
  document.getElementById('pinsetup-error').textContent='';
  updateSetupDots();
}
function setupPinKey(k){
  if(setupPinBuf.length>=4)return;
  setupPinBuf+=k; updateSetupDots();
  if(setupPinBuf.length===4){
    setTimeout(async ()=>{
      if(setupPinPhase==='set1'){
        setupPinFirst=setupPinBuf; setupPinBuf=''; setupPinPhase='set2';
        document.getElementById('pinsetup-sub').textContent='Confirm your new PIN';
        document.getElementById('pinsetup-error').textContent='';
        updateSetupDots();
      } else {
        if(setupPinBuf===setupPinFirst){
          const salt=randomSalt();
          state.pinHash=await hashSecret(setupPinBuf,salt);
          state.pinSalt=salt;
          state.pin='';
          pinClearFails();
          save();
          if(pinRecoveryActive){
            pinRecoveryActive=false;
            document.getElementById('auth-overlay').style.display='none';
            sessionStorage.setItem('mtUnlocked','1');
            toast('PIN reset - welcome back! ✓');
            showSplash();
          } else {
            renderAfterSettings();
            document.getElementById('auth-overlay').style.display='none';
            toast('PIN updated ✓');
          }
        } else {
          shakeDotsEl('pinsetup-dots');
          document.getElementById('pinsetup-error').textContent="PINs don't match. Try again.";
          setupPinBuf=''; setupPinPhase='set1'; setupPinFirst='';
          document.getElementById('pinsetup-sub').textContent=pinRecoveryActive?'Create a new 4-digit PIN':(state.pinHash?'Enter a new 4-digit PIN':'Set a 4-digit PIN');
          updateSetupDots();
        }
      }
    },120);
  }
}
function setupPinBackspace(){setupPinBuf=setupPinBuf.slice(0,-1); updateSetupDots();}
function updateSetupDots(){for(let i=0;i<4;i++){const d=document.getElementById('spd'+i);if(d)d.className='pin-dot'+(i<setupPinBuf.length?' filled':'');}}
function cancelPinSetup(){
  const wasRecovery=pinRecoveryActive;
  pinRecoveryActive=false; setupPinBuf=''; setupPinPhase='set1'; setupPinFirst='';
  if(wasRecovery){
    // Cancelling out of a PIN reset (recovery flow) must NOT grant access - 
    // send the user back to the locked PIN screen instead of hiding the overlay.
    showPinScreen();
    return;
  }
  document.getElementById('auth-overlay').style.display='none';
}

/* ── CLEAR ALL DATA PIN CONFIRM ── */
let clearPinBuf='';
function showClearConfirm(){
  if(!state.pinHash){
    // no pin set, use double confirm
    mtConfirm('This will permanently delete ALL your data. This cannot be undone.','⚠️','Yes, Delete Everything','var(--red)').then(ok=>{if(ok)doActualClear();});
    return;
  }
  clearPinBuf='';
  document.getElementById('auth-overlay').style.display='flex';
  hideAllAuthScreens();
  document.getElementById('auth-clearconfirm').style.display='block';
  document.getElementById('clear-pin-error').textContent='';
  updateClearDots();
}
function clearPinKey(k){
  if(clearPinBuf.length>=4)return;
  const _lock=pinLockRemaining();
  if(_lock>0){document.getElementById('clear-pin-error').textContent=pinLockMsg(_lock);return;}
  clearPinBuf+=k; updateClearDots();
  if(clearPinBuf.length===4){
    setTimeout(async ()=>{
      const attempt=clearPinBuf;
      const inputHash=state.pinSalt?await hashSecret(attempt,state.pinSalt):'';
      if(state.pinHash && inputHash===state.pinHash){
        pinClearFails();
        document.getElementById('auth-overlay').style.display='none';
        clearPinBuf='';
        doActualClear();
      } else {
        shakeDotsEl('clear-dots');
        const _l=pinRegisterFail();
        document.getElementById('clear-pin-error').textContent=_l>0?pinLockMsg(_l):'Incorrect PIN.';
        clearPinBuf=''; updateClearDots();
      }
    },120);
  }
}
function clearPinBackspace(){clearPinBuf=clearPinBuf.slice(0,-1); updateClearDots();}
function updateClearDots(){for(let i=0;i<4;i++){const d=document.getElementById('cpd'+i);if(d)d.className='pin-dot'+(i<clearPinBuf.length?' filled':'');}}
function cancelClearConfirm(){document.getElementById('auth-overlay').style.display='none'; clearPinBuf='';}
function doActualClear(){
  state.income=[];state.expenses=[];state.loans=[];state.goals=[];state.goalsDone=[];state.transfers=[];state.budgetLimit=0;
  // Reset all wallet balances to 0
  state.wallets.forEach(w=>{w.balance=0;w.updated=today();});
  save();scheduleRender();toast('All data cleared');
}

/* ── SHAKE HELPER ── */
function shakeDotsEl(id){
  const el=document.getElementById(id);
  if(!el)return;
  el.style.animation='shake .3s ease';
  setTimeout(()=>el.style.animation='',400);
}
function shakeDots(){shakeDotsEl('pin-dots');}

function updateSidebarUsername(){
  const nm=state.username||'';
  const el=document.getElementById('sidebar-username');
  if(el)el.textContent=nm||'-';
  const sel=document.getElementById('settings-username');
  if(sel)sel.textContent=nm||'-';
  const pn=document.getElementById('set-panel-name');if(pn)pn.textContent=nm||'-';
  renderAvatar();
}
/* ── Profile picture ── */
function renderAvatar(){
  const nm=(state.username||'').trim(),img=state.avatar||'';
  const txt=document.getElementById('set-avatar-txt');
  const av=document.getElementById('set-avatar');
  if(av){
    const old=av.querySelector('img');if(old)old.remove();
    if(img){
      const i=document.createElement('img');i.src=img;i.alt='Profile picture';
      av.insertBefore(i,av.firstChild);
      if(txt)txt.style.display='none';
      av.style.background='transparent';
    }else{
      if(txt){txt.style.display='';txt.textContent=(nm.charAt(0)||'?').toUpperCase();}
      av.style.background='';
    }
  }
  const sb=document.getElementById('sidebar-avatar');
  if(sb){
    if(img){sb.innerHTML='';const i=document.createElement('img');i.src=img;i.alt='';sb.appendChild(i);}
    else sb.innerHTML=FinIcons.ic('user');
  }
  const nb=document.getElementById('bnav-avatar');
  if(nb){
    if(img){nb.src=img;nb.hidden=false;}else{nb.removeAttribute('src');nb.hidden=true;}
    nb.parentElement.classList.toggle('has-av',!!img);
  }
  const rb=document.getElementById('avatar-remove-btn');if(rb)rb.style.display=img?'':'none';
}
function pickAvatar(){const f=document.getElementById('avatar-file');if(f){f.value='';f.click();}}
function handleAvatarFile(input){
  const file=input.files&&input.files[0];
  if(!file)return;
  if(!/^image\//.test(file.type)){toast('Please choose an image file','error');return;}
  const reader=new FileReader();
  reader.onerror=()=>toast('Could not read that image','error');
  reader.onload=()=>{
    const img=new Image();
    img.onerror=()=>toast('Could not open that image','error');
    img.onload=()=>{
      try{
        // centre-crop to a square and shrink to 256px so it stays small for backup + cloud sync
        const N=256,side=Math.min(img.width,img.height);
        const sx=(img.width-side)/2,sy=(img.height-side)/2;
        const c=document.createElement('canvas');c.width=N;c.height=N;
        const ctx=c.getContext('2d');
        ctx.fillStyle='#fff';ctx.fillRect(0,0,N,N);
        ctx.drawImage(img,sx,sy,side,side,0,0,N,N);
        state.avatar=c.toDataURL('image/jpeg',0.85);
        save();renderAvatar();toast('Profile picture updated ✓');
      }catch(e){toast('Could not process that image','error');}
    };
    img.src=reader.result;
  };
  reader.readAsDataURL(file);
}
async function removeAvatar(){
  const ok=await mtConfirm('Remove your profile picture?','🖼️','Remove','var(--amber)');
  if(!ok)return;
  state.avatar='';save();renderAvatar();toast('Profile picture removed');
}

/* ── SETTINGS ── */
function renderSettings(){
  try{updateBioSettingsUI();}catch(e){}
  // PIN status
  const pinStatusEl=document.getElementById('pin-status-text');
  const pinRemoveBtn=document.getElementById('pin-remove-btn');
  const pinSetBtn=document.getElementById('pin-set-btn');
  if(pinStatusEl){
    if(state.pinHash){
      pinStatusEl.innerHTML='<span style="color:var(--accent);font-weight:600">✓ PIN is active.</span> Your app is locked on open.';
      if(pinRemoveBtn)pinRemoveBtn.style.display='';
      if(pinSetBtn)pinSetBtn.textContent='Change PIN';
    } else {
      pinStatusEl.textContent='No PIN set. Tap below to protect your app with a 4-digit PIN.';
      if(pinRemoveBtn)pinRemoveBtn.style.display='none';
      if(pinSetBtn)pinSetBtn.textContent='Set PIN';
    }
  }
  // Recovery question status
  const secqStatusEl=document.getElementById('secq-status-text');
  const secqSetBtn=document.getElementById('secq-set-btn');
  if(secqStatusEl){
    if(state.securityQuestion&&state.securityAnswerHash){
      secqStatusEl.innerHTML='<span style="color:var(--accent);font-weight:600">✓ Recovery question set.</span> You can reset your PIN if you forget it.';
      if(secqSetBtn)secqSetBtn.textContent='Update Recovery Question';
    } else {
      secqStatusEl.textContent='Not set - if you forget your PIN, you won\'t be able to recover this account.';
      if(secqSetBtn)secqSetBtn.textContent='Set Recovery Question';
    }
  }
  // Data & Privacy notice - depends on account type
  const pnBox=document.getElementById('privacy-notice-box');
  const pnIcon=document.getElementById('privacy-notice-icon');
  const pnTitle=document.getElementById('privacy-notice-title');
  const pnBody=document.getElementById('privacy-notice-body');
  if(pnBox){
    const signedIn=cloudUser && !cloudUser.isAnonymous;
    if(signedIn){
      pnBox.style.background='var(--accent-bg)';
      pnBox.style.border='1px solid rgba(var(--accent-rgb),.35)';
      pnIcon.innerHTML=FinIcons.ic('cloud');
      pnTitle.style.color='var(--accent)';
      pnTitle.textContent='Your data is backed up to the cloud';
      pnBody.innerHTML='Everything is synced to your account (<strong>'+esc(cloudUser.email||'signed-in account')+'</strong>) and will still be there if you clear this browser, switch devices, or reinstall. A manual backup is still good practice in case you ever need to move data outside the app.';
    } else {
      pnBox.style.background='var(--red-bg)';
      pnBox.style.border='1px solid rgba(240,72,72,.35)';
      pnIcon.innerHTML=FinIcons.ic('alert');
      pnTitle.style.color='var(--red)';
      pnTitle.textContent='Everything is stored only on this device';
      pnBody.innerHTML='You\'re using a <strong>guest account</strong> - nothing is synced to the cloud. If you clear your browser\'s site data or cache, uninstall the app, or switch devices/browsers, <strong>all your data will be lost - permanently.</strong> Download a backup regularly, or link your account to Google (button on the Settings screen) so this stops being a risk.';
    }
  }
  // Account
  updateSidebarUsername();
  updateSettingsHome();
  updateInstallBanner();
  // Sync settings theme toggle
  const isLight=document.body.classList.contains('light');
  const stEl=document.getElementById('theme-toggle-settings');
  const lbl=document.getElementById('theme-label');
  if(stEl)stEl.classList.toggle('on',isLight);
  if(lbl)lbl.textContent=isLight?'Light':'Dark';
  renderAccentSwatches();
  // Recurring list
  const rl=document.getElementById('recurring-list');
  if(rl){
    const recurrings=[...new Map(state.expenses.filter(e=>e.recurring).map(e=>[e.desc,e])).values()];
    const now2=new Date();
    const curMo2=now2.getMonth(),curYr2=now2.getFullYear();
    const loggedThisMo=new Set(state.expenses.filter(e=>{const d=ldate(e.date);return e.recurring&&!isNaN(d)&&d.getMonth()===curMo2&&d.getFullYear()===curYr2;}).map(e=>e.desc));
    rl.innerHTML=recurrings.length
      ?recurrings.map(e=>{
        const done=loggedThisMo.has(e.desc);
        return `<div class="row" style="align-items:center">
          <div style="flex:1;min-width:0">
            <div style="font-size:13px;font-weight:500;display:flex;align-items:center;gap:6px">${esc(e.desc)}<span class="badge badge-recurring" style="font-size:11px">↺</span></div>
            <div style="font-size:11px;color:var(--muted)">${fmt(e.amount)} · ${CAT_LABELS[e.cat||'other-exp']}</div>
          </div>
          ${done
            ?'<span style="font-size:11px;color:var(--accent);font-weight:600">✓ Logged</span>'
            :`<button class="btn btn-primary btn-sm" onclick="logRecurring(${e.id})">Log Now</button>`}
        </div>`;
      }).join('')
      :'<div style="font-size:13px;color:var(--muted2);padding:8px 0">No recurring expenses yet. Mark an expense as recurring when logging it.</div>';
  }
}
function changeName(){
  const nm=document.getElementById('settings-newname').value.trim();
  if(!nm){toast('Enter a new name','error');return;}
  state.username=nm; save(); renderAfterSettings(); toast('Name updated ✓');
  document.getElementById('settings-newname').value='';
}
async function removePin(){
  const ok=await mtConfirm('Remove PIN lock? Your app will no longer be protected.','🔓','Remove PIN','var(--amber)');
  if(!ok)return;
  state.pin='';state.pinHash='';state.pinSalt='';bioClear();save();renderAfterSettings();toast('PIN removed');
}
function showSettingsSecUpdate(){
  document.getElementById('secq-update-modal').style.display='flex';
  const sel=document.getElementById('secq-modal-question');
  const presets=[...sel.options].map(o=>o.value);
  if(state.securityQuestion && presets.includes(state.securityQuestion)){
    sel.value=state.securityQuestion;
    document.getElementById('secq-modal-custom-wrap').style.display='none';
  } else if(state.securityQuestion){
    sel.value='__custom__';
    document.getElementById('secq-modal-custom-wrap').style.display='block';
    document.getElementById('secq-modal-custom-q').value=state.securityQuestion;
  } else {
    sel.value=presets[0];
    document.getElementById('secq-modal-custom-wrap').style.display='none';
    document.getElementById('secq-modal-custom-q').value='';
  }
  document.getElementById('secq-modal-answer').value='';
  document.getElementById('secq-modal-error').textContent='';
}
async function saveSettingsSecQuestion(){
  const sel=document.getElementById('secq-modal-question').value;
  const question=sel==='__custom__'?document.getElementById('secq-modal-custom-q').value.trim():sel;
  const answer=document.getElementById('secq-modal-answer').value.trim();
  if(sel==='__custom__'&&!question){
    document.getElementById('secq-modal-error').textContent='Please write your custom question.';
    return;
  }
  if(!answer){
    document.getElementById('secq-modal-error').textContent='Please enter an answer.';
    return;
  }
  const salt=randomSalt();
  state.securityAnswerHash=await hashSecret(answer.toLowerCase(),salt);
  state.securityAnswerSalt=salt;
  state.securityQuestion=question;
  state.securityAnswer='';
  save();
  document.getElementById('secq-update-modal').style.display='none';
  renderAfterSettings();
  toast('Recovery question saved ✓');
}
async function restoreFromSettings(input){
  const file=input.files[0];if(!file)return;
  if(!(await confirmRestoreOverwrite())){input.value='';return;}
  const reader=new FileReader();
  reader.onload=async e=>{
    try{
      let parsed=JSON.parse(e.target.result);
      if(!parsed||typeof parsed!=='object'||Array.isArray(parsed)||(!parsed.income&&!parsed.wallets&&!parsed.balances)){toast('Invalid backup file','error');return;}
      parsed=migrateBackup(parsed);
      // Replace the WHOLE state (not merge): the old Object.assign kept stale loans/goals/expenses that the
      // backup didn't contain, and a backup with a low/missing nextId made new entries reuse existing ids.
      const keep={username:state.username,termsAccepted:state.termsAccepted,onboarding:state.onboarding};
      if(!parsed.username&&keep.username)parsed.username=keep.username;
      if(!parsed.termsAccepted&&keep.termsAccepted)parsed.termsAccepted=keep.termsAccepted;
      if(!parsed.onboarding&&keep.onboarding)parsed.onboarding=keep.onboarding;
      replaceState(parsed);
      await migratePlaintextSecrets();
      save();scheduleRender();updateSidebarUsername();toast('Data restored ✓');
    }catch(err){toast('Could not read file','error');console.error(err);}
  };
  reader.readAsText(file);
  input.value='';
}



/* ── SAFE TO SPEND TODAY ── */
function safeToSpendHTML(curExp){
  const now=new Date(),t=today();
  const dim=new Date(now.getFullYear(),now.getMonth()+1,0).getDate();
  const daysLeft=dim-now.getDate()+1; // counts today
  const spentToday=state.expenses.filter(e=>e.date===t).reduce((a,b)=>a+b.amount,0);
  const beforeToday=curExp-spentToday;
  const allowance=Math.max(0,(state.budgetLimit-beforeToday)/daysLeft);
  const left=allowance-spentToday;
  const over=left<0;
  const clr=over?'var(--red)':left<allowance*0.25?'var(--amber)':'var(--accent)';
  const big=fmtBal(Math.abs(left));
  return `<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 12px;margin-bottom:12px;background:var(--surface2);border:1px solid var(--border2);border-radius:var(--r-sm)">
    <div><div style="font-size:11px;text-transform:uppercase;letter-spacing:.08em;color:var(--muted);font-weight:600">${over?'Over today\'s limit by':'Safe to spend today'}</div>
    <div style="font-family:var(--font-d);font-size:22px;font-weight:700;color:${clr}">${big}</div></div>
    <div style="text-align:right;font-size:11px;color:var(--muted);line-height:1.5">${fmtBal(allowance)} / day<br>${daysLeft} day${daysLeft===1?'':'s'} left</div>
  </div>`;
}

/* ── UTANG REMINDER (Taglish, copy in one tap) ── */
function utangMessage(l){
  const name=(l.name||'').split(' ')[0]||'kaibigan';
  const amt=fmt(l.amount);
  const ref=l.note?` (${l.note})`:'';
  if(l.due){
    const diff=Math.round((ldate(l.due).setHours(0,0,0,0)-new Date().setHours(0,0,0,0))/86400000);
    if(diff<-14)return `Hi ${name}, follow-up ko lang ulit yung ${amt}${ref} - ${-diff} araw na lampas sa due date. Kailangan ko na rin kasi siya. Pakibayaran na po as soon as possible, or sabihin mo kung kailan exactly mo maibabalik. Salamat sa pag-intindi! 🙏`;
    if(diff<0)return `Hi ${name}, kumusta? Lampas na ng ${-diff} araw ang due date ng ${amt}${ref} (${fmtDate(l.due)}). Pwede na ba natin ayusin ngayong linggo? Pakisabi lang kung kailan mo maibabalik. Salamat!`;
    if(diff===0)return `Hi ${name}! Paalala lang, due na ngayong araw ang ${amt}${ref}. Pwede mo na ba i-send? Salamat! 🙏`;
    if(diff<=7)return `Hi ${name}! Friendly reminder lang, due na sa ${fmtDate(l.due)} (${diff} araw na lang) ang ${amt}${ref}. Paki-ready na po ha. Thank you!`;
  }
  return `Hi ${name}! Friendly reminder lang po sa ${amt}${ref}. Pag may time ka, paki-send na lang ha. Thank you! 🙏`;
}
function copyText(txt){
  if(navigator.clipboard&&window.isSecureContext)return navigator.clipboard.writeText(txt);
  return new Promise((res,rej)=>{const ta=document.createElement('textarea');ta.value=txt;ta.style.cssText='position:fixed;opacity:0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy')?res():rej();}catch(e){rej(e);}ta.remove();});
}
function copyReminder(id){
  const l=state.loans.find(x=>x.id===id);if(!l)return;
  copyText(utangMessage(l)).then(()=>toast('Reminder copied - paste it in Messenger/SMS')).catch(()=>toast('Could not copy','error'));
}

/* ── INCOME / LOAN SEARCH + FILTERS ── */
let incQ='',incType='',loanQ='',loanFilter='';
function setIncFilter(){incQ=(document.getElementById('inc-search')||{}).value||'';incType=(document.getElementById('inc-filter-type')||{}).value||'';renderIncome();}
function setLoanFilter(){loanQ=(document.getElementById('loan-search')||{}).value||'';loanFilter=(document.getElementById('loan-filter')||{}).value||'';renderLoans();}

/* ── ACCENT COLOR ── */
const ACCENT_PRESETS=[
  {name:'Lime',hex:null,c:'#a8e038'},
  {name:'Sky',hex:'#38b6f8'},
  {name:'Violet',hex:'#a78bfa'},
  {name:'Pink',hex:'#f472b6'},
  {name:'Orange',hex:'#fb923c'},
  {name:'Teal',hex:'#2dd4bf'},
  {name:'Red',hex:'#f87171'}
];
function _hex2hsl(h){
  const n=parseInt(h.slice(1),16),r=(n>>16&255)/255,g=(n>>8&255)/255,b=(n&255)/255;
  const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,d=mx-mn;
  let hh=0,ss=0;
  if(d){ss=d/(1-Math.abs(2*l-1));
    hh=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4;hh*=60;if(hh<0)hh+=360;}
  return [hh,ss,l];
}
function _hsl2rgb(h,s,l){
  const c=(1-Math.abs(2*l-1))*s,x=c*(1-Math.abs((h/60)%2-1)),m=l-c/2;
  const [r,g,b]=h<60?[c,x,0]:h<120?[x,c,0]:h<180?[0,c,x]:h<240?[0,x,c]:h<300?[x,0,c]:[c,0,x];
  return [r+m,g+m,b+m].map(v=>Math.round(v*255));
}
function _rgb2hex(a){return '#'+a.map(v=>v.toString(16).padStart(2,'0')).join('');}
/* The triad: the accent chosen in Appearance plus two colours 120deg either side of it on the colour wheel, matched in
   perceived lightness (OKLCH). Each keeps as much chroma as its hue allows, never more than the accent. Roles are fixed:
   accent = yours / progress, tri-b = calm (bills, owed to you), tri-c = careful (spent, overdue, over budget). */
function _s2l(c){c/=255;return c<=0.04045?c/12.92:Math.pow((c+0.055)/1.055,2.4);}
function _l2s(c){return c<=0.0031308?12.92*c:1.055*Math.pow(c,1/2.4)-0.055;}
function _hex2oklch(hex){
  const n=parseInt(hex.slice(1),16),r=_s2l(n>>16&255),g=_s2l(n>>8&255),b=_s2l(n&255);
  const l=Math.cbrt(0.4122214708*r+0.5363325363*g+0.0514459929*b),m=Math.cbrt(0.2119034982*r+0.6806995451*g+0.1073969566*b),s=Math.cbrt(0.0883024619*r+0.2817188376*g+0.6299787005*b);
  const L=0.2104542553*l+0.7936177850*m-0.0040720468*s,A=1.9779984951*l-2.4285922050*m+0.4505937099*s,B=0.0259040371*l+0.7827717662*m-0.8086757660*s;
  return [L,Math.hypot(A,B),(Math.atan2(B,A)*180/Math.PI+360)%360];
}
function _oklch2lin(L,C,h){
  const A=C*Math.cos(h*Math.PI/180),B=C*Math.sin(h*Math.PI/180);
  const l=Math.pow(L+0.3963377774*A+0.2158037573*B,3),m=Math.pow(L-0.1055613458*A-0.0638541728*B,3),s=Math.pow(L-0.0894841775*A-1.2914855480*B,3);
  return [4.0767416621*l-3.3077115913*m+0.2309699292*s,-1.2684380046*l+2.6097574011*m-0.3413193965*s,-0.0041960863*l-0.7034186147*m+1.7076147010*s];
}
function _maxChroma(L,h){let lo=0,hi=.4;for(let i=0;i<24;i++){const mid=(lo+hi)/2;if(_oklch2lin(L,mid,h).every(x=>x>=-1e-4&&x<=1+1e-4))lo=mid;else hi=mid;}return lo;}
function _oklch2rgb(L,C,h){return _oklch2lin(L,C,h).map(x=>Math.round(255*_l2s(Math.max(0,Math.min(1,x)))));}
const TRI_PROPS=['--tri-b','--tri-b-dim','--tri-b-hover','--tri-b-rgb','--on-b','--tri-c','--tri-c-dim','--tri-c-hover','--tri-c-rgb','--on-c'];
function applyTriad(accentHex){
  const st=document.body.style;
  TRI_PROPS.forEach(k=>st.removeProperty(k));
  if(!accentHex)return;                          // the stylesheet already holds the default (lime) triad
  const [L,C,h]=_hex2oklch(accentHex);
  [['b',120],['c',240]].forEach(function(p){
    const hh=(h+p[1])%360,cc=Math.min(C,_maxChroma(L,hh)*0.96);
    const base=_oklch2rgb(L,cc,hh),dim=_oklch2rgb(Math.max(L-.07,.2),cc,hh),hov=_oklch2rgb(Math.min(L+.05,.95),cc,hh);
    const lum=(0.2126*base[0]+0.7152*base[1]+0.0722*base[2])/255;
    st.setProperty('--tri-'+p[0],_rgb2hex(base));
    st.setProperty('--tri-'+p[0]+'-dim',_rgb2hex(dim));
    st.setProperty('--tri-'+p[0]+'-hover',_rgb2hex(hov));
    st.setProperty('--tri-'+p[0]+'-rgb',base.join(','));
    st.setProperty('--on-'+p[0],lum>.45?'#0b0f14':'#ffffff');
  });
}
function applyAccent(hex){
  const st=document.body.style;
  ['--accent','--accent-dim','--accent-hover','--accent-rgb','--accent-glow','--accent-bg','--on-accent'].forEach(k=>st.removeProperty(k));
  if(!hex){ applyTriad(null); syncThemeColor(); return; }
  const light=document.body.classList.contains('light');
  let [h,s,l]=_hex2hsl(hex);
  s=Math.max(s,.45);
  l=light?Math.min(l,.36):Math.min(Math.max(l,.58),.74);
  const main=_hsl2rgb(h,s,l),dim=_hsl2rgb(h,s,Math.max(l-.08,.15)),hov=_hsl2rgb(h,s,Math.min(l+.07,.85));
  const lum=(0.2126*main[0]+0.7152*main[1]+0.0722*main[2])/255;
  st.setProperty('--accent',_rgb2hex(main));
  st.setProperty('--accent-dim',_rgb2hex(dim));
  st.setProperty('--accent-hover',_rgb2hex(hov));
  st.setProperty('--accent-rgb',main.join(','));
  st.setProperty('--accent-glow','rgba('+main.join(',')+','+(light?.10:.12)+')');
  st.setProperty('--accent-bg','rgba('+main.join(',')+',.07)');
  st.setProperty('--on-accent',lum>.45?'#050605':'#ffffff');
  applyTriad(_rgb2hex(main));
  syncThemeColor();
}
/* The status bar colour must be exactly the page background (--bg) of the current theme, whatever accent is chosen. */
function syncThemeColor(){
  try{
    const meta=document.querySelector('meta[name="theme-color"]');if(!meta)return;
    const bg=getComputedStyle(document.body).getPropertyValue('--bg').trim();
    meta.setAttribute('content',bg||(document.body.classList.contains('light')?'#f6f2ea':'#0e0d0b'));
  }catch(e){}
}
function setAccent(hex){
  try{ if(hex)localStorage.setItem('mtAccent',hex); else localStorage.removeItem('mtAccent'); }catch(e){}
  applyAccent(hex);
  renderAccentSwatches();
}
/* Live update while the native color picker is open. It must NOT rebuild the swatches:
   replacing the <input type="color"> closes its popup, which made the picker "vanish" after one click.
   renderAccentSwatches() runs on `change` (picker closed) to tidy up the final state. */
function previewCustomAccent(inp){
  const hex=inp.value;
  try{ localStorage.setItem('mtAccent',hex); }catch(e){}
  applyAccent(hex);
  const lab=inp.closest('.swatch-custom');
  if(lab){ lab.style.setProperty('--sw-c',hex); lab.style.background=hex; lab.classList.add('sel'); }
  document.querySelectorAll('#accent-swatches .swatch:not(.swatch-custom)').forEach(b=>b.classList.remove('sel'));
  const lbl=document.getElementById('accent-label'); if(lbl)lbl.textContent='Custom';
}
function renderAccentSwatches(){
  const box=document.getElementById('accent-swatches');
  if(!box)return;
  let cur=null;try{cur=localStorage.getItem('mtAccent');}catch(e){}
  const isPreset=ACCENT_PRESETS.some(p=>p.hex===cur);
  box.innerHTML=ACCENT_PRESETS.map(p=>
    '<button type="button" class="swatch'+(p.hex===cur?' sel':'')+'" style="--sw-c:'+(p.hex||p.c)+'" title="'+p.name+'" aria-label="'+p.name+'" onclick="setAccent('+(p.hex?"'"+p.hex+"'":'null')+')"></button>'
  ).join('')+
  '<label class="swatch swatch-custom'+(cur&&!isPreset?' sel':'')+'" title="Pick any color"'+(cur&&!isPreset?' style="--sw-c:'+cur+';background:'+cur+'"':'')+'><input type="color" value="'+(cur||'#a8e038')+'" oninput="previewCustomAccent(this)" onchange="renderAccentSwatches()" aria-label="Pick a custom accent color"></label>';
  const lbl=document.getElementById('accent-label');
  if(lbl){const p=ACCENT_PRESETS.find(p=>p.hex===cur);lbl.textContent=!cur?'Lime':p?p.name:'Custom';}
}

/* ── THEME ── */
function toggleTheme(){
  document.body.classList.toggle('light');
  const on=document.body.classList.contains('light');
  const _tt=document.getElementById('theme-toggle');if(_tt)_tt.classList.toggle('on',on);
  const st=document.getElementById('theme-toggle-settings');
  if(st)st.classList.toggle('on',on);
  const lbl=document.getElementById('theme-label');
  if(lbl)lbl.textContent=on?'Light':'Dark';
  localStorage.setItem('mtTheme',on?'light':'dark');
  let _a=null;try{_a=localStorage.getItem('mtAccent');}catch(e){}
  applyAccent(_a);
}
function initTheme(){
  const t=localStorage.getItem('mtTheme');
  if(t!=='dark'){document.body.classList.add('light');['theme-toggle','theme-toggle-settings'].forEach(function(i){var e=document.getElementById(i);if(e)e.classList.add('on')});const _l=document.getElementById('theme-label');if(_l)_l.textContent='Light';}
  let a=null;try{a=localStorage.getItem('mtAccent');}catch(e){}
  applyAccent(a);
}

/* ── WORD FOR TODAY / MONEY TIP (alternates each time the splash opens) ── */
let verseTimer,verseProgTimer,verseProgVal=0,splashMode='verse',splashTip=null;
const VERSE_INTERVAL=30000;
function initSplash(){
  // Alternate: one visit shows a verse, the next shows a money tip.
  let last='';try{last=localStorage.getItem('finSplashMode')||'';}catch(e){}
  const mode=(last==='verse'&&window.FinLearn)?'tip':'verse';
  try{localStorage.setItem('finSplashMode',mode);}catch(e){}
  setSplashMode(mode,true);
  document.getElementById('splash-date').textContent=new Date().toLocaleDateString('en-PH',{weekday:'long',year:'numeric',month:'long',day:'numeric'});
}
function setSplashMode(m,instant){
  if(m==='tip'&&!window.FinLearn)m='verse';
  splashMode=m;
  const tv=document.getElementById('st-verse'),tt=document.getElementById('st-tip'),b=document.getElementById('verse-next-btn');
  if(tv){tv.classList.toggle('on',m==='verse');tv.setAttribute('aria-selected',m==='verse');}
  if(tt){tt.classList.toggle('on',m==='tip');tt.setAttribute('aria-selected',m==='tip');}
  if(b)b.textContent=m==='tip'?'↻ Another tip':'↻ Another verse';
  showSplashCard(instant);startVerseTimer();
}
function showSplashCard(instant){
  if(splashMode==='tip'&&window.FinLearn){splashTip=FinLearn.tipOfDay();showVerse({tip:1,text:splashTip.text,ref:splashTip.ref},instant);}
  else{splashTip=null;showVerse(pickVerse('finSeenSplashVerses',0.7),instant);}
}
function showVerse(v,instant){
  const vEl=document.getElementById('splash-verse'),rEl=document.getElementById('splash-ref'),lb=document.getElementById('splash-learn');
  if(!vEl||!rEl||!v)return;
  const set=()=>{
    if(v.tip){vEl.textContent=v.text;vEl.dataset.kind='tip';rEl.dataset.kind='tip';rEl.textContent=v.ref;}
    else{vEl.textContent='\u201C'+v.text+'\u201D';vEl.dataset.kind='verse';rEl.dataset.kind='verse';rEl.textContent=v.ref;}
    if(lb)lb.style.display=v.tip?'':'none';
    vEl.style.opacity='1';rEl.style.opacity='1';
  };
  if(instant)set();else{vEl.style.transition=rEl.style.transition='opacity .4s';vEl.style.opacity='0';rEl.style.opacity='0';setTimeout(set,350)}
  verseProgVal=0;const p=document.getElementById('verse-prog');if(p)p.style.width='0%';
}
function nextVerse(){showSplashCard(false);startVerseTimer();}
function splashLearnMore(){if(window.FinLearn)FinLearn.open(splashTip&&splashTip.lesson);}
function closeSplashNow(){const el=document.getElementById('welcome-splash');if(el&&el.style.display!=='none')closeSplash();}
function startVerseTimer(){
  clearTimeout(verseTimer);clearInterval(verseProgTimer);verseProgVal=0;
  // Cache element reference once — avoids a DOM query every 100ms
  var _vp=document.getElementById('verse-prog');
  if(_vp) _vp.style.width='0%';
  verseProgTimer=setInterval(()=>{verseProgVal+=100/(VERSE_INTERVAL/100);if(_vp)_vp.style.width=Math.min(verseProgVal,100)+'%'},100);
  verseTimer=setTimeout(nextVerse,VERSE_INTERVAL);
}

/* ── SWIPE TO DELETE (mobile) ── */
let swipeStart=null,swipeEl=null,swipeY=0;
document.addEventListener('touchstart',e=>{
  const entry=e.target.closest('.entry');
  if(!entry||e.target.closest('input,select,textarea,button'))return;
  swipeEl=entry;swipeStart=e.touches[0].clientX;swipeY=e.touches[0].clientY;
},{passive:true});
document.addEventListener('touchmove',e=>{
  if(!swipeEl||swipeStart===null)return;
  const dx=e.touches[0].clientX-swipeStart;
  const dy=e.touches[0].clientY-swipeY;
  if(Math.abs(dy)>Math.abs(dx))return; // vertical scroll, not a swipe
  if(dx<-10&&dx>-120){swipeEl.style.transform=`translateX(${dx}px)`;swipeEl.style.transition='none';}
},{passive:true});
document.addEventListener('touchend',e=>{
  if(!swipeEl||swipeStart===null)return;
  const dx=e.changedTouches[0].clientX-swipeStart;
  const dyEnd=e.changedTouches[0].clientY-swipeY;
  swipeEl.style.transition='transform .25s ease';
  if(dx<-80&&Math.abs(dx)>Math.abs(dyEnd)){
    // find delete button and click it
    const delBtn=swipeEl.querySelector('.btn-danger');
    swipeEl.style.transform='translateX(0)';
    if(delBtn){setTimeout(()=>delBtn.click(),50);}
  } else {swipeEl.style.transform='translateX(0)';}
  swipeEl=null;swipeStart=null;
},{passive:true});


/* ── TUTORIAL ── */
const TUTORIAL_SLIDES=[
  {
    icon:'💵',
    title:'Welcome to <span style="color:var(--accent)">FINUITY</span>',
    desc:'Your personal finance tracker - track income, expenses, wallets, loans, and savings goals all in one place.',
    tip:null
  },
  {
    icon:'👛',
    title:'Your <span style="color:var(--accent)">Wallets</span>',
    desc:'FINUITY tracks your balances across wallets like GCash, Maya, and Cash on Hand. Update them anytime from the <b>Balances</b> page.',
    tip:'💡 You can add or remove wallets in the Balances section.'
  },
  {
    icon:'💰',
    title:'Log Your <span style="color:var(--accent)">Income</span>',
    desc:'Head to <b>Income</b> to record your salary, bonuses, or any other earnings by month. This powers your dashboard charts.',
    tip:'💡 Add income for each month to see your financial trends.'
  },
  {
    icon:'🧾',
    title:'Track <span style="color:var(--accent)">Expenses</span>',
    desc:'Every time you spend, log it under <b>Expenses</b>. Choose a category, pick the wallet it came from, and your balance updates automatically.',
    tip:'💡 Mark recurring expenses (like subscriptions) so you get monthly reminders.'
  },
  {
    icon:'🤝',
    title:'Manage <span style="color:var(--accent)">Loans</span>',
    desc:'Track money you owe or are owed in <b>Loans</b>. Mark them settled when paid - and even link a loan payment to an expense.',
    tip:null
  },
  {
    icon:'🎯',
    title:'Set <span style="color:var(--accent)">Goals</span>',
    desc:'Create savings goals and track your progress. Set a monthly budget too \u2014 you\'ll get a visual indicator when you\'re getting close to the limit.',
    tip:'💡 Set a monthly budget in the Goals page to stay on track.'
  },
  {
    icon:'📤',
    title:'<span style="color:var(--accent)">Export</span> Your Data',
    desc:'Download CSV reports or a full HTML financial report anytime from the <b>Export</b> page. Back up your data regularly.',
    tip:'💡 Use the Backup feature in Settings so you never lose your data.'
  },
  {
    icon:'🚀',
    title:"You're all set!",
    desc:'Start by updating your wallet balances, then log your first income entry. Your dashboard will come alive as you add data.',
    tip:null,
    last:true
  }
];
let tutIdx=0;

function showTutorial(){
  tutIdx=0;
  document.getElementById('tutorial-overlay').style.display='flex';
  renderTutSlide();
}
function skipTutorial(){
  document.getElementById('tutorial-overlay').style.display='none';
  localStorage.setItem('mtTutDone','1');
  showSplash();
}
function tutNext(){
  if(tutIdx>=TUTORIAL_SLIDES.length-1){skipTutorial();return;}
  tutIdx++;
  renderTutSlide();
}
function tutDotJump(i){tutIdx=i;renderTutSlide();}
function renderTutSlide(){
  const s=TUTORIAL_SLIDES[tutIdx];
  const pct=((tutIdx+1)/TUTORIAL_SLIDES.length)*100;
  document.getElementById('tut-progress').style.width=pct+'%';
  document.getElementById('tut-next-btn').textContent=s.last?'Get Started':'Next →';
  // dots
  document.getElementById('tut-dots').innerHTML=TUTORIAL_SLIDES.map((_,i)=>
    `<div onclick="tutDotJump(${i})" style="width:${i===tutIdx?'18px':'6px'};height:6px;border-radius:99px;background:${i===tutIdx?'var(--accent)':'var(--muted2)'};cursor:pointer;transition:width .2s,background .2s"></div>`
  ).join('');
  // slide content
  const artIndex=(tutIdx===0||tutIdx===1||tutIdx===2)?1:(tutIdx===3||tutIdx===4)?2:3;
  const artTitle=['Manage your finances','Track your transactions','Save toward your goals'][artIndex-1];
  document.getElementById('tut-slides').innerHTML=`
    <div style="text-align:center;margin:-32px -32px 0;overflow:hidden">
      <div style="height:220px;background:#5faaa3;position:relative;overflow:hidden">
        <img src="./tutorial-${artIndex}.jpg" alt="${artTitle}" style="width:100%;height:100%;object-fit:cover;object-position:center;display:block" onerror="this.style.display='none'">
      </div>
      <div style="padding:24px 32px 8px">
        <div style="font-family:var(--font-d);font-size:21px;font-weight:700;margin-bottom:10px;line-height:1.3">${s.title}</div>
        <div style="font-size:14px;color:var(--muted);line-height:1.65;margin-bottom:${s.tip?'16px':'0'}">${s.desc}</div>
        ${s.tip?`<div style="background:var(--accent-bg);border:1px solid var(--accent-dim);border-radius:9px;padding:10px 14px;font-size:13px;color:var(--accent);text-align:left">${FinIcons.html(s.tip)}</div>`:''}
      </div>
    </div>`;
}


/* ── CUSTOM CONFIRM ── */
let _confirmResolve=null;
// dialog icons: callers still pass an emoji string; show it as a matching icon on a tinted plate
function confirmIcon(e){const n=(window.FinIcons&&FinIcons.map[String(e).replace(/\uFE0F/g,'')])||(window.FinIcons&&FinIcons.map[e])||'alert';
  const tone=/^(alert|trash|logout|unlock)$/.test(n)?(n==='alert'?' warn':' bad'):'';return '<div class="ic-plate'+tone+'" style="margin-bottom:0">'+FinIcons.ic(n)+'</div>';}
function mtConfirm(msg,icon='⚠️',okLabel='Confirm',okColor='var(--red)',opts){
  opts=opts||{};
  return new Promise(resolve=>{
    if(_confirmResolve){_confirmResolve(false);_confirmResolve=null;}
    _confirmResolve=resolve;
    document.getElementById('confirm-modal').style.display='flex';
    document.getElementById('confirm-icon').innerHTML=confirmIcon(icon);
    // opts.rawHtml: the caller passes trusted markup (a small form) instead of plain text.
    // Every call resets these, so ordinary confirms are unchanged.
    const m=document.getElementById('confirm-msg');
    if(opts.rawHtml){m.innerHTML=msg;m.style.textAlign='left';}else{m.textContent=msg;m.style.textAlign='';}
    const card=document.getElementById('confirm-card');if(card)card.style.maxWidth=opts.wide?'420px':'';
    document.getElementById('confirm-ok-btn').textContent=opts.confirmLabel||okLabel;
    document.getElementById('confirm-ok-btn').style.background=okColor;
    const cb=document.getElementById('confirm-cancel-btn');if(cb)cb.textContent=opts.cancelLabel||'Cancel';
    if(opts.rawHtml){setTimeout(()=>{const i=m.querySelector('input,select');if(i)try{i.focus({preventScroll:true})}catch(e){}},60);}
  });
}
function confirmResolve(val){
  document.getElementById('confirm-modal').style.display='none';
  if(_confirmResolve){_confirmResolve(val);_confirmResolve=null;}
}

/* ── CLOUD/LOCAL MERGE CHOICE ── */
let _mergeResolve=null;
function countEntries(s){
  return (s.income?.length||0)+(s.expenses?.length||0)+(s.loans?.length||0)+(s.goals?.length||0);
}
function showMergeChoice(remote,remoteUpdatedAt){
  return new Promise(resolve=>{
    _mergeResolve=resolve;
    const localCount=countEntries(state);
    const remoteCount=countEntries(remote);
    const remoteDate=remoteUpdatedAt?new Date(remoteUpdatedAt).toLocaleDateString('en-PH',{month:'short',day:'numeric',year:'numeric'}):'an earlier session';
    document.getElementById('merge-modal-detail').innerHTML=
      'This device has <strong>'+localCount+' entr'+(localCount===1?'y':'ies')+'</strong> saved locally. '+
      'This account\'s cloud copy has <strong>'+remoteCount+' entr'+(remoteCount===1?'y':'ies')+'</strong>, last synced '+esc(remoteDate)+'. '+
      'Pick which one to keep - the other copy will be overwritten.';
    document.getElementById('merge-modal').style.display='flex';
  });
}
function resolveMergeChoice(useRemote){
  document.getElementById('merge-modal').style.display='none';
  if(_mergeResolve){_mergeResolve(useRemote);_mergeResolve=null;}
}

/* ══ LEGAL: the Terms and Privacy text now lives in legal-data.js (one source for these screens and the public terms.html / privacy.html pages) ══ */
function legalHTML(tab){
  const title=tab==='terms'?'Terms of Use':'Privacy Policy';
  const head=`<p style="color:var(--muted);margin-bottom:14px"><b style="color:var(--text)">${title}</b><br>Version ${LEGAL_VERSION} · Last updated ${LEGAL_UPDATED}</p>`;
  return head+LEGAL_DOCS[tab].map((sec,i)=>`<p style="font-weight:700;margin-bottom:4px">${i+1}. ${sec[0]}</p><p style="margin-bottom:12px">${legalFill(sec[1])}</p>`).join('')+`<p style="margin:16px 0 0;padding-top:12px;border-top:1px dashed var(--border2);color:var(--muted);font-size:12px;text-align:center"> - End of ${title} - </p>`;
}
function legalTabStyle(btn,on,read){
  if(!btn)return;
  btn.style.background=on?'var(--accent)':'transparent';
  btn.style.color=on?'#080808':'var(--muted)';
  btn.textContent=(btn.dataset.label)+(read?' ✓':'');
}
/* viewer (login screen + Settings) */
let legalTab='terms';
function openLegal(tab){document.getElementById('legal-modal').style.display='flex';setLegalTab(tab||'terms');}
function closeLegal(){document.getElementById('legal-modal').style.display='none';}
function setLegalTab(t){
  legalTab=t;
  legalTabStyle(document.getElementById('legal-tab-terms'),t==='terms');
  legalTabStyle(document.getElementById('legal-tab-privacy'),t==='privacy');
  const b=document.getElementById('legal-body');b.innerHTML=legalHTML(t);b.scrollTop=0;
}
/* consent screen (must read both to the end) */
let termsTab='terms',termsRead={terms:false,privacy:false};
function setTermsTab(t){
  termsTab=t;
  const box=document.getElementById('terms-scroll');
  legalTabStyle(document.getElementById('terms-tab-terms'),t==='terms',termsRead.terms);
  legalTabStyle(document.getElementById('terms-tab-privacy'),t==='privacy',termsRead.privacy);
  box.innerHTML=legalHTML(t);box.scrollTop=0;
  box.onscroll=checkTermsScroll;
  setTimeout(checkTermsScroll,0);
}
function checkTermsScroll(){
  const box=document.getElementById('terms-scroll');
  if(box.scrollTop+box.clientHeight>=box.scrollHeight-8&&!termsRead[termsTab]){
    termsRead[termsTab]=true;
    legalTabStyle(document.getElementById('terms-tab-'+termsTab),true,true);
  }
  if(termsRead.terms&&termsRead.privacy){
    const chk=document.getElementById('terms-agree-check'),lbl=document.getElementById('terms-agree-label'),hint=document.getElementById('terms-scroll-hint');
    if(chk&&chk.disabled){chk.disabled=false;chk.style.cursor='pointer';if(lbl){lbl.style.opacity='1';lbl.style.cursor='pointer';}if(hint)hint.style.display='none';}
  }
}
function showTermsScreen(){
  document.getElementById('auth-overlay').style.display='flex';
  finAuthBootReveal();
  hideAllAuthScreens();
  document.getElementById('auth-terms').style.display='block';
  termsRead={terms:false,privacy:false};
  ['terms','privacy'].forEach(k=>{const b=document.getElementById('terms-tab-'+k);if(b)b.dataset.label=k==='terms'?'Terms of Use':'Privacy Policy';});
  const chk=document.getElementById('terms-agree-check'),btn=document.getElementById('terms-continue-btn'),lbl=document.getElementById('terms-agree-label'),hint=document.getElementById('terms-scroll-hint');
  if(chk){chk.checked=false;chk.disabled=true;chk.style.cursor='not-allowed';}
  if(btn)btn.disabled=true;
  if(lbl){lbl.style.opacity='.45';lbl.style.cursor='not-allowed';}
  if(hint)hint.style.display='flex';
  const err=document.getElementById('terms-error');if(err)err.textContent='';
  setTermsTab('terms');
}
function acceptTermsAndContinue(){
  const chk=document.getElementById('terms-agree-check'),err=document.getElementById('terms-error');
  if(!chk||chk.disabled){if(err)err.textContent='Please read both documents to the end first.';return;}
  if(!chk.checked){if(err)err.textContent='Please tick the box to confirm you agree before continuing.';return;}
  state.termsAccepted={accepted:true,version:LEGAL_VERSION,date:new Date().toISOString()};
  save();
  // Existing users re-accepting an updated version go straight back in; new users continue to profile setup.
  if(state.username){stateLoadedForUid=cloudUser?cloudUser.uid:null;handleAuthState(cloudUser);}else showOnboardingOrRegister();
}
/* Right to erasure: delete cloud data, the account, and the local copy */
async function deleteAccountAndData(){
  if(!cloudUser){toast('Not signed in','error');return;}
  const ok=await mtConfirm('This permanently deletes your account, your cloud data and everything on this device. It cannot be undone. Download a backup first if you want to keep a copy.','🗑️','Delete Everything','var(--red)');
  if(!ok)return;
  const u=cloudUser;
  clearTimeout(cloudSyncTimer);cloudPushPending=false;
  try{
    await fbDb.collection('users').doc(u.uid).delete();
    await u.delete();
  }catch(e){
    console.error(e);
    if(e.code==='auth/requires-recent-login'){toast('Cloud data removed. For security, sign out, sign back in, then tap Delete again to finish removing the account.','error');}
    else toast('Could not delete: '+authFriendlyError(e),'error');
    return;
  }
  sessionStorage.removeItem('mtUnlocked');stateLoadedForUid=null;
  Object.keys(state).forEach(k=>delete state[k]);Object.assign(state,defaultState());
  ['kwentadoV1','mtTutDone','mtGuestBannerDismissAt','mtGuestNudge3Shown','mtGuestRemindAt','mtMoneyTab','finCloudLinked','finBioCred','finPinLock'].forEach(k=>localStorage.removeItem(k));
  toast('Account and data deleted');
}

/* INIT */
document.getElementById('exp-date').value=today();
document.getElementById('topbar-date').textContent=new Date().toLocaleDateString('en-PH',{month:'short',day:'numeric',year:'numeric'});
populateYearDropdown();
initTheme();
onLoanTypeChange();
// Hide splash initially - auth flow controls when to show it
document.getElementById('welcome-splash').style.display='none';
// Lock immediately from the local copy: don't wait for Firebase/cloud before asking for the PIN.
if(state.pinHash&&!sessionStorage.getItem('mtUnlocked')){showPinScreen();}
document.documentElement.classList.remove('finlock');
scheduleRender();
updateSidebarUsername();
// Auth entry point is now driven entirely by fbAuth.onAuthStateChanged → handleAuthState()
// Recurring reminder: check if any recurring expenses haven't been logged this month
setTimeout(()=>whenAppReady(()=>{runInterestEngine();}),3000);
setTimeout(()=>whenAppReady(()=>{
  const now=new Date();
  const curMo=now.getMonth(),curYr=now.getFullYear();
  // Dedup by description: each unique recurring expense name is one template
  const recurringDescs=[...new Set(state.expenses.filter(e=>e.recurring).map(e=>e.desc))];
  const loggedDescs=new Set(state.expenses.filter(e=>{
    const d=ldate(e.date);
    return e.recurring&&!isNaN(d)&&d.getMonth()===curMo&&d.getFullYear()===curYr;
  }).map(e=>e.desc));
  const missing=recurringDescs.filter(desc=>!loggedDescs.has(desc));
  if(missing.length){
    toast('↺ '+missing.length+' recurring expense'+(missing.length>1?'s':'')+' not yet logged - go to Expenses');
    // One template (most recent) per missing description, so Fin can offer a direct "Log it" action.
    const items=missing.map(desc=>{
      const matches=state.expenses.filter(e=>e.recurring&&e.desc===desc);
      const t=matches[matches.length-1];
      return t?{desc,amount:t.amount,templateId:t.id}:null;
    }).filter(Boolean);
    if(items.length)window.dispatchEvent(new CustomEvent('fin:recurring-missing',{detail:{items}}));
  }
}),1800);

// Loan due-date reminder: check overdue or due-soon loans
setTimeout(()=>whenAppReady(()=>{
  const nowMs=new Date().setHours(0,0,0,0);
  const urgent=state.loans.filter(l=>{
    if(l.settled||!l.due)return false;
    const dueMs=ldate(l.due).setHours(0,0,0,0);
    return Math.round((dueMs-nowMs)/(1000*60*60*24))<=7;
  });
  const overdue=urgent.filter(l=>{const dueMs=ldate(l.due).setHours(0,0,0,0);return dueMs<nowMs;});
  const dueSoon=urgent.filter(l=>{const dueMs=ldate(l.due).setHours(0,0,0,0);return dueMs>=nowMs;});
  if(overdue.length)toast('⚠ '+overdue.length+' loan'+(overdue.length>1?'s':'')+' overdue - check Loans','error');
  else if(dueSoon.length)toast('⏰ '+dueSoon.length+' loan'+(dueSoon.length>1?'s':'')+' due soon - check Loans');
}),2600);

window.logRecurring = function(templateId){
  var id = parseInt(String(templateId), 10);
  var template = null;
  for(var i=0;i<state.expenses.length;i++){
    if(parseInt(String(state.expenses[i].id),10)===id){ template=state.expenses[i]; break; }
  }
  if(!template){ toast('Could not find expense template','error'); return; }
  var now=new Date(), cm=now.getMonth(), cy=now.getFullYear();
  var alreadyLogged=state.expenses.some(function(e){
    var d=ldate(e.date);
    return e.recurring && e.desc===template.desc && !isNaN(d) && d.getMonth()===cm && d.getFullYear()===cy;
  });
  if(alreadyLogged){ toast(template.desc+' already logged this month','error'); return; }
  var wallet=deductWalletBalance(template.source, template.amount);
  pushExpense({desc:template.desc, amount:template.amount, cat:template.cat, source:template.source, date:today(), note:template.note||'', recurring:true, recurringTemplateId:template.id});
  save(); renderAfterExpense();
  toast(template.desc+' logged ✓'+(wallet?' - '+wallet.label+' updated':''));
  window.dispatchEvent(new CustomEvent('fin:expense-logged',{detail:{desc:template.desc,amount:template.amount,cat:template.cat,source:template.source,recurring:true}}));
};


