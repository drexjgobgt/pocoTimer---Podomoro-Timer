import { useRef, useCallback } from 'react'

export const useSound = () => {
  const audioRef = useRef(null)

  const playSound = useCallback((soundFile, volume = 0.5) => {
    try {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current.currentTime = 0
      }

      audioRef.current = new Audio(soundFile)
      audioRef.current.volume = volume
      audioRef.current.play().catch((error) => {
        console.log('Sound play failed:', error)
      })
    } catch (error) {
      console.error('Error playing sound:', error)
    }
  }, [])

  const stopSound = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
    }
  }, [])

  return { playSound, stopSound }
}
