// Starting content, taken from the 2026 company profile, the brand guideline and the previous website.
// It is copied into storage once. After that, edit it in the admin, not here.
import { products } from './products.ts'

type Row = { id: string; [key: string]: unknown }
const now = '2026-12-24T09:00:00.000Z'
const rows = (items: Record<string, unknown>[]): Row[] =>
  items.map((item, i) => ({ status: 'published', order: i + 1, createdAt: now, updatedAt: now, ...item, id: String(item.id ?? item.slug) }))
const img = (name: string) => `/images/${name}.jpg`

export const seed: Record<string, Row[]> = {
  settings: [{
    id: 'site',
    heroTitle: 'Clean water and\nsolar power that\nkeep working',
    heroText: 'We supply, install and monitor disinfection, water treatment, water ATMs and solar systems, for one family or a whole town.',
    heroEnergyImage: img('gojam-solar'),
    heroImage: img('woman-tap'),
    aboutImage: img('health-team'),
    heroImages: ['woman-tap', 'gojam-solar', 'moyale-kiosk', 'clara-commissioning', 'training-salt'].map(img),
    tagline: 'Technology only works when it is supported by local hands. Ours are based in Hawassa, and we stay after the installation is done.',
    stats: [['35', 'sites completed across Ethiopia and beyond'], ['17', 'systems commissioned for hospitals and health centers in 2025'], ['2024', 'founded in Hawassa by young Ethiopian engineers']],
    phones: ['+251 916 010 473', '+251 919 403 565', '+251 916 003 886'],
    email: 'abdisa@eversparktech.com',
    address: 'Guwi Stadium Kebele, Menharya Sub City\nNear Lake Side School, Hawassa, Ethiopia',
    hours: ['Monday to Friday, 8:00 AM to 6:00 PM', 'Saturday, 9:00 AM to 2:00 PM'],
    linkedin: 'https://www.linkedin.com/company/eversparktech/',
    seoTitle: 'Ever Spark Technologies | Safe water and solar energy in Ethiopia',
    seoDescription: 'Disinfection for surfaces, pools and drinking water, water ATMs, water treatment and solar systems in Ethiopia, chosen by the number of people you serve.',
  }],

  products: rows(products),

  services: rows([
    {
      slug: 'solar-power', title: 'Solar power systems', area: 'Energy', icon: 'Sun', image: img('energy-power'),
      summary: 'Panels, inverters and batteries for homes, businesses, health facilities and religious institutions.',
      body: 'Every building uses power differently. We assess the site, work out what you need to run, and size the panels, inverter and batteries to match.\n\nOur team then installs, tests and commissions the system, and stays available for maintenance.',
      points: ['Site assessment and system sizing', 'Panels, inverters and battery storage', 'Installation, testing and commissioning', 'Monitoring and maintenance after handover'],
    },
    {
      slug: 'solar-pumping', title: 'Solar water pumping', area: 'Energy', icon: 'Waves', image: img('energy-pumping'),
      summary: 'Pumps that lift water with sunlight, for farms, communities and businesses far from the grid.',
      body: 'We supply submersible and Flex pumps from international makers such as Grundfos, along with the panels and inverters that run them.\n\nWe size the pump to the depth of your source and the water you need, then install it and keep it working.',
      points: ['Submersible and Flex pumps', 'Panels and inverters sized to the pump', 'Installation and commissioning', 'Remote monitoring and maintenance'],
    },
    {
      slug: 'building-electrics', title: 'Building electrical installation', area: 'Energy', icon: 'Lightning', image: img('energy-electrics'),
      summary: 'Safe wiring and electromechanical work for homes, commercial buildings and health facilities.',
      body: 'We handle the whole job, from the first technical drawing to final testing and commissioning.\n\nWe use quality materials and follow international safety standards, to prevent short circuits, electrical hazards and damage to your equipment.',
      points: ['Technical drawings and design', 'Wiring and electromechanical installation', 'Supply of materials', 'Final testing and commissioning'],
    },
    {
      slug: 'water-disinfection', title: 'Water disinfection', area: 'Water', icon: 'Drop', image: img('omo-hands'),
      summary: 'Systems that treat anything from a 20 litre jerrycan to 8.8 million litres a day, with chlorine made from salt.',
      body: 'We are the Ethiopian agent for Clara Water AG and a partner of Aqua Research. We help you choose a system, install it, connect it to your supply and train the operators.\n\nThe only consumable is common salt.',
      points: ['Clara Standard and Clara Plus for towns and institutions', 'Aqua Research devices for homes, field teams and cities', 'Installation, commissioning and operator training', 'Rehabilitation and relocation of existing systems'],
    },
    {
      slug: 'chlorine-production', title: 'Surface and pool disinfection', area: 'Water', icon: 'Flask', image: img('training-salt'),
      summary: 'WATA devices that let a hospital, school or pool make its own disinfectant from salt and water.',
      body: 'Health facilities that rely on imported chlorine face late deliveries and uncertain quality. With a WATA device, staff make a fresh batch when they need it.\n\nThe range runs from half a litre to 60 litres in two hours.',
      points: ['WATA devices from Mini to Maxi', 'Set up and training for facility staff', 'Test kits for checking chlorine strength', 'Technical support after handover'],
    },
    {
      slug: 'water-atms', title: 'Smart water ATMs', area: 'Water', icon: 'CreditCard', image: img('moyale-kiosk'),
      summary: 'Water kiosks with digital payment, so towns can sell safe water fairly and account for every litre.',
      body: 'We build, install and support water ATMs for Ethiopian towns and institutions.\n\nLocal entrepreneurs and water committees run them. The system records what is dispensed and what is paid.',
      points: ['Card and mobile money payment', 'Remote monitoring of water level and flow', 'Training for operators and water committees', 'Usage data for planning'],
    },
    {
      slug: 'water-treatment', title: 'Water treatment and filtration', area: 'Water', icon: 'Funnel', image: '/images/products/container-open.jpg',
      summary: 'The right treatment for the water you have, whether it is muddy, salty, hard or high in fluoride.',
      body: 'Every project starts with a water test. The result decides the treatment steps and the size, so you pay only for what your water needs.\n\nWe supply reverse osmosis, UV and media filters from Moerk Water, and containerized and emergency systems from Tohkemy.',
      points: ['Water test and site assessment', 'Reverse osmosis for salt and fluoride', 'Membrane and sand filtration for muddy water', 'Installation, operator training and spare parts'],
    },
    {
      slug: 'monitoring', title: 'Remote monitoring', area: 'Support', icon: 'Broadcast', image: '/images/monitoring/dashboard.jpg',
      summary: 'Early warning for machines in medium and large factories, and live readings from your solar and water systems.',
      body: 'Machines show signs before they fail. A worn bearing shakes more, a strained motor draws more current and a failing part runs hotter. We help your team see those signs early, so a repair can be planned.\n\nThe readings travel over the mobile network to the Ever Spark Monitoring dashboard, which is already in use for water systems. We now offer it to manufacturing plants as a pilot, starting with the machines that matter most.\n\nThe same dashboard can follow Clara systems, WATA devices, solar pumps, panels and inverters.',
      points: ['Live readings, with charts and full history', 'Alarms by email, and by SMS on request', 'Scheduled reports as a PDF and a spreadsheet', 'Accounts for your own team, each with its own access', 'Installation, training and support from our team in Ethiopia'],
    },
    {
      slug: 'enterprise-software', title: 'Enterprise software', area: 'Support', icon: 'Code', status: 'draft',
      summary: 'Business systems, customer management tools, and web and mobile apps built around how your team works.',
      points: ['Planning systems adapted to your departments', 'Customer management platforms', 'Web and mobile applications'],
    },
    {
      slug: 'hardware-automation', title: 'Custom hardware automation', area: 'Support', icon: 'Cpu', status: 'draft',
      summary: 'Sensors, connected devices and automated machinery designed for a specific task.',
      points: ['Prototype to production', 'Industrial sensors and connected devices', 'Automation for specialised tasks'],
    },
  ]),

  projects: rows([
    {
      slug: 'moyale-water-atm', title: 'Every litre accounted for in Moyale', client: 'Ubuntu Water Hub Africa', location: 'Moyale and Mormora', metric: '3 smart water ATM sites', featured: true,
      image: img('moyale-crowd'), gallery: [img('moyale-kiosk'), img('moyale-install'), img('atm-wall')],
      summary: 'Smart water ATMs replaced manual vending in a dry border area, so residents can collect water at any hour.',
      body: '## The problem\nManual water vending in remote border towns loses revenue, lacks accountability and does not serve everyone equally.\n\n## What we did\nWith Ubuntu Water Hub Africa, we adapted and installed connected water ATMs that can handle harsh conditions far from the grid. We worked at three sites.\n\n## What changed\nThe ATMs record what they dispense, and the community can collect water 24 hours a day.',
      results: ['3 sites moved from manual vending to automated kiosks', 'Water access 24 hours a day', 'Every litre dispensed is recorded'],
    },
    {
      slug: 'hospital-disinfection', title: 'Disinfectant made inside the hospital', client: 'Embassy of Switzerland and Ministry of Health', location: 'Oromia, Somali and Addis Ababa', year: 'July to October 2025', metric: '17 systems at 11 health facilities', featured: true,
      image: img('health-team'), gallery: [img('west-arsi-2'), img('somali-1'), img('somali-2'), img('west-arsi-3'), img('west-arsi-1'), img('training-test')],
      summary: 'Eleven hospitals and health facilities now make their own medical grade disinfectant instead of waiting for imported chlorine.',
      body: '## The problem\nHealth facilities across Ethiopia often depend on imported chlorine that is expensive and arrives late. Without it, patients face a higher risk of infection while in care.\n\n## What we did\nBetween July and October 2025 we installed and commissioned 10 WATA and 7 Clara systems.\n\nIn West Arsi the sites include Dodola, Gambo and Malkaoda general hospitals, Negele Arsi Primary Hospital, and health centers in Adaba, Fajigole, Hasasa and Qore. In the Somali Region we worked around Gode and Jigjiga, including Karamara General Hospital, and added monitoring devices for real time tracking.\n\n## What changed\nFacilities such as Alert Comprehensive Specialised Hospital and Karamara General Hospital now make disinfectant on site.',
      results: ['10 WATA and 7 Clara systems commissioned', '11 health facilities equipped', 'Tests showed zero E. coli or coliforms and compliance with Ethiopian drinking water rules'],
    },
    {
      slug: 'west-gojam', title: 'Solar disinfection for rural West Gojam', client: 'CRS, Millennium Water Alliance and WaterAid', location: 'West Gojam, South Achefer and North Mecha', metric: '5 community sites',
      image: img('gojam-solar'), gallery: [img('gojam-carry'), img('gojam-install'), img('community-clara')],
      summary: 'Five rural communities gained a continuous supply of safe water from solar powered Clara systems.',
      body: '## The problem\nRural communities in West Gojam face a high risk of waterborne disease and have few technicians who can maintain solar powered systems.\n\n## What we did\nWorking with several international NGOs, we installed and commissioned Clara systems at five community sites.\n\n## What changed\nThe systems run on their own solar power and provide a continuous supply of safe water.',
      results: ['Clara systems commissioned at 5 sites', 'Delivered with three partner organisations'],
    },
    {
      slug: 'omo-rate', title: 'Two silent systems, running again', client: 'HEKS/EPER', location: 'Omo Rate, South Omo', metric: '2 systems restored', featured: true,
      image: img('children-omo'), gallery: [img('omo-tap'), img('omo-cabinet'), img('omo-hands')],
      summary: 'We repaired and relocated Clara systems that had fallen out of use, and returned safe water to nomadic communities.',
      body: '## The problem\nTechnology without local support often fails. In Omo Rate, essential water systems had fallen into disrepair and the community had lost its main source of safe water.\n\n## What we did\nOur technicians repaired and relocated the existing Clara systems rather than replacing them.\n\n## What changed\nBoth disinfection sites are back in full operation and serve nomadic communities in South Omo.',
      results: ['2 disinfection sites restored to full capacity', 'Existing equipment reused'],
    },
    {
      slug: 'isiolo-kenya', title: 'Assembled in Hawassa, installed in Kenya', client: 'Millennium Water Alliance Kenya', location: 'Nasorui, Isiolo County, Kenya', metric: 'First export to Kenya', featured: true,
      image: img('kenya-loading'), gallery: [img('kenya-clara-front'), img('kenya-clara-inside'), img('kenya-clara-side')],
      summary: 'Our engineers assembled and calibrated a Clara Standard system in Hawassa, then exported it to Isiolo County.',
      body: '## The problem\nWater shortages do not stop at borders, and the region needs technical teams that can deliver precise work close to where it is needed.\n\n## What we did\nOur team in Hawassa assembled and calibrated a Clara Standard system and exported it to Kenya, where it was installed at Nasorui.\n\n## What changed\nThe project took our work beyond Ethiopia and showed that local engineering can meet international standards.',
      results: ['Clara Standard assembled and calibrated in Hawassa', 'Exported and installed in Isiolo County'],
    },
    {
      slug: 'yabdo-gojela', title: 'A self reliant supply for Yabdo Gojela', client: 'CRS and ECCSDOH', location: 'Ciroo Woreda, West Hararge, Oromia', year: '2025', metric: '15 litres of disinfectant every 2 hours',
      image: img('clara-commissioning'), gallery: [img('clara-plus-hawassa')],
      summary: 'A Clara Plus system took this rural kebele from an untreated source to a fully chlorinated supply.',
      body: '## The problem\nThe community drew water from an untreated source, with the risk of waterborne disease.\n\n## What we did\nWe installed a Clara Plus system with an automatic dosing pump and laid 36 meters of 3 inch steel pipe through rocky ground. We then trained local operators.\n\n## What changed\nThe site now has a chlorinated supply that the community manages and maintains itself.',
      results: ['15 litres of disinfectant produced every 2 hours', '36 meters of 3 inch steel pipe installed', 'Local operators trained'],
    },
  ]),

  regions: rows([
    { id: 'oromia', title: 'Oromia', sites: 19, note: 'Hospitals, West Hararge and Moyale' },
    { id: 'amhara', title: 'Amhara', sites: 8, note: 'Clara installations with MWA and WaterAid' },
    { id: 'addis-ababa', title: 'Addis Ababa', sites: 3, note: 'WATA maintenance for the Health Bureau' },
    { id: 'south-west', title: 'South West', sites: 2, note: 'Clara rehabilitation in Omo Rate' },
    { id: 'sidama', title: 'Sidama', sites: 1, note: 'Maxi WATA at Alatyon Hospital' },
    { id: 'kenya', title: 'Kenya', sites: 1, note: 'Clara Standard in Isiolo' },
    { id: 'uganda', title: 'Uganda', sites: 1, note: 'Wombolozi' },
  ]),

  partners: rows([
    ['clara', 'Clara Water AG', 'https://clara-water.ch/'], ['wata', 'WATA', 'https://watatechnology.com/'], ['aqua-research', 'Aqua Research', 'https://aquaresearch.com/'], ['moerk', 'Moerk Water'], ['tohkemy', 'Tohkemy Corporation'], ['ubuntu', 'Ubuntu Water Hub Africa', 'https://waterhub.africa/'],
    ['mwa', 'Millennium Water Alliance'], ['crs', 'Catholic Relief Services'], ['heks', 'HEKS/EPER'], ['wateraid', 'WaterAid'], ['moh', 'Ministry of Health, Ethiopia'], ['switzerland', 'Embassy of Switzerland'],
  ].map(([id, title, url], i) => ({ id, title, url, kind: i < 6 ? 'Technology partner' : 'Client or implementing partner', image: `/images/partners/${id}.png` }))),

  team: rows([
    { id: 'abdisa', title: 'Abdisa Gemechu Edao', role: 'General Manager', bio: 'Sets the direction of the company and leads the team.', image: img('team-abdisa') },
    { id: 'melese', title: 'Melese Alemu Awano', role: 'Operational Manager', bio: 'Turns plans into daily operations that run on time.', image: img('team-melese') },
    { id: 'seid', title: 'Seid Kefle Gebre', role: 'Marketing Manager', bio: 'Builds lasting relationships with customers and partners.', image: img('team-seid') },
    { id: 'jebril', title: 'Jebril Huseen Kemal', role: 'Maintenance and Installation Coordinator', bio: 'Keeps systems working in the field with practical, reliable expertise.', image: img('team-jebril') },
    { id: 'mahilet', title: 'Mahilet Gezachew Tsegaye', role: 'Bookkeeping and Office Admin', bio: 'Keeps our records precise and our office welcoming.', image: img('team-mahilet') },
  ]),

  faqs: rows([
    { id: 'offer', page: 'Home page', title: 'What does Ever Spark do?', answer: 'We supply, install, monitor and maintain water and solar systems. That covers disinfectant for surfaces and pools, drinking water disinfection, water ATMs, water treatment and filtration, solar power and solar pumps.' },
    { id: 'equipment', page: 'Home page', title: 'Do you sell equipment without installation?', answer: 'Yes. We supply pumps, panels, inverters and water treatment devices on their own, and we can install and commission them if you want one team for the whole job.' },
    { id: 'people', page: 'Home page', title: 'How do you work out the number of people?', answer: 'We divide the litres a system can treat in a day by 20 litres for each person, which covers drinking, cooking and hygiene. In the finder you can change this to 5 litres, for drinking water only. The litres are the maker\u2019s ratings, so the real number depends on your water and running hours.' },
    { id: 'pools', page: 'Home page', title: 'Can WATA be used for a swimming pool?', answer: 'Yes. WATA makes the same active chlorine used to treat pools. The dose depends on the size of the pool, the sunlight and how many people swim, so we size the device with you and show your staff how to test the water.' },
    { id: 'solar-size', page: 'Home page', title: 'How do you size a solar system?', answer: 'We start with a site assessment and a list of what you need to run. For a pump, we also need the depth of the water source and the amount of water you use each day.' },
    { id: 'how', page: 'Water disinfection page', title: 'How does salt become a disinfectant?', answer: 'An electric current passes through salted water and turns it into sodium hypochlorite, the active ingredient in bleach. This is called electrochlorination. The solution is then added to drinking water in a small, measured dose.' },
    { id: 'supplies', page: 'Water disinfection page', title: 'What supplies does a system need?', answer: 'Common salt, clear water and power. Clara systems run on solar energy. There is no chlorine powder to import, transport or store.' },
    { id: 'size', page: 'Water disinfection page', title: 'Which system is right for my community?', answer: 'It depends on how many people you serve and what is in the water. Use the product finder for a first answer. We then test the water and confirm the size before you order.' },
    { id: 'who', page: 'Home page', title: 'Who runs the system after installation?', answer: 'Your own operators. We train them during commissioning, and our team in Hawassa provides technical support and maintenance afterwards.' },
    { id: 'monitoring', page: 'Home page', title: 'Can you see a fault before we call?', answer: 'Yes, when the equipment is connected to our monitoring service. It shows live readings and sends alarms by email or SMS. We can connect Clara systems, WATA devices, solar pumps, panels and inverters, and other machines on request.' },
    { id: 'factory', page: 'Home page', title: 'Can you monitor machines in a factory?', answer: 'Yes. We offer it to medium and large manufacturing plants as a pilot, starting with a few critical machines. Sensors follow vibration, motor current and bearing temperature, and your engineers are warned when a machine moves away from its normal behaviour.' },
    { id: 'tested', page: 'Water disinfection page', title: 'Has the treated water been tested?', answer: 'Yes. Testing from our health facility installations in Oromia and Somali showed compliance with Ethiopian drinking water rules, with zero E. coli or coliforms. The Ethiopian Conformity Assessment Enterprise also inspected the Clara system and confirmed compliance.' },
    { id: 'repair', page: 'Home page', title: 'Can you repair a system you did not install?', answer: 'We restored two Clara sites in Omo Rate that had fallen out of use. Tell us what equipment you have and what is wrong, and we will tell you if we can help.' },
    { id: 'where', page: 'Home page', title: 'Where do you work?', answer: 'Our office is in Hawassa. We have completed work in Oromia, Amhara, Addis Ababa, Sidama, the Somali Region and the south west, as well as in Kenya and Uganda.' },
  ]),
  posts: [],
}

// Photos that ship with the site, listed so they can be picked again in the admin.
const photos = [...new Set(JSON.stringify(seed).match(/\/images\/[\w/-]+\.(?:jpg|png)/g))]
seed.media = photos.map((url) => ({ id: url.split('/').pop()!, url, name: url.split('/').pop()!.replace(/\.\w+$/, '').replaceAll('-', ' '), builtIn: true, createdAt: now }))
