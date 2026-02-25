import {
  users, incomes, debts, expenses,
  type User, type InsertUser, type UpsertUser,
  type Income, type InsertIncome, type UpdateIncomeRequest,
  type Debt, type InsertDebt, type UpdateDebtRequest,
  type Expense, type InsertExpense, type UpdateExpenseRequest,
  type FinancialSummary
} from "@shared/schema";
import { db } from "./db";
import { eq, and, desc, sql } from "drizzle-orm";

export interface IStorage {
  // We keep IAuthStorage separate, but we need these methods
  getUser(id: string): Promise<User | undefined>;
  
  // Incomes
  getIncomes(userId: string): Promise<Income[]>;
  createIncome(userId: string, income: InsertIncome): Promise<Income>;
  updateIncome(id: number, userId: string, updates: UpdateIncomeRequest): Promise<Income | undefined>;
  deleteIncome(id: number, userId: string): Promise<boolean>;

  // Debts
  getDebts(userId: string): Promise<Debt[]>;
  createDebt(userId: string, debt: InsertDebt): Promise<Debt>;
  updateDebt(id: number, userId: string, updates: UpdateDebtRequest): Promise<Debt | undefined>;
  deleteDebt(id: number, userId: string): Promise<boolean>;

  // Expenses
  getExpenses(userId: string): Promise<Expense[]>;
  createExpense(userId: string, expense: InsertExpense): Promise<Expense>;
  updateExpense(id: number, userId: string, updates: UpdateExpenseRequest): Promise<Expense | undefined>;
  deleteExpense(id: number, userId: string): Promise<boolean>;

  // Summary
  getFinancialSummary(userId: string): Promise<FinancialSummary>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  // Incomes
  async getIncomes(userId: string): Promise<Income[]> {
    return await db.select().from(incomes).where(eq(incomes.userId, userId)).orderBy(desc(incomes.createdAt));
  }

  async createIncome(userId: string, income: InsertIncome): Promise<Income> {
    const [newIncome] = await db.insert(incomes).values({ ...income, userId }).returning();
    return newIncome;
  }

  async updateIncome(id: number, userId: string, updates: UpdateIncomeRequest): Promise<Income | undefined> {
    const [updated] = await db.update(incomes)
      .set(updates)
      .where(and(eq(incomes.id, id), eq(incomes.userId, userId)))
      .returning();
    return updated;
  }

  async deleteIncome(id: number, userId: string): Promise<boolean> {
    const [deleted] = await db.delete(incomes)
      .where(and(eq(incomes.id, id), eq(incomes.userId, userId)))
      .returning();
    return !!deleted;
  }

  // Debts
  async getDebts(userId: string): Promise<Debt[]> {
    return await db.select().from(debts).where(eq(debts.userId, userId)).orderBy(desc(debts.createdAt));
  }

  async createDebt(userId: string, debt: InsertDebt): Promise<Debt> {
    const [newDebt] = await db.insert(debts).values({ ...debt, userId }).returning();
    return newDebt;
  }

  async updateDebt(id: number, userId: string, updates: UpdateDebtRequest): Promise<Debt | undefined> {
    const [updated] = await db.update(debts)
      .set(updates)
      .where(and(eq(debts.id, id), eq(debts.userId, userId)))
      .returning();
    return updated;
  }

  async deleteDebt(id: number, userId: string): Promise<boolean> {
    const [deleted] = await db.delete(debts)
      .where(and(eq(debts.id, id), eq(debts.userId, userId)))
      .returning();
    return !!deleted;
  }

  // Expenses
  async getExpenses(userId: string): Promise<Expense[]> {
    return await db.select().from(expenses).where(eq(expenses.userId, userId)).orderBy(desc(expenses.date));
  }

  async createExpense(userId: string, expense: InsertExpense): Promise<Expense> {
    const [newExpense] = await db.insert(expenses).values({ ...expense, userId }).returning();
    return newExpense;
  }

  async updateExpense(id: number, userId: string, updates: UpdateExpenseRequest): Promise<Expense | undefined> {
    const [updated] = await db.update(expenses)
      .set(updates)
      .where(and(eq(expenses.id, id), eq(expenses.userId, userId)))
      .returning();
    return updated;
  }

  async deleteExpense(id: number, userId: string): Promise<boolean> {
    const [deleted] = await db.delete(expenses)
      .where(and(eq(expenses.id, id), eq(expenses.userId, userId)))
      .returning();
    return !!deleted;
  }

  // Summary
  async getFinancialSummary(userId: string): Promise<FinancialSummary> {
    const incomeResult = await db.select({ total: sql<number>`COALESCE(SUM(${incomes.amount}), 0)` }).from(incomes).where(eq(incomes.userId, userId));
    const debtResult = await db.select({ total: sql<number>`COALESCE(SUM(${debts.amount}), 0)` }).from(debts).where(eq(debts.userId, userId));
    const expenseResult = await db.select({ total: sql<number>`COALESCE(SUM(${expenses.amount}), 0)` }).from(expenses).where(eq(expenses.userId, userId));

    const totalIncome = Number(incomeResult[0].total);
    const totalDebts = Number(debtResult[0].total);
    const totalExpenses = Number(expenseResult[0].total);

    return {
      totalIncome,
      totalDebts,
      totalExpenses,
      remainingBalance: totalIncome - totalDebts - totalExpenses,
    };
  }
}

export const storage = new DatabaseStorage();