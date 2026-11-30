import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { expect, it } from 'vitest'
import { ATTRIBUTES } from '../../src/renderer/src/data/attributes'
import { EVENTS, type EventEffects, type GameEvent } from '../../src/renderer/src/data/events'
import { MATCH_MOMENTS } from '../../src/renderer/src/data/matchMoments'
import { EXCLUB_MOMENTS } from '../../src/renderer/src/data/matchMomentsExClub'
import type { MatchMoment, MatchMomentEffects } from '../../src/renderer/src/data/matchTypes'
import { TRAINING_FOCUS } from '../../src/renderer/src/data/trainingFocus'
import { es } from '../../src/renderer/src/i18n/es'
import { setLanguage } from '../../src/renderer/src/i18n/language'
import { CATEGORY_NAMES, eventCategory } from '../../src/renderer/src/logic/eventCategory'
import { momentMinute } from '../../src/renderer/src/logic/match'

/**
 * Genera "Decisiones - Footprints - A Football Life.html" en el escritorio: un documento
 * interactivo con todas las decisiones, sus opciones y lo que pasa con cada una.
 * Se lanza con `npm run decisiones` (lee los datos del juego tal cual están).
 */

type Language = 'es' | 'en'
type Effects = EventEffects | MatchMomentEffects

interface OptionShape {
  label: string
  check?: { attribute: string; difficulty: number; success: Result; failure: Result }
  outcome?: Result
  asCaptain?: { label: string; success?: string; failure?: string }
}
interface Result {
  text: string
  effects: Effects
}

const TEXT_KEYS = new Set(['id', 'title', 'text', 'youngText', 'options', 'category'])

/** Todo lo que no es texto: las condiciones para que salga. */
function conditionsOf(item: object): Record<string, unknown> {
  const out: Record<string, unknown> = {}
  for (const key of Object.keys(item)) {
    if (!TEXT_KEYS.has(key)) out[key] = (item as Record<string, unknown>)[key]
  }
  return out
}

/** Textos de una decisión en el idioma actual (los datos los traducen solos). */
function textsOf(item: { title: string; text: string; options: readonly OptionShape[] }): unknown {
  return {
    title: item.title,
    text: item.text,
    youngText: (item as { youngText?: string }).youngText,
    options: item.options.map((o) => ({
      label: o.label,
      outcome: o.outcome?.text,
      success: o.check?.success.text,
      failure: o.check?.failure.text,
      asCaptain: o.asCaptain
        ? { label: o.asCaptain.label, success: o.asCaptain.success, failure: o.asCaptain.failure }
        : undefined
    }))
  }
}

/** Mecánica de cada opción (igual en los dos idiomas). */
function mechanicsOf(options: readonly OptionShape[]): unknown {
  return options.map((o) =>
    o.check
      ? {
          check: { attribute: o.check.attribute, difficulty: o.check.difficulty },
          success: o.check.success.effects,
          failure: o.check.failure.effects
        }
      : { outcome: o.outcome?.effects ?? {} }
  )
}

function inBoth<T>(read: () => T): Record<Language, T> {
  setLanguage('es')
  const esValue = read()
  setLanguage('en')
  const enValue = read()
  setLanguage('es')
  return { es: esValue, en: enValue }
}

function exportEvent(e: GameEvent): unknown {
  return {
    id: e.id,
    category: eventCategory(e),
    cond: conditionsOf(e),
    texts: inBoth(() => textsOf(e)),
    options: mechanicsOf(e.options)
  }
}

function exportMoment(m: MatchMoment): unknown {
  return {
    id: m.id,
    kind: m.exClub ? 'exClub' : m.setPiece ? 'setPiece' : 'normal',
    phase: m.phase,
    minute: momentMinute(m),
    cond: conditionsOf(m),
    texts: inBoth(() => textsOf(m)),
    options: mechanicsOf(m.options)
  }
}

/** Las sesiones de "Horas extra": en el juego salen las 3 que más necesita tu equipo. */
function exportTraining(): unknown {
  return ATTRIBUTES.map((a) => ({
    attribute: a.id,
    texts: inBoth(() => {
      const name = ATTRIBUTES.find((x) => x.id === a.id)?.name ?? a.id
      return { label: `${name}: ${TRAINING_FOCUS[a.id].label}`, outcome: TRAINING_FOCUS[a.id].text }
    }),
    effects: { attributes: { [a.id]: 1 }, ...TRAINING_FOCUS[a.id].extra }
  }))
}

function desktop(): string {
  const home = homedir()
  const candidates = [
    join(home, 'Desktop'),
    join(home, 'OneDrive', 'Desktop'),
    join(home, 'OneDrive', 'Escritorio'),
    join(home, 'Escritorio')
  ]
  return candidates.find((dir) => existsSync(dir)) ?? process.cwd()
}

it('genera el documento interactivo de decisiones', () => {
  setLanguage('es')
  const data = {
    version: es.version,
    generated: new Date().toISOString(),
    attributes: Object.fromEntries(ATTRIBUTES.map((a) => [a.id, a.name])),
    categories: CATEGORY_NAMES,
    events: EVENTS.map(exportEvent),
    moments: [...MATCH_MOMENTS, ...EXCLUB_MOMENTS].map(exportMoment),
    training: exportTraining()
  }
  // Dentro de un <script>: "</" se escapa para que ningún texto cierre la etiqueta.
  const json = JSON.stringify(data).replaceAll('</', '<\\/')
  const template = readFileSync(join(__dirname, 'plantilla.html'), 'utf-8')
  expect(template).toContain('"__DATOS__"')
  const out = join(desktop(), 'Decisiones - Footprints - A Football Life.html')
  writeFileSync(
    out,
    template.replace('"__DATOS__"', () => json),
    'utf-8'
  )
  console.log(`Documento generado: ${out}`)
  console.log(`${data.events.length} decisiones de temporada y ${data.moments.length} jugadas`)
})
