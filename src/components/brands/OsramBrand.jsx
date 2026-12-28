import React from 'react';
import BrandProductPage from './BrandProductPage';
import { usePageMeta } from '../../utils/usePageMeta';

const OsramBrand = ({ onProductClick }) => {

  // meta title and description
  usePageMeta(
    'OSRAM Lighting | Industrial LED & Commercial Lamps',
    'Light up your space with OSRAM high-lumen LED high bays, precision spotlights, tubes and specialty commercial lamps for industrial and business sites.'
  )
  return (
    <BrandProductPage
      brandName="Osram"
      heroTitle="OSRAM Brand Products"
      heroHighlight="Brand Products"
      heroDesc="Pioneering optical lighting solutions, high-lumen industrial LED high bays, precision spotlighting, tubes, and specialty commercial lamps."
      bannerImage="/OSRAM .png"
      onProductClick={onProductClick}
    />
  );
};

export default OsramBrand;
