"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { siteConfig } from "@/data/siteConfig";
import { formatString, strings } from "@/data/strings";
import type { LearnCurriculumData, LearnLesson } from "@/lib/learn";
import { LearnSidebar } from "./LearnSidebar";
import { LessonTabs } from "./LessonTabs";
import { LessonVideo } from "./LessonVideo";
import styles from "./LearnWorkspace.module.css";

interface LearnWorkspaceProps {
  curriculum: LearnCurriculumData;
}

const LEARN_HASH_EVENT = "learn-hash-change";

function subscribeToHash(callback: () => void): () => void {
  window.addEventListener("hashchange", callback);
  window.addEventListener(LEARN_HASH_EVENT, callback);
  return () => {
    window.removeEventListener("hashchange", callback);
    window.removeEventListener(LEARN_HASH_EVENT, callback);
  };
}

function getClientHash(): string {
  return window.location.hash.slice(1);
}

function getServerHash(): string {
  return "";
}

export function LearnWorkspace({ curriculum }: LearnWorkspaceProps) {
  const { groups, lessons, sectionLabels } = curriculum;
  const searchInputRef = useRef<HTMLInputElement>(null);

  const lessonsById = useMemo(() => {
    const map = new Map<string, LearnLesson>();
    for (const lesson of lessons) {
      map.set(lesson.id, lesson);
    }
    return map;
  }, [lessons]);

  const hashId = useSyncExternalStore(
    subscribeToHash,
    getClientHash,
    getServerHash,
  );

  const activeLesson = lessonsById.get(hashId) ?? lessons[0];
  const activeIndex = lessons.findIndex((lesson) => lesson.id === activeLesson.id);

  const [tabState, setTabState] = useState<{ lessonId: string; tab: number }>({
    lessonId: activeLesson.id,
    tab: 0,
  });
  const activeTab = tabState.lessonId === activeLesson.id ? tabState.tab : 0;

  const [searchQuery, setSearchQuery] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(false);

  const closeDrawer = useCallback(() => {
    setDrawerOpen(false);
  }, []);

  const openDrawer = useCallback(() => {
    setDrawerOpen(true);
    // Wait a tick for sidebar to become visible before focusing search input.
    requestAnimationFrame(() => {
      searchInputRef.current?.focus();
    });
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && drawerOpen) {
        closeDrawer();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen, closeDrawer]);

  const selectLesson = useCallback(
    (id: string) => {
      const target = lessonsById.get(id) ?? lessons[0];
      setTabState({ lessonId: target.id, tab: 0 });
      window.history.replaceState(null, "", `#${target.id}`);
      window.dispatchEvent(new Event(LEARN_HASH_EVENT));
      setDrawerOpen(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [lessons, lessonsById],
  );

  const hasPrevious = activeIndex > 0;
  const hasNext = activeIndex < lessons.length - 1;

  return (
    <div className={styles.learnDocument}>
      <div
        className={`${styles.scrim}${drawerOpen ? ` ${styles.scrimShow}` : ""}`}
        aria-hidden="true"
        onClick={closeDrawer}
      />

      <main id="main-content" className={styles.layout}>
        <LearnSidebar
          groups={groups}
          lessonsById={lessonsById}
          selectedId={activeLesson.id}
          searchQuery={searchQuery}
          drawerOpen={drawerOpen}
          searchInputRef={searchInputRef}
          onSearchChange={setSearchQuery}
          onSelectLesson={selectLesson}
          onCloseDrawer={closeDrawer}
        />

        <article className={styles.article}>
          <button
            type="button"
            className={styles.mobileMenu}
            aria-expanded={drawerOpen}
            aria-controls="sidebar"
            onClick={openDrawer}
          >
            <span>☰ &nbsp; {strings.learn.browseLessons}</span>
            <span>{activeLesson.name} ▾</span>
          </button>

          <div className={styles.crumb}>
            <Link href="/learn/" onClick={() => selectLesson(lessons[0].id)}>
              {strings.learn.breadcrumbRoot}
            </Link>
            <span aria-hidden="true">›</span>
            <span>{activeLesson.group}</span>
            <span aria-hidden="true">›</span>
            <span>{activeLesson.name}</span>
            <span className={styles.pill}>
              {formatString(strings.learn.lessonCounter, {
                current: activeIndex + 1,
                total: lessons.length,
              })}
            </span>
          </div>

          <h1>{activeLesson.name}</h1>
          <p className={styles.lead}>{activeLesson.lead}</p>

          {activeLesson.video && (
            <LessonVideo key={activeLesson.id} video={activeLesson.video} />
          )}

          <LessonTabs
            lesson={activeLesson}
            sectionLabels={sectionLabels}
            activeTab={activeTab}
            onSelectTab={(tab) =>
              setTabState({ lessonId: activeLesson.id, tab })
            }
          />

          <div className={styles.nextbar}>
            <button
              type="button"
              disabled={!hasPrevious}
              onClick={() => {
                if (hasPrevious) {
                  selectLesson(lessons[activeIndex - 1].id);
                }
              }}
            >
              <span aria-hidden="true">←</span> {strings.learn.previousLesson}
            </button>
            <button
              type="button"
              disabled={!hasNext}
              onClick={() => {
                if (hasNext) {
                  selectLesson(lessons[activeIndex + 1].id);
                }
              }}
            >
              {strings.learn.nextLesson} <span aria-hidden="true">→</span>
            </button>
          </div>

          <p className={styles.disclaimer}>{siteConfig.disclaimer}</p>
        </article>
      </main>
    </div>
  );
}
