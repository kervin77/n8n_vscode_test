const { greet } = require('../src/index');

test('greet returns greeting message', () => {
  expect(greet('Alice')).toBe('Hi, Alice!');
});