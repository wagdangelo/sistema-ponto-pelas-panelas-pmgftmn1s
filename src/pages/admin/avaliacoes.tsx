import { Card, CardContent, CardTitle, CardDescription } from '@/components/ui/card'
import { Star } from 'lucide-react'

export default function Avaliacoes() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Avaliações</h1>
        <p className="text-muted-foreground">Acompanhamento de performance da equipe.</p>
      </div>

      <Card className="shadow-sm border-none flex flex-col items-center justify-center py-20 text-center bg-white">
        <Star className="h-16 w-16 text-muted-foreground mb-4 opacity-50" />
        <CardTitle className="text-xl">Módulo em Desenvolvimento</CardTitle>
        <CardDescription className="max-w-md mt-2">
          Sistema de feedback 360 e avaliações periódicas em construção.
        </CardDescription>
      </Card>
    </div>
  )
}
