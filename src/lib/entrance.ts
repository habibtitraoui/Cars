/**
 * Single-flight "content is visible" signal shared by the preloader,
 * page-transition curtain and entrance timelines (hero, etc.).
 *
 * - First visit: the preloader fires it when the curtain lifts.
 * - Client navigation: MotionProvider resets it while the curtain covers
 *   the viewport and fires it again the moment the new page is revealed.
 */
type Listener = () => void;

let ready = false;
const listeners = new Set<Listener>();

export const entrance = {
  isReady(): boolean {
    return ready;
  },
  subscribe(listener: Listener): () => void {
    if (ready) {
      listener();
      return () => {};
    }
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  fire(): void {
    if (ready) return;
    ready = true;
    listeners.forEach((listener) => listener());
    listeners.clear();
  },
  /** Called when the curtain starts covering the viewport. */
  reset(): void {
    ready = false;
  }
};
