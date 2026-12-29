import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { URL } from 'node:url'
import { products, matchesProduct } from '../src/data/products.js'
import { submenus } from '../src/data/navigation.js'
import { careProducts, collections } from '../src/data/collections.js'
import { profiles, silhouette } from '../src/data/profiles.js'

test('every routine and care photo has a matching application effect', () => {
  assert.deepEqual(
    products.map((p) => p.formula),
    ['clear', 'gold', 'cream', 'cream'],
  )
  assert.deepEqual(Object.fromEntries(careProducts.map((p) => [p.id, p.formula])), {
    growth: 'clear',
    shampoo: 'milk',
    wash: 'clear',
    lotion: 'cream',
    nourish: 'milk',
    delicate: 'clear',
  })
})

test('each product has its own anchor, local photos, size, price and variant', () => {
  const all = [...products, ...careProducts]
  assert.equal(new Set(all.map((p) => p.id)).size, all.length)
  assert.equal(new Set(all.map((p) => p.url)).size, all.length)
  for (const product of all) {
    for (const image of [product.pack, product.image]) {
      assert.ok(existsSync(new URL('../src/assets/' + image + '.webp', import.meta.url)), image)
    }
    assert.match(product.url, /^[a-z0-9-]+\?variant=\d+$/)
    assert.ok(product.size && product.price > 0 && product.price <= product.mrp)
  }
})

test('each care section pairs two distinct concerns with searchable store variants', () => {
  assert.deepEqual(
    collections.map((g) => g.id),
    ['hair', 'body', 'baby'],
  )
  for (const group of collections) {
    assert.equal(group.items.length, 2)
    assert.equal(new Set(group.items.map((item) => item.image)).size, 2)
    for (const item of group.items) {
      const found = careProducts.find((p) => p.id === item.id)
      assert.ok(matchesProduct(found, group.name + ' ' + item.concern.join(' ')))
      assert.ok(item.alt && item.benefit)
    }
  }
  assert.deepEqual(
    careProducts.filter((p) => matchesProduct(p, 'dandruff')).map((p) => p.id),
    ['shampoo'],
  )
})

test('each featured pack has an ordered model profile and a valid still outline', () => {
  for (const p of products) {
    const rings = profiles[p.pack]
    let prev = -1
    for (const [y, x1, x2, bend = 0, depth = 1] of rings) {
      assert.ok(y > prev && y + bend <= 640)
      assert.ok(x1 >= 0 && x1 < x2 && x2 <= 300 && depth > 0)
      prev = y
    }
    assert.ok(silhouette(rings).split(/[ ,]/).map(Number).every(Number.isFinite))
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
