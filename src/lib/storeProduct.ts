// One product of the CRM's store feed, as the site shows it. No imports, so
// the tests load it as it is.

interface Price { amount: number; currency: string }

export interface StoreProduct {
  id: string;
  name: string;
  byApplication?: boolean;
  price?: Price;
  // Its usual price and when the sale ends, sent while it is on sale.
  listPrice?: Price;
  priceUntil?: string;
  // A by-application package's price, there to show and never to sell.
  displayPrice?: Price;
}

// "Beyond Your Network: Topic Authority" is shown as "Topic Authority": the
// page around the card already says which offer it belongs to.
const shortName = (name: string) => name.replace(/^[^:]*:\s*/, '');

// Its price in whole dollars, from the CRM. None is a broken listing, not
// a free one, so the build stops rather than invent a number.
function dollars(product: StoreProduct) {
  const price = product.price ?? product.displayPrice;

  if (!price) throw new Error(`store: "${product.id}" has no price in the CRM to show.`);
  return price.amount / 100;
}

// On sale: its usual price in whole dollars, to show struck through, and
// when the sale ends. Nothing when the CRM sends no higher price.
function sale({ price, listPrice, priceUntil }: StoreProduct): { listPrice?: number; priceUntil?: string } {
  if (!price || !listPrice || listPrice.amount <= price.amount) return {};
  return { listPrice: listPrice.amount / 100, ...(priceUntil && { priceUntil }) };
}

// Where its button goes: its page in the store, or its Apply page when it
// is by application.
export const productPage = (address: string, product: StoreProduct) =>
  `${address}/store/${product.id}${product.byApplication ? '/apply' : ''}`;

/**
 * The site's own words for an offer (`words`), with what the CRM holds:
 * its name, its price (and its usual one while on sale) and the address to
 * buy or apply at.
 */
export function withProduct<Words extends object>(address: string, product: StoreProduct, words: Words) {
  return { ...words, id: product.id, name: shortName(product.name), price: dollars(product), ...sale(product), href: productPage(address, product) };
}
