import { expect, test } from '@playwright/test';

test('нова партія відкриває інтерактивну дошку', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
  await page.goto('/');
  await expect(page.locator('.menu-card h2')).toBeVisible();
  await page.getByRole('button', { name: 'Нова партія' }).click();
  await expect(page.locator('#chess-canvas')).toBeVisible();
  await expect(page.getByText('Ваш хід', { exact: true })).toBeVisible();
  await expect(page.locator('canvas')).toHaveCount(1);
  await page.screenshot({ path: testInfo.outputPath(`${testInfo.project.name}-game.png`), fullPage: true });
  expect(errors).toEqual([]);
});

test('локальний WASM доступний, а ШІ робить перший хід чорним', async ({ page }) => {
  await page.goto('/');
  const wasm = await page.evaluate(async () => {
    const response = await fetch('./engine/stockfish-19-lite-single.wasm');
    return { ok: response.ok, type: response.headers.get('content-type'), size: (await response.arrayBuffer()).byteLength };
  });
  expect(wasm.ok).toBe(true);
  expect(wasm.type).toContain('application/wasm');
  expect(wasm.size).toBeGreaterThan(1_000_000);
  await page.locator('#color').selectOption('b');
  await page.getByRole('button', { name: 'Нова партія' }).click();
  await expect(page.getByText('Ваш хід', { exact: true })).toBeVisible({ timeout: 20_000 });
  await expect(page.locator('#moves span')).toHaveCount(3);
});

test('анімації зброї, птеродактиля, поліції та суду виконуються без помилок', async ({ page }) => {
  test.setTimeout(45_000);
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/?testMode=1');
  await page.evaluate(async () => {
    const api = (window as unknown as { __quietPeakTest: { capture: (kind: 'pterodactyl' | 'police') => Promise<void>; victory: () => Promise<void> } }).__quietPeakTest;
    await api.capture('pterodactyl');
    await api.capture('police');
    await api.victory();
  });
  expect(errors).toEqual([]);
  await expect(page.locator('canvas')).toHaveCount(1);
});
