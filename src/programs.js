const m=(id,sets,reps,unit='reps')=>({id,sets,reps,weight:0,unit});
export const programs=[
 {id:'ppl',type:'PUSH / PULL / LEGS',name:'Push / Pull / Legs',description:'Three editable sessions: presses on Push, rows and pulldowns on Pull, and quads, hamstrings and calves on Legs. Use them on separate training days or rotate through them at your own pace.',weeks:'3 distinct sessions',color:'fern',days:[
 {name:'PPL · Push',moves:[m('Dumbbell_Bench_Press',3,8),m('Dumbbell_Shoulder_Press',3,8),m('Side_Lateral_Raise',2,12),m('Triceps_Pushdown_-_Rope_Attachment',2,12)]},
 {name:'PPL · Pull',moves:[m('Wide-Grip_Lat_Pulldown',3,10),m('Seated_Cable_Rows',3,10),m('Dumbbell_Lying_Rear_Lateral_Raise',2,12),m('Hammer_Curls',2,12)]},
 {name:'PPL · Legs',moves:[m('Barbell_Squat',3,8),m('Romanian_Deadlift',3,8),m('Seated_Leg_Curl',2,12),m('Standing_Calf_Raises',2,15)]}]},

 {id:'foundation',type:'GENERAL STRENGTH',name:'Strength Foundation',description:'Three full-body days. Start with loads that leave two or three clean reps in reserve.',weeks:'3 sessions / week',color:'fern',days:[
 {name:'Strength A',moves:[m('Barbell_Squat',3,5),m('Barbell_Bench_Press_-_Medium_Grip',3,5),m('Bent_Over_Barbell_Row',3,8),m('Plank',3,30,'sec')]},
 {name:'Strength B',moves:[m('Romanian_Deadlift',3,6),m('Dumbbell_Bench_Press',3,8),m('Pullups',3,5)]},
 {name:'Strength C',moves:[m('Dumbbell_Lunges',3,8),m('Pushups',3,10),m('Bent_Over_Barbell_Row',3,8),m('Plank',3,30,'sec')]}]},
 {id:'size',type:'HYPERTROPHY',name:'Build Muscle',description:'An upper/lower split with controlled reps. Add reps before load once every set is clean.',weeks:'2–4 sessions / week',color:'iris',days:[
 {name:'Upper Body',moves:[m('Dumbbell_Bench_Press',4,10),m('Bent_Over_Barbell_Row',4,10),m('Dumbbell_Bicep_Curl',3,12),m('Pushups',3,12)]},
 {name:'Lower Body',moves:[m('Barbell_Squat',4,8),m('Romanian_Deadlift',3,10),m('Dumbbell_Lunges',3,10),m('Standing_Calf_Raises',3,15)]}]},
 {id:'muay',type:'MUAY THAI CONDITIONING',name:'Fight Camp Base',description:'Strength, trunk stability and repeatable cardio for Muay Thai practice. Leave an easy day before hard classes.',weeks:'2 sessions / week',color:'amber',days:[
 {name:'Strength & Stability',moves:[m('Dumbbell_Lunges',3,8),m('Romanian_Deadlift',3,8),m('Push_Up_to_Side_Plank',3,6),m('Plank',3,30,'sec')]},
 {name:'Aerobic Rounds',moves:[m('Rope_Jumping',5,60,'sec'),m('Jumping_Jacks',3,30,'sec'),m('Plank',3,30,'sec')]}]}
];
