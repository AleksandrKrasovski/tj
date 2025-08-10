const square = require('./square');


describe('square calculation', () => {

  beforeEach(() => {});
  beforeAll(() => {});

  test('Correct value', () => {
    expect(square(3)).toBe(9);
    expect(square(3)).toBeLessThan(10);
    expect(square(3)).toBeGreaterThan(8);
    expect(square(3)).not.toBeUndefined();
  });

  test('Called Times equals 0', () => {
    const spyMathPow = jest.spyOn(Math, 'pow');
    square(1);
    expect(spyMathPow).toHaveBeenCalledTimes(0);
  });
  
  test('Called Times equals 1', () => {
    const spyMathPow = jest.spyOn(Math, 'pow');
    square(2);
    expect(spyMathPow).toHaveBeenCalledTimes(1);
  })

  afterEach(() => {
    // restore the spy created with spyOn
    jest.restoreAllMocks();
  });
  afterAll(() => {});
})
