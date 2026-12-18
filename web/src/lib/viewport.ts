// Keep in sync with mobile/web media queries in SiteHeader.module.css and HeroBanner.module.css.
export const WEB_VIEW_MEDIA_QUERY =
  "(min-width: 760px), (min-width: 540px) and (orientation: landscape)";

const BASE_VIEWPORT_CONTENT = "width=device-width, initial-scale=1";
const RESET_VIEWPORT_CONTENT =
  "width=device-width, initial-scale=1, minimum-scale=1, maximum-scale=1";
const VIEWPORT_RESTORE_DELAY_MS = 300;
const ROTATION_RECHECK_DELAY_MS = 600;
const ROTATION_GUARD_DURATION_MS = 900;
const USER_INPUT_WINDOW_MS = 1500;
const TOP_SNAP_THRESHOLD_PX = 64;

function instantScrollTo(left: number, top: number): void {
  const root = document.documentElement;
  const previousBehavior = root.style.scrollBehavior;
  root.style.scrollBehavior = "auto";
  window.scrollTo(left, top);
  root.scrollTop = top;
  document.body.scrollTop = top;
  root.style.scrollBehavior = previousBehavior;
}

/**
 * Watches orientation and mobile/web breakpoint transitions.
 * Temporarily clamps the viewport meta scale to 1.0 so mobile browsers reset
 * any carried-over zoom on rotation, restores pinch-to-zoom after layout
 * settles, and guards against post-rotation browser scroll drift (which often
 * fires 350-700ms after orientationchange on iOS Safari / Android Chrome)
 * without fighting manual user scrolling.
 */
export function subscribeViewportReset(
  onEnterWebView: () => void,
): () => void {
  let restoreTimer: number | null = null;
  let recheckTimer: number | null = null;
  let guardTimer: number | null = null;
  let scrollFrame: number | null = null;

  let pinnedToTop = window.scrollY <= TOP_SNAP_THRESHOLD_PX;
  let lastUserInputAt = 0;

  const getViewportMeta = () =>
    document.querySelector<HTMLMetaElement>('meta[name="viewport"]');

  const stopRotationGuard = () => {
    if (guardTimer !== null) {
      window.clearTimeout(guardTimer);
      guardTimer = null;
    }
    if (recheckTimer !== null) {
      window.clearTimeout(recheckTimer);
      recheckTimer = null;
    }
  };

  const normalizeScroll = () => {
    const visualOffsetTop = window.visualViewport?.offsetTop ?? 0;
    const visualOffsetLeft = window.visualViewport?.offsetLeft ?? 0;

    if (pinnedToTop) {
      if (
        window.scrollX !== 0 ||
        window.scrollY !== 0 ||
        visualOffsetTop !== 0 ||
        visualOffsetLeft !== 0
      ) {
        instantScrollTo(0, 0);
      }
      return;
    }

    if (window.scrollX !== 0 || visualOffsetLeft !== 0) {
      instantScrollTo(0, window.scrollY);
    }
  };

  const scheduleScrollNormalize = () => {
    normalizeScroll();
    if (scrollFrame !== null) {
      window.cancelAnimationFrame(scrollFrame);
    }
    scrollFrame = window.requestAnimationFrame(() => {
      normalizeScroll();
      scrollFrame = null;
    });
  };

  const onUserInput = () => {
    lastUserInputAt = Date.now();
    // Never fight the user if they start scrolling manually right after rotating.
    stopRotationGuard();
  };

  const onScroll = () => {
    if (guardTimer !== null) {
      normalizeScroll();
      return;
    }

    if (window.scrollY <= TOP_SNAP_THRESHOLD_PX) {
      pinnedToTop = true;
      return;
    }

    // Only unpin from top if the scroll came from real user input, not late browser drift.
    if (Date.now() - lastUserInputAt <= USER_INPUT_WINDOW_MS) {
      pinnedToTop = false;
    }
  };

  const onViewportSettleEvent = () => {
    if (guardTimer !== null) {
      scheduleScrollNormalize();
    }
  };

  const resetViewportOnTransition = () => {
    const meta = getViewportMeta();
    if (meta) {
      meta.setAttribute("content", RESET_VIEWPORT_CONTENT);
      if (restoreTimer !== null) {
        window.clearTimeout(restoreTimer);
      }
      restoreTimer = window.setTimeout(() => {
        meta.setAttribute("content", BASE_VIEWPORT_CONTENT);
        restoreTimer = null;
        if (guardTimer !== null) {
          scheduleScrollNormalize();
        }
      }, VIEWPORT_RESTORE_DELAY_MS);
    }

    stopRotationGuard();
    guardTimer = window.setTimeout(() => {
      normalizeScroll();
      guardTimer = null;
    }, ROTATION_GUARD_DURATION_MS);

    recheckTimer = window.setTimeout(() => {
      recheckTimer = null;
      if (guardTimer !== null) {
        scheduleScrollNormalize();
      }
    }, ROTATION_RECHECK_DELAY_MS);

    scheduleScrollNormalize();
  };

  const webViewMedia = window.matchMedia(WEB_VIEW_MEDIA_QUERY);
  const onWebViewChange = (event: MediaQueryListEvent) => {
    if (event.matches) {
      onEnterWebView();
    }
    resetViewportOnTransition();
  };

  const onOrientationChange = () => {
    if (webViewMedia.matches) {
      onEnterWebView();
    }
    resetViewportOnTransition();
  };

  const screenOrientation = window.screen?.orientation;
  const visualViewport = window.visualViewport;

  window.addEventListener("touchstart", onUserInput, { passive: true });
  window.addEventListener("wheel", onUserInput, { passive: true });
  window.addEventListener("pointerdown", onUserInput, { passive: true });
  window.addEventListener("keydown", onUserInput);
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onViewportSettleEvent, { passive: true });
  visualViewport?.addEventListener("resize", onViewportSettleEvent);
  visualViewport?.addEventListener("scroll", onViewportSettleEvent);
  webViewMedia.addEventListener("change", onWebViewChange);
  window.addEventListener("orientationchange", onOrientationChange);
  screenOrientation?.addEventListener("change", onOrientationChange);

  return () => {
    window.removeEventListener("touchstart", onUserInput);
    window.removeEventListener("wheel", onUserInput);
    window.removeEventListener("pointerdown", onUserInput);
    window.removeEventListener("keydown", onUserInput);
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onViewportSettleEvent);
    visualViewport?.removeEventListener("resize", onViewportSettleEvent);
    visualViewport?.removeEventListener("scroll", onViewportSettleEvent);
    webViewMedia.removeEventListener("change", onWebViewChange);
    window.removeEventListener("orientationchange", onOrientationChange);
    screenOrientation?.removeEventListener("change", onOrientationChange);
    stopRotationGuard();
    if (scrollFrame !== null) {
      window.cancelAnimationFrame(scrollFrame);
    }
    if (restoreTimer !== null) {
      window.clearTimeout(restoreTimer);
      getViewportMeta()?.setAttribute("content", BASE_VIEWPORT_CONTENT);
    }
  };
}
