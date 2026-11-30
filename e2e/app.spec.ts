import {
  _electron as electron,
  expect,
  test,
  type ElectronApplication,
  type Locator,
  type Page
} from '@playwright/test'
import { mkdirSync, readFileSync, rmSync } from 'fs'
import { join } from 'path'

const ROOT = join(__dirname, '..')
const SCREENSHOTS = join(__dirname, 'screenshots')
// Carpeta de datos aparte: los tests nunca tocan las partidas reales del jugador.
const USER_DATA = join(__dirname, '.results', 'user-data')

/** Por ahora solo las europeas; Argentina, Brasil, Japón y EE. UU. salen bloqueadas. */
const NATIONS = ['España', 'Francia', 'Inglaterra', 'Alemania', 'Italia']

let app: ElectronApplication
let page: Page

async function launch(): Promise<void> {
  app = await electron.launch({
    args: ['.'],
    cwd: ROOT,
    env: { ...process.env, FOOTPRINTS_USER_DATA: USER_DATA }
  })
  page = await app.firstWindow()
  await page.waitForLoadState('domcontentloaded')
}

async function resize(width: number, height: number): Promise<void> {
  await app.evaluate(
    ({ BrowserWindow }, size) => {
      BrowserWindow.getAllWindows()[0].setContentSize(size.width, size.height)
    },
    { width, height }
  )
  await page.waitForTimeout(400)
}

async function shot(name: string, sizes: Array<[number, number]> = [[1280, 720]]): Promise<void> {
  for (const [w, h] of sizes) {
    await resize(w, h)
    await page.waitForTimeout(350) // deja terminar las animaciones de entrada
    await page.screenshot({ path: join(SCREENSHOTS, `${name}-${w}x${h}.png`) })
  }
  await resize(1280, 720)
}

const BOTH: Array<[number, number]> = [
  [1280, 720],
  [1920, 1080]
]

const menuButton = (name: string | RegExp): Locator =>
  page.getByRole('navigation', { name: 'Menú principal' }).getByRole('button', { name })

/**
 * Juega lo que quede de temporada eligiendo siempre la primera opción, tanto
 * en los eventos como en las jugadas de los partidos importantes.
 */
let sawResults = false
let sawLineup = false
let sawNextMatch = false
let sawRole = false
let sawMate = false
let sawLocked = false
/** Primera opción que se puede elegir (las que no puedes pagar salen bloqueadas). */
const firstOption = (): Locator =>
  page.locator('[data-testid="event-option"]:not([disabled])').first()
/** Club elegido en el primer contrato y los dos rechazados (salen al azar en cada partida). */
let myClub = ''
let rejectedClubs: string[] = []

