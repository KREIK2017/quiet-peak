import { test,expect } from '@playwright/test';

test('персональні сцени запускаються з меню, повторюються й повертають до гри',async({page},info)=>{
  test.setTimeout(180000);
  const errors:string[]=[];
  page.on('pageerror',error=>errors.push(error.message));
  await page.goto('/');
  await page.locator('#cinema').click();
  const show=page.locator('#show'),cast=page.locator('#cast'),role=page.locator('#role');
  const watch=page.locator('#watch');
  await show.selectOption('emotions');
  await role.selectOption('k');
  await show.selectOption('shield');
  await expect(role).toHaveValue('q');
  await expect(role.locator('option[value="k"]')).toBeDisabled();
  const scenes=[
    ['shield','q'],['whistle','r'],['charge','n'],['gallop','b'],['slap','p'],
    ['judgement','q'],['judgement','p'],['disbelief',null],['jump',null]
  ] as const;
  for(const [i,[scene,piece]] of scenes.entries()){
    await show.selectOption(scene);
    await cast.selectOption((i+(info.project.name==='mobile'?1:0))%2?'w':'b');
    if(piece)await role.selectOption(piece);
    else await expect(role).toBeHidden();
    await watch.click();
    await expect(watch).toBeEnabled({timeout:16000});
    await expect(page.locator('.film-note')).toHaveText('Playback finished.');
    expect(errors).toEqual([]);
  }
  await watch.click();
  await expect(watch).toBeEnabled({timeout:16000});
  await page.locator('#leave').click();
  await page.locator('#new-game').click();
  await expect(page.locator('#turn-status')).toHaveText('Your turn');
  expect(errors).toEqual([]);
});

test('Кінотеатр записує сцену без зміни партії',async({page},info)=>{
  test.setTimeout(210000);
  await page.goto('/');
  await page.locator('#new-game').click();
  await page.locator('#menu-button').click();
  const saved=await page.evaluate(()=>JSON.stringify(localStorage));
  await page.locator('#cinema').click();
  await expect(page.locator('#show option')).toHaveCount(21);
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
