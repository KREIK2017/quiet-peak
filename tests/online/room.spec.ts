import {test,expect,type Page} from '@playwright/test';

async function clickSquare(page:Page,square:string){
  const box=(await page.locator('#chess-canvas').boundingBox())!;
  const z=4.5-Number(square[1]), y=.2;
  const depth=14.5-z*Math.sin(.35)-y*Math.cos(.35);
  const unit=box.height/(2*depth*Math.tan(39*Math.PI/360));
  await page.mouse.click(box.x+box.width/2+(square.charCodeAt(0)-100.5)*unit,
    box.y+box.height/2+(z*Math.cos(.35)-y*Math.sin(.35))*unit);
}

test('дві незалежні сесії, взяття, повторний вхід та захист місць',async({page,browser,baseURL})=>{
  const friend=await browser.newPage({viewport:{width:1080,height:620}});
  const errors:string[]=[];
  for(const p of [friend,page]){
    await p.emulateMedia({reducedMotion:'reduce'});
    p.on('pageerror',e=>errors.push(e.message));
  }
  await page.goto('/');
  await page.locator('#color').selectOption('b');
  await page.locator('#create-room').click();
  await expect(page.locator('#invite')).toBeVisible();
  const link=await page.locator('#invite').inputValue();
  expect(link.startsWith(baseURL+'/?room=')).toBe(true);
  await friend.goto(link);
  await friend.locator('#join-room').click();
  await expect(friend.locator('#turn-status')).toHaveText('Your turn');
  await expect(page.locator('#turn-status')).toHaveText('Friend’s turn');
  for(const p of [friend,page])await p.locator('#camera').click();
  for(const [p,from,to,san] of [[friend,'e2','e4','e4'],[page,'d7','d5','d5'],[friend,'e4','d5','exd5']] as const){
    await clickSquare(p,from);
    await expect(p.locator('#announcer')).toContainText(from);
    await clickSquare(p,to);
    for(const player of [friend,page])await expect(player.locator('#last-status')).toContainText(san);
  }
  await friend.reload();
  await expect(friend.locator('#last-status')).toContainText('exd5');
  await expect(friend.locator('#turn-status')).toHaveText('Friend’s turn');
  await expect(page.locator('#turn-status')).toHaveText('Your turn');
  await expect(page.locator('#moves')).toHaveText((await friend.locator('#moves').textContent())!);
  expect(await friend.evaluate(()=>localStorage.getItem('quiet-peak-game-v1'))).toBeNull();
  await page.locator('#resign').click();
  await page.locator('#resign-dialog button[value=resign]').click();
  await expect(friend.locator('#result-title')).toHaveText('Victory');
  await expect(page.locator('#result-title')).toHaveText('Defeat');
  for(const player of [friend,page])await player.locator('#highlights').click();
  const recorded=await page.locator('#clip option').allTextContents();
  expect(recorded).toHaveLength(1);
  expect(recorded[0]).toContain('2. exd5');
  expect(await friend.locator('#clip option').allTextContents()).toEqual(recorded);
  const archive=await friend.evaluate(()=>localStorage.getItem('funny-chess-last-highlights-v1'));
  expect(archive).not.toContain(new URL(link).searchParams.get('room'));
  expect(JSON.parse(archive!).notes[3].exit).toEqual(expect.any(String));
  await page.context().grantPermissions(['clipboard-write','clipboard-read']);
  await page.locator('#copy-clip').click();
  const shared=new URL(await page.evaluate(()=>navigator.clipboard.readText()));
  expect(shared.search).toBe('');
  expect(shared.hash).toMatch(/^#clip=[a-zA-Z0-9_-]+$/);
  for(const player of [friend,page])await player.locator('#leave').click();
  await page.locator('#rematch').click();
  await expect(page.locator('#highlights')).toBeDisabled();
  await friend.locator('#rematch').click();
  await expect(friend.locator('#turn-status')).toHaveText('Friend’s turn');
  await expect(page.locator('#moves span')).toHaveCount(0);
  await friend.close();
  const third=await browser.newPage({viewport:{width:390,height:844}});
  await third.goto(link);
  await third.locator('#join-room').click();
  await expect(third.locator('#lobby-note')).toContainText('taken');
  await third.close();
  expect(errors).toEqual([]);
});
