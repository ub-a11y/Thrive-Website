import { sql } from "drizzle-orm";
import { pgTable, text, varchar, serial, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
// drizzle-zod produces Zod v3 schemas, so the per-field overrides passed to
// createInsertSchema must also be Zod v3. Do not switch this to "zod/v4".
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
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  ageRange: text("age_range").notNull(),
  helpWith: text("help_with").notNull(),
  successOutcome: text("success_outcome").notNull(),
  diagnosedConditions: text("diagnosed_conditions").notNull(),
  prescriptionMedication: text("prescription_medication").notNull(),
  medicationsList: text("medications_list"),
  lifestyleStatement: text("lifestyle_statement").notNull(),
  sleepQuality: text("sleep_quality").notNull(),
  weeklyActivity: text("weekly_activity").notNull(),
  supportType: text("support_type").notNull(),
  readiness: text("readiness").notNull(),
  doctorNotes: text("doctor_notes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertAssessmentSchema = createInsertSchema(assessmentSubmissions, {
  fullName: z.string().min(1, "Full name is required"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(1, "Phone number is required"),
  ageRange: z.string().min(1, "Please select your age range"),
  helpWith: z.string().min(1, "Please select at least one option"),
  successOutcome: z.string().min(1, "This field is required"),
  diagnosedConditions: z.string().min(1, "Please select at least one option"),
  prescriptionMedication: z.string().min(1, "This field is required"),
  lifestyleStatement: z.string().min(1, "Please select an option"),
  sleepQuality: z.string().min(1, "Please select an option"),
  weeklyActivity: z.string().min(1, "Please select an option"),
  supportType: z.string().min(1, "Please select an option"),
  readiness: z.string().min(1, "Please select an option"),
}).omit({
  id: true,
  createdAt: true,
});

export type InsertAssessment = z.infer<typeof insertAssessmentSchema>;
export type AssessmentSubmission = typeof assessmentSubmissions.$inferSelect;

export const longevityAssessments = pgTable("longevity_assessments", {
  id: serial("id").primaryKey(),
  fullName: text("full_name").notNull(),
  phone: text("phone").notNull(),
  dateOfBirth: text("date_of_birth").notNull(),
  chronicIllnesses: text("chronic_illnesses").notNull(),
  chronicIllnessesDetails: text("chronic_illnesses_details"),
  surgeriesHospitalStays: text("surgeries_hospital_stays"),
  surgeriesDetails: text("surgeries_details"),
  currentMedications: text("current_medications").notNull(),
  medicationsDetails: text("medications_details"),
  knownAllergies: text("known_allergies"),
  allergiesDetails: text("allergies_details"),
  familyIllnesses: text("family_illnesses"),
  familyIllnessesDetails: text("family_illnesses_details"),
  dailyDiet: text("daily_diet").notNull(),
  weeklyActivity: text("weekly_activity"),
  dailyRoutine: text("daily_routine"),
  sleepHours: text("sleep_hours"),
  feelingDepressed: text("feeling_depressed"),
  feelingLowInterest: text("feeling_low_interest"),
  anxietyStress: text("anxiety_stress"),
  anxietyDetails: text("anxiety_details"),
  smokesTobacco: text("smokes_tobacco"),
  alcoholConsumption: text("alcohol_consumption"),
  recreationalDrugs: text("recreational_drugs"),
  recreationalDrugsDetails: text("recreational_drugs_details"),
  mainGoals: text("main_goals").notNull(),
  pastProgrammes: text("past_programmes"),
  healthSatisfaction: text("health_satisfaction"),
  consentGiven: text("consent_given").notNull(),
  accessibilityNeeds: text("accessibility_needs"),
  accessibilityDetails: text("accessibility_details"),
  anythingElse: text("anything_else"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertLongevityAssessmentSchema = createInsertSchema(longevityAssessments, {
  fullName: z.string().min(1, "Full name is required"),
  phone: z.string().min(1, "Phone number is required"),
  dateOfBirth: z.string().min(1, "Date of birth is required"),
  chronicIllnesses: z.string().min(1, "This field is required"),
  currentMedications: z.string().min(1, "This field is required"),
  dailyDiet: z.string().min(1, "This field is required"),
  mainGoals: z.string().min(1, "This field is required"),
  consentGiven: z.string().min(1, "Consent is required"),
}).omit({
  id: true,
  createdAt: true,
});

export type InsertLongevityAssessment = z.infer<typeof insertLongevityAssessmentSchema>;
export type LongevityAssessment = typeof longevityAssessments.$inferSelect;
