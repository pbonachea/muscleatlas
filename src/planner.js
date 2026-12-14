import { exercises } from './catalog.js';
const options = (entries) => entries.map(([id,label])=>({id,label}));
export const plannerOptions = {
  split: options([['ppl','Push / Pull / Legs'],['upper-lower','Upper / Lower'],['full-body','Full body']]),
  equipment: options([['gym','Full gym'],['dumbbells','Dumbbells'],['bodyweight','Bodyweight (no bar)']]),
  minutes: options([['30','30 minutes'],['45','45 minutes'],['60','60 minutes']]),
  goal: options([['strength','Get stronger'],['muscle','Build muscle']]),
  exerciseCount: options([['default','Match session time'],...Array.from({length:5},(_,i)=>[String(i+2),(i+2)+' exercises'])]),
  count: options([['default','Match my split'],...Array.from({length:7},(_,i)=>[String(i+1),(i+1)+' workout'+(i===0?'':'s')])]),
};
const catalog = new Map(exercises.map(e=>[e.id,e]));
const menus = {
  gym: {
    push:['Barbell_Bench_Press_-_Medium_Grip','Dumbbell_Shoulder_Press','Cable_Seated_Lateral_Raise','Triceps_Pushdown_-_Rope_Attachment'],
    pull:['Bent_Over_Barbell_Row','Wide-Grip_Lat_Pulldown','Reverse_Flyes','Dumbbell_Bicep_Curl'],
    legs:['Barbell_Squat','Romanian_Deadlift','Leg_Press','Lying_Leg_Curls','Seated_Calf_Raise'],
    core:['Plank','Cable_Crunch'],
  },
  dumbbells: {
    push:['Standing_Dumbbell_Press','Pushups','Side_Lateral_Raise','Dumbbell_One-Arm_Triceps_Extension'],
    pull:['Bent_Over_Two-Dumbbell_Row','Reverse_Flyes','Dumbbell_Bicep_Curl','Bent_Over_Two-Dumbbell_Row_With_Palms_In'],
    legs:['Dumbbell_Squat','Dumbbell_Lunges','Single_Leg_Glute_Bridge','Split_Squat_with_Dumbbells','Standing_Dumbbell_Calf_Raise'],
    core:['Plank','Reverse_Crunch'],
  },
  bodyweight: {
    push:['Pushups','Push-Ups_-_Close_Triceps_Position','Clock_Push-Up','Push_Up_to_Side_Plank'],
    pull:['Superman','Plank','Reverse_Crunch','Oblique_Crunches_-_On_The_Floor'],
    legs:['Bodyweight_Squat','Single_Leg_Glute_Bridge','Split_Squats','Reverse_Crunch'],
    core:['Plank','Reverse_Crunch'],
  },
};
const extras={
 gym:{
  push:['Barbell_Incline_Bench_Press_-_Medium_Grip','Cable_Rope_Overhead_Triceps_Extension'],
  pull:['Seated_Cable_Rows','Dumbbell_Shrug'],
  legs:['Leg_Extensions','Barbell_Walking_Lunge'],
 },
 dumbbells:{
  push:['Push-Up_Wide','Tricep_Dumbbell_Kickback'],
  pull:['Hammer_Curls','Dumbbell_Shrug'],
  legs:['Dumbbell_Rear_Lunge','Glute_Kickback'],
 },
 bodyweight:{
  push:['Push-Up_Wide','Plank'],
  pull:['Dead_Bug','Lower_Back_Curl'],
  legs:['Bodyweight_Walking_Lunge','Glute_Kickback'],
 },
};
const unique = (items) => [...new Set(items)];
const valid = (key,v) => plannerOptions[key].some(({id})=>id===v);
export function generatePlan({split='full-body',equipment='gym',minutes='45',goal='strength',count='default',exerciseCount='default'} = {}) {
  minutes=String(minutes); count=String(count); exerciseCount=String(exerciseCount);
  for (const [key,value] of Object.entries({split,equipment,minutes,goal,count,exerciseCount})) if (!valid(key,value)) throw new RangeError('Unknown '+key+': '+value);
  const {push:p,pull:b,legs:l,core:c}=menus[equipment];
  const pullingLabel=equipment==='bodyweight'?'Posterior chain & core':'Pull';
  const dayRows = {
    ppl:[['Push',p], [pullingLabel,b], ['Legs', [...l,c[0]]]],
    'upper-lower':[
      ['Upper A',[p[0],b[0],p[1],b[1],p[2],b[2]]], ['Lower A',[l[0],l[1],l[2],c[0],l[3],l[4]]],
      ['Upper B',[b[0],p[0],b[2],p[1],b[1],p[3]]], ['Lower B',[l[2],l[1],l[0],c[1],l[3],l[4]]],
    ],
    'full-body':[
      ['Full body A',[l[0],p[0],b[0],l[1],c[0],b[1]]], ['Full body B',[l[2],b[0],p[1],l[1],c[1],p[2]]],
      ['Full body C',[l[1],p[0],b[0],l[2],c[0],b[2]]],
    ],
  }[split];
  const timedLimit={'30':3,'45':4,'60':6}[minutes];
  const limit=exerciseCount==='default'?timedLimit:Number(exerciseCount);
  const extrasByDay=extras[equipment];
  function supplement(base,index){
    if(split==='ppl')return [extrasByDay.push,extrasByDay.pull,extrasByDay.legs][index%3];
    if(split==='upper-lower')return base.startsWith('Upper')?[...extrasByDay.push,...extrasByDay.pull]:[...extrasByDay.legs,...c];
    return [...extrasByDay.legs,...extrasByDay.push,...extrasByDay.pull,...c];
  }
  const total=count==='default'?dayRows.length:Number(count);
  const days=Array.from({length:total},(_,index)=>{
    const [base,ids]=dayRows[index%dayRows.length];
    const round=Math.floor(index/dayRows.length);
    const name=round?base+' '+(round+1):base;
    const selection=exerciseCount==='default'?ids:[...ids,...supplement(base,index)];
    const [lead,...rest]=unique(selection).filter(Boolean);
    const shift=rest.length?round%rest.length:0;
    return {name,moves:[lead,...rest.slice(shift),...rest.slice(0,shift)].slice(0,limit).map((id,i)=>{
    const e=catalog.get(id); if (!e) throw new Error('Planner exercise missing: '+id);
    const isTimed=id==='Plank';
    const weighted=e.equipment!=='Bodyweight';
    const heavy=goal==='strength' && weighted && i<2;
    const sets=minutes==='30'?2:minutes==='60' && i<2?4:3;
    return {id,sets,reps:isTimed?(goal==='strength'?25:35):heavy?5:goal==='muscle'?12:8,weight:0,unit:isTimed?'sec':'reps'};
    })};
  });
  const label=(key,value)=>plannerOptions[key].find(x=>x.id===value).label;
  const caveat=equipment==='bodyweight'?' No bar, bench, or weights required. The posterior-chain work is not a substitute for loaded rows or pull-ups.':' Start with a load you can control with 2 to 3 good reps left.';
  const goalNote=goal==='strength'?' Rest longer after the first lifts, and use strict technique.':' Keep the reps controlled and gradually add reps or load over time.';
  const target=exerciseCount==='default'?'':(limit+' exercises per workout. ')+(limit>timedLimit?'This may run longer than your time target. ':'');
  const rotation=total<dayRows.length&&split!=='full-body'?' This is a partial split; continue with the next session when you train again.':'';
  return {name:label('split',split)+' · '+(goal==='strength'?'Strength':'Muscle gain'),description:total+' workout'+(total===1?'':'s')+' · '+label('equipment',equipment)+' · about '+minutes+' min per session. Schedule the sessions at your own pace and warm up first. '+target+rotation.trimStart()+goalNote+caveat,days};
}
