// Keep in sync with mobile/web media queries in SiteHeader.module.css and HeroBanner.module.css.
export const WEB_VIEW_MEDIA_QUERY =
  "(min-width: 760px), (min-width: 540px) and (orientation: landscape)";

const BASE_VIEWPORT_CONTENT = "width=device-width, initial-scale=1";
const RESET_VIEWPORT_CONTENT =
  "width=device-width, initial-scale=1, minimum-scale=1, maximum-scale=1";
const VIEWPORT_RESTORE_DELAY_MS = 350;
const ROTATION_CHECKPOINTS_MS = [150, 400, 750, 1150] as const;
const ROTATION_GUARD_DURATION_MS = 1400;
const USER_INPUT_WINDOW_MS = 1500;
const TOUCH_SCROLL_THRESHOLD_PX = 12;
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
 * carried-over zoom on rotation, restores pinch-to-zoom after layout settles,
 * and force-commits top scroll alignment across Chrome on iOS's collapsing top
 * toolbar inset without fighting intentional user scroll gestures.
 */
export function subscribeViewportReset(
  onEnterWebView: () => void,
): () => void {
  let restoreTimer: number | null = null;
  let guardTimer: number | null = null;
  let recheckTimers: number[] = [];
  let scrollFrame: number | null = null;
  let nudgeFrame: number | null = null;

  let pinnedToTop = window.scrollY <= TOP_SNAP_THRESHOLD_PX;
  let lastUserInputAt = 0;
  let touchStartY: number | null = null;

  const getViewportMeta = () =>
    document.querySelector<HTMLMetaElement>('meta[name="viewport"]');

  const cancelFrames = () => {
    if (scrollFrame !== null) {
      window.cancelAnimationFrame(scrollFrame);
      scrollFrame = null;
    }
    if (nudgeFrame !== null) {
      window.cancelAnimationFrame(nudgeFrame);
      nudgeFrame = null;
    }
  };

  const stopRotationGuard = () => {
    if (guardTimer !== null) {
      window.clearTimeout(guardTimer);
      guardTimer = null;
    }
    for (const timer of recheckTimers) {
      window.clearTimeout(timer);
    }
    recheckTimers = [];
    cancelFrames();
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

  // Nudge 1px -> 0px across one frame so Chrome on iOS's WKWebView
  // FullscreenController dirties UIScrollView.contentOffset and snaps past its
  // re-expanded top omnibox inset instead of treating scrollTo(0, 0) as a no-op.
  const forceCommitTop = () => {
    if (!pinnedToTop || guardTimer === null) {
      return;
    }

    instantScrollTo(0, 1);
    if (nudgeFrame !== null) {
      window.cancelAnimationFrame(nudgeFrame);
    }
    nudgeFrame = window.requestAnimationFrame(() => {
      nudgeFrame = null;
      if (!pinnedToTop || guardTimer === null) {
        return;
      }
      const root = document.documentElement;
      const previousBehavior = root.style.scrollBehavior;
      root.style.scrollBehavior = "auto";
      root.scrollIntoView({ block: "start" });
      root.style.scrollBehavior = previousBehavior;
      instantScrollTo(0, 0);
    });
  };

  const markUserScroll = () => {
    lastUserInputAt = Date.now();
    // Never fight intentional user scrolling right after rotating.
    stopRotationGuard();
  };

  const onTouchStart = (event: TouchEvent) => {
    touchStartY = event.touches[0]?.clientY ?? null;
  };

  const onTouchMove = (event: TouchEvent) => {
    if (touchStartY === null) {
      return;
    }
    const currentY = event.touches[0]?.clientY ?? touchStartY;
    if (Math.abs(currentY - touchStartY) > TOUCH_SCROLL_THRESHOLD_PX) {
      markUserScroll();
    }
  };

  const onTouchEnd = () => {
    touchStartY = null;
  };

  const onClick = () => {
    if (guardTimer === null) {
      lastUserInputAt = Date.now();
    }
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

    recheckTimers = ROTATION_CHECKPOINTS_MS.map((delayMs) =>
      window.setTimeout(() => {
        if (guardTimer === null) {
          return;
        }
        if (pinnedToTop && (delayMs === 400 || delayMs === 750 || window.scrollY > 0)) {
          forceCommitTop();
        } else {
          scheduleScrollNormalize();
        }
      }, delayMs),
    );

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

  window.addEventListener("touchstart", onTouchStart, { passive: true });
  window.addEventListener("touchmove", onTouchMove, { passive: true });
  window.addEventListener("touchend", onTouchEnd, { passive: true });
  window.addEventListener("touchcancel", onTouchEnd, { passive: true });
  window.addEventListener("wheel", markUserScroll, { passive: true });
  window.addEventListener("keydown", markUserScroll);
  window.addEventListener("click", onClick);
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onViewportSettleEvent, { passive: true });
  visualViewport?.addEventListener("resize", onViewportSettleEvent);
  visualViewport?.addEventListener("scroll", onViewportSettleEvent);
  webViewMedia.addEventListener("change", onWebViewChange);
  window.addEventListener("orientationchange", onOrientationChange);
  screenOrientation?.addEventListener("change", onOrientationChange);

  return () => {
    window.removeEventListener("touchstart", onTouchStart);
    window.removeEventListener("touchmove", onTouchMove);
    window.removeEventListener("touchend", onTouchEnd);
    window.removeEventListener("touchcancel", onTouchEnd);
    window.removeEventListener("wheel", markUserScroll);
    window.removeEventListener("keydown", markUserScroll);
    window.removeEventListener("click", onClick);
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onViewportSettleEvent);
    visualViewport?.removeEventListener("resize", onViewportSettleEvent);
    visualViewport?.removeEventListener("scroll", onViewportSettleEvent);
    webViewMedia.removeEventListener("change", onWebViewChange);
    window.removeEventListener("orientationchange", onOrientationChange);
    screenOrientation?.removeEventListener("change", onOrientationChange);
    stopRotationGuard();
    if (restoreTimer !== null) {
      window.clearTimeout(restoreTimer);
      getViewportMeta()?.setAttribute("content", BASE_VIEWPORT_CONTENT);
    }
  };
}
