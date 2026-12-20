import seed from "../../../data/seed.json";
import type { SiteData } from "../../../data/types";

/**
 * 一時的なNeon投入用エンドポイント（詳しい版追加時に使用し、投入後に削除する）。
 * scripts/seed-neon.mjs と同じ内容を、DATABASE_URL が設定された
 * Vercel環境で実行するためのもの。トークン一致時のみ動作する。
 */
const TOKEN = "d180bc09477bc7e100d1f8128f7156e5";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (request.headers.get("x-seed-token") !== TOKEN) {
    return Response.json({ error: "unauthorized" }, { status: 401 });
  }
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    return Response.json({ error: "no DATABASE_URL" }, { status: 500 });
  }
  const data = seed as unknown as SiteData;
  const { neon } = await import("@neondatabase/serverless");
  const sql = neon(databaseUrl);
  await sql`
    INSERT INTO site_data (id, data, updated_at)
    VALUES ('zama', ${JSON.stringify(data)}::jsonb, now())
    ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data, updated_at = now()
  `;
  let count = 0;
  let ready = 0;
  for (const session of data.sessions) {
    for (const bill of session.bills) {
      await sql`
        INSERT INTO bills (id, session_id, number, title, result, summary,
          discussion, detail, detail_status, source_url, updated_at)
        VALUES (${bill.id}, ${session.id}, ${bill.number}, ${bill.title},
          ${bill.result ?? ""}, ${bill.summary ?? null},
          ${bill.discussion ?? null}, ${bill.detail ?? null},
          ${bill.detailStatus ?? "pending"}, ${bill.sourceUrl ?? null}, now())
        ON CONFLICT (id) DO UPDATE SET
          session_id = EXCLUDED.session_id,
          number = EXCLUDED.number,
          title = EXCLUDED.title,
          result = EXCLUDED.result,
          summary = EXCLUDED.summary,
          discussion = EXCLUDED.discussion,
          detail = EXCLUDED.detail,
          detail_status = EXCLUDED.detail_status,
          source_url = EXCLUDED.source_url,
          updated_at = now()
      `;
      count++;
      if (bill.detailStatus === "ready") ready++;
    }
  }
  const rows = (await sql`
    SELECT count(*)::int AS ready FROM bills WHERE detail_status = 'ready'
  `) as { ready: number }[];
  return Response.json({ bills: count, readyInSeed: ready, readyInDb: rows[0]?.ready });
}
