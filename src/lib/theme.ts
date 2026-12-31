import { THEME_COLORS, THEME_STORAGE_KEY, type ThemeName } from './site';

/**
 * Runs in <head> before the first paint, so there is no flash of the wrong
 * theme. A saved choice wins (older saves used palette names); otherwise the
 * system setting is followed, also when it changes.
 */
export const THEME_INIT_SCRIPT = `(function(){
var k=${JSON.stringify(THEME_STORAGE_KEY)},c=${JSON.stringify(THEME_COLORS)},m=matchMedia('(prefers-color-scheme: dark)');
function saved(){try{var s=localStorage.getItem(k);return {blue:'light',raven:'dark',light:'light',dark:'dark'}[s]}catch(e){}}
function apply(){var s=saved();document.documentElement.dataset.theme=s||(m.matches?'dark':'light');
if(s)document.querySelectorAll('meta[name="theme-color"]').forEach(function(n){n.content=c[s]})}
apply();document.addEventListener('DOMContentLoaded',apply);m.addEventListener('change',apply);
})()`;

export const currentTheme = (): ThemeName =>
  document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';

export const setTheme = (theme: ThemeName) => {
  document.documentElement.dataset.theme = theme;
  document
    .querySelectorAll('meta[name="theme-color"]')
    .forEach((node) => node.setAttribute('content', THEME_COLORS[theme]));
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Storage can be blocked; the choice then lasts for this visit only
  }
};
