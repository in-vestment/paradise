// Keep in sync with mobile/web media queries in SiteHeader.module.css and HeroBanner.module.css.
export const WEB_VIEW_MEDIA_QUERY =
  "(min-width: 760px), (min-width: 540px) and (orientation: landscape)";

const BASE_VIEWPORT_CONTENT = "width=device-width, initial-scale=1";
const RESET_VIEWPORT_CONTENT =
  "width=device-width, initial-scale=1, minimum-scale=1, maximum-scale=1";
const VIEWPORT_RESTORE_DELAY_MS = 300;

/**
 * Watches orientation and mobile/web breakpoint transitions.
 * Temporarily clamps the viewport meta scale to 1.0 so mobile browsers reset
 * any carried-over zoom when rotating between portrait and landscape, then
 * restores unrestricted pinch-to-zoom once layout settles.
 */
export function subscribeViewportReset(
  onEnterWebView: () => void,
): () => void {
  let restoreTimer: number | null = null;
  let scrollFrame: number | null = null;

  const getViewportMeta = () =>
    document.querySelector<HTMLMetaElement>('meta[name="viewport"]');

  const resetHorizontalOffset = () => {
    if (window.scrollX !== 0) {
      window.scrollTo(0, window.scrollY);
    }
  };

  const resetViewportScale = () => {
    const meta = getViewportMeta();
    if (meta) {
      meta.setAttribute("content", RESET_VIEWPORT_CONTENT);
      if (restoreTimer !== null) {
        window.clearTimeout(restoreTimer);
      }
      restoreTimer = window.setTimeout(() => {
        meta.setAttribute("content", BASE_VIEWPORT_CONTENT);
        resetHorizontalOffset();
        restoreTimer = null;
      }, VIEWPORT_RESTORE_DELAY_MS);
    }

    resetHorizontalOffset();
    if (scrollFrame !== null) {
      window.cancelAnimationFrame(scrollFrame);
    }
    scrollFrame = window.requestAnimationFrame(() => {
      resetHorizontalOffset();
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

  webViewMedia.addEventListener("change", onWebViewChange);
  window.addEventListener("orientationchange", onOrientationChange);
  const screenOrientation = window.screen?.orientation;
  screenOrientation?.addEventListener("change", onOrientationChange);

  return () => {
    webViewMedia.removeEventListener("change", onWebViewChange);
    window.removeEventListener("orientationchange", onOrientationChange);
    screenOrientation?.removeEventListener("change", onOrientationChange);
    if (scrollFrame !== null) {
      window.cancelAnimationFrame(scrollFrame);
    }
    if (restoreTimer !== null) {
      window.clearTimeout(restoreTimer);
      getViewportMeta()?.setAttribute("content", BASE_VIEWPORT_CONTENT);
    }
  };
}
