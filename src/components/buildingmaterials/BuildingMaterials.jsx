import React from 'react';
import CategoryProductPage from '../common/CategoryProductPage';
import './BuildingMaterials.css';
import { usePageMeta } from '../../utils/usePageMeta';

const BuildingMaterials = ({ 
  onProductClick,
  title = "Building Materials",
  highlightWord = "Materials",
  description = "Top-tier construction materials, robust piping systems, plumbing valves, and fittings engineered to international standards for commercial and residential infrastructure."
}) => {

  // meta title and description
  usePageMeta(
    'Building Materials Supplier in UAE | Super Light',
    'Buy quality building materials in Dubai and across the UAE. Super Light supplies contractors, builders and homeowners with reliable products. Get a quote.'
  )
  return (
    <CategoryProductPage
      categoryName="Building Materials"
      heroTitle={title}
      heroHighlight={highlightWord}
      heroDesc={description}
      heroBannerClass="pm-hero-banner"
      onProductClick={onProductClick}
    />
  );
};

export const PlumbingMaterials = BuildingMaterials;
export default BuildingMaterials;
