import React from 'react';
import CategoryProductPage from '../common/CategoryProductPage';
import './SafetyProducts.css';
import { usePageMeta } from '../../utils/usePageMeta';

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
