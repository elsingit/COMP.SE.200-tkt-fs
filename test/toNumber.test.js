import { expect } from 'chai'
import toNumber from '../src/toNumber.js'

describe('toNumber', () => {
  it('should convert valid values to number', () => {
    expect(toNumber(67)).to.equal(67)
    expect(toNumber('-6.7')).to.equal(-6.7)
    expect(toNumber('      67      ')).to.equal(67)
  })

  it('should handle empty and invalid values', () => {
    expect(toNumber(null)).to.equal(0)
    expect(toNumber('')).to.equal(0)
    expect(toNumber(undefined)).to.be.NaN
    expect(toNumber('peruna 1')).to.be.NaN
  })

  it('should convert booleans and preserve zero values from wrapper objects', () => {
    expect(toNumber(true)).to.equal(1)
    expect(toNumber(false)).to.equal(0)
    expect(toNumber(new Number(0))).to.equal(0)
    expect(toNumber(new Number(12.5))).to.equal(12.5)
  })

  it('should convert objects using valueOf, then string conversion', () => {
    expect(toNumber({ valueOf: () => 3.5 })).to.equal(3.5)
    expect(toNumber({ valueOf: () => ({ toString: () => '7' }) })).to.equal(7)
    expect(toNumber([5])).to.equal(5)
    expect(toNumber([])).to.equal(0)
    expect(toNumber({})).to.be.NaN
    expect(toNumber(Object.assign(Object.create(null), { toString: () => '9' }))).to.equal(9)
  })

  it('should parse binary and octal strings, ignoring case and whitespace', () => {
    expect(toNumber('0b101')).to.equal(5)
    expect(toNumber('0B11')).to.equal(3)
    expect(toNumber(' 0o17 ')).to.equal(15)
    expect(toNumber('0O7')).to.equal(7)
    expect(toNumber('0b12')).to.be.NaN
    expect(toNumber('0o8')).to.be.NaN
  })

  it('should handle price and quantity input formats', () => {
    expect(toNumber('2.50')).to.equal(2.5)
    expect(toNumber('1e3')).to.equal(1000)
    expect(toNumber('Infinity')).to.equal(Infinity)
  })


  //branch coverage 64, should be 80+
})