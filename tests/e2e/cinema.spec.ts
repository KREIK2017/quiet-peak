import { test,expect } from '@playwright/test';

test('Кінотеатр записує сцену без зміни партії',async({page},info)=>{
  test.setTimeout(210000);
  await page.goto('/');
  await page.locator('#new-game').click();
  await page.locator('#menu-button').click();
  const saved=await page.evaluate(()=>JSON.stringify(localStorage));
  await page.locator('#cinema').click();
  await expect(page.locator('#show option')).toHaveCount(14);
  await page.locator('#show').selectOption('pistol');
  await expect(page.locator('#cast')).toHaveValue('b');
  await page.locator('#show').selectOption('ufo');
  await expect(page.locator('#cast')).toHaveValue('b');
  await page.locator('#cast').selectOption('w');
  await page.locator('#record').click();
  const link=page.locator('#download');
  await expect(link).toBeVisible({timeout:170000});
  const pending=page.waitForEvent('download');
  await link.click();
  const file=await pending;
  expect(file.suggestedFilename()).toMatch(/\.(mp4|webm)$/);
  await file.saveAs(info.outputPath(file.suggestedFilename()));
  expect(await link.evaluate(async el=>{
    const response=await fetch((el as HTMLAnchorElement).href);
    return (await response.blob()).size;
  })).toBeGreaterThan(10000);
  await page.locator('#leave').click();
  expect(await page.evaluate(()=>JSON.stringify(localStorage))).toBe(saved);
  await page.locator('#continue').click();
  await expect(page.locator('#turn-status')).toHaveText('Your turn');
});
