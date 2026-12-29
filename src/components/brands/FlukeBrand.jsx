import React from 'react';
import BrandProductPage from './BrandProductPage';
import { usePageMeta } from '../../utils/usePageMeta';
import { useJsonLd } from '../../utils/useJsonLd';

const BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org/',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: 'https://www.superlight.ae/'
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Fluke Brand Products',
      item: 'https://www.superlight.ae/fluke'
    }
  ]
};

const FlukeBrand = ({ onProductClick }) => {

  // meta title and description
  usePageMeta(
    'Fluke Products | Digital Multimeters & Clamp Meters',
    'Get accurate readings with Fluke digital multimeters, clamp meters, electrical testers, infrared thermometers and calibration equipment for site work'
  )

  // breadcrumb structured data
  useJsonLd('breadcrumb-schema', BREADCRUMB_SCHEMA);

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
