import json, pathlib, sys
raw = json.load(open(sys.argv[1]))
M = dict(zip('abdominals adductors abductors biceps calves chest forearms glutes hamstrings lats lower_back middle_back quadriceps shoulders traps triceps'.split(),'abs adductors glutes biceps calves chest forearms glutes hamstrings lats lower-back upper-back quads shoulders traps triceps'.split()))
E = {'body only':'Bodyweight','e-z curl bar':'EZ Bar','exercise ball':'Stability Ball','foam roll':'Foam Roller'}
O = {'strength':'Strength','stretching':'Mobility','plyometrics':'Conditioning','cardio':'Conditioning'}
out=[]
for e in raw:
    groups=list(dict.fromkeys(M[m] for muscle in e['primaryMuscles']+e['secondaryMuscles'] if (m:=muscle.replace(' ','_')) in M))
    steps=[s.strip() for s in e['instructions'] if s.strip()]
    if not groups or len(steps)<2 or e['category'] not in O or 'neck' in e['primaryMuscles']: continue
    name=e['name']; equipment=e.get('equipment') or 'other'; obj=O[e['category']]
    if obj=='Strength' and e['mechanic']=='isolation': obj='Hypertrophy'
    if any(s in name.lower() for s in ('side bend','side bridge','oblique','russian twist')): groups=list(dict.fromkeys(['obliques']+groups))
    out.append(dict(id=e['id'],name=name,groups=groups,equipment='Jump Rope' if e['id']=='Rope_Jumping' else E.get(equipment,equipment.title()),difficulty=e['level'].title().replace('Expert','Advanced'),objective=obj,steps=steps))
assert len(out)>=200 and len({e['id'] for e in out})==len(out)
pathlib.Path('src/catalog.js').write_text('// Text adapted from Free Exercise DB. See docs/CATALOG.md.\nexport const exercises = '+json.dumps(out,ensure_ascii=False,separators=(',',':'))+';\n')
print(f'{len(out)} exercises written')
