import React from 'react'
import LightRays from '@/components/LightRays'
import NavBar from '@/components/NavBar'

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <NavBar />

      <div className="absolute inset-0 top-0 z-[-1] min-h-screen">
        <LightRays
          raysOrigin="top-center-offset"
          raysColor="#5dfeca"
          raysSpeed={0.5}
          lightSpread={0.9}
          rayLength={1.4}
          followMouse={true}
          mouseInfluence={0.02}
          noiseAmount={0}
          distortion={0.01}
        />
      </div>
      <main>
        <div>Navbar Dashboard</div>
        {children}
      </main>
    </>
  )
}

export default Layout
