import { sql } from "drizzle-orm";
import { pgTable, text, varchar, serial, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const consultationRequests = pgTable("consultation_requests", {
  id: serial("id").primaryKey(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  interest: text("interest").notNull(),
  message: text("message").notNull(),
  status: text("status").notNull().default("new"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertConsultationRequestSchema = createInsertSchema(consultationRequests, {
  email: z.string().email("Please enter a valid email address"),
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  interest: z.string().min(1, "Please select your area of interest"),
  message: z.string().min(1, "Message is required"),
}).omit({
  id: true,
  createdAt: true,
  status: true,
});

export type InsertConsultationRequest = z.infer<typeof insertConsultationRequestSchema>;
export type ConsultationRequest = typeof consultationRequests.$inferSelect;

export const newsletterSubscribers = pgTable("newsletter_subscribers", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertNewsletterSchema = createInsertSchema(newsletterSubscribers, {
  email: z.string().email("Please enter a valid email address"),
}).omit({
  id: true,
  createdAt: true,
});

export type InsertNewsletterSubscriber = z.infer<typeof insertNewsletterSchema>;
export type NewsletterSubscriber = typeof newsletterSubscribers.$inferSelect;

export const assessmentSubmissions = pgTable("assessment_submissions", {
  id: serial("id").primaryKey(),
  fullName: text("full_name").notNull(),
  phone: text("phone").notNull(),
  dateOfBirth: text("date_of_birth").notNull(),
  diagnosedConditions: text("diagnosed_conditions").notNull(),
  diagnosedConditionsDetails: text("diagnosed_conditions_details"),
  currentMedications: text("current_medications").notNull(),
  currentMedicationsDetails: text("current_medications_details"),
  previousSurgeries: text("previous_surgeries").notNull(),
  previousSurgeriesDetails: text("previous_surgeries_details"),
  familyHistory: text("family_history").notNull(),
  familyHistoryDetails: text("family_history_details"),
  allergies: text("allergies").notNull(),
  allergiesDetails: text("allergies_details"),
  exerciseRoutine: text("exercise_routine").notNull(),
  dietDescription: text("diet_description").notNull(),
  stressManagement: text("stress_management").notNull(),
  sleepHours: text("sleep_hours").notNull(),
  stressFrequency: text("stress_frequency").notNull(),
  anxietyFrequency: text("anxiety_frequency").notNull(),
  mentalHealthSupport: text("mental_health_support").notNull(),
  mentalHealthSupportDetails: text("mental_health_support_details"),
  smokingStatus: text("smoking_status").notNull(),
  smokingDetails: text("smoking_details"),
  recreationalDrugs: text("recreational_drugs").notNull(),
  recreationalDrugsDetails: text("recreational_drugs_details"),
  alcoholConsumption: text("alcohol_consumption").notNull(),
  alcoholUnits: text("alcohol_units"),
  healthGoals: text("health_goals").notNull(),
  pastProgrammes: text("past_programmes").notNull(),
  healthSatisfaction: text("health_satisfaction").notNull(),
  gdprConsent: text("gdpr_consent").notNull(),
  accessibilityNeeds: text("accessibility_needs").notNull(),
  accessibilityNeedsDetails: text("accessibility_needs_details"),
  additionalComments: text("additional_comments"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertAssessmentSchema = createInsertSchema(assessmentSubmissions, {
  fullName: z.string().min(1, "Full name is required"),
  phone: z.string().min(1, "Phone number is required"),
  dateOfBirth: z.string().min(1, "Date of birth is required"),
  diagnosedConditions: z.string().min(1, "This field is required"),
  currentMedications: z.string().min(1, "This field is required"),
  previousSurgeries: z.string().min(1, "This field is required"),
  familyHistory: z.string().min(1, "This field is required"),
  allergies: z.string().min(1, "This field is required"),
  exerciseRoutine: z.string().min(1, "This field is required"),
  dietDescription: z.string().min(1, "This field is required"),
  stressManagement: z.string().min(1, "This field is required"),
  sleepHours: z.string().min(1, "This field is required"),
  stressFrequency: z.string().min(1, "This field is required"),
  anxietyFrequency: z.string().min(1, "This field is required"),
  mentalHealthSupport: z.string().min(1, "This field is required"),
  smokingStatus: z.string().min(1, "This field is required"),
  recreationalDrugs: z.string().min(1, "This field is required"),
  alcoholConsumption: z.string().min(1, "This field is required"),
  healthGoals: z.string().min(1, "This field is required"),
  pastProgrammes: z.string().min(1, "This field is required"),
  healthSatisfaction: z.string().min(1, "This field is required"),
  gdprConsent: z.string().min(1, "Consent is required"),
  accessibilityNeeds: z.string().min(1, "This field is required"),
}).omit({
  id: true,
  createdAt: true,
});

export type InsertAssessment = z.infer<typeof insertAssessmentSchema>;
export type AssessmentSubmission = typeof assessmentSubmissions.$inferSelect;
