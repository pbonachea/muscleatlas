export const KEY='muscleatlas-v1';
export const days=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
export const empty=()=>({version:1,theme:'dark',workouts:[],scheduled:[],history:[]});
export const uid=()=>globalThis.crypto.randomUUID();
export function dateKey(d=new Date()) {return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
export function offsetDate(k,n) {const d=new Date(k+'T12:00:00');d.setDate(d.getDate()+n);return dateKey(d)}
export function week(k) {const d=new Date(k+'T12:00:00');const first=offsetDate(k,-((d.getDay()+6)%7));return days.map((_,i)=>offsetDate(first,i))}
export const byDate=(a,b)=>b.date.localeCompare(a.date);
const date=/^\d{4}-\d{2}-\d{2}$/;
const str=(s)=>typeof s==='string'&&s.length>0&&s.length<=160;
const goodMovement=x=>x&&str(x.id)&&Number.isInteger(x.sets)&&x.sets>0&&x.sets<=20&&Number.isInteger(x.reps)&&x.reps>0&&x.reps<=10000&&Number.isFinite(x.weight)&&x.weight>=0&&x.weight<=10000&&(x.entries===undefined||Array.isArray(x.entries)&&x.entries.length===x.sets&&x.entries.every(g=>g&&Number.isInteger(g.reps)&&g.reps>0&&g.reps<=10000&&Number.isFinite(g.weight)&&g.weight>=0&&g.weight<=10000))&&(x.unit===undefined||x.unit==='reps'||x.unit==='sec');
const goodWorkout=w=>w&&str(w.id)&&str(w.name)&&Array.isArray(w.moves)&&w.moves.length<=100&&w.moves.every(goodMovement);
export function validate(x) {
  if(!x||x.version!==1||!['light','dark'].includes(x.theme)||!Array.isArray(x.workouts)||!Array.isArray(x.history)||!Array.isArray(x.scheduled))throw new Error('Not a MuscleAtlas backup.');
  if(!x.workouts.every(goodWorkout)||!x.history.every(z=>goodWorkout(z)&&date.test(z.date))||!x.scheduled.every(z=>goodWorkout(z)&&date.test(z.date)))throw new Error('The backup contains invalid workout data.');
  for(const list of [x.workouts,x.scheduled,x.history])if(new Set(list.map(y=>y.id)).size!==list.length)throw new Error('Duplicate workout IDs in backup.');
  return x;
}
export function importBackup(value){return validate(JSON.parse(value))}
export function loadState(storage=localStorage){try{let x=storage.getItem(KEY);return x?importBackup(x):empty()}catch{return empty()}}
export function saveState(x, storage=localStorage){storage.setItem(KEY,JSON.stringify(x))}
export const volume=moves=>moves.reduce((t,m)=>t+(m.unit==='sec'?0:m.entries?m.entries.reduce((a,g)=>a+g.reps*g.weight,0):m.sets*m.reps*m.weight),0);
export function analytics(history) {
 const records=new Map();
 const trend=[];
 for(const session of [...history].sort((a,b)=>a.date.localeCompare(b.date))){
  trend.push({date:session.date,volume:volume(session.moves)});
  for(const m of session.moves){
   const prev=records.get(m.id)??{id:m.id,maxLoad:0,maxReps:0,maxSeconds:0,maxVolume:0,recent:null,previous:null};
   records.set(m.id,{...prev,maxLoad:Math.max(prev.maxLoad,m.weight),maxReps:m.unit==='sec'?prev.maxReps:Math.max(prev.maxReps,m.reps),maxSeconds:m.unit==='sec'?Math.max(prev.maxSeconds,m.reps):prev.maxSeconds,maxVolume:Math.max(prev.maxVolume,volume([m])),previous:prev.recent,recent:{...m,date:session.date}});
  }
 }
 return {sessions:history.length,sets:history.reduce((a,w)=>a+w.moves.reduce((b,m)=>b+m.sets,0),0),totalVolume:trend.reduce((a,x)=>a+x.volume,0),records:[...records.values()],trend};
}
