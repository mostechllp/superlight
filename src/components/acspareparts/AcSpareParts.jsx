import React from 'react';
import CategoryProductPage from '../common/CategoryProductPage';
import './AcSpareParts.css';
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
      name: 'AC Spare Parts',
      item: 'https://www.superlight.ae/ac-spare-parts'
    }
  ]
};

const AcSpareParts = ({ 
  onProductClick,
  title = "AC Spare Parts",
  highlightWord = "Parts",
  description = "Heavy-duty HVAC compressors, dual-run motor capacitors, copper tubing, vibration isolators, and precision cooling spare parts engineered for maximum climate control efficiency."
}) => {

  // meta title and description
  usePageMeta(
    'AC Spare Parts Supplier in UAE | Super Light',
    'Find reliable AC spare parts in Dubai and the UAE. Super Light supplies capacitors, motors, copper pipes and accessories for AC repairs. Enquire today.'
  )

  // breadcrumb structured data
  useJsonLd('breadcrumb-schema', BREADCRUMB_SCHEMA);

  return (
    <CategoryProductPage
      categoryName="AC Spare Parts"
      heroTitle={title}
      heroHighlight={highlightWord}
      heroDesc={description}
      heroBannerClass="ac-hero-banner"
      onProductClick={onProductClick}
    />
  );
};

export default AcSpareParts;
