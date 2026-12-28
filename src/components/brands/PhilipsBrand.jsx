import React from 'react';
import BrandProductPage from './BrandProductPage';
import { usePageMeta } from '../../utils/usePageMeta';

const PhilipsBrand = ({ onProductClick }) => {

  // meta title and description
  usePageMeta(
    'Philips LED Lighting | Downlights & Smart Solutions',
    'Upgrade to Philips LED lighting with energy-efficient luminaires, recessed downlights, outdoor floodlights, panel lights and smart lighting solutions.'
  )
  return (
    <BrandProductPage
      brandName="Philips"
      heroTitle="Philips Brand Products"
      heroHighlight="Brand Products"
      heroDesc="World leader in energy-efficient LED luminaires, recessed downlights, outdoor floodlights, architectural panel lights, and smart lighting solutions."
      bannerImage="/Philips .png"
      onProductClick={onProductClick}
    />
  );
};

export default PhilipsBrand;
