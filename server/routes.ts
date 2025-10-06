import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertRunningSchema, insertParticipantSchema, insertAdvertiserSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/runnings", async (req, res) => {
    try {
      const validatedData = insertRunningSchema.parse(req.body);
      const running = await storage.createRunning(validatedData);
      res.json(running);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/runnings", async (req, res) => {
    try {
      const runnings = await storage.getUpcomingRunnings();
      
      const runningsWithParticipants = await Promise.all(
        runnings.map(async (running) => {
          const count = await storage.getParticipantCount(running.id);
          return {
            ...running,
            currentParticipants: count,
          };
        })
      );
      
      res.json(runningsWithParticipants);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/runnings/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const running = await storage.getRunningById(id);
      
      if (!running) {
        return res.status(404).json({ error: "Running not found" });
      }
      
      const count = await storage.getParticipantCount(id);
      res.json({
        ...running,
        currentParticipants: count,
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/participants", async (req, res) => {
    try {
      const validatedData = insertParticipantSchema.parse(req.body);
      
      const running = await storage.getRunningById(validatedData.runningId);
      if (!running) {
        return res.status(404).json({ error: "Running not found" });
      }
      
      const currentCount = await storage.getParticipantCount(validatedData.runningId);
      if (currentCount >= running.capacity) {
        return res.status(400).json({ error: "Running is full" });
      }
      
      const participant = await storage.createParticipant(validatedData);
      res.json({
        participant,
        kakaoLink: running.kakaoLink,
      });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.post("/api/advertisers", async (req, res) => {
    try {
      const validatedData = insertAdvertiserSchema.parse(req.body);
      const advertiser = await storage.createAdvertiser(validatedData);
      res.json(advertiser);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/admin/runnings", async (req, res) => {
    try {
      const runnings = await storage.getRunnings();
      res.json(runnings);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/admin/participants", async (req, res) => {
    try {
      const participants = await storage.getParticipants();
      res.json(participants);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/admin/advertisers", async (req, res) => {
    try {
      const advertisers = await storage.getAdvertisers();
      res.json(advertisers);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
