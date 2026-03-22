import { eq, and } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, trips, itineraryItems, bookings, packingListItems, chatMessages } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// Trip queries
export async function getUserTrips(userId: number) {
  const db = await getDb();
  if (!db) return [];
  
  return db.select().from(trips).where(eq(trips.userId, userId));
}

export async function getTripById(tripId: number) {
  const db = await getDb();
  if (!db) return undefined;
  
  const result = await db.select().from(trips).where(eq(trips.id, tripId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function createTrip(data: typeof trips.$inferInsert) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.insert(trips).values(data);
  return result;
}

export async function updateTrip(tripId: number, data: Partial<typeof trips.$inferInsert>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return db.update(trips).set(data).where(eq(trips.id, tripId));
}

export async function deleteTrip(tripId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return db.delete(trips).where(eq(trips.id, tripId));
}

// Itinerary queries
export async function getTripItinerary(tripId: number) {
  const db = await getDb();
  if (!db) return [];
  
  return db.select().from(itineraryItems).where(eq(itineraryItems.tripId, tripId));
}

export async function createItineraryItem(data: typeof itineraryItems.$inferInsert) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return db.insert(itineraryItems).values(data);
}

export async function updateItineraryItem(itemId: number, data: Partial<typeof itineraryItems.$inferInsert>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return db.update(itineraryItems).set(data).where(eq(itineraryItems.id, itemId));
}

export async function deleteItineraryItem(itemId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return db.delete(itineraryItems).where(eq(itineraryItems.id, itemId));
}

// Booking queries
export async function getTripBookings(tripId: number) {
  const db = await getDb();
  if (!db) return [];
  
  return db.select().from(bookings).where(eq(bookings.tripId, tripId));
}

export async function createBooking(data: typeof bookings.$inferInsert) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return db.insert(bookings).values(data);
}

export async function updateBooking(bookingId: number, data: Partial<typeof bookings.$inferInsert>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return db.update(bookings).set(data).where(eq(bookings.id, bookingId));
}

// Packing list queries
export async function getTripPackingList(tripId: number) {
  const db = await getDb();
  if (!db) return [];
  
  return db.select().from(packingListItems).where(eq(packingListItems.tripId, tripId));
}

export async function createPackingListItem(data: typeof packingListItems.$inferInsert) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return db.insert(packingListItems).values(data);
}

export async function updatePackingListItem(itemId: number, data: Partial<typeof packingListItems.$inferInsert>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return db.update(packingListItems).set(data).where(eq(packingListItems.id, itemId));
}

export async function deletePackingListItem(itemId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return db.delete(packingListItems).where(eq(packingListItems.id, itemId));
}

// Chat message queries
export async function getTripChatMessages(tripId: number) {
  const db = await getDb();
  if (!db) return [];
  
  return db.select().from(chatMessages).where(eq(chatMessages.tripId, tripId));
}

export async function createChatMessage(data: typeof chatMessages.$inferInsert) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return db.insert(chatMessages).values(data);
}