async function playUntilSummary(onMatch?: () => Promise<void>): Promise<void> {
  const summary = page.getByRole('heading', { name: 'Resumen de la temporada' })
  for (let guard = 0; guard < 200; guard++) {
    if (await summary.isVisible()) return
    if (await page.getByTestId('event-option').first().isVisible()) {
      if (!sawResults && (await page.getByTestId('recent-match').first().isVisible())) {
        sawResults = true
        // Al lado de los resultados, tus números de la temporada.
        await expect(page.getByTestId('season-stats')).toBeVisible()
        await shot('09b-evento-resultados', BOTH)
      }
      // Cada partido jugado dice si fuiste titular o suplente.
      if (
        !sawRole &&
        (await page
          .getByTestId('recent-match-me')
          .filter({ hasText: /Titular|Suplente/ })
          .count()) > 0
      ) {
        sawRole = true
      }
      // Compañeros nombrados: al pasar el cursor se ve la relación.
      const mate = page.getByTestId('mate-ref').first()
      if (!sawMate && (await mate.isVisible())) {
        sawMate = true
        await expect(mate).toHaveAttribute('data-tooltip', /Relación \d+ \(/)
        await mate.hover()
        await page.waitForTimeout(200)
        await page.screenshot({ path: join(SCREENSHOTS, '09d-relacion-companero-1280x720.png') })
      }
      // Lo que no puedes pagar sale bloqueado (p. ej. en "Tu primera nómina de verdad").
      if (!sawLocked && (await page.getByTestId('option-locked').count()) > 0) {
        sawLocked = true
        await expect(
          page
            .getByTestId('event-option')
            .filter({ has: page.getByTestId('option-locked') })
            .first()
        ).toBeDisabled()
        await page.waitForTimeout(500) // deja terminar la animación de entrada
        await page.screenshot({ path: join(SCREENSHOTS, '09e-opcion-bloqueada-1280x720.png') })
      }
      await firstOption().click()
      await expect(page.getByTestId('event-result')).toBeVisible()
      // Antes de un partido importante se ve contra quién.
      if (await page.getByRole('button', { name: 'Jugar partido' }).isVisible()) {
        await expect(page.getByTestId('next-match')).toBeVisible()
        if (!sawNextMatch) {
          sawNextMatch = true
          await shot('09c-proximo-partido')
        }
      }
      await page
        .getByRole('button', { name: /Continuar|Jugar el resto|Jugar partido|Finalizar temporada/ })
        .click()
    } else if (await page.getByTestId('start-match').isVisible()) {
      // Convocatoria: titular, suplente o no convocado.
      await expect(page.getByTestId('match-lineup')).toBeVisible()
      if (!sawLineup) {
        sawLineup = true
        await shot('10a-convocatoria')
      }
      await page.getByTestId('start-match').click()
    } else if (await page.getByTestId('moment-option').first().isVisible()) {
      if (onMatch) {
        await onMatch()
        onMatch = undefined
      }
      await page.getByTestId('moment-option').first().click()
      await expect(page.getByTestId('moment-result')).toBeVisible()
      await page.getByRole('button', { name: /Siguiente jugada|Pitido final/ }).click()
    } else if (await page.getByTestId('match-final').isVisible()) {
      await page
        .getByRole('button', { name: /Seguir la temporada|Jugar partido|Finalizar temporada/ })
        .click()
    } else {
      await page.waitForTimeout(100)
    }
  }
  await expect(summary).toBeVisible()
}

test.beforeAll(async () => {
  rmSync(USER_DATA, { recursive: true, force: true })
  rmSync(SCREENSHOTS, { recursive: true, force: true })
  mkdirSync(SCREENSHOTS, { recursive: true })
  await launch()
})

test.afterAll(async () => {
  // Si el test de "Salir" ya cerró la app, esto no hace nada.
  await app?.close().catch(() => {})
})

test('menú principal: título, botones y puntero propio', async () => {
  await expect(page).toHaveTitle('Footprints: A Football Life')
  const title = page.getByRole('heading', { level: 1 })
  await expect(title).toHaveAccessibleName('Footprints: A Football Life')
  await expect(title).toHaveText('Footprints A Football Life')

  await expect(menuButton('Nueva Partida')).toBeEnabled()
  // Sin partidas guardadas, "Cargar Partida" está deshabilitado.
  await expect(menuButton(/Cargar Partida/)).toBeDisabled()
  await expect(menuButton(/Cargar Partida/)).toContainText('Sin partidas')
  await expect(menuButton('Ajustes')).toBeEnabled()
  await expect(menuButton(/Records/)).toBeDisabled()
  await expect(menuButton('Extras')).toBeEnabled()
  await expect(menuButton('Créditos')).toBeEnabled()
  await expect(menuButton('Salir del juego')).toBeEnabled()
  // "Early-Access v0.x", en todas las pantallas.
  await expect(page.getByTestId('build-badge')).toHaveText(/^Early-Access v0\.\d+$/)

  // Puntero "Flecha césped" en todo el juego (y su variante al pasar por un botón).
  const cursor = (selector: string): Promise<string> =>
    page
      .locator(selector)
      .first()
      .evaluate((el) => getComputedStyle(el).cursor)
  expect(await cursor('body')).toContain('url(')
  expect(await cursor('.menu-button')).toContain('url(')
  expect(await cursor('.menu-button')).not.toBe(await cursor('body'))

  await shot('01-menu', BOTH)

  // Créditos: el creador y su contacto.
  await menuButton('Créditos').click()
  await expect(page.getByTestId('credits')).toContainText('Hector JAC')
  await expect(page.getByTestId('credits')).toContainText('Contacto: hjac10@hotmail.com')
  await expect(page.getByTestId('build-badge')).toBeVisible()
  await shot('01e-creditos')
  await page.getByRole('button', { name: 'Volver al menú' }).click()
  await expect(menuButton('Nueva Partida')).toBeVisible()
})

test('Extras: catálogo de orígenes por país y especiales', async () => {
  await menuButton('Extras').click()
  await expect(page.getByRole('heading', { name: 'Extras' })).toBeVisible()
  await page.getByRole('button', { name: 'Orígenes' }).click()
  await expect(page.getByRole('heading', { name: 'Orígenes', exact: true })).toBeVisible()
  await expect(page.getByTestId('catalog-origin')).toHaveCount(4)
  await shot('01c-extras-origenes', BOTH)

  // Los orígenes de las nacionalidades bloqueadas no se pueden consultar.
  await expect(page.getByTestId('catalog-tab-JPN')).toBeDisabled()
  await expect(page.getByTestId('catalog-tab-ARG')).toBeDisabled()
  await page.getByTestId('catalog-tab-ITA').click()
  await expect(page.getByTestId('catalog-origin')).toHaveCount(4)
  await page.getByTestId('catalog-tab-extra').click()
  await expect(page.getByTestId('catalog-origin')).toHaveCount(10)
  await page.getByTestId('catalog-origin').nth(3).click()
  await expect(page.getByTestId('origin-detail-title')).toBeVisible()
  await shot('01d-extras-especiales')

  await page.getByRole('button', { name: 'Volver a Extras' }).click()
  await page.getByRole('button', { name: 'Volver al menú' }).click()
  await expect(menuButton('Nueva Partida')).toBeVisible()
})

test('Ajustes: tamaño de ventana, animaciones e idioma', async () => {
  await menuButton('Ajustes').click()
  await expect(page.getByRole('heading', { name: 'Ajustes' })).toBeVisible()
  await expect(page.getByTestId('setting-fullscreen')).toHaveAttribute('aria-checked', 'false')
  await expect(page.getByTestId('language-en')).toBeEnabled()
  await expect(page.getByTestId('language-es')).toHaveAttribute('aria-checked', 'true')
  await shot('01b-ajustes')

  const contentSize = (): Promise<number[]> =>
    app.evaluate(({ BrowserWindow }) => BrowserWindow.getAllWindows()[0].getContentSize())

  await page.getByRole('radio', { name: '1600 × 900' }).click()
  await expect.poll(contentSize).toEqual([1600, 900])
  await page.getByRole('radio', { name: '1280 × 720' }).click()
  await expect.poll(contentSize).toEqual([1280, 720])

  await page.getByTestId('setting-animations').click()
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'off')
  await page.getByTestId('setting-animations').click()
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'on')

  // Se guardan en disco.
  const saved = JSON.parse(readFileSync(join(USER_DATA, 'settings.json'), 'utf8'))
  expect(saved).toMatchObject({ windowSize: '1280x720', animations: true, fullscreen: false })

  await page.getByRole('button', { name: 'Volver al menú' }).click()
})

test('paso 1: valores por defecto y validación', async () => {
  await menuButton('Nueva Partida').click()
  await expect(page.getByRole('heading', { name: 'Crea tu jugador' })).toBeVisible()

  await expect(page.getByTestId('nationality-name')).toHaveText('España')
  // Las nacionalidades no europeas, bloqueadas por ahora.
  await expect(page.getByTestId('locked-nationalities').locator('img')).toHaveCount(4)
  await expect(page.getByRole('radio', { name: /Masculino/ })).toHaveAttribute(
    'aria-checked',
    'true'
  )
  await expect(page.getByRole('radio', { name: /Femenino/ })).toBeDisabled()
  await expect(page.getByRole('radio', { name: /Delantero centro/ })).toHaveAttribute(
    'aria-checked',
    'true'
  )
  // Las otras cinco posiciones se ven, pero bloqueadas.
  for (const id of ['POR', 'DFC', 'LAT', 'MCD', 'MP']) {
    await expect(page.getByTestId(`position-${id}`)).toBeDisabled()
  }
  // Pierna buena: diestro por defecto.
  await expect(page.getByTestId('foot-derecha')).toHaveAttribute('aria-checked', 'true')
  await expect(page.getByTestId('foot-izquierda')).toHaveAttribute('aria-checked', 'false')

  const next = page.getByRole('button', { name: 'Continuar' })
  await expect(next).toBeDisabled()
  await shot('02-creacion-vacia')

  await page.getByLabel('Nombre').fill('a')
  // El nombre se escribe siempre en mayúsculas.
  await expect(page.getByLabel('Nombre')).toHaveValue('A')
  await expect(page.getByRole('alert')).toContainText('al menos 2')
  await expect(next).toBeDisabled()
})

