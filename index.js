export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    
    // توجيه كل الطلبات إلى تليجرام ويب الرسمي
    const targetUrl = 'https://web.telegram.org' + url.pathname + url.search;
    
    let newRequest = new Request(targetUrl, request);
    
    // إضافة رؤوس لجعله يبدو كمتصفح حقيقي وتجاوز الحماية
    newRequest.headers.set('Origin', 'https://web.telegram.org');
    newRequest.headers.set('Referer', 'https://web.telegram.org/');
    
    let response = await fetch(newRequest);
    
    // تعديل الاستجابة للسماح بالعرض داخل تطبيقك (تجاوز X-Frame-Options)
    let newResponse = new Response(response.body, response);
    newResponse.headers.set('Access-Control-Allow-Origin', '*');
    newResponse.headers.delete('X-Frame-Options');
    newResponse.headers.delete('Content-Security-Policy');
    
    return newResponse;
  }
};
