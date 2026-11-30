import { access, cp } from 'fs/promises'
import { join } from 'path'

/**
 * Carpetas de datos de los nombres anteriores del juego, de la más reciente a la
 * más antigua: "Your Football Path" (v0.15–v0.19) y "Futbol-Rol" (hasta la v0.14).
 */
export const LEGACY_DATA_DIRS = ['Your Football Path', 'futbol-rol'] as const

/** Lo que se trae de la carpeta antigua: las partidas y los ajustes (no las cachés). */
const LEGACY_ITEMS = ['saves', 'settings.json'] as const

const exists = (path: string): Promise<boolean> =>
  access(path).then(
    () => true,
    () => false
  )

/**
 * La primera vez que se abre el juego con su nombre actual ("Footprints: A
 * Football Life"), copia las partidas y los ajustes de la carpeta de un nombre
 * anterior a la nueva: de la más reciente que tenga algo. Solo si la nueva aún no
 * tiene ninguno; las carpetas antiguas no se tocan y quedan como copia de
 * seguridad. Devuelve si se copió algo.
 */
export async function importLegacyData(userData: string, appData: string): Promise<boolean> {
  for (const item of LEGACY_ITEMS) {
    if (await exists(join(userData, item))) return false
  }
  for (const dir of LEGACY_DATA_DIRS) {
    const legacy = join(appData, dir)
    // Windows no distingue mayúsculas: "Futbol-Rol" y "futbol-rol" son la misma carpeta.
    if (legacy.toLowerCase() === userData.toLowerCase()) continue
    let copied = false
    for (const item of LEGACY_ITEMS) {
      const from = join(legacy, item)
      if (await exists(from)) {
        await cp(from, join(userData, item), { recursive: true, force: false, errorOnExist: false })
        copied = true
      }
    }
    if (copied) return true
  }
  return false
}
