
import React,{useEffect,useMemo,useState} from 'react';
import{createRoot}from'react-dom/client';
import{createClient}from'@supabase/supabase-js';
import{AreaChart,Area,XAxis,YAxis,Tooltip,ResponsiveContainer,PieChart,Pie,Cell}from'recharts';
import{Activity,ArrowDownToLine,ArrowUpFromLine,Bell,ChartNoAxesCombined,Cloud,Globe,LogOut,Moon,Plus,RefreshCw,Settings,Sun,Wallet,Trash2,Pencil,ShieldCheck}from'lucide-react';
import'./style.css';

const URL=import.meta.env.VITE_SUPABASE_URL,KEY=import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabase=URL&&KEY?createClient(URL,KEY):null;
const dict={
 en:{title:'Your wealth, clearly.',sub:'A private view of your investments across every device.',login:'Sign in / Create account',email:'Email',password:'Password',signIn:'Continue',signOut:'Sign out',overview:'Overview',holdings:'Holdings',history:'Transactions',settings:'Settings',add:'Add transaction',market:'Market value',cost:'Open cost basis',net:'Total P/L',realized:'Realized P/L',unrealized:'Unrealized P/L',symbol:'Symbol',name:'Asset name',kind:'Asset type',side:'Side',buy:'Buy',sell:'Sell',qty:'Quantity',price:'Unit price',fees:'Fees',date:'Date',note:'Note',save:'Save',cancel:'Cancel',asset:'Asset',avg:'Avg. cost',value:'Value',pl:'Unrealized P/L',actions:'Actions',refresh:'Refresh crypto prices',export:'Export CSV',import:'Import CSV',alerts:'Price alerts',target:'Target price',condition:'Condition',above:'Above or equal',below:'Below or equal',createAlert:'Create alert',currency:'Base currency',language:'Language',theme:'Theme',dark:'Dark',light:'Light',auto:'Auto-refresh',minutes:'minutes',api:'CoinMarketCap connection',sync:'Cloud sync active',local:'Cloud sync not configured',empty:'No transactions yet. Add your first trade.',delete:'Delete',edit:'Edit',backup:'Download backup',restore:'Restore backup',exchange:'Exchange CSV import',safe:'Read-only by design: never enter exchange withdrawal or trading permissions.',notice:'Use a server-side Edge Function for the CoinMarketCap key. Never expose a secret API key in browser code.',loginHint:'Your data is private to your account and syncs across signed-in devices.',best:'Best performer',worst:'Worst performer',saved:'Saved',badSell:'Not enough units to sell.',alertsEmpty:'No active alerts.',loading:'Loading…',markets:'Markets',searchCoins:'Search coins…',favorites:'Favorites',allCoins:'All coins',rank:'Rank',change24h:'24h change',marketCap:'Market cap',volume24h:'24h volume',refreshMarket:'Refresh market',noMarketResults:'No coins found.',marketLoading:'Loading market data…',marketError:'Could not load market data.'},
 ar:{title:'ثروتك، بوضوح.',sub:'عرض خاص لاستثماراتك من جميع أجهزتك.',login:'تسجيل الدخول / إنشاء حساب',email:'البريد الإلكتروني',password:'كلمة المرور',signIn:'متابعة',signOut:'تسجيل الخروج',overview:'نظرة عامة',holdings:'المحفظة',history:'العمليات',settings:'الإعدادات',add:'إضافة عملية',market:'القيمة السوقية',cost:'تكلفة الأصول المفتوحة',net:'صافي الربح والخسارة',realized:'الربح المحقق',unrealized:'الربح غير المحقق',symbol:'الرمز',name:'اسم الأصل',kind:'نوع الأصل',side:'العملية',buy:'شراء',sell:'بيع',qty:'الكمية',price:'سعر الوحدة',fees:'الرسوم',date:'التاريخ',note:'ملاحظة',save:'حفظ',cancel:'إلغاء',asset:'الأصل',avg:'متوسط التكلفة',value:'القيمة',pl:'ربح/خسارة غير محققة',actions:'إجراءات',refresh:'تحديث أسعار العملات',export:'تصدير CSV',import:'استيراد CSV',alerts:'تنبيهات الأسعار',target:'السعر المستهدف',condition:'الشرط',above:'أعلى من أو يساوي',below:'أقل من أو يساوي',createAlert:'إنشاء تنبيه',currency:'العملة المرجعية',language:'اللغة',theme:'المظهر',dark:'داكن',light:'فاتح',auto:'التحديث التلقائي',minutes:'دقائق',api:'اتصال CoinMarketCap',sync:'المزامنة السحابية نشطة',local:'لم يتم إعداد المزامنة',empty:'لا توجد عمليات بعد. أضف أول عملية.',delete:'حذف',edit:'تعديل',backup:'تنزيل نسخة احتياطية',restore:'استعادة نسخة احتياطية',exchange:'استيراد CSV من منصة تداول',safe:'مصمم للقراءة فقط: لا تدخل صلاحيات السحب أو التداول للمنصات.',notice:'يجب استخدام Edge Function على الخادم لحفظ مفتاح CoinMarketCap. لا تكشف المفتاح السري في المتصفح.',loginHint:'بياناتك خاصة بحسابك وتتم مزامنتها بين الأجهزة التي تسجل الدخول منها.',best:'أفضل أداء',worst:'أسوأ أداء',saved:'تم الحفظ',badSell:'الكمية المباعة أكبر من الرصيد.',alertsEmpty:'لا توجد تنبيهات نشطة.',loading:'جارٍ التحميل…',markets:'الأسواق',searchCoins:'ابحث عن عملة…',favorites:'المفضلة',allCoins:'كل العملات',rank:'الترتيب',change24h:'التغير خلال 24 ساعة',marketCap:'القيمة السوقية',volume24h:'حجم التداول 24 ساعة',refreshMarket:'تحديث السوق',noMarketResults:'لم يتم العثور على عملات.',marketLoading:'جارٍ تحميل بيانات السوق…',marketError:'تعذر تحميل بيانات السوق.'},
 de:{title:'Dein Vermögen. Im Blick.',sub:'Dein privates Investment-Dashboard auf all deinen Geräten.',login:'Anmelden / Konto erstellen',email:'E-Mail',password:'Passwort',signIn:'Weiter',signOut:'Abmelden',overview:'Übersicht',holdings:'Bestände',history:'Transaktionen',settings:'Einstellungen',add:'Transaktion hinzufügen',market:'Marktwert',cost:'Einstandswert Bestand',net:'Gewinn / Verlust gesamt',realized:'Realisierter G/V',unrealized:'Nicht realisierter G/V',symbol:'Symbol',name:'Name',kind:'Anlagetyp',side:'Typ',buy:'Kauf',sell:'Verkauf',qty:'Menge',price:'Stückpreis',fees:'Gebühren',date:'Datum',note:'Notiz',save:'Speichern',cancel:'Abbrechen',asset:'Anlage',avg:'Ø Kosten',value:'Wert',pl:'Nicht realisierter G/V',actions:'Aktionen',refresh:'Kryptokurse aktualisieren',export:'CSV exportieren',import:'CSV importieren',alerts:'Kursalarme',target:'Zielkurs',condition:'Bedingung',above:'Größer/gleich',below:'Kleiner/gleich',createAlert:'Alarm erstellen',currency:'Basiswährung',language:'Sprache',theme:'Darstellung',dark:'Dunkel',light:'Hell',auto:'Automatische Aktualisierung',minutes:'Minuten',api:'CoinMarketCap-Verbindung',sync:'Cloud-Synchronisierung aktiv',local:'Cloud-Sync nicht eingerichtet',empty:'Noch keine Transaktionen. Füge deinen ersten Trade hinzu.',delete:'Löschen',edit:'Bearbeiten',backup:'Backup herunterladen',restore:'Backup wiederherstellen',exchange:'Börsen-CSV importieren',safe:'Nur-Lese-Konzept: niemals Auszahlungs- oder Handelsrechte für Börsen verwenden.',notice:'Den CoinMarketCap-Schlüssel in einer serverseitigen Edge Function speichern, niemals im Browser.',loginHint:'Deine Daten sind privat und werden auf allen angemeldeten Geräten synchronisiert.',best:'Beste Anlage',worst:'Schlechteste Anlage',saved:'Gespeichert',badSell:'Verkaufsmenge übersteigt den Bestand.',alertsEmpty:'Keine aktiven Alarme.',loading:'Wird geladen…',markets:'Märkte',searchCoins:'Coins suchen…',favorites:'Favoriten',allCoins:'Alle Coins',rank:'Rang',change24h:'Änderung 24 Std.',marketCap:'Marktkapitalisierung',volume24h:'Volumen 24 Std.',refreshMarket:'Markt aktualisieren',noMarketResults:'Keine Coins gefunden.',marketLoading:'Marktdaten werden geladen…',marketError:'Marktdaten konnten nicht geladen werden.'}
};
const C=['#6759e8','#21a889','#f0a94b','#df637d','#4699d1','#9874c8'];
function App(){
 const [snapshotReady,setSnapshotReady]=useState(false);
 const [session,setSession]=useState(null),[authLoading,setAuthLoading]=useState(true),[rows,setRows]=useState([]),[prices,setPrices]=useState({}),[alerts,setAlerts]=useState([]),[lang,setLang]=useState(localStorage.getItem('it_lang')||'en'),[currency,setCurrency]=useState(localStorage.getItem('it_currency')||'USD'),[dark,setDark]=useState(localStorage.getItem('it_dark')==='1'),[form,setForm]=useState(null),[tab,setTab]=useState('overview'),[busy,setBusy]=useState(false),[notice,setNotice]=useState(''),[refreshMins,setRefreshMins]=useState(5),[marketCoins,setMarketCoins]=useState([]),[marketLoading,setMarketLoading]=useState(false),[marketError,setMarketError]=useState(''),[marketSearch,setMarketSearch]=useState(''),[marketMode,setMarketMode]=useState('all'),[favorites,setFavorites]=useState(()=>{try{return JSON.parse(localStorage.getItem('it_market_favorites')||'[]')}catch{return []}});
 const t=k=>dict[lang][k]||k;
 useEffect(()=>{document.documentElement.dir=lang==='ar'?'rtl':'ltr';document.documentElement.lang=lang;document.documentElement.dataset.theme=dark?'dark':'light';localStorage.setItem('it_lang',lang);localStorage.setItem('it_currency',currency);localStorage.setItem('it_dark',dark?'1':'0')},[lang,currency,dark]);
 useEffect(()=>{if(!supabase){setAuthLoading(false);return}supabase.auth.getSession().then(({data})=>{setSession(data.session);setAuthLoading(false)});const{data:{subscription}}=supabase.auth.onAuthStateChange((_e,s)=>setSession(s));return()=>subscription.unsubscribe()},[]);
 
async function load(){
 if(!session)return;
 setBusy(true);
 setSnapshotReady(false);

 const [tx,px,al]=await Promise.all([
  supabase.from('transactions').select('*').order('trade_date',{ascending:false}),
  supabase.from('asset_prices').select('*'),
  supabase.from('price_alerts').select('*').eq('active',true)
 ]);

 if(!tx.error)setRows(tx.data||[]);
 if(!px.error)setPrices(Object.fromEntries((px.data||[]).map(x=>[x.symbol,x.price])));
 if(!al.error)setAlerts(al.data||[]);

 setBusy(false);
 setSnapshotReady(!tx.error&&!px.error);
}
 useEffect(()=>{load()},[session]);
 useEffect(()=>{if(!session)return;const channel=supabase.channel('portfolio-'+session.user.id).on('postgres_changes',{event:'*',schema:'public',table:'transactions',filter:`user_id=eq.${session.user.id}`},load).on('postgres_changes',{event:'*',schema:'public',table:'asset_prices',filter:`user_id=eq.${session.user.id}`},load).subscribe();return()=>supabase.removeChannel(channel)},[session]);
 useEffect(()=>{if(!session)return;const id=setInterval(()=>refreshQuotes(false),refreshMins*60000);return()=>clearInterval(id)},[session,refreshMins]);
 
const holdings=useMemo(()=>{
 let m={};
 [...rows].sort((a,b)=>a.trade_date.localeCompare(b.trade_date)).forEach(x=>{
  let s=x.symbol;
  m[s]??={symbol:s,name:x.asset_name||s,kind:x.asset_type,qty:0,cost:0,realized:0};
  let a=m[s];
  if(x.side==='buy'){
   a.qty+=Number(x.quantity);
   a.cost+=Number(x.quantity)*Number(x.unit_price)+Number(x.fees);
  }else{
   let avg=a.qty?a.cost/a.qty:0;
   a.realized+=Number(x.quantity)*Number(x.unit_price)-Number(x.fees)-avg*Number(x.quantity);
   a.cost-=avg*Number(x.quantity);
   a.qty-=Number(x.quantity);
  }
 });
 return Object.values(m).filter(a=>a.qty>1e-10).map(a=>({...a,avg:a.cost/a.qty,price:Number(prices[a.symbol]??a.cost/a.qty),value:a.qty*Number(prices[a.symbol]??a.cost/a.qty),unreal:a.qty*Number(prices[a.symbol]??a.cost/a.qty)-a.cost}));
},[rows,prices]);

const salesReport=useMemo(()=>{
 let ledger={};
 let total=0;

 [...rows].sort((a,b)=>
  a.trade_date.localeCompare(b.trade_date)||
  String(a.created_at||'').localeCompare(String(b.created_at||''))
 ).forEach(x=>{
  let s=x.symbol;
  ledger[s]??={
   symbol:s,
   name:x.asset_name||s,
   sales:[],
   realized:0,
   qty:0,
   cost:0
  };

  let a=ledger[s];

  if(x.side==='buy'){
   a.qty+=Number(x.quantity);
   a.cost+=Number(x.quantity)*Number(x.unit_price)+Number(x.fees);
  }else{
   let avg=a.qty?a.cost/a.qty:0;
   let costBasis=avg*Number(x.quantity);
   let netProceeds=Number(x.quantity)*Number(x.unit_price)-Number(x.fees);
   let profit=netProceeds-costBasis;

   a.sales.push({
    ...x,
    averageCost:avg,
    costBasis,
    netProceeds,
    realizedPL:profit
   });

   a.realized+=profit;
   total+=profit;

   a.cost-=costBasis;
   a.qty-=Number(x.quantity);
  }
 });

 return {
  groups:Object.values(ledger).filter(a=>a.sales.length>0),
  total
 };
},[rows]);

const totalCost=holdings.reduce((s,a)=>s+a.cost,0),
 market=holdings.reduce((s,a)=>s+a.value,0),
 unreal=market-totalCost,
 realized=salesReport.total,
 net=unreal+realized;
 const money=n=>new Intl.NumberFormat(lang==='ar'?'ar-SA':lang==='de'?'de-DE':'en-US',{style:'currency',currency,maximumFractionDigits:2}).format(n||0);
 async function saveSnapshot(){
 if(!session||!snapshotReady)return;

 const d=new Date();
 const snapshotDate=[
  d.getFullYear(),
  String(d.getMonth()+1).padStart(2,'0'),
  String(d.getDate()).padStart(2,'0')
 ].join('-');

 const {error}=await supabase
  .from('portfolio_snapshots')
  .upsert({
   user_id:session.user.id,
   snapshot_date:snapshotDate,
   currency,
   market_value:market,
   cost_basis:totalCost,
   realized_pl:realized,
   unrealized_pl:unreal,
   total_pl:net,
   updated_at:new Date().toISOString()
  },{onConflict:'user_id,snapshot_date,currency'});

 if(error)console.error('Snapshot save error:',error);
}
 useEffect(()=>{
 if(snapshotReady&&session){
  saveSnapshot();
 }
},[snapshotReady,session,currency,market,totalCost,realized,unreal,net]);
  const marketPrice=n=>new Intl.NumberFormat(lang==='ar'?'ar-SA':lang==='de'?'de-DE':'en-US',{style:'currency',currency,maximumFractionDigits:8}).format(Number(n)||0);
 const notify=s=>{setNotice(s);setTimeout(()=>setNotice(''),3000)};
 async function saveTrade(e){e.preventDefault();let f=new FormData(e.currentTarget),x=Object.fromEntries(f.entries());
delete x.id;x.quantity=Number(x.quantity);x.unit_price=Number(x.unit_price);x.fees=Number(x.fees||0);x.symbol=x.symbol.toUpperCase().trim();x.asset_name=x.asset_name||x.symbol;if(x.side==='sell'){let h=holdings.find(a=>a.symbol===x.symbol);let prior=(h?.qty||0)+(form?.side==='sell'&&form.symbol===x.symbol?form.quantity:0)-(form?.side==='buy'&&form.symbol===x.symbol?form.quantity:0);if(x.quantity>prior+1e-9){notify(t('badSell'));return}}x.user_id=session.user.id;let q=form?.id?supabase.from('transactions').update(x).eq('id',form.id):supabase.from('transactions').insert(x);let{error}=await q;if(error)notify(error.message);else{setForm(null);await load();notify(t('saved'))}}
 async function removeTrade(id){if(!confirm(t('delete')+'?'))return;await supabase.from('transactions').delete().eq('id',id);load()}
 async function updatePrice(symbol){let v=prompt(t('price')+' '+symbol,prices[symbol]||'');if(v===null||!Number.isFinite(Number(v))||Number(v)<0)return;await supabase.from('asset_prices').upsert({user_id:session.user.id,symbol,price:Number(v),updated_at:new Date().toISOString()},{onConflict:'user_id,symbol'});load()}
 async function refreshQuotes(show=true){if(!session)return;let{data,error}=await supabase.functions.invoke('crypto-quotes',{body:{symbols:holdings.filter(x=>x.kind==='crypto').map(x=>x.symbol),currency}});if(error||!data?.data){if(show)notify(error?.message||'Quote update failed');return}for(let [symbol,p] of Object.entries(data.data)){await supabase.from('asset_prices').upsert({user_id:session.user.id,symbol,price:p,updated_at:new Date().toISOString()},{onConflict:'user_id,symbol'})}await load();if(show)notify('Crypto quotes updated')}
 async function loadMarket(showError=true){
  if(!session)return;
  setMarketLoading(true);setMarketError('');
  let{data,error}=await supabase.functions.invoke('crypto-quotes',{body:{action:'market',currency,limit:100}});
  if(error||!Array.isArray(data?.data)){
   let message=error?.message||data?.error||t('marketError');
   setMarketError(message);
   if(showError)notify(message);
  }else setMarketCoins(data.data);
  setMarketLoading(false);
 }
 function toggleFavorite(symbol){
  setFavorites(current=>{
   let next=current.includes(symbol)?current.filter(x=>x!==symbol):[...current,symbol];
   localStorage.setItem('it_market_favorites',JSON.stringify(next));
   return next;
  });
 }
 useEffect(()=>{
  if(tab!=='markets'||!session)return;
  loadMarket(false);
  const id=setInterval(()=>loadMarket(false),refreshMins*60000);
  return()=>clearInterval(id);
 },[tab,session,currency,refreshMins]);
 const visibleMarketCoins=marketCoins.filter(coin=>{
  let q=marketSearch.trim().toLowerCase();
  let matches=!q||String(coin.name).toLowerCase().includes(q)||String(coin.symbol).toLowerCase().includes(q);
  return matches&&(marketMode==='all'||favorites.includes(coin.symbol));
 });
 async function addAlert(e){e.preventDefault();let f=new FormData(e.currentTarget);let{error}=await supabase.from('price_alerts').insert({user_id:session.user.id,symbol:String(f.get('symbol')).toUpperCase(),target_price:Number(f.get('target')),direction:f.get('direction'),active:true});if(error)notify(error.message);else{load();notify(t('saved'))}}
 function exportCSV(){let cols=['trade_date','asset_type','symbol','asset_name','side','quantity','unit_price','fees','note'];let csv=[cols.join(','),...rows.map(r=>cols.map(k=>'"'+String(r[k]??'').replaceAll('"','""')+'"').join(','))].join('\r\n');let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv'}));a.download='investtrack-backup.csv';a.click();URL.revokeObjectURL(a.href)}
 async function importCSV(e){let file=e.target.files[0];if(!file)return;let lines=(await file.text()).replace(/^\uFEFF/,'').split(/\r?\n/).filter(Boolean);let parse=l=>{let out=[],s='',q=false;for(let i=0;i<l.length;i++){let c=l[i];if(c==='"'&&l[i+1]==='"'){s+='"';i++}else if(c==='"')q=!q;else if(c===','&&!q){out.push(s);s=''}else s+=c}out.push(s);return out};let keys=parse(lines.shift());let batch=[];for(let line of lines){let o=Object.fromEntries(keys.map((k,i)=>[k,parse(line)[i]]));if(o.symbol&&['buy','sell'].includes(o.side))batch.push({user_id:session.user.id,trade_date:o.trade_date||new Date().toISOString().slice(0,10),asset_type:o.asset_type||'crypto',symbol:o.symbol.toUpperCase(),asset_name:o.asset_name||o.symbol,side:o.side,quantity:Number(o.quantity),unit_price:Number(o.unit_price),fees:Number(o.fees||0),note:o.note||''})}if(batch.length){let{error}=await supabase.from('transactions').insert(batch);notify(error?.message||'Imported '+batch.length);load()}e.target.value=''}
 if(!supabase)return <main className="setup"><h1>InvestTrack Pro</h1><p>Supabase setup is required to enable secure multi-device accounts.</p><p>Create a Supabase project, run <code>supabase/schema.sql</code>, then copy <code>.env.example</code> to <code>.env</code> and fill in the project URL and anon key.</p></main>;
 if(authLoading)return <main className="setup">{t('loading')}</main>;
 if(!session)return <main className="login"><div className="brand"><div className="logo">↗</div><b>InvestTrack Pro</b></div><h1>{t('login')}</h1><p>{t('loginHint')}</p><form onSubmit={async e=>{e.preventDefault();let f=new FormData(e.currentTarget);let{error}=await supabase.auth.signInWithPassword({email:f.get('email'),password:f.get('password')});if(error){let r=await supabase.auth.signUp({email:f.get('email'),password:f.get('password')});if(r.error)notify(r.error.message);else notify('Account created. Check your email if confirmation is enabled.')}}}><label>{t('email')}<input name="email" type="email" required/></label><label>{t('password')}<input name="password" type="password" minLength="8" required/></label><button>{t('signIn')}</button></form><div className="switch"><select value={lang} onChange={e=>setLang(e.target.value)}><option value="ar">العربية</option><option value="en">English</option><option value="de">Deutsch</option></select></div>{notice&&<p>{notice}</p>}</main>;
 return <><header className="top"><div className="brand"><div className="logo">↗</div><b>InvestTrack Pro</b><span className="sync"><Cloud size={14}/>{t('sync')}</span></div><div className="tools"><select value={lang} onChange={e=>setLang(e.target.value)}><option value="ar">العربية</option><option value="en">English</option><option value="de">Deutsch</option></select><select value={currency} onChange={e=>setCurrency(e.target.value)}>{['USD','EUR','SAR','GBP','CHF','AED','CAD','JPY'].map(x=><option>{x}</option>)}</select><button className="iconbtn" onClick={()=>setDark(!dark)}>{dark?<Sun/>:<Moon/>}</button><button className="iconbtn" onClick={()=>supabase.auth.signOut()}><LogOut/></button></div></header>
 <main className="shell"><div className="intro"><div><h1>{t('title')}</h1><p>{t('sub')}</p></div><button onClick={()=>setForm({})}><Plus size={17}/>{t('add')}</button></div>
 <nav>{[['overview',Activity],['holdings',Wallet],['markets',Globe],['history',ChartNoAxesCombined],['settings',Settings]].map(([k,Icon])=><button className={tab===k?'selected':''} onClick={()=>setTab(k)}><Icon size={16}/>{t(k)}</button>)}</nav>
 {tab==='overview'&&<><section className="metrics"><Metric label={t('market')} value={money(market)}/><Metric label={t('cost')} value={money(totalCost)}/><Metric label={t('net')} value={money(net)} tone={net>=0?'up':'down'} onClick={()=>setTab('sales-details')}/><Metric label={t('realized')} value={money(realized)} tone={realized>=0?'up':'down'}/></section><section className="charts"><article className="panel"><h3>{t('holdings')}</h3><div className="chart"><ResponsiveContainer><PieChart><Pie data={holdings} dataKey="value" nameKey="symbol" innerRadius="58%" outerRadius="84%">{holdings.map((x,i)=><Cell fill={C[i%C.length]}/>)}</Pie><Tooltip formatter={v=>money(v)}/></PieChart></ResponsiveContainer></div><div className="legend">{holdings.map((a,i)=><span><i style={{background:C[i%C.length]}}/>{a.symbol}</span>)}</div></article><article className="panel"><h3>{t('unrealized')}</h3><div className="bigpl"><strong className={unreal>=0?'up':'down'}>{money(unreal)}</strong><small>{totalCost?((unreal/totalCost)*100).toFixed(2):'0.00'}%</small></div><p className="muted">{t('notice')}</p></article></section><section className="panel"><div className="rowhead"><h3>{t('holdings')}</h3><button className="soft" onClick={()=>refreshQuotes(true)}><RefreshCw size={15}/>{t('refresh')}</button></div><Holdings items={holdings} money={money} edit={updatePrice} t={t}/></section></>}
 {tab==='markets'&&<section className="panel market-panel">
  <div className="rowhead market-heading">
   <div><h2>{t('markets')}</h2><p className="muted">{lang==='ar'?'أسعار العملات الرقمية مرتبة حسب القيمة السوقية':'Cryptocurrency prices ranked by market capitalization'}</p></div>
   <button className="soft" onClick={()=>loadMarket(true)} disabled={marketLoading}><RefreshCw size={15}/>{t('refreshMarket')}</button>
  </div>
  <div className="market-controls">
   <input value={marketSearch} onChange={e=>setMarketSearch(e.target.value)} placeholder={t('searchCoins')}/>
   <div className="market-tabs">
    <button className={marketMode==='all'?'selected':''} onClick={()=>setMarketMode('all')}>{t('allCoins')}</button>
    <button className={marketMode==='favorites'?'selected':''} onClick={()=>setMarketMode('favorites')}>{t('favorites')} ({favorites.length})</button>
   </div>
  </div>
  {marketLoading&&!marketCoins.length?<p className="empty">{t('marketLoading')}</p>:
   marketError&&!marketCoins.length?<div className="market-error"><p>{marketError}</p><button onClick={()=>loadMarket(true)}>{t('refreshMarket')}</button></div>:
   visibleMarketCoins.length===0?<p className="empty">{t('noMarketResults')}</p>:
   <div className="tablewrap"><table className="market-table"><thead><tr>
    <th>{t('rank')}</th><th>{t('asset')}</th><th>{t('price')}</th><th>{t('change24h')}</th><th>{t('marketCap')}</th><th>{t('volume24h')}</th><th>{t('favorites')}</th>
   </tr></thead><tbody>{visibleMarketCoins.map(coin=><tr key={coin.id||coin.symbol}>
    <td>#{coin.rank}</td>
    <td><div className="market-coin">{coin.logo?<img src={coin.logo} alt="" loading="lazy"/>:<span className="coin-placeholder">{String(coin.symbol||'?').slice(0,1)}</span>}<span><b>{coin.name}</b><small>{coin.symbol}</small></span></div></td>
    <td className="market-price">{marketPrice(coin.price)}</td>
    <td className={Number(coin.percent_change_24h)>=0?'up':'down'}>{Number(coin.percent_change_24h)>=0?'+':''}{Number(coin.percent_change_24h||0).toFixed(2)}%</td>
    <td>{money(coin.market_cap)}</td><td>{money(coin.volume_24h)}</td>
    <td><button className={`favorite-btn ${favorites.includes(coin.symbol)?'is-favorite':''}`} onClick={()=>toggleFavorite(coin.symbol)} aria-label={t('favorites')}>{favorites.includes(coin.symbol)?'★':'☆'}</button></td>
   </tr>)}</tbody></table></div>}
  <p className="market-footnote">{lang==='ar'?'البيانات مقدمة من CoinMarketCap. قد تتأخر الأسعار قليلاً.':'Market data provided by CoinMarketCap. Prices may be delayed.'}</p>
 </section>}
 {tab==='sales-details'&&<section className="panel">
<div className="rowhead">
<h2>{lang==='ar'?'تفاصيل المبيعات':lang==='de'?'Verkaufsdetails':'Sales Details'}</h2>
<button className="soft" onClick={()=>setTab('overview')}>{lang==='ar'?'رجوع':lang==='de'?'Zurück':'Back'}</button>
</div>
{salesReport.groups.length===0?
<p className="muted">{lang==='ar'?'لا توجد عمليات بيع حتى الآن':lang==='de'?'Noch keine Verkäufe':'No sales yet'}</p>:
salesReport.groups.map(group=><div className="sale-group" key={group.symbol}>
<h3>{group.symbol} — {group.asset_name||group.symbol}</h3>
<p>{lang==='ar'?'صافي الربح والخسارة':'Net P/L'}: <b className={group.realized>=0?'up':'down'}>{money(group.realized)}</b></p>
<div className="tablewrap"><table>
<thead><tr>
<th>{lang==='ar'?'التاريخ':lang==='de'?'Datum':'Date'}</th>
<th>{lang==='ar'?'الكمية':lang==='de'?'Menge':'Quantity'}</th>
<th>{lang==='ar'?'متوسط التكلفة':lang==='de'?'Ø Kosten':'Avg Cost'}</th>
<th>{lang==='ar'?'سعر البيع':lang==='de'?'Verkaufspreis':'Sell Price'}</th>
<th>{lang==='ar'?'إجمالي البيع':lang==='de'?'Verkauf gesamt':'Gross Sale'}</th>
<th>{lang==='ar'?'تكلفة الكمية':lang==='de'?'Einstandskosten':'Cost Basis'}</th>
<th>{lang==='ar'?'الرسوم':lang==='de'?'Gebühren':'Fees'}</th>
<th>{lang==='ar'?'الربح/الخسارة':lang==='de'?'Gewinn/Verlust':'P/L'}</th>
</tr></thead>
<tbody>{group.sales.map((sale,i)=><tr key={sale.id||i}>
<td>{sale.trade_date}</td>
<td>{sale.quantity}</td>
<td>{money(sale.averageCost)}</td>
<td>{money(sale.unit_price)}</td>
<td>{money(Number(sale.quantity)*Number(sale.unit_price))}</td>
<td>{money(sale.costBasis)}</td>
<td>{money(sale.fees)}</td>
<td className={sale.realizedPL>=0?'up':'down'}>{money(sale.realizedPL)}</td>
</tr>)}</tbody>
</table></div></div>)}
</section>}
{tab==='holdings'&&<section className="panel"><div className="rowhead"><h3>{t('holdings')}</h3><button onClick={()=>setForm({})}><Plus size={15}/>{t('add')}</button></div><Holdings items={holdings} money={money} edit={updatePrice} t={t}/></section>}
 {tab==='history'&&<section className="panel"><div className="rowhead"><h3>{t('history')}</h3><button onClick={()=>setForm({})}><Plus size={15}/>{t('add')}</button></div><div className="tablewrap"><table><thead><tr>{['date','symbol','side','qty','price','fees','actions'].map(k=><th>{t(k)}</th>)}</tr></thead><tbody>{rows.map(x=><tr><td>{x.trade_date}</td><td>{x.symbol}</td><td>{t(x.side)}</td><td>{x.quantity}</td><td>{money(x.unit_price)}</td><td>{money(x.fees)}</td><td><button className="textbtn" onClick={()=>setForm(x)}><Pencil size={14}/></button><button className="textbtn danger" onClick={()=>removeTrade(x.id)}><Trash2 size={14}/></button></td></tr>)}</tbody></table>{!rows.length&&<p className="empty">{t('empty')}</p>}</div></section>}
 {tab==='settings'&&<section className="panel settings"><h3>{t('settings')}</h3><div className="settingrow"><label>{t('currency')}</label><select value={currency} onChange={e=>setCurrency(e.target.value)}>{['USD','EUR','SAR','GBP','CHF','AED','CAD','JPY'].map(x=><option>{x}</option>)}</select></div><div className="settingrow"><label>{t('language')}</label><select value={lang} onChange={e=>setLang(e.target.value)}><option value="ar">العربية</option><option value="en">English</option><option value="de">Deutsch</option></select></div><div className="settingrow"><label>{t('auto')}</label><select value={refreshMins} onChange={e=>setRefreshMins(Number(e.target.value))}><option value="1">1</option><option value="5">5</option><option value="15">15</option><option value="60">60</option></select></div><div className="settingrow"><label>{t('theme')}</label><button className="soft" onClick={()=>setDark(!dark)}>{dark?t('dark'):t('light')}</button></div><div className="settingrow"><label>{t('api')}</label><button className="soft" onClick={()=>refreshQuotes(true)}>{t('refresh')}</button></div><p className="muted">{t('notice')}</p><hr/><h3>{t('alerts')}</h3><form className="alertform" onSubmit={addAlert}><select name="symbol" required>{holdings.map(a=><option>{a.symbol}</option>)}</select><input name="target" type="number" step="any" min="0" placeholder={t('target')} required/><select name="direction"><option value="above">{t('above')}</option><option value="below">{t('below')}</option></select><button>{t('createAlert')}</button></form>{alerts.length?alerts.map(a=><p>{a.symbol} · {a.direction} · {money(a.target_price)}</p>):<p className="muted">{t('alertsEmpty')}</p>}<hr/><div className="backup"><button className="soft" onClick={exportCSV}><ArrowDownToLine size={15}/>{t('backup')}</button><label className="filebtn"><ArrowUpFromLine size={15}/>{t('restore')}<input type="file" accept=".csv,text/csv" onChange={importCSV}/></label><label className="filebtn"><ArrowUpFromLine size={15}/>{t('exchange')}<input type="file" accept=".csv,text/csv" onChange={importCSV}/></label></div><p className="muted">{t('safe')}</p></section>}
 {form&&<div className="overlay"><form className="dialog" onSubmit={saveTrade}><div className="rowhead"><h2>{t(form.id?'edit':'add')}</h2><button type="button" className="textbtn" onClick={()=>setForm(null)}>✕</button></div><label>{t('kind')}<select name="asset_type" defaultValue={form.asset_type||'crypto'}><option value="crypto">Crypto</option><option value="stock">Stock</option><option value="fund">ETF / Fund</option><option value="other">Other</option></select></label><label>{t('symbol')}<input name="symbol" defaultValue={form.symbol||''} required/></label><label>{t('name')}<input name="asset_name" defaultValue={form.asset_name||''}/></label><label>{t('side')}<select name="side" defaultValue={form.side||'buy'}><option value="buy">{t('buy')}</option><option value="sell">{t('sell')}</option></select></label><label>{t('qty')}<input name="quantity" type="number" step="any" min="0.00000001" defaultValue={form.quantity||''} required/></label><label>{t('price')}<input name="unit_price" type="number" step="any" min="0" defaultValue={form.unit_price||''} required/></label><label>{t('fees')}<input name="fees" type="number" step="any" min="0" defaultValue={form.fees||0}/></label><label>{t('date')}<input name="trade_date" type="date" defaultValue={form.trade_date||new Date().toISOString().slice(0,10)} required/></label><label>{t('note')}<input name="note" defaultValue={form.note||''}/></label><input type="hidden" name="id" value={form.id||''}/><div className="buttons"><button type="button" className="soft" onClick={()=>setForm(null)}>{t('cancel')}</button><button>{t('save')}</button></div></form></div>}
 {notice&&<div className="toast">{notice}</div>}</main></>}
function Metric({label,value,tone,onClick}){
 return (
  <article
   className={`metric ${onClick?'metric-clickable':''}`}
   onClick={onClick}
   onKeyDown={onClick?(e)=>{
    if(e.key==='Enter'||e.key===' '){
     e.preventDefault();
     onClick();
    }
   }:undefined}
   role={onClick?'button':undefined}
   tabIndex={onClick?0:undefined}
  >
   <span>{label}</span>
   <b className={tone||''}>{value}</b>
  </article>
 );
}
function Holdings({items,money,edit,t}){return <div className="tablewrap"><table><thead><tr>{['asset','qty','avg','price','value','pl'].map(k=><th>{t(k)}</th>)}</tr></thead><tbody>{items.map(a=><tr><td><b>{a.name}</b><small>{a.symbol} · {a.kind}</small></td><td>{a.qty.toLocaleString(undefined,{maximumFractionDigits:8})}</td><td>{money(a.avg)}</td><td><button className="pricebtn" onClick={()=>edit(a.symbol)}>{money(a.price)} ✎</button></td><td>{money(a.value)}</td><td className={a.unreal>=0?'up':'down'}>{money(a.unreal)}</td></tr>)}</tbody></table>{!items.length&&<p className="empty">{t('empty')}</p>}</div>}
createRoot(document.getElementById('root')).render(<App/>);
