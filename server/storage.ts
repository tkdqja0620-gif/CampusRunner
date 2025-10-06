import { 
  runnings, 
  participants, 
  advertisers,
  type Running, 
  type InsertRunning,
  type Participant,
  type InsertParticipant,
  type Advertiser,
  type InsertAdvertiser,
} from "@shared/schema";
import { db } from "./db";
import { eq, gte, desc } from "drizzle-orm";

export interface IStorage {
  createRunning(running: InsertRunning): Promise<Running>;
  getRunnings(): Promise<Running[]>;
  getUpcomingRunnings(): Promise<Running[]>;
  getRunningById(id: number): Promise<Running | undefined>;
  
  createParticipant(participant: InsertParticipant): Promise<Participant>;
  getParticipants(): Promise<Participant[]>;
  getParticipantsByRunningId(runningId: number): Promise<Participant[]>;
  getParticipantCount(runningId: number): Promise<number>;
  
  createAdvertiser(advertiser: InsertAdvertiser): Promise<Advertiser>;
  getAdvertisers(): Promise<Advertiser[]>;
}

export class DatabaseStorage implements IStorage {
  async createRunning(insertRunning: InsertRunning): Promise<Running> {
    const [running] = await db
      .insert(runnings)
      .values(insertRunning)
      .returning();
    return running;
  }

  async getRunnings(): Promise<Running[]> {
    return await db.select().from(runnings).orderBy(desc(runnings.createdAt));
  }

  async getUpcomingRunnings(): Promise<Running[]> {
    const today = new Date().toISOString().split('T')[0];
    return await db
      .select()
      .from(runnings)
      .where(gte(runnings.date, today))
      .orderBy(runnings.date, runnings.time);
  }

  async getRunningById(id: number): Promise<Running | undefined> {
    const [running] = await db.select().from(runnings).where(eq(runnings.id, id));
    return running || undefined;
  }

  async createParticipant(insertParticipant: InsertParticipant): Promise<Participant> {
    const [participant] = await db
      .insert(participants)
      .values(insertParticipant)
      .returning();
    return participant;
  }

  async getParticipants(): Promise<Participant[]> {
    return await db.select().from(participants).orderBy(desc(participants.createdAt));
  }

  async getParticipantsByRunningId(runningId: number): Promise<Participant[]> {
    return await db
      .select()
      .from(participants)
      .where(eq(participants.runningId, runningId));
  }

  async getParticipantCount(runningId: number): Promise<number> {
    const result = await db
      .select()
      .from(participants)
      .where(eq(participants.runningId, runningId));
    return result.length;
  }

  async createAdvertiser(insertAdvertiser: InsertAdvertiser): Promise<Advertiser> {
    const [advertiser] = await db
      .insert(advertisers)
      .values(insertAdvertiser)
      .returning();
    return advertiser;
  }

  async getAdvertisers(): Promise<Advertiser[]> {
    return await db.select().from(advertisers).orderBy(desc(advertisers.createdAt));
  }
}

export const storage = new DatabaseStorage();
