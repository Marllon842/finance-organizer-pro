import { useState } from "react";
import { Plus, CreditCard, Pencil, Trash2 } from "lucide-react";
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
import { useDebts, useCreateDebt, useUpdateDebt, useDeleteDebt, formatCurrency, toCents, toDollars, Debt } from "@/hooks/use-finance";

const formSchema = z.object({
  name: z.string().min(2, "O nome é obrigatório"),
  amount: z.coerce.number().min(0.01, "O valor deve ser maior que zero"),
});

type FormValues = z.infer<typeof formSchema>;

export default function Debts() {
  const { data: debts = [], isLoading } = useDebts();
  const createDebt = useCreateDebt();
  const updateDebt = useUpdateDebt();
  const deleteDebt = useDeleteDebt();

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingDebt, setEditingDebt] = useState<Debt | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", amount: 0 },
  });

  const onSubmit = (data: FormValues) => {
    const payload = {
      name: data.name,
      amount: toCents(data.amount),
    };

    if (editingDebt) {
      updateDebt.mutate(
        { id: editingDebt.id, data: payload },
        {
          onSuccess: () => {
            setEditingDebt(null);
            form.reset();
          },
        }
      );
    } else {
      createDebt.mutate(payload, {
        onSuccess: () => {
          setIsCreateOpen(false);
          form.reset();
        },
      });
    }
  };

  const openEdit = (debt: Debt) => {
    form.reset({
      name: debt.name,
      amount: toDollars(debt.amount),
    });
    setEditingDebt(debt);
  };

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto w-full space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-display font-bold tracking-tight text-warning">Dívidas</h1>
          <p className="text-muted-foreground mt-1">Gerencie e elimine suas obrigações financeiras.</p>
        </div>

        <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
          <DialogTrigger asChild>
            <Button className="rounded-xl bg-warning hover:bg-warning/90 text-warning-foreground shadow-lg shadow-warning/20 hover-elevate active-elevate-2 h-11 px-6">
              <Plus className="h-5 w-5 mr-2" />
              Adicionar Dívida
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md rounded-2xl">
            <DialogHeader>
              <DialogTitle className="font-display text-2xl">Registrar Nova Dívida</DialogTitle>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 mt-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nome da Dívida</FormLabel>
                      <FormControl>
                        <Input placeholder="ex: Cartão de Crédito, Empréstimo" className="h-12 rounded-xl" {...field} />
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
                      <FormLabel>Valor Devido (R$)</FormLabel>
                      <FormControl>
                        <Input type="number" step="0.01" placeholder="0.00" className="h-12 rounded-xl" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full h-12 rounded-xl bg-warning hover:bg-warning/90 text-warning-foreground text-md font-medium" disabled={createDebt.isPending}>
                  {createDebt.isPending ? "Salvando..." : "Salvar Dívida"}
                </Button>
              </form>
            </Form>
          </DialogContent>
        </Dialog>

        {/* Edit Dialog */}
        <Dialog open={!!editingDebt} onOpenChange={(open) => !open && setEditingDebt(null)}>
          <DialogContent className="sm:max-w-md rounded-2xl">
            <DialogHeader>
              <DialogTitle className="font-display text-2xl">Editar Dívida</DialogTitle>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 mt-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nome da Dívida</FormLabel>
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
                      <FormLabel>Valor Devido (R$)</FormLabel>
                      <FormControl>
                        <Input type="number" step="0.01" className="h-12 rounded-xl" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full h-12 rounded-xl bg-warning hover:bg-warning/90 text-warning-foreground text-md font-medium" disabled={updateDebt.isPending}>
                  {updateDebt.isPending ? "Atualizando..." : "Atualizar Dívida"}
                </Button>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="space-y-4">
        {isLoading ? (
          <div className="space-y-4">
            {[1, 2].map((i) => (
              <Card key={i} className="rounded-2xl"><CardContent className="h-20 p-6 flex items-center"><div className="w-full h-4 bg-muted animate-pulse rounded" /></CardContent></Card>
            ))}
          </div>
        ) : debts.length === 0 ? (
          <div className="text-center py-20 border-2 border-dashed border-border/50 rounded-3xl bg-secondary/20">
            <CreditCard className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
            <h3 className="text-lg font-medium text-foreground">Você está livre de dívidas!</h3>
            <p className="text-muted-foreground mt-1">Aproveite a liberdade.</p>
          </div>
        ) : (
          debts.map((debt) => (
            <Card key={debt.id} className="rounded-2xl border-border/50 shadow-sm hover:shadow-md transition-shadow group">
              <CardContent className="p-4 sm:p-6 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="hidden sm:flex h-12 w-12 rounded-full bg-warning/10 items-center justify-center">
                    <CreditCard className="h-5 w-5 text-warning" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{debt.name}</h3>
                    <p className="text-xs text-muted-foreground">
                      {new Date(debt.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-display font-bold text-xl text-foreground">
                    {formatCurrency(debt.amount)}
                  </span>
                  <div className="flex gap-1 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary" onClick={() => openEdit(debt)}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive" onClick={() => {
                      if(confirm("Excluir este registro de dívida?")) deleteDebt.mutate(debt.id);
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
