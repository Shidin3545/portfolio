import { test, expect } from '@playwright/test'
import { paths, projects, contact } from '../../lib/portfolio'

test('all notebook pages fit all requested widths', async ({ page }) => {
  test.setTimeout(300000)
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
  })
  for (const width of [320, 375, 390, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 })
    for (const path of paths) {
      const response = await page.goto(path, { waitUntil: 'domcontentloaded' })
      expect([200, 304], path).toContain(response?.status())
      await expect(page.locator('h1')).toBeVisible()
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth,
      )
      expect(overflow, path + ' at ' + width).toBe(false)
    }
  }
  expect(errors).toEqual([])
})

test('navigation, projects, filters, artwork, social links and CV download', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  const menu = page.getByRole('button', { name: 'Open navigation' })
  await menu.click()
  await page
    .getByRole('navigation')
    .getByRole('link', { name: 'Projects' })
    .click()
  await expect(
    page.getByRole('heading', { name: 'Project notebook', exact: true }),
  ).toBeVisible()
  await expect(page.locator('.project-card')).toHaveCount(13)
  for (const category of [
    'Data Analytics',
    'ERP Development',
    'Backend Development',
    'Web Applications',
    'Data Science & AI',
  ]) {
    await page.getByRole('button', { name: category, exact: true }).click()
    await expect(page.locator('.project-card')).toHaveCount(
      projects.filter((p) => p.categories.some((c) => c === category)).length,
    )
  }
  await page
    .getByRole('link', {
      name: 'View details for AI Parking Management',
      exact: true,
    })
    .click()
  await expect(
    page.getByRole('heading', { name: 'Implementation approach' }),
  ).toBeVisible()
  await page.goto('/')
  const dl = page.waitForEvent('download')
  await page.locator('.hero-actions a[download]').click()
  expect((await dl).suggestedFilename()).toBe('shidin-shyju-cv.pdf')
  await expect(
    page.getByRole('link', { name: 'LinkedIn', exact: true }),
  ).toHaveAttribute('href', contact.linkedin)
  await expect(
    page.getByRole('link', { name: 'Email', exact: true }),
  ).toHaveAttribute('href', 'mailto:' + contact.email)
  await expect(page.locator('.portrait img')).toBeVisible()
  const loaded = await page
    .locator('.portrait img')
    .evaluate((im: HTMLImageElement) => im.complete && im.naturalWidth > 0)
  expect(loaded).toBe(true)
})

test('assistant actions, keyboard and contact failure state', async ({
  page,
}) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Open portfolio assistant' }).click()
  await page.getByRole('button', { name: 'Who is Shidin Shyju?' }).click()
  await expect(page.getByRole('log')).toContainText('backend engineer')
  const input = page.getByRole('textbox', { name: 'Portfolio question' })
  await input.fill('What is the capital of France?')
  await input.press('Enter')
  await expect(page.getByRole('log')).toContainText('I can only help')
  await page.getByRole('button', { name: 'Clear conversation' }).click()
  await expect(page.getByRole('log')).toBeEmpty()
  await input.press('Escape')
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await expect(
    page.getByRole('button', { name: 'Open portfolio assistant' }),
  ).toBeFocused()
  await page.goto('/contact')
  await page.getByLabel('Name', { exact: true }).fill('Browser Tester')
  await page
    .getByRole('textbox', { name: 'Email', exact: true })
    .fill('test@example.test')
  await page.getByLabel('Subject').fill('Contact test')
  await page
    .getByLabel('Message', { exact: true })
    .fill('Testing the form locally.')
  await page.getByRole('button', { name: 'Send Message' }).click()
  await expect(page.getByRole('status')).toContainText('email link')
})
test('motion preference and desktop hover', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  await page.locator('.project-card').first().hover()
  await page.waitForTimeout(350)
  expect(
    await page
      .locator('.project-card')
      .first()
      .evaluate((el) => getComputedStyle(el).transform),
  ).not.toBe('none')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  expect(
    await page
      .locator('.chat-launch > .icon')
      .evaluate((el) => getComputedStyle(el).animationName),
  ).toBe('none')
})
test('homepage preview', async ({ page, browserName }, info) => {
  test.skip(browserName !== 'chromium')
  for (const [width, height] of [
    [1440, 980],
    [390, 844],
  ]) {
    await page.setViewportSize({ width, height })
    expect((await page.goto('/'))?.status()).toBe(200)
    await expect(page.locator('.hero-name')).toContainText('Shidin Shyju')
    await expect(page.locator('.notebook-opening')).toHaveCount(0, {timeout:8500})
    await page.evaluate(() => document.fonts.ready)
    await page.waitForTimeout(1000)
    await page.screenshot({
      path: info.outputPath('home-' + width + '.png'),
      fullPage: true,
    })
  }
})
