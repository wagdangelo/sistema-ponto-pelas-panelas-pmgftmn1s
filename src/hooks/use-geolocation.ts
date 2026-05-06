import { useState, useEffect } from 'react'
import { getDistanceInMeters } from '@/lib/utils'

const RESTAURANT_COORD = {
  lat: -23.684373976093497,
  lng: -46.552994816658426,
}
const MAX_RADIUS = 50000 // meters

export function useGeolocation() {
  const [isWithinRadius, setIsWithinRadius] = useState<boolean | null>(null)
  const [distance, setDistance] = useState<number | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!navigator.geolocation) {
      setError('Geolocalização não é suportada neste dispositivo.')
      setLoading(false)
      return
    }

    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        const { latitude, longitude } = position.coords
        const dist = getDistanceInMeters(
          latitude,
          longitude,
          RESTAURANT_COORD.lat,
          RESTAURANT_COORD.lng,
        )
        setDistance(dist)
        setIsWithinRadius(dist <= MAX_RADIUS)
        setError(null)
        setLoading(false)
      },
      (err) => {
        setError(err.message)
        setIsWithinRadius(false)
        setLoading(false)
      },
      { enableHighAccuracy: true, maximumAge: 10000, timeout: 5000 },
    )

    return () => navigator.geolocation.clearWatch(watchId)
  }, [])

  return { isWithinRadius, distance, error, loading }
}
