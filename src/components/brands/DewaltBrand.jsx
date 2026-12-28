import React from 'react';
import BrandProductPage from './BrandProductPage';
import { usePageMeta } from '../../utils/usePageMeta';

const DewaltBrand = ({ onProductClick }) => {

  // meta title and description
  usePageMeta(
    'DeWalt Power Tools & Accessories in UAE | Super Light',
    'Shop DeWalt power tools in the UAE at Super Light. Choose drills, grinders, saws and accessories for professional site work. Request your quote today.'
  )
  return (
    <BrandProductPage
      brandName="DeWalt"
      heroTitle="DeWalt Brand Products"
      heroHighlight="Brand Products"
      heroDesc="Guaranteed Tough®. High-performance cordless power tools, heavy-duty brushless hammer drills, angle grinders, and industrial jobsite equipment."
      bannerImage="/DEWALT .png"
      onProductClick={onProductClick}
    />
  );
};

export default DewaltBrand;
