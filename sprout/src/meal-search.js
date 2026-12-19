import {menu} from './menu'

const meals=Array.from(new Set([
 'Dal chawal','Roti sabzi','Poha','Masala dosa','Rajma chawal','Vegetable upma',
 'Dal tadka','Dal makhani','Dal khichdi','Dal with roti','Chole chawal','Curd rice',
 'Jeera rice','Vegetable fried rice','Egg fried rice','Chicken fried rice','Sambar rice',
 'Vegetable pulao','Vegetable biryani','Chicken biryani','Egg biryani','Paneer biryani',
 'Paneer paratha','Gobi paratha','Paneer bhurji','Palak paneer','Paneer butter masala',
 'Paneer wrap','Chicken wrap','Vegetable sandwich','Egg sandwich','Vegetable noodles',
 'Chicken noodles','Plain dosa','Rava dosa','Besan chilla','Moong dal chilla',
 'Egg bhurji','Omelette with toast','Masala oats','Fruit salad','Sprouts chaat',
 'Roti','Rice','Paratha','Idli','Dosa','Oats','Pasta','Chicken curry','Fish curry',
 ...menu.map(d=>d.name),

 "Aloo gobi", "Aloo matar", "Aloo jeera", "Aloo tikki", "Aloo puri", "Aloo sandwich",
 "Aloo kulcha", "Aloo chaat", "Aloo methi", "Dum aloo", "Baingan bharta", "Bhindi masala",
 "Mixed vegetable curry", "Malai kofta", "Kadai paneer", "Matar paneer", "Shahi paneer", "Paneer tikka",
 "Paneer tikka masala", "Paneer sandwich", "Paneer roll", "Chilli paneer", "Paneer pakora", "Paneer pulao",
 "Paneer dosa", "Paneer salad", "Paneer pizza", "Paneer kathi roll", "Chole bhature", "Chana masala",
 "Kala chana", "Chana chaat", "Rajma masala", "Kadhi chawal", "Kadhi pakora", "Moong dal",
 "Toor dal", "Masoor dal", "Chana dal", "Dal fry", "Dal palak", "Dal dhokli",
 "Dal baati churma", "Yellow dal", "Sambar", "Rasam", "Avial", "Vegetable kurma",
 "Mushroom masala", "Soya chunks curry", "Tofu stir fry", "Tofu scramble", "Tofu curry", "Hummus",
 "Falafel", "Quinoa salad", "Greek salad", "Caesar salad", "Chicken salad", "Egg salad",
 "Peanut salad", "Corn salad", "Cucumber salad", "Pav bhaji", "Vada pav", "Misal pav",
 "Dabeli", "Pani puri", "Bhel puri", "Sev puri", "Dahi puri", "Dahi vada",
 "Papdi chaat", "Samosa", "Kachori", "Onion pakora", "Bread pakora", "Dhokla",
 "Thepla", "Handvo", "Khandvi", "Sabudana khichdi", "Sabudana vada", "Litti chokha",
 "Methi paratha", "Lachha paratha", "Mooli paratha", "Butter naan", "Garlic naan", "Tandoori roti",
 "Bajra roti", "Jowar roti", "Phulka", "Poori bhaji", "Appam", "Idiyappam",
 "Puttu", "Kadala curry", "Malabar parotta", "Kottu parotta", "Medu vada", "Rava idli",
 "Masala idli", "Ragi idli", "Podi idli", "Ragi dosa", "Set dosa", "Onion dosa",
 "Neer dosa", "Mysore masala dosa", "Pesarattu", "Onion uttapam", "Ven pongal", "Sweet pongal",
 "Bisi bele bath", "Lemon rice", "Tomato rice", "Coconut rice", "Tamarind rice", "Ghee rice",
 "Steamed rice", "Brown rice", "Rice kheer", "Khichdi", "Peas pulao", "Chicken pulao",
 "Mutton biryani", "Hyderabadi chicken biryani", "Fish biryani", "Prawn biryani", "Mushroom biryani", "Butter chicken",
 "Chicken tikka", "Chicken tikka masala", "Chicken kebab", "Chicken korma", "Chicken 65", "Chicken masala",
 "Chicken roll", "Chicken sandwich", "Chicken burger", "Chicken shawarma", "Chicken soup", "Chicken momos",
 "Chicken breast", "Roast chicken", "Chilli chicken", "Tandoori chicken", "Fried chicken", "Chicken stew",
 "Mutton curry", "Mutton kebab", "Fish fry", "Grilled fish", "Prawn curry", "Tuna sandwich",
 "Boiled egg", "Scrambled eggs", "Egg curry", "Egg roll", "Egg dosa", "Egg toast",
 "Masala omelette", "French toast", "Bread butter", "Peanut butter toast", "Cheese toast", "Cheese sandwich",
 "Grilled sandwich", "Brown bread", "White bread", "Vegetable burger", "Vegetable momos", "Vegetable soup",
 "Vegetable cutlet", "Vegetable pizza", "Margherita pizza", "Pizza", "Burger", "French fries",
 "Gobi manchurian", "Hakka noodles", "Instant noodles", "Maggi", "Ramen", "White sauce pasta",
 "Red sauce pasta", "Spaghetti", "Macaroni", "Sushi", "Burrito", "Tacos",
 "Pancakes", "Waffles", "Overnight oats", "Oats porridge", "Dalia", "Corn flakes",
 "Muesli", "Granola", "Greek yogurt", "Curd", "Raita", "Milk",
 "Buttermilk", "Lassi", "Mango lassi", "Tea", "Masala chai", "Coffee",
 "Cold coffee", "Green tea", "Coconut water", "Orange juice", "Sugarcane juice", "Banana shake",
 "Mango shake", "Protein shake", "Apple", "Banana", "Orange", "Papaya",
 "Mango", "Guava", "Grapes", "Watermelon", "Pineapple", "Pomegranate",
 "Dates", "Almonds", "Peanuts", "Cashews", "Walnuts", "Roasted chana",
 "Makhana", "Popcorn", "Biscuits", "Chocolate", "Ice cream", "Gulab jamun",
 "Rasgulla", "Jalebi", "Ladoo", "Gajar halwa", "Sooji halwa", "Payasam",
 "Barfi", "Cake",
]))
const aliases={daal:'dal',dhal:'dal',chawal:'rice',chaawal:'rice',chapati:'roti',chapathi:'roti',
 sabji:'sabzi',veg:'vegetable',anda:'egg',dahi:'curd',aloo:'potato',biriyani:'biryani',lentils:'dal',yoghurt:'yogurt',puri:'poori',gobi:'cauliflower',gobhi:'cauliflower',chana:'chickpea',dosai:'dosa',subzi:'sabzi',idly:'idli',parantha:'paratha',eggs:'egg',chai:'tea',bhurji:'scrambled'}
