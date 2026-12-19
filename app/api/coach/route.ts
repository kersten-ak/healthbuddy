import {env} from 'cloudflare:workers'
import {ask} from '@/lib/coach'
import {owner,json,sameSite} from '@/lib/server'

export async function POST(request:Request){
 const user=await owner()
 if(!user||!sameSite(request))return json({error:'Sign in to ask for help.'},403)
 if(!request.headers.get('content-type')?.startsWith('application/json')||Number(request.headers.get('content-length'))>25000)return json({error:'Invalid request.'},400)
 const db=env.DB!
 await db.prepare('CREATE TABLE IF NOT EXISTS coach_usage (owner TEXT PRIMARY KEY, day TEXT, requests INTEGER)').run()
 const day=new Date().toISOString().slice(0,10)
 const usage=await db.prepare('INSERT INTO coach_usage VALUES (?,?,1) ON CONFLICT(owner) DO UPDATE SET requests=CASE WHEN day=excluded.day THEN requests+1 ELSE 1 END, day=excluded.day RETURNING requests').bind(user,day).first<{requests:number}>()
 if(!usage||usage.requests>20)return json({error:'Daily AI limit reached. Try again tomorrow.'},429)
 return ask(env.OPENROUTER_API_KEY,await request.json().catch(()=>null))
}
