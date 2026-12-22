import { NextResponse } from "next/server";
import { DEFAULT_SITE_DATA, SiteData, StudentDoubt } from "@/data/paliwalData";
import { readSiteData, writeSiteData } from "@/lib/siteStore";
import { isAdminAuthenticated } from "@/lib/adminAuth";

export const dynamic = "force-dynamic";

export async function GET() {
  const data = await readSiteData();
  return NextResponse.json(data);
}

export async function PUT(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const incoming = (await req.json()) as Partial<SiteData> & {
      reset?: boolean;
    };
    if (incoming.reset) {
      const saved = await writeSiteData(DEFAULT_SITE_DATA);
      return NextResponse.json(saved);
    }

    const current = await readSiteData();
    const next: SiteData = {
      site: incoming.site ?? current.site,
      liveSessions: incoming.liveSessions ?? current.liveSessions,
      chapters: incoming.chapters ?? current.chapters,
      formulas: incoming.formulas ?? current.formulas,
      quizQuestions: incoming.quizQuestions ?? current.quizQuestions,
      doubts: incoming.doubts ?? current.doubts,
    };

    const saved = await writeSiteData(next);
    return NextResponse.json(saved);
  } catch {
    return NextResponse.json(
      { error: "Failed to save site data" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as
      | { action: "add_doubt"; name: string; chapter: string; text: string }
      | { action: "toggle_vote"; id: number; delta: number };

    const current = await readSiteData();

    if (body.action === "add_doubt") {
      const name = body.name?.trim();
      const text = body.text?.trim();
      const chapter = body.chapter?.trim() || "Trigonometry";
      if (!name || !text) {
        return NextResponse.json(
          { error: "Name and doubt text are required" },
          { status: 400 }
        );
      }

      const item: StudentDoubt = {
        id: Date.now(),
        name,
        chapter,
        text,
        votes: 1,
        voted: false,
      };
      const next: SiteData = {
        ...current,
        doubts: [item, ...current.doubts],
      };
      await writeSiteData(next);
      return NextResponse.json({ doubt: item, doubts: next.doubts });
    }

    if (body.action === "toggle_vote") {
      const delta = body.delta === -1 ? -1 : 1;
      const nextDoubts = current.doubts.map((d) =>
        d.id === body.id
          ? { ...d, votes: Math.max(0, d.votes + delta) }
          : d
      );
      const next: SiteData = { ...current, doubts: nextDoubts };
      await writeSiteData(next);
      return NextResponse.json({ doubts: nextDoubts });
    }

    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  } catch {
    return NextResponse.json(
      { error: "Failed to update doubts" },
      { status: 500 }
    );
  }
}
