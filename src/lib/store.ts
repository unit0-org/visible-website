import { crm, site } from '@/config';
import { withProduct, type StoreProduct } from './storeProduct';

// The CRM answers its store feed only to its organization's own sites, by
// Origin, and to 127.0.0.1 while a site is worked on. Until launch the site
// is only run here, so it asks as 127.0.0.1; once launched, as its own
// address, which then has to be one of the organization's sites in the
// CRM. `STORE_ORIGIN` overrides either.
const origin = process.env.STORE_ORIGIN ?? (site.isLaunched ? site.url : 'http://127.0.0.1');

async function read(): Promise<StoreProduct[]> {
  if (!crm.address) throw new Error('store: set crm.address in src/config.ts.');
  const response = await fetch(`${crm.address}/api/store/products.json`, { headers: { origin }, signal: AbortSignal.timeout(10000) });

  if (!response.ok) throw new Error(`store: the CRM answered ${response.status} to ${origin}. Is it one of the organization's sites?`);
  return ((await response.json()) as { products: StoreProduct[] }).products;
}

// Read once per build, however many pages ask.
let feed: Promise<StoreProduct[]> | undefined;

/**
 * The site's words for one product (`id` is its slug in the CRM) with its
 * name, price and store address from the CRM. A product missing from the
 * feed (a draft, hidden from the store) stops the build.
 */
export async function fromStore<Words extends object>(id: string, words: Words) {
  const product = (await (feed ??= read())).find((entry) => entry.id === id);

  if (!product) throw new Error(`store: "${id}" is not in the CRM's store. Published, and not hidden?`);
  return withProduct(crm.address, product, words);
}
