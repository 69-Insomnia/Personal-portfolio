import Link from "next/link";
import {
  PACKAGES_BY_PLATFORM,
  STORE_TYPES,
  formatPrice,
  type PricePackage,
} from "@/data/platform-pricing";
import { AfterLaunchCosts } from "./AfterLaunchCosts";
import { WebsitePackageDetails } from "./WebsitePackageDetails";

/**
 * Website price list with package boxes, in three variants:
 *  - `store`: online store packages (/services/web-development, the
 *    ecommerce website developer page)
 *  - `platform`: WordPress, Shopify and WooCommerce (the hub page)
 *  - `web`: React and Next.js business websites (not rendered at the moment;
 *    kept for a business-website page)
 *
 * Every figure comes from `platform-pricing.ts`, the same data the technology
 * pages show, so the lists cannot drift apart. Third-party costs (domain,
 * hosting, platform plans) are named but not priced.
 */

type Variant = "platform" | "web" | "store";

const WEBSITE_TYPES = [
  "Small business website",
  "Growing business website",
  "Custom-designed website",
  "Advanced website or integrations",
];
const WEB_TYPES = [
  "Business website",
  "Growing business website",
  "Website with custom features",
  "Full web application",
];

const linkClass =
  "underline decoration-line underline-offset-2 transition-colors hover:text-ink";

/*
 * Below `sm` each row is a two-line grid (type and price on top, "what you
 * get" underneath) instead of three columns, so the price is never cut off on
 * a phone. From `sm` up the rows are ordinary table rows again.
 */
const row =
  "grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-1.5 px-4 py-3 sm:table-row sm:p-0";
const th =
  "col-start-1 row-start-1 align-top font-semibold text-ink sm:px-4 sm:py-3";
const td =
  "col-span-2 row-start-2 align-top leading-snug text-muted sm:px-4 sm:py-3";
const price =
  "col-start-2 row-start-1 whitespace-nowrap text-right align-top font-semibold text-ink sm:px-4 sm:py-3 sm:text-left";

function PriceRow({
  type,
  label,
  included,
  amount,
}: {
  type: string;
  label: string;
  included: string;
  amount: string;
}) {
  return (
    <tr className={row}>
      <th scope="row" className={th}>
        {type}
        <span className="mt-0.5 block text-xs font-normal text-muted">
          {label}
        </span>
      </th>
      <td className={td}>{included}</td>
      <td className={price}>{amount}</td>
    </tr>
  );
}

const STORE_PAYMENTS = ", with cash on delivery, eSewa and Khalti";

