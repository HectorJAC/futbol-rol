import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync, existsSync } from 'fs'
import { tmpdir } from 'os'
import { join } from 'path'
import { afterEach, describe, expect, it } from 'vitest'
import { importLegacyData, LEGACY_DATA_DIRS } from './legacyData'

const CURRENT_DIR = 'Footprints - A Football Life'
const [PREVIOUS_DIR, OLDEST_DIR] = LEGACY_DATA_DIRS

let appData = ''
afterEach(() => rmSync(appData, { recursive: true, force: true }))

/** Carpeta antigua de prueba con una partida, los ajustes y una caché. */
function legacyDir(dir: string, save: string): string {
  const legacy = join(appData, dir)
  mkdirSync(join(legacy, 'saves'), { recursive: true })
  writeFileSync(join(legacy, 'saves', `${save}.json`), '{"version":6}')
  writeFileSync(join(legacy, 'settings.json'), `{"from":"${save}"}`)
  mkdirSync(join(legacy, 'Cache'))
  return legacy
}

/** %APPDATA% de prueba con la carpeta del nombre anterior y la nueva vacía. */
function setup(dir: string = PREVIOUS_DIR): { legacy: string; userData: string } {
  appData = mkdtempSync(join(tmpdir(), 'footprints-'))
  return { legacy: legacyDir(dir, 'diego'), userData: join(appData, CURRENT_DIR) }
}

describe('cambio de nombre a Footprints: A Football Life', () => {
  it('copia las partidas y los ajustes de "Your Football Path" (sin cachés) y la deja intacta', async () => {
    const { legacy, userData } = setup()
    expect(await importLegacyData(userData, appData)).toBe(true)
    expect(readFileSync(join(userData, 'saves', 'diego.json'), 'utf8')).toBe('{"version":6}')
    expect(readFileSync(join(userData, 'settings.json'), 'utf8')).toBe('{"from":"diego"}')
    expect(existsSync(join(userData, 'Cache'))).toBe(false)
    expect(existsSync(join(legacy, 'saves', 'diego.json'))).toBe(true)
  })

  it('sin "Your Football Path", trae los datos de "futbol-rol"', async () => {
    const { userData } = setup(OLDEST_DIR)
    expect(await importLegacyData(userData, appData)).toBe(true)
    expect(existsSync(join(userData, 'saves', 'diego.json'))).toBe(true)
  })

  it('con las dos carpetas antiguas, se queda con la más reciente', async () => {
    const { userData } = setup()
    legacyDir(OLDEST_DIR, 'vieja')
    expect(await importLegacyData(userData, appData)).toBe(true)
    expect(existsSync(join(userData, 'saves', 'diego.json'))).toBe(true)
    expect(existsSync(join(userData, 'saves', 'vieja.json'))).toBe(false)
    expect(readFileSync(join(userData, 'settings.json'), 'utf8')).toBe('{"from":"diego"}')
  })

  it('no pisa nada si el juego nuevo ya tiene partidas o ajustes', async () => {
    const { userData } = setup()
    mkdirSync(join(userData, 'saves'), { recursive: true })
    writeFileSync(join(userData, 'saves', 'nueva.json'), '{}')
    expect(await importLegacyData(userData, appData)).toBe(false)
    expect(existsSync(join(userData, 'saves', 'diego.json'))).toBe(false)
    expect(existsSync(join(userData, 'settings.json'))).toBe(false)
  })

  it('sin carpetas antiguas no hace nada', async () => {
    appData = mkdtempSync(join(tmpdir(), 'footprints-'))
    expect(await importLegacyData(join(appData, CURRENT_DIR), appData)).toBe(false)
  })

  it('si la carpeta de datos ya es la antigua, no se copia sobre sí misma', async () => {
    const { legacy } = setup(OLDEST_DIR)
    expect(await importLegacyData(legacy.toUpperCase(), appData)).toBe(false)
  })
})
