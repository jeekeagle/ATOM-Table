/* ATOM-Table · Service Worker 注册（首屏 502 自愈）
 * 见 sw.js 顶部说明。注册失败不影响页面正常使用。
 */
(function () {
  if (!('serviceWorker' in navigator)) return;
  if (location.protocol !== 'https:' && location.hostname !== 'localhost') return;
  var run = function () {
    navigator.serviceWorker.register('sw.js', { scope: './' }).catch(function () { /* 忽略 */ });
  };
  if (document.readyState === 'complete') run();
  else window.addEventListener('load', run, { once: true });
})();