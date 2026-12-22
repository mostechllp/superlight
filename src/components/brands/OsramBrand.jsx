import React from 'react';
import BrandProductPage from './BrandProductPage';
import { useJsonLd } from '../../utils/useJsonLd';

const BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org/',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.superlight.ae/' },
    { '@type': 'ListItem', position: 2, name: 'OSRAM Brand Products', item: 'https://www.superlight.ae/osram' }
  ]
};

const OsramBrand = ({ onProductClick }) => {
  useJsonLd('breadcrumb-schema', BREADCRUMB_SCHEMA);
  return (
    <BrandProductPage
      brandName="Osram"
      heroTitle="OSRAM Brand Products"
      heroHighlight="Brand Products"
      heroDesc="Pioneering optical lighting solutions, high-lumen industrial LED high bays, precision spotlighting, tubes, and specialty commercial lamps."
      bannerImage="/OSRAM .png"
      onProductClick={onProductClick}
    />
  );
};

export default OsramBrand;
