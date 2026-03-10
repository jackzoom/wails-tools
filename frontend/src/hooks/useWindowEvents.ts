import { useEffect, useCallback } from 'react'

interface WindowSize {
  width: number
  height: number
}

export function useWindowEvents() {
  const handleResize = useCallback((size: WindowSize) => {
    console.log('Window resized:', size)
  }, [])

  const handleMaximize = useCallback(() => {
    console.log('Window maximized')
  }, [])

  const handleRestore = useCallback(() => {
    console.log('Window restored')
  }, [])

  useEffect(() => {
    window.addEventListener('resize', () => {
      handleResize({
        width: window.innerWidth,
        height: window.innerHeight,
      })
    })

    return () => {
      window.removeEventListener('resize', () => {})
    }
  }, [handleResize, handleMaximize, handleRestore])
}
