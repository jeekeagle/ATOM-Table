/* ATOM-Table · 站内链接 sharecode 透传
 *
 * 背景：workbuddy.host 的发布站点需要 ?sharecode=xxx 才能访问。若站内跳转的
 * 链接（如 work.html?id=zhengjian）不带 sharecode，用户在站内点击能靠 cookie
 * 进入，但一旦新开标签、复制链接或转发出去，就会 403「链接不完整」。
 *
 * 方案：记住首次带进来的 sharecode（URL 参数或已有 cookie），并把它自动补到
 * 所有站内相对链接上。这样任何页面无论被直接打开还是站内跳转，链接都完整。
 */
(function () {
  var KEY = 'atom_sharecode';

  function readCookie(name) {
    var m = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
    return m ? decodeURIComponent(m[1]) : '';
  }

  // 1) 取当前 sharecode：优先 URL 参数，其次上次记住的
  var current = '';
  try {
    current = new URLSearchParams(location.search).get('sharecode') || '';
  } catch (e) {
    var m = location.search.match(/[?&]sharecode=([^&]*)/);
    current = m ? decodeURIComponent(m[1]) : '';
  }
  if (!current) current = readCookie(KEY);
  if (!current) return; // 本地 file:// 或非发布环境，无需处理

  try {
    localStorage.setItem(KEY, current);
  } catch (e) { /* 隐私模式下忽略 */ }

  // 2) 给站内相对链接补 sharecode（外链、锚点、mailto 等一律不动）
  function isInternal(href) {
    if (!href) return false;
    if (/^(https?:)?\/\//i.test(href)) return false;
    if (/^(mailto:|tel:|javascript:|data:|#)/i.test(href)) return false;
    return true;
  }

  function withSharecode(href) {
    if (!isInternal(href)) return href;
    if (/[?&]sharecode=/i.test(href)) return href;
    var hash = '';
    var i = href.indexOf('#');
    if (i >= 0) {
      hash = href.slice(i);
      href = href.slice(0, i);
    }
    var sep = href.indexOf('?') >= 0 ? '&' : '?';
    return href + sep + 'sharecode=' + encodeURIComponent(current) + hash;
  }

  function patchAnchor(a) {
    if (!a || a.dataset.scDone === '1') return;
    var raw = a.getAttribute('href');
    if (!raw || !isInternal(raw)) return;
    var next = withSharecode(raw);
    if (next !== raw) a.setAttribute('href', next);
    a.dataset.scDone = '1';
  }

  function patchAll(root) {
    (root || document).querySelectorAll('a[href]').forEach(patchAnchor);
  }

  // 3) 首次解析后补一遍
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { patchAll(); });
  } else {
    patchAll();
  }

  // 4) 动态渲染出来的卡片（作品/技能/风格列表）在插入后也要补
  if (window.MutationObserver) {
    new MutationObserver(function (records) {
      records.forEach(function (r) {
        Array.prototype.forEach.call(r.addedNodes, function (n) {
          if (n.nodeType !== 1) return;
          if (n.tagName === 'A') patchAnchor(n);
          else if (n.querySelectorAll) n.querySelectorAll('a[href]').forEach(patchAnchor);
        });
      });
    }).observe(document.documentElement, { childList: true, subtree: true });
  }

  // 5) 暴露给渲染函数，可在生成 HTML 时直接调用
  window.atomShareLink = withSharecode;
})();
