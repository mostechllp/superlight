import React from 'react';
import CategoryProductPage from '../common/CategoryProductPage';
import './LightingSolutions.css';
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
      name: 'LED Lighting & Special Lamp',
      item: 'https://www.superlight.ae/led-lighting-special-lamp'
    }
  ]
};

const LightingSolutions = ({ onProductClick }) => {

  // meta title and description
  usePageMeta(
    'LED Lighting & Special Lamps Supplier UAE - Get a Quote',
    'Shop LED lighting and special lamps at Super Light UAE. Explore quality lighting products for homes, commercial spaces and projects with reliable local supply.'
  )

  // breadcrumb structured data
  useJsonLd('breadcrumb-schema', BREADCRUMB_SCHEMA);

  return (
    <CategoryProductPage
      categoryName="LED Lighting & Special Lamp"
      heroTitle="LED Lighting & Special Lamp"
      heroHighlight="Lamp"
      heroDesc="Energy-efficient architectural fixtures, commercial LED panels, high-lumen downlights, and specialized industrial lamps designed for brilliant spaces."
      heroBannerClass="ls-hero-banner"
      onProductClick={onProductClick}
    />
  );
};

export default LightingSolutions;
