/** Tools each platform connects to, shown with a simplified logo mark. */
export interface Integration {
  id: string;
  name: string;
  text: string;
}

const ga4: Integration = {
  id: 'ga4',
  name: 'Google Analytics 4',
  text: 'Track sessions, purchases and where orders come from.',
};
const gtm: Integration = {
  id: 'gtm',
  name: 'Google Tag Manager',
  text: 'Manage tracking tags without editing theme code each time.',
};
const gsc: Integration = {
  id: 'gsc',
  name: 'Google Search Console',
  text: 'Submit the sitemap and watch search clicks and indexing.',
};
const merchant: Integration = {
  id: 'merchant',
  name: 'Google Merchant Center',
  text: 'Send products to Google Shopping and free listings.',
};
const meta: Integration = {
  id: 'meta',
  name: 'Meta Pixel',
  text: 'Measure Facebook and Instagram ads and build audiences.',
};
const tiktok: Integration = {
  id: 'tiktok',
  name: 'TikTok Pixel',
  text: 'Track conversions from TikTok campaigns.',
};
const whatsapp: Integration = {
  id: 'whatsapp',
  name: 'WhatsApp',
  text: 'Chat button and order updates for customers.',
};
const klaviyo: Integration = {
  id: 'email',
  name: 'Email marketing',
  text: 'Klaviyo, Mailchimp and similar tools for abandoned-cart and newsletter flows.',
};

export const INTEGRATIONS_BY_PLATFORM: Record<string, { heading: string; items: Integration[] }> = {
  shopify: {
    heading: 'Shopify supports GA4 and the tools you already use',
    items: [ga4, gtm, gsc, merchant, meta, tiktok, whatsapp, klaviyo],
  },
  woocommerce: {
    heading: 'WooCommerce connects to GA4 and your marketing tools',
    items: [ga4, gtm, gsc, merchant, meta, tiktok, whatsapp, klaviyo],
  },
  wordpress: {
    heading: 'WordPress works with GA4 and your lead tools',
    items: [ga4, gtm, gsc, meta, whatsapp, klaviyo],
  },
};

const webItems = [ga4, gtm, gsc, meta, whatsapp, klaviyo];
for (const [id, name] of [
  ['react', 'React'],
  ['nextjs', 'Next.js'],
  ['nodejs', 'Node.js'],
  ['laravel', 'Laravel'],
] as const) {
  INTEGRATIONS_BY_PLATFORM[id] = {
    heading: `${name} works with GA4 and your marketing tools`,
    items: webItems,
  };
}

// The shared descriptions talk about orders and themes, which reads oddly on a
// React or Laravel page. The web-stack pages get neutral wording instead.
const webWording: Record<string, string> = {
  ga4: 'Track visits, sign-ups, enquiries and where they come from.',
  gtm: 'Manage tracking tags without editing the code each time.',
  whatsapp: 'Chat button and enquiry or order updates for customers.',
  email: 'Klaviyo, Mailchimp and similar tools for welcome, follow-up and newsletter flows.',
};
for (const id of ['react', 'nextjs', 'nodejs', 'laravel']) {
  INTEGRATIONS_BY_PLATFORM[id].items = webItems.map((item) => ({
    ...item,
    text: webWording[item.id] ?? item.text,
  }));
}

/**
 * What the setup of each tool actually involves, shown under its description.
 * Kept to work that is the same on every platform, so it holds for all pages.
 */
export const INTEGRATION_DETAILS: Record<string, string[]> = {
  ga4: [
    'GA4 property and data stream created and linked to the site',
    'Key events set up: purchases or enquiries, add-to-cart, sign-ups',
    'Checked in real-time reports with a test event before launch',
  ],
  gtm: [
    'One Tag Manager container installed in the site code',
    'Tags for GA4, Meta Pixel and conversions managed from one place',
    'Preview mode used to test every tag before it goes live',
  ],
  gsc: [
    'Domain verified and the XML sitemap submitted',
    'Indexing and coverage errors checked and reported',
    'Search queries, clicks and pages tracked for later SEO work',
  ],
  merchant: [
    'Product feed prepared with correct titles, prices and availability',
    'Feed errors and disapproved products fixed',
    'Products eligible for Google Shopping and free listings',
  ],
  meta: [
    'Pixel installed with standard events: view content, add to cart, purchase or lead',
    'Events checked in Meta Events Manager',
    'Ready for retargeting audiences and ad conversion tracking',
  ],
  tiktok: [
    'TikTok Pixel installed with purchase and add-to-cart events',
    'Events verified before any ad spend',
    'Ready for TikTok conversion campaigns',
  ],
  whatsapp: [
    'Click-to-chat button on key pages with a pre-filled message',
    'Link tracked as a conversion in GA4',
    'Order or enquiry notifications, where your platform supports them',
  ],
  email: [
    'Sign-up form or checkout opt-in connected to your email tool',
    'Welcome, abandoned-cart or follow-up flows planned with you',
    'Consent and unsubscribe handled correctly',
  ],
};
