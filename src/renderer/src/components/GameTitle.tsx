import { t } from '../i18n'

/** Título del juego: "Footprints" grande y, debajo, "A Football Life" pequeño y dorado. */
export function GameTitle(): React.JSX.Element {
  return (
    <h1 className="game-title" aria-label={t.gameTitle.full}>
      <span className="game-title__main">{t.gameTitle.main}</span>{' '}
      <span className="game-title__sub">{t.gameTitle.sub}</span>
    </h1>
  )
}
