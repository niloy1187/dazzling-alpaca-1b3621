import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, decimal, json } from "drizzle-orm/mysql-core";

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
 * Trips table - stores user trips with dates and metadata
 */
export const trips = mysqlTable("trips", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  dateRange: varchar("dateRange", { length: 255 }).notNull(),
  imageUrl: text("imageUrl"),
  description: text("description"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Trip = typeof trips.$inferSelect;
export type InsertTrip = typeof trips.$inferInsert;

/**
 * Itinerary items - flights, hotels, activities, restaurants
 */
export const itineraryItems = mysqlTable("itineraryItems", {
  id: int("id").autoincrement().primaryKey(),
  tripId: int("tripId").notNull(),
  type: mysqlEnum("type", ["Flight", "Hotel", "Activity", "Restaurant"]).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  location: varchar("location", { length: 255 }).notNull(),
  startTime: timestamp("startTime").notNull(),
  endTime: timestamp("endTime").notNull(),
  description: text("description"),
  latitude: decimal("latitude", { precision: 10, scale: 8 }),
  longitude: decimal("longitude", { precision: 11, scale: 8 }),
  bookingConfirmationNumber: varchar("bookingConfirmationNumber", { length: 255 }),
  bookingProvider: varchar("bookingProvider", { length: 255 }),
  bookingNotes: text("bookingNotes"),
  bookingAddress: text("bookingAddress"),
  bookingPhone: varchar("bookingPhone", { length: 20 }),
  bookingEmail: varchar("bookingEmail", { length: 320 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type ItineraryItem = typeof itineraryItems.$inferSelect;
export type InsertItineraryItem = typeof itineraryItems.$inferInsert;

/**
 * Bookings table - tracks booking requests and confirmations
 */
export const bookings = mysqlTable("bookings", {
  id: int("id").autoincrement().primaryKey(),
  tripId: int("tripId").notNull(),
  type: mysqlEnum("type", ["Flight", "Hotel", "Activity"]).notNull(),
  status: mysqlEnum("status", ["pending", "confirmed", "cancelled"]).default("pending").notNull(),
  details: json("details"),
  confirmationNumber: varchar("confirmationNumber", { length: 255 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Booking = typeof bookings.$inferSelect;
export type InsertBooking = typeof bookings.$inferInsert;

/**
 * Packing list items - organized by category
 */
export const packingListItems = mysqlTable("packingListItems", {
  id: int("id").autoincrement().primaryKey(),
  tripId: int("tripId").notNull(),
  category: varchar("category", { length: 100 }).notNull(),
  text: varchar("text", { length: 255 }).notNull(),
  packed: int("packed").default(0).notNull(), // 0 = false, 1 = true
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type PackingListItem = typeof packingListItems.$inferSelect;
export type InsertPackingListItem = typeof packingListItems.$inferInsert;

/**
 * Chat messages - stores conversation history with AI concierge
 */
export const chatMessages = mysqlTable("chatMessages", {
  id: int("id").autoincrement().primaryKey(),
  tripId: int("tripId").notNull(),
  sender: mysqlEnum("sender", ["user", "ai"]).notNull(),
  text: text("text").notNull(),
  bookingFormData: json("bookingFormData"), // Optional booking form data from AI
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type ChatMessage = typeof chatMessages.$inferSelect;
export type InsertChatMessage = typeof chatMessages.$inferInsert;
