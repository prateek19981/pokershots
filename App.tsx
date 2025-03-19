import React, { useEffect } from 'react'
import { registerRootComponent } from 'expo'
import { RootRoutes } from './app/navigation/app-navigator'
import { Device } from '@poker-shots/utils'

export default function App() {
  useEffect(() => {
    console.log('Device ', Device.isWeb)
    if (Device.isWeb) {
      console.log('2')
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
