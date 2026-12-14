// Original MuscleAtlas movement diagrams. Coordinates: head, neck, pelvis, elbow, hand, knee, foot.
const standing='124,34 124,53 124,106 126,81 127,106 124,140 123,174';
const sit='138,70 138,88 105,122 151,97 165,96 150,136 129,174';
const hinge='163,72 154,87 105,107 154,116 153,143 126,142 126,174';
const floor='175,129 160,138 106,143 148,153 146,174 75,152 41,174';
const floorLow='175,153 158,156 106,158 135,151 150,174 74,165 41,174';
const press='164,137 151,143 103,143 148,110 148,75 83,145 79,174';
const pressLow='164,137 151,143 103,143 127,139 133,105 83,145 79,174';
const row='165,68 151,82 102,109 147,111 145,143 127,142 122,174';
const specs=[
 [/^(push[- ]?ups?|pushups?)$/,floor,floorLow],
 [/^(bodyweight squat|bodyweight squats|air squat|squat|barbell squat|dumbbell squat|goblet squat)$/,standing,sit,'squat'],
 [/^(barbell deadlift|deadlift|dumbbell deadlift)$/,standing,hinge,'bar'],
 [/^(romanian deadlift|barbell romanian deadlift|dumbbell romanian deadlift)$/,standing,'169,70 154,81 103,105 151,110 145,140 120,136 120,174','bar'],
 [/^(barbell bench press|barbell bench press - medium grip|bench press|dumbbell bench press)$/,pressLow,press,'benchbar'],
 [/^(dumbbell bicep curl|dumbbell curl|standing dumbbell curl|dumbbell biceps curl|barbell curl|biceps curl|hammer curls?)$/,standing,'124,34 124,53 124,106 126,81 151,57 124,140 123,174','hand'],
 [/^(bent over barbell row|bent-over barbell row|bent over dumbbell row|bent-over dumbbell row|barbell row)$/,row,'165,68 151,82 102,109 120,89 134,110 127,142 122,174','hand'],
 [/^(lunges?|bodyweight lunges?|forward lunges?|dumbbell lunges?)$/,standing,'128,66 128,82 121,123 127,110 125,132 152,134 154,174','lunge'],
 [/^(glute bridge|butt lift \(bridge\)|hip bridge)$/, '186,154 170,163 120,166 155,174 122,174 82,134 57,174','186,154 170,163 116,140 155,174 122,174 82,134 57,174'],
 [/^(plank|forearm plank|front plank)$/, '169,134 155,143 102,151 151,174 179,174 73,158 42,174',null],
 [/^(standing calf raises?|bodyweight standing calf raises?)$/, standing, '124,24 124,43 124,96 126,71 127,96 124,130 123,163','calf'],
 [/^(pull[- ]?ups?|chin[- ]?ups?)$/, '123,68 123,86 123,128 117,53 119,19 127,151 113,170','123,14 125,32 125,87 103,54 119,19 127,119 113,144','pull'],
 [/^(jump rope|rope jumping|jumping rope|skipping rope)$/,standing,'124,26 124,46 124,99 147,71 151,92 123,131 120,165','rope'],
 [/^(standing military press|barbell shoulder press|overhead press|dumbbell shoulder press|standing dumbbell press)$/, '124,34 124,53 124,106 148,75 148,49 124,140 123,174','124,34 124,53 124,106 129,34 129,11 124,140 123,174','hand'],
 [/^(side lateral raises?|lateral raises?|dumbbell lateral raises?)$/,standing,'124,34 124,53 124,106 158,57 186,57 124,140 123,174','lateral'],
 [/^(crunches|abdominal crunches)$/, '188,159 169,167 114,168 164,149 177,148 80,134 55,174','168,131 156,144 114,168 152,128 160,120 80,134 55,174'],
 [/^(bodyweight step[- ]ups?|step[- ]ups?)$/, '124,49 124,68 124,116 131,90 144,106 159,121 174,145','178,19 178,39 178,85 184,65 194,85 176,114 174,145','step']
];
const parse=s=>s.split(' ').map(pair=>pair.split(',').map(Number));
const x=(p,n)=>p[n][0], y=(p,n)=>p[n][1];
const paint=(a,b,type,moving)=>{
 const seq=b?[a,b,a]:[a], anim=(attr,read)=>moving&&b?`<animate attributeName="${attr}" dur="3.6s" values="${seq.map(read).join(';')}" keyTimes="0;.5;1" calcMode="spline" keySplines=".4 0 .6 1;.4 0 .6 1" repeatCount="indefinite"/>`:'';
 const line=(f,color='#75dbc6',sw=6)=>{const get=(p,n)=>f(p)[n];return `<line x1="${get(a,0)}" y1="${get(a,1)}" x2="${get(a,2)}" y2="${get(a,3)}" stroke="${color}" stroke-width="${sw}">${['x1','y1','x2','y2'].map((k,i)=>anim(k,p=>get(p,i))).join('')}</line>`};
 const seg=(i,j,c,s)=>line(p=>[...p[i],...p[j]],c,s);
 const circle=(i,r,c)=>`<circle cx="${x(a,i)}" cy="${y(a,i)}" r="${r}" fill="${c}">${anim('cx',p=>x(p,i))}${anim('cy',p=>y(p,i))}</circle>`;
 const arm=type==='lateral'?line(p=>[x(p,1),y(p,1),248-x(p,4),y(p,4)],'#568b9e',5):'';
 const leg=type==='lunge'?line(p=>[x(p,2),y(p,2),89,174],'#568b9e',5):'';
 const equipment=(['squat','bar','benchbar','hand'].includes(type))?line(p=>{const n=type==='squat'?1:4;return [x(p,n)-10,y(p,n),x(p,n)+10,y(p,n)];},'#f4bd65',7):'';
 return `<g stroke-linecap="round"><path d="M28 178H219" stroke="#345567"/>${type==='benchbar'?'<path d="M94 151H179 M107 151V178 M161 151V178" stroke="#55768b" stroke-width="4"/>':''}${type==='pull'?'<path d="M83 19H160" stroke="#f4bd65" stroke-width="5"/>':''}${type==='step'?'<path d="M162 177V146H210V177" fill="none" stroke="#55768b" stroke-width="4"/>':''}${arm}${leg}${seg(1,2,'#75dbc6',11)}${seg(1,3)}${seg(3,4)}${seg(2,5)}${seg(5,6)}${(type==='calf')?line(p=>[x(p,6),y(p,6),135,175]):''}${type==='rope'?'<path d="M151 96Q220 131 154 174" fill="none" stroke="#f4bd65" stroke-width="2" stroke-dasharray="4 4"/>':''}${circle(0,10,'#d8f7f0')}${[1,2,3,5].map(i=>circle(i,3.1,'#d8f7f0')).join('')}${equipment}</g>`;
};
export function demo(exercise,{staticOnly=false}={}){
 const name=String(exercise?.name??'').trim().toLowerCase();
 const record=specs.find(([match])=>match.test(name));
 if(!record)return '';
 const [,start,end,gear]=record;
 // Illustrate external load only when explicitly named; generic diagrams use bodyweight.
 const type=gear==='squat'&&!/barbell|dumbbell|goblet/.test(name)?null:gear;
 const a=parse(start),b=end?parse(end):null;
 const reduced=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
 if(b&&(reduced||staticOnly))return `<svg viewBox="0 0 496 207" width="100%" role="img" aria-label="Original start and end position diagrams"><rect width="496" height="207" rx="14" fill="#122433"/><text x="15" y="198" fill="white" font-size="12">START</text><text x="266" y="198" fill="white" font-size="12">END</text>${paint(a,null,type,false)}<g transform="translate(248 0)">${paint(b,null,type,false)}</g></svg>`;
 return `<svg viewBox="0 0 248 190" width="100%" role="img" aria-label="Original simplified movement diagram"><rect width="248" height="190" rx="14" fill="#122433"/>${paint(a,b,type,!staticOnly)}</svg>`;
}
