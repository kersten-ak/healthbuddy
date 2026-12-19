import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

// Each signed-in demo owns an independent, versioned snapshot.
export const demos = sqliteTable("demo_profiles", {
  owner: text("owner").primaryKey(),
  version: integer("version").notNull(),
  body: text("body").notNull(),
});

// Only server-verified Razorpay payments may be inserted here.
export const verifiedPayments = sqliteTable("verified_payments", {
  paymentId: text("payment_id").primaryKey(),
  owner: text("owner").notNull(),
  amountPaise: integer("amount_paise").notNull(),
  currency: text("currency").notNull(),
  paidAt: text("paid_at").notNull(),
  subscriptionId: text("subscription_id"),
  periodStart: text("period_start"),
  periodEnd: text("period_end"),
});

export const subscriptionCheckouts = sqliteTable("subscription_checkouts", {
  owner: text("owner").primaryKey(),
  reference: text("reference").notNull().unique(),
  subscriptionId: text("subscription_id").unique(),
  url: text("url"),
});

export const activationCodes = sqliteTable("activation_codes", {
  owner: text("owner").primaryKey(),
  digest: text("digest").notNull().unique(),
  expires: integer("expires").notNull(),
});

export const accounts = sqliteTable("hb_accounts", {
  username: text("username").primaryKey(),
  id: text("id").notNull().unique(),
  salt: text("salt").notNull(),
  digest: text("digest").notNull(),
})
export const sessions = sqliteTable("hb_sessions", {
  digest: text("digest").primaryKey(),
  account: text("account").notNull().references(() => accounts.id),
  expires: integer("expires").notNull(),
})
export const limits = sqliteTable("hb_limits", {
  key: text("key").primaryKey(),
  attempts: integer("attempts").notNull(),
  expires: integer("expires").notNull(),
})
