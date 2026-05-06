import { useEffect, useRef, useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Camera, RefreshCw } from 'lucide-react'
import { toast } from 'sonner'

interface CameraModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onCapture: (photoDataUrl: string) => void
}

export function CameraModal({ open, onOpenChange, onCapture }: CameraModalProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [stream, setStream] = useState<MediaStream | null>(null)
  const [photo, setPhoto] = useState<string | null>(null)

  useEffect(() => {
    if (open) {
      startCamera()
    } else {
      stopCamera()
      setPhoto(null)
    }
    return () => stopCamera()
  }, [open])

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user' },
      })
      setStream(mediaStream)
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream
      }
    } catch (err) {
      toast.error('Permissão de câmera negada ou dispositivo não encontrado.')
      onOpenChange(false)
    }
  }

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop())
      setStream(null)
    }
  }

  const handleCapture = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current
      const canvas = canvasRef.current
      canvas.width = video.videoWidth
      canvas.height = video.videoHeight
      const ctx = canvas.getContext('2d')
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height)
        const dataUrl = canvas.toDataURL('image/jpeg')
        setPhoto(dataUrl)
        stopCamera()
      }
    }
  }

  const handleRetake = () => {
    setPhoto(null)
    startCamera()
  }

  const handleConfirm = () => {
    if (photo) {
      onCapture(photo)
      onOpenChange(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md bg-white">
        <DialogHeader>
          <DialogTitle>Verificação por Foto</DialogTitle>
          <DialogDescription>Tire uma foto para confirmar sua identidade.</DialogDescription>
        </DialogHeader>

        <div className="relative aspect-[3/4] sm:aspect-square w-full overflow-hidden rounded-lg bg-black flex items-center justify-center">
          {!photo ? (
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="h-full w-full object-cover"
            />
          ) : (
            <img src={photo} alt="Captura" className="h-full w-full object-cover" />
          )}
          <canvas ref={canvasRef} className="hidden" />
        </div>

        <div className="flex flex-col gap-2 pt-4">
          {!photo ? (
            <Button onClick={handleCapture} size="lg" className="w-full text-base">
              <Camera className="mr-2 h-5 w-5" />
              Capturar Foto
            </Button>
          ) : (
            <div className="flex gap-2 w-full">
              <Button variant="outline" onClick={handleRetake} className="flex-1">
                <RefreshCw className="mr-2 h-4 w-4" />
                Tentar Novamente
              </Button>
              <Button onClick={handleConfirm} className="flex-1">
                Confirmar
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
