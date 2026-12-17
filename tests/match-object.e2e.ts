import { expect, test } from 'e2e';

// Each check below compares a null property against a built-in object, so each
// toMatchObject should fail. The toEqual line shows the same pair failing there.
test('URLSearchParams', () => {
  expect({ query: null }).toMatchObject({ query: new URLSearchParams('page=2') });
});

test('Headers', () => {
  expect({ headers: null }).toMatchObject({ headers: new Headers({ accept: 'text/html' }) });
});

test('boxed Number', () => {
  expect({ total: null }).toMatchObject({ total: new Number(3) });
});

test('boxed Boolean', () => {
  expect({ enabled: null }).toMatchObject({ enabled: new Boolean(false) });
});

test('toEqual on the same pair', () => {
  expect({ query: null }).toEqual({ query: new URLSearchParams('page=2') });
});
