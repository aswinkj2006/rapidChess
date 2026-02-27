import React from 'react'
import './App.css'
import Hero from './components/Hero'
import RulesTimeline from './components/RulesTimeline'
import Coordinators from './components/Coordinators'
import Registration from './components/Registration'
import AnimatedBackground from './components/AnimatedBackground'

function App() {
  return (
    <>
      <AnimatedBackground />
      <div className="chessboard-bg"></div>
      <div className="bg-glow-1"></div>
      <div className="bg-glow-2"></div>

      <main className="app-container">
        <Hero />
        <RulesTimeline />
        <Coordinators />
        <Registration />

        <footer className="footer">
          <div className="footer-content">
            <div className="footer-logo">RAPID CHESS</div>
            <p>© 2026 SNSCT. All rights reserved.</p>
          </div>
        </footer>
      </main>
    </>
  )
}

export default App
