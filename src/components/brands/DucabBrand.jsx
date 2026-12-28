import React from 'react';
import BrandProductPage from './BrandProductPage';
import { usePageMeta } from '../../utils/usePageMeta';

const DucabBrand = ({ onProductClick }) => {

  // meta title and description
  usePageMeta(
    'Ducab Products | Building Wires & Power Cables in UAE',
    'Source Ducab building wires, low and medium voltage power cables, flexible control cables and fire performance cables from a trusted UAE manufacturer.'
  )
  return (
    <BrandProductPage
      brandName="Ducab"
      heroTitle="Ducab Brand Products"
      heroHighlight="Brand Products"
      heroDesc="UAE’s trusted global manufacturer of premium building wires, low & medium voltage power cables, flexible control cables, and fire performance solutions."
      bannerImage="/Ducab .png"
      onProductClick={onProductClick}
    />
  );
};

export default DucabBrand;
