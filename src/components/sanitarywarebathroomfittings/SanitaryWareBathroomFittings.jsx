import React from 'react';
import CategoryProductPage from '../common/CategoryProductPage';
import './SanitaryWareBathroomFittings.css';
import { usePageMeta } from '../../utils/usePageMeta';
import { useJsonLd } from '../../utils/useJsonLd';


const BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org/',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: 'https://www.superlight.ae/'
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Sanitary Ware & Bathroom Fittings',
      item: 'https://www.superlight.ae/sanitary-ware-bathroom-fittings'
    }
  ]
};


const SanitaryWareBathroomFittings = ({ 
  onProductClick,
  title = "Sanitary Ware & Bathroom Fittings",
  highlightWord = "Fittings",
  description = "Premium sanitary fixtures, elegant wash basins, modern water closets, designer faucets, shower systems, and luxury bathroom accessories engineered for style, hygiene, and lasting durability."
}) => {

  // meta title and description
  usePageMeta(
    'Sanitary Ware & Bathroom Fittings in UAE | Super Light',
    'Explore stylish sanitary ware and bathroom fittings in the UAE. Find wash basins, mixers, showers and accessories at Super Light. Enquire with us today.'
  )

  // breadcrumb structured data
      useJsonLd('breadcrumb-schema', BREADCRUMB_SCHEMA);

  return (
    <CategoryProductPage
      categoryName="Sanitary Ware & Bathroom Fittings"
      heroTitle={title}
      heroHighlight={highlightWord}
      heroDesc={description}
      heroBannerClass="swbf-hero-banner"
      onProductClick={onProductClick}
    />
  );
};

export default SanitaryWareBathroomFittings;