test('paso 1: las 5 nacionalidades europeas con flechas y teclado', async () => {
  const name = page.getByTestId('nationality-name')
  const next = page.getByRole('button', { name: 'Nacionalidad siguiente' })
  const prev = page.getByRole('button', { name: 'Nacionalidad anterior' })

  for (let i = 0; i < NATIONS.length; i++) {
    await expect(name).toHaveText(NATIONS[i])
    // La bandera debe cargar de verdad (no imagen rota). Se espera porque algunas pesan más.
    await expect
      .poll(
        () =>
          page
            .locator('.nationality__flag')
            .evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0),
        { message: `bandera de ${NATIONS[i]}`, timeout: 3000 }
      )
      .toBe(true)
    await next.click()
  }
  await expect(name).toHaveText('España') // vuelta completa

  await prev.click()
  await expect(name).toHaveText('Italia')

  // Teclado: → avanza cuando no se está escribiendo en el nombre.
  await page.locator('body').click({ position: { x: 5, y: 5 } })
  await page.keyboard.press('ArrowRight')
  await expect(name).toHaveText('España')
  await page.keyboard.press('ArrowRight')
  await page.keyboard.press('ArrowLeft')
  await expect(name).toHaveText('España')
})

test('paso 2: modo de juego', async () => {
  await page.getByLabel('Nombre').fill('  Diego   Rivera ')
  await expect(page.getByLabel('Nombre')).toHaveValue('  DIEGO   RIVERA ')
  // Zurdo.
  await page.getByTestId('foot-izquierda').click()
  await expect(page.getByTestId('foot-izquierda')).toHaveAttribute('aria-checked', 'true')
  await expect(page.getByTestId('foot-derecha')).toHaveAttribute('aria-checked', 'false')
  await shot('03-creacion-rellena', BOTH)
  await page.getByRole('button', { name: 'Continuar' }).click()

  await expect(page.getByRole('heading', { name: 'Elige el modo de juego' })).toBeVisible()
  // Por ahora solo la Completa (15 temporadas); las demás, cerradas.
  await expect(page.getByTestId('mode-completa')).toHaveAttribute('aria-checked', 'true')
  await expect(page.getByTestId('mode-completa')).toContainText('15 temporadas')
  for (const id of ['rapida', 'normal', 'personalizada']) {
    await expect(page.getByTestId(`mode-${id}`)).toBeDisabled()
    await expect(page.getByTestId(`mode-${id}`)).toContainText('Próximamente')
    // Los modos cerrados solo enseñan el título.
    await expect(page.getByTestId(`mode-${id}`).locator('.mode-card__desc')).toHaveCount(0)
    await expect(page.getByTestId(`mode-${id}`).locator('.mode-card__facts')).toHaveCount(0)
  }
  await expect(page.getByTestId('mode-custom')).toHaveCount(0)
  await shot('03a-modos', BOTH)
  await page.getByRole('button', { name: 'Continuar' }).click()
})

test('paso 3: orígenes del país y uno especial', async () => {
  await expect(page.getByRole('heading', { name: 'Elige tu origen' })).toBeVisible()
  const next = page.getByRole('button', { name: 'Continuar' })
  await expect(next).toBeDisabled()
  await expect(page.getByTestId('origin-option')).toHaveCount(4)
  await expect(page.getByTestId('origin-option-extra')).toHaveCount(1)

  await page.getByRole('radio', { name: /Hijo del eterno capitán/ }).click()
  await expect(page.getByTestId('origin-detail-title')).toHaveText('Hijo del eterno capitán')
  // Modo Completa: atributos de 1 a 50, así que el +4 del origen (escala de 20) es un +10.
  await expect(page.getByText('+10 Liderazgo')).toBeVisible()
  await shot('04-origen', BOTH)

  // Atrás conserva el nombre y la nacionalidad.
  await page.getByRole('button', { name: 'Atrás' }).click()
  await page.getByRole('button', { name: 'Atrás' }).click()
  await expect(page.getByLabel('Nombre')).toHaveValue('DIEGO RIVERA')
  await expect(page.getByTestId('nationality-name')).toHaveText('España')
  await expect(page.getByTestId('foot-izquierda')).toHaveAttribute('aria-checked', 'true')
  await page.getByRole('button', { name: 'Continuar' }).click()
  await expect(page.getByTestId('mode-completa')).toHaveAttribute('aria-checked', 'true')
  await page.getByRole('button', { name: 'Continuar' }).click()
  await expect(page.getByRole('radio', { name: /Hijo del eterno capitán/ })).toHaveAttribute(
    'aria-checked',
    'true'
  )
  await next.click()
})

