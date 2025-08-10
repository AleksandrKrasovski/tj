const validateValue = require('./validateValue.js')

describe('Value validation', () => {
  test('Correct Value', () => {
    expect(validateValue(50)).toBe(true);
  })

  test('Low Correct Value', () => {
    expect(validateValue(0)).toBe(true);
  })

  test('High Correct Value', () => {
    expect(validateValue(100)).toBe(true);
  })

  test('Low Uncorrect Value', () => {
    expect(validateValue(-50)).toBe(false);
  })

  test('High Uncorrect Value', () => {
    expect(validateValue(150)).toBe(false);
  })
})
