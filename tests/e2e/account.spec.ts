import {test,expect} from '@playwright/test';

for(const mini of [true,false]){
  test('Telegram profile '+(mini?'Mini App':'browser'),async({page})=>{
    await page.route('https://telegram.org/js/**',route=>route.fulfill({contentType:'application/javascript',
      body:'window.Telegram={WebApp:{ready(){},expand(){},initData:"mini-proof"}}'}));
    await page.route('https://oauth.telegram.org/js/**',route=>route.fulfill({contentType:'application/javascript',
      body:'window.Telegram={Login:{auth(options,cb){cb({id_token:options.nonce})}}}'}));
    let signedIn=false;
    const profile={name:'@ChessPlayer',avatar:'https://t.me/i/userpic/320/sample.jpg'};
    await page.route(profile.avatar,route=>route.fulfill({path:'public/funny-chess-32.png',contentType:'image/png'}));
    await page.route('**/api/account',route=>{
      const body=route.request().postDataJSON();
      expect(body.mini).toBe(mini);
      if(body.action==='login'){
        expect(body.proof).toBe(mini?'mini-proof':'test-nonce');
        signedIn=true;
      }
      if(body.action==='logout')signedIn=false;
      return route.fulfill({json:signedIn?{profile}:{client_id:12345678,nonce:'test-nonce'}});
    });
    await page.goto(mini?'/?tg=1':'/');
    await page.getByRole('button',{name:'Sign in with Telegram'}).click();
    await expect(page.locator('#nick')).toHaveText(profile.name);
    await expect(page.locator('#portrait img')).toBeVisible();
    await page.reload();
    await expect(page.locator('#nick')).toHaveText(profile.name);
    await expect(page.locator('#portrait img')).toBeVisible();
    await page.getByRole('button',{name:'Sign out',exact:true}).click();
    await expect(page.locator('#nick')).toHaveText('Guest');
    await expect(page.locator('#new-game')).toBeVisible();
  });
}
