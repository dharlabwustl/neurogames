// Only cache the workbook's public static files. Query parameters select games client-side.
const prefix = 'neurounbox:' + self.registration.scope + ':'
const cacheName = prefix + 'v77'
const files = [
  'cranial-lab.html', 'cranial-labs.js', 'cranial-lab.js',
  'cranial-teaching.js', 'cranial-contrasts.js', 'cranial-maps.js',
  'acuity-assignment.js',
  'acuity-build.html','acuity-build.js','acuity-board.js',
  'pathway-model.js','pathway-build.css','voice-input.js','colour-build.html','colour-build.js',
  'fields-build.html','fields-build.js',
  'smell-build.html','smell-build.js',
  'light-build.html','light-build.js',
  'swing-build.html','swing-build.js',
  'near-build.html','near-build.js',
  'lids-build.html','lids-build.js',
  'pursuit-build.html','pursuit-build.js',
  'cranial-build.html','cranial-build.js',
  'trochlear-build.html','trochlear-build.js',
  'acuity-lab.html', 'acuity-lab.js',
  'cranial-pathway.html', 'cranial-pathway.js',
  'cranial-exam.html', 'cranial-exam.js',
  'olfactory.html', 'olfactory.js', 'reveal-flow.js',
  'swallow-flow.js', 'swallow-flow.css',
  'swallow-atlas.js', 'swallow-phases.png', 'swallow-nuclei.png',
  'swallowing.html', 'swallowing.js', 'swallow-model.js',
  'ls-cards.html',
  ...[
    'trunk-lateral-flexion.webp','hip-flexion.webp','hip-extension.webp','hip-abduction.webp',
    'hip-adduction.webp','hip-internal-rotation.webp','hip-external-rotation.webp','knee-extension.webp',
    'knee-flexion.webp','ankle-dorsiflexion.webp','ankle-plantarflexion.webp','foot-inversion.webp',
    'foot-eversion.webp','great-toe-extension.webp','great-toe-flexion.webp','lesser-toe-extension.webp',
    'lesser-toe-flexion.webp','great-toe-abduction.webp','toe-spreading.webp','toe-adduction.webp',
  ].map(file=>'ls-images/movements/'+file),
  ...['hamstring','lateralHamstring','posteriorTibial'].map(id=>'ls-images/'+id+'.svg'),
  'clinical-reflexes.html','clinical-model.js','clinical-plates.js','clinical-game.js',
  'ls-plates.js','ls-study.js','ls-study-model.js','ls-atlas.js','ls-build.html','ls-study.html','ls-sensory.html','ls-reflexes.html',
  ...'trendelenburg heel toe squeeze patellar achilles adductor'.split(' ').map(id=>'ls-images/'+id+'.png'),
  'curriculum.js','track.js','named-tests.html','named-tests.js',
  ...['froment','pinch','wall','jobe','lift'].map(id=>'test-images/'+id+'.png'),
  'brachial-arrows.js',
  'guided.js',
  'plexus-lessons.js',
  'muscle-cards.html','muscle-cards.js',
  'muscle-quiz.html','muscle-quiz.js',
  'reflexes.html','reflex-model.js',
  'reflex-arc.js','reflex-game.js',
  ...['biceps','triceps','brachioradialis','deltoid'].map(id=>'reflex-images/'+id+'.png'),
  'connections.css','sensory.html','sensory-model.js',
  'sensory-images.js','sensory-atlas.js','sensory-map.js','sensory-map.css',
  'sensory-images/shoulder.svg',
  ...'anterior posterior lateral palmar dorsal'.split(' ').map(view=>'sensory-images/'+view+'.webp'),
  'name-search.js',
  'motor.html','motor-model.js','motor-cues.js','motor-images.js','motor.js',
  'myotomes.html','myotomes.js',
  ...[
    'rhomboid-major.webp',
    'rhomboid-minor.webp',
    'serratus-anterior.webp',
    'subclavius.webp',
    'pectoralis-minor.webp',
    'pectoralis-major.webp',
    'latissimus-dorsi.webp',
    'supraspinatus.webp',
    'infraspinatus.webp',
    'subscapularis.webp',
    'teres-major.webp',
    'teres-minor.webp',
    'deltoid.webp',
    'coracobrachialis.webp',
    'biceps-brachii.webp',
    'brachialis-primary-supply.webp',
    'triceps-brachii.webp',
    'anconeus.webp',
    'brachioradialis.webp',
    'supinator.webp',
    'pronator-teres.webp',
    'pronator-quadratus.webp',
    'flexor-carpi-radialis.webp',
    'palmaris-longus.webp',
    'flexor-carpi-ulnaris.webp',
    'extensor-carpi-radialis-longus.webp',
    'extensor-carpi-radialis-brevis.webp',
    'extensor-carpi-ulnaris.webp',
    'flexor-digitorum-superficialis.webp',
    'flexor-digitorum-profundus-digits-2-3.webp',
    'flexor-digitorum-profundus-digits-4-5.webp',
    'flexor-pollicis-longus.webp',
    'extensor-digitorum.webp',
    'extensor-indicis.webp',
    'extensor-digiti-minimi.webp',
    'extensor-pollicis-longus.webp',
    'extensor-pollicis-brevis.webp',
    'abductor-pollicis-longus.webp',
    'abductor-pollicis-brevis.webp',
    'flexor-pollicis-brevis-superficial-head.webp',
    'flexor-pollicis-brevis-deep-head.webp',
    'opponens-pollicis.webp',
    'adductor-pollicis.webp',
    'lumbricals-1-2.webp',
    'lumbricals-3-4.webp',
    'dorsal-interossei.webp',
    'palmar-interossei.webp',
    'abductor-digiti-minimi.webp',
    'opponens-digiti-minimi.webp',
    'flexor-digiti-minimi-brevis.webp',
    'palmaris-brevis.webp',
  ].map(file=>'muscles/'+file),
  ...'shoulder forward back elbow straighten spread close wrist flex prone supine knuckle'.split(' ').map(id=>'movements/'+id+'.webp'),
  'index.html','brachial-plexus.html','lumbosacral-plexus.html','anatomy.html',
  'game.html','trace.html','core.html','cards.html','practice.html','tiles.html',
  'anatomy.js','trace.js','trace-model.js','plexus-model.js','ls-model.js',
  'ls-play.js','ls-rounds.js','ls.js','mobile.js','mobile.css','app.webmanifest','icon.svg'
]
const urls = new Set(files.map(file=>new URL(file,self.registration.scope).href))
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll([...urls])))
})
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    for (const key of await caches.keys()) {
      if (key.startsWith(prefix) && key!==cacheName) await caches.delete(key)
    }
    await self.clients.claim()
  })())
})
self.addEventListener('fetch',event=>{
  if (event.request.method!=='GET') return
  const url = new URL(event.request.url)
  url.search = ''
  const key = url.href===self.registration.scope ? new URL('index.html',url).href : url.href
  if (!urls.has(key)) return
  event.respondWith((async()=>{
    const cache = await caches.open(cacheName)
    if (!self.navigator.onLine || key.startsWith(self.registration.scope+'muscles/')) {
      const saved = await cache.match(key)
      if (saved) return saved
    }
    try {
      const response = await fetch(event.request,{cache:'no-cache',signal:AbortSignal.timeout(6000)})
      if (response.ok && !response.redirected) await cache.put(key,response.clone())
      return response
    } catch (error) {
      const fallback = await cache.match(key)
      if (!fallback) throw error
      return fallback
    }
  })())
})
