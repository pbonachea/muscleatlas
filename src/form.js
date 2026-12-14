// Original static MuscleAtlas form cues and diagrams.
import {demo} from './demo.js';
const draw=(path,head,gear='')=>`<path d="${gear}" fill="none" stroke="#f4bd65" stroke-width="3" stroke-linecap="round"/><path d="${path}" fill="none" stroke="#75dbc6" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${head[0]}" cy="${head[1]}" r="9" fill="#d8f7f0"/>`;
const guides=[
 [/incline (dumbbell press|db bench press)|^barbell incline bench press/, 'Feet flat; settle your upper back against the bench. Lower under control and keep the wrists above the elbows.', ['M75 150L94 118L135 72 M135 72L128 94L148 84 M94 118L78 127L75 151',[144,56],'M92 124L143 65 M84 124L85 151 M138 85h21'],['M75 150L94 118L135 72 M135 72L141 48L147 25 M94 118L78 127L75 151',[144,56],'M92 124L143 65 M84 124L85 151 M137 25h21']],
 [/^(wide-grip lat pulldown|close-grip front lat pulldown|v-bar pulldown|underhand cable pulldowns)$/, 'Keep your torso steady. Pull the handle toward the upper chest by driving elbows down; return without letting the weight yank you upward.', ['M92 112L105 64L115 40L119 21 M92 112L123 113L124 151',[102,49],'M119 9v12 M102 21h34 M75 117h31 M84 117v34'],['M92 112L105 64L96 95L118 71 M92 112L123 113L124 151',[102,49],'M119 9v62 M103 71h30 M75 117h31 M84 117v34']],
 [/^(seated cable rows|elevated cable rows)$/, 'Brace with a tall torso. Row toward the lower ribs without rocking back, then control the reach forward.', ['M74 112L74 69L104 81L127 90 M74 112L115 120L145 133',[74,50],'M127 90H170 M57 120h39 M68 120v27 M144 130l8 10'],['M74 112L74 69L59 90L82 94 M74 112L115 120L145 133',[74,50],'M82 94H170 M57 120h39 M68 120v27 M144 130l8 10']],
 [/^(leg press|narrow stance leg press)$/, 'Keep your hips and lower back on the pad. Let knees follow the toes and stop the descent before your pelvis rolls.', ['M75 121L59 95 M75 121L106 100L120 76 M59 95L84 111L101 112',[54,78],'M46 91L76 134L102 134 M107 65l24 24 M127 61l35 43'],['M75 121L59 95 M75 121L110 91L141 57 M59 95L84 111L101 112',[54,78],'M46 91L76 134L102 134 M128 45l24 24 M127 61l35 43']],
 [/^triceps pushdown( - (rope attachment|v-bar attachment))?$/, 'Keep the upper arms close to your sides. Straighten the elbows without leaning onto the handle, then control the return.', ['M91 55L94 106L98 129L99 151 M91 55L99 86L121 76',[88,39],'M121 16v60 M113 76h16'],['M91 55L94 106L98 129L99 151 M91 55L99 86L110 112',[88,39],'M110 16v96 M102 112h16']]
];
const cues=[
 [/squat/, 'Brace before descending. Keep the whole foot planted and let your knees track in the direction of your toes.'],
 [/romanian deadlift/, 'Soften the knees and push the hips back. Keep the weight close and stop where you can still control your back position.'],
 [/deadlift/, 'Brace, keep the load close to your legs, and stand tall without leaning back at the top.'],
 [/bench press/, 'Plant both feet. Lower under control with wrists stacked above the elbows, then press back up.'],
 [/shoulder press|military press/, 'Keep ribs stacked over hips. Press overhead without leaning back or shrugging excessively.'],
 [/row/, 'Hold your trunk steady and pull with your elbows. Lower without letting your torso rise.'],
 [/pullup|chinup|pull-up|chin-up/, 'Begin from a controlled hang. Drive the elbows down and avoid swinging.'],
 [/lunge/, 'Take a stable step, lower under control, and keep the front knee tracking with your toes.'],
 [/lateral raise/, 'Keep a soft elbow bend and lift without swinging the torso.'],
 [/curl/, 'Keep the upper arm steady and control the return rather than swinging the weight.'],
 [/^plank$/, 'Stack elbows under shoulders, brace your trunk, and keep hips in line with your shoulders and heels.']
];
export function formGuide(exercise){
 const name=String(exercise?.name??'').trim().toLowerCase();
 const guide=guides.find(([re])=>re.test(name));
 const cue=guide?.[1]??cues.find(([re])=>re.test(name))?.[1];
 const visual=guide?`<svg width="100%" viewBox="0 0 360 180" role="img" aria-label="Side-view start and finish positions"><rect width="360" height="180" rx="14" fill="#122433"/>${draw(...guide[2])}<g transform="translate(180 0)">${draw(...guide[3])}</g><text x="12" y="168" fill="white" font-size="12">START</text><text x="192" y="168" fill="white" font-size="12">FINISH</text></svg>`:demo(exercise,{staticOnly:true});
 return visual?`<figure class="form-guide"><h3>Form at a glance</h3>${visual}<figcaption>${cue??'Simplified diagram. Refer to the technique steps for setup and movement details.'}</figcaption></figure>`:'';
}
