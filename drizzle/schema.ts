import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Tabela para armazenar histórico de sites gerados
 */
export const generatedSites = mysqlTable("generated_sites", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  cnpjUrl: varchar("cnpjUrl", { length: 255 }).notNull(),
  cnpj: varchar("cnpj", { length: 20 }).notNull(),
  razaoSocial: text("razaoSocial").notNull(),
  nomeFantasia: text("nomeFantasia").notNull(),
  whatsapp: varchar("whatsapp", { length: 20 }),
  zipUrl: text("zipUrl"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type GeneratedSite = typeof generatedSites.$inferSelect;
export type InsertGeneratedSite = typeof generatedSites.$inferInsert;

