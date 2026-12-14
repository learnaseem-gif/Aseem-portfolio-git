// Serves the page and images bundled into the script.
// shortcut: bundled instead of Workers static assets because asset uploads failed
// from the deploy environment; switch to an "assets" block if deploying from a normal machine.
import html from './index.html';
import aseem from './assets/aseem.webp';
import chain from './assets/bagga-chain-portrait.jpg';
import bmw from './assets/mw-bmw-x5.webp';
import ram from './assets/mw-ram.webp';
import product from './assets/product-chain.webp';
import rapid from './assets/rapid-movers-cover.jpg';
import poster from './assets/website-walkthrough-poster.webp';

const files = {
  '/assets/aseem.webp': aseem,
  '/assets/bagga-chain-portrait.jpg': chain,
  '/assets/mw-bmw-x5.webp': bmw,
  '/assets/mw-ram.webp': ram,
  '/assets/product-chain.webp': product,
  '/assets/rapid-movers-cover.jpg': rapid,
  '/assets/website-walkthrough-poster.webp': poster,
};
// Videos are too big for a Worker bundle; served from the public GitHub repo via jsDelivr.
const VIDEO_CDN = 'https://cdn.jsdelivr.net/gh/learnaseem-gif/Aseem-portfolio-git@1b1ffd08fd112a782d3a1931bbdb5676195a1299/portfolio';

export default {
  fetch(req) {
    const { pathname } = new URL(req.url);
    if (pathname === '/' || pathname === '/index.html')
      return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8' } });
    if (files[pathname])
      return new Response(files[pathname], {
        headers: {
          'content-type': pathname.endsWith('.jpg') ? 'image/jpeg' : 'image/webp',
          'cache-control': 'public, max-age=86400',
        },
      });
    if (pathname.startsWith('/assets/') && pathname.endsWith('.mp4'))
      return Response.redirect(VIDEO_CDN + pathname, 302);
    return new Response('Not found', { status: 404 });
  },
};
