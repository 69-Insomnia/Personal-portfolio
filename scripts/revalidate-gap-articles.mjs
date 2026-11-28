// Clears the live cache for the six content-gap articles. Run: node scripts/revalidate-gap-articles.mjs
import { readFileSync } from 'node:fs';

const env = readFileSync('.env.local', 'utf8');
const get = (k) => {
  const v = env.match(new RegExp(`^${k}=(.*)$`, 'm'))?.[1]?.trim();
  return v ? v.replace(/^['"]|['"]$/g, '') : '';
};

const url = get('NEXT_PUBLIC_SUPABASE_URL');
const key = get('NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY');
const email = get('ADMIN_EMAIL');
const password = get('ADMIN_PASSWORD');
if (!url || !key || !email || !password) throw new Error('missing env');

const authRes = await fetch(`${url}/auth/v1/token?grant_type=password`, {
  method: 'POST',
  headers: { apikey: key, 'Content-Type': 'application/json' },
  body: JSON.stringify({ email, password }),
});
const auth = await authRes.json();
if (!authRes.ok) {
  console.error('auth failed:', authRes.status, JSON.stringify(auth).slice(0, 300));
  process.exit(1);
}

const paths = [
  '/',
  '/blog',
  '/sitemap.xml',
  '/blog/esewa-khalti-payment-integration-guide',
  '/blog/daraz-vs-own-ecommerce-website-nepal',
  '/blog/how-to-start-online-store-nepal',
  '/blog/hotel-website-direct-bookings-nepal',
  '/blog/restaurant-qr-ordering-system-nepal',
  '/blog/how-long-does-seo-take'
];

const res = await fetch('https://dipendraguragain.tech/api/admin/revalidate', {
  method: 'POST',
  headers: { Authorization: `Bearer ${auth.access_token}`, 'Content-Type': 'application/json' },
  body: JSON.stringify({ paths }),
});
console.log(res.status, await res.text());
