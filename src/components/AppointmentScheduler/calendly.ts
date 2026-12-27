export const CALENDLY_ORIGIN = 'https://calendly.com';
export const SCRIPT_SRC = 'https://assets.calendly.com/assets/external/widget.js';
export const TIMEOUT_MS = 8000;

declare global {
  interface Window {
    Calendly?: { initInlineWidget: (options: { url: string; parentElement: HTMLElement }) => void };
  }
}

export const isCalendlyUrl = (value: unknown): value is string =>
  typeof value === 'string' && value.startsWith(`${CALENDLY_ORIGIN}/`);

const isCalendlyMessage = (event: MessageEvent) =>
  event.origin === CALENDLY_ORIGIN &&
  typeof event.data?.event === 'string' &&
  event.data.event.startsWith('calendly.');

type Callbacks = { onReady: () => void; onError: () => void };

/**
 * Loads Calendly's own inline widget into `parent` once the page is ready.
 * Ready only on Calendly's own message; error after 8 seconds. Returns cleanup.
 */
export function mountCalendly(url: string, parent: HTMLElement, { onReady, onError }: Callbacks) {
  let script: HTMLScriptElement | null = null;
  let settled = false;

  const init = () => window.Calendly?.initInlineWidget({ url, parentElement: parent });
  const fail = () => {
    if (settled) return;
    settled = true;
    // A script that never gave us Calendly is removed so Try again can reload it.
    if (!window.Calendly) script?.remove();
    onError();
  };
  const onMessage = (event: MessageEvent) => {
    if (settled || !isCalendlyMessage(event)) return;
    settled = true;
    window.clearTimeout(timer);
    onReady();
  };
  const start = () => {
    if (window.Calendly) return void init();
    script = document.createElement('script');
    script.src = SCRIPT_SRC;
    script.async = true;
    script.addEventListener('load', init);
    script.addEventListener('error', fail);
    document.body.append(script);
  };

  window.addEventListener('message', onMessage);
  const timer = window.setTimeout(fail, TIMEOUT_MS);
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start, { once: true });

  return () => {
    settled = true;
    window.clearTimeout(timer);
    window.removeEventListener('message', onMessage);
    window.removeEventListener('load', start);
    script?.removeEventListener('load', init);
    if (!window.Calendly) script?.remove();
    parent.replaceChildren();
  };
}
