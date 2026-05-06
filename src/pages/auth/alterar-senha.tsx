import { useState } from 'react'
import { useAuth } from '@/hooks/use-auth'
import { useNavigate, Navigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { LockKeyhole } from 'lucide-react'
import { toast } from 'sonner'

export default function AlterarSenha() {
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const { user, changePassword } = useAuth()
  const navigate = useNavigate()

  if (!user || !user.mustChangePassword) {
    return <Navigate to="/" replace />
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (password !== confirmPassword) {
      toast.error('As senhas não coincidem.')
      return
    }
    if (password.length < 6) {
      toast.error('A senha deve ter pelo menos 6 caracteres.')
      return
    }

    setLoading(true)
    await changePassword(password)
    toast.success('Senha alterada com sucesso! Faça login novamente.')
    navigate('/login')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md shadow-lg border-none">
        <CardHeader className="text-center space-y-2">
          <div className="mx-auto bg-primary/10 p-3 rounded-full w-fit text-primary">
            <LockKeyhole size={28} />
          </div>
          <CardTitle>Alteração de Senha Obrigatória</CardTitle>
          <CardDescription>
            Para sua segurança, defina uma nova senha antes de continuar.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Alert className="mb-6 border-warning/50 bg-warning/10 text-warning">
            <AlertDescription>
              Você está utilizando a senha padrão. É necessário criar uma senha forte e pessoal.
            </AlertDescription>
          </Alert>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="password">Nova Senha</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Mínimo 6 caracteres"
                className="focus-visible:ring-primary"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirmar Nova Senha</Label>
              <Input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                className="focus-visible:ring-primary"
              />
            </div>
            <Button type="submit" className="w-full text-base h-11" disabled={loading}>
              {loading ? 'Salvando...' : 'Salvar e Sair'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
