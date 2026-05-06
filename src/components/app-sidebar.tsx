import { useAuth } from '@/hooks/use-auth'
import { Link, useLocation } from 'react-router-dom'
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
} from '@/components/ui/sidebar'
import {
  Soup,
  Clock,
  CalendarDays,
  LayoutDashboard,
  Users,
  CreditCard,
  FileText,
  Star,
  Gift,
} from 'lucide-react'
import { cn } from '@/lib/utils'

export function AppSidebar() {
  const { user } = useAuth()
  const location = useLocation()

  const adminLinks = [
    { title: 'Dashboard', url: '/dashboard', icon: LayoutDashboard },
    { title: 'Meu Ponto', url: '/ponto', icon: Clock },
    { title: 'Espelho de Ponto', url: '/espelho-ponto', icon: CalendarDays },
    { title: 'Colaboradores', url: '/colaboradores', icon: Users },
    { title: 'Folha de Pagamento', url: '/folha-pagamento', icon: CreditCard },
    { title: 'Relatórios', url: '/relatorios', icon: FileText },
    { title: 'Avaliações', url: '/avaliacoes', icon: Star },
    { title: 'Bonificações', url: '/bonificacoes', icon: Gift },
  ]

  const colabLinks = [
    { title: 'Meu Ponto', url: '/ponto', icon: Clock },
    { title: 'Meu Dashboard', url: '/dashboard-func', icon: LayoutDashboard },
    { title: 'Espelho de Ponto', url: '/espelho-ponto', icon: CalendarDays },
  ]

  const links = user?.role === 'colaborador' ? colabLinks : adminLinks

  return (
    <Sidebar>
      <SidebarHeader className="p-4 flex items-center justify-center border-b border-sidebar-border">
        <div className="flex flex-col items-center gap-2">
          <div className="bg-primary/10 p-3 rounded-full text-primary">
            <Soup size={32} strokeWidth={1.5} />
          </div>
          <h1 className="font-bold text-lg text-foreground tracking-tight">Pelas Panelas</h1>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {links.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={location.pathname === item.url}>
                    <Link
                      to={item.url}
                      className={cn(
                        'flex items-center gap-3 px-3 py-2.5 transition-all',
                        location.pathname === item.url
                          ? 'text-primary font-semibold'
                          : 'text-muted-foreground hover:text-foreground',
                      )}
                    >
                      <item.icon className="h-5 w-5" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}
