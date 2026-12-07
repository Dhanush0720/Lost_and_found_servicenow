// Maps the ServiceNow runtime modules to the local mock so server code can run under Node.
const MOCK = new URL('./glide-mock.ts', import.meta.url).href
export async function resolve(specifier, context, next) {
  if (specifier === '@servicenow/glide' || specifier.startsWith('@servicenow/glide/')) return { url: MOCK, shortCircuit: true }
  return next(specifier, context)
}
