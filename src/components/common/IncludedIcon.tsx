import {
  ArrowRightLeft,
  CreditCard,
  Database,
  Rocket,
  FileText,
  Gauge,
  LayoutGrid,
  LayoutTemplate,
  Mail,
  Package,
  Palette,
  Puzzle,
  Search,
  ShieldCheck,
  Truck,
  type LucideIcon,
} from 'lucide-react';

/** Picks an icon for a "What's included" item from its title. */
const RULES: Array<[RegExp, LucideIcon]> = [
  [/migration|redesign/i, ArrowRightLeft],
  [/component|responsive/i, LayoutTemplate],
  [/api|backend|database|automation/i, Database],
  [/admin|roles/i, ShieldCheck],
  [/notification/i, Mail],
  [/deployment|handover/i, Rocket],
  [/web app|dashboard/i, LayoutGrid],
  [/gateway|payment/i, CreditCard],
  [/checkout|delivery/i, Truck],
  [/security|backup/i, ShieldCheck],
  [/plugin|app review/i, Puzzle],
  [/hosting|speed/i, Gauge],
  [/seo|tracking/i, Search],
  [/forms|leads/i, Mail],
  [/blog|content/i, FileText],
  [/page structure/i, LayoutTemplate],
  [/catalogue|catalog/i, LayoutGrid],
  [/product/i, Package],
  [/theme|storefront/i, Palette],
];

export function IncludedIcon({ title, className = 'h-5 w-5' }: { title: string; className?: string }) {
  const Icon = RULES.find(([pattern]) => pattern.test(title))?.[1] ?? LayoutGrid;
  return <Icon aria-hidden className={className} strokeWidth={1.75} />;
}
