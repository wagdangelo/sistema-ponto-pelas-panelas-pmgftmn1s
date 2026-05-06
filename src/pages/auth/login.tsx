import { useState } from 'react'
import { useAuth } from '@/hooks/use-auth'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Soup } from 'lucide-react'
import { toast } from 'sonner'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      await login(email, password)
      navigate('/ponto')
    } catch (err: any) {
      toast.error(err.message || 'Erro ao fazer login')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="bg-primary/10 p-4 rounded-full text-primary animate-bounce-in">
            <Soup size={48} strokeWidth={1.5} />
          </div>
          <div className="space-y-1">
            <h1 className="text-3xl font-bold tracking-tight text-foreground">Pelas Panelas</h1>
            <p className="text-muted-foreground">Sistema de Ponto e Gestão</p>
          </div>
        </div>

        <Card className="shadow-lg border-none">
          <CardHeader>
            <CardTitle>Acesso Restrito</CardTitle>
            <CardDescription>Insira suas credenciais para continuar.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="seu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="focus-visible:ring-primary"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Senha</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="focus-visible:ring-primary"
                />
              </div>
              <Button type="submit" className="w-full text-base h-11" disabled={loading}>
                {loading ? 'Entrando...' : 'Entrar'}
              </Button>
            </form>

            <div className="mt-6 p-4 bg-muted rounded-md text-xs text-muted-foreground space-y-1">
              <p className="font-semibold text-foreground">Usuários de Teste (Senha: 123456):</p>
              <p>admin@pelaspanelas.com (Admin)</p>
              <p>gerente@pelaspanelas.com (Gerente)</p>
              <p>colab@pelaspanelas.com (Colaborador)</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
