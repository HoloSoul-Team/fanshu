// Only send an allowlisted campaign name to the App Store. No storage, cookies or tracking requests.
(() => {
  const source = new URLSearchParams(location.search).get('utm_source')?.trim().toLowerCase();
  const host = document.referrer ? new URL(document.referrer).hostname : '';
  const origin = value => {
    if (value === 'chatgpt' || /(^|\.)chatgpt\.com$/.test(value)) return 'chatgpt';
    if (value === 'doubao' || /(^|\.)doubao\.com$/.test(value)) return 'doubao';
    if (value === 'google' || /^(www\.)?google\.(com|com\.hk|com\.tw|co\.jp|co\.uk|com\.sg|ca|de|fr|com\.au)$/.test(value)) return 'google';
    if (value === 'bing' || /(^|\.)bing\.com$/.test(value)) return 'bing';
    if (value === 'baidu' || /(^|\.)baidu\.com$/.test(value)) return 'baidu';
    if (value === 'toutiao' || /(^|\.)toutiao\.com$/.test(value)) return 'toutiao';
  };
  const via = origin(source) || origin(host);
  if (!via) return;
  for (const link of document.querySelectorAll('a[data-store],a[data-page]')) {
    const url = new URL(link.href);
    if (link.hasAttribute('data-store')) {
      url.searchParams.set('ct', 'web_' + via + '_' + document.documentElement.lang.slice(0, 2));
    } else if (url.origin === location.origin) {
      url.searchParams.set('utm_source', via);
    }
    link.href = url.href;
  }
})();
