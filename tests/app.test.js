import test from 'node:test';
import assert from 'node:assert/strict';
import {empty,week,offsetDate,importBackup,loadState,saveState,analytics,volume} from '../src/state.js';
import {exercises} from '../src/catalog.js';
import {programs} from '../src/programs.js';
import {anatomy} from '../src/anatomy.js';
import {demo} from '../src/demo.js';
import {formGuide} from '../src/form.js';
import {videos} from '../src/videos.js';
const byId=Object.fromEntries(exercises.map(e=>[e.id,e]));
const movement={id:'Pushups',sets:2,reps:10,weight:50,unit:'reps',entries:[{reps:10,weight:40},{reps:8,weight:50}]};
const history=[{id:'1',name:'First',date:'2027-01-02',moves:[movement]},{id:'2',name:'Second',date:'2027-01-05',moves:[{id:'Pushups',sets:2,reps:8,weight:60,unit:'reps'}]}];
test('catalog contains unique usable text entries and no unlicensed media',()=>{
 assert.ok(exercises.length>=200);
 assert.equal(new Set(exercises.map(x=>x.id)).size,exercises.length);
 for(const e of exercises){assert.ok(e.steps.length>=2&&e.groups.length&&e.equipment&&e.difficulty&&e.objective);assert.ok(!('images'in e))}
});
test('PPL is a three-day template with distinct workouts',()=>{
 const p=programs.find(z=>z.id==='ppl');
 assert.deepEqual(p.days.map(d=>d.name),['PPL · Push','PPL · Pull','PPL · Legs']);
 assert.ok(p.days.every(d=>d.moves.length>=4));
 assert.equal(new Set(p.days.flatMap(d=>d.moves.map(m=>m.id))).size,12);
});
test('every program ID exists in catalog',()=>{for(const p of programs)for(const s of p.days)for(const x of s.moves)assert.ok(byId[x.id],x.id)});
test('both anatomy views are distinct and select multiple muscles',()=>{
 const f=anatomy('front','chest'),r=anatomy('rear','glutes');
 assert.notEqual(f,r);assert.match(f,/data-muscle="chest"/);assert.match(r,/data-muscle="glutes"/);
 assert.ok((f.match(/data-muscle=/g)?.length??0)>=8);assert.ok((r.match(/data-muscle=/g)?.length??0)>=8);
});
test('movement demos are original or have an HTTPS attributable video',()=>{
 assert.match(demo(byId.Pushups),/<svg/);
 assert.equal(demo({id:'unknown',name:'No animation available'}),'');
 for(const [id,v] of Object.entries(videos)){assert.ok(byId[id]); assert.ok(v.author&&v.licenseUrl.startsWith('https://'));assert.ok(v.url.startsWith('https://'));assert.equal(v.license,'CC BY-SA 4.0')}
});
test('static form figures cover staple lifts and retain an honest fallback',()=>{
 for(const id of ['Dumbbell_Bench_Press','Wide-Grip_Lat_Pulldown','Seated_Cable_Rows','Barbell_Squat','Romanian_Deadlift']){
  const guide=formGuide(byId[id]);assert.match(guide,/<figure/);assert.match(guide,/<svg/);assert.match(guide,/<figcaption>/);assert.doesNotMatch(guide,/<animate/);
 }
 assert.equal(formGuide({name:'Unknown exercise'}),'');
});
test('calendar uses a Monday week across month and year boundaries',()=>{
 assert.deepEqual(week('2027-01-01'),['2026-12-28','2026-12-29','2026-12-30','2026-12-31','2027-01-01','2027-01-02','2027-01-03']);assert.equal(offsetDate('2028-02-28',1),'2028-02-29');
});
test('backup persists and rejects malformed records',()=>{
 const db={...empty(),history};const map=new Map();const storage={getItem:k=>map.get(k),setItem:(k,v)=>map.set(k,v)};
 saveState(db,storage);assert.deepEqual(loadState(storage),db);
 assert.throws(()=>importBackup('{}'));
 assert.throws(()=>importBackup(JSON.stringify({...db,history:[...history,history[0]]})));
 assert.throws(()=>importBackup(JSON.stringify({...db,history:[{...history[0],moves:[{...movement,weight:-4}]}]})));
});
test('actual set loads drive volume, statistics and previous comparison',()=>{
 assert.equal(volume([movement]),800);
 const a=analytics(history);
 assert.equal(a.sessions,2);assert.equal(a.sets,4);assert.equal(a.totalVolume,1760);assert.equal(a.records[0].maxLoad,60);assert.equal(a.records[0].maxReps,10);assert.equal(a.records[0].previous.weight,50);
 assert.equal(volume([{sets:3,reps:60,weight:10,unit:'sec'}]),0);
});

