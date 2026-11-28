/**
 * Simplified brand marks for the three platforms, as inline SVG so they cost
 * no request and render in the raw HTML. Drawn as marks, not the official
 * artwork files.
 */
/** Simplified marks for the analytics and marketing tools, not official artwork. */
export function IntegrationLogo({ id, className = 'h-10 w-10' }: { id: string; className?: string }) {
  const wrap = (bg: string, body: React.ReactNode, label: string) => (
    <svg viewBox="0 0 40 40" className={className} role="img" aria-label={`${label} logo`}>
      <rect width="40" height="40" rx="10" fill={bg} />
      {body}
    </svg>
  );
  switch (id) {
    case 'ga4':
      return wrap(
        '#fff',
        <>
          <rect x="24" y="8" width="8" height="24" rx="4" fill="#F9AB00" />
          <rect x="15" y="16" width="8" height="16" rx="4" fill="#E37400" />
          <circle cx="11" cy="28" r="4" fill="#E37400" />
        </>,
        'Google Analytics',
      );
    case 'gtm':
      return wrap(
        '#fff',
        <>
          <path d="M20 5 33 18 20 31 7 18Z" fill="#8AB4F8" />
          <path d="M20 14 31 25 25 31 14 20Z" fill="#4285F4" />
          <circle cx="29" cy="30" r="4" fill="#246FDB" />
        </>,
        'Google Tag Manager',
      );
    case 'gsc':
      return wrap(
        '#fff',
        <>
          <circle cx="18" cy="18" r="8" fill="none" stroke="#4285F4" strokeWidth="3.5" />
          <path d="m24 24 8 8" stroke="#EA4335" strokeWidth="4" strokeLinecap="round" />
        </>,
        'Google Search Console',
      );
    case 'merchant':
      return wrap(
        '#fff',
        <>
          <path d="M9 13h22l-2 16H11L9 13Z" fill="#4285F4" />
          <path d="M15 13v-1a5 5 0 0 1 10 0v1" fill="none" stroke="#EA4335" strokeWidth="2.5" />
          <circle cx="20" cy="21" r="3" fill="#fff" />
        </>,
        'Google Merchant Center',
      );
    case 'meta':
      return wrap(
        '#0866FF',
        <path
          d="M8 24c0-5 3-11 6-11 3 0 5 5 6 7 1-2 3-7 6-7 3 0 6 6 6 11 0 3-1 4-2.5 4S27 26 25 22c-1.5-3-3-6-5-6s-3.500 3-5 6c-2 4-3.500 6-5 6S8 27 8 24Z"
          fill="#fff"
        />,
        'Meta',
      );
    case 'tiktok':
      return wrap(
        '#000',
        <path
          d="M22 9v14a4 4 0 1 1-4-4m4-10c0 3 2 5 5 5"
          fill="none"
          stroke="#fff"
          strokeWidth="3.500"
          strokeLinecap="round"
        />,
        'TikTok',
      );
    case 'whatsapp':
      return wrap(
        '#25D366',
        <>
          <path
            d="M20 8a12 12 0 0 0-10.400 18L8 32l6.200-1.600A12 12 0 1 0 20 8Z"
            fill="none"
            stroke="#fff"
            strokeWidth="2.500"
            strokeLinejoin="round"
          />
          <path
            d="M15.500 15c.5 4 3.500 7.500 8 8.500l1.800-2-3-1.500-1.200 1c-1.500-.7-2.800-2-3.500-3.500l1-1.200L17.500 14l-2 1Z"
            fill="#fff"
          />
        </>,
        'WhatsApp',
      );
    default:
      return wrap(
        '#EA4B71',
        <path d="M9 13h22v14H9zM9 13l11 9 11-9" fill="none" stroke="#fff" strokeWidth="2.500" strokeLinejoin="round" />,
        'Email',
      );
  }
}