test('paso 4: repartir los puntos de atributo', async () => {
  await expect(page.getByRole('heading', { name: 'Reparte tus atributos' })).toBeVisible()
  const points = page.getByTestId('points-left')
  const next = page.getByRole('button', { name: 'Continuar' })
  // Completa: 10 puntos libres y atributos de 1 a 50 (con balón parado).
  await expect(points).toHaveText('10 / 10')
  await expect(next).toBeDisabled()
  await expect(page.getByTestId('attr-penalties')).toBeVisible()
  // El jugador descubre solo cuándo es lanzador: sin pistas ni línea de mínimo.
  await expect(page.getByText(/eres el lanzador/)).toHaveCount(0)
  await expect(page.locator('.attr-bar__marker')).toHaveCount(0)
  await expect(page.getByText('Corners', { exact: true })).toBeVisible()

  // Hijo del eterno capitán: liderazgo (5 + 4 = 9 en la escala de 20) → 23 de 50.
  await expect(page.getByTestId('attr-leadership')).toHaveText('23')
  await expect(page.getByTestId('attr-shortPassing')).toHaveText('18')

  const overallBefore = Number(await page.getByTestId('overall').textContent())
  for (let i = 0; i < 5; i++) {
    await page.getByRole('button', { name: 'Subir Definición' }).click()
  }
  for (let i = 0; i < 5; i++) await page.getByRole('button', { name: 'Subir Pase corto' }).click()
  await expect(points).toHaveText('0 / 10')
  await expect(page.getByTestId('attr-finishing')).toHaveText('28')
  expect(Number(await page.getByTestId('overall').textContent())).toBeGreaterThan(overallBefore)
  await expect(page.getByRole('button', { name: 'Subir Regate' })).toBeDisabled()

  await shot('05-atributos', BOTH)
  await next.click()
})

test('paso 5: elegir club, ver el resumen y firmar', async () => {
  await expect(page.getByRole('heading', { name: 'Tu primer contrato' })).toBeVisible()
  const offers = page.getByRole('radio')
  await expect(offers).toHaveCount(3)
  // Clubes al azar: un grande (5 estrellas), uno de 4 o 3 y uno de 3 o 2.
  const names = await page.locator('.offer__name').allTextContents()
  expect(new Set(names).size).toBe(3)
  // El origen crea un vínculo con el club medio.
  await expect(offers.nth(1)).toContainText('Tu padre fue su capitán')

  const next = page.getByRole('button', { name: 'Continuar' })
  await expect(next).toBeDisabled()
  await offers.nth(1).click()
  myClub = names[1]
  rejectedClubs = [names[0], names[2]]
  await shot('06-clubes', BOTH)
  await next.click()

  // Resumen: jugador, atributos y contrato; aquí se firma.
  await expect(page.getByRole('heading', { name: 'Resumen', exact: true })).toBeVisible()
  await expect(page.getByTestId('summary-player')).toContainText('DIEGO RIVERA')
  await expect(page.getByTestId('summary-foot')).toHaveText('Izquierda')
  await expect(page.getByTestId('summary-club')).toHaveText(myClub)
  await expect(page.getByTestId('summary-contract')).toContainText('3 temporadas')
  await expect(page.getByTestId('summary-attributes')).toContainText('Corners')
  await shot('06b-resumen', BOTH)
  // "Atrás" lleva a los clubes sin perder la elección.
  await page.getByRole('button', { name: 'Atrás' }).click()
  await expect(offers.nth(1)).toHaveAttribute('aria-checked', 'true')
  await next.click()
  await page.getByTestId('sign-contract').click()

  await expect(page.getByTestId('hub-player-name')).toHaveText('DIEGO RIVERA')
  await expect(page.getByTestId('hub-foot')).toHaveText('Izquierda')
  // La bandera, a la derecha del nombre; el sueldo, a la derecha del club.
  await expect(page.getByTestId('hub-flag')).toHaveAttribute('alt', 'España')
  const nameBox = await page.getByTestId('hub-player-name').boundingBox()
  const flagBox = await page.getByTestId('hub-flag').boundingBox()
  expect(flagBox && nameBox && flagBox.x > nameBox.x + nameBox.width - 1).toBe(true)
  await expect(page.getByTestId('hub-wage')).toContainText('/sem')
  // Titularidad en la situación: de reserva a titular indiscutible.
  await expect(page.getByTestId('hub-squad')).toHaveText(
    /^(Titular indiscutible|Titular|Rotación|Suplente|Reserva)$/
  )
  await expect(page.getByTestId('hub-club-name')).toHaveText(myClub)
  await expect(page.getByTestId('hub-season')).toContainText('Temporada 1 de 15')
  await expect(page.getByTestId('hub-division')).toHaveText('Primera División de España')
  await expect(page.getByTestId('hub-market-value')).toContainText('€')
  await expect(page.getByTestId('hub-family')).toHaveText('Soltero')
  // 15 atributos (con balón parado) en la escala 1–50; aún no eres lanzador (y no se dice).
  await expect(page.getByTestId('hub-attributes')).toContainText('1–50')
  await expect(page.getByTestId('hub-set-pieces')).toHaveCount(0)
  // Autoguardado al firmar.
  await expect(page.getByTestId('save-button')).toHaveText('Partida guardada')
  await shot('07-hub', BOTH)
})

test('competiciones antes de empezar: calendario y liga a cero', async () => {
  await page.getByTestId('open-competitions').click()
  await expect(page.getByRole('heading', { name: 'Competiciones' })).toBeVisible()
  await expect(page.getByTestId('calendar').locator('tr')).not.toHaveCount(0)
  await page.getByTestId('competitions-tab-league').click()
  await expect(page.getByTestId('my-table-row')).toContainText(myClub)
  await page.getByRole('button', { name: 'Volver' }).click()
})

