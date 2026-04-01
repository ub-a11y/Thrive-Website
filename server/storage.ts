import { drizzle } from "drizzle-orm/node-postgres";
import { eq, desc } from "drizzle-orm";
import pg from "pg";
import { 
  type User, 
  type InsertUser, 
  users,
  type ConsultationRequest,
  type InsertConsultationRequest,
  consultationRequests,
  type NewsletterSubscriber,
  type InsertNewsletterSubscriber,
  newsletterSubscribers,
  type AssessmentSubmission,
  type InsertAssessment,
  assessmentSubmissions,
  type LongevityAssessment,
  type InsertLongevityAssessment,
  longevityAssessments
} from "@shared/schema";

const { Pool } = pg;

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createConsultationRequest(request: InsertConsultationRequest): Promise<ConsultationRequest>;
  getAllConsultationRequests(): Promise<ConsultationRequest[]>;
  createNewsletterSubscriber(email: InsertNewsletterSubscriber): Promise<NewsletterSubscriber>;
  createAssessmentSubmission(assessment: InsertAssessment): Promise<AssessmentSubmission>;
  createLongevityAssessment(assessment: InsertLongevityAssessment): Promise<LongevityAssessment>;
}

let pool: InstanceType<typeof Pool> | null = null;
let db: ReturnType<typeof drizzle> | null = null;

function getDb() {
  if (!db) {
    if (!process.env.DATABASE_URL) {
      throw new Error("DATABASE_URL is not set");
    }
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      connectionTimeoutMillis: 10000,
      idleTimeoutMillis: 30000,
      max: 10,
    });

    pool.on("error", (err) => {
      console.error("Unexpected database pool error:", err);
    });

    db = drizzle(pool);
  }
  return db;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const result = await getDb().select().from(users).where(eq(users.id, id)).limit(1);
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await getDb().select().from(users).where(eq(users.username, username)).limit(1);
    return result[0];
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const result = await getDb().insert(users).values(insertUser).returning();
    return result[0];
  }

  async createConsultationRequest(request: InsertConsultationRequest): Promise<ConsultationRequest> {
    const result = await getDb().insert(consultationRequests).values(request).returning();
    return result[0];
  }

  async getAllConsultationRequests(): Promise<ConsultationRequest[]> {
    return await getDb().select().from(consultationRequests).orderBy(desc(consultationRequests.createdAt));
  }

  async createNewsletterSubscriber(subscriber: InsertNewsletterSubscriber): Promise<NewsletterSubscriber> {
    const result = await getDb().insert(newsletterSubscribers).values(subscriber).returning();
    return result[0];
  }

  async createAssessmentSubmission(assessment: InsertAssessment): Promise<AssessmentSubmission> {
    const result = await getDb().insert(assessmentSubmissions).values(assessment).returning();
    return result[0];
  }

  async createLongevityAssessment(assessment: InsertLongevityAssessment): Promise<LongevityAssessment> {
    const result = await getDb().insert(longevityAssessments).values(assessment).returning();
    return result[0];
  }
}

export const storage = new DatabaseStorage();
