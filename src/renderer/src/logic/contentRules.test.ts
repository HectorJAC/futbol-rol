import { describe, expect, it } from 'vitest'
import { ATTRIBUTES } from '../data/attributes'
import { EVENTS, type EventEffects, type GameEvent } from '../data/events'
import { MATCH_MOMENTS } from '../data/matchMoments'
import { EXCLUB_MOMENTS } from '../data/matchMomentsExClub'
import type { MatchMomentEffects } from '../data/matchTypes'
import { eventCategory } from './eventCategory'
import { momentMinute } from './match'
import { isReactiveEvent } from './season'

/**
 * Reglas que tiene que cumplir todo el contenido (eventos y jugadas), también
 * el que se añada más adelante. Sirve de red para escribir decisiones nuevas.
 */

const ATTRIBUTE_IDS = new Set<string>(ATTRIBUTES.map((a) => a.id))
const EVENT_TOKENS = new Set([
  '{capitan}',
  '{rivalPuesto}',
  '{veterano}',
  '{amigo}',
  '{joven}',
  '{excompanero}',
  '{exclub}',
  '{pareja}',
  '{expareja}',
  '{hijos}',
  '{marcador}',
  '{rival}',
  '{goles}'
])
const MOMENT_TOKENS = new Set(['{rival}', '{club}'])
const ZONES = new Set(['tobillo', 'muscular', 'rodilla', 'espalda'])
const MOMENTS = [...MATCH_MOMENTS, ...EXCLUB_MOMENTS]

const tokens = (text: string): string[] => text.match(/\{[a-zA-Z]+(:\d+)?\}/g) ?? []

function inRange(value: number | undefined, min: number, max: number, where: string): void {
  if (value === undefined) return
  expect(value, where).toBeGreaterThanOrEqual(min)
  expect(value, where).toBeLessThanOrEqual(max)
}

/** Efectos dentro de lo razonable (los atributos van en la escala de 20). */
function checkEffects(effects: EventEffects | MatchMomentEffects, where: string): void {
  for (const [id, delta] of Object.entries(effects.attributes ?? {})) {
    expect(ATTRIBUTE_IDS.has(id), `${where}: atributo ${id}`).toBe(true)
    inRange(delta, -3, 3, `${where}: ${id}`)
  }
  for (const key of ['trust', 'morale', 'reputation', 'fans'] as const) {
    inRange(effects[key], -25, 25, `${where}: ${key}`)
  }
  // -100 = una ruptura (p. ej. si descubre una infidelidad).
  inRange(effects.partner, -100, 60, `${where}: partner`)
  inRange(effects.money, -400000, 400000, `${where}: money`)
  inRange(effects.exTeammate, -30, 30, `${where}: exTeammate`)
  for (const [role, delta] of Object.entries(effects.teammates ?? {})) {
    inRange(delta, -30, 30, `${where}: teammates.${role}`)
  }
  if ('goals' in effects) inRange(effects.goals, 0, 3, `${where}: goals`)
  for (const key of ['playerGoals', 'playerAssists', 'teamGoals', 'opponentGoals'] as const) {
    if (key in effects) inRange((effects as MatchMomentEffects)[key], 0, 2, `${where}: ${key}`)
  }
  if (effects.injury) {
    inRange(effects.injury.matches, 1, 12, `${where}: injury.matches`)
    expect(ZONES.has(effects.injury.zone), `${where}: injury.zone`).toBe(true)
  }
}

const outcomesOf = (e: GameEvent): EventEffects[] =>
  e.options.flatMap((o) =>
    [o.outcome, o.check?.success, o.check?.failure].flatMap((x) => (x ? [x.effects] : []))
  )

/** Flags que deja alguna opción de algún evento (para enlazar las consecuencias). */
const SET_FLAGS = new Set(
  EVENTS.flatMap((e) => outcomesOf(e).flatMap((fx) => Object.keys(fx.flags ?? {})))
)

