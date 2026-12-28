import React from 'react';
import BrandProductPage from './BrandProductPage';
import { usePageMeta } from '../../utils/usePageMeta';

const LegrandBrand = ({ onProductClick }) => {

  // meta title and description
  usePageMeta(
    'Legrand Products | Switches, Sockets & Wiring Devices',
    'Equip your building with Legrand premium wiring devices, smart switches, sockets and enclosure systems, ideal for modern projects. Enquire with us today.'
  )
  return (
    <BrandProductPage
      brandName="Legrand"
      heroTitle="Legrand Brand Products"
      heroHighlight="Brand Products"
      heroDesc="Global specialist in electrical and digital building infrastructures, premium wiring devices, smart switches, sockets, and enclosure systems."
      bannerImage="/Legrand .png"
      onProductClick={onProductClick}
    />
  );
};

export default LegrandBrand;
