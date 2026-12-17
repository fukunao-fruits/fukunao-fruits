// Retired shipping guide. Leave the checkout guide's indexing policy intact.
export function onRequest({request, next}) {
  if (!/^\/delivery\/?$/.test(new URL(request.url).pathname)) return next();
  if (!['GET', 'HEAD'].includes(request.method)) return new Response(null, {status: 405, headers: {Allow: 'GET, HEAD'}});
  return new Response(null, {status: 301, headers: {Location: '/checkout/guide/delivery'}});
}
