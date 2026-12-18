import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { formatString, strings } from "@/data/strings";
import { renderMarkdown } from "./markdown";

const LEARN_DIR = path.join(process.cwd(), "content", "learn");
const CURRICULUM_PATH = path.join(LEARN_DIR, "curriculum.json");
const LESSONS_DIR = path.join(LEARN_DIR, "lessons");

export interface LessonVideoConfig {
  titleLines: string[];
  labelTitle: string;
  subtitle: string;
  channelLabel: string;
  youtubeId: string | null;
  jars: string[];
}

export interface LearnLesson {
  id: string;
  name: string;
  icon: string;
  group: string;
  lead: string;
  video: LessonVideoConfig | null;
  sectionsHtml: string[] | null;
}

export interface LearnGroup {
  name: string;
  lessonIds: string[];
}

export interface LearnCurriculumData {
  sectionLabels: string[];
  groups: LearnGroup[];
  lessons: LearnLesson[];
}

interface RawCurriculumFile {
  sectionLabels: string[];
  groups: Array<{
    name: string;
    items: Array<{ id: string; name: string; icon: string }>;
  }>;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function convertCalloutBlocks(markdown: string): string {
  return markdown.replace(
    /^:::callout\s+(.+?)\r?\n([\s\S]*?)\r?\n:::\s*$/gm,
    (_match, icon: string, body: string) =>
      `<div class="learn-callout"><span class="learn-bulb" aria-hidden="true">${escapeHtml(icon.trim())}</span><span>${escapeHtml(body.trim())}</span></div>`,
  );
}

function parseLessonSections(
  markdownBody: string,
  sectionLabels: string[],
): string[] | null {
  const sectionsByHeading = new Map<string, string>();
  const chunks = markdownBody.split(/^##\s+/m).slice(1);

  for (const chunk of chunks) {
    const newlineIndex = chunk.indexOf("\n");
    if (newlineIndex === -1) {
      continue;
    }
    const heading = chunk.slice(0, newlineIndex).trim();
    const content = chunk.slice(newlineIndex + 1).trim();
    const prepared = convertCalloutBlocks(`## ${heading}\n\n${content}`);
    sectionsByHeading.set(heading.toLowerCase(), renderMarkdown(prepared));
  }

  if (sectionsByHeading.size === 0) {
    return null;
  }

  return sectionLabels.map((label) => {
    const html = sectionsByHeading.get(label.toLowerCase());
    return html ?? `<h2>${escapeHtml(label)}</h2>`;
  });
}

function parseVideoConfig(rawVideo: unknown): LessonVideoConfig | null {
  if (!rawVideo || typeof rawVideo !== "object") {
    return null;
  }

  const video = rawVideo as Record<string, unknown>;
  const titleLines = Array.isArray(video.titleLines)
    ? video.titleLines.filter((line): line is string => typeof line === "string")
    : [];
  const jars = Array.isArray(video.jars)
    ? video.jars.filter((jar): jar is string => typeof jar === "string")
    : [];

  return {
    titleLines,
    labelTitle: typeof video.labelTitle === "string" ? video.labelTitle : "",
    subtitle: typeof video.subtitle === "string" ? video.subtitle : "",
    channelLabel: typeof video.channelLabel === "string" ? video.channelLabel : "",
    youtubeId:
      typeof video.youtubeId === "string" && video.youtubeId.trim().length > 0
        ? video.youtubeId.trim()
        : null,
    jars,
  };
}

export function getLearnCurriculum(): LearnCurriculumData {
  const raw = fs.readFileSync(CURRICULUM_PATH, "utf8");
  const curriculum = JSON.parse(raw) as RawCurriculumFile;

  const groups: LearnGroup[] = [];
  const lessons: LearnLesson[] = [];

  for (const group of curriculum.groups) {
    groups.push({
      name: group.name,
      lessonIds: group.items.map((item) => item.id),
    });

    for (const item of group.items) {
      const lessonPath = path.join(LESSONS_DIR, `${item.id}.md`);
      let lead = formatString(strings.learn.fallbackLeadTemplate, {
        topic: item.name.toLowerCase(),
      });
      let video: LessonVideoConfig | null = null;
      let sectionsHtml: string[] | null = null;

      if (fs.existsSync(lessonPath)) {
        const lessonRaw = fs.readFileSync(lessonPath, "utf8");
        const { data, content } = matter(lessonRaw);

        if (typeof data.lead === "string" && data.lead.trim().length > 0) {
          lead = data.lead.trim();
        }
        video = parseVideoConfig(data.video);
        sectionsHtml = parseLessonSections(content, curriculum.sectionLabels);
      }

      lessons.push({
        id: item.id,
        name: item.name,
        icon: item.icon,
        group: group.name,
        lead,
        video,
        sectionsHtml,
      });
    }
  }

  return {
    sectionLabels: curriculum.sectionLabels,
    groups,
    lessons,
  };
}
