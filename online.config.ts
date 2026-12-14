import {defineConfig} from '@playwright/test';
export default defineConfig({
  testDir:'./tests/online',timeout:150000,expect:{timeout:20000},
  use:{baseURL:'http://127.0.0.1:8787',viewport:{width:1080,height:620}},
  webServer:{command:'npm run dev:online',port:8787,reuseExistingServer:true,timeout:180000}
});
