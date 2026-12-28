/** The two sides of the business. Each has a page, a menu item and a section on the home page. */
export type AreaKey = 'energy' | 'water'
export const areas = {
  energy: {
    key: 'energy', name: 'Energy', label: 'Solar', href: '/energy',
    title: 'Solar power, sized for your site and installed to last',
    text: 'We assess the site, size the system, supply the equipment and install it, for homes, businesses, health facilities, farms and communities.',
    home: 'Power for places the grid does not reach, and for buildings that cannot stop when it fails.',
    categories: ['Solar energy'],
    cta: 'Tell us what you need to power',
    seo: 'Solar power systems, solar water pumping and building electrical installation in Ethiopia, from site assessment to maintenance.',
  },
  water: {
    key: 'water', name: 'Water', label: 'Water', href: '/water',
    title: 'Safe water, from the source to the tap',
    text: 'We treat it, disinfect it and help you share it fairly. We also help hospitals, schools and pools make their own disinfectant.',
    home: 'Disinfection, chlorine made on site, and water points that account for every litre.',
    categories: ['Surface and pool disinfection', 'Drinking water disinfection', 'Water ATMs', 'Treatment and filtration'],
    cta: 'Tell us where the water is needed',
    seo: 'Water disinfection, treatment, filtration and water ATMs in Ethiopia, supplied, installed and maintained by local engineers.',
  },
} as const
