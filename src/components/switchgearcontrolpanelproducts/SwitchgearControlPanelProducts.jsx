import React from 'react';
import CategoryProductPage from '../common/CategoryProductPage';
import './SwitchgearControlPanelProducts.css';
import { usePageMeta } from '../../utils/usePageMeta';

const SwitchgearControlPanelProducts = ({ 
  onProductClick,
  title = "Switchgear & Control Panel Products",
  highlightWord = "Products",
  description = "High-performance electrical switchgear, circuit breakers, smart automation modules, and industrial control panel equipment designed for maximum power safety and distribution efficiency."
}) => {

  // meta title and description
  usePageMeta(
    'Switchgear & Control Panel Products UAE - Super Light',
    'Shop switchgear and control panels at Super Light UAE. Find reliable electrical distribution and control products for commercial and industrial projects.'
  )
  return (
    <CategoryProductPage
      categoryName="Switchgear & Control Panel"
      heroTitle={title}
      heroHighlight={highlightWord}
      heroDesc={description}
      heroBannerClass="ha-hero-banner"
      onProductClick={onProductClick}
    />
  );
};

export const HomeAutomation = SwitchgearControlPanelProducts;
export default SwitchgearControlPanelProducts;
