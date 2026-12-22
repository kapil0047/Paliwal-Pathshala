import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
import { DEFAULT_SITE_DATA, SiteData } from "@/data/paliwalData";

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "site-data.json");

export async function readSiteData(): Promise<SiteData> {
  try {
    const raw = await readFile(DATA_FILE, "utf-8");
    const parsed = JSON.parse(raw) as Partial<SiteData>;
    return {
      site: { ...DEFAULT_SITE_DATA.site, ...(parsed.site ?? {}) },
      liveSessions: Array.isArray(parsed.liveSessions)
        ? parsed.liveSessions
        : DEFAULT_SITE_DATA.liveSessions,
      chapters: Array.isArray(parsed.chapters)
        ? parsed.chapters
        : DEFAULT_SITE_DATA.chapters,
      formulas:
        parsed.formulas && typeof parsed.formulas === "object"
          ? parsed.formulas
          : DEFAULT_SITE_DATA.formulas,
      quizQuestions: Array.isArray(parsed.quizQuestions)
        ? parsed.quizQuestions
        : DEFAULT_SITE_DATA.quizQuestions,
      doubts: Array.isArray(parsed.doubts)
        ? parsed.doubts
        : DEFAULT_SITE_DATA.doubts,
    };
  } catch {
    return DEFAULT_SITE_DATA;
  }
}

export async function writeSiteData(data: SiteData): Promise<SiteData> {
  await mkdir(DATA_DIR, { recursive: true });
  await writeFile(DATA_FILE, JSON.stringify(data, null, 2), "utf-8");
  return data;
}
