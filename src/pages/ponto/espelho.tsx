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

const mockData = [
  {
    date: '06/05/2026',
    in1: '08:00',
    out1: '12:00',
    in2: '13:00',
    out2: '17:00',
    total: '08:00',
    status: 'Regular',
  },
  {
    date: '05/05/2026',
    in1: '08:05',
    out1: '12:05',
    in2: '13:00',
    out2: '17:00',
    total: '07:55',
    status: 'Atraso',
  },
  {
    date: '04/05/2026',
    in1: '08:00',
    out1: '12:00',
    in2: '13:00',
    out2: '18:00',
    total: '09:00',
    status: 'Hora Extra',
  },
  { date: '03/05/2026', in1: 'Folga', out1: '-', in2: '-', out2: '-', total: '-', status: 'Folga' },
]

export default function EspelhoPonto() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Espelho de Ponto</h1>
        <p className="text-muted-foreground">Histórico de marcações do mês atual.</p>
      </div>

      <Card className="shadow-sm border-none">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg">Maio 2026</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border overflow-x-auto">
            <Table>
              <TableHeader className="bg-muted/50">
                <TableRow>
                  <TableHead>Data</TableHead>
                  <TableHead>Entrada</TableHead>
                  <TableHead>Saída Almoço</TableHead>
                  <TableHead>Retorno</TableHead>
                  <TableHead>Saída</TableHead>
                  <TableHead>Total</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockData.map((row, i) => (
                  <TableRow key={i}>
                    <TableCell className="font-medium">{row.date}</TableCell>
                    <TableCell>{row.in1}</TableCell>
                    <TableCell>{row.out1}</TableCell>
                    <TableCell>{row.in2}</TableCell>
                    <TableCell>{row.out2}</TableCell>
                    <TableCell className="font-mono">{row.total}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          row.status === 'Regular'
                            ? 'outline'
                            : row.status === 'Folga'
                              ? 'secondary'
                              : row.status === 'Atraso'
                                ? 'destructive'
                                : 'default'
                        }
                        className={
                          row.status === 'Hora Extra'
                            ? 'bg-success hover:bg-success/80 text-white'
                            : ''
                        }
                      >
                        {row.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
