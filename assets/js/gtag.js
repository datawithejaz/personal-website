/**
 * gtag.js: GA4 configuration (externalised for CSP compliance).
 * Analytics only runs on the live domain, so local previews and test runs
 * never send page views to the real property.
 */
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
if (location.hostname !== 'datawithejaz.com' && location.hostname !== 'www.datawithejaz.com') {
  window['ga-disable-G-WT18W4WQLE'] = true;
}
gtag('js', new Date());
gtag('config', 'G-WT18W4WQLE');