test('temporada 1 (modo completo): 10 decisiones, partidos importantes y resumen', async () => {
  await page.getByTestId('play-season').click()

  // La primera temporada siempre empieza con el debut.
  await expect(page.getByTestId('event-count')).toContainText('Decisión 1 / 10')
  await expect(page.getByTestId('event-title')).toHaveText('Tu debut')
  await expect(page.getByText(/🎲 Compostura/)).toBeVisible()
  await shot('09-evento', BOTH)
  await firstOption().click()
  await expect(page.getByTestId('event-result')).toBeVisible()
  await shot('10-evento-resultado')
  await page.getByRole('button', { name: /^(Continuar|Jugar partido)$/ }).click()

  let sawMatch = false
  await playUntilSummary(async () => {
    sawMatch = true
    await expect(page.getByTestId('scoreboard')).toBeVisible()
    // El contexto del partido, arriba del recuadro de decisiones.
    await expect(page.getByTestId('match-context')).toContainText('Partido importante')
    // En liga, el puesto de cada equipo debajo de su escudo.
    if ((await page.getByTestId('match-context').textContent())?.includes('Liga')) {
      await expect(page.getByTestId('team-position')).toHaveCount(2)
    }
    await shot('10b-partido-importante', BOTH)
  })
  expect(sawMatch || sawLineup).toBe(true)
  expect(sawLineup).toBe(true)
  // Partidos jugados con su papel (titular o suplente) en los resultados.
  expect(sawRole).toBe(true)
  // En la pantalla de decisiones se ven los resultados desde la última decisión.
  expect(sawResults).toBe(true)

  await expect(page.getByRole('heading', { name: 'Resumen de la temporada' })).toBeVisible()
  expect(Number(await page.getByTestId('season-matches').textContent())).toBeGreaterThan(0)
  await expect(page.getByTestId('national-line')).toContainText('Selección')
  await expect(page.getByTestId('season-earnings')).toBeVisible()
  await expect(page.getByTestId('season-points')).toBeVisible()
  // Como mucho 5 puntos de atributo por temporada.
  await expect(page.getByTestId('season-points')).toContainText('/ 8')
  // Con puntos pendientes se puede repartir o seguir sin repartir.
  if (await page.getByTestId('summary-skip-points').isVisible()) {
    await expect(page.getByTestId('summary-continue')).toContainText('Repartir puntos')
  }
  const cupRound = page.getByTestId('cup-round')
  await expect(cupRound).toHaveAttribute('data-tooltip', /\d+-\d+/)
  await cupRound.hover()
  await shot('11-resumen-temporada', BOTH)
  await cupRound.hover()
  await page.screenshot({ path: join(SCREENSHOTS, '11b-resumen-copa-tooltip-1280x720.png') })

  // Con muchos títulos, la lista hace scroll y no tapa los botones.
  await page.evaluate(() => {
    const panel = document.querySelector('.summary-trophies') as HTMLElement
    panel
      .querySelector<HTMLElement>('.summary-trophies__empty')
      ?.style.setProperty('display', 'none')
    const list = document.createElement('ul')
    list.className = 'trophy-list'
    list.dataset.test = 'many-trophies'
    list.innerHTML =
      '<li class="trophy-chip trophy-chip--colectivo"><div><strong>Título de prueba</strong><span>Una descripción de prueba</span></div></li>'.repeat(
        12
      )
    panel.appendChild(list)
  })
  const trophies = await page.locator('.summary-trophies').boundingBox()
  const actions = await page.locator('.summary-screen .action-bar').boundingBox()
  expect(trophies && actions && trophies.y + trophies.height <= actions.y + 1).toBe(true)
  const scrolls = await page
    .locator('[data-test="many-trophies"]')
    .evaluate((el) => el.scrollHeight > el.clientHeight)
  expect(scrolls).toBe(true)
  await page.waitForTimeout(700) // deja terminar la animación de entrada de los títulos
  await page.screenshot({ path: join(SCREENSHOTS, '11c-resumen-muchos-titulos-1280x720.png') })
  await page.evaluate(() => document.querySelector('[data-test="many-trophies"]')?.remove())
})

test('Sala de trofeos: temporadas, vitrina y asistencias', async () => {
  await page.getByRole('button', { name: 'Sala de trofeos' }).click()
  await expect(page.getByRole('heading', { name: 'Sala de trofeos' })).toBeVisible()
  await expect(page.getByTestId('total-assists')).toBeVisible()
  const rows = page.getByTestId('timeline-row')
  await expect(rows).toHaveCount(1)
  await expect(rows.first()).toContainText('2026/27')
  await expect(rows.first()).toContainText(myClub)
  await shot('12-sala-trofeos-temporadas', BOTH)

  await page.getByRole('tab', { name: 'Vitrina' }).click()
  await expect(page.getByText('Balón Dorado')).toBeVisible()
  await expect(page.getByText('Rey de las Asistencias')).toBeVisible()
  await shot('13-sala-trofeos-vitrina')

  await page.getByRole('button', { name: 'Volver' }).click()
  await expect(page.getByTestId('hub-season')).toContainText('Temporada 2')
})

test('competiciones de la temporada jugada: tablas, copa y goleadores', async () => {
  await page.getByTestId('open-competitions').click()
  // La temporada 2 aún no ha empezado: se mira la anterior.
  await page.getByRole('button', { name: 'Temporada anterior' }).click()
  await expect(page.getByTestId('competitions-season')).toHaveText('2026/27')
  await expect(page.getByTestId('calendar')).toBeVisible()
  await shot('17-calendario', BOTH)
  await page.getByTestId('competitions-tab-league').click()
  await expect(page.getByTestId('my-table-row')).toContainText('38')
  // Cada copa europea con su color: azul, dorado y verde.
  await expect(page.getByTestId('table-legend')).toContainText('Azul: 1º–4º, Copa de Campeones')
  await expect(page.getByTestId('table-legend')).toContainText('Dorado: 5º y 6º, Copa de Europa')
  await expect(page.getByTestId('table-legend')).toContainText('Verde: 7º, Copa Conferencia')
  await expect(page.locator('.standings .row--campeones')).toHaveCount(4)
  await expect(page.locator('.standings .row--europa')).toHaveCount(2)
  await expect(page.locator('.standings .row--conferencia')).toHaveCount(1)
  await shot('18-liga', BOTH)
  await page.getByTestId('competitions-tab-cup').click()
  await shot('19-copa')
  await page.getByTestId('competitions-tab-continental').click()
  await shot('20-internacional', BOTH)
  await page.getByTestId('competitions-tab-scorers').click()
  await expect(page.getByTestId('scorers-table')).toBeVisible()
  await shot('21-goleadores')
  await page.getByTestId('competitions-tab-assists').click()
  await expect(page.getByTestId('assists-table')).toBeVisible()
  await page.getByRole('button', { name: 'Volver' }).click()
})

