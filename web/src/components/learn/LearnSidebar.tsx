import type { RefObject } from "react";
import { strings } from "@/data/strings";
import type { LearnGroup, LearnLesson } from "@/lib/learn";
import styles from "./LearnWorkspace.module.css";

interface LearnSidebarProps {
  groups: readonly LearnGroup[];
  lessonsById: ReadonlyMap<string, LearnLesson>;
  selectedId: string;
  searchQuery: string;
  drawerOpen: boolean;
  searchInputRef: RefObject<HTMLInputElement | null>;
  onSearchChange: (value: string) => void;
  onSelectLesson: (id: string) => void;
  onCloseDrawer: () => void;
}

export function LearnSidebar({
  groups,
  lessonsById,
  selectedId,
  searchQuery,
  drawerOpen,
  searchInputRef,
  onSearchChange,
  onSelectLesson,
  onCloseDrawer,
}: LearnSidebarProps) {
  const normalizedQuery = searchQuery.toLowerCase().trim();

  const filteredGroups = groups
    .map((group) => {
      const items = group.lessonIds
        .map((id) => lessonsById.get(id))
        .filter((lesson): lesson is LearnLesson => {
          if (!lesson) {
            return false;
          }
          if (!normalizedQuery) {
            return true;
          }
          return `${lesson.name} ${lesson.group}`
            .toLowerCase()
            .includes(normalizedQuery);
        });

      return { name: group.name, items };
    })
    .filter((group) => group.items.length > 0);

  return (
    <aside
      id="sidebar"
      className={`${styles.sidebar}${drawerOpen ? ` ${styles.sidebarOpen}` : ""}`}
      aria-label={strings.learn.sidebarAriaLabel}
    >
      <button
        className={styles.closeButton}
        type="button"
        aria-label={strings.learn.closeTopicsAriaLabel}
        onClick={onCloseDrawer}
      >
        ×
      </button>

      <h2>{strings.learn.heading}</h2>
      <p className={styles.sidebarIntro}>{strings.learn.sidebarIntro}</p>

      <input
        ref={searchInputRef}
        id="sideSearch"
        className={styles.search}
        type="search"
        aria-label={strings.learn.searchAriaLabel}
        placeholder={`⌕ ${strings.learn.searchPlaceholder}`}
        value={searchQuery}
        onChange={(event) => onSearchChange(event.target.value)}
      />

      <div>
        {filteredGroups.length === 0 ? (
          <p className={styles.empty}>{strings.learn.emptySearch}</p>
        ) : (
          filteredGroups.map((group) => (
            <div key={group.name}>
              <div className={styles.groupLabel}>{group.name}</div>
              {group.items.map((lesson) => {
                const isActive = lesson.id === selectedId;
                return (
                  <button
                    key={lesson.id}
                    type="button"
                    className={`${styles.topicButton}${isActive ? ` ${styles.topicActive}` : ""}`}
                    aria-current={isActive ? "true" : undefined}
                    onClick={() => onSelectLesson(lesson.id)}
                  >
                    <span className={styles.symbol} aria-hidden="true">
                      {lesson.icon}
                    </span>
                    <span>{lesson.name}</span>
                  </button>
                );
              })}
            </div>
          ))
        )}
      </div>
    </aside>
  );
}
