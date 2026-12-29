import React from 'react';
import BrandProductPage from './BrandProductPage';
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
      name: 'Ducab Brand Products',
      item: 'https://www.superlight.ae/ducab'
    }
  ]
};

const DucabBrand = ({ onProductClick }) => {

  // meta title and description
  usePageMeta(
    'Ducab Products | Building Wires & Power Cables in UAE',
    'Source Ducab building wires, low and medium voltage power cables, flexible control cables and fire performance cables from a trusted UAE manufacturer.'
  )

  // breadcrumb structured data
  useJsonLd('breadcrumb-schema', BREADCRUMB_SCHEMA);

  return (
    <BrandProductPage
      brandName="Ducab"
      heroTitle="Ducab Brand Products"
      heroHighlight="Brand Products"
      heroDesc="UAE’s trusted global manufacturer of premium building wires, low & medium voltage power cables, flexible control cables, and fire performance solutions."
      bannerImage="/Ducab .png"
      onProductClick={onProductClick}
    />
  );
};

export default DucabBrand;
