import { expect } from 'chai';
//assert is required for claude's suite
import assert from 'node:assert/strict'
import clamp from '../src/clamp.js';

describe('clamp', () => {
    it('should clamp a value within the specified range', () => {
        expect(clamp(5, 1, 10)).to.equal(5);
        expect(clamp(0, 1, 10)).to.equal(1);
        expect(clamp(15, 1, 10)).to.equal(10);
    });
    it('should check boundaries', () => {
        expect(clamp(1, 1, 10)).to.equal(1);
        expect(clamp(10, 1, 10)).to.equal(10);
    });

describe('clamp - additional tests after AI review', () => {
    it('should throw an error when the lower boundary is greater than the upper boundary', () => {
        expect(() => clamp(0, 5, -5)).to.throw();
    });
});
    
});
describe('claude generated', () => {
  it('basic clamping: returns the number when it is within bounds', () => {
    assert.equal(clamp(3, -5, 5), 3)
    assert.equal(clamp(0, -5, 5), 0)
  })

  it('basic clamping: clamps to the lower bound when number is below it', () => {
    assert.equal(clamp(-10, -5, 5), -5)
  })

  it('basic clamping: clamps to the upper bound when number is above it', () => {
    assert.equal(clamp(10, -5, 5), 5)
  })

  it('inclusive bounds: returns the lower bound when number equals it', () => {
    assert.equal(clamp(-5, -5, 5), -5)
  })

  it('inclusive bounds: returns the upper bound when number equals it', () => {
    assert.equal(clamp(5, -5, 5), 5)
  })

  it('inclusive bounds: handles lower === upper', () => {
    assert.equal(clamp(0, 2, 2), 2)
    assert.equal(clamp(2, 2, 2), 2)
    assert.equal(clamp(10, 2, 2), 2)
  })

  it('number ranges: works with all-positive bounds', () => {
    assert.equal(clamp(1, 5, 10), 5)
    assert.equal(clamp(7, 5, 10), 7)
    assert.equal(clamp(20, 5, 10), 10)
  })

  it('number ranges: works with all-negative bounds', () => {
    assert.equal(clamp(-20, -10, -5), -10)
    assert.equal(clamp(-7, -10, -5), -7)
    assert.equal(clamp(0, -10, -5), -5)
  })

  it('number ranges: works with decimals', () => {
    assert.equal(clamp(1.5, 0, 1), 1)
    assert.equal(clamp(0.25, 0, 1), 0.25)
    assert.equal(clamp(-0.1, 0, 1), 0)
  })

  it('number ranges: handles Infinity', () => {
    assert.equal(clamp(Infinity, 0, 10), 10)
    assert.equal(clamp(-Infinity, 0, 10), 0)
    assert.equal(clamp(5, -Infinity, Infinity), 5)
    assert.equal(clamp(100, 0, Infinity), 100)
  })

  it('type coercion: coerces numeric strings', () => {
    assert.equal(clamp('10', '-5', '5'), 5)
    assert.equal(clamp('-10', '-5', '5'), -5)
    assert.equal(clamp('3', '-5', '5'), 3)
  })

  it('type coercion: coerces null to 0 and booleans to numbers', () => {
    assert.equal(clamp(null, -5, 5), 0)
    assert.equal(clamp(true, 2, 5), 2)
  })

  it('NaN handling: returns NaN when number is NaN', () => {
    assert.ok(Number.isNaN(clamp(NaN, -5, 5)))
  })

  it('NaN handling: treats a NaN lower bound as 0', () => {
    assert.equal(clamp(-10, NaN, 5), 0)
    assert.equal(clamp(3, NaN, 5), 3)
  })

  it('NaN handling: treats a NaN upper bound as 0', () => {
    assert.equal(clamp(10, -5, NaN), 0)
    assert.equal(clamp(-3, -5, NaN), -3)
  })

  it('NaN handling: treats both NaN bounds as 0', () => {
    assert.equal(clamp(10, NaN, NaN), 0)
    assert.equal(clamp(-10, NaN, NaN), 0)
  })

  it('NaN handling: coerces non-numeric strings to NaN, then to 0 for bounds', () => {
    assert.equal(clamp(10, 'abc', 5), 5)
    assert.equal(clamp(-10, 'abc', 5), 0)
    assert.ok(Number.isNaN(clamp('abc', 0, 5)))
  })

  // Guards against the original bug where the comparisons were reversed
  it('regression: does not swap the bounds', () => {
    assert.equal(clamp(-10, -5, 5), -5)
    assert.equal(clamp(10, -5, 5), 5)
    assert.equal(clamp(0, -5, 5), 0)
  })

  // Documents current behavior: the lower bound wins because it is applied last
  it('swapped bounds: returns the lower bound regardless of the number', () => {
    assert.equal(clamp(0, 5, -5), 5)
    assert.equal(clamp(10, 5, -5), 5)
    assert.equal(clamp(-10, 5, -5), 5)
  })

  it('signed zero: preserves -0 and 0', () => {
    assert.equal(clamp(-0, -5, 5), -0)
    assert.equal(clamp(0, -5, 5), 0)
  })
})