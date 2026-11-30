import { describe, expect, it } from 'vitest'
import { emptyAttributes } from '../data/attributes'
import { getClub } from '../data/clubs'
import { getEvent } from '../data/events'
import { defaultMode, maxTrainingPointsFor } from '../data/gameModes'
import type { Career, ClubMatch, SeasonRecord } from '../types/career'
import { createCareer } from './career'
import { finishLiveMatch } from './match'
import type { GameEvent } from '../data/events'
import {
  advanceSeason,
  flagClub,
  isEventEligible,
  isReactiveEvent,
  losingStreak,
  onlyFinishLeft,
  resolveChoice,
  startSeason,
  winningStreak
} from './season'

function career(overrides: Partial<Career> = {}): Career {
  const base = createCareer(
    {
      character: {
        name: 'TEST DIECINUEVE',
        sex: 'M',
        foot: 'derecha',
        position: 'DC',
        nationalityId: 'ESP'
      },
      mode: defaultMode('completa'),
      originId: 'esp-plaza-del-pueblo',
      allocation: emptyAttributes(),
      clubId: 'esp-valensia-cf'
    },
    new Date('2026-11-27T12:00:00Z')
  )
  return { ...base, id: 'test-diecinueve', ...overrides }
}

const record = (over: Partial<SeasonRecord>): SeasonRecord => ({
  season: 1,
  yearLabel: '2026/27',
  clubId: 'esp-valensia-cf',
  age: 22,
  matches: 30,
  goals: 10,
  assists: 3,
  rating: 7,
  leaguePosition: 8,
  trophies: [],
  attributeChanges: {},
  ...over
})

function match(over: Partial<ClubMatch>): ClubMatch {
  return {
    slot: 0,
    competition: 'liga',
    round: 0,
    opponentId: 'esp-sevilla-fk',
    home: true,
    goalsFor: 0,
    goalsAgainst: 1,
    played: true,
    playerGoals: 0,
    playerAssists: 0,
    rating: 6,
    ...over
  } as ClubMatch
}

/** Temporada en curso con estos partidos ya jugados. */
function withMatches(c: Career, matches: ClubMatch[]): Career {
  const started = startSeason(c)
  const p = started.seasonProgress as NonNullable<Career['seasonProgress']>
  return { ...started, seasonProgress: { ...p, clubMatches: matches } }
}

describe('v0.19: consecuencias que dependen del club', () => {
  it('"El capitán cumple su palabra" solo sale si sigues en el club donde le cediste el penalti', () => {
    const event = getEvent('consecuencia-capitan')
    // La decisión se tomó la temporada pasada en el Valensia.
    const base = career({
      season: 2,
      history: [record({ season: 1, clubId: 'esp-valensia-cf' })],
      flags: { captainRespect: true },
      flagSources: {
        captainRespect: { eventId: 'penalti', optionIndex: 1, season: 1, clubId: 'esp-valensia-cf' }
      }
    })
    expect(isEventEligible(event, base)).toBe(true)
    expect(isEventEligible(event, { ...base, clubId: 'esp-real-betys' })).toBe(false)
  })

  it('en partidas antiguas (sin club apuntado) se mira el club de aquella temporada', () => {
    const event = getEvent('consecuencia-capitan')
    const old = career({
      season: 3,
      clubId: 'esp-real-betys',
      history: [
        record({ season: 1, clubId: 'esp-valensia-cf' }),
        record({ season: 2, clubId: 'esp-real-betys' })
      ],
      flags: { captainRespect: true },
      flagSources: { captainRespect: { eventId: 'penalti', optionIndex: 1, season: 1 } }
    })
    expect(flagClub(old, 'captainRespect')).toBe('esp-valensia-cf')
    expect(isEventEligible(event, old)).toBe(false)
  })

  it('el enemigo del vestuario y el pupilo de la cantera tampoco te siguen a otro club', () => {
    for (const [id, flag, value] of [
      ['consecuencia-rival', 'internalRival', 'enemigo'],
      ['consecuencia-pupilo', 'mentor', true]
    ] as const) {
      const event = getEvent(id)
      expect(event.sameClub).toBe(true)
      const here = career({
        season: 2,
        flags: { [flag]: value },
        flagSources: {
          [flag]: { eventId: 'x', optionIndex: 0, season: 1, clubId: 'esp-valensia-cf' }
        }
      })
      const moved = { ...here, clubId: 'esp-real-betys' }
      expect(isEventEligible(event, moved)).toBe(false)
    }
  })

  it('al decidir, se apunta en qué club se tomó la decisión', () => {
    const started = startSeason(career({ season: 3 }))
    const p = started.seasonProgress as NonNullable<Career['seasonProgress']>
    const c = { ...started, seasonProgress: { ...p, eventIds: ['penalti'], eventSlots: [0] } }
    const { career: after } = resolveChoice(c, 1)
    expect(after.flagSources?.captainRespect?.clubId).toBe('esp-valensia-cf')
  })
})

