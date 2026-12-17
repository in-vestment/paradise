import { Fragment } from "react";
import {
  heroBannerData,
  heroFlowSteps,
  heroGoals,
} from "@/data/landing";
import { AnimatedBrandWordmark } from "./AnimatedBrandWordmark";
import styles from "./HeroBanner.module.css";

function FlowArrow() {
  return (
    <svg
      className={styles.desktopArrow}
      viewBox="0 0 24 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M2 9H20.5M14.5 3.5L20.5 9L14.5 14.5"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GoalsBranchBracket() {
  return (
    <svg
      className={styles.desktopBracket}
      viewBox="0 0 80 428"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M0 214H10Q22 214 22 202V58Q22 46 34 46H72"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22 170Q22 158 34 158H72"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22 258Q22 270 34 270H72"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10 214Q22 214 22 226V370Q22 382 34 382H72"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M65 39L73 46L65 53M65 151L73 158L65 165M65 263L73 270L65 277M65 375L73 382L65 389"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HeroBanner() {
  return (
    <section className={styles.hero} aria-label={heroBannerData.ariaLabel}>
      <div className={styles.desktopBanner}>
        <img
          className={styles.desktopBackdrop}
          src={heroBannerData.desktopBackdrop}
          width={heroBannerData.desktopBackdropWidth}
          height={heroBannerData.desktopBackdropHeight}
          fetchPriority="high"
          alt=""
        />

        <div className={styles.desktopWordmarkWrap}>
          <AnimatedBrandWordmark variant="desktop" />
        </div>

        <div className={styles.desktopStage}>
          <div
            className={styles.desktopFlow}
            aria-label={heroBannerData.flowAriaLabel}
          >
            {heroFlowSteps.map((step, index) => (
              <Fragment key={step.id}>
                {index > 0 && <FlowArrow />}
                <div className={styles.desktopCircle}>
                  <div
                    className={`${styles.desktopCircleIcon} ${styles[`desktopIcon_${step.id}`] ?? ""}`}
                  >
                    <img
                      src={step.image}
                      alt=""
                      width={1024}
                      height={1024}
                      fetchPriority="high"
                    />
                  </div>
                  <span className={styles.desktopCircleLabel}>{step.label}</span>
                </div>
              </Fragment>
            ))}
          </div>

          <div className={styles.desktopBracketWrap} aria-hidden="true">
            <GoalsBranchBracket />
          </div>

          <div
            className={styles.desktopGoals}
            aria-label={heroBannerData.goalsAriaLabel}
          >
            {heroGoals.map((goal) => (
              <div key={goal.id} className={styles.desktopGoal}>
                <img
                  className={styles.desktopGoalImg}
                  src={goal.image}
                  alt=""
                  width={1024}
                  height={1024}
                  fetchPriority="high"
                />
                <span className={styles.desktopGoalLabel}>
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
      </div>

      <div className={styles.mobileBanner}>
        <div
          className={styles.mobileFlow}
          aria-label={heroBannerData.flowAriaLabel}
        >
          {heroFlowSteps.map((step) => (
            <div key={step.id} className={styles.flowStep}>
              <img
                src={step.image}
                alt=""
                width={1024}
                height={1024}
                fetchPriority="high"
              />
              <span>{step.label}</span>
            </div>
          ))}
        </div>

        <div className={styles.mobileLogo}>
          <AnimatedBrandWordmark variant="mobile" />
        </div>

        <div className={styles.flowDown} aria-hidden="true">
          ↓
        </div>

        <div
          className={styles.mobileGoals}
          aria-label={heroBannerData.goalsAriaLabel}
        >
          {heroGoals.map((goal) => (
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
