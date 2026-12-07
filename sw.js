/* ATOM-Table · 首屏 502 自愈 + 静态资源缓存
 *
 * 背景：发布站点位于 workbuddy.host 的边缘网关（openresty / X-Cube）之后。
 * 浏览器首次进入（新连接、无会话 cookie）时，网关偶发直接回 502
 * 「当前无法处理此请求」，手动刷新即恢复——说明是网关侧首包/路由未就绪，
 * 不是站点内容问题。这类 502 由网关生成，页面内脚本根本没有机会运行，
 * 因此只有 Service Worker 能在「文档请求」这一层做补救：
 *
 *   1) 导航请求（HTML）：网络优先；遇 5xx 或网络异常，自动重试 2 次
 *      （间隔递增），等价于用户手动刷新，但无需用户操作。
 *   2) 同源静态资源（CSS/JS/字体/图片）：网络优先并写入缓存，
 *      网络失败（含 5xx）时回退到缓存副本，保证页面样式不会因网关抖动丢失。
 *   3) 跨域请求、非 GET 请求一律不干预。
 *
 * 注意：Service Worker 首次安装前的那一次导航无法被拦截，
 * 所以「装了 SW 之前的那一次首访」仍是平台侧行为；安装后自动生效。
 */
var STATIC_CACHE = 'atom-static-v1';
var NAV_RETRY = 2;          // 导航额外重试次数
var NAV_TIMEOUT = 12000;    // 单次导航超时（毫秒）

self.addEventListener('install', function (e) {
  self.skipWaiting();
});

self.addEventListener('activate', function (e) {
  e.waitUntil((async function () {
    var keys = await caches.keys();
    await Promise.all(keys.map(function (k) {
      return k === STATIC_CACHE ? null : caches.delete(k);
    }));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;

  var url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (url.origin !== self.location.origin) return; // 外链不干预
  if (url.pathname.indexOf('/sw.js') >= 0) return;

  var isDoc = req.mode === 'navigate' ||
    (req.headers.get('accept') || '').indexOf('text/html') >= 0;

  if (isDoc) {
    event.respondWith(navigateWithRetry(req));
    return;
  }

  if (/\.(css|js|mjs|woff2?|ttf|otf|png|jpe?g|webp|svg|ico|gif)$/i.test(url.pathname)) {
    event.respondWith(assetStrategy(req));
  }
});

function sleep(ms) {
  return new Promise(function (r) { setTimeout(r, ms); });
}

async function fetchWithTimeout(req, ms) {
  var ctrl = new AbortController();
  var timer = setTimeout(function () { ctrl.abort(); }, ms);
  try {
    return await fetch(req, { cache: 'no-store', signal: ctrl.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function navigateWithRetry(req) {
  var lastErr = null;
  for (var attempt = 0; attempt <= NAV_RETRY; attempt++) {
    try {
      var resp = await fetchWithTimeout(req, NAV_TIMEOUT);
      // 5xx 视为网关抖动，重试；4xx（403 口令缺失等）是确定结果，直接返回
      if (resp.status >= 500 && attempt < NAV_RETRY) {
        lastErr = new Error('HTTP ' + resp.status);
        await sleep(400 * (attempt + 1));
        continue;
      }
      return resp;
    } catch (err) {
      lastErr = err;
      if (attempt < NAV_RETRY) await sleep(400 * (attempt + 1));
    }
  }
  // 重试耗尽：把最后一次响应/错误交回浏览器，避免吞掉真实错误
  if (lastErr && lastErr.message && lastErr.message.indexOf('HTTP ') === 0) {
    try { return await fetch(req); } catch (e) { /* fallthrough */ }
  }
  throw lastErr || new Error('navigation failed');
}

async function assetStrategy(req) {
  var cache = await caches.open(STATIC_CACHE);
  try {
    var resp = await fetchWithTimeout(req, 8000);
    if (resp && resp.ok && resp.type === 'basic') {
      cache.put(req, resp.clone());
    }
    if (resp) return resp;
  } catch (err) { /* 落到缓存 */ }

  var hit = await cache.match(req, { ignoreSearch: true });
  if (hit) return hit;
  return new Response('', { status: 504, statusText: 'offline' });
}
