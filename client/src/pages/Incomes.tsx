import { useState } from "react";
import { Plus, Wallet, Pencil, Trash2 } from "lucide-react";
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
import { useIncomes, useCreateIncome, useUpdateIncome, useDeleteIncome, formatCurrency, toCents, toDollars, Income } from "@/hooks/use-finance";

// Form schema expects dollars, converts on submit
const formSchema = z.object({
  description: z.string().min(2, "A descrição é obrigatória"),
  amount: z.coerce.number().min(0.01, "O valor deve ser maior que zero"),
});

type FormValues = z.infer<typeof formSchema>;

export default function Incomes() {
  const { data: incomes = [], isLoading } = useIncomes();
  const createIncome = useCreateIncome();
  const updateIncome = useUpdateIncome();
  const deleteIncome = useDeleteIncome();

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingIncome, setEditingIncome] = useState<Income | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { description: "", amount: 0 },
  });

  const onSubmit = (data: FormValues) => {
    const payload = {
      description: data.description,
      amount: toCents(data.amount),
    };

    if (editingIncome) {
      updateIncome.mutate(
        { id: editingIncome.id, data: payload },
        {
          onSuccess: () => {
            setEditingIncome(null);
            form.reset();
          },
        }
      );
    } else {
      createIncome.mutate(payload, {
        onSuccess: () => {
          setIsCreateOpen(false);
          form.reset();
        },
      });
    }
  };

  const openEdit = (income: Income) => {
    form.reset({
      description: income.description,
      amount: toDollars(income.amount),
    });
    setEditingIncome(income);
  };

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto w-full space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-display font-bold tracking-tight text-primary">Rendas</h1>
          <p className="text-muted-foreground mt-1">Acompanhe todas as suas fontes de receita.</p>
        </div>

        <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
          <DialogTrigger asChild>
            <Button className="rounded-xl bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 hover-elevate active-elevate-2 h-11 px-6">
              <Plus className="h-5 w-5 mr-2" />
              Adicionar Renda
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md rounded-2xl">
            <DialogHeader>
              <DialogTitle className="font-display text-2xl">Registrar Nova Renda</DialogTitle>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 mt-4">
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Fonte / Descrição</FormLabel>
                      <FormControl>
                        <Input placeholder="ex: Salário, Freelance" className="h-12 rounded-xl" {...field} />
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
                <Button type="submit" className="w-full h-12 rounded-xl text-md font-medium" disabled={createIncome.isPending}>
                  {createIncome.isPending ? "Salvando..." : "Salvar Renda"}
                </Button>
              </form>
            </Form>
          </DialogContent>
        </Dialog>

        {/* Edit Dialog */}
        <Dialog open={!!editingIncome} onOpenChange={(open) => !open && setEditingIncome(null)}>
          <DialogContent className="sm:max-w-md rounded-2xl">
            <DialogHeader>
              <DialogTitle className="font-display text-2xl">Editar Renda</DialogTitle>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 mt-4">
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Fonte / Descrição</FormLabel>
                      <FormControl>
                        <Input placeholder="ex: Salário" className="h-12 rounded-xl" {...field} />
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
                <Button type="submit" className="w-full h-12 rounded-xl text-md font-medium" disabled={updateIncome.isPending}>
                  {updateIncome.isPending ? "Atualizando..." : "Atualizar Renda"}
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
        ) : incomes.length === 0 ? (
          <div className="text-center py-20 border-2 border-dashed border-border/50 rounded-3xl bg-secondary/20">
            <Wallet className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
            <h3 className="text-lg font-medium text-foreground">Nenhuma renda registrada ainda</h3>
            <p className="text-muted-foreground mt-1">Comece a acompanhar sua riqueza hoje mesmo.</p>
          </div>
        ) : (
          incomes.map((income) => (
            <Card key={income.id} className="rounded-2xl border-border/50 shadow-sm hover:shadow-md transition-shadow group">
              <CardContent className="p-4 sm:p-6 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="hidden sm:flex h-12 w-12 rounded-full bg-primary/10 items-center justify-center">
                    <Wallet className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{income.description}</h3>
                    <p className="text-xs text-muted-foreground">
                      {new Date(income.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-display font-bold text-xl text-foreground">
                    {formatCurrency(income.amount)}
                  </span>
                  <div className="flex gap-1 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary" onClick={() => openEdit(income)}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive" onClick={() => {
                      if(confirm("Excluir este registro de renda?")) deleteIncome.mutate(income.id);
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
