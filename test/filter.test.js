import { expect } from 'chai'
import filter from '../src/filter.js'

describe('filter()', () => {
    describe('Basic filtering', function () {

    it('should return all elements when all elements pass the predicate', function () {
      const result = filter([1, 2, 3], n => n > 0)

      expect(result).to.deep.equal([1, 2, 3])
    })

    it('should return only elements that pass the predicate', function () {
      const result = filter([1, 2, 3, 4], n => n % 2 === 0)

      expect(result).to.deep.equal([2, 4])
    })

    it('should return an empty array when no elements pass the predicate', function () {
      const result = filter([1, 3, 5], n => n % 2 === 0)

      expect(result).to.deep.equal([[]])
    })
  })  

  //it('handles arguments correctly in predicate', () => {
    //predicate got correct seed, index and table from each call (create table, create predicate, filter)
    //^use deep.equal from Chai
  //});

  //it('returns an empty array for empty, nullish and undefined values', () => {
        //[]
        //null
        //undefined
  //});

  //it('does not change the original array', () => {
    //match arrays? og before and after
});
