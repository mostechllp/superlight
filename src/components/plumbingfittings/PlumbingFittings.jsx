import React from 'react';
import CategoryProductPage from '../common/CategoryProductPage';
import './PlumbingFittings.css';
import { usePageMeta } from '../../utils/usePageMeta';

const PlumbingFittings = ({ 
  onProductClick,
  title = "Plumbing Fittings",
  highlightWord = "Fittings",
  description = "Comprehensive commercial and residential plumbing solutions, UPVC/CPVC/PPR piping systems, heavy-duty valves, couplings, connectors, and precision fluid-handling accessories."
}) => {

  // meta title and description
  usePageMeta(
    'Plumbing Fittings & Pipe Accessories in UAE | Super Light',
    'Shop durable plumbing fittings, pipes, valves and accessories in the UAE. Super Light offers reliable supplies for homes and projects. Request a quote today.'
  )
  return (
    <CategoryProductPage
      categoryName="Plumbing Fittings"
      heroTitle={title}
      heroHighlight={highlightWord}
      heroDesc={description}
      heroBannerClass="pf-hero-banner"
      onProductClick={onProductClick}
    />
  );
};

export default PlumbingFittings;

