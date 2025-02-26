import React from 'react'
import styles  from './web-header.style'

interface WebHeaderProps {
  title: string
}

const WebHeader: React.FC<WebHeaderProps> = ({ title }) => (
  <div style={styles.PerformanceHeader}>
    <h2  style={styles.performanceTitle}>{title}</h2>
  </div>
)

export default WebHeader