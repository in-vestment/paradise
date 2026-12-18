// Keep in sync with the mobile/web media queries in the CSS modules
// (mobile = "(max-width: 759px) and (orientation: portrait), (max-width: 539px)").
export const WEB_VIEW_MEDIA_QUERY =
  "(min-width: 760px), (min-width: 540px) and (orientation: landscape)";

/**
 * Calls `onEnterWebView` whenever the viewport switches from the mobile layout
 * to the web layout (e.g. widening the window or rotating a phone to landscape).
 * Returns an unsubscribe function for use as a React effect cleanup.
 */
export function subscribeToWebView(onEnterWebView: () => void): () => void {
  const webViewMedia = window.matchMedia(WEB_VIEW_MEDIA_QUERY);
  const onChange = (event: MediaQueryListEvent) => {
    if (event.matches) {
      onEnterWebView();
    }
  };

  webViewMedia.addEventListener("change", onChange);
  return () => webViewMedia.removeEventListener("change", onChange);
}
