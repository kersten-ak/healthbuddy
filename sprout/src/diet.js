export function dietFit(product,profile,conflicts,remaining={}){
 if(conflicts.length)return 'Possible conflict with your exclusions · '+conflicts.join(', ')+'. Check the package before eating.'
 const style=profile['Eating style']?.[0]
 const tags=product.ingredients_analysis_tags||[]
 const goals=profile['Nutrition goals']||[]
 const n=product.nutriments||{}
 const grade=String(product.nutrition_grades||'').toUpperCase()
 const vegan=tags.includes('en:vegan'),vegetarian=vegan||tags.includes('en:vegetarian')
 const meat=/\b(chicken|pork|beef|lamb|mutton|bacon|turkey|lard)\b/i.test(product.ingredients_text||'')
 if((style==='Vegan'&&tags.includes('en:non-vegan'))||
   (['Vegan','Vegetarian'].includes(style)&&tags.includes('en:non-vegetarian'))||
   (style&&style!=='Omnivore'&&meat))return 'May not fit your '+style.toLowerCase()+' diet. Review the ingredients.'
 if(!product.ingredients_text?.trim()||(style==='Vegan'&&!vegan)||(['Vegetarian','Pescatarian'].includes(style)&&!vegetarian))
   return 'Diet fit uncertain. Check the full ingredients and trace warnings on the pack.'
 const calories=n['energy-kcal_100g']
 if(remaining.kcal!=null&&Number.isFinite(calories)&&calories>remaining.kcal)
   return 'A 100 g or 100 ml portion would exceed your calorie goal. You have '+remaining.kcal+' kcal left today. Compare with your actual portion.'
 const details=[]
 if((goals.includes('More protein')||remaining.protein>0)&&Number.isFinite(n.proteins_100g))details.push(n.proteins_100g+' g protein')
 if((goals.includes('More fibre')||remaining.fibre>0)&&Number.isFinite(n.fiber_100g))details.push(n.fiber_100g+' g fibre')
 if(goals.includes('Lighter meals')&&Number.isFinite(n['energy-kcal_100g']))details.push(n['energy-kcal_100g']+' kcal')
 const fits=remaining.kcal!=null&&Number.isFinite(calories)&&calories>=0
 const note=details.length?' For your goals, compare '+details.join(' and ')+' per 100 g or 100 ml with similar foods.':''
 if(['D','E'].includes(grade))return 'Consider a smaller portion or compare similar products. Nutri-Score '+grade+'.'+note
 if(grade==='C')return 'Check your portion size. Nutri-Score C.'+note
 if(['A','B'].includes(grade))return 'Potential fit based on Nutri-Score '+grade+'.'+note
 if(fits)return 'A 100 g or 100 ml portion fits your remaining '+remaining.kcal+' kcal today.'+note
 if(remaining.protein>0&&n.proteins_100g>0)return 'This can contribute to your remaining '+remaining.protein+' g protein goal.'+note
 if(remaining.fibre>0&&n.fiber_100g>0)return 'This can contribute to your remaining '+remaining.fibre+' g fibre goal.'+note
 return 'No nutrition grade available. Compare the label with your goals.'+note
}
