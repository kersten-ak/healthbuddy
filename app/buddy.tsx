import {emptyProfile} from '@/lib/health'
'use client'
import {useEffect,useState,type ReactNode} from 'react'
import {LayoutDashboard,NotebookText,HeartPulse,Files,Plus,ChevronDown,Check,TriangleAlert,ScanBarcode,Settings2,History as Time,RotateCcw,Menu,X,Database,Utensils,Network,Leaf,Sparkles,ShieldCheck} from 'lucide-react'
import {type Data,type Reading,type Meal,type Scan,stamp,keys,unit,fmt,titles,showDay,readingsFor,totals,initials} from '@/lib/health'
import {type Screen,type Save,Home,DateBar,Dialog,History,Bars,MealList} from './ui'
import {Planner,ActivityForm} from './plan'
import {Discover} from './discover'
import {Plate} from './plate'
import {ProfileView,ReportView,HealthDialogs} from './profile'
import {MealDialog} from './meal'
import {Scanner,Result} from './scanner'
import {project,type Payment} from '@/lib/graph'

const nav=[['Overview',LayoutDashboard],['Food diary',NotebookText],['Health profile',HeartPulse],['Health records',Files]] as const
type Pop={name:string,arg?:any}
export default function Buddy({showPlus=false}:{showPlus?:boolean}){
 const [d,setData]=useState<Data|null>(null),[version,setVersion]=useState(0)
 const [storage,setStorage]=useState(''),[vision,setVision]=useState(false)
 const [billing,setBilling]=useState(false),[plus,setPlus]=useState(false)
 const [payments,setPayments]=useState<Payment[]>([])
 const [day,setDay]=useState(''),[tab,setTab]=useState('Overview'),[menu,setMenu]=useState(false)
 const [pop,setPop]=useState<Pop|null>(showPlus?{name:'plus'}:null),[busy,setBusy]=useState(false),[err,setErr]=useState(''),[toast,setToast]=useState('')
 const [loadError,fail]=useState('')
 useEffect(()=>{
  let live=true;const today=stamp();setDay(today)
  try{setData(JSON.parse(sessionStorage.getItem('healthbuddy.guest')||'null')||emptyProfile('Guest'));setStorage('This tab only')}catch{setData(emptyProfile('Guest'));setStorage('Temporary session')}
 },[])
 useEffect(()=>{if(toast){const id=setTimeout(()=>setToast(''),3200);return()=>clearTimeout(id)}},[toast])
 useEffect(()=>{const end=(e:KeyboardEvent)=>{if(e.key==='Escape')setMenu(false)};document.addEventListener('keydown',end);return()=>document.removeEventListener('keydown',end)},[])
 function open(name:string,arg?:any){
  setErr('');setMenu(false)
  if(nav.some(n=>n[0]===name)){setTab(name);setPop(null);window.scrollTo(0,0)}
  else setPop({name,arg})
 }
 function logout(){
  if(!confirm("Log out and erase this tab’s guest profile and all its logs?"))return
  if(storage==='This tab only'){
   try{sessionStorage.removeItem('healthbuddy.guest')}
   catch{alert("Could not clear guest data. Close this tab to end your session.");return}
  }
  location.reload()
 }
 function close(){if(!busy){setPop(null);setErr('')}}
 const save:Save=async(data,note='Changes saved')=>{
   if(busy)return false
   setBusy(true);setErr('')
   try{
    if(storage==='This tab only')sessionStorage.setItem('healthbuddy.guest',JSON.stringify(data))
    setData(data);setPop(null);if(note)setToast(note)
    return true
   }catch{setErr('Could not confirm the save. Reload and check the record before retrying.');return false}finally{setBusy(false)}
 }
 if(!d)return <main className="loading"><img src="./favicon.svg" alt="" width={52}/><h2>Health Buddy</h2><p>{loadError||'Opening your dashboard…'}</p>{loadError&&<button className="solid" onClick={()=>location.reload()}>Try again</button>}</main>
 const view={d,day,open},meals=d.meals.filter(m=>m.day===day),total=totals(meals),n=pop?.name,a=pop?.arg
 if(!d.consentedAt)return <main className="wrap setup"><section className="card stack">
 <img src="./favicon.svg" alt="" width={44}/><h1>Health Buddy</h1>
 <div className="hint">Guest entries stay in this tab until you log out. <a href="https://healthbuddy-kersten-ak.relaxedcoil32.chatgpt.site/" rel="noreferrer" target="_blank">Sign in with ChatGPT</a> to save new entries across devices. Guest entries won’t transfer.</div><p>Add your food habits, goals, and anything you want Health Buddy to consider in a food check. You can add measurements and health records after setup.</p>
 <fieldset disabled={busy}><HealthDialogs {...view} name="profile" arg={null} save={save}/></fieldset>
 {busy&&<p role="status">Saving profile…</p>}{err&&<p className="error" role="alert">{err}</p>}
 </section></main>
 const greeting=new Date().getHours()<12?'Good morning':new Date().getHours()<17?'Good afternoon':'Good evening'
 let body:ReactNode=null,heading=''
 if(n==='activity'){heading=a?'Edit activity':'Log exercise';body=<ActivityForm d={d} day={day} save={save} entry={a}/>}
 else if(n==='nutrition'){heading='Daily nutrition';body=<div className="stack"><p>{showDay(day)} · {meals.length} entries</p><Bars d={d} day={day} details/>{total.missing.length>0&&<div className="hint">Partial totals exclude missing values. {meals.filter(m=>keys.some(k=>m.food.facts[k]==null)).map(m=>m.food.name).join(', ')}.</div>}<button className="soft" onClick={()=>open('profile')}>Edit nutrition goals</button></div>}
 else if(n==='history'){heading='Scan history';body=<History d={d} open={open} all/>}
 else if(n==='add'){heading=a?.id?'Edit meal':'Log a meal';body=<MealDialog {...view} initial={a} save={save} vision={vision}/>}
 else if(n==='scan'){heading='Food scanner';body=<Scanner {...view} previous={a} save={save}/>}
 else if(n==='result'){heading='Product check';body=<Result {...view} scan={a}/>}
 else if(n==='graph'){heading='My knowledge graph';body=<Graph d={d} payments={payments} storage={storage}/>}
 else if(n){heading=({profile:'Edit health profile',measure:a?.id?'Edit measurement':'Add measurement',trend:a+' history',record:a?.id?'Edit health record':'Add health record'} as Record<string,string>)[n]||'Health profile'
 body=<HealthDialogs {...view} name={n} arg={a} save={save}/>}
 return <>
 <header><div className="wrap header">
 <button className="logo" onClick={()=>open('Overview')}><img src="./favicon.svg" alt="" width="38" height="38"/>Health Buddy</button>
 <nav>{nav.map(([name,Icon])=><button className={tab===name?'active':''} aria-current={tab===name?'page':undefined} onClick={()=>open(name)} key={name}><Icon/>{name}</button>)}</nav>
 <div className="person"><button className="upgrade" disabled={busy} onClick={logout}>Log out</button><button className="account" aria-expanded={menu} aria-label="Profile menu" onClick={()=>setMenu(!menu)}><span className="avatar">{initials(d.profile.name)}</span><span><b>{d.profile.name}</b><small>{plus?'Plus member':'Guest · This tab only'}</small></span><ChevronDown/></button>
 {menu&&<><button aria-label="Close menu" className="shield" onClick={()=>setMenu(false)}/><div className="menu"><a className="cloudLink" href="https://healthbuddy-kersten-ak.relaxedcoil32.chatgpt.site/" target="_blank" rel="noreferrer">Sign in with ChatGPT ↗<small>Guest entries stay in this tab.</small></a>
 <button onClick={()=>open('profile')}><Settings2/>Edit health profile</button>
 <button onClick={()=>open('history')}><Time/>Scan history</button>
 <button onClick={()=>open('graph')}><Network/>My knowledge graph</button>


 <small>{storage} · {vision?'Cloud help available':'On-device only'}</small></div></>}</div>
 </div></header>
 <main className="wrap">
 <div className="top"><h1>{tab==='Overview'?<>{greeting}, {d.profile.name.split(/\s+/)[0]}<span className="green">!</span></>:tab}</h1>
 <div className="tools">{(tab==='Overview'||tab==='Food diary')&&<DateBar day={day} setDay={setDay}/>}
 {tab==='Overview'?<button className="solid" onClick={()=>open('add')}><Plus/>Log meal</button>:tab==='Food diary'?<><button className="soft" onClick={()=>open('scan')}><ScanBarcode/>Scan</button><button className="solid" onClick={()=>open('add')}><Plus/>Log meal</button></>:tab==='Health profile'?<button className="solid" onClick={()=>open('measure')}><Plus/>Add measurement</button>:<button className="solid" onClick={()=>open('record')}><Plus/>Add health record</button>}</div></div>
 <div hidden={tab!=='Overview'}><Plate {...view} plus={plus}/></div>
 {tab==='Overview'?<><Discover {...view}/><Planner key={day} {...view} save={save} busy={busy}/>{!pop&&err&&<p className="error" role="alert">{err}</p>}<Home {...view}/></>:tab==='Food diary'?<div className="dash diary"><section className="card"><div className="row"><h2>Meals</h2><span className="muted">{fmt(total.facts.kcal)} kcal{total.missing.includes('kcal')?' · partial':''}</span></div><MealList meals={meals} open={open}/><button className="dashed" onClick={()=>open('add',{mode:'Recipe'})}><Plus/>Create recipe</button></section>
 <section className="card stack"><div className="row"><h2>Daily goals</h2><button className="link" onClick={()=>open('profile')}>Edit goals</button></div><Bars d={d} day={day} details/>{total.missing.length>0&&<small>Missing values are excluded from partial totals.</small>}</section>
 <section className="card"><div className="row"><h2>Saved recipes</h2><button className="link" onClick={()=>open('add',{mode:'Recipe'})}>New recipe</button></div>
 {d.recipes.length?d.recipes.map(f=><button key={f.id} className="line" onClick={()=>open('add',{food:f})}><div><b>{f.name}</b><small>{f.parts?.length} ingredients · {f.yield} servings</small></div><Plus/></button>):<p className="empty">Create a recipe to reuse it here.</p>}</section><section className="card"><div className="row"><h2>Recent scans</h2><button className="link" onClick={()=>open('history')}>View history</button></div><History d={d} open={open}/></section></div>:tab==='Health profile'?<ProfileView {...view}/>:<ReportView {...view}/>}
 <footer><span>Food checks are informational. Verify the product label.</span><button onClick={()=>open('graph')}><Database/>{storage}</button></footer>
 </main>
 {pop&&<Dialog key={n} name={heading} close={close} wide={n==='scan'||n==='add'||n==='graph'}><fieldset disabled={busy}>{body}</fieldset>{busy&&<p role="status">Saving…</p>}{err&&<p className="error" role="alert">{err}</p>}</Dialog>}
 {toast&&!pop&&<div className="toast" role="status"><Check/>{toast}</div>}
 </>
}
function Graph({d,payments,storage}:{d:Data,payments:Payment[],storage:string}){
 const graph=project(d,payments),[filter,set]=useState('All links')
 const label=(id:string)=>{if(id==='me')return d.profile.name
 const x=graph.nodes.find(n=>n.key===id)?.props
 return String(x?.name??(x?.type+' · '+x?.value+(x?.low?'/'+x.low:'')+' '+x?.unit))}
 return <div className="stack"><div className="hint">{storage==='Neo4j'?'Saved in Neo4j Aura.':'Guest session only.'} {graph.nodes.length+1} nodes · {graph.edges.length} relationships · {payments.length} verified payments.</div>
 <select value={filter} aria-label="Filter relationships" onChange={e=>set(e.target.value)}>{['All links',...new Set(graph.edges.map(e=>e.type))].map(x=><option key={x}>{x}</option>)}</select>
 <div className="connections">{graph.edges.filter(e=>filter==='All links'||e.type===filter).map((e,i)=><div key={i}><span>{label(e.from)}</span><code>{e.type}</code><span>{label(e.to)}</span></div>)}</div></div>
}

