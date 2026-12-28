import React from 'react';
import BrandProductPage from './BrandProductPage';
import { usePageMeta } from '../../utils/usePageMeta';

const BeldenBrand = ({ onProductClick }) => {

  // meta title and description
  usePageMeta(
    'Belden Products | Cat6 & Cat6A Cables, Patch Panels',
    'Build reliable networks with Belden Cat6 and Cat6A enterprise cables, modular patch panels and industrial data connectivity hardware. Enquire with us today.'
  )
  return (
    <BrandProductPage
      brandName="Belden"
      heroTitle="Belden Brand Products"
      heroHighlight="Brand Products"
      heroDesc="Mission-critical signal transmission infrastructure, Cat6 & Cat6A enterprise network cables, modular patch panels, and industrial data connectivity hardware."
      bannerImage="/belden.png"
      onProductClick={onProductClick}
    />
  );
};

export default BeldenBrand;
