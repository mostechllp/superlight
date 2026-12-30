import React, { useEffect, useLayoutEffect } from 'react';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import { usePageMeta } from '../../utils/usePageMeta';
import './NotFound.css';

const NotFound = ({ onActiveChange }) => {
  useLayoutEffect(() => {
    if (onActiveChange) {
      onActiveChange(true);
      return () => onActiveChange(false);
    }
  }, [onActiveChange]);

  usePageMeta(
    '404 - Page Not Found | Super Light',
    'The page you are looking for does not exist or has been moved.'
  );

  useEffect(() => {
    let robotsMeta = document.querySelector('meta[name="robots"]');
    const hadExisting = Boolean(robotsMeta);
    const previousContent = robotsMeta ? robotsMeta.getAttribute('content') : null;

    if (!robotsMeta) {
      robotsMeta = document.createElement('meta');
      robotsMeta.setAttribute('name', 'robots');
      document.head.appendChild(robotsMeta);
    }
    robotsMeta.setAttribute('content', 'noindex, follow');

    return () => {
      if (hadExisting && previousContent !== null) {
        robotsMeta.setAttribute('content', previousContent);
      } else if (!hadExisting) {
        robotsMeta.remove();
      }
    };
  }, []);

  return (
    <section className="not-found-section">
      <div className="not-found-card">
        <span className="not-found-code" aria-label="404">404</span>
        <h1 className="not-found-title">Page Not Found</h1>
        <p className="not-found-message">
          The page you are looking for doesn&apos;t exist or may have been moved.
        </p>
        <Link to="/" className="not-found-home-btn">
          <Home size={18} />
          Return to Home
        </Link>
      </div>
    </section>
  );
};

export default NotFound;
