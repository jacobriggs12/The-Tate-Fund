const GA_ID = 'G-X8E30QYES2';

export function loadAnalytics() {
  window.dataLayer = window.dataLayer || [];
  // gtag needs the real arguments object
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID);

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.append(script);
}
