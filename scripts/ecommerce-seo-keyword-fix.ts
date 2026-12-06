/**
 * One-off (2026-12-06): "ecommerce seo expert in nepal" ranks at ~8 with
 * /services/seo-services. The Nano Store case study used the same phrase in
 * its title, so two pages competed for it. This renames the case study and
 * leads the service meta description with the exact phrase.
 *
 * Changes only: projects.title and seo_meta.meta_title for the case study,
 * seo_meta.meta_description for seo-services. One transaction; idempotent.
 *
 * Run: npx tsx scripts/ecommerce-seo-keyword-fix.ts
 */
import { readFileSync } from 'node:fs';
import pg from 'pg';

const CASE_STUDY = 'nano-store-ecommerce-seo';
const CASE_STUDY_TITLE = 'Nano Store Case Study: 15,000+ Monthly Visits from Ecommerce SEO';
const SEO_DESCRIPTION =
  'Ecommerce SEO expert in Nepal: technical SEO, product and category pages and content that grew Nano Store to 15,000+ monthly visits. From NPR 15,000.';

async function main() {
  if (SEO_DESCRIPTION.length > 160) throw new Error(`description is ${SEO_DESCRIPTION.length} chars`);
  if (CASE_STUDY_TITLE.length > 65) throw new Error(`title is ${CASE_STUDY_TITLE.length} chars`);

  const env = readFileSync('.env.local', 'utf8');
  const url = env.match(/^POOLER_URL=(.*)$/m)?.[1]?.trim().replace(/^['"]|['"]$/g, '');
  if (!url) throw new Error('POOLER_URL not found in .env.local');
  const client = new pg.Client({ connectionString: url, ssl: { rejectUnauthorized: false } });
  await client.connect();
  try {
    await client.query('begin');
    const a = await client.query('update projects set title=$2, updated_at=now() where slug=$1', [
      CASE_STUDY,
      CASE_STUDY_TITLE,
    ]);
    const b = await client.query(
      `update seo_meta set meta_title=$2, updated_at=now()
       where entity_type='project' and entity_slug=$1`,
      [CASE_STUDY, CASE_STUDY_TITLE],
    );
    const c = await client.query(
      `update seo_meta set meta_description=$1, updated_at=now()
       where entity_type='service' and entity_slug='seo-services'`,
      [SEO_DESCRIPTION],
    );
    if (a.rowCount !== 1 || b.rowCount !== 1 || c.rowCount !== 1) {
      throw new Error(`unexpected row counts ${a.rowCount}/${b.rowCount}/${c.rowCount}; rolled back`);
    }
    await client.query('commit');
    console.log(`ok: title ${CASE_STUDY_TITLE.length} chars, description ${SEO_DESCRIPTION.length} chars`);
  } catch (error) {
    await client.query('rollback');
    throw error;
  } finally {
    await client.end();
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
