import { db } from "./db";
import {
  leads, diagnosticSubmissions,
  type InsertLead, type Lead,
  type InsertDiagnostic, type DiagnosticSubmission
} from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  createLead(lead: InsertLead): Promise<Lead>;
  createDiagnosticSubmission(submission: InsertDiagnostic): Promise<DiagnosticSubmission>;
}

export class DatabaseStorage implements IStorage {
  async createLead(insertLead: InsertLead): Promise<Lead> {
    const [lead] = await db.insert(leads).values(insertLead).returning();
    return lead;
  }

  async createDiagnosticSubmission(submission: InsertDiagnostic): Promise<DiagnosticSubmission> {
    const [result] = await db.insert(diagnosticSubmissions).values(submission).returning();
    return result;
  }
}

export const storage = new DatabaseStorage();
