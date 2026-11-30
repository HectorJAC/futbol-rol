import type { EventText } from '../../packs'
import { LOVE_EVENTS_EN } from './love'
import { SQUAD_EVENTS_EN } from './squad'
import { CONSEQUENCE_EVENTS_EN } from './consequences'
import { ORIGIN_EVENTS_EN } from './origins'
import { CAREER_EVENTS_EN } from './career'
import { REACTION_EVENTS_EN } from './reactions'
import { STAGE_EVENTS_EN } from './stages'
import { PITCH_EVENTS_EN } from './pitch'

/** English text for the v0.19 season events. */
export const MORE_EVENTS_EN: Record<string, EventText> = {
  ...LOVE_EVENTS_EN,
  ...SQUAD_EVENTS_EN,
  ...CONSEQUENCE_EVENTS_EN,
  ...ORIGIN_EVENTS_EN,
  ...CAREER_EVENTS_EN,
  ...REACTION_EVENTS_EN,
  ...STAGE_EVENTS_EN,
  ...PITCH_EVENTS_EN
}
