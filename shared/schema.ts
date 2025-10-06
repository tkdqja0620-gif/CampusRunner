import { sql } from "drizzle-orm";
import { pgTable, serial, text, varchar, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { relations } from "drizzle-orm";

export const runnings = pgTable("runnings", {
  id: serial("id").primaryKey(),
  creatorName: text("creator_name").notNull(),
  creatorEmail: text("creator_email").notNull(),
  creatorDepartment: text("creator_department").notNull(),
  creatorStudentId: text("creator_student_id").notNull(),
  creatorPhone: text("creator_phone").notNull(),
  university: text("university").notNull(),
  date: text("date").notNull(),
  time: text("time").notNull(),
  location: text("location").notNull(),
  capacity: integer("capacity").notNull(),
  distance: text("distance").notNull(),
  estimatedTime: text("estimated_time").notNull(),
  kakaoLink: text("kakao_link").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const participants = pgTable("participants", {
  id: serial("id").primaryKey(),
  runningId: integer("running_id").notNull().references(() => runnings.id),
  name: text("name").notNull(),
  email: text("email").notNull(),
  department: text("department").notNull(),
  studentId: text("student_id").notNull(),
  phone: text("phone").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const advertisers = pgTable("advertisers", {
  id: serial("id").primaryKey(),
  companyName: text("company_name").notNull(),
  representativeName: text("representative_name").notNull(),
  phone: text("phone").notNull(),
  email: text("email").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const runningsRelations = relations(runnings, ({ many }) => ({
  participants: many(participants),
}));

export const participantsRelations = relations(participants, ({ one }) => ({
  running: one(runnings, {
    fields: [participants.runningId],
    references: [runnings.id],
  }),
}));

export const insertRunningSchema = createInsertSchema(runnings).omit({
  id: true,
  createdAt: true,
});

export const insertParticipantSchema = createInsertSchema(participants).omit({
  id: true,
  createdAt: true,
});

export const insertAdvertiserSchema = createInsertSchema(advertisers).omit({
  id: true,
  createdAt: true,
});

export type InsertRunning = z.infer<typeof insertRunningSchema>;
export type Running = typeof runnings.$inferSelect;
export type InsertParticipant = z.infer<typeof insertParticipantSchema>;
export type Participant = typeof participants.$inferSelect;
export type InsertAdvertiser = z.infer<typeof insertAdvertiserSchema>;
export type Advertiser = typeof advertisers.$inferSelect;
