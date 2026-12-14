// Original, bilaterally mirrored anatomical illustration.
const outline='M110 12C91 12 84 27 87 47L92 63 97 68 96 78Q89 85 75 87Q50 87 42 105Q35 124 34 151L29 185Q20 208 18 240L14 258 8 269 7 284Q9 291 15 282L18 273 19 294Q24 301 27 290L31 263 38 242Q47 220 51 195Q61 174 66 144L73 165Q78 186 72 211Q65 233 66 255Q68 278 73 299L78 334Q77 353 83 380L88 416 83 430Q82 438 94 439L105 437 103 419 106 390Q112 360 103 335L109 276 110 267';
const shoulders='M68 93Q48 91 43 111L41 132Q60 132 66 117Z';
const forearms='M39 190Q52 183 48 198Q43 222 29 252L22 254Q23 218 30 202Z M36 202Q34 222 27 245';
const calves='M83 331Q91 326 91 339L92 366Q87 382 83 375Q77 363 81 343Z M95 335Q103 328 104 345Q110 358 102 377Q97 384 94 367Z M92 377Q97 388 98 412L93 414Q90 397 92 377Z';
const front={
chest:'M108 93Q91 88 70 103L65 122Q81 139 107 125Z M73 108Q90 101 104 102 M72 117Q88 113 104 111',
shoulders,
biceps:'M62 131Q49 148 47 176L40 187Q35 182 37 169L43 141Q51 134 62 131Z M49 145Q42 161 42 177',
triceps:'M38 144L33 175Q32 184 37 186L42 148Z',
forearms,
abs:'M108 129Q99 127 92 134L92 148Q101 152 108 147Z M108 152Q99 155 92 151L93 164Q101 168 108 164Z M108 169Q99 173 93 169L95 183Q101 187 108 183Z M108 188Q101 191 96 187Q95 208 108 219Z',
obliques:'M70 129Q79 137 88 137Q85 157 91 184L99 208Q84 201 77 190Q81 176 75 162Z M77 144l8 10m-7 0 8 10m-6 0 7 10',
quads:'M77 210Q62 236 73 278L80 313Q88 321 91 307Q87 272 85 253Q79 233 77 210Z M81 209Q95 211 100 227Q94 247 99 268Q102 291 93 311Q90 295 90 272Z',
adductors:'M102 231Q111 244 106 274L100 294Q101 262 99 249Z',
calves:'M80 335Q89 350 88 374L91 405Q84 398 81 374Q78 353 80 335Z M99 333Q107 351 103 380L99 408Q94 407 94 391L94 359Z'
};
const rear={
traps:'M108 77Q103 86 91 87L78 94 90 105Q96 113 105 139L108 151Z M101 88Q100 108 106 131',
shoulders,
'upper-back':'M78 103Q69 111 66 128Q81 138 96 126Q91 113 78 103Z M71 123Q80 122 89 124',
lats:'M66 133Q85 142 97 130Q103 150 100 174Q88 191 78 200Q81 181 74 161Z M75 145Q92 158 92 175',
'lower-back':'M107 153Q102 176 98 183Q88 193 83 203Q95 203 108 213Z',
triceps:'M59 136Q47 136 42 143Q37 162 36 182L42 186Q56 173 59 136Z M49 144L43 174',
forearms,
glutes:'M78 205Q92 205 108 216L108 245Q102 257 88 252Q73 247 69 235Q71 215 78 205Z M76 223Q91 222 104 232',
hamstrings:'M71 245Q78 256 89 257Q87 274 90 288L87 321Q82 321 79 308L73 278Z M92 257Q102 256 108 248Q111 263 104 284L98 318Q91 320 91 309Q96 281 92 257Z',
calves
};
const names={abs:'Abdominals',quads:'Quadriceps',lats:'Latissimus dorsi',traps:'Trapezius'};
export function anatomy(view='front',selected=''){
  const back=view==='back'||view==='rear', region=back?'rear':'front', muscles=back?rear:front;
  const paired=d=>'<path d="'+d+'"/><path transform="translate(220 0) scale(-1 1)" d="'+d+'"/>';
  const art=Object.entries(muscles).map(([id,d])=>{
    const name=names[id]||id.replace('-',' ').replace(/^./,s=>s.toUpperCase()), active=selected===id;
    return '<g role="button" tabindex="0" aria-label="'+name+'" aria-pressed="'+active+'" data-muscle="'+id+'" class="muscle muscle-'+id+(active?' selected':'')+'"><title>'+name+'</title>'+paired(d)+'</g>';
  }).join('');
  return '<svg class="anatomy-map" viewBox="0 0 220 450" xmlns="http://www.w3.org/2000/svg" role="group" aria-label="'+region+' anatomical muscle map"><style>.anatomy-map .muscle{fill:var(--muscle-fill,#52677b);stroke:var(--muscle-stroke,#263647);stroke-width:1;cursor:pointer;outline:none}.anatomy-map .muscle:hover,.anatomy-map .muscle:focus-visible{fill:var(--muscle-hover,#86afad);stroke:#d7fcf5;stroke-width:2}.anatomy-map .muscle.selected{fill:var(--muscle-selected,#60e0bc);stroke:#e4fff4;stroke-width:1.5}</style><g fill="#334252" stroke="#738392" stroke-width="1">'+paired(outline+'Z')+'<path stroke="none" d="M108 13H112V267H108Z"/></g><g fill="none" stroke="#8a9bab" opacity=".7" stroke-width="1" pointer-events="none">'+(back?'<path d="M94 62Q110 69 126 62M110 73V201M88 320Q92 326 102 325M118 325Q128 326 132 320"/>':'<path d="M93 40Q101 37 105 42M115 42Q119 37 127 40M110 42l-3 10h6M101 57Q110 60 119 57M96 69Q110 75 124 69M110 83v45M80 321Q91 315 101 324M119 324Q129 315 140 321"/>')+'</g>'+art+'</svg>';
}
