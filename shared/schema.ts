import { pgTable, text, serial, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const leads = pgTable("leads", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const diagnosticSubmissions = pgTable("diagnostic_submissions", {
  id: serial("id").primaryKey(),
  answers: jsonb("answers").notNull(), // Store the answers to the 7 questions
  email: text("email").notNull(),
  resultSummary: text("result_summary"), // Placeholder for generated result
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertLeadSchema = createInsertSchema(leads).omit({ id: true, createdAt: true });
export const insertDiagnosticSchema = createInsertSchema(diagnosticSubmissions).omit({ id: true, createdAt: true, resultSummary: true });

export type Lead = typeof leads.$inferSelect;
export type InsertLead = z.infer<typeof insertLeadSchema>;

export type DiagnosticSubmission = typeof diagnosticSubmissions.$inferSelect;
export type InsertDiagnostic = z.infer<typeof insertDiagnosticSchema>;

export type CreateLeadRequest = InsertLead;
export type SubmitDiagnosticRequest = InsertDiagnostic;
