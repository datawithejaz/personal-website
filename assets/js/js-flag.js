// Runs in <head> before paint: marks the page as JS-enabled so the scroll
// reveal styles apply. Kept in its own file because the CSP blocks inline scripts.
document.documentElement.classList.add('js');
