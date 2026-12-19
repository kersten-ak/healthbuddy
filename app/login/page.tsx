export const dynamic='force-dynamic'
export default async function Login({searchParams}:{searchParams:Promise<{error?:string,plus?:string}>}){
 const {error,plus}=await searchParams
 return <main style={{maxWidth:440,margin:'10vh auto',padding:20}}>
 <form className="card stack" method="post" action="/api/session">
 <img src="/favicon.svg" alt="" width={48} height={48}/>
 <h1>Health Buddy</h1>
 <p>Sign in or create an account to save your health profile.</p>
 {error&&<p role="alert">{error==='limit'?'Too many attempts. Try again in 10 minutes.':'Check your username and password. If registering, try another username.'}</p>}
 <input type="hidden" name="plus" value={plus==='1'?'1':'0'}/>
 <label>Username<input name="username" required autoComplete="username" pattern="[a-zA-Z0-9_.\-]{3,32}" placeholder="3–32 letters, numbers, dots, - or _"/></label>
 <label>Password<input name="password" required type="password" minLength={12} maxLength={128} autoComplete="current-password" placeholder="At least 12 characters"/></label>
 <button className="primary" name="action" value="login">Sign in</button>
 <button className="link" name="action" value="register">Create account</button>
 </form></main>
}
