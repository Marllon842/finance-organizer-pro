import { pgTable, text, serial, integer, timestamp, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { relations } from "drizzle-orm";
// Important: export auth models
export * from "./models/auth";
import { users } from "./models/auth";

export const incomes = pgTable("incomes", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull(),
  description: text("description").notNull(),
  amount: integer("amount").notNull(), // stored in cents
  createdAt: timestamp("created_at").defaultNow(),
});

export const debts = pgTable("debts", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull(),
  name: text("name").notNull(),
  amount: integer("amount").notNull(), // stored in cents
  createdAt: timestamp("created_at").defaultNow(),
});

export const expenses = pgTable("expenses", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull(),
  description: text("description").notNull(),
  amount: integer("amount").notNull(), // stored in cents
  date: timestamp("date").notNull().defaultNow(),
});

// Zod schemas
export const insertIncomeSchema = createInsertSchema(incomes).omit({ id: true, createdAt: true, userId: true });
export const insertDebtSchema = createInsertSchema(debts).omit({ id: true, createdAt: true, userId: true });
export const insertExpenseSchema = createInsertSchema(expenses).omit({ id: true, userId: true });

// Explicit API Contract Types
export type Income = typeof incomes.$inferSelect;
export type InsertIncome = z.infer<typeof insertIncomeSchema>;
export type UpdateIncomeRequest = Partial<InsertIncome>;

export type Debt = typeof debts.$inferSelect;
export type InsertDebt = z.infer<typeof insertDebtSchema>;
export type UpdateDebtRequest = Partial<InsertDebt>;

export type Expense = typeof expenses.$inferSelect;
export type InsertExpense = z.infer<typeof insertExpenseSchema>;
export type UpdateExpenseRequest = Partial<InsertExpense>;

// Summary response type
export interface FinancialSummary {
  totalIncome: number;
  totalDebts: number;
  totalExpenses: number;
  remainingBalance: number;
}