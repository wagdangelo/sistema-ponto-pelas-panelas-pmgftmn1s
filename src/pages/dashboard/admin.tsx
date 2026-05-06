import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Users, Clock, CalendarDays, TrendingUp } from 'lucide-react'
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart'
import {
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Line,
  LineChart,
} from 'recharts'

const attendanceData = [
  { name: 'Seg', presentes: 45, ausentes: 2 },
  { name: 'Ter', presentes: 46, ausentes: 1 },
  { name: 'Qua', presentes: 42, ausentes: 5 },
  { name: 'Qui', presentes: 47, ausentes: 0 },
  { name: 'Sex', presentes: 46, ausentes: 1 },
  { name: 'Sáb', presentes: 40, ausentes: 7 },
  { name: 'Dom', presentes: 35, ausentes: 12 },
]

export default function DashboardAdmin() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Visão Geral</h1>
        <p className="text-muted-foreground">Métricas operacionais do restaurante.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="shadow-sm border-none">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium">Equipe Hoje</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">45/47</div>
            <p className="text-xs text-muted-foreground mt-1">Colaboradores presentes</p>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-none">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium">Atrasos</CardTitle>
            <Clock className="h-4 w-4 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-warning">3</div>
            <p className="text-xs text-muted-foreground mt-1">Registrados hoje</p>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-none">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium">Horas Extras</CardTitle>
            <TrendingUp className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">12h</div>
            <p className="text-xs text-muted-foreground mt-1">Total na semana</p>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-none">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium">Folgas</CardTitle>
            <CalendarDays className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">5</div>
            <p className="text-xs text-muted-foreground mt-1">Programadas para amanhã</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="shadow-sm border-none">
          <CardHeader>
            <CardTitle>Presença na Semana</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                presentes: { label: 'Presentes', color: 'hsl(var(--chart-1))' },
                ausentes: { label: 'Ausentes / Folga', color: 'hsl(var(--muted-foreground))' },
              }}
              className="h-[300px]"
            >
              <BarChart data={attendanceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <ChartLegend content={<ChartLegendContent />} />
                <Bar dataKey="presentes" fill="var(--color-presentes)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="ausentes" fill="var(--color-ausentes)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-none">
          <CardHeader>
            <CardTitle>Evolução de Horas Extras</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                horas: { label: 'Horas', color: 'hsl(var(--chart-2))' },
              }}
              className="h-[300px]"
            >
              <LineChart
                data={[
                  { semana: 'Sem 1', horas: 40 },
                  { semana: 'Sem 2', horas: 35 },
                  { semana: 'Sem 3', horas: 55 },
                  { semana: 'Sem 4', horas: 20 },
                ]}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="semana" />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line
                  type="monotone"
                  dataKey="horas"
                  stroke="var(--color-horas)"
                  strokeWidth={3}
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
