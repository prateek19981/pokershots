import React, { useEffect } from 'react'
import { registerRootComponent } from 'expo'
import { RootRoutes } from './app/navigation/app-navigator'

export default function App() {
  const queryParams = new URLSearchParams(window.location.search)

  const userId = queryParams.get('userId')
  const authToken = queryParams.get('authToken')
  useEffect(() => {
    alert(userId)
  }, [])
  return <RootRoutes />
}

registerRootComponent(App)
