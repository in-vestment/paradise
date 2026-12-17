"use client";

import { Fragment, useEffect, useRef } from "react";
import {
  heroBannerData,
  mobileFlowSteps,
  mobileGoals,
} from "@/data/landing";
import styles from "./HeroBanner.module.css";

export function HeroBanner() {
  const mobileBannerRef = useRef<HTMLDivElement>(null);
  const playedRef = useRef(false);

  // Play the subtle mobile icon breathe animation once when motion is allowed on mobile viewports.
  useEffect(() => {
    const banner = mobileBannerRef.current;
    if (!banner) {
      return;
    }

    const mobileMotion = window.matchMedia(
      "(max-width: 759px) and (prefers-reduced-motion: no-preference)",
    );

    const start = () => {
      if (mobileMotion.matches && !playedRef.current) {
        playedRef.current = true;
        banner.classList.add(styles.motionReady);
      }
    };

    start();
    mobileMotion.addEventListener("change", start);
    return () => mobileMotion.removeEventListener("change", start);
  }, []);

  return (
    <section className={styles.hero} aria-label={heroBannerData.ariaLabel}>
      <div className={styles.desktopBanner}>
        <picture>
          <source
            media="(min-width: 760px) and (prefers-reduced-motion: no-preference)"
            srcSet={heroBannerData.desktopGif}
            type="image/gif"
          />
          <img
            src={heroBannerData.desktopPoster}
            width={1920}
            height={1080}
            fetchPriority="high"
            alt={heroBannerData.desktopAlt}
          />
        </picture>
      </div>

      <div ref={mobileBannerRef} className={styles.mobileBanner}>
        <div className={styles.mobileLogo} aria-label="vestment.in">
          <picture>
            <source
              media="(prefers-reduced-motion: no-preference)"
              srcSet={heroBannerData.mobileBrandOnce}
              type="image/webp"
            />
            <img
              className={styles.mobileBrandAnimation}
              src={heroBannerData.mobileBrandFinal}
              width={888}
              height={204}
              alt="vestment.in"
              fetchPriority="high"
            />
          </picture>
        </div>

        <div
          className={styles.mobileFlow}
          aria-label="Earnings, expenses, savings, then investments"
        >
          {mobileFlowSteps.map((step) => (
            <div key={step.id} className={styles.flowStep}>
              <img src={step.image} alt="" width={1024} height={1024} />
              <span>{step.label}</span>
            </div>
          ))}
        </div>

        <div className={styles.flowDown} aria-hidden="true">
          ↓
        </div>

        <div className={styles.mobileGoals}>
          {mobileGoals.map((goal) => (
            <div key={goal.id} className={styles.mobileGoal}>
              <img src={goal.image} alt="" width={1024} height={1024} />
              <span>
                {goal.lines.map((line, index) => (
                  <Fragment key={line}>
                    {index > 0 && <br />}
                    {line}
                  </Fragment>
                ))}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
