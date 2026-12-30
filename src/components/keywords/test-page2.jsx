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
      name: 'Electrical Suppliers in Dubai',
      item: 'https://www.superlight.ae/test-page2'
    }
  ]
};

const ElectricalSuppliersInDubai = () => {
  usePageMeta(
    'Electrical Suppliers in Dubai | Switchgear, Cables, Lights',
    'Looking for Electrical Suppliers in Dubai? Find cables, switchgear, lighting and wiring accessories in Naif, Deira. Contact us for a quote today.'
  );

  useJsonLd('breadcrumb-schema', BREADCRUMB_SCHEMA);

  return (
    <article className="led-dubai-page">
      <div className="led-dubai-container">
        <h1>Electrical Suppliers in Dubai</h1>

        <p>
          Every project, big or small, depends on what goes behind the walls and inside the panels. A loose connector or a poor-quality breaker can hold up work, raise maintenance costs and put people at risk. That is why choosing the right products matters as much as choosing the right electrician.
        </p>

        <p>
          We are Superlight, a trading company based in Naif, Deira, and we help contractors, maintenance teams, retailers and property owners get the materials they need without running from shop to shop. If you have been comparing Electrical Suppliers in Dubai, we would like to make that search a little easier.
        </p>

        <h2>What We Supply</h2>

        <p>Our range covers the everyday essentials as well as project requirements:</p>

        <ul>
          <li>Cables and wires for residential, commercial and industrial installations</li>
          <li>Switchgear and protection devices, including MCCBs, ELCBs, isolators, contactors and relays</li>
          <li>Distribution boards and panel accessories</li>
          <li>Lighting products, from LED bulbs to waterproof fittings</li>
          <li>Wiring devices such as switches and sockets</li>
          <li>Cable management items, including trays, lugs and glands</li>
          <li>Fans, batteries and other electrical accessories</li>
        </ul>

        <h2>Brands You Know</h2>

        <p>
          Good work starts with dependable products. Our selection includes well-known names such as Schneider Electric, Legrand, MK and Osram. Whether you are replacing a single breaker or preparing a full material list for a new site, we help you find options that suit both the job and the budget.
        </p>

        <h2>Choosing the Right Product</h2>

        <p>
          Two items can look alike on the shelf and still perform very differently on site. Before you order, it helps to know the load the circuit will carry, where the product will be installed and which standard your project calls for. A fitting for a dry office may not suit a car park, rooftop or washroom, where moisture and dust are real concerns. Cable size, breaker rating and enclosure protection all deserve a second look. When these details are clear at the start, you avoid returns, rework and unwelcome surprises during inspection.
        </p>

        <h2>Planning Ahead</h2>

        <p>
          Material delays can leave a whole team waiting. We suggest sharing your list early, grouping items by stage of work and mentioning your required delivery date. This gives everyone time to check availability, discuss suitable alternatives where needed and keep your schedule realistic. Even a small maintenance job runs more smoothly when the parts are sorted before work begins.
        </p>

        <h2>Why Customers Choose Us</h2>

        <p>
          Practical guidance. Not sure which rating or model you need? Share your specification or a photo of the existing part, and our team will help you narrow it down.
        </p>

        <p>
          One-stop sourcing. Getting cables, breakers and lighting from one place saves time, reduces paperwork and keeps your project moving.
        </p>

        <p>
          Clear quotations. Send us your list and we will come back with pricing and availability, so you can plan before you order.
        </p>

        <p>
          Convenient location. Our Deira base is easy to reach for businesses working in and around the older trading districts of the city.
        </p>

        <h2>Who We Work With</h2>

        <p>
          We serve electrical contractors handling fit-outs, facility management companies looking after buildings, traders restocking their shelves and homeowners planning repairs or upgrades. Each customer has different priorities. Some need speed, others need a specific brand, and many simply want honest advice. We listen first and then recommend.
        </p>

        <h2>Let&rsquo;s Talk About Your Requirement</h2>

        <p>
          A reliable supply partner saves you more than money. It saves repeat visits, wrong orders and last-minute stress. Tell us what you are working on, whether it is a villa renovation, an office fit-out or routine maintenance. Call us, email us or visit our Deira office with your material list, and we will help you get the right products for the job.
        </p>
      </div>
    </article>
  );
};

export default ElectricalSuppliersInDubai;
