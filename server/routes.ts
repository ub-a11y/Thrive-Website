import type { Express } from "express";
import { type Server } from "http";
import rateLimit from "express-rate-limit";
import { storage } from "./storage";
import { insertConsultationRequestSchema, insertNewsletterSchema, insertAssessmentSchema } from "@shared/schema";
import { fromZodError } from "zod-validation-error";

const formLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many submissions. Please try again in a few minutes.",
  },
});

const strictLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 3,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many submissions. Please try again later.",
  },
});

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  let result = 0;
  for (let i = 0; i < bufA.length; i++) {
    result |= bufA[i] ^ bufB[i];
  }
  return result === 0;
}

function requireAdminKey(req: any, res: any, next: any) {
  const adminKey = process.env.ADMIN_API_KEY;
  if (!adminKey) {
    return res.status(503).json({
      success: false,
      message: "Admin access is not configured.",
    });
  }

  const providedKey = req.headers["x-admin-key"] as string | undefined;
  if (!providedKey || !timingSafeEqual(providedKey, adminKey)) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized. Valid admin credentials required.",
    });
  }

  next();
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.post("/api/consultation-requests", formLimiter, async (req, res) => {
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

  app.get("/api/consultation-requests", requireAdminKey, async (_req, res) => {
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

  app.post("/api/newsletter", formLimiter, async (req, res) => {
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

  app.post("/api/assessments", strictLimiter, async (req, res) => {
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
