import { defineConfig, type ViteDevServer } from 'vite';

// The two static Vite servers have no account storage. Production and
// wrangler dev serve the real account endpoint directly from the Worker.
function guestPreview({middlewares}:Pick<ViteDevServer,'middlewares'>){
  middlewares.use('/api/account',(_req,res)=>{
    res.writeHead(200,{'Content-Type':'application/json','Cache-Control':'no-store'});
    res.end(JSON.stringify({guestOnly:true}));
  });
}

export default defineConfig({
  base: './',
  plugins: [{name:'guest-preview',configureServer:guestPreview,configurePreviewServer:guestPreview}],
  server: { host: '127.0.0.1' },
  preview: { host: '127.0.0.1' },
});
