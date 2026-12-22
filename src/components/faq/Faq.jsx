import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { useJsonLd } from '../../utils/useJsonLd';
import './Faq.css';

const BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org/',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.superlight.ae/' },
    { '@type': 'ListItem', position: 2, name: 'Have Any Questions?', item: 'https://www.superlight.ae/faqs' }
  ]
};

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Will I receive the same product that I see in the picture?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes, you will receive the exact product shown in the picture. We ensure that all product images on our website accurately represent the actual items. However, slight color variations may occur due to differences in screen settings.'
      }
    },
    {
      '@type': 'Question',
      name: 'Where can I view my sales receipt?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "You can view and download your sales receipts from your account dashboard under the 'Order History' section. A copy of the receipt will also be sent to your registered email address immediately after purchase."
      }
    },
    {
      '@type': 'Question',
      name: 'How can I return an item?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'To return an item, please visit our Returns page and follow the simple step-by-step instructions. Items must be returned within 14 days of delivery.'
      }
    },
    {
      '@type': 'Question',
      name: 'Will you restock items indicated as “out of stock”?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Yes, we regularly restock our popular items. You can click 'Notify Me' on the product page to receive an email notification when the item is back in stock."
      }
    },
    {
      '@type': 'Question',
      name: 'Where can I ship my order?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We currently ship to all Emirates within the UAE and selected GCC countries. Delivery fees may vary depending on the location.'
      }
    }
  ]
};

const Faq = () => {
  const [activeFaq, setActiveFaq] = useState(0);

  useJsonLd('faq-page-schema', FAQ_SCHEMA);
  useJsonLd('breadcrumb-schema', BREADCRUMB_SCHEMA);

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const faqs = [
    {
      question: "Will I receive the same product that I see in the picture?",
      answer: "Yes, you will receive the exact product as shown in the picture. We ensure that all product images on our website are accurate and represent the actual items. However, slight variations in color may occur due to screen settings."
    },
    {
      question: "Where can I view my sales receipt?",
      answer: "You can view and download your sales receipts from your account dashboard under 'Order History'. A copy is also emailed to you right after the purchase."
    },
    {
      question: "How can I return an item?",
      answer: "To return an item, please visit our returns page and follow the simple step-by-step instructions. Items must be returned within 14 days of delivery."
    },
    {
      question: "Will you restock items indicated as “out of stock”?",
      answer: "Yes, we regularly restock our popular items. You can click 'Notify Me' on the product page to receive an email when the item is back in stock."
    },
    {
      question: "Where can I ship my order?",
      answer: "We currently ship to all emirates within the UAE and selected GCC countries. Delivery fees may vary depending on the location."
    }
  ];

  return (
    <div className="faq-page">
      <div className="container faq-container">
        <div className="faq-content">
          <div className="faq-header">
            <span className="faq-subtitle">FREQUENTLY ASKED QUESTIONS</span>
            <h1 className="faq-title">Have Any <span className="pink-text">Questions?</span></h1>
            <p className="faq-desc">Find quick answers to common questions. If you need further assistance, feel free to contact our team.</p>
          </div>

          <div className="faq-accordion">
            {faqs.map((faq, index) => {
              const isActive = activeFaq === index;
              return (
                <div key={index} className={`faq-item-card ${isActive ? 'active' : ''}`} onClick={() => toggleFaq(index)}>
                  <div className="faq-question-row">
                    <div className="faq-q-icon">Q</div>
                    <h2 className="faq-q-text">{faq.question}</h2>
                    <div className="faq-toggle-icon">
                      {isActive ? <Minus size={20} strokeWidth={2.5} /> : <Plus size={20} strokeWidth={2.5} />}
                    </div>
                  </div>
                  {isActive && (
                    <div className="faq-answer-row">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Faq;
