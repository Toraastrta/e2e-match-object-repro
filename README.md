# e2e: `toMatchObject` accepts any value for a keyless built-in

`toMatchObject` documents that it "requires every property of `expected` to match recursively". A `URLSearchParams`, `Headers`, or boxed `Number` or `Boolean` in `expected` has no enumerable keys, so the subset check finds nothing to compare and accepts any value, even `null`. `toEqual` rejects the same pair.

## Run

```sh
npm install
npx e2e run
```

## Expected

All five tests fail: each compares `null` against a built-in object.

## Actual (e2e 0.26.1)

The four `toMatchObject` tests pass. Only `toEqual` fails:

```
 FAIL  |web| tests/match-object.e2e.ts > toEqual on the same pair
ASSERTION_FAILED: expected {"query":null} to equal {"query":{}}

      Tests  1 failed | 4 passed (5)
```