function words(text){
 return text.toLowerCase().match(/[\p{L}\p{M}\d]+/gu)||[]
}
const index=meals.map(name=>{
 const parts=new Set(words(name))
 for(const [alias,term] of Object.entries(aliases)){
   if(parts.has(alias))parts.add(term)
 }
 for(const [alias,term] of Object.entries(aliases)){
   if(parts.has(term))parts.add(alias)
 }
 return {name,parts:[...parts]}
})
function matches(query){
 const tokens=words(query)
 if(!query)return meals.slice(0,15)
 if(!tokens.length)return []
 return index.filter(({parts})=>tokens.every(t=>parts.some(p=>p.startsWith(t))))
   .map(d=>d.name).sort((a,b)=>rank(a)-rank(b))
 function rank(name){
   const lower=name.toLowerCase()
   return lower===query?0:lower.startsWith(query)?1:2
 }
}

export function mealSearch(form,escape,invalidate){
 const input=form.elements.meal
 const search=form.querySelector('.meal-search')
 const panel=search.querySelector('.meal-results')
 const prompt=search.querySelector('#meal-prompt')
 const options=search.querySelector('#meal-options')
 let selection=''
 function close(){panel.hidden=true}
 function show(){
   const query=input.value.trim()
   const results=matches(query.toLowerCase())
   prompt.textContent=!query?'Choose a meal or type to search':results.length?'Choose a food or use the name you typed.':/\p{L}/u.test(query)?'No match. Try another name or use your own meal.':'Enter a meal name to search.'
   options.innerHTML=results.map(name=>`<button type="button" data-choice="${escape(name)}">${escape(name)}</button>`).join('')
   if(/\p{L}/u.test(query)&&!results.length){
     options.innerHTML=`<button type="button" data-choice="${escape(query)}">Use “${escape(query)}”</button>`
   }
   panel.hidden=false
 }
 function choose(name){
   invalidate()
   selection=input.value=name
   close()
   form.elements.budget.focus()
 }
 form.addEventListener('input',e=>{
   invalidate()
   if(e.target===input){
     selection=''
     show()
   }
 })
 form.addEventListener('click',e=>{
   const button=e.target.closest('[data-choice],[data-meal]')
   if(button)choose(button.dataset.choice||button.dataset.meal)
 })
 input.onfocus=()=>{if(!selection)show()}
 input.onclick=show
 search.onfocusout=e=>{if(!search.contains(e.relatedTarget))close()}
 search.onkeydown=e=>{
   if(e.key==='Escape'){
     input.focus()
     close()
   }
   if(!['ArrowDown','ArrowUp'].includes(e.key))return
   e.preventDefault()
   if(panel.hidden)show()
   const buttons=[input,...options.children]
   const step=e.key==='ArrowDown'?1:-1
   buttons[(buttons.indexOf(e.target)+step+buttons.length)%buttons.length].focus()
 }
 return ()=>{
   close()
   if(/\p{L}/u.test(input.value))return input.value.trim()
   input.focus()
   show()
   return ''
 }
}
