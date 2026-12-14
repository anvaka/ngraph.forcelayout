// The headless browser the lab's tools use. The repository does not install one: point
// PUPPETEER_CORE at puppeteer-core (a package name or the path of its entry file), and CHROME at a
// Chrome or Chromium executable (default: Google Chrome on macOS).
export async function launch(extraArgs = []) {
  const module = await import(process.env.PUPPETEER_CORE || 'puppeteer-core');
  const puppeteer = module.default || module;
  const executablePath = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  return puppeteer.launch({ executablePath, headless: true, args: extraArgs });
}
