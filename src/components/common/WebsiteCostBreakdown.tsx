import Link from "next/link";
import {
  MONTHLY_SERVICES,
  PACKAGES_BY_PLATFORM,
  formatPrice,
} from "@/data/platform-pricing";
import { AfterLaunchCosts } from "./AfterLaunchCosts";
import { WebsitePackageDetails } from "./WebsitePackageDetails";

/**
 * Website price list with package boxes, in two variants:
 *  - `web`: React and Next.js websites (/services/web-development)
 *  - `platform`: WordPress, Shopify and WooCommerce (the hub page)
 *
 * Every figure comes from `platform-pricing.ts`, the same data the technology
 * pages show, so the lists cannot drift apart. Third-party costs (domain,
 * hosting, platform plans) are named but not priced.
 */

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

const th = "px-4 py-3 align-top font-semibold text-ink";
const td = "px-4 py-3 align-top leading-snug text-muted";
const price = "whitespace-nowrap px-4 py-3 align-top font-semibold text-ink";

export function WebsiteCostBreakdown({
  variant,
}: {
  variant: "platform" | "web";
}) {
  const isWeb = variant === "web";
  const packages = isWeb
    ? PACKAGES_BY_PLATFORM.nextjs
    : PACKAGES_BY_PLATFORM.wordpress;
  const store = PACKAGES_BY_PLATFORM.shopify[0];
  const [basic, professional, customPack, advanced] = packages;
  // First row on the web page, last on the hub.
  const storeRow = (
    <tr>
      <th scope="row" className={th}>
        Online store
        <span className="mt-0.5 block text-xs font-normal text-muted">
          Shopify or WooCommerce
        </span>
      </th>
      <td className={td}>
        {store.included}, with local payments such as cash on delivery, eSewa
        and Khalti
      </td>
      <td className={price}>From {formatPrice(store.npr)}</td>
    </tr>
  );

  return (
    <section>
      {/* The web variant leads with the online store price: the page targets
          "ecommerce website developer in Nepal", and that searcher wants to
          know what a store costs before what a React site costs. */}
      <h2 className="max-w-2xl font-display text-h3">
        {isWeb
          ? "How much does an ecommerce website developer in Nepal charge?"
          : "How much does a WordPress, Shopify or WooCommerce website cost in Nepal?"}
      </h2>
      <p className="mt-5 max-w-2xl leading-relaxed text-muted">
        {isWeb ? (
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
        {isWeb
          ? "Online store and custom website prices"
          : "Website and online store prices"}
      </h3>
      <div className="mt-3 overflow-x-auto rounded-card border border-line">
        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
          <thead className="bg-surface">
            <tr>
              <th scope="col" className="px-4 py-3 font-semibold text-ink">
                Type of website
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
              <tr key={pack.name}>
                <th scope="row" className={th}>
                  {(isWeb ? WEB_TYPES : WEBSITE_TYPES)[index] ?? pack.name}
                  <span className="mt-0.5 block text-xs font-normal text-muted">
                    {pack.name} package ·{" "}
                    {isWeb ? "React or Next.js" : "WordPress"}
                  </span>
                </th>
                <td className={td}>{pack.included}</td>
                <td className={price}>{formatPrice(pack.npr, pack.open)}</td>
              </tr>
            ))}
            {!isWeb ? storeRow : null}
          </tbody>
        </table>
      </div>

      <WebsitePackageDetails variant={variant} />

      <AfterLaunchCosts variant={variant} />


      <p className="mt-6 max-w-2xl leading-relaxed text-muted">
        {isWeb ? (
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
