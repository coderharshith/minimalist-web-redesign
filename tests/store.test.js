import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { URL } from 'node:url'
import { products, matchesProduct } from '../src/data/products.js'
import { submenus } from '../src/data/navigation.js'

test('each product has its own anchor, local photos, size, price and variant', () => {
  assert.equal(new Set(products.map((p) => p.id)).size, products.length)
  for (const product of products) {
    for (const image of [product.pack, product.image]) {
      assert.ok(existsSync(new URL('../src/assets/' + image + '.webp', import.meta.url)), image)
    }
    assert.match(product.url, /^[a-z0-9-]+\?variant=\d+$/)
    assert.ok(product.size && product.price > 0 && product.price <= product.mrp)
  }
})

test('search supports multiple terms, concerns, ingredients and whitespace', () => {
  const find = (query) => products.filter((p) => matchesProduct(p, query)).map((p) => p.id)
  assert.equal(find(' ').length, products.length)
  assert.deepEqual(find('pimple'), ['cleanse'])
  assert.deepEqual(find('vitamin c'), ['treat'])
  assert.deepEqual(find('serum'), ['treat'])
  assert.deepEqual(find('   vitamin   C  serum'), ['treat'])
  assert.deepEqual(find('PANThenol'), ['hydrate'])
  assert.deepEqual(find('SPF 50'), ['protect'])
  assert.deepEqual(find('unlisted'), [])
})

test('catalog links use official store paths', () => {
  for (const menu of Object.values(submenus)) {
    for (const group of Object.values(menu.groups)) {
      for (const path of Object.values(group))
        assert.match(path, /^(?:\/(products|pages)\/)?[a-z0-9-]+$/)
    }
  }
})
