import { test, expect } from '@playwright/test'

test('sketches draw, type, animate and hand off to the hero once', async ({
  page,
}) => {
  await page.addInitScript(() => {
    document.addEventListener(
      'opening:end',
      (event) => {
        const dialog = event.target as HTMLElement
        document.documentElement.dataset.observedDuration = String(
          performance.now() - Number(dialog.dataset.started),
        )
      },
      true,
    )
  })
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  const dialog = page.getByRole('dialog', {
    name: 'Portfolio opening illustration',
  })
  await expect(dialog).toBeVisible()
  await expect(dialog.locator('.opening-heading')).toHaveText(
    "The Developer's Sketchbook",
  )
  await expect(dialog.locator('#pen')).toHaveCount(0)
  await expect(dialog.locator('#laptop .key')).toHaveCount(64)
  expect(
    await dialog
      .locator('#laptop > path')
      .first()
      .evaluate((el) => el.getAnimations().length),
  ).toBeGreaterThan(0)
  await expect(dialog.locator('.code-line').first()).toContainText('orders', {
    timeout: 3500,
  })
  for (const id of [
    'laptop',
    'factory',
    'analytics',
    'intelligence',
    'backend',
  ]) {
    const group = dialog.locator('#' + id)
    await group.hover()
    await expect(group).toHaveClass(/sketch-active/)
  }
  await expect(dialog).toHaveClass(/sketch-alive/)
  expect(
    await dialog
      .locator('.gear-spin')
      .first()
      .evaluate((el) => getComputedStyle(el).animationName),
  ).toContain('sketch-turn')
  await expect(dialog.locator('.opening-signature')).toHaveAccessibleName(
    "Hello, I'm Shidin Shyju.",
  )
  await expect(dialog).toHaveClass(/opening-signed/, { timeout: 6500 })
  await expect(dialog.locator('.opening-tagline')).toHaveText(
    'Transforming ideas into intelligent business solutions.',
  )
  await expect(dialog).toHaveCount(0, { timeout: 8500 })
  const duration = Number(
    await page.locator('html').getAttribute('data-observed-duration'),
  )
  expect(duration).toBeGreaterThanOrEqual(6000)
  expect(duration).toBeLessThan(8150)
  await expect(page.locator('.hero-actions')).toBeVisible()
  await page.reload()
  await expect(dialog).toHaveCount(0)
})

for (const name of ['Enter Portfolio', 'Skip Intro']) {
  test(name + ' is available during drawing on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 })
    await page.goto('/', { waitUntil: 'domcontentloaded' })
    const dialog = page.locator('dialog.notebook-opening')
    const control = dialog.getByRole('button', { name })
    await expect(control).toBeInViewport()
    await expect(dialog.locator('.opening-drawing svg')).toHaveAttribute(
      'viewBox',
      '0 0 510 572',
    )
    await dialog
      .locator('#intelligence')
      .dispatchEvent('pointerdown', { pointerType: 'touch' })
    await expect(dialog.locator('#intelligence')).toHaveClass(/sketch-active/)
    expect(await dialog.evaluate((el) => el.scrollWidth <= innerWidth)).toBe(
      true,
    )
    await control.click()
    await expect(dialog).toHaveCount(0)
    await page.locator('.hero-actions a').first().click()
    await page.goBack()
    await expect(dialog).toHaveCount(0)
  })
}
test('reduced motion and missing artwork reveal the page', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await expect(page.locator('.notebook-opening')).toHaveCount(0)
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.route('**/art/opening.svg', (route) => route.abort())
  await page.reload()
  await expect(page.locator('.notebook-opening')).toHaveCount(0)
  await expect(page.locator('.hero-actions')).toBeVisible()
})

for (const width of [390, 820]) {
  test(`reduced motion visitors can opt into sketches at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: width === 390 ? 844 : 1180 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')
    await expect(page.locator('.notebook-opening')).toHaveCount(0)
    await expect(page.locator('.sip-motion')).toBeHidden()
    await page.getByRole('button', { name: 'Play animations' }).click()
    await expect(page.locator('.opening-drawing #laptop')).toBeVisible()
    await page.getByRole('button', { name: 'Skip Intro' }).click()
    await expect(page.locator('.sip-wheel')).toHaveCSS(
      'animation-name',
      'rotate',
    )
    await page.locator('.hero-actions a').first().click()
    const cards = page.locator('.project-card .sketch')
    await expect(cards).toHaveCount(13)
    const active = () =>
      cards.evaluateAll(
        (items) =>
          items.filter((item) => item.getAnimations({ subtree: true }).length)
            .length,
      )
    await expect.poll(active).toBe(13)
    await expect(page.locator('.tire-spokes')).toHaveCount(4)
    await page.getByRole('button', { name: 'Stop animations' }).click()
    await expect.poll(active).toBe(0)
  })
}

test.describe('touch sketch playback', () => {
  test.use({ viewport: { width: 430, height: 932 }, hasTouch: true })

  test('manual replay and tab restore resume motion on a return visit', async ({
    page,
  }) => {
    await page.goto('/')
    await page.getByRole('button', { name: 'Skip Intro' }).tap()
    await expect(page.locator('.notebook-opening')).toHaveCount(0)
    await page.reload()
    await expect(page.locator('.notebook-opening')).toHaveCount(0)
    await page.getByRole('button', { name: 'Replay animations' }).tap()
    await expect(page.locator('.opening-drawing #laptop')).toBeVisible()
    await page.getByRole('button', { name: 'Skip Intro' }).tap()
    await expect(page.locator('.notebook-opening')).toHaveCount(0)

    const gear = page.locator('.sip-wheel')
    await expect(gear).toBeVisible()
    const paused = await gear.evaluate(async (el) => {
      const [track] = el.getAnimations()
      track.pause()
      await track.ready
      return getComputedStyle(el).transform
    })
    await page.evaluate(() => window.dispatchEvent(new Event('pageshow')))
    await expect
      .poll(() => gear.evaluate((el) => getComputedStyle(el).transform))
      .not.toBe(paused)
  })

  test('the tab remembers explicit play and stop choices after reload', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/projects')
    const cards = page.locator('.project-card .sketch')
    const moving = () =>
      cards.evaluateAll(async (els) => {
        const tracks = els.map((el) => el.getAnimations({ subtree: true })[0])
        const time = tracks.map((a) => a?.currentTime)
        await new Promise((resolve) => setTimeout(resolve, 150))
        return tracks.filter((a, i) => a && a.currentTime !== time[i]).length
      })
    await expect.poll(moving).toBe(0)
    await page.getByRole('button', { name: 'Play animations' }).tap()
    await expect.poll(moving).toBe(13)
    await page.reload()
    await expect.poll(moving).toBe(13)
    await page.getByRole('button', { name: 'Stop animations' }).tap()
    await page.reload()
    await expect(
      page.getByRole('button', { name: 'Play animations' }),
    ).toBeVisible()
    await expect.poll(moving).toBe(0)
  })
})
