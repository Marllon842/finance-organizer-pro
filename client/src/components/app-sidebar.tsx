import { 
  LayoutDashboard, 
  Wallet, 
  CreditCard, 
  ReceiptText, 
  LogOut,
  Sparkles
} from "lucide-react";
import { Link, useLocation } from "wouter";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter
} from "@/components/ui/sidebar";
import { useAuth } from "@/hooks/use-auth";

export function AppSidebar() {
  const [location] = useLocation();
  const { logout, user } = useAuth();

  const mainItems = [
    { title: "Dashboard", url: "/", icon: LayoutDashboard },
    { title: "Rendas", url: "/incomes", icon: Wallet },
    { title: "Despesas Diárias", url: "/expenses", icon: ReceiptText },
    { title: "Dívidas", url: "/debts", icon: CreditCard },
  ];

  return (
    <Sidebar className="border-r border-border/50 bg-sidebar">
      <SidebarHeader className="p-4 flex flex-row items-center gap-2 mt-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/20 text-primary shadow-inner">
          <Sparkles className="h-6 w-6" />
        </div>
        <div className="flex flex-col">
          <span className="font-display font-bold text-lg leading-tight tracking-tight md:text-sidebar-foreground text-white">WealthSync</span>
          <span className="text-[10px] md:text-muted-foreground text-white/60 uppercase tracking-wider font-semibold">Gestor Financeiro</span>
        </div>
      </SidebarHeader>

      <SidebarContent className="px-2 pt-4">
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs font-semibold md:text-muted-foreground text-white/50 uppercase tracking-wider mb-2">Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainItems.map((item) => {
                const isActive = location === item.url;
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton 
                      asChild 
                      isActive={isActive}
                      className={`
                        h-11 px-3 mb-1 rounded-xl transition-all duration-200 hover-elevate active-elevate-2
                        ${isActive ? 'bg-primary/20 text-primary font-medium' : 'text-sidebar-foreground md:text-sidebar-foreground text-white hover:bg-sidebar-accent'}
                      `}
                    >
                      <Link href={item.url}>
                        <item.icon className={`h-5 w-5 mr-3 ${isActive ? 'text-primary' : 'text-white/70 md:text-sidebar-foreground/70'}`} />
                        <span className="md:text-sidebar-foreground text-white">{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4 border-t border-border/50">
        <div className="flex flex-col gap-4">
          {user && (
            <div className="flex items-center gap-3 px-2">
              <div className="h-9 w-9 rounded-full bg-secondary border border-border flex items-center justify-center text-sm font-medium overflow-hidden">
                {user.profileImageUrl ? (
                  <img src={user.profileImageUrl} alt="Avatar" className="h-full w-full object-cover" />
                ) : (
                  <span className="text-muted-foreground">{user.firstName?.charAt(0) || user.email?.charAt(0) || '?'}</span>
                )}
              </div>
              <div className="flex flex-col overflow-hidden">
                <span className="text-sm font-medium truncate md:text-sidebar-foreground text-white">{user.firstName || 'Usuário'}</span>
                <span className="text-xs md:text-muted-foreground text-white/60 truncate">{user.email}</span>
              </div>
            </div>
          )}
          <SidebarMenuButton 
            onClick={() => logout()}
            className="h-10 text-destructive hover:bg-destructive/10 hover:text-destructive rounded-xl hover-elevate active-elevate-2"
          >
            <LogOut className="h-4 w-4 mr-2" />
            <span>Sair</span>
          </SidebarMenuButton>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
