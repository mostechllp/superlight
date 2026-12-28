import React from 'react';
import CategoryProductPage from '../common/CategoryProductPage';
import './SafetyProducts.css';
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
      name: 'Safety Products',
      item: 'https://www.superlight.ae/safety-products'
    }
  ]
};

const SafetyProducts = ({ 
  onProductClick,
  title = "Safety Products",
  highlightWord = "Products",
  description = "Comprehensive industrial PPE, safety helmets, protective eyewear, high-visibility clothing, and occupational safety equipment engineered for uncompromised workplace protection."
}) => {

  // meta title and description
  usePageMeta(
    'Safety Products & PPE Equipment Supplier UAE | Super Light',
    'Protect your team with quality safety products in the UAE. Shop helmets, gloves, safety shoes, vests and other PPE from Super Light. Get a quote today.'
  )

  // breadcrumb structured data
    useJsonLd('breadcrumb-schema', BREADCRUMB_SCHEMA);

  return (
    <CategoryProductPage
      categoryName="Safety Products"
      heroTitle={title}
      heroHighlight={highlightWord}
      heroDesc={description}
      heroBannerClass="sp-hero-banner"
      onProductClick={onProductClick}
    />
  );
};

export default SafetyProducts;
