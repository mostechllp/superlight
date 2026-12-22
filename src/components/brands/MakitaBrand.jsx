import React from 'react';
import BrandProductPage from './BrandProductPage';
import { useJsonLd } from '../../utils/useJsonLd';

const BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org/',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.superlight.ae/' },
    { '@type': 'ListItem', position: 2, name: 'Makita Brand Products', item: 'https://www.superlight.ae/makita' }
  ]
};

const MakitaBrand = ({ onProductClick }) => {
  useJsonLd('breadcrumb-schema', BREADCRUMB_SCHEMA);
  return (
    <BrandProductPage
      brandName="Makita"
      heroTitle="Makita Brand Products"
      heroHighlight="Brand Products"
      heroDesc="Engineered for excellence with class-leading brushless motor technology, industrial rotary hammers, circular saws, and jobsite tools."
      bannerImage="/Makita .png"
      onProductClick={onProductClick}
    />
  );
};

export default MakitaBrand;
