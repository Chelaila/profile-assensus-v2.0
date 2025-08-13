'use client'

import { useEffect, useRef } from 'react'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
}

export default function MeshBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width: number
    let height: number
    let particles: Particle[] = []

    const PARTICLE_COUNT = 96
    const PARTICLE_RADIUS = 1.2
    const VELOCITY = 0.5
    const TRIANGLE_COLOR = 'rgba(120,200,255,0.10)'
    const PARTICLE_COLOR = 'rgba(180,220,255,0.7)'

    function resize() {
      if (!canvas || !canvas.parentElement) return
      width = canvas.width = canvas.parentElement.offsetWidth
      height = canvas.height = canvas.parentElement.offsetHeight
    }

    function randomVel(): number {
      return (Math.random() - 0.7) * VELOCITY
    }

    function createParticles() {
      particles = []
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: randomVel(),
          vy: randomVel(),
        })
      }
    }

    function updateParticles() {
      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0 || p.x > width) p.vx *= -1
        if (p.y < 0 || p.y > height) p.vy *= -1
      }
    }

    function getTriangles(): number[][] {
      const triangles: string[] = []
      for (let i = 0; i < particles.length; i++) {
        const dists: { j: number; dist: number }[] = []
        for (let j = 0; j < particles.length; j++) {
          if (i !== j) {
            const dx = particles[i].x - particles[j].x
            const dy = particles[i].y - particles[j].y
            dists.push({ j, dist: dx * dx + dy * dy })
          }
        }
        dists.sort((a, b) => a.dist - b.dist)
        for (let k = 0; k < 3; k++) {
          for (let l = k + 1; l < 3; l++) {
            const a = i
            const b = dists[k].j
            const c = dists[l].j
            const tri = [a, b, c].sort((x, y) => x - y)
            triangles.push(tri.join('-'))
          }
        }
      }
      return [...new Set(triangles)].map(str => str.split('-').map(Number))
    }

    function drawParticlesAndTriangles() {
      if (!ctx) return
      ctx.clearRect(0, 0, width, height)
      const triangles = getTriangles()
      for (const [a, b, c] of triangles) {
        ctx.beginPath()
        ctx.moveTo(particles[a].x, particles[a].y)
        ctx.lineTo(particles[b].x, particles[b].y)
        ctx.lineTo(particles[c].x, particles[c].y)
        ctx.closePath()
        ctx.strokeStyle = TRIANGLE_COLOR
        ctx.lineWidth = 1
        ctx.stroke()
      }
      for (const p of particles) {
        ctx.beginPath()
        ctx.arc(p.x, p.y, PARTICLE_RADIUS, 0, Math.PI * 2)
        ctx.fillStyle = PARTICLE_COLOR
        ctx.shadowColor = '#b6e0ff'
        ctx.shadowBlur = 3
        ctx.fill()
        ctx.shadowBlur = 0
      }
    }

    function animate() {
      updateParticles()
      drawParticlesAndTriangles()
      requestAnimationFrame(animate)
    }

    const handleResize = () => {
      resize()
      createParticles()
    }

    window.addEventListener('resize', handleResize)
    resize()
    createParticles()
    animate()

    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute top-0 left-0 w-full h-full"
      style={{ zIndex: 1 }}
    />
  )
} 