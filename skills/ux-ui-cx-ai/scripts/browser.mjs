/* browser.mjs: finds a Chrome, Chromium, Edge or Brave on this computer. Used by look.mjs and pack.mjs. */
import { existsSync, globSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

export const findBrowser = () => {
  if (process.env.CHROME_PATH) {
    if (existsSync(process.env.CHROME_PATH)) return process.env.CHROME_PATH;
    throw new Error(`CHROME_PATH points to nothing: ${process.env.CHROME_PATH}`);
  }
  const home = homedir();
  const byPlatform = {
    darwin: [
      ...['Google Chrome', 'Chromium', 'Microsoft Edge', 'Brave Browser', 'Google Chrome Canary'].flatMap((n) => [`/Applications/${n}.app/Contents/MacOS/${n}`, `${home}/Applications/${n}.app/Contents/MacOS/${n}`]),
    ],
    win32: ['PROGRAMFILES', 'PROGRAMFILES(X86)', 'LOCALAPPDATA'].map((k) => process.env[k]).filter(Boolean).flatMap((d) => [`${d}\\Google\\Chrome\\Application\\chrome.exe`, `${d}\\Microsoft\\Edge\\Application\\msedge.exe`, `${d}\\BraveSoftware\\Brave-Browser\\Application\\brave.exe`]),
    linux: ['google-chrome-stable', 'google-chrome', 'chromium', 'chromium-browser', 'microsoft-edge', 'brave-browser'].flatMap((n) => [`/usr/bin/${n}`, `/usr/local/bin/${n}`, `/snap/bin/${n}`]),
  };
  const cache = { darwin: `${home}/Library/Caches/ms-playwright`, win32: `${process.env.LOCALAPPDATA}\\ms-playwright` }[process.platform] || `${home}/.cache/ms-playwright`;
  const cached = existsSync(cache) && typeof globSync === 'function' ? globSync('chromium*/*/{chrome-headless-shell,headless_shell,chrome-headless-shell.exe,chrome,chrome.exe}', { cwd: cache }) : [];
  /* the headless shell starts several times faster than a full browser, so it goes first */
  const light = cached.filter((p) => /headless/.test(p)).sort().at(-1) || cached.sort().at(-1);
  if (light) return join(cache, light);
  return (byPlatform[process.platform] || byPlatform.linux).find((p) => existsSync(p)) || null;
};
