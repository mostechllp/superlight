import React from 'react';
import BrandProductPage from './BrandProductPage';
import { useJsonLd } from '../../utils/useJsonLd';

const BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org/',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.superlight.ae/' },
    { '@type': 'ListItem', position: 2, name: 'DeWalt Brand Products', item: 'https://www.superlight.ae/dewalt' }
  ]
};

const DewaltBrand = ({ onProductClick }) => {
  useJsonLd('breadcrumb-schema', BREADCRUMB_SCHEMA);
  return (
    <BrandProductPage
      brandName="DeWalt"
      heroTitle="DeWalt Brand Products"
      heroHighlight="Brand Products"
      heroDesc="Guaranteed Tough®. High-performance cordless power tools, heavy-duty brushless hammer drills, angle grinders, and industrial jobsite equipment."
      bannerImage="/DEWALT .png"
      onProductClick={onProductClick}
    />
  );
};

export default DewaltBrand;
