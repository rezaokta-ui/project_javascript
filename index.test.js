// index.test.js

import test from 'node:test';
import assert from 'node:assert';
import sum from './index.js'; // Mengimpor fungsi sum secara default

// Kelompokkan pengujian untuk clarity
test('Testing the sum function coverage', async (t) => {

  // --- 1. Uji Kasus Sukses (Output Normal) ---
  await t.test('should return the correct sum for two positive numbers', () => {
    const result = sum(5, 3);
    const expected = 8;
    assert.strictEqual(result, expected, 'Failed: 5 + 3 should equal 8');
  });

  await t.test('should return the correct sum for floating point numbers', () => {
    const result = sum(1.5, 2.5);
    const expected = 4.0;
    assert.strictEqual(result, expected, 'Failed: 1.5 + 2.5 should equal 4.0');
  });
  
  // --- 2. Uji Kasus Gagal (Type Checking) ---
  // Ini menguji baris kode: if (typeof a !== 'number' || typeof b !== 'number') { return 0; }
  
  await t.test('should return 0 if the first argument is not a number (string)', () => {
    const result = sum('5', 3);
    const expected = 0;
    assert.strictEqual(result, expected, 'Failed: sum("5", 3) should return 0');
  });

  await t.test('should return 0 if the second argument is not a number (boolean)', () => {
    const result = sum(5, true);
    const expected = 0;
    assert.strictEqual(result, expected, 'Failed: sum(5, true) should return 0');
  });
  
  // --- 3. Uji Kasus Gagal (Negative Numbers Check) ---
  // Ini menguji baris kode: if (a < 0 || b < 0) { return 0; }

  await t.test('should return 0 if the first argument is a negative number', () => {
    const result = sum(-5, 10);
    const expected = 0;
    assert.strictEqual(result, expected, 'Failed: sum(-5, 10) should return 0');
  });
  
  await t.test('should return 0 if the second argument is a negative number', () => {
    const result = sum(10, -5);
    const expected = 0;
    assert.strictEqual(result, expected, 'Failed: sum(10, -5) should return 0');
  });
  
  await t.test('should return 0 if both arguments are negative numbers', () => {
    const result = sum(-5, -5);
    const expected = 0;
    assert.strictEqual(result, expected, 'Failed: sum(-5, -5) should return 0');
  });

});