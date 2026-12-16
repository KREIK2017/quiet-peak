import {test, expect} from '@playwright/test';

test('watch and share the selected moment without changing the saved game',async({page,browser})=>{
  test.setTimeout(120000);
  const errors:string[]=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.emulateMedia({reducedMotion:'reduce'});
  const key='quiet-peak-game-v1-pair';
  await page.addInitScript(key=>{
    if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify({
      version:1,playerColor:'w',theme:'sunset',difficulty:'student',
      moves:['e2e4','e7e5','d1h5','b8c6','f1c4','g8f6','h5f7'],notes:{7:{exit:'judgement'}}
    }));
    Object.defineProperty(navigator,'clipboard',{value:{writeText:(s:string)=>{document.body.dataset.copied=s}}});
  },key);
  await page.goto('/?lang=uk');
  await page.locator('#resume-pair').click();
  await expect(page.locator('#result-title')).toBeVisible();
  const saved=await page.evaluate(key=>localStorage.getItem(key),key);
  await page.locator('#highlights').click();
  const clips=page.locator('#clip');
  await expect(clips.locator('option')).toHaveCount(2);
  await expect(clips.locator('option').first()).toContainText('4. Qxf7#');
  await clips.selectOption('1');
  await expect(clips.locator(':checked')).toContainText('Небесна кара');
  const canvas=page.locator('#chess-canvas');
  for(const [ratio,w,h] of [['1:1','960','960'],['16:9','1280','720'],['9:16','720','1280']] as const){
    await page.locator('#format').selectOption(ratio);
    await expect(canvas).toHaveAttribute('width',w);
    await expect(canvas).toHaveAttribute('height',h);
  }
  await page.locator('#watch').click();
  await page.locator('#leave').filter({hasText:'Зупинити'}).click();
  await expect(page.locator('#watch')).toBeEnabled();
  await expect(page.locator('#clip')).toHaveValue('1');
  await page.locator('#record').click();
  await page.locator('#leave').filter({hasText:'Скасувати'}).click();
  await expect(page.locator('#watch')).toBeEnabled({timeout:30000});
  await expect(page.locator('#download')).toBeHidden();
  await page.locator('#watch').click();
  await expect(page.locator('#watch')).toBeEnabled({timeout:30000});
  await expect(page.locator('.film-note')).toHaveText('Показ завершено.');
  await page.locator('#copy-clip').click();
  const url=await page.locator('body').getAttribute('data-copied');
  expect(url).toMatch(/^http:\/\/127\.0\.0\.1:\d+\/#clip=[\w-]+$/);
  await page.locator('#leave').click();
  await expect(page.locator('#result-title')).toBeVisible();
  expect(await page.evaluate(key=>localStorage.getItem(key),key)).toBe(saved);
  await page.locator('#result-menu').click();
  await page.reload();
  await page.locator('#cinema').click();
  await page.locator('#last-reel').click();
  await expect(clips.locator('option')).toHaveCount(2);
  const friend=await browser.newPage();
  try{
    friend.on('pageerror',e=>errors.push(e.message));
    await friend.goto(url!);
    await expect(friend.locator('#clip option')).toHaveCount(1);
    await expect(friend.locator('#clip option')).toContainText('4. Qxf7#');
    await expect(friend.locator('#clip option')).toContainText('Divine judgement');
    await expect(friend.locator('#watch')).toBeEnabled();
    await friend.locator('#leave').click();
    await expect(friend.locator('#last-reel')).toBeHidden();
    await friend.locator('#leave').click();
    await expect(friend.locator('#new-game')).toBeVisible();
    expect(await friend.evaluate(key=>localStorage.getItem(key),key)).toBeNull();
    expect(new URL(friend.url()).hash).toBe('');
  }finally{await friend.close()}
  expect(errors).toEqual([]);
});

test('download a square replay using the browser recorder without WebCodecs',async({page},info)=>{
  test.setTimeout(150000);
  const position='rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
  const moment=btoa([position,'e2e4','move','','','w','sunset'].join('|')).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');
  await page.addInitScript(()=>Object.defineProperty(window,'VideoEncoder',{value:undefined}));
  await page.goto('/#clip='+moment);
  await expect(page.locator('#clip option')).toContainText('1. e4');
  await page.locator('#format').selectOption('1:1');
  await page.locator('#record').click();
  await expect(page.locator('.film-note')).toContainText('Preparing video',{timeout:45000});
  const link=page.locator('#download');
  await expect(link).toBeVisible({timeout:95000});
  const wait=page.waitForEvent('download');
  await link.click();
  const file=await wait;
  expect(file.suggestedFilename()).toMatch(/e2e4-move-\d+\.(mp4|webm)$/);
  await file.saveAs(info.outputPath(file.suggestedFilename()));
  const metadata=await link.evaluate(async link=>{
    const player=document.createElement('video');
    player.src=(link as HTMLAnchorElement).href;
    await new Promise<void>((resolve,reject)=>{
      player.onloadedmetadata=()=>resolve();
      player.onerror=()=>reject(Error('Unreadable video file'));
    });
    return [player.videoWidth,player.videoHeight];
  });
  expect(metadata).toEqual([960,960]);
  await page.locator('#leave').click();
  await expect(page.locator('#show')).toBeVisible();
});