test('contrato, mejora de contrato, compras y gastos', async () => {
  await page.getByTestId('open-contract').click()
  await expect(page.getByRole('heading', { name: 'Contrato y dinero' })).toBeVisible()
  await expect(page.getByTestId('contract-terms')).toContainText('1.200 €')
  await expect(page.getByTestId('contract-tab-shop')).toHaveText('Compras')
  await shot('22-contrato', BOTH)

  await expect(page.getByTestId('monthly-wage')).toContainText('5.200 €')

  // Pedir una mejora: tres peticiones con su probabilidad; una vez por temporada.
  await page.getByTestId('contract-tab-raise').click()
  await expect(page.getByTestId('raise-option')).toHaveCount(3)
  await expect(page.getByTestId('raise-option').first()).toContainText('%')
  await shot('22b-mejorar-contrato', BOTH)
  await page.getByTestId('raise-moderada').click()
  await expect(page.getByTestId('raise-result')).toHaveText(/Aceptado|ha dicho que no/)
  await expect(page.getByTestId('raise-option')).toHaveCount(0)
  await expect(page.getByTestId('raise-blocked')).toContainText('Ya lo pediste esta temporada')
  await shot('22c-mejora-respuesta')

  await page.getByTestId('contract-tab-shop').click()
  const moneyBefore = await page.getByTestId('money').textContent()
  const shopBefore = await page.getByTestId('shop-item').locator('strong').allTextContents()
  const card = page
    .getByTestId('shop-item')
    .filter({ has: page.getByRole('button', { name: 'Comprar' }) })
    .first()
  const itemName = (await card.locator('strong').first().textContent()) ?? ''
  const buyId = (await card.getByRole('button').getAttribute('data-testid')) ?? ''
  await page.getByTestId(buyId).click()
  await expect(page.getByTestId(buyId)).toHaveText(/Comprado|Contratado/)
  expect(await page.getByTestId('money').textContent()).not.toBe(moneyBefore)
  // Comprar no cambia el resto de la tienda: mismos artículos, en el mismo orden.
  expect(await page.getByTestId('shop-item').locator('strong').allTextContents()).toEqual(
    shopBefore
  )
  await shot('23-mejoras', BOTH)

  await page.getByTestId('contract-tab-expenses').click()
  await expect(page.getByTestId('expenses')).toContainText(itemName)
  await shot('24-gastos')
  await page.getByRole('button', { name: 'Volver' }).click()
})

test('puntos de fin de temporada: desde los atributos del hub, ahora o más tarde', async () => {
  const open = page.getByTestId('open-points')
  if (await open.isVisible()) {
    await expect(page.getByTestId('points-banner')).toBeVisible()
    // Pulsar la sección de atributos del hub abre la pantalla de puntos.
    await page.getByTestId('hub-attributes').click()
    await expect(page.getByRole('heading', { name: 'Reparte tus puntos' })).toBeVisible()
    // "Repartir más tarde" vuelve al hub y los puntos se guardan.
    await page.getByTestId('skip-points').click()
    await expect(page.getByTestId('hub-player-name')).toBeVisible()
    await expect(open).toBeVisible()
    await open.click()
    await expect(page.getByRole('heading', { name: 'Reparte tus puntos' })).toBeVisible()
    await shot('25-puntos', BOTH)
    const confirm = page.getByTestId('confirm-points')
    await expect(confirm).toBeDisabled()
    const left = page.getByTestId('training-points-left')
    while (!(await left.textContent())?.startsWith('0 ')) {
      await page.getByRole('button', { name: 'Subir Definición' }).click()
    }
    await confirm.click()
    await expect(page.getByTestId('hub-player-name')).toBeVisible()
    await expect(open).toHaveCount(0)
  }
})

test('mercado de fichajes antes de la temporada 2', async () => {
  // Con el mercado pendiente, el botón principal del hub lleva al mercado.
  const heading = page.getByRole('heading', { name: 'Mercado de fichajes' })
  if (!(await heading.isVisible())) {
    await page.getByRole('button', { name: 'Mercado de fichajes' }).click()
  }
  await expect(page.getByRole('heading', { name: 'Mercado de fichajes' })).toBeVisible()
  await expect(page.getByTestId('market-stay')).toContainText('Quedarte en ' + myClub)
  expect(await page.getByTestId('market-offer').count()).toBeGreaterThanOrEqual(1)
  // Rechazaste a los otros dos clubes en el primer contrato: si les tocaba llamar, no lo hacen.
  for (const rejected of rejectedClubs) {
    await expect(page.getByTestId('market-offer').filter({ hasText: rejected })).toHaveCount(0)
  }
  // Tu club: prestigio, copa europea, minutos y sueldo; los demás, también su copa europea.
  const stayStats = page.getByTestId('market-stay').getByTestId('stay-stats')
  await expect(stayStats).toContainText('Prestigio')
  await expect(stayStats).toContainText('Minutos')
  await expect(stayStats).toContainText('Sueldo')
  await expect(page.getByTestId('market-stay').getByTestId('offer-cup')).toHaveText(
    /^Europa(Copa de Campeones|Copa de Europa|Copa Conferencia|No juega)$/
  )
  for (const offer of await page.getByTestId('market-offer').all()) {
    await expect(offer.getByTestId('offer-cup')).toHaveText(
      /^(Europa|Copa internacional)(Copa de Campeones|Copa de Europa|Copa Conferencia|Copa Intercontinental|No juega)$/
    )
  }
  // Cada club dice en qué división juega.
  // (Si tu club bajó en la temporada 1, ya sale en segunda.)
  await expect(page.getByTestId('market-stay').getByTestId('offer-division')).toHaveText(
    /^(Primera|Segunda) División de España$/
  )
  for (const offer of await page.getByTestId('market-offer').all()) {
    await expect(offer.getByTestId('offer-division')).toHaveText(/^(Primera|Segunda) División de /)
  }
  await shot('14-mercado', BOTH)

  await page.getByTestId('market-stay').click()
  await page.getByRole('button', { name: 'Quedarme' }).click()
  await expect(page.getByTestId('market-message')).toContainText('Te quedas')
  await expect(page.getByRole('button', { name: 'Jugar temporada 2' })).toBeVisible()
  await shot('15-hub-temporada-2')

  // Relaciones: míster, padre (origen de herencia) y afición; el vestuario va en otra pestaña.
  await page.getByRole('button', { name: 'Relaciones' }).click()
  await expect(page.getByRole('heading', { name: 'Relaciones' })).toBeVisible()
  expect(await page.getByTestId('relationship').count()).toBeGreaterThanOrEqual(3)
  await expect(page.getByText('Tu padre')).toBeVisible()
  // El míster y la afición llevan barra, como los compañeros.
  for (const who of ['El míster', 'La afición']) {
    await expect(
      page.getByTestId('relationship').filter({ hasText: who }).locator('.relationship__meter')
    ).toBeVisible()
  }
  await expect(
    page.getByTestId('relationship').filter({ hasText: 'Tu padre' }).locator('.relationship__meter')
  ).toHaveCount(0)
  await shot('15b-relaciones')
  // v0.17: la tarjeta del míster abre el historial de la relación, en orden.
  await page.locator('[data-relation="coach"]').click()
  await expect(page.getByTestId('relation-history-name')).toContainText('El míster')
  const changes = page.getByTestId('relation-change')
  expect(await changes.count()).toBeGreaterThanOrEqual(2)
  await expect(changes.first()).toContainText('Punto de partida')
  // Quedarte en el mercado sube la confianza del míster: queda apuntado.
  await expect(changes.last()).toContainText('Mercado de fichajes')
  await expect(changes.last()).toContainText('+4')
  await shot('15b2-historial-mister')
  await page.getByTestId('relation-history-back').click()
  await page.locator('[data-relation="fans"]').click()
  await expect(page.getByTestId('relation-history-name')).toContainText('La afición')
  await expect(page.getByTestId('relation-change').first()).toContainText('Punto de partida')
  await page.getByTestId('relation-history-back').click()
  await expect(page.getByRole('heading', { name: 'Relaciones' })).toBeVisible()
  await page.getByTestId('relationships-tab-teammates').click()
  await expect(page.getByTestId('relationship')).toHaveCount(5)
  await expect(page.getByTestId('captaincy-panel')).toContainText('Temporadas en el club')
  await shot('15c-vestuario', BOTH)
  await page.getByTestId('relationships-tab-ex').click()
  await expect(page.getByText('Cuando cambies de club')).toBeVisible()
  await page.getByRole('button', { name: 'Volver' }).click()
  await expect(page.getByRole('button', { name: 'Jugar temporada 2' })).toBeVisible()
})

