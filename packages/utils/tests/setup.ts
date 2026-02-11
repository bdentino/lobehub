// only inject in the dom environment
if (
  // not node runtime
  typeof window !== 'undefined' &&
  // not edge runtime
  typeof (globalThis as any).EdgeRuntime !== 'string'
) {
  // test with canvas (optional; types may be missing in Docker/type-check)
  // @ts-ignore vitest-canvas-mock is a test-only optional dependency
  import('vitest-canvas-mock');
}
