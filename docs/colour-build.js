const {board,gradeBuild}=typeof module!=='undefined'?require('./pathway-model.js'):PathwayModel

const boards=[
  board('Essentials',
    'What lets a number stand out among coloured dots? Start with the two cone types compared by the red–green system. Build one route to recognising the figure, without the optical media or spoken response.',
    [
      ['cones','L and M cones',6],['bipolar','Midget bipolar cells',7],
      ['ganglion','Midget ganglion cells',8],['bundle','Papillomacular bundle',9],
      ['nerve','Optic nerve (II)',10],['chiasm','Optic chiasm',11],
      ['tract','Optic tract',17],['p','Parvocellular LGN',16],
      ['rad','Macular optic radiations',15],['v1','Primary visual cortex (V1)',14],
      ['v2','Visual area V2',13],['ventral','V4 and ventral visual networks',12],
      ['figure','Recognise the figure',18]
    ],
    ['cones bipolar ganglion bundle nerve chiasm tract p rad v1 v2 ventral figure'],
    [['parasol','Parasol ganglion cells'],['pretectum','Pretectal nuclei'],['k','Koniocellular LGN']],
    'One cone cannot distinguish wavelength from brightness. Retinal circuits compare L and M signals. The fine-detail pathway carries that contrast to cortex, where groups of dots become a figure. Ishihara mainly screens red–green discrimination; a normal result does not exclude blue–yellow loss.'),
  board('From light to contrast',
    'Trace light from the tear film through the eye. At the macula, build a simplified centre–surround comparison. Bring the centre input and the outer retinal surround together at the midget bipolar stage, then follow the signal out of the eye.',
    [
      ['tear','Tear film',0],['cornea','Cornea',1],['aqueous','Aqueous humour',2],
      ['pupil','Pupil',3],['lens','Lens',4],['vitreous','Vitreous',5],
      ['image','Focused macular image',11],['centre','Single central L or M cone',10],
      ['surround','Neighbouring cones',17],['horizontal','Horizontal cell feedback',16],
      ['bipolar','Midget bipolar response',9],['ganglion','Opponent midget ganglion cell',8],
      ['bundle','Papillomacular bundle',7],['disc','Temporal optic disc',6],
      ['nerve','Optic nerve',12]
    ],
    ['tear cornea aqueous pupil lens vitreous image centre bipolar ganglion bundle disc nerve',
     'image surround horizontal bipolar'],
    [['rod','Rod bipolar cell'],['blue','S-ON bipolar cell'],['muscle','Ciliary muscle'],['iris','Iris dilator muscle']],
    'The pupil is an opening. The lens can filter short wavelengths before the retina samples them. Near fixation, a centre cone can dominate a midget bipolar cell. Horizontal cells influence the surround through feedback at cone terminals, not a required direct synapse onto that bipolar cell. Centre–surround comparison can preserve both fine detail and chromatic contrast.'),
  board('Three parallel streams',
    'Build three parallel routes. For each, connect the cone signal, bipolar cell, ganglion cell, thalamic relay, V1 input and the feature it emphasises. Omit the shared optic nerve, tract and radiations. Use the S-ON example for blue–yellow.',
    [
      ['lm','L versus M',0],['midgetB','Midget bipolar cells',1],
      ['midgetG','Midget ganglion cells',2],['p','Parvocellular LGN · layers 3–6',3],
      ['beta','V1 layer 4Cβ',4],['rg','Red–green contrast and fine detail',5],
      ['s','S versus combined L and M',12],['blueB','S-ON bipolar cells',13],
      ['blueG','Small bistratified ganglion cells',14],['k','Koniocellular LGN · interlaminar',15],
      ['blob','V1 superficial blobs · selected input',16],['by','Blue–yellow contrast',17],
      ['sum','Summed L and M',24],['diffuse','Diffuse bipolar cells',25],
      ['parasol','Parasol ganglion cells',26],['m','Magnocellular LGN · layers 1–2',27],
      ['alpha','V1 layer 4Cα',28],['lum','Rapid brightness changes',29]
    ],
    ['lm midgetB midgetG p beta rg','s blueB blueG k blob by','sum diffuse parasol m alpha lum'],
    [['rod','Rod bipolar cells'],['pretectum','Pretectal nuclei'],['medial','Medial geniculate nucleus'],['feedback','V1 layer 6 feedback']],
    'Compare L with M for red–green contrast; add them for luminance. The S-ON route compares S with longer-wavelength signals. The first boxes describe the inputs being compared across each circuit, not subtraction by one cone. These are dominant routes, not sealed channels: retinal inputs can mix, S-OFF pathways differ, and cortical neurons combine signals.'),
  board('Colour across the midline',
    'A red dot moves just to either side of fixation. For each visual hemifield, map the dot onto both maculae. Trace each fibre population through the chiasm, then join the two views in the correct tract and continue to V1.',
    [
      ['rf','Right visual field',6],['lf','Left visual field',24],
      ['lt','Left temporal macula',1],['rn','Right nasal macula',13],
      ['ln','Left nasal macula',19],['rt','Right temporal macula',31],
      ['ltPath','Left nerve · uncrossed fibres',2],['rnPath','Right nerve · crossing fibres',14],
      ['lnPath','Left nerve · crossing fibres',20],['rtPath','Right nerve · uncrossed fibres',32],
      ['ltc','Left optic tract',9],['rtc','Right optic tract',27],
      ['lp','Left parvocellular LGN',10],['rp','Right parvocellular LGN',28],
      ['lr','Left macular radiations',11],['rr','Right macular radiations',29],
      ['lv','Left occipital pole · V1',17],['rv','Right occipital pole · V1',35]
    ],
    ['rf lt ltPath ltc lp lr lv','rf rn rnPath ltc','lf ln lnPath rtc rp rr rv','lf rt rtPath rtc'],
    [['left','Left pretectum'],['right','Right pretectum'],['commissure','Anterior commissure']],
    'Nasal retinal fibres cross; temporal fibres stay on their side. A chiasmal lesion can dull colour in the temporal fields of both eyes. Beyond the chiasm, a lesion may affect the same side of space in both eyes. A central plate alone does not map those changes.'),
  board('From hue to a spoken number',
    'Begin in the red–green thalamic relay. Follow the selected colour-sensitive route through V1 and V2 to ventral cortex. Branch from hue perception to matching a colour, naming a colour and identifying a dotted numeral. Finish with the spoken number.',
    [
      ['p','Parvocellular LGN',0],['rad','Central optic radiations',1],
      ['beta','V1 layer 4Cβ',2],['blobs','V1 superficial blob circuits',3],
      ['thin','V2 thin stripes',4],['v4','V4 and ventral occipitotemporal cortex',5],
      ['hue','Perception of hue',11],['match','Match a colour sample',10],
      ['word','Retrieve the colour word',16],['name','Name the colour',15],
      ['group','Group dots by hue',22],['shape','Recognise the numeral',21],
      ['language','Retrieve the number word',20],['say','Say the number',19]
    ],
    ['p rad beta blobs thin v4 hue match','hue word name','hue group shape language say'],
    [['motor','Edinger–Westphal nucleus'],['alpha','V1 layer 4Cα'],['auditory','Primary auditory cortex']],
    'V1 compares colour across edges. Blob and interblob networks interact; V2 and ventral fusiform and lingual regions participate in recurrent processing rather than a single colour centre. Matching a colour, naming it and reading a digit are different tasks. A person with colour anomia may match colours yet fail to name them. Naming the hue is not required to read the numeral.')
]
if(typeof module!=='undefined')module.exports={boards,gradeBuild}