export function WebsiteCostBreakdown({ variant }: { variant: Variant }) {
  const isStore = variant === "store";
  const isWeb = variant === "web";
  // Shopify and WooCommerce share prices; the WooCommerce wording is the
  // platform-neutral one ("custom theme sections" rather than "Liquid").
  const packages: PricePackage[] = isStore
    ? PACKAGES_BY_PLATFORM.woocommerce
    : isWeb
      ? PACKAGES_BY_PLATFORM.nextjs
      : PACKAGES_BY_PLATFORM.wordpress;
  const store = PACKAGES_BY_PLATFORM.shopify[0];
  const [basic, professional, customPack, advanced] = packages;
  const types = isStore ? STORE_TYPES : isWeb ? WEB_TYPES : WEBSITE_TYPES;
  // One extra row: first on the React page, last on the hub. The store
  // variant already lists every store package.
  const storeRow = (
    <PriceRow
      type="Online store"
      label="Shopify or WooCommerce"
      included={`${store.included}${STORE_PAYMENTS}`}
      amount={`From ${formatPrice(store.npr)}`}
    />
  );

  return (
    <section>
      <h2 className="max-w-2xl font-display text-h3">
        {isStore || isWeb
          ? "How much does an ecommerce website developer in Nepal charge?"
          : "How much does a WordPress, Shopify or WooCommerce website cost in Nepal?"}
      </h2>
      <p className="mt-5 max-w-2xl leading-relaxed text-muted">
        {isStore ? (
          <>
            An ecommerce website in Nepal on Shopify or WooCommerce costs from{" "}
            {formatPrice(basic.npr)} for a starter store with up to 20
            products, {formatPrice(professional.npr)} for about 50 products
            with collections and analytics, {formatPrice(customPack.npr)} for a
            custom-designed store with advanced product pages, and{" "}
            {formatPrice(advanced.npr, advanced.open)} for custom development,
            automation and migration from another platform. Every store takes
            cash on delivery, eSewa and Khalti.
          </>
        ) : isWeb ? (
          <>
            An ecommerce website in Nepal on Shopify or WooCommerce, with
            eSewa, Khalti and cash on delivery, costs from{" "}
            {formatPrice(store.npr)}. A custom React or Next.js website costs
            from {formatPrice(basic.npr)} for a fast business site of up to 5
            pages,{" "}
            {formatPrice(professional.npr)} for 10–15 pages with a custom design
            and CMS, {formatPrice(customPack.npr)} for custom features such as
            user accounts and payments, and {formatPrice(advanced.npr, true)}{" "}
            for a full web application.
          </>
        ) : (
          <>
            A WordPress business website in Nepal costs from{" "}
            {formatPrice(basic.npr)} for 5 pages,{" "}
            {formatPrice(professional.npr)} for a customised site with 10–15
            pages, {formatPrice(customPack.npr)} for a custom design, and{" "}
            {formatPrice(advanced.npr, true)} for advanced builds. An online
            store on Shopify or WooCommerce starts from {formatPrice(store.npr)}
            .
          </>
        )}{" "}
        Every price is fixed before work starts.
      </p>

      <h3 className="mt-8 font-display text-base font-semibold text-ink">
        {isStore
          ? "Online store prices"
          : isWeb
            ? "Online store and custom website prices"
            : "Website and online store prices"}
      </h3>
      <div className="mt-3 overflow-x-auto rounded-card border border-line">
        <table className="w-full border-collapse text-left text-sm">
          <thead className="hidden bg-surface sm:table-header-group">
            <tr>
              <th scope="col" className="px-4 py-3 font-semibold text-ink">
                {isStore ? "Type of store" : "Type of website"}
              </th>
              <th scope="col" className="px-4 py-3 font-semibold text-ink">
                What you get
              </th>
              <th scope="col" className="px-4 py-3 font-semibold text-ink">
                Price
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {isWeb ? storeRow : null}
            {packages.map((pack, index) => (
              <PriceRow
                key={pack.name}
                type={types[index] ?? pack.name}
                label={`${pack.name} package · ${
                  isStore
                    ? "Shopify or WooCommerce"
                    : isWeb
                      ? "React or Next.js"
                      : "WordPress"
                }`}
                included={
                  isStore ? `${pack.included}${STORE_PAYMENTS}` : pack.included
                }
                amount={formatPrice(pack.npr, pack.open)}
              />
            ))}
            {variant === "platform" ? storeRow : null}
          </tbody>
        </table>
      </div>
      {isStore ? (
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
          Need a business website without a shop? Those start from{" "}
          {formatPrice(PACKAGES_BY_PLATFORM.nextjs[0].npr)}: see{" "}
          <Link href="/services/website-developer-nepal" className={linkClass}>
            business website prices from a website developer in Nepal
          </Link>
          .
        </p>
      ) : null}

      <WebsitePackageDetails variant={variant} />

      <AfterLaunchCosts variant={variant} />

      <p className="mt-6 max-w-2xl leading-relaxed text-muted">
        {isStore ? (
          <>
            Paid separately to the provider: your domain name, hosting for
            WooCommerce and custom stores, the Shopify plan for Shopify stores,
            and any paid themes or apps. See{" "}
            <Link href="/technologies/shopify" className={linkClass}>
              Shopify
            </Link>{" "}
            and{" "}
            <Link href="/technologies/woocommerce" className={linkClass}>
              WooCommerce
            </Link>{" "}
            development, or{" "}
            <Link
              href="/services/shopify-woocommerce-wordpress"
              className={linkClass}
            >
              WordPress, Shopify and WooCommerce prices
            </Link>{" "}
            side by side.
          </>
        ) : isWeb ? (
          <>
            Paid separately to the provider: your domain name, hosting and any
            paid third-party services. See{" "}
            <Link href="/technologies/react" className={linkClass}>
              React
            </Link>{" "}
            and{" "}
            <Link href="/technologies/nextjs" className={linkClass}>
              Next.js
            </Link>{" "}
            development, or{" "}
            <Link
              href="/services/shopify-woocommerce-wordpress"
              className={linkClass}
            >
              WordPress, Shopify and WooCommerce prices
            </Link>{" "}
            for stores and CMS websites.
          </>
        ) : (
          <>
            Paid separately to the provider: your domain name, hosting for
            WordPress and WooCommerce sites, the Shopify plan for Shopify
            stores, and any paid themes or apps. See{" "}
            <Link href="/technologies/wordpress" className={linkClass}>
              WordPress
            </Link>
            ,{" "}
            <Link href="/technologies/shopify" className={linkClass}>
              Shopify
            </Link>{" "}
            and{" "}
            <Link href="/technologies/woocommerce" className={linkClass}>
              WooCommerce
            </Link>
            , or{" "}
            <Link href="/services/web-development" className={linkClass}>
              custom ecommerce website development prices
            </Link>
            .
          </>
        )}
      </p>
    </section>
  );
}
