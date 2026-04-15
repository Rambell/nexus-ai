"use client"

import { useEffect, useRef, useState } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

// ─── Utilidades ───────────────────────────────────────────────

function splitWords(text: string) {
  return text.split(" ").map((word, i) => (
    <span key={i} style={{ display: "inline-block", overflow: "hidden", marginRight: "0.3em" }}>
      <span className="word" style={{ display: "inline-block" }}>{word}</span>
    </span>
  ))
}

class TextScramble {
  el: HTMLElement
  chars: string
  frameRequest: number = 0

  constructor(el: HTMLElement) {
    this.el = el
    this.chars = "!<>-_\\/[]{}—=+*^?#@$%&"
  }

  setText(newText: string) {
    const length = newText.length
    const speed = 3
    let frame = 0

    const update = () => {
      let output = ""
      for (let i = 0; i < length; i++) {
        if (i < frame / speed) {
          output += newText[i]
        } else {
          output += this.chars[Math.floor(Math.random() * this.chars.length)]
        }
      }
      this.el.innerText = output
      if (frame < length * speed) {
        frame++
        this.frameRequest = requestAnimationFrame(update)
      }
    }

    cancelAnimationFrame(this.frameRequest)
    update()
  }
}

// ─── Data ─────────────────────────────────────────────────────

const stats = [
  { value: 98, suffix: "%", label: "Precisión" },
  { value: 500, suffix: "K+", label: "Usuarios activos" },
  { value: 12, suffix: "ms", label: "Latencia promedio" },
  { value: 99, suffix: "%", label: "Uptime" },
]

const features = [
  {
    icon: "⚡",
    title: "Velocidad extrema",
    desc: "Respuestas en milisegundos. Nuestros modelos están optimizados para producción real."
  },
  {
    icon: "🧠",
    title: "Modelos propios",
    desc: "Entrenados con datos específicos de tu industria para resultados superiores."
  },
  {
    icon: "🔒",
    title: "Privacidad total",
    desc: "Tus datos nunca salen de tu infraestructura. SOC2 y GDPR compliant."
  },
  {
    icon: "🔗",
    title: "APIs simples",
    desc: "Integración en minutos con cualquier stack. SDKs para todos los lenguajes."
  },
  {
    icon: "📊",
    title: "Analytics en tiempo real",
    desc: "Monitorea el rendimiento de tus modelos con dashboards detallados."
  },
  {
    icon: "🌍",
    title: "Escala global",
    desc: "Infraestructura en 12 regiones. Sirve a usuarios en cualquier parte del mundo."
  },
]

const typewriterPhrases = [
  "que piensa por ti.",
  "que escala contigo.",
  "que nunca duerme.",
  "que aprende solo.",
]

// ─── Componente principal ──────────────────────────────────────

