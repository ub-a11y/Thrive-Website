import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertConsultationRequestSchema } from "@shared/schema";
import { fromZodError } from "zod-validation-error";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Submit consultation request
  app.post("/api/consultation-requests", async (req, res) => {
    try {
      const validatedData = insertConsultationRequestSchema.parse(req.body);
      const request = await storage.createConsultationRequest(validatedData);
      
      res.status(201).json({
        success: true,
        message: "Consultation request submitted successfully. We'll contact you within 24 hours.",
        data: request
      });
    } catch (error: any) {
      if (error.name === "ZodError") {
        const validationError = fromZodError(error);
        return res.status(400).json({
          success: false,
          message: validationError.message,
        });
      }
      
      console.error("Error creating consultation request:", error);
      res.status(500).json({
        success: false,
        message: "Failed to submit consultation request. Please try again.",
      });
    }
  });

  // Get all consultation requests (admin endpoint - would need auth in production)
  app.get("/api/consultation-requests", async (req, res) => {
    try {
      const requests = await storage.getAllConsultationRequests();
      res.json({
        success: true,
        data: requests
      });
    } catch (error) {
      console.error("Error fetching consultation requests:", error);
      res.status(500).json({
        success: false,
        message: "Failed to fetch consultation requests",
      });
    }
  });

  return httpServer;
}
