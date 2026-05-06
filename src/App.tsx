import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from '@/components/ui/toaster'
import { Toaster as Sonner } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import { AuthProvider, useAuth } from '@/hooks/use-auth'

import Layout from '@/components/Layout'
import Login from '@/pages/auth/login'
import AlterarSenha from '@/pages/auth/alterar-senha'
import Ponto from '@/pages/ponto/index'
import EspelhoPonto from '@/pages/ponto/espelho'
import DashboardFuncionario from '@/pages/dashboard/funcionario'
import DashboardAdmin from '@/pages/dashboard/admin'
import Colaboradores from '@/pages/admin/colaboradores'
import FolhaPagamento from '@/pages/admin/folha-pagamento'
import Relatorios from '@/pages/admin/relatorios'
import Avaliacoes from '@/pages/admin/avaliacoes'
import Bonificacoes from '@/pages/admin/bonificacoes'
import NotFound from '@/pages/NotFound'

function RouteGuard({ children }: { children: React.ReactNode }) {
  const { user } = useAuth()
  if (user?.role === 'colaborador') {
    return <Navigate to="/ponto" replace />
  }
  return <>{children}</>
}

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/alterar-senha" element={<AlterarSenha />} />

      <Route element={<Layout />}>
        {/* Rota inicial redireciona baseado no cargo */}
        <Route path="/" element={<Navigate to="/ponto" replace />} />

        {/* Rotas comuns */}
        <Route path="/ponto" element={<Ponto />} />
        <Route path="/espelho-ponto" element={<EspelhoPonto />} />
        <Route path="/dashboard-func" element={<DashboardFuncionario />} />

        {/* Rotas Admin/Gerente */}
        <Route
          path="/dashboard"
          element={
            <RouteGuard>
              <DashboardAdmin />
            </RouteGuard>
          }
        />
        <Route
          path="/colaboradores"
          element={
            <RouteGuard>
              <Colaboradores />
            </RouteGuard>
          }
        />
        <Route
          path="/folha-pagamento"
          element={
            <RouteGuard>
              <FolhaPagamento />
            </RouteGuard>
          }
        />
        <Route
          path="/relatorios"
          element={
            <RouteGuard>
              <Relatorios />
            </RouteGuard>
          }
        />
        <Route
          path="/avaliacoes"
          element={
            <RouteGuard>
              <Avaliacoes />
            </RouteGuard>
          }
        />
        <Route
          path="/bonificacoes"
          element={
            <RouteGuard>
              <Bonificacoes />
            </RouteGuard>
          }
        />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

const App = () => (
  <BrowserRouter future={{ v7_startTransition: false, v7_relativeSplatPath: false }}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner position="top-right" />
        <AppRoutes />
      </TooltipProvider>
    </AuthProvider>
  </BrowserRouter>
)

export default App
