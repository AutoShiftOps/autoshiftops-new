/**
 * Runs once at server start: applies checked-in migrations, then brings the database up to
 * the current seed version (tracked in site_meta.seed_version).
 *
 * v1 = Marketplace template's fictional sample content. v2 = AutoShiftOps content.
 * Only rows that belong to the template's sample are replaced; anything the owner created
 * is left alone. Later edits made in /admin are never overwritten.
 */
import path from "node:path";
import { eq, inArray, like } from "drizzle-orm";
import { migrate } from "drizzle-orm/mysql2/migrator";
import { callEvents, calls, profile, projects, siteMeta } from "../drizzle/schema";
import { getDb } from "./db";
import { buildSeedCalls, SAMPLE_V1_SLUGS, SEED_VERSION, seedProfile, seedProjects } from "./seed";

type Db = NonNullable<Awaited<ReturnType<typeof getDb>>>;

async function replaceSampleContent(db: Db) {
  // 1. Remove the template's fictional sample projects (known slugs only).
  await db.delete(projects).where(inArray(projects.slug, SAMPLE_V1_SLUGS));

  // 2. Remove the template's fictional call requests (people on example.com addresses).
  const sampleCalls = await db.select({ id: calls.id }).from(calls).where(like(calls.email, "%@example.com"));
  if (sampleCalls.length) {
    const ids = sampleCalls.map(c => c.id);
    await db.delete(callEvents).where(inArray(callEvents.callId, ids));
    await db.delete(calls).where(inArray(calls.id, ids));
  }

  // 3. Profile row: rewrite the single template row, or create it if missing.
  const existingProfile = await db.select({ id: profile.id }).from(profile).limit(1);
  if (existingProfile.length) {
    await db.update(profile).set(seedProfile).where(eq(profile.id, existingProfile[0].id));
  } else {
    await db.insert(profile).values(seedProfile);
  }

  // 4. Insert the real projects that are not already there.
  const existing = new Set((await db.select({ slug: projects.slug }).from(projects)).map(p => p.slug));
  const missing = seedProjects.filter(p => !existing.has(p.slug));
  if (missing.length) await db.insert(projects).values(missing);

  // 5. No sample calls on a real portfolio.
  void buildSeedCalls();
}

export async function bootstrapDatabase() {
  const db = await getDb();
  if (!db) {
    console.warn("[Bootstrap] DATABASE_URL missing; skipping migrations and seed");
    return;
  }

  try {
    await migrate(db, { migrationsFolder: path.resolve(process.cwd(), "drizzle") });
  } catch (error) {
    console.error("[Bootstrap] Migration failed:", error instanceof Error ? error.message : error);
    return;
  }

  try {
    const done = await db.select().from(siteMeta).where(eq(siteMeta.key, "seed_version")).limit(1);
    if (done.length && done[0].value === SEED_VERSION) return;

    const hadSamples = done.length > 0; // a version exists => the template samples were inserted
    if (hadSamples) {
      await replaceSampleContent(db);
    } else {
      // Fresh database: insert the real content directly.
      await db.insert(profile).values(seedProfile);
      await db.insert(projects).values(seedProjects);
    }

    await db
      .insert(siteMeta)
      .values({ key: "seed_version", value: SEED_VERSION })
      .onDuplicateKeyUpdate({ set: { value: SEED_VERSION } });
    console.log(`[Bootstrap] Database at seed version ${SEED_VERSION}`);
  } catch (error) {
    console.error("[Bootstrap] Seed failed:", error instanceof Error ? error.message : error);
  }
}