export default function Home() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const cursorDotRef = useRef<HTMLDivElement>(null)
  const navRef = useRef<HTMLElement>(null)
  const heroTitleRef = useRef<HTMLHeadingElement>(null)
  const heroScrambleRef = useRef<HTMLSpanElement>(null)
  const heroTypeRef = useRef<HTMLSpanElement>(null)
  const heroCursorRef = useRef<HTMLSpanElement>(null)
  const heroSubRef = useRef<HTMLDivElement>(null)
  const heroBtnsRef = useRef<HTMLDivElement>(null)
  const parallaxBgRef = useRef<HTMLDivElement>(null)
  const parallaxCircleRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLElement>(null)
  const revealRef = useRef<HTMLParagraphElement>(null)
  const footerRef = useRef<HTMLElement>(null)
  const [typeIndex, setTypeIndex] = useState(0)
  const isDeleting = useRef(false)
  const currentText = useRef("")
  const phraseIndex = useRef(0)

  useEffect(() => {

    // ── Cursor personalizado ──
    const onMouseMove = (e: MouseEvent) => {
      gsap.to(cursorDotRef.current, { x: e.clientX, y: e.clientY, duration: 0 })
      gsap.to(cursorRef.current, { x: e.clientX, y: e.clientY, duration: 0.5, ease: "power3.out" })
    }
    window.addEventListener("mousemove", onMouseMove)

    // Magnetic buttons
    const magnetBtns = document.querySelectorAll(".magnetic")
    magnetBtns.forEach(btn => {
      const el = btn as HTMLElement
      el.addEventListener("mousemove", (e: Event) => {
        const mouseEvent = e as MouseEvent
        const rect = el.getBoundingClientRect()
        const centerX = rect.left + rect.width / 2
        const centerY = rect.top + rect.height / 2
        gsap.to(el, {
          x: (mouseEvent.clientX - centerX) * 0.3,
          y: (mouseEvent.clientY - centerY) * 0.3,
          duration: 0.3,
          ease: "power2.out"
        })
        gsap.to(cursorRef.current, { scale: 2.5, opacity: 0.3, duration: 0.3 })
      })
      el.addEventListener("mouseleave", () => {
        gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.4)" })
        gsap.to(cursorRef.current, { scale: 1, opacity: 1, duration: 0.3 })
      })
    })

    // Hover targets normales
    document.querySelectorAll(".hover-target").forEach(el => {
      el.addEventListener("mouseenter", () => gsap.to(cursorRef.current, { scale: 3, opacity: 0.2, duration: 0.3 }))
      el.addEventListener("mouseleave", () => gsap.to(cursorRef.current, { scale: 1, opacity: 1, duration: 0.3 }))
    })

    const timer = setTimeout(() => {

      // ── Nav ──
      gsap.from(navRef.current, {
        y: -80,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
      })

      // ── Hero title scramble ──
      if (heroScrambleRef.current) {
        const scrambler = new TextScramble(heroScrambleRef.current)
        scrambler.setText("Nexus AI")
      }

      // ── Hero subtitle y botones ──
      const tl = gsap.timeline({ delay: 0.5 })
      tl.from(heroSubRef.current, {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: "power2.out"
      })
      .from(heroBtnsRef.current, {
        opacity: 0,
        y: 20,
        duration: 0.6,
        ease: "back.out(1.7)"
      }, "-=0.4")

      // ── Parallax hero con mouse ──
      const hero = document.querySelector(".hero-section") as HTMLElement
      if (hero) {
        hero.addEventListener("mousemove", (e: MouseEvent) => {
          const rect = hero.getBoundingClientRect()
          const x = (e.clientX - rect.left) / rect.width - 0.5
          const y = (e.clientY - rect.top) / rect.height - 0.5
          gsap.to(parallaxBgRef.current, { x: x * 30, y: y * 30, duration: 1, ease: "power2.out" })
          gsap.to(parallaxCircleRef.current, { x: x * 60, y: y * 60, duration: 0.8, ease: "power2.out" })
        })
      }

      // ── Contadores ──
      const counters = statsRef.current?.querySelectorAll(".counter-value")
      if (counters) {
        counters.forEach((counter, i) => {
          const target = stats[i].value
          const suffix = stats[i].suffix
          gsap.fromTo(counter,
            { innerText: 0 },
            {
              innerText: target,
              duration: 2,
              ease: "power2.out",
              snap: { innerText: 1 },
              scrollTrigger: {
                trigger: statsRef.current,
                start: "top bottom",
              },
              onUpdate: function () {
                const el = this.targets()[0] as HTMLElement
                el.innerText = Math.ceil(parseFloat(el.innerText)).toLocaleString() + suffix
              }
            }
          )
        })
      }

      // ── Feature cards ──
      const featureCards = document.querySelectorAll(".feature-card")
      gsap.set(featureCards, { opacity: 0, y: 60 })
      gsap.to(featureCards, {
        scrollTrigger: {
          trigger: featureCards[0],
          start: "top bottom",
          end: "top 40%",
          scrub: true,
        },
        opacity: 1,
        y: 0,
        stagger: 0.08,
        ease: "none"
      })

      // ── Texto reveal ──
      const revealWords = revealRef.current?.querySelectorAll(".word")
      if (revealWords) {
        gsap.from(revealWords, {
          scrollTrigger: {
            trigger: revealRef.current,
            start: "top bottom",
            end: "top 20%",
            scrub: true,
          },
          opacity: 0.05,
          y: 30,
          stagger: 0.03,
          ease: "none"
        })
      }

      // ── Footer ──
      gsap.from(footerRef.current, {
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top bottom",
        },
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: "power2.out"
      })

      ScrollTrigger.refresh()

    }, 300)

    // ── Typewriter ──
    let timeout: ReturnType<typeof setTimeout>

    function type() {
      const phrase = typewriterPhrases[phraseIndex.current]
      const speed = isDeleting.current ? 40 : 80

      if (!isDeleting.current) {
        currentText.current = phrase.slice(0, currentText.current.length + 1)
      } else {
        currentText.current = phrase.slice(0, currentText.current.length - 1)
      }

      if (heroTypeRef.current) {
        heroTypeRef.current.innerText = currentText.current
      }

      if (!isDeleting.current && currentText.current === phrase) {
        timeout = setTimeout(() => { isDeleting.current = true; type() }, 2000)
        return
      }
      if (isDeleting.current && currentText.current === "") {
        isDeleting.current = false
        phraseIndex.current = (phraseIndex.current + 1) % typewriterPhrases.length
      }

      timeout = setTimeout(type, speed)
    }

    // Cursor parpadeante
    gsap.to(heroCursorRef.current, {
      opacity: 0,
      duration: 0.5,
      repeat: -1,
      yoyo: true,
      ease: "none"
    })

    setTimeout(type, 1500)

    return () => {
      window.removeEventListener("mousemove", onMouseMove)
      clearTimeout(timer)
      clearTimeout(timeout)
    }

  }, [])

  return (
    <main style={{ background: "#080808", minHeight: "100vh" }}>

      {/* ── Cursor ── */}
      <div ref={cursorRef} style={{
        position: "fixed",
        width: "36px",
        height: "36px",
        borderRadius: "50%",
        border: "1px solid rgba(255,255,255,0.6)",
        pointerEvents: "none",
        zIndex: 9999,
        top: -18,
        left: -18,
        mixBlendMode: "difference"
      }} />
      <div ref={cursorDotRef} style={{
        position: "fixed",
        width: "4px",
        height: "4px",
        borderRadius: "50%",
        background: "white",
        pointerEvents: "none",
        zIndex: 9999,
        top: -2,
        left: -2,
      }} />

      {/* ── Nav ── */}
      <nav ref={navRef} style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: "20px 60px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: "rgba(8,8,8,0.8)",
        backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(255,255,255,0.06)"
      }}>
        <span style={{ fontWeight: 700, fontSize: "1.1rem", letterSpacing: "-0.5px", color: "white" }}>
          Nexus AI
        </span>
        <div style={{ display: "flex", gap: "32px", alignItems: "center" }}>
          {["Producto", "Precios", "Docs"].map(item => (
            <span key={item} className="hover-target" style={{
              fontSize: "0.9rem",
              color: "rgba(255,255,255,0.5)",
              cursor: "none"
            }}>
              {item}
            </span>
          ))}
          <button className="magnetic" style={{
            padding: "8px 20px",
            background: "white",
            color: "#080808",
            border: "none",
            borderRadius: "8px",
            fontSize: "0.9rem",
            cursor: "none",
            fontWeight: 600
          }}>
            Empezar gratis
          </button>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="hero-section" style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "120px 40px 80px",
        position: "relative",
        overflow: "hidden",
        gap: "32px"
      }}>

        {/* Fondo parallax */}
        <div ref={parallaxBgRef} style={{
          position: "absolute",
          inset: "-20%",
          background: "radial-gradient(ellipse at center, rgba(83,74,183,0.15) 0%, transparent 70%)",
          zIndex: 0
        }} />
        <div ref={parallaxCircleRef} style={{
          position: "absolute",
          width: "600px",
          height: "600px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(83,74,183,0.08) 0%, transparent 70%)",
          top: "20%",
          right: "-10%",
          zIndex: 0
        }} />

        {/* Badge */}
        <div style={{
          position: "relative",
          zIndex: 1,
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
          padding: "6px 16px",
          background: "rgba(83,74,183,0.15)",
          border: "1px solid rgba(83,74,183,0.3)",
          borderRadius: "100px",
          fontSize: "0.8rem",
          color: "rgba(255,255,255,0.7)"
        }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#534AB7", display: "inline-block" }} />
          Nexus v2.0 ya disponible
        </div>

        {/* Título scramble */}
        <h1 style={{
          position: "relative",
          zIndex: 1,
          fontSize: "clamp(3rem, 8vw, 7rem)",
          fontWeight: 800,
          letterSpacing: "-3px",
          lineHeight: 1,
          color: "white"
        }}>
          <span ref={heroScrambleRef}>Nexus AI</span>
        </h1>

        {/* Subtítulo typewriter */}
        <p style={{
          position: "relative",
          zIndex: 1,
          fontSize: "clamp(1.2rem, 2.5vw, 1.8rem)",
          fontWeight: 400,
          color: "rgba(255,255,255,0.5)",
          letterSpacing: "-0.5px"
        }}>
          La inteligencia artificial{" "}
          <span ref={heroTypeRef} style={{ color: "white", fontWeight: 600 }} />
          <span ref={heroCursorRef} style={{
            borderRight: "3px solid #534AB7",
            marginLeft: "2px",
            display: "inline-block"
          }}>&nbsp;</span>
        </p>

        {/* Descripción */}
        <div ref={heroSubRef} style={{
          position: "relative",
          zIndex: 1,
          fontSize: "1rem",
          color: "rgba(255,255,255,0.4)",
          maxWidth: "480px",
          lineHeight: 1.7
        }}>
          Potencia tus productos con modelos de IA de última generación.
          Más rápido, más preciso, más tuyo.
        </div>

        {/* Botones */}
        <div ref={heroBtnsRef} style={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          gap: "12px"
        }}>
          <button className="magnetic" style={{
            padding: "14px 36px",
            background: "white",
            color: "#080808",
            border: "none",
            borderRadius: "10px",
            fontSize: "1rem",
            cursor: "none",
            fontWeight: 700
          }}>
            Empezar gratis
          </button>
          <button className="hover-target" style={{
            padding: "14px 36px",
            background: "transparent",
            color: "rgba(255,255,255,0.7)",
            border: "1px solid rgba(255,255,255,0.15)",
            borderRadius: "10px",
            fontSize: "1rem",
            cursor: "none"
          }}>
            Ver demo →
          </button>
        </div>

      </section>

      {/* ── Stats ── */}
      <section ref={statsRef} style={{
        padding: "100px 60px",
        display: "flex",
        justifyContent: "center",
        gap: "80px",
        flexWrap: "wrap",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        background: "rgba(255,255,255,0.02)"
      }}>
        {stats.map((stat, i) => (
          <div key={i} style={{ textAlign: "center" }}>
            <div className="counter-value" style={{
              fontSize: "3.5rem",
              fontWeight: 800,
              letterSpacing: "-2px",
              color: "white",
              lineHeight: 1
            }}>
              0
            </div>
            <div style={{
              fontSize: "0.85rem",
              color: "rgba(255,255,255,0.4)",
              marginTop: "8px"
            }}>
              {stat.label}
            </div>
          </div>
        ))}
      </section>

      {/* ── Features ── */}
      <section style={{
        padding: "120px 60px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "60px"
      }}>
        <div style={{ textAlign: "center" }}>
          <h2 style={{
            fontSize: "clamp(2rem, 4vw, 3.5rem)",
            fontWeight: 800,
            letterSpacing: "-2px",
            color: "white",
            marginBottom: "16px"
          }}>
            Todo lo que necesitas
          </h2>
          <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "1.1rem" }}>
            Sin complejidad. Solo resultados.
          </p>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "16px",
          maxWidth: "960px",
          width: "100%"
        }}>
          {features.map((f) => (
            <div key={f.title} className="feature-card hover-target" style={{
              padding: "32px 28px",
              borderRadius: "16px",
              border: "1px solid rgba(255,255,255,0.06)",
              background: "rgba(255,255,255,0.02)",
              cursor: "none"
            }}>
              <div style={{ fontSize: "1.8rem", marginBottom: "16px" }}>{f.icon}</div>
              <h3 style={{
                fontSize: "1rem",
                fontWeight: 600,
                color: "white",
                marginBottom: "10px"
              }}>
                {f.title}
              </h3>
              <p style={{
                fontSize: "0.875rem",
                color: "rgba(255,255,255,0.4)",
                lineHeight: 1.7
              }}>
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Texto reveal ── */}
      <section style={{
        padding: "160px 80px",
        display: "flex",
        justifyContent: "center",
        borderTop: "1px solid rgba(255,255,255,0.06)"
      }}>
        <p ref={revealRef} style={{
          fontSize: "clamp(1.8rem, 3.5vw, 3.2rem)",
          fontWeight: 700,
          lineHeight: 1.4,
          maxWidth: "860px",
          textAlign: "center",
          letterSpacing: "-1px",
          color: "white"
        }}>
          {splitWords("El futuro no espera. Los equipos que adoptan IA hoy son los que lideran mañana.")}
        </p>
      </section>

      {/* ── CTA Final ── */}
      <section style={{
        padding: "120px 60px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "32px",
        textAlign: "center",
        borderTop: "1px solid rgba(255,255,255,0.06)"
      }}>
        <h2 style={{
          fontSize: "clamp(2rem, 4vw, 3.5rem)",
          fontWeight: 800,
          letterSpacing: "-2px",
          color: "white"
        }}>
          Empieza hoy, gratis.
        </h2>
        <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "1.05rem", maxWidth: "400px" }}>
          Sin tarjeta de crédito. Sin límites artificiales. Solo resultados.
        </p>
        <div style={{ display: "flex", gap: "12px" }}>
          <button className="magnetic" style={{
            padding: "16px 40px",
            background: "white",
            color: "#080808",
            border: "none",
            borderRadius: "12px",
            fontSize: "1.05rem",
            cursor: "none",
            fontWeight: 700
          }}>
            Crear cuenta gratis
          </button>
          <button className="hover-target" style={{
            padding: "16px 40px",
            background: "transparent",
            color: "rgba(255,255,255,0.6)",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: "12px",
            fontSize: "1.05rem",
            cursor: "none"
          }}>
            Hablar con ventas
          </button>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer ref={footerRef} style={{
        padding: "40px 60px",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "16px"
      }}>
        <span style={{ fontWeight: 700, color: "white" }}>Nexus AI</span>
        <span style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.3)" }}>
          © 2026 Nexus AI. Todos los derechos reservados.
        </span>
      </footer>

    </main>
  )
}