describe('reglas del contenido: decisiones de temporada', () => {
  it('ids únicos (también frente a las jugadas)', () => {
    const ids = [...EVENTS.map((e) => e.id), ...MOMENTS.map((m) => m.id)]
    const repeated = ids.filter((id, i) => ids.indexOf(id) !== i)
    expect(repeated).toEqual([])
  })

  it('cada evento tiene tipo, de 2 a 4 opciones, tiradas válidas y efectos razonables', () => {
    for (const e of EVENTS) {
      expect(eventCategory(e), `${e.id}: sin tipo`).toBeDefined()
      expect(e.options.length, e.id).toBeGreaterThanOrEqual(2)
      expect(e.options.length, e.id).toBeLessThanOrEqual(4)
      e.options.forEach((o, i) => {
        const where = `${e.id} opción ${i}`
        expect(!!o.outcome !== !!o.check, `${where}: outcome o check (uno de los dos)`).toBe(true)
        if (o.check) {
          expect(ATTRIBUTE_IDS.has(o.check.attribute), `${where}: atributo de la tirada`).toBe(true)
          // 5 como mínimo: "Uno más en casa" sale bien el 75 % con 10 (revisión de la v0.19).
          inRange(o.check.difficulty, 5, 16, `${where}: dificultad`)
        }
      })
      outcomesOf(e).forEach((fx, i) => checkEffects(fx, `${e.id} resultado ${i}`))
    }
  })

  it('solo usa marcadores que el juego sabe rellenar', () => {
    for (const e of EVENTS) {
      const texts = [
        e.title,
        e.text,
        ...e.options.flatMap((o) => [
          o.label,
          o.outcome?.text ?? '',
          o.check?.success.text ?? '',
          o.check?.failure.text ?? ''
        ])
      ]
      for (const token of texts.flatMap(tokens)) {
        expect(EVENT_TOKENS.has(token) || /^\{dinero:\d+\}$/.test(token), `${e.id}: ${token}`).toBe(
          true
        )
      }
    }
  })

  it('cada tipo cumple lo suyo (en los eventos con tipo indicado)', () => {
    for (const e of EVENTS.filter((x) => x.category)) {
      const where = `${e.id} (${e.category})`
      switch (e.category) {
        case 'amorosa':
          expect(e.story?.id, where).toBe('pareja')
          break
        case 'consecuencia':
          expect(e.requiresFlags, where).toBeDefined()
          for (const flag of Object.keys(e.requiresFlags ?? {})) {
            expect(SET_FLAGS.has(flag), `${where}: ninguna decisión deja el flag ${flag}`).toBe(
              true
            )
          }
          break
        case 'origen':
          expect(e.archetypes?.length, where).toBeGreaterThan(0)
          break
        case 'juvenil':
          expect(e.maxAge ?? 99, where).toBeLessThanOrEqual(21)
          break
        case 'veterano':
          expect(e.minAge ?? 0, where).toBeGreaterThanOrEqual(30)
          break
        case 'capitania':
          expect(e.captain === true || e.captaincyOffer === true, where).toBe(true)
          break
        case 'reaccion':
          expect(isReactiveEvent(e), where).toBe(true)
          break
        case 'lesion':
          expect(
            outcomesOf(e).some((fx) => fx.injury),
            where
          ).toBe(true)
          break
        case 'vestuario':
          expect(
            !!e.teammate ||
              !!e.exTeammate ||
              outcomesOf(e).some((fx) => fx.teammates || fx.exTeammate),
            where
          ).toBe(true)
          break
      }
    }
  })
})

describe('reglas del contenido: jugadas de partido importante', () => {
  const PHASE_RANGE = { inicio: [2, 30], medio: [31, 75], final: [70, 94] } as const

  it('cada jugada dice su minuto ("Minuto N.") dentro de su fase', () => {
    for (const m of MATCH_MOMENTS) {
      const minute = momentMinute(m)
      expect(minute, `${m.id}: sin "Minuto N." en el texto`).not.toBeNull()
      const [min, max] = PHASE_RANGE[m.phase]
      expect(minute, `${m.id}: minuto fuera de su fase (${m.phase})`).toBeGreaterThanOrEqual(min)
      expect(minute, `${m.id}: minuto fuera de su fase (${m.phase})`).toBeLessThanOrEqual(max)
    }
  })

  it('de 2 a 4 opciones, tiradas válidas, efectos razonables y marcadores conocidos', () => {
    for (const m of MOMENTS) {
      expect(m.options.length, m.id).toBeGreaterThanOrEqual(2)
      expect(m.options.length, m.id).toBeLessThanOrEqual(4)
      m.options.forEach((o, i) => {
        const where = `${m.id} opción ${i}`
        expect(!!o.outcome !== !!o.check, `${where}: outcome o check`).toBe(true)
        if (o.check) {
          expect(ATTRIBUTE_IDS.has(o.check.attribute), where).toBe(true)
          inRange(o.check.difficulty, 6, 16, `${where}: dificultad`)
          checkEffects(o.check.success.effects, `${where} éxito`)
          checkEffects(o.check.failure.effects, `${where} fallo`)
        }
        if (o.outcome) checkEffects(o.outcome.effects, where)
        // Las jugadas no tocan la moral ni la fama (revisión de la v0.19).
        for (const effects of [
          o.outcome?.effects,
          o.check?.success.effects,
          o.check?.failure.effects
        ]) {
          expect(effects?.morale, `${where}: sin moral`).toBeUndefined()
          expect(effects?.reputation, `${where}: sin fama`).toBeUndefined()
        }
      })
      const texts = [
        m.title,
        m.text,
        m.youngText ?? '',
        ...m.options.flatMap((o) => [
          o.label,
          o.outcome?.text ?? '',
          o.check?.success.text ?? '',
          o.check?.failure.text ?? ''
        ])
      ]
      for (const token of texts.flatMap(tokens)) {
        expect(MOMENT_TOKENS.has(token), `${m.id}: ${token}`).toBe(true)
      }
    }
  })
})
