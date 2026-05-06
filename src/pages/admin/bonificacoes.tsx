import { Card, CardContent, CardTitle, CardDescription } from '@/components/ui/card'
import { Gift } from 'lucide-react'

export default function Bonificacoes() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Bonificações</h1>
        <p className="text-muted-foreground">Gestão de prêmios e metas.</p>
      </div>

      <Card className="shadow-sm border-none flex flex-col items-center justify-center py-20 text-center bg-white">
        <Gift className="h-16 w-16 text-muted-foreground mb-4 opacity-50" />
        <CardTitle className="text-xl">Módulo em Desenvolvimento</CardTitle>
        <CardDescription className="max-w-md mt-2">
          Controle de gorjetas e bonificações por meta.
        </CardDescription>
      </Card>
    </div>
  )
}
