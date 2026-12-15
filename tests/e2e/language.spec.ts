import {test,expect} from '@playwright/test';

test('English default and persistent Ukrainian and Russian menus',async({page})=>{
  test.setTimeout(100000);
  await page.goto('/');
  await expect(page.locator('#new-game')).toHaveText('New game');
  await page.selectOption('#minutes','5');
  for(const [code,label,watch] of [['uk','Нова партія','Переглянути'],['ru','Новая партия','Смотреть'],['en','New game','Watch']] as const){
    await page.selectOption('#language',code);
    await expect(page.locator('html')).toHaveAttribute('lang',code,{timeout:20000});
    await expect(page.locator('#new-game')).toHaveText(label);
    await expect(page.locator('#minutes')).toHaveValue('5');
    await page.click('#cinema');
    await expect(page.locator('#watch')).toHaveText(watch);
    await page.click('#leave');
  }
});
