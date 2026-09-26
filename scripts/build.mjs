// Rolldown's default worker count can exhaust memory on constrained Windows hosts.
// Keep the value overridable for CI or larger machines.
process.env.RAYON_NUM_THREADS ??= '1'

const { build } = await import('vite')
await build()
