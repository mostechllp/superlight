import React from 'react';
import CategoryProductPage from '../common/CategoryProductPage';
import './AdhesivesToolsHardware.css';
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
      name: 'Adhesives, Tools & Hardware',
      item: 'https://www.superlight.ae/adhesives-tools-hardware'
    }
  ]
};

const AdhesivesToolsHardware = ({ onProductClick }) => {

  // meta title and description
  usePageMeta(
    'Adhesives, Tools & Hardware Supplier UAE | Super Light',
    'Get quality adhesives, hand tools, power tools and hardware in the UAE. Super Light supplies dependable products for every job. Request your quote today.'
  )

  // breadcrumb structured data
    useJsonLd('breadcrumb-schema', BREADCRUMB_SCHEMA);

  return (
    <CategoryProductPage
      categoryName="Adhesives, Tools & Hardware"
      heroTitle="Adhesives, Tools & Hardware"
      heroHighlight="Hardware"
      heroDesc="Professional power tools, precision electrician hand tools, industrial adhesives, sealants, and robust hardware fasteners built for site performance."
      heroBannerClass="ath-hero-banner"
      onProductClick={onProductClick}
    />
  );
};

export default AdhesivesToolsHardware;
