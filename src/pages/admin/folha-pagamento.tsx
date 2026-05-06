import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { CreditCard } from 'lucide-react'

export default function FolhaPagamento() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Folha de Pagamento</h1>
        <p className="text-muted-foreground">Resumo e processamento de pagamentos.</p>
      </div>

      <Card className="shadow-sm border-none flex flex-col items-center justify-center py-20 text-center bg-white">
        <CreditCard className="h-16 w-16 text-muted-foreground mb-4 opacity-50" />
        <CardTitle className="text-xl">Módulo em Desenvolvimento</CardTitle>
        <CardDescription className="max-w-md mt-2">
          A integração com a contabilidade e fechamento de folha estará disponível nas próximas
          atualizações.
        </CardDescription>
      </Card>
    </div>
  )
}
