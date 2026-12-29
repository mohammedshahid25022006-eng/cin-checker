const test = require('node:test'), assert = require('node:assert');
const {decode} = require('./cin.js');
test('valid listed company', () => {
  const r = decode('L17110MH1973PLC019786');
  assert.ok(r.valid);
  assert.deepStrictEqual([r.fields.Listed, r.fields.State, r.fields['Year of incorporation']], ['Listed','Maharashtra','1973']);
});
test('lowercase and spaces are cleaned', () => assert.ok(decode(' l17110mh1973plc 019786, ').valid));
test('valid LLPIN', () => assert.strictEqual(decode('AAA-1234').kind, 'LLP'));
test('invalid inputs', () => {
  for (const bad of ['', 'AAA1234', 'AAA-0000', 'X17110MH1973PLC019786', 'L17110ZZ1973PLC019786', 'L17110MH2999PLC019786', 'L17110MH1973ABC019786', 'L17110MH1973PLC000000', 'L17110MH1973PLC01978', 'L17110MH1973__proto__', 'x'.repeat(10000)])
    assert.strictEqual(decode(bad).valid, false, bad.slice(0,30));
});
test('reports every wrong part', () => assert.strictEqual(decode('X17110ZZ1973ABC019786').errors.length, 3));
