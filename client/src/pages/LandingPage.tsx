import { Shield, TrendingUp, Wallet, ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans selection:bg-primary/20">
      {/* Navegação */}
      <nav className="fixed top-0 w-full z-50 border-b border-border/40 bg-background/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/25">
              <Sparkles className="h-5 w-5" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight">WealthSync</span>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" className="hidden md:inline-flex rounded-xl font-medium" asChild>
              <a href="/api/login">Entrar</a>
            </Button>
            <Button className="rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/25 hover-elevate active-elevate-2 font-medium px-6" asChild>
              <a href="/api/login">Começar Agora</a>
            </Button>
          </div>
        </div>
      </nav>

      {/* Seção Hero */}
      <main className="flex-1 flex flex-col mt-20">
        <section className="relative overflow-hidden pt-24 pb-32">
          {/* Formas abstratas de fundo */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] opacity-50 -z-10" />
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-warning/10 rounded-full blur-[100px] opacity-40 -z-10" />

          <div className="max-w-7xl mx-auto px-6 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border/50 text-sm font-medium mb-8 animate-in slide-in-from-bottom-4 fade-in duration-500">
              <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
              A maneira moderna de gerenciar seu dinheiro
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-extrabold tracking-tight text-foreground max-w-4xl mx-auto leading-[1.1] animate-in slide-in-from-bottom-6 fade-in duration-700 delay-100">
              Assuma o controle total da sua <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-emerald-300">riqueza.</span>
            </h1>
            
            <p className="mt-8 text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed animate-in slide-in-from-bottom-8 fade-in duration-700 delay-200">
              Acompanhe receitas, elimine dívidas e monitore cada despesa em um dashboard incrível. Clareza financeira nunca foi tão fácil.
            </p>
            
            <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 animate-in slide-in-from-bottom-10 fade-in duration-700 delay-300">
              <Button size="lg" className="rounded-2xl bg-primary text-primary-foreground hover:bg-primary/90 shadow-xl shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all duration-300 active-elevate-2 text-lg px-8 h-14 w-full sm:w-auto" asChild>
                <a href="/api/login">
                  Comece de graça <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <p className="text-sm text-muted-foreground font-medium sm:ml-4">
                Junte-se a milhares de poupadores inteligentes.
              </p>
            </div>
          </div>
        </section>

        {/* Seção de Funcionalidades */}
        <section className="bg-secondary/50 py-24 border-t border-border/50">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-display font-bold tracking-tight">Tudo o que você precisa, nada que você não precise.</h2>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {/* Funcionalidade 1 */}
              <div className="bg-card p-8 rounded-3xl border border-border/50 shadow-lg shadow-black/5 hover:shadow-xl hover:border-primary/20 transition-all duration-300 group">
                <div className="h-14 w-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Wallet className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-display font-bold mb-3">Controle de Renda</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Registre seu salário, rendas extras e investimentos. Saiba exatamente quanto entra.
                </p>
              </div>

              {/* Funcionalidade 2 */}
              <div className="bg-card p-8 rounded-3xl border border-border/50 shadow-lg shadow-black/5 hover:shadow-xl hover:border-destructive/20 transition-all duration-300 group">
                <div className="h-14 w-14 rounded-2xl bg-destructive/10 text-destructive flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <TrendingUp className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-display font-bold mb-3">Controle de Gastos</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Monitore seus gastos diários. Categorize e visualize para onde seu dinheiro realmente vai.
                </p>
              </div>

              {/* Funcionalidade 3 */}
              <div className="bg-card p-8 rounded-3xl border border-border/50 shadow-lg shadow-black/5 hover:shadow-xl hover:border-warning/20 transition-all duration-300 group">
                <div className="h-14 w-14 rounded-2xl bg-warning/10 text-warning flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Shield className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-display font-bold mb-3">Gestão de Dívidas</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Enfrente suas dívidas. Acompanhe empréstimos e cartões para acelerar seu caminho para a liberdade.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-card py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            <span className="font-display font-bold text-lg">WealthSync</span>
          </div>
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} WealthSync. Construído com precisão.
          </p>
        </div>
      </footer>
    </div>
  );
}
