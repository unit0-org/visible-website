import assert from 'node:assert/strict';
import { test } from 'node:test';
import { withProduct } from './storeProduct.ts';

const crm = 'https://visible.theexecutionlab.ca';

test('name, price and store page come from the CRM, the words from the site', () => {
  const product = { id: 'story-arc-assessment', name: 'Story Arc Assessment', price: { amount: 9900, currency: 'CAD' } };
  assert.deepEqual(withProduct(crm, product, { sub: 'Find the story worth sharing.' }), {
    sub: 'Find the story worth sharing.', id: 'story-arc-assessment', name: 'Story Arc Assessment', price: 99,
    href: `${crm}/store/story-arc-assessment`,
  });
});

test('a package by application shows its display price and links to its Apply page', () => {
  const product = { id: 'byn-topic-authority', name: 'Beyond Your Network: Topic Authority', byApplication: true, displayPrice: { amount: 149900, currency: 'CAD' } };
  const offer = withProduct(crm, product, {});
  assert.equal(offer.name, 'Topic Authority');
  assert.equal(offer.price, 1499);
  assert.equal(offer.href, `${crm}/store/byn-topic-authority/apply`);
});

test('a product with no price stops the build rather than show none', () => {
  assert.throws(() => withProduct(crm, { id: 'x', name: 'X', byApplication: true }, {}), /no price/);
});

test('on sale, it keeps its usual price to strike through and when the sale ends', () => {
  const product = { id: 'story-arc-assessment', name: 'Story Arc Assessment', price: { amount: 4900, currency: 'CAD' }, listPrice: { amount: 9900, currency: 'CAD' }, priceUntil: '2027-01-01T06:59:59.999Z' };
  const offer = withProduct(crm, product, {});
  assert.equal(offer.price, 49);
  assert.equal(offer.listPrice, 99);
  assert.equal(offer.priceUntil, '2027-01-01T06:59:59.999Z');
});

test('a usual price no higher than the price is not a sale', () => {
  const product = { id: 'x', name: 'X', price: { amount: 9900, currency: 'CAD' }, listPrice: { amount: 9900, currency: 'CAD' } };
  assert.equal('listPrice' in withProduct(crm, product, {}), false);
});
