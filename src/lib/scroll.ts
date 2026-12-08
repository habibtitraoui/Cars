/**
 * Programmatic scroll control. MotionProvider registers the Lenis-backed
 * implementation at runtime so every part of the app can scroll smoothly
 * without importing animation internals.
 */
type ScrollController = {
  scrollTop: (immediate?: boolean) => void;
};

const controller: ScrollController = {
  scrollTop: (immediate = false) => {
    if (typeof window === 'undefined') return;
    window.scrollTo({top: 0, behavior: immediate ? 'auto' : 'auto'});
  }
};

export function registerScrollController(next: Partial<ScrollController>): void {
  Object.assign(controller, next);
}

export function scrollToTop(immediate = false): void {
  controller.scrollTop(immediate);
}