test('buscador de equipos: país, división y club; objetivo para el final de temporada', async () => {
  await page.getByTestId('open-club-search').click()
  await expect(page.getByRole('heading', { name: 'Buscar equipo' })).toBeVisible()
  // Las ligas de las nacionalidades bloqueadas no se pueden mirar.
  for (const id of ['ARG', 'BRA', 'JPN', 'USA']) {
    await expect(page.getByTestId(`search-country-${id}`)).toBeDisabled()
  }
  await page.getByTestId('search-country-ENG').click()
  await page.getByTestId('search-division-2').click()
  await page.getByTestId('search-club').first().click()
  await expect(page.getByTestId('signing-checks')).toContainText('Tu media')
  await page.getByTestId('search-division-1').click()
  await page.getByTestId('search-club').first().click()
  const name = (await page.getByTestId('search-club-name').textContent()) ?? ''
  await page.getByTestId('set-target').click()
  await expect(page.getByTestId('target-set')).toBeVisible()
  await shot('16-buscador', BOTH)
  await page.getByRole('button', { name: 'Volver' }).click()
  await expect(page.getByTestId('hub-target')).toContainText(name)
  // Se puede quitar el objetivo.
  await page.getByTestId('open-club-search').click()
  await page.getByTestId('cancel-target').click()
  await page.getByRole('button', { name: 'Volver' }).click()
  await expect(page.getByTestId('hub-target')).toHaveCount(0)
})

test('la partida se guarda en disco y sobrevive a reiniciar el juego', async () => {
  await page.getByRole('button', { name: 'Guardar y salir al menú' }).click()
  await expect(menuButton('Cargar Partida')).toBeEnabled()

  await app.close()
  await launch()

  await expect(menuButton('Cargar Partida')).toBeEnabled()
  await menuButton('Cargar Partida').click()
  const slots = page.getByTestId('save-slot')
  await expect(slots).toHaveCount(1)
  await expect(slots.first()).toContainText('DIEGO RIVERA')
  await expect(slots.first()).toContainText(myClub)
  await expect(slots.first()).toContainText('Temporada 2')
  await shot('08-cargar-partida', BOTH)

  await slots.first().getByRole('button', { name: 'Cargar' }).click()
  await expect(page.getByTestId('hub-player-name')).toHaveText('DIEGO RIVERA')
  await expect(page.getByTestId('hub-club-name')).toHaveText(myClub)
})

test('Records muestra todas las carreras guardadas', async () => {
  await page.getByRole('button', { name: 'Guardar y salir al menú' }).click()
  await expect(menuButton('Records')).toBeEnabled()
  await menuButton('Records').click()
  await expect(page.getByRole('heading', { name: 'Records' })).toBeVisible()
  const rows = page.getByTestId('record-row')
  await expect(rows).toHaveCount(1)
  await expect(rows.first()).toContainText('DIEGO RIVERA')
  await shot('16-records')

  // Pulsar una carrera abre todos sus detalles.
  await rows.first().click()
  await expect(page.getByTestId('detail-name')).toHaveText('DIEGO RIVERA')
  await expect(page.getByTestId('detail-meta')).toContainText(myClub)
  await expect(page.getByTestId('detail-path')).toContainText('2026/27')
  await shot('16b-records-trayectoria', BOTH)
  await page.getByTestId('detail-tab-trophies').click()
  await expect(page.getByTestId('detail-tab-trophies')).toHaveAttribute('aria-selected', 'true')
  await shot('16c-records-titulos')
  await page.getByTestId('detail-tab-attributes').click()
  await expect(page.getByTestId('detail-attributes')).toContainText('Definición')
  await shot('16d-records-atributos', BOTH)
  await page.getByTestId('detail-tab-relationships').click()
  await expect(page.getByTestId('detail-relationships')).toContainText('El míster')
  await shot('16e-records-relaciones')
  await page.getByTestId('detail-tab-money').click()
  await expect(page.getByTestId('detail-money')).toContainText('Ingresos por temporada')
  await shot('16f-records-dinero', BOTH)
  await page.getByRole('button', { name: 'Volver a Records' }).click()
  await expect(page.getByRole('heading', { name: 'Records' })).toBeVisible()
  await page.getByRole('button', { name: 'Volver al menú' }).click()
})

