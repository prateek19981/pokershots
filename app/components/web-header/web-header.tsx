import React from 'react'
import styles  from './web-header.style'

interface WebHeaderProps {
  title: string
  rightComponent?: React.ReactNode
}

const WebHeader: React.FC<WebHeaderProps> = ({ title, rightComponent }) => (
  <div style={styles.PerformanceHeader}>
    <h2  style={styles.performanceTitle}>{title}</h2>
    {rightComponent && rightComponent}
  </div>
)

export default WebHeader