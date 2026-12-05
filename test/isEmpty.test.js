import { expect } from 'chai';
import isEmpty from '../src/isEmpty.js';

describe('isEmpty() by Elsi based on test plan', () => {
  it('returns true for nullish and empty collection values', () => {
    expect(isEmpty(null)).to.equal(true);
    expect(isEmpty(undefined)).to.equal(true);
    expect(isEmpty([])).to.equal(true);
    expect(isEmpty('')).to.equal(true);
    expect(isEmpty({})).to.equal(true);
    expect(isEmpty(new Map())).to.equal(true);
    expect(isEmpty(new Set())).to.equal(true);
  });

  it('returns false for non-empty collections and objects', () => {
    expect(isEmpty([1, 2, 3])).to.equal(false);
    expect(isEmpty('abc')).to.equal(false);
    expect(isEmpty({ a: 1 })).to.equal(false);
    expect(isEmpty(new Map([['a', 1]]) )).to.equal(false);
    expect(isEmpty(new Set([1, 2, 3]))).to.equal(false);
  });

  it('treats primitive values like numbers and booleans as empty', () => {
    expect(isEmpty(0)).to.equal(true);
    expect(isEmpty(false)).to.equal(true);
    expect(isEmpty(true)).to.equal(true);
  });
});
describe('isEmpty by Claude', () => {
  // ---------------------------------------------------------------------------
  // null / undefined: missing API fields, unset optional values
  // ---------------------------------------------------------------------------
  describe('null and undefined', () => {
    it('returns true for null (e.g. supplier has no `description` in API response)', () => {
      expect(isEmpty(null)).to.be.true
    })

    it('returns true for undefined (e.g. cart not yet loaded)', () => {
      expect(isEmpty(undefined)).to.be.true
    })

    it('returns true when called with no arguments', () => {
      expect(isEmpty()).to.be.true
    })
  })

  // ---------------------------------------------------------------------------
  // Arrays: carts, product listings, search results, order lines
  // ---------------------------------------------------------------------------
  describe('arrays', () => {
    it('returns true for an empty cart', () => {
      expect(isEmpty([])).to.be.true
    })

    it('returns false for a cart with items', () => {
      const cart = [{ productId: 'p1', name: 'Mansikka', quantityKg: 2 }]
      expect(isEmpty(cart)).to.be.false
    })

    it('returns false for a supplier listing array with several products', () => {
      expect(isEmpty(['Peruna', 'Porkkana', 'Lanttu'])).to.be.false
    })

    it('returns false for an array containing only empty-looking values', () => {
      // The array has length, so it is not empty, even if its contents are falsy.
      expect(isEmpty([null])).to.be.false
      expect(isEmpty([undefined])).to.be.false
      expect(isEmpty([''])).to.be.false
      expect(isEmpty([0])).to.be.false
    })

    it('returns false for a sparse array with a non-zero length', () => {
      // eslint-disable-next-line no-sparse-arrays
      expect(isEmpty([, ,])).to.be.false
      expect(isEmpty(new Array(3))).to.be.false
    })

    it('returns true for an array that had items removed (cart cleared after checkout)', () => {
      const cart = [{ productId: 'p1' }]
      cart.pop()
      expect(isEmpty(cart)).to.be.true
    })

    it('returns true for an empty result of filter() (no products match the filters)', () => {
      const products = [{ category: 'marjat' }, { category: 'juurekset' }]
      const results = products.filter((p) => p.category === 'sienet')
      expect(isEmpty(results)).to.be.true
    })
  })

  // ---------------------------------------------------------------------------
  // Strings: form fields, search queries, names
  // ---------------------------------------------------------------------------
  describe('strings', () => {
    it('returns true for an empty string (e.g. empty search box)', () => {
      expect(isEmpty('')).to.be.true
    })

    it('returns false for a non-empty string', () => {
      expect(isEmpty('abc')).to.be.false
    })

    it('returns false for Finnish product names with ä, ö and å', () => {
      expect(isEmpty('Mansikka')).to.be.false
      expect(isEmpty('Hapankaali')).to.be.false
      expect(isEmpty('Sipulit & Sienet')).to.be.false
      expect(isEmpty('Päärynä')).to.be.false
      expect(isEmpty('Ö')).to.be.false
      expect(isEmpty('Åland')).to.be.false
    })

    it('returns false for a single emoji or non-Latin character', () => {
      expect(isEmpty('🍓')).to.be.false
      expect(isEmpty('蘋')).to.be.false
    })

    it('returns false for whitespace-only strings (callers must trim first!)', () => {
      // Documents an important gotcha: a buyer typing only spaces into a
      // required field passes an isEmpty check unless the input is trimmed.
      expect(isEmpty(' ')).to.be.false
      expect(isEmpty('   ')).to.be.false
      expect(isEmpty('\n')).to.be.false
      expect(isEmpty('\t')).to.be.false
    })

    it('returns true for whitespace-only input once trimmed', () => {
      expect(isEmpty('   '.trim())).to.be.true
    })

    it('returns false for the strings "0", "false", "null" and "undefined"', () => {
      expect(isEmpty('0')).to.be.false
      expect(isEmpty('false')).to.be.false
      expect(isEmpty('null')).to.be.false
      expect(isEmpty('undefined')).to.be.false
    })

    it('returns true for a String primitive built from an empty template', () => {
      expect(isEmpty(`${''}`)).to.be.true
    })

    it('returns false for a String object wrapping text', () => {
      // eslint-disable-next-line no-new-wrappers
      expect(isEmpty(new String('abc'))).to.be.false
    })
  })

  // ---------------------------------------------------------------------------
  // Plain objects: filters, form payloads, product records, address data
  // ---------------------------------------------------------------------------
  describe('plain objects', () => {
    it('returns true for an empty object (e.g. no search filters applied)', () => {
      expect(isEmpty({})).to.be.true
    })

    it('returns false for an object with at least one property', () => {
      expect(isEmpty({ category: 'marjat' })).to.be.false
    })

    it('returns false for a product record', () => {
      const product = {
        id: 'p42',
        name: 'Luomuperuna',
        pricePerKg: 2.5,
        currency: 'EUR',
        supplierId: 's7',
      }
      expect(isEmpty(product)).to.be.false
    })

    it('returns false when properties exist but their values are empty', () => {
      // A form payload with all fields blank still has keys.
      expect(isEmpty({ name: '', price: null, description: undefined })).to.be.false
      expect(isEmpty({ a: undefined })).to.be.false
    })

    it('returns false for an object with falsy values such as 0 and false', () => {
      expect(isEmpty({ discountPercent: 0 })).to.be.false
      expect(isEmpty({ organic: false })).to.be.false
    })

    it('returns false for nested empty objects (check is shallow)', () => {
      expect(isEmpty({ address: {} })).to.be.false
      expect(isEmpty({ items: [] })).to.be.false
    })

    it('returns false for numeric-like keys', () => {
      expect(isEmpty({ 0: 'a' })).to.be.false
    })

    it('returns true after all keys are deleted', () => {
      const filters = { category: 'marjat', organic: true }
      delete filters.category
      delete filters.organic
      expect(isEmpty(filters)).to.be.true
    })

    it('returns false for an object with a key containing Finnish characters', () => {
      expect(isEmpty({ 'hinta_€': 3 })).to.be.false
      expect(isEmpty({ määrä: 5 })).to.be.false
    })

    it('returns false for an object whose own property is named like an Object.prototype member', () => {
      expect(isEmpty({ hasOwnProperty: 1 })).to.be.false
      expect(isEmpty({ toString: 'x' })).to.be.false
    })

    it('returns true for an object with a null prototype and no keys', () => {
      expect(isEmpty(Object.create(null))).to.be.true
    })

    it('returns false for an object with a null prototype and keys', () => {
      const o = Object.create(null)
      o.name = 'Mansikka'
      expect(isEmpty(o)).to.be.false
    })

    it('ignores inherited enumerable properties', () => {
      const parent = { inherited: true }
      const child = Object.create(parent)
      expect(isEmpty(child)).to.be.true
      child.own = 1
      expect(isEmpty(child)).to.be.false
    })

    it('ignores non-enumerable own properties', () => {
      const o = {}
      Object.defineProperty(o, 'hidden', { value: 1, enumerable: false })
      expect(isEmpty(o)).to.be.true
    })

    it('ignores symbol keys (only string keys are considered)', () => {
      expect(isEmpty({ [Symbol('meta')]: 1 })).to.be.true
    })

    it('handles objects created from JSON.parse', () => {
      expect(isEmpty(JSON.parse('{}'))).to.be.true
      expect(isEmpty(JSON.parse('{"name":"Peruna"}'))).to.be.false
      expect(isEmpty(JSON.parse('[]'))).to.be.true
      expect(isEmpty(JSON.parse('null'))).to.be.true
    })

    it('treats an object with a `length` of 0 but no array-like shape as non-empty', () => {
      // `length` is an own enumerable key, so a plain object with it is not empty.
      expect(isEmpty({ length: 0 })).to.be.false
      expect(isEmpty({ length: 5 })).to.be.false
    })

    it('treats a jQuery-like collection (has splice and length) as empty when length is 0', () => {
      expect(isEmpty({ length: 0, splice() {} })).to.be.true
      expect(isEmpty({ length: 2, 0: 'a', 1: 'b', splice() {} })).to.be.false
    })
  })

  // ---------------------------------------------------------------------------
  // Class instances and prototypes
  // ---------------------------------------------------------------------------
  describe('class instances and prototypes', () => {
    class Product {
      constructor(name) {
        if (name) this.name = name
      }
      getName() {
        return this.name
      }
    }

    it('returns true for an instance with no own enumerable properties', () => {
      expect(isEmpty(new Product())).to.be.true
    })

    it('returns false for an instance with own properties', () => {
      expect(isEmpty(new Product('Mansikka'))).to.be.false
    })

    it('does not count prototype methods as content', () => {
      expect(isEmpty(new Product())).to.be.true
    })

    it('returns true for a prototype object with only non-enumerable members', () => {
      expect(isEmpty(Product.prototype)).to.be.true
    })

    it('returns false for a prototype object that has enumerable members', () => {
      function Legacy() {}
      Legacy.prototype.price = 1
      expect(isEmpty(Legacy.prototype)).to.be.false
    })
  })

  // ---------------------------------------------------------------------------
  // Map and Set: keyed carts, selected category ids, unique tag sets
  // ---------------------------------------------------------------------------
  describe('Map and Set', () => {
    it('returns true for an empty Map', () => {
      expect(isEmpty(new Map())).to.be.true
    })

    it('returns false for a Map with entries (cart keyed by product id)', () => {
      expect(isEmpty(new Map([['p1', { quantityKg: 3 }]]))).to.be.false
    })

    it('returns true for an empty Set', () => {
      expect(isEmpty(new Set())).to.be.true
    })

    it('returns false for a Set with values (selected category filters)', () => {
      expect(isEmpty(new Set(['marjat', 'sienet']))).to.be.false
    })

    it('returns false for a Map/Set whose only entry is an empty value', () => {
      expect(isEmpty(new Map([['k', undefined]]))).to.be.false
      expect(isEmpty(new Set([undefined]))).to.be.false
    })

    it('returns true once all entries are cleared', () => {
      const cart = new Map([['p1', 1]])
      cart.clear()
      expect(isEmpty(cart)).to.be.true

      const tags = new Set(['luomu'])
      tags.delete('luomu')
      expect(isEmpty(tags)).to.be.true
    })

    it('ignores extra own properties on a Map (only `size` is checked)', () => {
      const m = new Map()
      m.note = 'not an entry'
      expect(isEmpty(m)).to.be.true
    })

    it('returns true for WeakMap and WeakSet (cannot be inspected)', () => {
      expect(isEmpty(new WeakMap())).to.be.true
      expect(isEmpty(new WeakSet())).to.be.true
    })
  })

  // ---------------------------------------------------------------------------
  // Array-likes: arguments, typed arrays, buffers (e.g. uploaded product images)
  // ---------------------------------------------------------------------------
  describe('array-like values', () => {
    it('handles the arguments object', () => {
      function countArgs() {
        return isEmpty(arguments)
      }
      expect(countArgs()).to.be.true
      expect(countArgs('Mansikka')).to.be.false
    })

    it('handles typed arrays', () => {
      expect(isEmpty(new Uint8Array(0))).to.be.true
      expect(isEmpty(new Uint8Array(4))).to.be.false
      expect(isEmpty(new Float64Array([1.5]))).to.be.false
    })

    it('handles Buffers (e.g. an empty vs. uploaded product image)', () => {
      expect(isEmpty(Buffer.alloc(0))).to.be.true
      expect(isEmpty(Buffer.from('kuva'))).to.be.false
    })

    it('returns true for an empty ArrayBuffer-backed view', () => {
      expect(isEmpty(new Uint8Array(new ArrayBuffer(0)))).to.be.true
    })
  })

  // ---------------------------------------------------------------------------
  // Primitives that are NOT collections: always "empty" -> do not use isEmpty
  // to validate these. These tests document the behaviour so nobody relies on it.
  // ---------------------------------------------------------------------------
  describe('numbers, booleans and other non-collections (always true)', () => {
    it('returns true for numbers, including non-zero prices and quantities', () => {
      expect(isEmpty(0)).to.be.true
      expect(isEmpty(1)).to.be.true
      expect(isEmpty(2.5)).to.be.true // a price of 2.50 EUR is "empty"!
      expect(isEmpty(-1)).to.be.true
      expect(isEmpty(NaN)).to.be.true
      expect(isEmpty(Infinity)).to.be.true
    })

    it('returns true for booleans', () => {
      expect(isEmpty(true)).to.be.true
      expect(isEmpty(false)).to.be.true
    })

    it('returns true for BigInt and Symbol values', () => {
      expect(isEmpty(10n)).to.be.true
      expect(isEmpty(Symbol('x'))).to.be.true
    })

    it('returns true for Date objects (e.g. a harvest date) since they have no own keys', () => {
      expect(isEmpty(new Date())).to.be.true
      expect(isEmpty(new Date('2026-06-01'))).to.be.true
    })

    it('returns true for RegExp and Error objects without own enumerable keys', () => {
      expect(isEmpty(/abc/)).to.be.true
      expect(isEmpty(new Error('Virhe'))).to.be.true
    })

    it('returns true for functions without own enumerable props, false with them', () => {
      expect(isEmpty(() => {})).to.be.true
      const fn = () => {}
      fn.cache = {}
      expect(isEmpty(fn)).to.be.false
    })
  })

  // ---------------------------------------------------------------------------
  // Realistic marketplace scenarios
  // ---------------------------------------------------------------------------
  describe('marketplace scenarios', () => {
    it('detects a buyer with an empty cart', () => {
      const state = { cart: { items: [] } }
      expect(isEmpty(state.cart.items)).to.be.true
    })

    it('detects a supplier with no listings vs. some listings', () => {
      expect(isEmpty({ supplierId: 's1', products: [] }.products)).to.be.true
      expect(isEmpty({ supplierId: 's1', products: [{ id: 'p1' }] }.products)).to.be.false
    })

    it('detects when no search filters are applied', () => {
      expect(isEmpty({})).to.be.true
      expect(isEmpty({ category: undefined })).to.be.false // key present, value unset
    })

    it('shows that undefined-valued filters need to be cleaned before checking', () => {
      const raw = { category: undefined, organic: undefined }
      const cleaned = Object.fromEntries(
        Object.entries(raw).filter(([, v]) => v !== undefined)
      )
      expect(isEmpty(raw)).to.be.false
      expect(isEmpty(cleaned)).to.be.true
    })

    it('validates required text fields only when trimmed', () => {
      const requireText = (v) => !isEmpty(typeof v === 'string' ? v.trim() : v)
      expect(requireText('Hapankaali')).to.be.true
      expect(requireText('')).to.be.false
      expect(requireText('   ')).to.be.false
      expect(requireText(null)).to.be.false
    })

    it('does not mutate its input', () => {
      const cart = Object.freeze([Object.freeze({ id: 'p1' })])
      expect(() => isEmpty(cart)).to.not.throw()
      expect(cart).to.have.lengthOf(1)

      const filters = Object.freeze({ category: 'marjat' })
      expect(() => isEmpty(filters)).to.not.throw()
      expect(filters).to.deep.equal({ category: 'marjat' })
    })

    it('handles a large collection quickly and correctly', () => {
      const big = Array.from({ length: 100000 }, (_, i) => ({ id: i }))
      expect(isEmpty(big)).to.be.false
      expect(isEmpty(big.slice(0, 0))).to.be.true
    })
  })
})