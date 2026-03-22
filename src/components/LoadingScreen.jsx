import { useState, useEffect } from 'react'

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + Math.random() * 15
        if (next >= 100) {
          clearInterval(interval)
          setTimeout(() => setVisible(false), 1100)
          return 100
        }
        return next
      })
    }, 200)
    return () => clearInterval(interval)
  }, [])

  if (!visible) return null

  return (
    <div
      className="loading-screen"
      id="loadingScreen"
      style={{ opacity: progress >= 100 ? 0 : 1, transition: 'opacity 0.8s ease' }}
    >
      <img src="/assets/images/ri.png" alt="Loading" className="loading-logo" />
      <div className="loading-bar">
        <div className="loading-progress" style={{ width: `${progress}%` }}></div>
      </div>
    </div>
  )
}
