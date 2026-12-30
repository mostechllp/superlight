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
      name: 'LED Lighting Suppliers in Dubai',
      item: 'https://www.superlight.ae/test-page4'
    }
  ]
};

const LedLightingSuppliersInDubai = () => {
  usePageMeta(
    'LED Lighting Suppliers in Dubai | Superlight',
    'Looking for quality LED lighting solutions in Dubai? Explore a wide range of LED lights and lighting products at Superlight. Contact us today!'
  );

  useJsonLd('breadcrumb-schema', BREADCRUMB_SCHEMA);

  return (
    <article className="led-dubai-page">
      <div className="led-dubai-container">
        <h1>LED Lighting Suppliers in Dubai</h1>

        <p>
          The right lighting makes a space comfortable, functional and attractive, whether it is a home, office, shop or factory. As one of the LED Lighting Suppliers in Dubai, we offer efficient and durable products for new builds, renovations, commercial fit-outs and general use across Dubai and the UAE.
        </p>

        <h2>Explore Our Range of LED Lighting Products</h2>

        <p>
          Each space will have different light requirements. Residential projects might want something that is comfortable and nice looking whereas commercial and industrial spaces require brighter and more functional lighting solutions. It&rsquo;s much easier to get the correct results when having the right product available.
        </p>

        <p>
          Our product range consists of different types of lighting for indoor and outdoor use as follows:
        </p>

        <ul>
          <li>LED Panel Lights: Suitable for offices, commercial spaces, educational institutions and other indoor environments where consistent illumination is required.</li>
          <li>LED Downlights: A practical choice for homes, hotels, retail spaces and modern interiors.</li>
          <li>LED Spotlights: Ideally used to highlight certain areas, decorations, displays and architectural features.</li>
          <li>LED Street Lights: Designed to give effective outdoor lighting to roads, pathways and surrounding areas.</li>
          <li>LED Outdoor Lighting: Ideal for outside areas where good light and vision is needed.</li>
          <li>Special Lighting Products: Various lighting options to cater for different Residential, Commercial and Industrial needs.</li>
        </ul>

        <p>
          We aim to provide customers with suitable products for different applications, making it easier to find lighting solutions that match their project needs.
        </p>

        <h2>Why Choose Quality LED Lighting Solutions?</h2>

        <p>
          Selecting quality lighting is more than just providing light. It can provide benefits such as energy savings, better vision, less maintenance and better function.
        </p>

        <p>
          LED technology is widely preferred because it offers several advantages compared with traditional lighting options. LED lights generally consume less electricity, have a longer operating life and produce less heat during operation. These benefits make them a practical choice for properties where lighting is used regularly.
        </p>

        <p>
          It is important when choosing lighting products that one considers things like the brightness, wattage, colour temp, installation and what the product will be used for. The correct choice leads to good light and longevity.
        </p>

        <h2>Lighting Solutions for Residential and Commercial Projects</h2>

        <p>
          Various environments require various types of lighting. The residential customer may want something which gives off a warm and welcoming feel whereas the office or commercial establishment needs light to be consistent.
        </p>

        <p>
          Suitable lighting for the home can enhance living rooms, bedrooms, kitchens, corridors and outside areas. In commercial applications panel, down and spotlight type lights can be used to good effect in offices, showrooms, shops and hospitality areas.
        </p>

        <p>
          Industrial facilities and outdoor locations may require lighting products designed for specific operating conditions. Understanding the application before choosing a product helps ensure that the selected lighting meets the project&apos;s practical requirements.
        </p>

        <h2>Your Reliable Lighting Supply Partner in Dubai</h2>

        <p>
          Finding the correct electrical and lighting products from a reliable source makes for easier planning and buying. We deal with clients that need good quality products, have a choice of items and get help when looking for their electrical needs.
        </p>

        <p>
          As an established electrical trading company in the UAE, Superlight Electrical Trading L.L.C. provides a range of lighting, electrical accessories, wires and cables, switchgear products and other essential supplies. We aim to support contractors, businesses, project buyers and individual customers with products that meet their requirements.
        </p>

        <h2>Contact Us for Your Lighting Requirements</h2>

        <p>
          When buying light fittings for either a residential, commercial or industrial application it is important to choose the correct supplier to ensure that you get what you want.
        </p>

        <p>
          Please explore our lighting range and should you have any product questions our team will be able to assist you in finding something suitable for your needs.
        </p>
      </div>
    </article>
  );
};

export default LedLightingSuppliersInDubai;
