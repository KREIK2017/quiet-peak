import {test,expect,type Page} from '@playwright/test';

async function tap(page:Page,square:string){
  const box=(await page.locator('#chess-canvas').boundingBox())!;
  const z=4.5-Number(square[1]),y=.2;
  const depth=14.5/Math.min(1,box.width/box.height)-z*Math.sin(.35)-y*Math.cos(.35);
  const unit=box.height/(2*depth*Math.tan(39*Math.PI/360));
  await page.mouse.click(box.x+box.width/2+(square.charCodeAt(0)-100.5)*unit,
    box.y+box.height/2+(z*Math.cos(.35)-y*Math.sin(.35))*unit);
}

test('Two on one device, skip, undo and separate saves',async({page})=>{
  test.setTimeout(110000);
  await page.goto('/');
  await page.click('#new-game');
  await page.click('#menu-button');
  const ai=await page.evaluate(()=>localStorage.getItem('quiet-peak-game-v1'));
  await page.click('#pair');
  await expect(page.locator('#hint')).toBeHidden();
  await page.click('#camera');
  for(const [from,to,side] of [['e2','e4','Black'],['d7','d5','White'],['e4','d5','Black']] as const){
    await tap(page,from);
    await expect(page.locator('#announcer')).toContainText(from);
    await tap(page,to);
    if(from==='e4')await page.click('#skip-scene',{timeout:5000});
    await expect(page.locator('#turn-status')).toHaveText(side+' to move',{timeout:8000});
  }
  await expect(page.locator('#last-status')).toContainText('exd5');
  await page.click('#undo');
  await expect(page.locator('#last-status')).toContainText('d5');
  await page.click('.game-panel .preferences');
  await page.selectOption('#motion','off');
  await expect(page.locator('#finales')).toBeDisabled();
  await page.locator('#effects-sound').uncheck();
  await page.click('.preferences-panel button');
  await page.reload();
  await page.click('#menu .preferences');
  await expect(page.locator('#motion')).toHaveValue('off');
  await expect(page.locator('#effects-sound')).not.toBeChecked();
  await page.click('.preferences-panel button');
  await page.click('#resume-pair');
  await page.click('#camera');
  await tap(page,'e4');
  await tap(page,'d5');
  await expect(page.locator('#last-status')).toContainText('exd5',{timeout:2500});
  await expect(page.locator('#skip-scene')).toBeHidden();
  expect(await page.evaluate(()=>localStorage.getItem('quiet-peak-game-v1'))).toEqual(ai);
});
