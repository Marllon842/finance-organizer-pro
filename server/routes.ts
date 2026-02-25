import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { setupAuth, isAuthenticated, registerAuthRoutes } from "./replit_integrations/auth";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Authentication setup MUST happen first
  await setupAuth(app);
  registerAuthRoutes(app);

  app.get(api.summary.get.path, isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    const summary = await storage.getFinancialSummary(userId);
    res.json(summary);
  });

  // INCOMES
  app.get(api.incomes.list.path, isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    const items = await storage.getIncomes(userId);
    res.json(items);
  });

  app.post(api.incomes.create.path, isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    try {
      const input = api.incomes.create.input.parse(req.body);
      const item = await storage.createIncome(userId, input);
      res.status(201).json(item);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message, field: err.errors[0].path.join('.') });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.patch(api.incomes.update.path, isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    try {
      const input = api.incomes.update.input.parse(req.body);
      const item = await storage.updateIncome(Number(req.params.id), userId, input);
      if (!item) return res.status(404).json({ message: "Not found" });
      res.json(item);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message, field: err.errors[0].path.join('.') });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.delete(api.incomes.delete.path, isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    const deleted = await storage.deleteIncome(Number(req.params.id), userId);
    if (!deleted) return res.status(404).json({ message: "Not found" });
    res.status(204).end();
  });

  // DEBTS
  app.get(api.debts.list.path, isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    const items = await storage.getDebts(userId);
    res.json(items);
  });

  app.post(api.debts.create.path, isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    try {
      const input = api.debts.create.input.parse(req.body);
      const item = await storage.createDebt(userId, input);
      res.status(201).json(item);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message, field: err.errors[0].path.join('.') });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.patch(api.debts.update.path, isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    try {
      const input = api.debts.update.input.parse(req.body);
      const item = await storage.updateDebt(Number(req.params.id), userId, input);
      if (!item) return res.status(404).json({ message: "Not found" });
      res.json(item);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message, field: err.errors[0].path.join('.') });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.delete(api.debts.delete.path, isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    const deleted = await storage.deleteDebt(Number(req.params.id), userId);
    if (!deleted) return res.status(404).json({ message: "Not found" });
    res.status(204).end();
  });

  // EXPENSES
  app.get(api.expenses.list.path, isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    const items = await storage.getExpenses(userId);
    res.json(items);
  });

  app.post(api.expenses.create.path, isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    try {
      const input = api.expenses.create.input.parse(req.body);
      const item = await storage.createExpense(userId, input);
      res.status(201).json(item);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message, field: err.errors[0].path.join('.') });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.patch(api.expenses.update.path, isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    try {
      const input = api.expenses.update.input.parse(req.body);
      const item = await storage.updateExpense(Number(req.params.id), userId, input);
      if (!item) return res.status(404).json({ message: "Not found" });
      res.json(item);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message, field: err.errors[0].path.join('.') });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.delete(api.expenses.delete.path, isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    const deleted = await storage.deleteExpense(Number(req.params.id), userId);
    if (!deleted) return res.status(404).json({ message: "Not found" });
    res.status(204).end();
  });

  return httpServer;
}