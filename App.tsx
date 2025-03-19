import React, { useEffect } from 'react'
import { registerRootComponent } from 'expo'
import { RootRoutes } from './app/navigation/app-navigator'
import { Device } from '@poker-shots/utils'

export default function App() {
  useEffect(() => {
    // console.log('Device ', Device.isWeb)
    // if (Device.isWeb) {
    if (typeof window !== 'undefined') {
      const handleResize = () => {
        console.log('Window resized:', window.innerWidth)
      }

      window.addEventListener('resize', handleResize)

      return () => {
        window.removeEventListener('resize', handleResize)
      }
    }
    // }
  }, [])

  return <RootRoutes />
}

registerRootComponent(App)