export function PlatformLogo({ id, className = 'h-10 w-10' }: { id: string; className?: string }) {
  if (id === 'react') {
    return (
      <svg viewBox="0 0 40 40" className={className} role="img" aria-label="React logo">
        <rect width="40" height="40" rx="10" fill="#20232A" />
        <g fill="none" stroke="#61DAFB" strokeWidth="1.8">
          <ellipse cx="20" cy="20" rx="12" ry="4.800" />
          <ellipse cx="20" cy="20" rx="12" ry="4.800" transform="rotate(60 20 20)" />
          <ellipse cx="20" cy="20" rx="12" ry="4.800" transform="rotate(120 20 20)" />
        </g>
        <circle cx="20" cy="20" r="2.300" fill="#61DAFB" />
      </svg>
    );
  }
  if (id === 'nextjs') {
    return (
      <svg viewBox="0 0 40 40" className={className} role="img" aria-label="Next.js logo">
        <rect width="40" height="40" rx="10" fill="#000" />
        <circle cx="20" cy="20" r="11" fill="none" stroke="#fff" strokeWidth="2" />
        <path d="M16 14v12M16 14l9 12M24.500 14v7" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (id === 'nodejs') {
    return (
      <svg viewBox="0 0 40 40" className={className} role="img" aria-label="Node.js logo">
        <rect width="40" height="40" rx="10" fill="#3C873A" />
        <path d="M20 7 31 13.500v13L20 33 9 26.500v-13L20 7Z" fill="none" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
        <text x="20" y="25" textAnchor="middle" fontSize="11" fontWeight="800" fontFamily="Arial, sans-serif" fill="#fff">
          JS
        </text>
      </svg>
    );
  }
  if (id === 'laravel') {
    return (
      <svg viewBox="0 0 40 40" className={className} role="img" aria-label="Laravel logo">
        <rect width="40" height="40" rx="10" fill="#FF2D20" />
        <path d="M11 11v14l8 4.500V15.500L11 11Zm8 4.500 8-4.500M19 29.500l10-5.500V10" fill="none" stroke="#fff" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
      </svg>
    );
  }
  if (id === 'shopify') {
    return (
      <svg viewBox="0 0 40 40" className={className} role="img" aria-label="Shopify logo">
        <rect width="40" height="40" rx="10" fill="#95BF47" />
        <path
          d="M12.5 14.5h15l1.4 14.2a1.6 1.6 0 0 1-1.6 1.8H12.7a1.6 1.6 0 0 1-1.6-1.8l1.4-14.2Z"
          fill="#fff"
        />
        <path
          d="M16 17v-1.5a4 4 0 0 1 8 0V17"
          fill="none"
          stroke="#5E8E3E"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path d="M22.2 21.2c-.6-.5-1.4-.7-2.2-.7-1.3 0-2.1.6-2.1 1.5 0 2 4.3 1.2 4.3 3.7 0 1.1-1 1.8-2.4 1.8-.9 0-1.8-.3-2.5-.9" fill="none" stroke="#5E8E3E" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }
  if (id === 'woocommerce') {
    return (
      <svg viewBox="0 0 40 40" className={className} role="img" aria-label="WooCommerce logo">
        <rect width="40" height="40" rx="10" fill="#7F54B3" />
        <path
          d="M7 12.5A2.5 2.5 0 0 1 9.5 10h21a2.5 2.5 0 0 1 2.5 2.5v11a2.5 2.5 0 0 1-2.5 2.5H24l2 4.5-6.5-4.5H9.5A2.5 2.5 0 0 1 7 23.5v-11Z"
          fill="#fff"
        />
        <text x="20" y="21.5" textAnchor="middle" fontSize="8.5" fontWeight="800" fontFamily="Arial, sans-serif" fill="#7F54B3">
          Woo
        </text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 40 40" className={className} role="img" aria-label="WordPress logo">
      <rect width="40" height="40" rx="10" fill="#21759B" />
      <circle cx="20" cy="20" r="12" fill="none" stroke="#fff" strokeWidth="2" />
      <text x="20" y="25.5" textAnchor="middle" fontSize="15" fontWeight="800" fontFamily="Georgia, serif" fill="#fff">
        W
      </text>
    </svg>
  );
}
