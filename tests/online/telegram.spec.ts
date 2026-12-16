import {test,expect} from '@playwright/test';

test('Telegram передає запрошення до кімнати, але не ключ місця',async({browser,page,baseURL})=>{
  const guest=await browser.newPage({viewport:{width:390,height:844}});
  try{
    for(const p of [page,guest])await p.route('https://telegram.org/js/**',route=>route.fulfill({
      contentType:'application/javascript',body:`window.Telegram={WebApp:{
        ready(){document.body.dataset.ready='yes'},expand(){},isVersionAtLeast(){return true},
        openTelegramLink(url){document.body.dataset.share=url}
      }}`
    }));
    await page.goto('/?tg=1&lang=uk');
    await expect(page.locator('body')).toHaveAttribute('data-ready','yes');
    await page.locator('#create-room').click();
    await expect(page.locator('#invite')).toBeVisible();
    const id=new URL(page.url()).searchParams.get('room');
    const link='https://t.me/FunnyChessGameBot?startapp=room_'+id;
    await expect(page.locator('#invite')).toHaveValue(link);
    await page.locator('#share-telegram').click();
    const url=new URL((await page.locator('body').getAttribute('data-share'))!);
    expect(url.searchParams.get('url')).toBe(link);
    await guest.goto(baseURL+'/?lang=uk&tgWebAppStartParam=room_'+id);
    await guest.locator('#join-room').click();
    await expect(page.locator('.opponent strong')).toHaveText('Друг у грі');
    await expect(guest.locator('#turn-status')).toHaveText('Хід друга');
  }finally{await guest.close();}
});
