// Motion library shipped with the design prototype (public/vendor/mk.js). Loaded on demand.
type Scene = { destroy: () => void; pause: (paused: boolean) => void };
export type MK = {
  arcade: (canvas: HTMLCanvasElement, options: { host: Element; still?: boolean }) => Scene;
  globe: (canvas: HTMLCanvasElement, options: object) => Scene & { to: (view: 'india' | 'world') => void; nudge: (x: number, y: number) => void };
  tilt: (stage: Element, card: Element) => () => void;
  seen: (element: Element, run: () => void, amount: number) => () => void;
  shut: (left: HTMLElement, right: HTMLElement) => boolean;
  leaves: (left: Element, right: Element, open: boolean) => void;
  enterAll: (elements: NodeListOf<Element> | Element[], stagger: number, delay?: number) => void;
  reveal: (root: Element) => () => void;
};

declare global {
  interface Window { MK?: MK }
}

let loading: Promise<MK> | undefined;

const afterLoad = () =>
  new Promise<void>((resolve) => {
    if (document.readyState === 'complete') resolve();
    else window.addEventListener('load', () => resolve(), { once: true });
  });

/** Resolves null when the script cannot load, so every caller keeps its static markup. */
export function loadMK(): Promise<MK | null> {
  if (typeof window === 'undefined') return Promise.resolve(null);
  if (window.MK) return Promise.resolve(window.MK);
  loading ??= afterLoad().then(() => new Promise<MK>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = '/vendor/mk.js?v=2'; // bump when the file changes
    script.onload = () => (window.MK ? resolve(window.MK) : reject(new Error('MK missing')));
    script.onerror = () => reject(new Error('MK failed to load'));
    document.head.appendChild(script);
  }));
  return loading.catch((error: unknown) => {
    console.warn(error);
    loading = undefined;
    return null;
  });
}
