import { useEffect } from 'react';

/**
 * Injects a JSON-LD structured data script into document.head while the component is mounted.
 */
export function useJsonLd(id, schema) {
  useEffect(() => {
    const existing = document.getElementById(id);
    if (existing) {
      existing.remove();
    }

    if (!schema) {
      return undefined;
    }

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = id;
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);

    return () => {
      script.remove();
    };
  }, [id, schema]);
}
