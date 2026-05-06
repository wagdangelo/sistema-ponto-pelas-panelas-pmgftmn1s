import { useState, useEffect } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Skeleton } from '@/components/ui/skeleton'
import { CameraModal } from '@/components/camera-modal'
import { useGeolocation } from '@/hooks/use-geolocation'
import { MapPin, Clock as ClockIcon, CalendarCheck, Info } from 'lucide-react'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'

type PontoStatus = 'Nenhum' | 'Trabalhando' | 'Em Almoço' | 'Encerrado'

interface PontoEvent {
  type: string
  time: string
  photo?: string
}

const FLOW = [
  { type: 'Entrada', needsPhoto: true, nextStatus: 'Trabalhando' as PontoStatus },
  { type: 'Saída Almoço', needsPhoto: false, nextStatus: 'Em Almoço' as PontoStatus },
  { type: 'Retorno Almoço', needsPhoto: false, nextStatus: 'Trabalhando' as PontoStatus },
  { type: 'Saída', needsPhoto: true, nextStatus: 'Encerrado' as PontoStatus },
]

export default function Ponto() {
  const [time, setTime] = useState(new Date())
  const { isWithinRadius, loading: geoLoading, error: geoError } = useGeolocation()
  const [events, setEvents] = useState<PontoEvent[]>([])
  const [status, setStatus] = useState<PontoStatus>('Nenhum')
  const [isCameraOpen, setIsCameraOpen] = useState(false)

  // Clock
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const nextAction = FLOW[events.length]

  const handleActionClick = () => {
    if (!isWithinRadius) {
      toast.error('Você precisa estar no restaurante para registrar o ponto.')
      return
    }
    if (nextAction?.needsPhoto) {
      setIsCameraOpen(true)
    } else {
      registerPoint()
    }
  }

  const registerPoint = (photoUrl?: string) => {
    if (!nextAction) return

    const newEvent = {
      type: nextAction.type,
      time: new Date().toISOString(),
      photo: photoUrl,
    }

    setEvents([...events, newEvent])
    setStatus(nextAction.nextStatus)
    toast.success(`Ponto registrado: ${nextAction.type}!`, {
      icon: <CalendarCheck className="h-4 w-4 text-success" />,
    })
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-in-up">
      <div className="flex flex-col items-center justify-center p-6 bg-white rounded-2xl shadow-sm border text-center space-y-2">
        <h2 className="text-lg font-medium text-muted-foreground capitalize">
          {format(time, "EEEE, d 'de' MMMM", { locale: ptBR })}
        </h2>
        <div className="text-6xl font-bold tracking-tighter text-primary">
          {format(time, 'HH:mm:ss')}
        </div>
        <div className="flex items-center gap-2 mt-4 px-4 py-1.5 bg-secondary text-secondary-foreground rounded-full text-sm font-medium">
          <ClockIcon className="h-4 w-4" />
          Status: {status}
        </div>
      </div>

      <div className="space-y-4">
        {geoLoading ? (
          <Skeleton className="h-14 w-full rounded-lg" />
        ) : geoError || isWithinRadius === false ? (
          <Alert className="border-warning bg-warning/5 text-warning flex items-center gap-3">
            <MapPin className="h-5 w-5 shrink-0" />
            <AlertDescription className="text-sm font-medium">
              {geoError || 'Você não está no restaurante. Aproxime-se para registrar o ponto.'}
            </AlertDescription>
          </Alert>
        ) : (
          <Alert className="border-success/50 bg-success/5 text-success flex items-center gap-3">
            <MapPin className="h-5 w-5 shrink-0" />
            <AlertDescription className="text-sm font-medium">
              Localização validada. Pronto para marcação.
            </AlertDescription>
          </Alert>
        )}

        <Card className="border-none shadow-sm">
          <CardContent className="p-6">
            {events.length > 0 && (
              <div className="mb-6 p-4 bg-muted/50 rounded-lg flex items-center gap-3">
                <Info className="h-5 w-5 text-muted-foreground" />
                <p className="text-sm font-medium">
                  Última marcação:{' '}
                  <span className="font-bold">
                    {events[events.length - 1].type} às{' '}
                    {format(new Date(events[events.length - 1].time), 'HH:mm')}
                  </span>
                </p>
              </div>
            )}

            {status === 'Encerrado' ? (
              <div className="text-center p-8 text-muted-foreground">
                <CalendarCheck className="h-12 w-12 mx-auto mb-3 opacity-50" />
                <p className="text-lg font-medium">Turno encerrado por hoje.</p>
                <p className="text-sm">Bom descanso!</p>
              </div>
            ) : (
              <Button
                size="lg"
                className={cn(
                  'w-full h-16 text-lg font-bold transition-transform hover:scale-[1.02]',
                  !isWithinRadius && 'opacity-50 cursor-not-allowed',
                )}
                disabled={geoLoading || isWithinRadius === false}
                onClick={handleActionClick}
              >
                Registrar {nextAction?.type}
              </Button>
            )}
          </CardContent>
        </Card>
      </div>

      <CameraModal open={isCameraOpen} onOpenChange={setIsCameraOpen} onCapture={registerPoint} />
    </div>
  )
}
