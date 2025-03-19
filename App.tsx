import React, { useEffect } from 'react'
import { registerRootComponent } from 'expo'
import { RootRoutes } from './app/navigation/app-navigator'
import { Device } from '@poker-shots/utils'

export default function App() {
  useEffect(() => {
    if (Device.isWeb) {
      console.log('WEB')
      window.addEventListener('message', (event) => {
        if (event.data !== 'undefined') {
          console.log(event.data.authToken)
        }
      })
    }
  }, [])
  return <RootRoutes />
}

registerRootComponent(App)
