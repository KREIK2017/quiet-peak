import {test,expect} from '@playwright/test';

test('експорт PNG з дошки, кінотеатру і після мату, окремий PGN',async({page},info)=>{
  test.setTimeout(120000);
  await page.emulateMedia({reducedMotion:'reduce'});
  const telegram=info.project.name==='mobile';
  const url=telegram?'/?tg=1&lang=uk':'/?lang=uk';
  await page.route('https://telegram.org/js/**',route=>route.fulfill({contentType:'application/javascript',body:''}));
  await page.goto(url);
  const png=async(selector:string,kind:string)=>{
    const download=page.waitForEvent('download');
    await page.locator(selector).click();
    if(telegram)await page.locator('.snapshot-preview a').click();
    const file=await download;
    expect(file.suggestedFilename()).toMatch(/\.png$/);
    await file.saveAs(info.outputPath(kind+'.png'));
    if(telegram)await page.locator('.snapshot-preview').getByText('Закрити').click();
  };
  await page.locator('#new-game').click();
  await png('#snapshot','board');
  await page.locator('#menu-button').click();
  await page.locator('#cinema').click();
  await page.locator('#show').selectOption('balloon');
  await png('.cinema [data-snapshot]','balloon');
  await page.locator('#leave').click();
  await page.evaluate(()=>localStorage.setItem('quiet-peak-game-v1',JSON.stringify({
    version:1,playerColor:'w',theme:'sunset',moves:['f2f3','e7e5','g2g4','d8h4'],difficulty:'student'
  })));
  await page.reload();
  await page.locator('#continue').click();
  await expect(page.locator('#result-title')).toHaveText('Поразка');
  await png('#save-png','final');
  const download=page.waitForEvent('download');
  await page.locator('#save-pgn').click();
  expect((await download).suggestedFilename()).toMatch(/\.pgn$/);
});
