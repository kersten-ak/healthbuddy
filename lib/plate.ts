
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
 "Rainbow Buddha Bowl",
 "Lemon Herb Salmon",
 "Berry Bliss Bowl",
 "Avocado Egg Toast",
 "Spiced Chicken Curry",
 "Chickpea Garden Salad",
 "Golden Lemon Rice",
 "Banana French Toast",
 "Grilled Lemon Chicken",
 "Pomegranate Greens",
 "Roasted Veggie Quinoa",
 "Fruit & Yogurt Cup",
 "Chole with roti",
 "Aloo paratha",
 "Idli & sambar",
 "Vegetable uttapam",
 "Ghugni",
 "Moong dal khichuri",
 "Kanda poha",
 "Khaman dhokla",
 "Indori poha",
 "Dal bafla",
 "Vegetable thukpa",
 "Assamese tenga",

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
function words(text:string):string[]{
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
export function matches(value:string){
 const query=value.trim().toLowerCase()
 const tokens=words(query)
 if(!query)return meals.slice(0,15)
 if(!tokens.length)return []
 return index.filter(({parts})=>tokens.every(t=>parts.some(p=>p.startsWith(t))))
   .map(d=>d.name).sort((a,b)=>rank(a)-rank(b))
 function rank(name:string){
   const lower=name.toLowerCase()
   return lower===query?0:lower.startsWith(query)?1:2
 }
}

// Illustrative additions per serving. Costs are incremental, in INR.
const rows:[string,string,number,number,string,string,string,RegExp,string][]=[
 ['Paneer crumble','75 g',14,30,'Vegetarian','Milk','Crumble over the hot dish and warm through.',/roti|paratha|sabzi|wrap/i,'paneer cottage cheese'],
 ['Boiled eggs','2 eggs',12,16,'Pescatarian','Eggs','Slice two hard-boiled eggs and serve alongside.',/toast|bread|poha|upma/i,'anda'],
 ['Roasted chana','40 g',8,8,'Vegan','','Crush lightly and sprinkle on top for crunch.',/poha|upma|salad|chaat/i,'chickpeas gram'],
 ['Soya chunks','25 g dry',13,10,'Vegan','Soy','Cook according to the pack, drain and stir in.',/rice|pulao|biryani|chawal/i,'soybean'],
 ['Moong dal','150 g cooked',10,12,'Vegan','','Serve a small bowl of cooked moong alongside.',/roti|chapati|sabzi/i,'mung lentils'],
 ['Plain curd','200 g',7,18,'Vegetarian','Milk','Whisk into a quick raita to serve on the side.',/rice|paratha|chawal/i,'dahi yogurt dairy'],
 ['Tofu cubes','100 g',10,35,'Vegan','Soy','Pan-sear the cubes until golden and fold in.',/noodle|wrap|salad/i,'bean curd'],
 ['Grilled chicken','75 g cooked',23,55,'Omnivore','','Shred cooked chicken and mix it into the filling or serve on the side.',/roll|wrap|sandwich/i,'poultry']
]
export const ideas=rows.map(([name,portion,protein,cost,style,a,how,pair,aliases],id)=>({id,name,portion,protein,cost,style,allergens:a?[a]:[],how,pair,ingredients:name+' '+aliases}))

export type Idea=typeof ideas[number]
export type Saved={meal:string,idea:Idea,count:number}
export const styles=['All foods','Pescatarian','Vegetarian','Vegan']
export function minimumStyle(habit:string){
 if(/vegan|plant.based/i.test(habit))return 3
 if(/non[ -]?veg/i.test(habit))return 0
 if(/\bveg(etarian)?\b/i.test(habit))return 2
 return /pescatarian/i.test(habit)?1:0
}
export function eligible(style:number,avoid:string[],habit:string){
 const excluded=avoid.map(x=>x.trim().toLowerCase().replace(/s$/,'')).filter(Boolean)
 if(/dairy.free|lactose/i.test(habit))excluded.push('milk')
 if(/egg.free|eggless/i.test(habit))excluded.push('egg')
 return ideas.filter(d=>{
  const ingredients=[d.ingredients,...d.allergens,d.allergens.includes('Milk')?'dairy lactose':''].join(' ').toLowerCase()
  return styles.indexOf(d.style==='Omnivore'?'All foods':d.style)>=Math.max(style,minimumStyle(habit))
   && !excluded.some(word=>ingredients.includes(word))
 })
}
export function recommend(meal:string,allowed:Idea[],budget:number){
 return allowed.filter(d=>d.cost<=budget)
  .sort((a,b)=>Number(b.pair.test(meal))-Number(a.pair.test(meal))||b.protein-a.protein).slice(0,3)
}
export function shopping(saved:Saved[]){
 const totals=new Map<Idea,number>()
 let cost=0
 for(const {idea,count} of saved){
  totals.set(idea,(totals.get(idea)||0)+count)
  cost+=idea.cost*count
 }
 return {cost,lines:Array.from(totals,([idea,n])=>idea.name+' · '+idea.portion.replace(/^\d+/,v=>String(Number(v)*n)))}
}