test('personalized plans cover all 54 selectable combinations and use matching equipment',async()=>{
 const {plannerOptions,generatePlan}=await import('../src/planner.js');
 let samples=0;
 for(const {id:split} of plannerOptions.split)for(const {id:equipment} of plannerOptions.equipment)for(const {id:minutes} of plannerOptions.minutes)for(const {id:goal} of plannerOptions.goal){
  samples++;
  const p=generatePlan({split,equipment,minutes,goal});
  assert.deepEqual(p,generatePlan({split,equipment,minutes,goal}));
  assert.equal(p.days.length,split==='upper-lower'?4:3);
  assert.ok(p.days.every(d=>d.moves.length>=3));
  for(const m of p.days.flatMap(d=>d.moves)){
   const eq=byId[m.id]?.equipment;
   assert.ok(eq,m.id);
   if(equipment==='bodyweight')assert.equal(eq,'Bodyweight',m.id);
   if(equipment==='dumbbells')assert.ok(['Bodyweight','Dumbbell'].includes(eq),m.id);
  }
 }
 assert.equal(samples,54);
 const short=generatePlan({split:'ppl',equipment:'gym',minutes:'30',goal:'muscle'});
 const long=generatePlan({split:'ppl',equipment:'gym',minutes:'60',goal:'muscle'});
 const setCount=p=>p.days.flatMap(d=>d.moves).reduce((n,m)=>n+m.sets,0);
 assert.ok(setCount(long)>setCount(short));
});

test('planner honors 1–7 workouts while preserving earlier sessions in the same split',async()=>{
 const {plannerOptions,generatePlan}=await import('../src/planner.js');
 for(const {id:split} of plannerOptions.split)for(const {id:equipment} of plannerOptions.equipment)for(const {id:minutes} of plannerOptions.minutes)for(const {id:goal} of plannerOptions.goal){
  const prefs={split,equipment,minutes,goal};
  const seven=generatePlan({...prefs,count:7});
  assert.equal(seven.days.length,7);
  assert.equal(new Set(seven.days.map(d=>d.name)).size,7);
  for(let count=1;count<7;count++)assert.deepEqual(generatePlan({...prefs,count}).days,seven.days.slice(0,count));
  const auto=generatePlan(prefs);
  assert.deepEqual(auto.days,seven.days.slice(0,split==='upper-lower'?4:3));
 }
 assert.throws(()=>generatePlan({count:'8'}),RangeError);
 assert.throws(()=>generatePlan({count:'0'}),RangeError);
});

test('exercise count is exact, unique per session, and independent of workout count',async()=>{
 const {plannerOptions,generatePlan}=await import('../src/planner.js');
 for(const {id:split} of plannerOptions.split)for(const {id:equipment} of plannerOptions.equipment)for(const {id:minutes} of plannerOptions.minutes)for(const {id:goal} of plannerOptions.goal){
  for(let count=1;count<=7;count++)for(let exerciseCount=2;exerciseCount<=6;exerciseCount++){
   const p=generatePlan({split,equipment,minutes,goal,count,exerciseCount});
   assert.equal(p.days.length,count);
   for(const d of p.days){
    assert.equal(new Set(d.moves.map(m=>m.id)).size,exerciseCount);
    for(const m of d.moves){
     const eq=byId[m.id]?.equipment;
     assert.ok(eq,m.id);
     if(equipment==='bodyweight')assert.equal(eq,'Bodyweight',m.id);
     if(equipment==='dumbbells')assert.ok(['Bodyweight','Dumbbell'].includes(eq),m.id);
    }
   }
  }
 }
 assert.match(generatePlan({split:'ppl',minutes:30,exerciseCount:6}).description,/may run longer/);
 assert.throws(()=>generatePlan({exerciseCount:7}),RangeError);
});
