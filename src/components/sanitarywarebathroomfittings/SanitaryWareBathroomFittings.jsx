import React from 'react';
import CategoryProductPage from '../common/CategoryProductPage';
import './SanitaryWareBathroomFittings.css';
import { usePageMeta } from '../../utils/usePageMeta';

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

