import { defineConfig } from 'vitest/config'

// Solo para `npm run decisiones`: genera el documento interactivo con todas las decisiones.
// No entra en `npm test` (que solo mira src/**/*.test.ts).
export default defineConfig({
  test: {
    include: ['tools/decisiones/exportar.test.ts'],
    environment: 'node'
  }
})
