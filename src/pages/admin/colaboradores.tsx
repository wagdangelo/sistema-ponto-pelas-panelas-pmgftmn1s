import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Plus, MoreHorizontal } from 'lucide-react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'

const mockColaboradores = [
  { nome: 'Ana Silva', cargo: 'Admin / Gerente Geral', status: 'Ativo', id: '1' },
  { nome: 'Carlos Oliveira', cargo: 'Sub-Gerente', status: 'Ativo', id: '2' },
  { nome: 'Mariana Santos', cargo: 'Cozinheira', status: 'Ativo', id: '3' },
  { nome: 'João Pedro', cargo: 'Garçom', status: 'Férias', id: '4' },
  { nome: 'Beatriz Lima', cargo: 'Atendente', status: 'Inativo', id: '5' },
]

export default function Colaboradores() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Equipe</h1>
          <p className="text-muted-foreground">Gerencie os colaboradores do restaurante.</p>
        </div>
        <Button className="shrink-0">
          <Plus className="mr-2 h-4 w-4" /> Novo Colaborador
        </Button>
      </div>

      <Card className="shadow-sm border-none">
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead className="pl-6">Nome</TableHead>
                <TableHead>Cargo</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right pr-6">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockColaboradores.map((colab) => (
                <TableRow key={colab.id}>
                  <TableCell className="pl-6 font-medium flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-primary/10 text-primary text-xs">
                        {colab.nome
                          .split(' ')
                          .map((n) => n[0])
                          .join('')}
                      </AvatarFallback>
                    </Avatar>
                    {colab.nome}
                  </TableCell>
                  <TableCell>{colab.cargo}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        colab.status === 'Ativo'
                          ? 'default'
                          : colab.status === 'Férias'
                            ? 'secondary'
                            : 'destructive'
                      }
                      className={colab.status === 'Ativo' ? 'bg-success hover:bg-success/80' : ''}
                    >
                      {colab.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right pr-6">
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
