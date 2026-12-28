import React from 'react';
import CategoryProductPage from '../common/CategoryProductPage';
import './ElectricalAccessories.css';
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
      name: 'Switches, Sockets & Electrical Accessories',
      item: 'https://www.superlight.ae/switches-sockets-electrical-accessories'
    }
  ]
};

const ElectricalAccessories = ({ 
  onProductClick,
  title = "Switches, Sockets & Electrical Accessories",
  highlightWord = "Accessories",
  description = "Premium decorative wall switches, heavy-duty industrial sockets, weather-resistant outdoor plates, and commercial distribution modules."
}) => {

  // meta title and description
  usePageMeta(
    'Buy Premium Electrical Switches - Sockets & Accessories',
    'Shop switches, sockets and electrical accessories at Super Light UAE. Explore trusted products for residential, commercial and industrial electrical needs.'
  )

  // breadcrumb structured data
      useJsonLd('breadcrumb-schema', BREADCRUMB_SCHEMA);

  return (
    <CategoryProductPage
      categoryName="Switches & Sockets"
      heroTitle={title}
      heroHighlight={highlightWord}
      heroDesc={description}
      heroBannerClass="ea-hero-banner"
      onProductClick={onProductClick}
    />
  );
};

export default ElectricalAccessories;
