import { Card, CardContent, CardTitle, CardDescription } from '@/components/ui/card'
import { FileText } from 'lucide-react'

export default function Relatorios() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Relatórios</h1>
        <p className="text-muted-foreground">Exportação de dados e logs.</p>
      </div>

      <Card className="shadow-sm border-none flex flex-col items-center justify-center py-20 text-center bg-white">
        <FileText className="h-16 w-16 text-muted-foreground mb-4 opacity-50" />
        <CardTitle className="text-xl">Módulo em Desenvolvimento</CardTitle>
        <CardDescription className="max-w-md mt-2">
          Geração de relatórios PDF/Excel em breve.
        </CardDescription>
      </Card>
    </div>
  )
}
