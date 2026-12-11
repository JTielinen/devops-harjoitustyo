import test from 'node:test';
import assert from 'node:assert';
import { laskeYhteen } from './index';

test('laskeYhteen laskee numerot oikein', () => {
  assert.strictEqual(laskeYhteen(2, 3), 5);
});
