// Editorial Pins only. Keep product feeds, stock and checkout independent.
const origin='https://fukunaofruits.com';
const slug='p-ab2cc7760e054264ae481c29dd9939b4';
const page='/lp/'+slug+'/';
const image='images/a52856adbdcdd7a9840cff806cd054e22a4bc90376b23d26ec4c0e5365b3b356.jpg';
const title='ひと房、サクッ。佐賀県産レッドウィンクと冬の朝ごはん';
const description='【販売準備中】佐賀県産レッドウィンクの食感を楽しむ冬の朝ごはん。無糖ヨーグルトにひと房ずつのせてみませんか。写真は2026年1月の入荷例です。';
async function story(){
  const upstream='https://fukunao-free-lp-publisher.ttta-fuku.workers.dev'+page;
  const res=await fetch(upstream,{redirect:'manual',cache:'no-store'});
  if(res.status===404||res.status===410)return '';
  if(!res.ok)throw Error('article unavailable');
  const html=await res.text();
  if(!html.includes('<title>'+title+' |') || !html.includes('販売準備中｜現在、ご注文・ご予約は受け付けていません。') ||
    !html.includes('name="robots" content="index,follow"') ||
    !html.includes('de42a02a76176590955d542389b8aa9d2b8ff808f463c8a0687a6201dd94fc81.webp'))return '';
  const photo=await fetch(upstream+image,{method:'HEAD',redirect:'manual'});
  if(!photo.ok || !photo.headers.get('content-type')?.startsWith('image/jpeg'))throw Error('photo unavailable');
  return '<item><guid isPermaLink="false">flp_'+slug.slice(2)+'</guid><title>'+title+'</title>'+
    '<link>'+origin+page+'?utm_source=pinterest&amp;utm_medium=social</link><description>'+description+'</description>'+
    '<media:content url="'+origin+page+image+'" medium="image" type="image/jpeg" width="360" height="640"/></item>';
}
export async function onRequest({request}){
  if(!['GET','HEAD'].includes(request.method))return new Response(null,{status:405});
  try{
    const item=await story();
    const xml='<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:media="http://search.yahoo.com/mrss/"><channel>'+
      '<title>福直くだもの巡り｜旬の果物の読みもの</title><link>'+origin+'/meguri/</link><description>福直フルーツの果物の楽しみ方</description>'+item+'</channel></rss>';
    return new Response(request.method==='HEAD'?null:xml,{headers:{'Content-Type':'application/rss+xml; charset=utf-8','Cache-Control':'no-store'}});
  }catch{return new Response(null,{status:503,headers:{'Cache-Control':'no-store'}});}
}
