const {chromium}=require('playwright-core')
const assert=require('node:assert/strict')
const path=require('node:path')
const root=path.resolve(__dirname,'..')
async function test(){
 const {outputFiles}=await require('esbuild').build({
  absWorkingDir:root,stdin:{contents:`
   import Buddy from './app/buddy'
   import {createRoot} from 'react-dom/client'
   createRoot(document.getElementById('app')).render(<Buddy/>)
  `,loader:'tsx',resolveDir:root},alias:{'@':root},jsx:'automatic',bundle:true,write:false})
 const browser=await chromium.launch({channel:'chrome',headless:true})
 try{
  const page=await browser.newPage({viewport:{width:390,height:844}})
  page.setDefaultTimeout(6000)
  page.on('pageerror',console.error)
  const data={profile:{name:'Sam',habit:'Vegetarian',avoid:['Milk'],goal:'',goals:{},conditions:[]},consentedAt:new Date().toISOString(),readings:[],checks:[],recipes:[],meals:[],records:[]}
  let paid=false
  await page.route('https://checkout.razorpay.com/v1/checkout.js',r=>r.fulfill({contentType:'text/javascript',body:'window.Razorpay=class {constructor(options){window.options=options} open(){window.checkoutOpen=true}}'}))
  await page.route('http://localhost/**',r=>{
   const url=new URL(r.request().url())
   if(url.pathname==='/api/billing/checkout')return r.fulfill({json:r.request().method()==='POST'?{key:'test',subscription_id:'sub_sample',email:'test@example.com'}:{plus:paid,payments:[]}})
   if(url.pathname==='/api/product')return r.fulfill({json:{name:'Test',ingredients:'Milk, oats',facts:{protein:10},measure:'100 g'}})
   if(url.pathname==='/api/state')return r.fulfill({json:{data,version:1,billing:true,backend:'Account storage'}})
   if(url.pathname.startsWith('/sprout/'))return r.fulfill({path:path.join(root,'public',url.pathname)})
   return r.fulfill({contentType:'text/html',body:'<div id="app"></div>'})
  })
  await page.goto('http://localhost/')
  await page.addStyleTag({path:path.join(root,'app/globals.css')})
  await page.addScriptTag({content:outputFiles[0].text})
  await page.waitForSelector('.dish')
  assert.doesNotMatch(await page.innerText('.discover'),/Salmon|Yogurt|Chicken/)
  await page.getByRole('button',{name:'Lunch',exact:true}).first().click()
  await page.locator('.dish').first().click()
  await page.waitForSelector('dialog[open] .check')
  assert.match(await page.innerText('dialog'),/Chickpea|Lemon Rice/)
  await page.keyboard.press('Escape')
  for(const width of [390,1280]){
   await page.setViewportSize({width,height:844})
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  }
  await page.locator('.scanShortcut').click()
  await page.getByLabel('Barcode',{exact:true}).fill('12345678')
  await page.getByText('Lookup',{exact:true}).click()
  await page.getByText('Diet fit · Possible conflict').waitFor()
  await page.keyboard.press('Escape')
  await page.locator('.upgrade').click()
  await page.waitForSelector('.plusOffer')
  assert.match(await page.innerText('.plusOffer'),/Continue to Razorpay/)
  await page.locator('input[type=tel]').fill('9876543210')
  await page.getByText(/Continue to Razorpay/).click()
  await page.waitForFunction(()=>window.checkoutOpen)
  assert.deepEqual(await page.evaluate(()=>window.options.prefill),{email:'test@example.com',contact:'+919876543210'})
  await page.evaluate(()=>window.options.handler())
  await page.getByText(/Waiting for Razorpay/).waitFor()
  assert.equal(await page.innerText('.upgrade'),'Upgrade')
  paid=true
  await page.getByText(/Pro is active/).waitFor()
  assert.equal(await page.innerText('.upgrade'),'Pro')
  console.log('Dashboard filters, diary review, mobile and desktop widths, barcode and verified Pro checkout passed')
 }finally{await browser.close()}
}
test().catch(e=>{console.error(e);process.exitCode=1})
