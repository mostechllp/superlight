import React from 'react';
import BrandProductPage from './BrandProductPage';
import { usePageMeta } from '../../utils/usePageMeta';

const SchneiderBrand = ({ onProductClick }) => {

  // meta title and description
  usePageMeta(
    'Schneider Electric Products | MCBs, MCCBs & Contactors',
    'Manage power smarter with Schneider Electric Acti9 MCBs, Compact NSX MCCBs, TeSys contactors and electrical control panel solutions. Request a quote today'
  )
  return (
    <BrandProductPage
      brandName="Schneider Electric"
      heroTitle="Schneider Electric Brand Products"
      heroHighlight="Brand Products"
      heroDesc="Global specialist in digital energy management, Acti9 miniature circuit breakers, Compact NSX MCCBs, TeSys contactors, and electrical panel solutions."
      bannerImage="/Schneider .png"
      onProductClick={onProductClick}
    />
  );
};

export default SchneiderBrand;
