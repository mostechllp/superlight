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
      name: 'Philips Brand Products',
      item: 'https://www.superlight.ae/philips'
    }
  ]
};

const PhilipsBrand = ({ onProductClick }) => {

  // meta title and description
  usePageMeta(
    'Philips LED Lighting | Downlights & Smart Solutions',
    'Upgrade to Philips LED lighting with energy-efficient luminaires, recessed downlights, outdoor floodlights, panel lights and smart lighting solutions.'
  )

  // breadcrumb structured data
  useJsonLd('breadcrumb-schema', BREADCRUMB_SCHEMA);

  return (
    <BrandProductPage
      brandName="Philips"
      heroTitle="Philips Brand Products"
      heroHighlight="Brand Products"
      heroDesc="World leader in energy-efficient LED luminaires, recessed downlights, outdoor floodlights, architectural panel lights, and smart lighting solutions."
      bannerImage="/Philips .png"
      onProductClick={onProductClick}
    />
  );
};

export default PhilipsBrand;
