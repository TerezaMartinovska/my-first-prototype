import { sqliteTable, text, integer, real, primaryKey } from "drizzle-orm/sqlite-core"

// ─── Users ────────────────────────────────────────────────────────────────────

export const users = sqliteTable("users", {
  id:        text("id").primaryKey(),
  slackId:   text("slack_id").notNull().unique(),
  name:      text("name").notNull(),
  email:     text("email"),
  avatarUrl: text("avatar_url"),
  role:      text("role", { enum: ["participant", "admin"] }).notNull().default("participant"),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
})

// ─── Challenges ───────────────────────────────────────────────────────────────

export const challenges = sqliteTable("challenges", {
  id:        text("id").primaryKey(),
  name:      text("name").notNull(),
  type:      text("type", { enum: ["WINTER", "SUMMER"] }).notNull(),
  status:    text("status", { enum: ["DRAFT", "ACTIVE", "CLOSED", "ARCHIVED"] }).notNull().default("DRAFT"),
  startDate: text("start_date").notNull(), // ISO date YYYY-MM-DD
  endDate:   text("end_date").notNull(),
  rules:     text("rules"),               // JSON blob — free-text rules for the archive
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).notNull(),
})

// ─── Activity catalog ─────────────────────────────────────────────────────────
// Admin-managed. Each item belongs to a specific challenge type (or BOTH).

export const activityCatalog = sqliteTable("activity_catalog", {
  id:             text("id").primaryKey(),
  challengeId:    text("challenge_id").references(() => challenges.id), // null = shared across all
  name:           text("name").notNull(),
  unit:           text("unit").notNull(),           // e.g. "km", "minutes", "count"
  pointsPerUnit:  real("points_per_unit").notNull(),
  maxPointsPerDay: real("max_points_per_day"),      // null = no daily cap
  category:       text("category", { enum: ["sport", "wellness", "culture"] }).notNull(),
  challengeType:  text("challenge_type", { enum: ["WINTER", "SUMMER", "BOTH"] }).notNull().default("BOTH"),
  isActive:       integer("is_active", { mode: "boolean" }).notNull().default(true),
  createdAt:      integer("created_at", { mode: "timestamp" }).notNull(),
})

// ─── Enrollments ──────────────────────────────────────────────────────────────

export const enrollments = sqliteTable("enrollments", {
  userId:      text("user_id").notNull().references(() => users.id),
  challengeId: text("challenge_id").notNull().references(() => challenges.id),
  enrolledAt:  integer("enrolled_at", { mode: "timestamp" }).notNull(),
}, (t) => ({
  pk: primaryKey({ columns: [t.userId, t.challengeId] }),
}))

// ─── Activities ───────────────────────────────────────────────────────────────

export const activities = sqliteTable("activities", {
  id:            text("id").primaryKey(),
  userId:        text("user_id").notNull().references(() => users.id),
  challengeId:   text("challenge_id").notNull().references(() => challenges.id),
  catalogItemId: text("catalog_item_id").notNull().references(() => activityCatalog.id),
  value:         real("value").notNull(),           // distance, duration, or count
  points:        real("points").notNull(),           // pre-calculated at insert time
  date:          text("date").notNull(),             // ISO date YYYY-MM-DD (the activity date, may be in the past)
  note:          text("note"),
  createdAt:     integer("created_at", { mode: "timestamp" }).notNull(),
  createdById:   text("created_by_id").notNull().references(() => users.id), // actor (may differ from userId when admin acts)
})

// ─── Audit log ────────────────────────────────────────────────────────────────
// Written only when an admin modifies another user's data.
// Immutable — no update/delete operations on this table.

export const auditLog = sqliteTable("audit_log", {
  id:         text("id").primaryKey(),
  actorId:    text("actor_id").notNull().references(() => users.id),
  action:     text("action", { enum: ["CREATE", "UPDATE", "DELETE"] }).notNull(),
  targetType: text("target_type", { enum: ["activity", "challenge", "catalog", "user"] }).notNull(),
  targetId:   text("target_id").notNull(),
  diff:       text("diff"),   // JSON string — { before, after }
  createdAt:  integer("created_at", { mode: "timestamp" }).notNull(),
})

// ─── Types ────────────────────────────────────────────────────────────────────

export type User           = typeof users.$inferSelect
export type Challenge      = typeof challenges.$inferSelect
export type ActivityCatalogItem = typeof activityCatalog.$inferSelect
export type Enrollment     = typeof enrollments.$inferSelect
export type Activity       = typeof activities.$inferSelect
export type AuditLogEntry  = typeof auditLog.$inferSelect
