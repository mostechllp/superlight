import React from 'react';
import BrandProductPage from './BrandProductPage';
import { useJsonLd } from '../../utils/useJsonLd';

const BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org/',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.superlight.ae/' },
    { '@type': 'ListItem', position: 2, name: 'Legrand Brand Products', item: 'https://www.superlight.ae/legrand' }
  ]
};

const LegrandBrand = ({ onProductClick }) => {
  useJsonLd('breadcrumb-schema', BREADCRUMB_SCHEMA);
  return (
    <BrandProductPage
      brandName="Legrand"
      heroTitle="Legrand Brand Products"
      heroHighlight="Brand Products"
      heroDesc="Global specialist in electrical and digital building infrastructures, premium wiring devices, smart switches, sockets, and enclosure systems."
      bannerImage="/Legrand .png"
      onProductClick={onProductClick}
    />
  );
};

export default LegrandBrand;
