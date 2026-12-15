import {test,expect} from '@playwright/test';

test('годинник, повторний вхід, нічия, реванш та здача', async({page,browser})=>{
  const friend=await browser.newPage({viewport:{width:390,height:844}});
  try{
    await page.goto('/');
    await page.locator('#minutes').selectOption('3');
    await page.locator('#create-room').click();
    await expect(page.locator('#invite')).toBeVisible();
    await friend.goto(await page.locator('#invite').inputValue());
    await friend.locator('#join-room').click();
    await expect(friend.locator('#clock-w')).toBeVisible();
    await expect(page.locator('#clock-w')).toContainText('2:');
    await page.locator('#menu-button').click();
    await page.locator('#resume-room').click();
    await page.locator('#draw').click();
    await friend.locator('#decline').click();
    await expect(page.locator('#draw')).toBeEnabled();
    await friend.locator('#draw').click();
    await expect(page.locator('#draw')).toHaveText('Прийняти нічию');
    await page.locator('#draw').click();
    await expect(friend.locator('#result-title')).toHaveText('Нічия');
    await page.locator('#rematch').click();
    await expect(friend.locator('#rematch')).toHaveText('Прийняти реванш');
    await friend.locator('#rematch').click();
    await expect(page.locator('#engine-level')).toHaveText('Ви граєте чорними');
    await expect(friend.locator('#turn-status')).toHaveText('Ваш хід');
    await page.locator('#resign').click();
    await page.locator('#resign-dialog button[value=resign]').click();
    await expect(friend.locator('#result-title')).toHaveText('Перемога');
    await expect(page.locator('#result-title')).toHaveText('Поразка');
  }finally{await friend.close();}
});
