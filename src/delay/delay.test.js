const delay = require('./delay');

describe('Delay*Process', () => {
  test('Delay 2 sec', async() => {
    expect(await delay(() => 5 + 5, 2000)).toBe(10)
  })
})