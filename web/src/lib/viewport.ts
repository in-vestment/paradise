// Keep in sync with mobile/web media queries in SiteHeader.module.css and HeroBanner.module.css.
export const WEB_VIEW_MEDIA_QUERY =
  "(min-width: 760px), (min-width: 540px) and (orientation: landscape)";

const BASE_VIEWPORT_CONTENT = "width=device-width, initial-scale=1";
const RESET_VIEWPORT_CONTENT =
  "width=device-width, initial-scale=1, minimum-scale=1, maximum-scale=1";
const VIEWPORT_RESTORE_DELAY_MS = 300;
const SCROLL_SETTLE_DELAY_MS = 150;
const TOP_SNAP_THRESHOLD_PX = 64;

/**
 * Watches orientation and mobile/web breakpoint transitions.
 * Temporarily clamps the viewport meta scale to 1.0 so mobile browsers reset
 * any carried-over zoom when rotating between portrait and landscape, restores
 * unrestricted pinch-to-zoom once layout settles, and prevents scroll-anchoring
 * drift from truncating the top of the hero when rotating near the top.
 */
export function subscribeViewportReset(
  onEnterWebView: () => void,
): () => void {
  let restoreTimer: number | null = null;
  let scrollSettleTimer: number | null = null;
  let scrollFrame: number | null = null;
  let lastSettledScrollY = window.scrollY;

  const getViewportMeta = () =>
    document.querySelector<HTMLMetaElement>('meta[name="viewport"]');

  const cancelPendingScrollSettle = () => {
    if (scrollSettleTimer !== null) {
      window.clearTimeout(scrollSettleTimer);
      scrollSettleTimer = null;
    }
  };

  // Debounce settled scroll updates so pre-rotation browser jumps cannot overwrite lastSettledScrollY.
  const onScroll = () => {
    if (restoreTimer !== null) {
      return;
    }
    cancelPendingScrollSettle();
    scrollSettleTimer = window.setTimeout(() => {
      lastSettledScrollY = window.scrollY;
      scrollSettleTimer = null;
    }, SCROLL_SETTLE_DELAY_MS);
  };

  const normalizeScroll = (snapToTop: boolean) => {
    if (snapToTop) {
      if (window.scrollX !== 0 || window.scrollY !== 0) {
        window.scrollTo({ left: 0, top: 0, behavior: "instant" });
      }
      return;
    }

    if (window.scrollX !== 0) {
      window.scrollTo({ left: 0, top: window.scrollY, behavior: "instant" });
    }
  };

  const resetViewportScale = () => {
    cancelPendingScrollSettle();
    const shouldSnapToTop = lastSettledScrollY <= TOP_SNAP_THRESHOLD_PX;

    const meta = getViewportMeta();
    if (meta) {
      meta.setAttribute("content", RESET_VIEWPORT_CONTENT);
      if (restoreTimer !== null) {
        window.clearTimeout(restoreTimer);
      }
      restoreTimer = window.setTimeout(() => {
        meta.setAttribute("content", BASE_VIEWPORT_CONTENT);
        normalizeScroll(shouldSnapToTop);
        lastSettledScrollY = shouldSnapToTop ? 0 : window.scrollY;
        restoreTimer = null;
      }, VIEWPORT_RESTORE_DELAY_MS);
    }

    normalizeScroll(shouldSnapToTop);
    if (scrollFrame !== null) {
      window.cancelAnimationFrame(scrollFrame);
    }
    scrollFrame = window.requestAnimationFrame(() => {
      normalizeScroll(shouldSnapToTop);
      scrollFrame = null;
    });
  };

  const webViewMedia = window.matchMedia(WEB_VIEW_MEDIA_QUERY);
  const onWebViewChange = (event: MediaQueryListEvent) => {
    if (event.matches) {
      onEnterWebView();
    }
    resetViewportScale();
  };

  const onOrientationChange = () => {
    if (webViewMedia.matches) {
      onEnterWebView();
    }
    resetViewportScale();
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  webViewMedia.addEventListener("change", onWebViewChange);
  window.addEventListener("orientationchange", onOrientationChange);
  const screenOrientation = window.screen?.orientation;
  screenOrientation?.addEventListener("change", onOrientationChange);

  return () => {
    window.removeEventListener("scroll", onScroll);
    webViewMedia.removeEventListener("change", onWebViewChange);
    window.removeEventListener("orientationchange", onOrientationChange);
    screenOrientation?.removeEventListener("change", onOrientationChange);
    cancelPendingScrollSettle();
    if (scrollFrame !== null) {
      window.cancelAnimationFrame(scrollFrame);
    }
    if (restoreTimer !== null) {
      window.clearTimeout(restoreTimer);
      getViewportMeta()?.setAttribute("content", BASE_VIEWPORT_CONTENT);
    }
  };
}
