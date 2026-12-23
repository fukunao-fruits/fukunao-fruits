// Scope the public ownership file to this host, including both /lp/ and /meguri/.
import {proxy} from './_lib/meguri-proxy.js';
export function onRequest({request}) {
  if (new URL(request.url).search) return new Response(null,{status:404});
  return proxy(new Request(new URL('/meguri/indexnow.txt',request.url),{method:request.method}));
}
