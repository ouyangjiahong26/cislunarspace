/**
 * Client-side <script> blocks injected into the HTML <head>.
 *
 * These are VuePress head entries, not Vue components. Each script runs
 * in the visitor's browser at page load.
 */

type HeadScript = ['script', Record<string, string>, string];

/** Baidu Analytics tracking snippet. */
function baiduAnalyticsScript(): HeadScript {
  const id = process.env.BAIDU_ANALYTICS_ID || '2675818a983a3131404cee835018f016';
  return [
    'script',
    {},
    `
    var _hmt = _hmt || [];
    (function() {
      var hm = document.createElement("script");
      hm.src = "https://hm.baidu.com/hm.js?${id}";
      var s = document.getElementsByTagName("script")[0];
      s.parentNode.insertBefore(hm, s);
    })();
  `,
  ];
}

const CLARITY_PROJECT_ID = 'zwje03lzr9';

/**
 * Microsoft Clarity 会话回放与热力图脚本。
 *
 * 等页面 load 后在空闲时段异步插入，并以 fetchPriority="low" 降低优先级，
 * 避免与首屏字体、样式争带宽。环境变量 CLARITY_ID 显式留空时关闭。
 */
function clarityAnalyticsScript(): HeadScript | null {
  const id = process.env.CLARITY_ID ?? CLARITY_PROJECT_ID;
  if (!id) return null;
  return [
    'script',
    {},
    `
    (function() {
      window.addEventListener("load", function() {
        var schedule = window.requestIdleCallback || function(fn) { setTimeout(fn, 1); };
        schedule(function() {
          (function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.fetchPriority="low";
            t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", ${JSON.stringify(id)});
        }, { timeout: 3000 });
      }, { once: true });
    })();
  `,
  ];
}

/**
 * All client-side head scripts.
 *
 * 用函数而不是模块级常量导出，确保 config.ts 先执行 dotenv.config()，
 * 再让脚本读取环境变量。
 */
export function buildHeadScripts(): HeadScript[] {
  return [
    baiduAnalyticsScript(),
    clarityAnalyticsScript(),
    // Google Analytics loaded via googleAnalyticsPlugin, no manual script needed
  ].filter((script): script is HeadScript => script !== null);
}
