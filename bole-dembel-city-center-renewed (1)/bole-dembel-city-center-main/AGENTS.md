## Linting

The `lint` script runs Oxlint with the rules in `oxlint.config.ts`.
Run it after changing code and fix each finding in the code: do not disable a
rule, add an ignore or add a cast. Fix type errors first.

Common findings:

- Unhandled promise: `await` it, return it or give it a `.catch()`. Use `void`
  only when a failure needs no handling.
- `as` cast: check the value instead.
- `sort()` or `reverse()`: use `toSorted()` or `toReversed()`.
- Impure render: read the clock, random values and refs in an effect or a
  handler.
- Component defined inside a component: move it to module level.
- File over 600 lines: move a component, hook or helper into its own file.

## Storefront architecture
- Use TanStack Start with the existing Vite integration; the supported hosting runtime takes precedence over a standalone Vite SPA.
- Keep deterministic demonstration catalog and recommendation logic in src/lib/catalog.ts, with storefront UI in src/components/shop; clearly label invented pricing and reviews.

- Store real customer reviews in Supabase, separate from deterministic examples; validate public submissions in server functions and database constraints, with no visitor update/delete access.
