import type { LearnLesson } from "@/lib/learn";
import styles from "./LearnWorkspace.module.css";

interface LessonTabsProps {
  lesson: LearnLesson;
  sectionLabels: readonly string[];
  activeTab: number;
  onSelectTab: (index: number) => void;
}

export function LessonTabs({
  lesson,
  sectionLabels,
  activeTab,
  onSelectTab,
}: LessonTabsProps) {
  const sectionHtml = lesson.sectionsHtml?.[activeTab] ?? null;

  return (
    <div className={styles.sections}>
      <div className={styles.tabs} role="tablist" aria-label="Lesson sections">
        {sectionLabels.map((label, index) => {
          const isActive = index === activeTab;
          return (
            <button
              key={label}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`${styles.tab}${isActive ? ` ${styles.tabActive}` : ""}`}
              onClick={() => onSelectTab(index)}
            >
              {label}
            </button>
          );
        })}
      </div>

      <section className={styles.sectionContent} role="tabpanel">
        {sectionHtml ? (
          <div dangerouslySetInnerHTML={{ __html: sectionHtml }} />
        ) : (
          <>
            <h2>{sectionLabels[activeTab]}</h2>
            <div className={styles.placeholder}>
              <strong>{lesson.name}</strong>
              <p>
                This lesson is coming soon. Its structure is ready for original
                articles, diagrams and Vestment YouTube videos.
              </p>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
