import React from "react";
import { registerRootComponent } from 'expo'
import { RootRoutes } from "./app/navigation/app-navigator";

export default function App() {
  return (
    <RootRoutes />
  );
}

registerRootComponent(App)
