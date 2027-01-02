const CANONICAL_ROUTES = {
  '/': 'https://superlight.ae',
  '/company-overview': 'https://www.superlight.ae/company-overview',
  '/about-us': 'https://www.superlight.ae/about-us',
  '/contact-us': 'https://www.superlight.ae/contact-us',
  '/faqs': 'https://www.superlight.ae/faqs',

  // Categories & aliases
  '/led-lighting-special-lamp': 'https://www.superlight.ae/led-lighting-special-lamp',
  '/test-page1': 'https://www.superlight.ae/test-page1',
  '/test-page2': 'https://www.superlight.ae/test-page2',
  '/test-page3': 'https://www.superlight.ae/test-page3',
  '/test-page4': 'https://www.superlight.ae/test-page4',
  '/test-page5': 'https://www.superlight.ae/test-page5',
  '/test-page6': 'https://www.superlight.ae/test-page6',
  '/test-page7': 'https://www.superlight.ae/test-page7',
  '/test-page8': 'https://www.superlight.ae/test-page8',
  '/test-page9': 'https://www.superlight.ae/test-page9',
  '/test-page10': 'https://www.superlight.ae/test-page10',
  '/lighting-solutions': 'https://www.superlight.ae/led-lighting-special-lamp',
  '/lighting': 'https://www.superlight.ae/led-lighting-special-lamp',
  '/wires-cables': 'https://www.superlight.ae/wires-cables',
  '/cables-cable-management': 'https://www.superlight.ae/wires-cables',
  '/cable-management': 'https://www.superlight.ae/wires-cables',
  '/cables': 'https://www.superlight.ae/wires-cables',
  '/switches-sockets-electrical-accessories': 'https://www.superlight.ae/switches-sockets-electrical-accessories',
  '/electrical-accessories': 'https://www.superlight.ae/switches-sockets-electrical-accessories',
  '/switches': 'https://www.superlight.ae/switches-sockets-electrical-accessories',
  '/switchgear-control-panel-products': 'https://www.superlight.ae/switchgear-control-panel-products',
  '/switchgear': 'https://www.superlight.ae/switchgear-control-panel-products',
  '/home-automation': 'https://www.superlight.ae/home-automation',
  '/smart-home': 'https://www.superlight.ae/home-automation',
  '/building-materials': 'https://www.superlight.ae/building-materials',
  '/plumbing-fittings': 'https://www.superlight.ae/plumbing-fittings',
  '/plumbing-materials': 'https://www.superlight.ae/plumbing-fittings',
  '/plumbing': 'https://www.superlight.ae/plumbing-fittings',
  '/sanitary-ware-bathroom-fittings': 'https://www.superlight.ae/sanitary-ware-bathroom-fittings',
  '/sanitary-ware': 'https://www.superlight.ae/sanitary-ware-bathroom-fittings',
  '/bathroom-fittings': 'https://www.superlight.ae/sanitary-ware-bathroom-fittings',
  '/adhesives-tools-hardware': 'https://www.superlight.ae/adhesives-tools-hardware',
  '/adhesives-sealants': 'https://www.superlight.ae/adhesives-tools-hardware',
  '/tools-hardware': 'https://www.superlight.ae/adhesives-tools-hardware',
  '/safety-products': 'https://www.superlight.ae/safety-products',
  '/safety': 'https://www.superlight.ae/safety-products',
  '/ac-spare-parts': 'https://www.superlight.ae/ac-spare-parts',
  '/ac-spair-parts': 'https://www.superlight.ae/ac-spare-parts',
  '/hvac': 'https://www.superlight.ae/ac-spare-parts',

  // Brands & aliases
  '/dewalt': 'https://www.superlight.ae/dewalt',
  '/brand/dewalt': 'https://www.superlight.ae/dewalt',
  '/makita': 'https://www.superlight.ae/makita',
  '/brand/makita': 'https://www.superlight.ae/makita',
  '/ducab': 'https://www.superlight.ae/ducab',
  '/brand/ducab': 'https://www.superlight.ae/ducab',
  '/fluke': 'https://www.superlight.ae/fluke',
  '/brand/fluke': 'https://www.superlight.ae/fluke',
  '/philips': 'https://www.superlight.ae/philips',
  '/brand/philips': 'https://www.superlight.ae/philips',
  '/osram': 'https://www.superlight.ae/osram',
  '/brand/osram': 'https://www.superlight.ae/osram',
  '/belden': 'https://www.superlight.ae/belden',
  '/brand/belden': 'https://www.superlight.ae/belden',
  '/legrand': 'https://www.superlight.ae/legrand',
  '/brand/legrand': 'https://www.superlight.ae/legrand',
  '/schneider-electric': 'https://www.superlight.ae/schneider-electric',
  '/schneider': 'https://www.superlight.ae/schneider-electric',
  '/brand/schneider': 'https://www.superlight.ae/schneider-electric',
  '/brand/schneider-electric': 'https://www.superlight.ae/schneider-electric'
};

/**
 * Returns the canonical URL for a given pathname.
 */
export function getCanonicalUrl(pathname) {
  const normalized = pathname !== '/' ? pathname.replace(/\/+$/, '').toLowerCase() : '/';
  return CANONICAL_ROUTES[normalized] || `https://www.superlight.ae${normalized}`;
}
