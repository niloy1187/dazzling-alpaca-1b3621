import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import * as db from "./db";
import { invokeLLM } from "./_core/llm";
import { TRPCError } from "@trpc/server";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Trip management
  trips: router({
    list: protectedProcedure.query(async ({ ctx }) => {
      return db.getUserTrips(ctx.user.id);
    }),

    get: protectedProcedure
      .input(z.object({ tripId: z.number() }))
      .query(async ({ input }) => {
        const trip = await db.getTripById(input.tripId);
        if (!trip) throw new TRPCError({ code: "NOT_FOUND" });
        return trip;
      }),

    create: protectedProcedure
      .input(z.object({
        name: z.string().min(1),
        dateRange: z.string(),
        imageUrl: z.string().optional(),
        description: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        await db.createTrip({
          userId: ctx.user.id,
          name: input.name,
          dateRange: input.dateRange,
          imageUrl: input.imageUrl,
          description: input.description,
        });
        return { success: true };
      }),

    update: protectedProcedure
      .input(z.object({
        tripId: z.number(),
        name: z.string().optional(),
        dateRange: z.string().optional(),
        imageUrl: z.string().optional(),
        description: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        return db.updateTrip(input.tripId, {
          name: input.name,
          dateRange: input.dateRange,
          imageUrl: input.imageUrl,
          description: input.description,
        });
      }),

    delete: protectedProcedure
      .input(z.object({ tripId: z.number() }))
      .mutation(async ({ input }) => {
        return db.deleteTrip(input.tripId);
      }),
  }),

  // Itinerary management
  itinerary: router({
    list: protectedProcedure
      .input(z.object({ tripId: z.number() }))
      .query(async ({ input }) => {
        return db.getTripItinerary(input.tripId);
      }),

    create: protectedProcedure
      .input(z.object({
        tripId: z.number(),
        type: z.enum(["Flight", "Hotel", "Activity", "Restaurant"]),
        title: z.string(),
        location: z.string(),
        startTime: z.date(),
        endTime: z.date(),
        description: z.string().optional(),
        latitude: z.number().optional(),
        longitude: z.number().optional(),
        bookingConfirmationNumber: z.string().optional(),
        bookingProvider: z.string().optional(),
        bookingNotes: z.string().optional(),
        bookingAddress: z.string().optional(),
        bookingPhone: z.string().optional(),
        bookingEmail: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        return db.createItineraryItem({
          tripId: input.tripId,
          type: input.type,
          title: input.title,
          location: input.location,
          startTime: input.startTime,
          endTime: input.endTime,
          description: input.description,
          latitude: input.latitude ? input.latitude.toString() : undefined,
          longitude: input.longitude ? input.longitude.toString() : undefined,
          bookingConfirmationNumber: input.bookingConfirmationNumber,
          bookingProvider: input.bookingProvider,
          bookingNotes: input.bookingNotes,
          bookingAddress: input.bookingAddress,
          bookingPhone: input.bookingPhone,
          bookingEmail: input.bookingEmail,
        });
      }),

    update: protectedProcedure
      .input(z.object({
        itemId: z.number(),
        title: z.string().optional(),
        description: z.string().optional(),
        startTime: z.date().optional(),
        endTime: z.date().optional(),
        bookingConfirmationNumber: z.string().optional(),
        bookingProvider: z.string().optional(),
        bookingNotes: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        return db.updateItineraryItem(input.itemId, {
          title: input.title,
          description: input.description,
          startTime: input.startTime,
          endTime: input.endTime,
          bookingConfirmationNumber: input.bookingConfirmationNumber,
          bookingProvider: input.bookingProvider,
          bookingNotes: input.bookingNotes,
        });
      }),

    delete: protectedProcedure
      .input(z.object({ itemId: z.number() }))
      .mutation(async ({ input }) => {
        return db.deleteItineraryItem(input.itemId);
      }),
  }),

  // Booking management
  bookings: router({
    list: protectedProcedure
      .input(z.object({ tripId: z.number() }))
      .query(async ({ input }) => {
        return db.getTripBookings(input.tripId);
      }),

    create: protectedProcedure
      .input(z.object({
        tripId: z.number(),
        type: z.enum(["Flight", "Hotel", "Activity"]),
        status: z.enum(["pending", "confirmed", "cancelled"]).optional(),
        details: z.unknown().optional(),
      }))
      .mutation(async ({ input }) => {
        return db.createBooking({
          tripId: input.tripId,
          type: input.type,
          status: input.status || "pending",
          details: input.details,
        });
      }),

    update: protectedProcedure
      .input(z.object({
        bookingId: z.number(),
        status: z.enum(["pending", "confirmed", "cancelled"]).optional(),
        confirmationNumber: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        return db.updateBooking(input.bookingId, {
          status: input.status,
          confirmationNumber: input.confirmationNumber,
        });
      }),
  }),

  // Packing list management
  packingList: router({
    list: protectedProcedure
      .input(z.object({ tripId: z.number() }))
      .query(async ({ input }) => {
        return db.getTripPackingList(input.tripId);
      }),

    add: protectedProcedure
      .input(z.object({
        tripId: z.number(),
        category: z.string(),
        text: z.string(),
      }))
      .mutation(async ({ input }) => {
        return db.createPackingListItem({
          tripId: input.tripId,
          category: input.category,
          text: input.text,
          packed: 0,
        });
      }),

    toggle: protectedProcedure
      .input(z.object({
        itemId: z.number(),
        packed: z.boolean(),
      }))
      .mutation(async ({ input }) => {
        return db.updatePackingListItem(input.itemId, {
          packed: input.packed ? 1 : 0,
        });
      }),

    delete: protectedProcedure
      .input(z.object({ itemId: z.number() }))
      .mutation(async ({ input }) => {
        return db.deletePackingListItem(input.itemId);
      }),
  }),

  // Chat with AI concierge
  concierge: router({
    chat: protectedProcedure
      .input(z.object({
        tripId: z.number(),
        message: z.string(),
      }))
      .mutation(async ({ input }) => {
        // Get trip context
        const trip = await db.getTripById(input.tripId);
        if (!trip) throw new TRPCError({ code: "NOT_FOUND", message: "Trip not found" });

        // Get recent chat history
        const chatHistory = await db.getTripChatMessages(input.tripId);
        const recentMessages = chatHistory.slice(-10);

        // Get itinerary for context
        const itinerary = await db.getTripItinerary(input.tripId);

        // Build system prompt
        const systemPrompt = `You are a luxury travel concierge assistant for Palate Pilgrim. You help travelers with their trips by:
- Providing personalized recommendations for activities, restaurants, and experiences
- Helping manage and modify their itinerary
- Answering questions about their bookings
- Suggesting local experiences and hidden gems
- Being warm, reassuring, and expert-like

Trip Context:
- Trip: ${trip.name}
- Dates: ${trip.dateRange}
- Current Itinerary: ${itinerary.map(i => `${i.title} in ${i.location}`).join(", ")}

Always be helpful, personalized, and reference the Palate Pilgrim brand voice: expert & connected, warmly reassuring, aspirational luxury yet inviting.`;

        // Build messages for LLM
        const messages = [
          { role: "system" as const, content: systemPrompt },
          ...recentMessages.map(msg => ({
            role: msg.sender === "user" ? "user" as const : "assistant" as const,
            content: msg.text,
          })),
          { role: "user" as const, content: input.message },
        ];

        // Call LLM
        const response = await invokeLLM({
          messages,
        });

        const aiResponseContent = response.choices[0]?.message?.content;
        const aiResponse = typeof aiResponseContent === 'string' ? aiResponseContent : "I apologize, I couldn't generate a response. Please try again.";

        // Save user message
        await db.createChatMessage({
          tripId: input.tripId,
          sender: "user",
          text: input.message,
        });

        // Save AI response
        await db.createChatMessage({
          tripId: input.tripId,
          sender: "ai",
          text: aiResponse,
        });

        return {
          message: aiResponse,
          success: true,
        };
      }),

    history: protectedProcedure
      .input(z.object({ tripId: z.number() }))
      .query(async ({ input }) => {
        return db.getTripChatMessages(input.tripId);
      }),
  }),
});

export type AppRouter = typeof appRouter;