test('borrar partida pide confirmación', async () => {
  await menuButton('Cargar Partida').click()
  const slot = page.getByTestId('save-slot').first()

  await slot.getByRole('button', { name: 'Borrar' }).click()
  await expect(slot).toContainText('¿Borrar definitivamente?')
  await slot.getByRole('button', { name: 'Cancelar' }).click()
  await expect(page.getByTestId('save-slot')).toHaveCount(1)

  await slot.getByRole('button', { name: 'Borrar' }).click()
  await slot.getByRole('button', { name: 'Sí, borrar' }).click()
  await expect(page.getByTestId('save-slot')).toHaveCount(0)
  await expect(page.getByText('No hay partidas guardadas todavía.')).toBeVisible()

  await page.getByRole('button', { name: 'Volver al menú' }).click()
  await expect(menuButton(/Cargar Partida/)).toBeDisabled()
  await expect(menuButton(/Records/)).toBeDisabled()
})

test('teclado en el menú: ↑/↓ saltan los botones deshabilitados', async () => {
  const newGame = menuButton('Nueva Partida')
  const quit = menuButton('Salir del juego')
  await newGame.focus()
  await page.keyboard.press('ArrowDown')
  await expect(menuButton('Ajustes')).toBeFocused()
  await page.keyboard.press('ArrowDown')
  await expect(menuButton('Extras')).toBeFocused()
  await page.keyboard.press('ArrowDown')
  await expect(menuButton('Créditos')).toBeFocused()
  await page.keyboard.press('ArrowDown')
  await expect(quit).toBeFocused()
  await page.keyboard.press('ArrowDown')
  await expect(newGame).toBeFocused()
  await page.keyboard.press('ArrowUp')
  await expect(quit).toBeFocused()
})

test('inglés: se cambia en Ajustes y todo el juego pasa a inglés', async () => {
  await menuButton('Ajustes').click()
  await page.getByTestId('language-en').click()
  await expect(page.getByRole('heading', { name: 'Settings' })).toBeVisible()
  await expect(page.getByTestId('language-en')).toHaveAttribute('aria-checked', 'true')
  expect(JSON.parse(readFileSync(join(USER_DATA, 'settings.json'), 'utf8')).language).toBe('en')
  await shot('30-en-ajustes')
  await page.getByRole('button', { name: 'Back to menu' }).click()

  const enMenu = (name: string | RegExp): Locator =>
    page.getByRole('navigation', { name: 'Main menu' }).getByRole('button', { name })
  await expect(enMenu('New Game')).toBeVisible()
  await expect(enMenu('Credits')).toBeVisible()
  await expect(page.getByTestId('build-badge')).toHaveText(/^Early-Access v0\.\d+$/)
  await shot('30-en-menu')

  // Una partida nueva, de principio a fin de la creación, en inglés.
  await enMenu('New Game').click()
  await expect(page.getByRole('heading', { name: 'Create your player' })).toBeVisible()
  await expect(page.getByTestId('nationality-name')).toHaveText('Spain')
  await page.getByLabel('Name').fill('Sam Carter')
  await shot('31-en-creacion')
  await page.getByRole('button', { name: 'Continue' }).click()
  await expect(page.getByRole('heading', { name: 'Choose a game mode' })).toBeVisible()
  await expect(page.getByTestId('mode-completa')).toContainText('Full')
  await page.getByRole('button', { name: 'Continue' }).click()
  await expect(page.getByRole('heading', { name: 'Choose your origin' })).toBeVisible()
  await page.getByTestId('origin-option').first().click()
  await shot('32-en-origen')
  await page.getByRole('button', { name: 'Continue' }).click()
  await expect(page.getByRole('heading', { name: 'Build your attributes' })).toBeVisible()
  for (let i = 0; i < 10; i++) await page.getByRole('button', { name: 'Raise Finishing' }).click()
  await page.getByRole('button', { name: 'Continue' }).click()
  await expect(page.getByRole('heading', { name: 'Your first contract' })).toBeVisible()
  await page.getByRole('radio').nth(1).click()
  await shot('33-en-clubes')
  await page.getByRole('button', { name: 'Continue' }).click()
  await expect(page.getByTestId('summary-contract')).toContainText('3 seasons')
  await page.getByTestId('sign-contract').click()

  await expect(page.getByTestId('hub-player-name')).toHaveText('SAM CARTER')
  await expect(page.getByTestId('hub-season')).toContainText('Season 1 of 15')
  await expect(page.getByTestId('hub-division')).toHaveText('Spanish First Division')
  await shot('34-en-hub', BOTH)

  // La primera decisión, con su texto en inglés.
  await page.getByTestId('play-season').click()
  await expect(page.getByTestId('event-count')).toContainText('Decision 1 / 10')
  await expect(page.getByTestId('event-title')).not.toHaveText('Tu debut')
  await shot('35-en-decision', BOTH)
  await firstOption().click()
  await expect(page.getByTestId('event-result')).toBeVisible()
  await shot('36-en-resultado')
  await page.getByRole('button', { name: 'Back to hub' }).click()
  await page.getByTestId('open-contract').click()
  await expect(page.getByRole('heading', { name: 'Contract & money' })).toBeVisible()
  await page.getByTestId('contract-tab-shop').click()
  await shot('37-en-tienda')
  await page.getByRole('button', { name: 'Back' }).click()

  // Vuelta al español para el resto de pruebas.
  await page.getByRole('button', { name: 'Save and quit to menu' }).click()
  await enMenu('Settings').click()
  await page.getByTestId('language-es').click()
  await expect(page.getByRole('heading', { name: 'Ajustes' })).toBeVisible()
  await page.getByRole('button', { name: 'Volver al menú' }).click()
  await expect(menuButton('Nueva Partida')).toBeVisible()
})

test('Salir del juego cierra la aplicación', async () => {
  const closed = new Promise<void>((resolve) => app.process().once('exit', () => resolve()))
  // La app se cierra durante el propio clic: no se espera a que el clic "termine".
  await menuButton('Salir del juego')
    .click({ noWaitAfter: true })
    .catch(() => {})
  await expect(closed).resolves.toBeUndefined()
})
