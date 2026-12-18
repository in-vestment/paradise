"use client";

import { Fragment, useState } from "react";
import { VestmentLogo } from "@/components/brand/VestmentLogo";
import { siteConfig } from "@/data/siteConfig";
import { strings } from "@/data/strings";
import type { LessonVideoConfig } from "@/lib/learn";
import styles from "./LearnWorkspace.module.css";

interface LessonVideoProps {
  video: LessonVideoConfig;
}

export function LessonVideo({ video }: LessonVideoProps) {
  const [playing, setPlaying] = useState(false);

  const canPlay = Boolean(video.youtubeId);

  return (
    <>
      <div className={styles.video}>
        {playing && video.youtubeId ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.youtubeId)}?autoplay=1`}
            title={`${video.labelTitle} — ${siteConfig.copyrightOwner}`}
            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <div className={styles.videoInner}>
            <div className={styles.smallBrand}>
              <VestmentLogo size="inline" />
              <span aria-hidden="true"> · </span>
              <span>{strings.learn.video.brandLabel}</span>
            </div>
            <h2>
              {video.titleLines.map((line, index) => (
                <Fragment key={line}>
                  {index > 0 && <br />}
                  {line}
                </Fragment>
              ))}
            </h2>
            <p>{video.subtitle}</p>
            <div className={styles.videoIllustration} aria-hidden="true">
              {video.jars.map((jar) => (
                <div key={jar} className={styles.jar}>
                  {jar}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className={styles.videoLabel}>
        <div>
          <strong>{video.labelTitle}</strong>
          <small>{video.channelLabel}</small>
        </div>
        <button
          className={styles.ytBtn}
          type="button"
          onClick={canPlay ? () => setPlaying(true) : undefined}
        >
          {canPlay ? strings.learn.video.playLesson : strings.learn.video.comingSoon}
        </button>
      </div>
    </>
  );
}
