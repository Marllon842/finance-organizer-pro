import { useState } from "react";
import { Plus, ReceiptText, Pencil, Trash2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useExpenses, useCreateExpense, useUpdateExpense, useDeleteExpense, formatCurrency, toCents, toDollars, Expense } from "@/hooks/use-finance";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

// Form schema expects dollars, converts on submit
const formSchema = z.object({
  description: z.string().min(2, "A descrição é obrigatória"),
  amount: z.coerce.number().min(0.01, "O valor deve ser maior que zero"),
  date: z.string().min(1, "A data é obrigatória"),
});

type FormValues = z.infer<typeof formSchema>;

export default function Expenses() {
  const { data: expenses = [], isLoading } = useExpenses();
  const createExpense = useCreateExpense();
  const updateExpense = useUpdateExpense();
  const deleteExpense = useDeleteExpense();

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { 
      description: "", 
      amount: 0, 
      date: format(new Date(), 'yyyy-MM-dd') 
    },
  });

  const onSubmit = (data: FormValues) => {
    console.log("Submitting expense:", data);
    const payload = {
      description: data.description,
      amount: toCents(data.amount),
      date: new Date(data.date + 'T12:00:00Z').toISOString(),
    };

    if (editingExpense) {
      updateExpense.mutate(
        { id: editingExpense.id, data: payload },
        {
          onSuccess: () => {
            setEditingExpense(null);
            form.reset();
          },
        }
      );
    } else {
      createExpense.mutate(payload, {
        onSuccess: () => {
          setIsCreateOpen(false);
          form.reset({ 
            description: "", 
            amount: 0, 
            date: format(new Date(), 'yyyy-MM-dd') 
          });
        },
      });
    }
  };

  const openEdit = (expense: Expense) => {
    form.reset({
      description: expense.description,
      amount: toDollars(expense.amount),
      date: format(new Date(expense.date), 'yyyy-MM-dd'),
    });
    setEditingExpense(expense);
  };

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto w-full space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-display font-bold tracking-tight text-destructive">Despesas</h1>
          <p className="text-muted-foreground mt-1">Monitore e controle seus gastos diários.</p>
        </div>

        <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
          <DialogTrigger asChild>
            <Button className="rounded-xl bg-destructive hover:bg-destructive/90 text-destructive-foreground shadow-lg shadow-destructive/20 hover-elevate active-elevate-2 h-11 px-6">
              <Plus className="h-5 w-5 mr-2" />
              Adicionar Despesa
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md rounded-2xl">
            <DialogHeader>
              <DialogTitle className="font-display text-2xl">Registrar Nova Despesa</DialogTitle>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 mt-4">
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Descrição</FormLabel>
                      <FormControl>
                        <Input placeholder="ex: Supermercado, Aluguel" className="h-12 rounded-xl" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="amount"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Valor (R$)</FormLabel>
                      <FormControl>
                        <Input type="number" step="0.01" placeholder="0.00" className="h-12 rounded-xl" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="date"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Data</FormLabel>
                      <FormControl>
                        <Input type="date" className="h-12 rounded-xl block" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full h-12 rounded-xl bg-destructive hover:bg-destructive/90 text-destructive-foreground text-md font-medium" disabled={createExpense.isPending}>
                  {createExpense.isPending ? "Salvando..." : "Salvar Despesa"}
                </Button>
              </form>
            </Form>
          </DialogContent>
        </Dialog>

        {/* Edit Dialog */}
        <Dialog open={!!editingExpense} onOpenChange={(open) => !open && setEditingExpense(null)}>
          <DialogContent className="sm:max-w-md rounded-2xl">
            <DialogHeader>
              <DialogTitle className="font-display text-2xl">Editar Despesa</DialogTitle>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 mt-4">
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Descrição</FormLabel>
                      <FormControl>
                        <Input className="h-12 rounded-xl" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="amount"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Valor (R$)</FormLabel>
                      <FormControl>
                        <Input type="number" step="0.01" className="h-12 rounded-xl" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="date"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Data</FormLabel>
                      <FormControl>
                        <Input type="date" className="h-12 rounded-xl block" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full h-12 rounded-xl bg-destructive hover:bg-destructive/90 text-destructive-foreground text-md font-medium" disabled={updateExpense.isPending}>
                  {updateExpense.isPending ? "Atualizando..." : "Atualizar Despesa"}
                </Button>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="space-y-4">
        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="rounded-2xl"><CardContent className="h-20 p-6 flex items-center"><div className="w-full h-4 bg-muted animate-pulse rounded" /></CardContent></Card>
            ))}
          </div>
        ) : expenses.length === 0 ? (
          <div className="text-center py-20 border-2 border-dashed border-border/50 rounded-3xl bg-secondary/20">
            <ReceiptText className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
            <h3 className="text-lg font-medium text-foreground">Nenhuma despesa registrada</h3>
            <p className="text-muted-foreground mt-1">Bom trabalho! Registre despesas para acompanhar seus gastos.</p>
          </div>
        ) : (
          expenses.map((expense) => (
            <Card key={expense.id} className="rounded-2xl border-border/50 shadow-sm hover:shadow-md transition-shadow group">
              <CardContent className="p-4 sm:p-6 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="hidden sm:flex h-12 w-12 rounded-full bg-destructive/10 items-center justify-center">
                    <ReceiptText className="h-5 w-5 text-destructive" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{expense.description}</h3>
                    <p className="text-xs text-muted-foreground">
                      {format(new Date(expense.date), "d 'de' MMMM, yyyy", { locale: ptBR })}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-display font-bold text-xl text-foreground">
                    -{formatCurrency(expense.amount)}
                  </span>
                  <div className="flex gap-1 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary" onClick={() => openEdit(expense)}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive" onClick={() => {
                      if(confirm("Excluir esta despesa?")) deleteExpense.mutate(expense.id);
                    }}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
