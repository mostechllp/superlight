import React from 'react';
import CategoryProductPage from '../common/CategoryProductPage';
import './CableManagement.css';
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
      name: 'Wires & Cables',
      item: 'https://www.superlight.ae/wires-cables'
    }
  ]
};

const CableManagement = ({ onProductClick }) => {

  // meta title and description
  usePageMeta(
    'Shop Electrical Wires & Cables in UAE - Super Light',
    'Source quality electrical wires and cables from Super Light in Dubai. Explore reliable cable solutions for residential, commercial and industrial projects.'
  )

   // breadcrumb structured data
    useJsonLd('breadcrumb-schema', BREADCRUMB_SCHEMA);

  return (
    <CategoryProductPage
      categoryName="Wires & Cables"
      heroTitle="Wires & Cables"
      heroHighlight="Cables"
      heroDesc="Certified low & medium voltage power cables, building wires, industrial conduits, and organized cable routing systems engineered for ultimate safety and performance."
      heroBannerClass="cm-hero-banner"
      onProductClick={onProductClick}
    />
  );
};

export default CableManagement;
