import React from 'react';
import CategoryProductPage from '../common/CategoryProductPage';
import './AdhesivesToolsHardware.css';
import { usePageMeta } from '../../utils/usePageMeta';

const AdhesivesToolsHardware = ({ onProductClick }) => {

  // meta title and description
  usePageMeta(
    'Adhesives, Tools & Hardware Supplier UAE | Super Light',
    'Get quality adhesives, hand tools, power tools and hardware in the UAE. Super Light supplies dependable products for every job. Request your quote today.'
  )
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
