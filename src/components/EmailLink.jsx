import React, { useState, useEffect } from 'react';
import { EMAIL, GMAIL_COMPOSE_URL, MAILTO_URL } from '../data/portfolioData';

export default function EmailLink({
  children,
  className = '',
  ariaLabel = 'Email Kameshj',
  ...rest
}) {
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mql = window.matchMedia('(pointer: fine)');
    setIsDesktop(mql.matches);

    const handler = (e) => setIsDesktop(e.matches);
    if (mql.addEventListener) {
      mql.addEventListener('change', handler);
      return () => mql.removeEventListener('change', handler);
    }
  }, []);

  const handleClick = () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(EMAIL).catch(() => {});
      }
    } catch (err) {
      // Gracefully handle clipboard rejection
    }

    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('show-email-toast', {
          detail: { message: `Email copied: ${EMAIL}` },
        })
      );
    }
  };

  return (
    <a
      href={isDesktop ? GMAIL_COMPOSE_URL : MAILTO_URL}
      target={isDesktop ? '_blank' : undefined}
      rel={isDesktop ? 'noopener noreferrer' : undefined}
      aria-label={ariaLabel}
      onClick={handleClick}
      className={className}
      {...rest}
    >
      {children}
    </a>
  );
}

