import React from 'react';
import BrandProductPage from './BrandProductPage';
import { usePageMeta } from '../../utils/usePageMeta';

const FlukeBrand = ({ onProductClick }) => {

  // meta title and description
  usePageMeta(
    'Fluke Products | Digital Multimeters & Clamp Meters',
    'Get accurate readings with Fluke digital multimeters, clamp meters, electrical testers, infrared thermometers and calibration equipment for site work'
  )
  return (
    <BrandProductPage
      brandName="Fluke"
      heroTitle="Fluke Brand Products"
      heroHighlight="Brand Products"
      heroDesc="The world standard in professional digital multimeters, electrical testers, infrared thermometers, clamp meters, and calibration equipment."
      bannerImage="/Fluke .png"
      onProductClick={onProductClick}
    />
  );
};

export default FlukeBrand;
