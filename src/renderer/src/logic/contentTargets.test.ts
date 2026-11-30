import { describe, expect, it } from 'vitest'
import { EVENTS, type EventCategory } from '../data/events'
import { MATCH_MOMENTS } from '../data/matchMoments'
import { EXCLUB_MOMENTS } from '../data/matchMomentsExClub'
import { eventCategory } from './eventCategory'

/** Objetivo de decisiones para la versión de Steam (v0.19): cuántas hay de cada tipo. */
const TARGETS: Record<EventCategory, number> = {
  amorosa: 30,
  vestuario: 20,
  consecuencia: 20,
  origen: 30,
  entreno: 10,
  reaccion: 20,
  dinero: 10,
  juvenil: 10,
  veterano: 10,
  capitania: 5,
  campo: 20,
  prensa: 10,
  fichaje: 10,
  lesion: 5,
  seleccion: 2,
  personal: 5
}

describe('objetivos de contenido de la v0.19', () => {
  for (const [category, target] of Object.entries(TARGETS)) {
    it(`${category}: ${target} decisiones`, () => {
      expect(EVENTS.filter((e) => eventCategory(e) === category).length).toBe(target)
    })
  }

  it('217 decisiones de temporada en total', () => {
    expect(EVENTS.length).toBe(217)
  })

  it('jugadas: 50 normales, 10 de balón parado y 6 contra tu exequipo', () => {
    expect(MATCH_MOMENTS.filter((m) => !m.setPiece).length).toBe(50)
    expect(MATCH_MOMENTS.filter((m) => m.setPiece).length).toBe(10)
    expect(EXCLUB_MOMENTS.length).toBe(6)
  })
})