describe('v0.19: "La voz del vestuario" solo con una racha de 3 derrotas', () => {
  it('cuenta las derrotas seguidas hasta el último partido', () => {
    const c = withMatches(career(), [
      match({ slot: 0, goalsFor: 2, goalsAgainst: 0 }),
      match({ slot: 1 }),
      match({ slot: 2 }),
      match({ slot: 3 })
    ])
    expect(losingStreak(c)).toBe(3)
    expect(
      losingStreak(
        withMatches(career(), [
          match({ slot: 0 }),
          match({ slot: 1, goalsFor: 1, goalsAgainst: 1 })
        ])
      )
    ).toBe(0)
  })

  it('sale siendo capitán y con 3 o más derrotas seguidas; con una sola, no', () => {
    const event = getEvent('capitania-portavoz')
    const captain = { captaincy: { clubId: 'esp-valensia-cf', since: 1 } }
    const one = withMatches(career(captain), [
      match({ slot: 0, goalsFor: 3, goalsAgainst: 0 }),
      match({ slot: 1 })
    ])
    const three = withMatches(career(captain), [
      match({ slot: 0 }),
      match({ slot: 1 }),
      match({ slot: 2 })
    ])
    expect(isEventEligible(event, one)).toBe(false)
    expect(isEventEligible(event, three)).toBe(true)
    expect(
      isEventEligible(
        event,
        withMatches(career(), [match({ slot: 0 }), match({ slot: 1 }), match({ slot: 2 })])
      )
    ).toBe(false)
  })
})

describe('v0.19: "Finalizar temporada"', () => {
  it('solo cuando ya no queda nada por jugar ni decidir', () => {
    let c = startSeason(career())
    expect(onlyFinishLeft(c)).toBe(false)
    for (let i = 0; i < 400 && !onlyFinishLeft(c); i++) {
      const p = c.seasonProgress as NonNullable<Career['seasonProgress']>
      if (p.liveMatch) {
        c = finishLiveMatch({
          ...c,
          seasonProgress: { ...p, liveMatch: { ...p.liveMatch, phases: [] } }
        })
        continue
      }
      c = advanceSeason({ ...c, seasonProgress: { ...p, eventIds: [], eventSlots: [] } })
    }
    expect(onlyFinishLeft(c)).toBe(true)
  })
})

describe('v0.19: ajustes', () => {
  it('como mucho 8 puntos de atributo por temporada en la Completa', () => {
    expect(maxTrainingPointsFor(defaultMode('completa'))).toBe(8)
  })

  it('Chelsey FC, Manchester Unitet y Tottenam Hotspur son de 5 estrellas', () => {
    for (const id of ['eng-chelsey-fc', 'eng-manchester-unitet', 'eng-tottenam-hotspur']) {
      expect(getClub(id).prestige).toBe(5)
    }
  })
})

describe('v0.19: condiciones nuevas del último partido', () => {
  const reaction = (context: GameEvent['context']): GameEvent => ({
    id: 'prueba',
    title: 'Prueba',
    text: 'Prueba',
    context,
    options: [
      { label: 'A', outcome: { text: 'a', effects: {} } },
      { label: 'B', outcome: { text: 'b', effects: {} } }
    ]
  })
  const won = (over: Partial<ClubMatch> = {}): ClubMatch =>
    match({ goalsFor: 2, goalsAgainst: 0, ...over })

  it('racha de victorias', () => {
    const c = withMatches(career(), [
      match({ slot: 0 }),
      won({ slot: 1 }),
      won({ slot: 2 }),
      won({ slot: 3 })
    ])
    expect(winningStreak(c)).toBe(3)
    expect(isEventEligible(reaction({ winningStreak: 3 }), c)).toBe(true)
    expect(isEventEligible(reaction({ winningStreak: 4 }), c)).toBe(false)
  })

  it('tu papel, tu nota y tus asistencias en el último partido', () => {
    const bench = withMatches(career(), [match({ played: false, squad: 'banca' })])
    expect(isEventEligible(reaction({ lastSquad: ['banca'] }), bench)).toBe(true)
    expect(isEventEligible(reaction({ lastSquad: ['fuera'] }), bench)).toBe(false)
    // Sin jugar no hay nota: no cumple ni la mínima ni la máxima.
    expect(isEventEligible(reaction({ maxLastRating: 6 }), bench)).toBe(false)
    const great = withMatches(career(), [won({ squad: 'titular', rating: 8.4, playerAssists: 2 })])
    expect(isEventEligible(reaction({ minLastRating: 8 }), great)).toBe(true)
    expect(isEventEligible(reaction({ maxLastRating: 6 }), great)).toBe(false)
    expect(isEventEligible(reaction({ minPlayerAssists: 2 }), great)).toBe(true)
    expect(isEventEligible(reaction({ minPlayerAssists: 3 }), great)).toBe(false)
  })

  it('competición y rival grande', () => {
    const cup = withMatches(career(), [
      match({ competition: 'copa', opponentId: 'esp-real-madrik' })
    ])
    expect(isEventEligible(reaction({ lastCompetition: ['copa'] }), cup)).toBe(true)
    expect(isEventEligible(reaction({ lastCompetition: ['liga'] }), cup)).toBe(false)
    expect(isEventEligible(reaction({ lastVsBig: true }), cup)).toBe(true)
    expect(isEventEligible(reaction({ lastVsBig: false }), cup)).toBe(false)
  })

  it('todas cuentan como reacción al último partido', () => {
    for (const context of [
      { winningStreak: 2 },
      { lastSquad: ['banca' as const] },
      { minLastRating: 8 },
      { maxLastRating: 5 },
      { minPlayerAssists: 1 },
      { lastCompetition: ['copa' as const] },
      { lastVsBig: true }
    ]) {
      expect(isReactiveEvent(reaction(context))).toBe(true)
    }
  })
})
