import {test,expect} from '@playwright/test';
import {Chess} from 'chess.js';
import {encodeClip,highlights} from '../../src/game/highlights';

test('Telegram opens a single replay and offers to share it without a room',async({page})=>{
  test.setTimeout(80000);
  const game=new Chess();
  const moves=['e4','d5','exd5','Qxd5'].map(m=>game.move(m));
  const clips=highlights(moves,{4:{exit:'judgement'}});
  const code=encodeClip({clips,color:'b',theme:'blue'},clips[0]!);
  const requests:string[]=[];
  page.on('request',req=>{if(req.url().includes('/api/rooms'))requests.push(req.url())});
  await page.route('https://telegram.org/js/**',route=>route.fulfill({
    contentType:'application/javascript',
    body:`window.Telegram={WebApp:{
      ready(){document.body.dataset.ready='yes'},expand(){},isVersionAtLeast(){return true},
      openTelegramLink(url){document.body.dataset.dialog=url}
    }}`
  }));
  await page.goto('/?lang=uk&tgWebAppStartParam=clip_'+code);
  await expect(page.locator('body')).toHaveAttribute('data-ready','yes');
  await expect(page.locator('#clip option')).toHaveCount(1);
  await expect(page.locator('#clip option')).toContainText('2… Qxd5');
  await expect(page.locator('#lobby')).toBeHidden();
  expect(await page.locator('body').getAttribute('data-dialog')).toBeNull();
  await page.locator('#telegram-clip').click();
  const dialog=new URL((await page.locator('body').getAttribute('data-dialog'))!);
  expect(dialog.origin+dialog.pathname).toBe('https://t.me/share/url');
  expect(dialog.searchParams.get('url')).toBe('https://t.me/FunnyChessGameBot?startapp=clip_'+code);
  expect(dialog.searchParams.get('text')).toContain('2… Qxd5');
  await page.locator('#leave').click();
  await page.locator('#leave').click();
  await page.reload();
  await expect(page.locator('#new-game')).toBeVisible();
  expect(new URL(page.url()).searchParams.get('tgWebAppStartParam')).toBeNull();
  expect(requests).toEqual([]);
});
