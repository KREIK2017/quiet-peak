import {test,expect} from '@playwright/test';

test.beforeEach(async({page})=>{
  await page.route('https://telegram.org/js/**',route=>route.fulfill({body:'',contentType:'application/javascript'}));
});

test('friend shortcut waits for confirmation and returns to menu',async({page})=>{
  const rooms:string[]=[];
  page.on('request',req=>{if(req.url().endsWith('/api/rooms'))rooms.push(req.url())});
  await page.goto('/?tg=1&mode=friend');
  await expect(page.locator('#create-room')).toHaveText('Створити кімнату');
  await expect(page.locator('#difficulty')).toBeHidden();
  await page.selectOption('#minutes','5');
  await page.click('#friend-back');
  await expect(page.locator('#difficulty')).toBeVisible();
  await expect(page.locator('#create-room')).toHaveText('Грати з другом');
  await expect(page.locator('#minutes')).toHaveValue('5');
  expect(rooms).toEqual([]);
});

test('cinema shortcut opens episode picker',async({page})=>{
  await page.goto('/?tg=1&mode=cinema');
  await expect(page.locator('#show')).toBeVisible();
  await page.click('#leave');
  await expect(page.locator('#new-game')).toBeVisible();
});
