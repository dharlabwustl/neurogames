// Each row is a named, directed teaching route. Shared IDs merge at branch points.
// The last number is a suggested study position only; grading never uses it.
function board(title,task,rows,paths,extras,lesson){
  const labels=Object.fromEntries(rows.map(([id,name])=>[id,name]))
  const layout=Object.fromEntries(rows.map(([id,,slot])=>[slot,id]))
  const arrows=new Set()
  for(const route of paths){
    const ids=route.split(' ')
    ids.slice(1).forEach((id,i)=>arrows.add(ids[i]+':'+id))
  }
  const distractors=Object.fromEntries(extras.map(([id,name])=>[id,name]))
  return {title,task,layout,arrows,labels:{...labels,...distractors},distractors,lesson}
}

const boards=[
  board('Essentials',
    'How does a tiny letter reach visual cortex? Build one route from the cornea to the occipital pole. Use 11 names and leave two out. Skip side branches and the steps for naming the letter.',
    [
      ['cornea','Cornea',6],['lens','Lens',7],['cone','Foveal cones',8],
      ['bipolar','Bipolar cells',9],['ganglion','Retinal ganglion cells',10],
      ['nerve','Optic nerve (II)',16],['chiasm','Optic chiasm',15],
      ['tract','Optic tract',14],['lgn','Lateral geniculate nucleus',13],
      ['radiations','Optic radiations',12],['v1','Primary visual cortex at occipital pole',18]
    ],
    ['cornea lens cone bipolar ganglion nerve chiasm tract lgn radiations v1'],
    [['pretectum','Pretectal nuclei'],['ciliary','Ciliary ganglion']],
    'The cornea and lens focus the letter. Foveal cones sample its edges, and bipolar cells relay the signal to ganglion cells. Their axons form the optic nerve. At the chiasm, nasal fibres cross. Each tract now carries the opposite visual field. The lateral geniculate nucleus relays the signal through the optic radiations to visual cortex.'),
  board('From light to a letter',
    'Build the optical path from the tear film, then follow the fine-detail signal to recognition. Add three parallel retinal targets along the way for reflexes, orienting and biological timing.',
    [
      ['tear','Tear film',0],['cornea','Cornea',1],['aqueous','Aqueous humour',2],
      ['pupil','Pupil',3],['lens','Lens',4],['vitreous','Vitreous',5],
      ['cone','Foveal cone',11],['bipolar','Midget bipolar cell',10],['ganglion','Midget ganglion cell',9],
      ['bundle','Papillomacular bundle',8],['nerve','Optic nerve (II)',7],['chiasm','Optic chiasm',6],
      ['tract','Optic tract',13],['lgn','Lateral geniculate nucleus',14],
      ['radiations','Macular optic radiations',15],['v1','Primary visual cortex at occipital pole',16],
      ['v2','Visual area V2',17],['v4','Visual area V4',23],
      ['word','Left ventral occipitotemporal word-form region',22],
      ['pretectum','Pretectal nuclei',20],['colliculus','Superior colliculus',26],
      ['clock','Suprachiasmatic nucleus',12]
    ],
    ['tear cornea aqueous pupil lens vitreous cone bipolar ganglion bundle nerve chiasm tract lgn radiations v1 v2 v4 word',
     'tract pretectum','tract colliculus','chiasm clock'],
    [['medial','Medial geniculate nucleus'],['ciliary','Ciliary ganglion'],['motor','Oculomotor nerve (III)'],['rod','Rod photoreceptor'],['inferior','Inferior colliculus']],
    'Light passes through optical media; the cone converts it into a neural signal. The tract carries many retinal outputs, not just midget axons. Circadian fibres leave near the chiasm. The ventral sequence is a simplified route for learned letter strings, not a requirement for every acuity test.'),
  board('Two eyes, two hemifields',
    'Start with a small detail just left or right of fixation. Map each detail into both eyes, follow its fibres at the chiasm and reunite the two views in the correct tract. End at each occipital pole.',
    [
      ['rightField','Right visual field',6],['leftField','Left visual field',24],
      ['lt','Left temporal macula',1],['rn','Right nasal macula',13],
      ['ln','Left nasal macula',19],['rt','Right temporal macula',31],
      ['ltPath','Left nerve · uncrossed at chiasm',2],['rnPath','Right nerve · crossed at chiasm',14],
      ['lnPath','Left nerve · crossed at chiasm',20],['rtPath','Right nerve · uncrossed at chiasm',32],
      ['leftTract','Left optic tract',9],['rightTract','Right optic tract',27],
      ['leftLGN','Left lateral geniculate nucleus',10],['rightLGN','Right lateral geniculate nucleus',28],
      ['leftRad','Left macular radiations',11],['rightRad','Right macular radiations',29],
      ['leftV1','Left occipital pole (V1)',17],['rightV1','Right occipital pole (V1)',35]
    ],
    ['rightField lt ltPath leftTract leftLGN leftRad leftV1','rightField rn rnPath leftTract',
     'leftField ln lnPath rightTract rightLGN rightRad rightV1','leftField rt rtPath rightTract'],
    [['leftPre','Left pretectum'],['rightPre','Right pretectum'],['leftDisc','Left optic disc blind spot'],['rightDisc','Right optic disc blind spot']],
    'The image reverses left and right. Only nasal retinal fibres cross. Each tract therefore represents the opposite visual field from both eyes, while the LGN still separates inputs by eye. Crossed and uncrossed labels refer to fibre populations, not entire nerves.'),
  board('Parallel channels',
    'From the optic tract, build the two principal geniculate streams for fine detail and rapid change. Include the eye-specific layer groups, their cortical input layers and the separate koniocellular route.',
    [
      ['tract','Optic tract',12],['midget','Midget ganglion axons',1],['parasol','Parasol ganglion axons',13],
      ['other','Selected blue–yellow retinal axons',25],
      ['p','Parvocellular stream',2],['m','Magnocellular stream',14],['k','Koniocellular stream',26],
      ['pc','Opposite eye · LGN layers 4 and 6',3],['pi','Same eye · LGN layers 3 and 5',9],
      ['mc','Opposite eye · LGN layer 1',15],['mi','Same eye · LGN layer 2',21],
      ['ki','Interlaminar LGN cells',27],
      ['beta','V1 layer 4Cβ',4],['alpha','V1 layer 4Cα',16],['upper','Selected V1 layers 2–3 projections',28],
      ['detail','Fine spatial detail',5],['motion','Rapid luminance changes',17],['colour','Blue–yellow signals',29]
    ],
    ['tract midget p pc beta detail','p pi beta','tract parasol m mc alpha motion','m mi alpha',
     'tract other k ki upper colour'],
    [['sc','Superior colliculus'],['mg','Medial geniculate nucleus'],['ew','Edinger–Westphal nucleus'],['v6','V1 layer 6 feedback']],
    'The first split sorts axons already travelling in the tract. Same and opposite refer to the eye relative to the LGN. The last boxes describe functional biases, not exclusive functions. Koniocellular projections are heterogeneous.'),
  board('Focus a near card',
    'Build the near response from cortical drive. Separate accommodation, pupillary constriction and convergence. Follow the focusing branch through the change in zonular tension.',
    [
      ['cortex','Cortical near drive',12],['mid','Midbrain near network',13],
      ['ew','Edinger–Westphal nucleus',7],['iii','Parasympathetic III fibres',8],
      ['cg','Ciliary ganglion',9],['short','Short ciliary nerves',10],
      ['muscle','Ciliary muscle contracts',4],['zonule','Zonular tension falls',3],['lens','Lens rounds',2],
      ['iris','Iris sphincter contracts',16],['small','Pupil narrows',17],
      ['pool','Medial rectus motor pools',19],['somatic','Somatic III fibres',20],
      ['rectus','Both medial recti contract',21],['converge','Eyes converge',22]
    ],
    ['cortex mid ew iii cg short muscle zonule lens','short iris small','mid pool somatic rectus converge'],
    [['long','Long ciliary nerves'],['scg','Superior cervical ganglion'],['lr','Lateral recti contract'],['flat','Lens flattens']],
    'Somatic III fibres reach the medial recti without a ciliary ganglion synapse. Parasympathetic fibres relay in that ganglion. Ciliary contraction relaxes the zonules so the lens rounds, while iris sphincter contraction narrows the aperture.')
]

function gradeBuild(model,cells,edges){
  const keys=edges.map(([a,b])=>cells[a]+':'+cells[b])
  const hits=new Set(keys.filter(k=>model.arrows.has(k)))
  const missing=[...model.arrows].filter(k=>!hits.has(k))
  const wrong=keys.find(k=>!model.arrows.has(k))
  const extra=cells.find(id=>Object.hasOwn(model.distractors,id))
  const name=id=>model.labels[id]||'Unlabelled box'
  let hint=''
  if(extra)hint=name(extra)+' is outside this selected route.'
  else if(wrong){
    const [a,b]=wrong.split(':')
    hint=name(a)+' → '+name(b)+': '+(model.arrows.has(b+':'+a)?'the arrow is reversed.':
      'not a direct step in this model. '+model.lesson)
  }else if(missing.length){
    const gap=missing.find(k=>k.split(':').every(id=>cells.includes(id)))
    hint=gap?'Missing link: '+gap.split(':').map(name).join(' → ')+'.':'Place the remaining structures and connect each direct step.'
  }
  return {hits,missing,hint,complete:!missing.length&&!wrong&&!extra&&keys.length===hits.size}
}
if(typeof module!=='undefined')module.exports={boards,gradeBuild}
