# Tests

- `browser/` contains jsdom and Testing Library fixtures for rendered user behavior.
- `unit/` contains Node-only tests for pure logic.
- `lint-canary/` - Files that break lint rules on purpose. `lint:canary` fails when a linter stops reporting them. Do not fix them.

Keep tests in the project that matches their runtime. Test route and interaction behavior through the rendered application rather than implementation details.
