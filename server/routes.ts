import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertConsultationRequestSchema, insertNewsletterSchema, insertAssessmentSchema } from "@shared/schema";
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

  // Newsletter subscription
  app.post("/api/newsletter", async (req, res) => {
    try {
      const validatedData = insertNewsletterSchema.parse(req.body);
      const subscriber = await storage.createNewsletterSubscriber(validatedData);
      
      res.status(201).json({
        success: true,
        message: "Successfully subscribed to the newsletter.",
        data: subscriber
      });
    } catch (error: any) {
      if (error.name === "ZodError") {
        const validationError = fromZodError(error);
        return res.status(400).json({
          success: false,
          message: validationError.message,
        });
      }
      
      if (error.code === "23505") {
        return res.status(200).json({
          success: true,
          message: "You're already subscribed.",
        });
      }
      
      console.error("Error subscribing to newsletter:", error);
      res.status(500).json({
        success: false,
        message: "Failed to subscribe. Please try again.",
      });
    }
  });

  app.post("/api/assessments", async (req, res) => {
    try {
      const validatedData = insertAssessmentSchema.parse(req.body);
      const submission = await storage.createAssessmentSubmission(validatedData);
      
      res.status(201).json({
        success: true,
        message: "Assessment submitted successfully.",
        data: submission
      });
    } catch (error: any) {
      if (error.name === "ZodError") {
        const validationError = fromZodError(error);
        return res.status(400).json({
          success: false,
          message: validationError.message,
        });
      }
      
      console.error("Error creating assessment submission:", error);
      res.status(500).json({
        success: false,
        message: "Failed to submit assessment. Please try again.",
      });
    }
  });

  return httpServer;
}
