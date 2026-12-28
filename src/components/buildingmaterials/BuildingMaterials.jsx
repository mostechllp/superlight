import React from 'react';
import CategoryProductPage from '../common/CategoryProductPage';
import './BuildingMaterials.css';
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
      name: 'Building Materials & Supplies',
      item: 'https://www.superlight.ae/building-materials'
    }
  ]
};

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

  // breadcrumb structured data
  useJsonLd('breadcrumb-schema', BREADCRUMB_SCHEMA);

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
