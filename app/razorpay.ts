type CheckoutOptions={
 key:string
 subscription_id:string
 name:string
 prefill:{email:string,contact:string}
 handler:()=>void
 modal:{ondismiss:()=>void}
}
type Gateway=new(options:CheckoutOptions)=>{open:()=>void}
export async function loadRazorpay(){
 const browser=window as Window & {Razorpay?:Gateway}
 if(!browser.Razorpay)await new Promise<void>((resolve,reject)=>{
  const script=document.createElement('script')
  script.src='https://checkout.razorpay.com/v1/checkout.js'
  script.onload=()=>resolve()
  script.onerror=()=>{script.remove();reject(Error('Unavailable'))}
  document.head.appendChild(script)
 })
 if(!browser.Razorpay)throw Error('Unavailable')
 return browser.Razorpay
}
