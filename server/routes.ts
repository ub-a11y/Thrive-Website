import type { Express, Request, Response, NextFunction } from "express";
import { type Server } from "http";
import { timingSafeEqual } from "crypto";
import rateLimit from "express-rate-limit";
import { storage } from "./storage";
import { insertConsultationRequestSchema, insertNewsletterSchema, insertAssessmentSchema, insertLongevityAssessmentSchema } from "@shared/schema";
import { fromZodError } from "zod-validation-error";
import { createConsultationPage, createAssessmentPage, createNewsletterPage, createLongevityPage } from "./notion";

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

function requireAdminKey(req: Request, res: Response, next: NextFunction) {
  const adminKey = process.env.ADMIN_API_KEY;
  if (!adminKey) {
    res.status(503).json({
      success: false,
      message: "Admin access is not configured.",
    });
    return;
  }

  const providedKey = req.headers["x-admin-key"] as string | undefined;
  if (
    !providedKey ||
    providedKey.length !== adminKey.length ||
    !timingSafeEqual(Buffer.from(providedKey), Buffer.from(adminKey))
  ) {
    res.status(401).json({
      success: false,
      message: "Unauthorized. Valid admin credentials required.",
    });
    return;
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

      createConsultationPage(request).catch(err => console.error('Notion sync error (consultation):', err));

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

      createNewsletterPage(subscriber).catch(err => console.error('Notion sync error (newsletter):', err));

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
      if (validatedData.prescriptionMedication === "Yes" && (!validatedData.medicationsList || validatedData.medicationsList.trim() === "")) {
        return res.status(400).json({
          success: false,
          message: "Please list your main medications when prescription medication is selected.",
        });
      }
      const submission = await storage.createAssessmentSubmission(validatedData);

      createAssessmentPage(submission).catch(err => console.error('Notion sync error (assessment):', err));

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

  app.post("/api/longevity-assessments", strictLimiter, async (req, res) => {
    try {
      const validatedData = insertLongevityAssessmentSchema.parse(req.body);

      if (validatedData.consentGiven !== "Yes") {
        return res.status(400).json({
          success: false,
          message: "You must consent to proceed with the assessment.",
        });
      }
      if (validatedData.chronicIllnesses === "Yes" && (!validatedData.chronicIllnessesDetails || validatedData.chronicIllnessesDetails.trim() === "")) {
        return res.status(400).json({
          success: false,
          message: "Please list your chronic illnesses or conditions.",
        });
      }
      if (validatedData.currentMedications === "Yes" && (!validatedData.medicationsDetails || validatedData.medicationsDetails.trim() === "")) {
        return res.status(400).json({
          success: false,
          message: "Please list your medications and supplements.",
        });
      }

      const submission = await storage.createLongevityAssessment(validatedData);

      createLongevityPage(submission).catch(err => console.error('Notion sync error (longevity):', err));

      res.status(201).json({
        success: true,
        message: "Longevity assessment submitted successfully.",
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
      
      console.error("Error creating longevity assessment:", error);
      res.status(500).json({
        success: false,
        message: "Failed to submit assessment. Please try again.",
      });
    }
  });

  return httpServer;
}
