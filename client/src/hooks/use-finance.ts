import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";

// --- API Contracts & Types ---
export const summarySchema = z.object({
  totalIncome: z.number(),
  totalDebts: z.number(),
  totalExpenses: z.number(),
  remainingBalance: z.number(),
});

export type FinancialSummary = z.infer<typeof summarySchema>;

// Base schemas corresponding to the backend definitions
export const incomeSchema = z.object({
  id: z.number(),
  userId: z.string(),
  description: z.string(),
  amount: z.number(),
  createdAt: z.string().or(z.date()),
});

export const debtSchema = z.object({
  id: z.number(),
  userId: z.string(),
  name: z.string(),
  amount: z.number(),
  createdAt: z.string().or(z.date()),
});

export const expenseSchema = z.object({
  id: z.number(),
  userId: z.string(),
  description: z.string(),
  amount: z.number(),
  date: z.string().or(z.date()),
});

export type Income = z.infer<typeof incomeSchema>;
export type Debt = z.infer<typeof debtSchema>;
export type Expense = z.infer<typeof expenseSchema>;

// Helper for generic API requests
async function fetchApi(path: string, options?: RequestInit) {
  const res = await fetch(path, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
    credentials: "include",
  });
  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(error.message || "An error occurred");
  }
  // Return null for 204 No Content
  if (res.status === 204) return null;
  return res.json();
}

// --- Hooks ---

export function useSummary() {
  return useQuery({
    queryKey: ["/api/summary"],
    queryFn: async () => {
      const data = await fetchApi("/api/summary");
      return summarySchema.parse(data);
    },
  });
}

// Incomes
export function useIncomes() {
  return useQuery({
    queryKey: ["/api/incomes"],
    queryFn: async () => {
      const data = await fetchApi("/api/incomes");
      return z.array(incomeSchema).parse(data);
    },
  });
}

export function useCreateIncome() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: { description: string; amount: number }) => {
      return fetchApi("/api/incomes", {
        method: "POST",
        body: JSON.stringify(data),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/incomes"] });
      queryClient.invalidateQueries({ queryKey: ["/api/summary"] });
    },
  });
}

export function useUpdateIncome() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, data }: { id: number; data: Partial<{ description: string; amount: number }> }) => {
      return fetchApi(`/api/incomes/${id}`, {
        method: "PATCH",
        body: JSON.stringify(data),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/incomes"] });
      queryClient.invalidateQueries({ queryKey: ["/api/summary"] });
    },
  });
}

export function useDeleteIncome() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      return fetchApi(`/api/incomes/${id}`, { method: "DELETE" });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/incomes"] });
      queryClient.invalidateQueries({ queryKey: ["/api/summary"] });
    },
  });
}

// Debts
export function useDebts() {
  return useQuery({
    queryKey: ["/api/debts"],
    queryFn: async () => {
      const data = await fetchApi("/api/debts");
      return z.array(debtSchema).parse(data);
    },
  });
}

export function useCreateDebt() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: { name: string; amount: number }) => {
      return fetchApi("/api/debts", {
        method: "POST",
        body: JSON.stringify(data),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/debts"] });
      queryClient.invalidateQueries({ queryKey: ["/api/summary"] });
    },
  });
}

export function useUpdateDebt() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, data }: { id: number; data: Partial<{ name: string; amount: number }> }) => {
      return fetchApi(`/api/debts/${id}`, {
        method: "PATCH",
        body: JSON.stringify(data),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/debts"] });
      queryClient.invalidateQueries({ queryKey: ["/api/summary"] });
    },
  });
}

export function useDeleteDebt() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      return fetchApi(`/api/debts/${id}`, { method: "DELETE" });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/debts"] });
      queryClient.invalidateQueries({ queryKey: ["/api/summary"] });
    },
  });
}

// Expenses
export function useExpenses() {
  return useQuery({
    queryKey: ["/api/expenses"],
    queryFn: async () => {
      const data = await fetchApi("/api/expenses");
      return z.array(expenseSchema).parse(data);
    },
  });
}

export function useCreateExpense() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: { description: string; amount: number; date?: string }) => {
      return fetchApi("/api/expenses", {
        method: "POST",
        body: JSON.stringify(data),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/expenses"] });
      queryClient.invalidateQueries({ queryKey: ["/api/summary"] });
    },
  });
}

export function useUpdateExpense() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, data }: { id: number; data: Partial<{ description: string; amount: number; date: string }> }) => {
      return fetchApi(`/api/expenses/${id}`, {
        method: "PATCH",
        body: JSON.stringify(data),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/expenses"] });
      queryClient.invalidateQueries({ queryKey: ["/api/summary"] });
    },
  });
}

export function useDeleteExpense() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      return fetchApi(`/api/expenses/${id}`, { method: "DELETE" });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/expenses"] });
      queryClient.invalidateQueries({ queryKey: ["/api/summary"] });
    },
  });
}

// Utilities for formatting
export function formatCurrency(cents: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(cents / 100);
}

export function toCents(dollars: number): number {
  return Math.round(dollars * 100);
}

export function toDollars(cents: number): number {
  return cents / 100;
}
