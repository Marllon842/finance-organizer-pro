import { 
  ArrowUpRight, 
  ArrowDownRight, 
  CreditCard, 
  Wallet,
  Activity
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useSummary, formatCurrency } from "@/hooks/use-finance";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as RechartsTooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';

export default function Dashboard() {
  const { data: summary, isLoading, error } = useSummary();

  if (error) {
    return (
      <div className="p-8 h-full flex flex-col items-center justify-center text-center">
        <div className="h-16 w-16 bg-destructive/10 text-destructive rounded-full flex items-center justify-center mb-4">
          <Activity className="h-8 w-8" />
        </div>
        <h2 className="text-2xl font-display font-bold">Falha ao carregar dashboard</h2>
        <p className="text-muted-foreground mt-2">Por favor, tente atualizar a página.</p>
      </div>
    );
  }

  const chartData = summary ? [
    { name: 'Renda', value: summary.totalIncome / 100, color: 'hsl(var(--primary))' },
    { name: 'Despesas', value: summary.totalExpenses / 100, color: 'hsl(var(--destructive))' },
    { name: 'Dívidas', value: summary.totalDebts / 100, color: 'hsl(var(--warning))' },
  ] : [];

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto w-full space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl md:text-4xl font-display font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Aqui está sua visão financeira geral.</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {/* Balance Card - The most prominent */}
        <Card className="relative overflow-hidden border-0 shadow-lg shadow-primary/10 bg-gradient-to-br from-primary to-emerald-700 text-primary-foreground hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
          <div className="absolute right-0 top-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10 transition-transform group-hover:scale-150 duration-700" />
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0 relative z-10">
            <CardTitle className="text-sm font-medium text-primary-foreground/80">Saldo Restante</CardTitle>
            <Wallet className="h-4 w-4 text-primary-foreground/80" />
          </CardHeader>
          <CardContent className="relative z-10">
            {isLoading ? (
              <Skeleton className="h-10 w-2/3 bg-primary-foreground/20" />
            ) : (
              <div className="text-3xl md:text-4xl font-display font-bold tracking-tight">
                {formatCurrency(summary?.remainingBalance || 0)}
              </div>
            )}
            <p className="text-xs text-primary-foreground/70 mt-1">Disponível para gastar ou poupar</p>
          </CardContent>
        </Card>

        {/* Income Card */}
        <Card className="bg-card border-border/50 shadow-sm hover:shadow-md transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-muted-foreground">Renda Total</CardTitle>
            <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
              <ArrowUpRight className="h-4 w-4 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <Skeleton className="h-8 w-1/2" />
            ) : (
              <div className="text-2xl font-display font-bold text-foreground">
                {formatCurrency(summary?.totalIncome || 0)}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Expenses Card */}
        <Card className="bg-card border-border/50 shadow-sm hover:shadow-md transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-muted-foreground">Despesas Totais</CardTitle>
            <div className="h-8 w-8 rounded-full bg-destructive/10 flex items-center justify-center">
              <ArrowDownRight className="h-4 w-4 text-destructive" />
            </div>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <Skeleton className="h-8 w-1/2" />
            ) : (
              <div className="text-2xl font-display font-bold text-foreground">
                {formatCurrency(summary?.totalExpenses || 0)}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Debts Card */}
        <Card className="bg-card border-border/50 shadow-sm hover:shadow-md transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-muted-foreground">Dívidas Totais</CardTitle>
            <div className="h-8 w-8 rounded-full bg-warning/10 flex items-center justify-center">
              <CreditCard className="h-4 w-4 text-warning" />
            </div>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <Skeleton className="h-8 w-1/2" />
            ) : (
              <div className="text-2xl font-display font-bold text-foreground">
                {formatCurrency(summary?.totalDebts || 0)}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Chart Section */}
      <Card className="col-span-4 border-border/50 shadow-sm overflow-hidden">
        <CardHeader className="bg-secondary/30 border-b border-border/50">
          <CardTitle className="font-display">Visão Geral Financeira</CardTitle>
        </CardHeader>
        <CardContent className="p-6 pt-8 h-[400px]">
          {isLoading ? (
            <Skeleton className="w-full h-full rounded-xl" />
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }} barSize={60}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 13, fontWeight: 500 }} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 13 }}
                  tickFormatter={(value) => `R$${value}`}
                  dx={-10}
                />
                <RechartsTooltip 
                  cursor={{ fill: 'hsl(var(--secondary))' }}
                  contentStyle={{ 
                    borderRadius: '12px', 
                    border: '1px solid hsl(var(--border))',
                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
                  }}
                  formatter={(value: number) => [`R$${value.toLocaleString()}`, 'Valor']}
                />
                <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
