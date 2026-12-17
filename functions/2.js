// No known successor for this legacy URL. Avoid serving the home page as HTTP 200.
const page = `<!doctype html>
<html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>ページが見つかりません｜福直フルーツ</title>
<style>
body{margin:0;background:#fcfcf7;color:#233b30;font:16px/1.9 system-ui,sans-serif}
main{max-width:34rem;margin:12vh auto;padding:0 6vw}
header{font:600 1.3rem serif;border-bottom:1px solid #bdcaba;padding-bottom:1rem}
small{display:block;margin-top:3rem;letter-spacing:.14em}
h1{font:600 clamp(1.2rem,4vw,1.7rem)/1.6 serif}
nav{display:flex;gap:1rem;flex-wrap:wrap;margin-top:2rem}
a{background:#234f39;color:white;padding:.65rem 1rem;border-radius:5px;text-decoration:none}
a:hover,a:focus{text-decoration:underline}
</style></head><body><main><header>福直フルーツ</header><small>404</small>
<h1>ページが見つかりません</h1><p>お探しのページは移動したか、掲載を終了した可能性があります。</p>
<nav><a href="/">本店トップへ</a><a href="/meguri/shop/">お買い物へ</a><a href="/meguri/articles/">果物の記事を読む</a></nav>
</main></body></html>`;
export function onRequest({request, next}) {
  if (!/^\/2\/?$/.test(new URL(request.url).pathname)) return next();
  return new Response(request.method === 'HEAD' ? null : page, {
    status: 404, headers: {'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache'}
  });
}
