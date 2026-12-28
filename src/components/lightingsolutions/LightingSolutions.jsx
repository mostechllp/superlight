import React from 'react';
import CategoryProductPage from '../common/CategoryProductPage';
import './LightingSolutions.css';
import { usePageMeta } from '../../utils/usePageMeta';

const LightingSolutions = ({ onProductClick }) => {

  // meta title and description
  usePageMeta(
    'LED Lighting & Special Lamps Supplier UAE - Get a Quote',
    'Shop LED lighting and special lamps at Super Light UAE. Explore quality lighting products for homes, commercial spaces and projects with reliable local supply.'
  )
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
