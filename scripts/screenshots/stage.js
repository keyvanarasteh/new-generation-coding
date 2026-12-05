// Opens one screen with a fresh learner state, then performs its clicks.
function stage(screens, id) {
  const screen = screens.find((item) => item.id === id);
  if (!screen) return;
  // The first load resets storage left by an earlier capture, then opens the screen.
  if (!sessionStorage.getItem('ngc-capture')) {
    localStorage.clear();
    sessionStorage.clear();
    sessionStorage.setItem('ngc-capture', screen.id);
    location.replace(screen.path);
    return;
  }
  // A failed step paints a solid page, which the manifest step rejects as blank.
  const fail = () => {
    document.documentElement.innerHTML = '<body style="margin:0;height:100vh;background:#f0f"></body>';
    document.documentElement.style.background = '#f0f';
  };
  const find = (selector) => {
    const element = document.querySelector(selector);
    if (!element) throw new Error(`Missing ${selector}`);
    return element;
  };
  const run = async () => {
    await document.fonts.ready;
    const style = document.createElement('style');
    style.textContent = '*, *::before, *::after { animation: none !important; transition: none !important; scroll-behavior: auto !important; caret-color: transparent !important; }';
    document.head.append(style);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    for (const selector of screen.clicks) find(selector).click();
    if (screen.scrollTo) find(screen.scrollTo).scrollIntoView({ block: 'start' });
    document.activeElement?.blur();
  };
  if (location.pathname !== screen.path) return fail();
  run().catch(fail);
}
