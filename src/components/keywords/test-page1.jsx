import React from 'react';
import { usePageMeta } from '../../utils/usePageMeta';
import { useJsonLd } from '../../utils/useJsonLd';
import './test-page1.css';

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
      name: 'LED Lights in Dubai',
      item: 'https://www.superlight.ae/test-page1'
    }
  ]
};

const LedLightsInDubai = () => {
  usePageMeta(
    'LED Lights in Dubai | Superlight – Quality LED Lighting',
    'Looking for LED Lights in Dubai? Superlight offers quality LED lighting solutions for residential, commercial and industrial spaces at competitive prices.'
  );

  useJsonLd('breadcrumb-schema', BREADCRUMB_SCHEMA);

  return (
    <article className="led-dubai-page">
      <div className="led-dubai-container">
        <h1>LED Lights in Dubai</h1>

        <p>
          We provide a variety of LED lights suitable for both domestic and business environments &ndash; as well as major developments. Whether you require light for your house, efficient lighting for your workplace and/or powerful lights for larger areas &ndash; we can provide appropriate LED lights to fulfill your needs.
        </p>

        <p>Looking for quality and cost-effective lighting?</p>

        <p>
          LED lights provide a great option to enhance and optimise lighting. A broad selection of styles, power levels and colour tones are available to assist you to identify the most appropriate light(s) for your particular requirement(s).
        </p>

        <h2>Buy High-Quality LED Lights</h2>

        <p>
          Appropriately selected LED lightings can enhance both the aesthetics and performance of any area &ndash; whether inside or outside. A variety of LED lights are available for general and specific uses. Our LED lights include panel, downlight, spotlight, strip, bulb and tube lights together with flood and industrial high bay LED lights. They may be used within houses, offices, hotels, pubs, retail stores, storage areas, manufacturing facilities and many more. Whether you are planning a new lighting installation or replacing traditional lighting fixtures, explore suitable LED products that combine modern designs with reliable lighting performance.
        </p>

        <h2>Energy-Efficient LED Lighting Solutions in Dubai</h2>

        <p>
          One of the main reasons why customers prefer LED lighting to conventional lighting systems is the energy efficiency of LED lights. They have been designed to provide good light but use less electricity thereby saving money.
        </p>

        <p>The other benefits of modern day LED lighting are:</p>

        <ul>
          <li><strong>Low energy consumption</strong> - save on electricity bills.</li>
          <li><strong>Long lasting</strong> - enjoy the light without having to replace bulbs often.</li>
          <li><strong>Good illumination</strong> - get the light you want for various residential and commercial uses.</li>
          <li><strong>Modern design</strong> - there are many styles to choose from to suit your decor.</li>
          <li><strong>Low maintenance</strong> - LED lights are very robust.</li>
          <li>There are multiple options available with regards to the level and colour temperature of the light.</li>
        </ul>

        <h2>LED Lights for Residential and Commercial Applications</h2>

        <p>
          The LED lighting solutions we offer suit a wide range of applications. In the home, LED ceiling, downlight, spotlight and decorative strip light products make for great comfortable and good looking living areas. Commercially, LED panels and downlights are ideal for use in offices, shops, hotels and restaurants. The industrial user could take advantage of our powerful LED high bays, floodlights and specialist items. There are also some great outdoor LED lighting solutions that would be perfect for gardens, car parks, buildings and pathways and landscape projects.
        </p>

        <h2>How to Choose the Best LED Lights in Dubai?</h2>

        <p>
          When selecting LED lights one needs to consider what the light is being used for - the area, installation, brightness, wattage and colour temperature. Warm white is good for a relaxed environment whereas cool white is often used in offices, work spaces and commercial areas. Also think about the quality, efficiency, longevity and technical specs. Choosing the correct light will give you better performance and value. Get your Residential, Commercial or Industrial Space upgraded by using Reliable and Energy Efficient LED Lights in Dubai. We have a wide range of LED Lighting Products for you to choose from to suit your needs.
        </p>

        <p>
          Should you require individual items or bulk quantities for larger projects then our team can assist with information on the right product for your application. Please feel free to contact Superlight today to inquire about our LED lighting products in Dubai. Our team will be happy to assist you in finding the right lighting solutions and provide a competitive quotation tailored to your requirements.
        </p>
      </div>
    </article>
  );
};

export default LedLightsInDubai;
