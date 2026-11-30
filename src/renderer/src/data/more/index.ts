import type { GameEvent } from '../events'
import { LOVE_EVENTS } from './love'
import { SQUAD_EVENTS } from './squad'
import { CONSEQUENCE_EVENTS } from './consequences'
import { ORIGIN_EVENTS } from './origins'
import { CAREER_EVENTS } from './career'
import { REACTION_EVENTS } from './reactions'
import { STAGE_EVENTS } from './stages'
import { PITCH_EVENTS } from './pitch'

/** Decisiones de temporada nuevas de la v0.19 (para la versión de Steam). */
export const MORE_EVENTS: readonly GameEvent[] = [
  ...LOVE_EVENTS,
  ...SQUAD_EVENTS,
  ...CONSEQUENCE_EVENTS,
  ...ORIGIN_EVENTS,
  ...CAREER_EVENTS,
  ...REACTION_EVENTS,
  ...STAGE_EVENTS,
  ...PITCH_EVENTS
]
