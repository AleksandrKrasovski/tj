const mapArrToString = require('./mapArrToString');

describe('mapArrToString testing', () => {
  test('array of numbers', () => {
    expect(mapArrToString([1, 2, 3])).toEqual(['1', '2', '3']);
  })

  test('array of mix types', () => {
    expect(mapArrToString([1, 2, 3, undefined, null, 'lso'])).toEqual(['1', '2', '3']);
  })

  test('empty array', () => {
    expect(mapArrToString([])).toEqual([]);
  })

  test('not', () => {
    expect(mapArrToString([1,2,3])).not.toEqual([1,2,3,4]);
  })
})
