"use client";

import { useEffect, useState } from "react";

export default function CipeLandingPage() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const companyImages = [
  "/empresa1.jpeg",
  "/empresa2.jpeg",
  "/empresa3.jpeg",
  "/empresa4.jpeg",
  "/empresa5.jpeg",
];


  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % companyImages.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [companyImages.length]);

  const services = [
    {
      title: "Instalaciones eléctricas",
      description:
        "Diseño, montaje y renovación de instalaciones seguras, eficientes y adaptadas a cada tipo de proyecto.",
      icon: "⚡",
    },
    {
      title: "Soluciones comerciales",
      description:
        "Adecuaciones técnicas para oficinas, locales y edificios corporativos con foco en continuidad operativa.",
      icon: "🏢",
    },
    {
      title: "Proyectos industriales",
      description:
        "Tableros, protecciones, mantenimiento y soporte técnico para entornos de mayor exigencia eléctrica.",
      icon: "🏭",
    },
  ];

  const metrics = [
    { label: "Proyectos ejecutados", value: "+120" },
    { label: "Clientes atendidos", value: "+85" },
    { label: "Cobertura técnica", value: "AMBA" },
    { label: "Respuesta inicial", value: "24 hs" },
  ];

  const features = [
    "Atención técnica profesional",
    "Proyectos a medida",
    "Cumplimiento de normativas",
    "Enfoque en seguridad y eficiencia",
  ];

  const projects = [
  {
    title: "Modernización de tablero general",
    category: "Industrial",
    image: "/proyecto1.jpeg",
  },
  {
    title: "Adecuación eléctrica corporativa",
    category: "Comercial",
    image: "/proyecto2.jpeg",
  },
  {
    title: "Protecciones y puesta a tierra",
    category: "Residencial premium",
    image: "/proyecto3.jpeg",
  },
];


  return (
    <main style={styles.page}>
      <header style={styles.header}>
        <div style={styles.headerInner}>
          <div style={styles.brandWrap}>
            <div style={styles.logoCircle}>
              <img
                src="/logo-cipe.png"
                alt="Logo CIPE"
                style={styles.logoImage}
              />
            </div>

            <div style={styles.brandTextWrap}>
              <div style={styles.brandOnlySubtitle}>
                Instalaciones eléctricas profesionales
              </div>
            </div>
          </div>

          <nav style={styles.nav}>
            <a href="#inicio" style={styles.navLink}>Inicio</a>
            <a href="#servicios" style={styles.navLink}>Servicios</a>
            <a href="#proyectos" style={styles.navLink}>Proyectos</a>
            <a href="#empresa" style={styles.navLink}>Empresa</a>
            <a href="#contacto" style={styles.navLink}>Contacto</a>
          </nav>

          <a
            href="https://api.whatsapp.com/send?phone=541128072763&text=Hola,%20quiero%20solicitar%20un%20presupuesto."
            target="_blank"
            rel="noreferrer"
            style={{ textDecoration: "none" }}
          >
            <button style={styles.primaryButton}>Solicitar presupuesto</button>
          </a>
        </div>
      </header>

      <section id="inicio" style={styles.heroSection}>
        <div style={styles.heroInner}>
          <div>
            <div style={styles.badge}>
              ⚡ Soluciones premium para instalaciones eléctricas
            </div>
            <h1 style={styles.heroTitle}>
              Energía, <span style={styles.highlight}>seguridad</span> y
              ejecución profesional.
            </h1>
            <p style={styles.heroText}>
              Desarrollamos proyectos eléctricos modernos para hogares,
              empresas e industrias, con una imagen corporativa sólida,
              cumplimiento técnico y foco en la eficiencia.
            </p>

            <div style={styles.heroButtons}>
              <a
                href="https://api.whatsapp.com/send?phone=541128072763&text=Hola,%20quiero%20recibir%20asesoramiento%20sobre%20sus%20servicios."
                target="_blank"
                rel="noreferrer"
                style={{ textDecoration: "none" }}
              >
                <button style={styles.primaryLargeButton}>
                  Pedir asesoramiento →
                </button>
              </a>

              <a href="#proyectos" style={{ textDecoration: "none" }}>
                <button style={styles.secondaryButton}>Ver proyectos</button>
              </a>
            </div>

            <div style={styles.featureGrid}>
              {features.map((item) => (
                <div key={item} style={styles.featureCard}>
                  <span style={styles.check}>✓</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={styles.heroImageCard}>
            <img
              src="/inicio.png"
              alt="Imagen principal CIPE"
              style={styles.heroImage}
            />
          </div>
        </div>
      </section>

      <section style={styles.metricsSection}>
        <div style={styles.metricsGrid}>
          {metrics.map((metric) => (
            <div key={metric.label} style={styles.metricCard}>
              <div style={styles.metricLabel}>{metric.label}</div>
              <div style={styles.metricValue}>{metric.value}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="servicios" style={styles.section}>
        <div style={styles.sectionTop}>
          <div>
            <div style={styles.sectionEyebrow}>Servicios</div>
            <h2 style={styles.sectionTitle}>
              Soluciones integrales en
              <br />
              instalaciones eléctricas.
            </h2>
          </div>
        </div>

        <div style={styles.cardsGrid}>
          {services.map((service) => (
            <div key={service.title} style={styles.serviceCard}>
              <div style={styles.serviceIcon}>{service.icon}</div>
              <h3 style={styles.cardTitle}>{service.title}</h3>
              <p style={styles.cardText}>{service.description}</p>
              <a
                href="https://api.whatsapp.com/send?phone=541128072763&text=Hola,%20quiero%20m%C3%A1s%20informaci%C3%B3n%20sobre%20sus%20servicios."
                target="_blank"
                rel="noreferrer"
                style={styles.cardLink}
              >
                Más información →
              </a>
            </div>
          ))}
        </div>
      </section>

      <section id="empresa" style={styles.companySection}>
        <div style={styles.companyGrid}>
          <div style={styles.companyCarouselCard}>
            <img
              src={companyImages[currentSlide]}
              alt={`Trabajo eléctrico ${currentSlide + 1}`}
              style={styles.companyCarouselImage}
            />

            <div style={styles.carouselDots}>
              {companyImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  style={{
                    ...styles.carouselDot,
                    ...(index === currentSlide ? styles.carouselDotActive : {}),
                  }}
                  aria-label={`Ir a imagen ${index + 1}`}
                />
              ))}
            </div>
          </div>

          <div>
            <div style={styles.sectionEyebrow}>Empresa</div>
            <h2 style={styles.sectionTitle}>
              Compromiso, experiencia y soluciones eléctricas confiables.
            </h2>
            <p style={styles.heroText}>
              En CIPE brindamos servicios de instalaciones eléctricas para
              hogares, comercios e industrias, con un enfoque basado en la
              seguridad, la calidad del trabajo y la atención personalizada.
              Ofrecemos soluciones eficientes, adaptadas a cada necesidad,
              priorizando siempre el cumplimiento técnico y la confianza de cada
              cliente.
            </p>
          </div>
        </div>
      </section>

      <section id="proyectos" style={styles.section}>
        <div style={styles.centerTitleWrap}>
          <div style={styles.sectionEyebrow}>Proyectos</div>
          <h2 style={styles.sectionTitleCenter}>
            Trabajos recientes con presentación premium.
          </h2>
        </div>

        <div style={styles.cardsGrid}>
          {projects.map((project) => (
            <div key={project.title} style={styles.projectCard}>
              <div style={styles.projectImageWrap}>
                <img
                  src={project.image}
                  alt={project.title}
                  style={styles.projectImage}
                />
                <div style={styles.projectBadge}>{project.category}</div>
              </div>
              <div style={styles.projectContent}>
                <h3 style={styles.cardTitle}>{project.title}</h3>
                <p style={styles.cardText}>
                  Proyecto destacado para mostrar experiencia, calidad y
                  terminaciones profesionales.
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="contacto" style={styles.section}>
        <div style={styles.contactGrid}>
          <form
            action="https://docs.google.com/forms/d/e/1FAIpQLScUcBIinHwYGzjxCLpmEY-h3jkm9NuEu0wyhVdRH921a6TXQA/formResponse"
            method="POST"
            target="_blank"
            style={styles.formWrapper}
          >
            <div style={styles.sectionEyebrow}>Contacto</div>
            <h2 style={styles.sectionTitle}>Solicitá un presupuesto.</h2>
            <p style={styles.sectionTextWide}>
              Completá el formulario y recibí una respuesta profesional para tu
              proyecto, servicio técnico o consulta comercial.
            </p>

            <div style={styles.formGrid}>
              <input
                name="entry.21798641"
                placeholder="Nombre"
                style={styles.input}
                required
              />
              <input
                name="entry.633165789"
                type="email"
                placeholder="Email"
                style={styles.input}
                required
              />
              <input
                name="entry.1071738748"
                placeholder="Teléfono"
                style={{ ...styles.input, gridColumn: "1 / -1" }}
                required
              />
              <textarea
                name="entry.2058310411"
                placeholder="Contanos qué necesitás"
                style={styles.textarea}
                required
              />
            </div>

            <button type="submit" style={styles.primaryLargeButton}>
              Enviar consulta
            </button>
          </form>

          <div style={styles.sideColumn}>
            <div style={styles.sideCardAccent}>
              <h3 style={styles.sideTitle}>Atención directa</h3>
              <div style={styles.sideItem}>
                <strong>Teléfono</strong>
                <span>+54 11 2807 2763</span>
              </div>
              <div style={styles.sideItem}>
                <strong>Email</strong>
                <span>abrilciprianobusiness@gmail.com</span>
              </div>
              <div style={styles.sideItem}>
                <strong>Ubicación</strong>
                <span>Buenos Aires, Argentina</span>
              </div>
            </div>

            <div style={styles.sideCard}>
              <h3 style={styles.sideTitle}>Atención personalizada</h3>
              <p style={styles.cardText}>
                Respondemos consultas, presupuestos y asesoramiento técnico de
                forma directa para ayudarte a encontrar la mejor solución para
                tu proyecto.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer style={styles.footer}>
        <div style={styles.footerInner}>
          <p>© 2026 CIPE. Todos los derechos reservados.</p>
          <div style={styles.footerLinks}>
            <a href="#" style={styles.footerLink}>Política de privacidad</a>
            <a href="#" style={styles.footerLink}>Términos</a>
          </div>
        </div>
      </footer>
    </main>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#ffffff",
    color: "#111111",
    fontFamily: "Arial, sans-serif",
  },
  header: {
    position: "sticky",
    top: 0,
    zIndex: 50,
    borderBottom: "1px solid rgba(0,0,0,0.08)",
    background: "rgba(255,255,255,0.92)",
    backdropFilter: "blur(12px)",
  },
  headerInner: {
    maxWidth: 1200,
    margin: "0 auto",
    padding: "16px 24px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 20,
    flexWrap: "wrap",
  },
  brandWrap: {
    display: "flex",
    alignItems: "center",
    gap: 14,
  },
  logoCircle: {
    width: 84,
    height: 84,
    borderRadius: "50%",
    overflow: "hidden",
    border: "2px solid rgba(0,0,0,0.12)",
    boxShadow: "0 0 16px rgba(0,0,0,0.06)",
    flexShrink: 0,
    background: "#ffffff",
  },
  logoImage: {
    width: "115%",
    height: "115%",
    objectFit: "cover",
    display: "block",
    marginLeft: "-7%",
    marginTop: "-7%",
  },
  brandTextWrap: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    maxWidth: "320px",
  },
  brandOnlySubtitle: {
    fontSize: 18,
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: 2,
    color: "#111111",
    lineHeight: 1.3,
  },
  nav: {
    display: "flex",
    gap: 24,
    flexWrap: "wrap",
  },
  navLink: {
    color: "#111111",
    textDecoration: "none",
    fontSize: 14,
  },
  primaryButton: {
    background: "#f28c28",
    color: "#0b3d73",
    border: 0,
    borderRadius: 16,
    padding: "12px 20px",
    fontWeight: 700,
    cursor: "pointer",
  },
  heroSection: {
    position: "relative",
    overflow: "hidden",
    background: "#ffffff",
  },
  heroInner: {
    maxWidth: 1200,
    margin: "0 auto",
    padding: "64px 24px 96px",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
    gap: 40,
    alignItems: "center",
  },
  badge: {
    display: "inline-block",
    padding: "10px 16px",
    borderRadius: 999,
    border: "1px solid rgba(0,0,0,0.12)",
    background: "#f5f5f5",
    color: "#111111",
    marginBottom: 24,
    fontSize: 14,
    fontWeight: 700,
  },
  heroTitle: {
    fontSize: "clamp(40px, 7vw, 72px)",
    lineHeight: 1.02,
    fontWeight: 900,
    margin: 0,
    maxWidth: 760,
    color: "#111111",
  },
  highlight: {
    color: "#0b3d73",
  },
  heroText: {
    fontSize: 20,
    lineHeight: 1.7,
    color: "#333333",
    maxWidth: 760,
    marginTop: 24,
  },
  heroButtons: {
    display: "flex",
    gap: 16,
    flexWrap: "wrap",
    marginTop: 32,
  },
  primaryLargeButton: {
    background: "#f28c28",
    color: "#0b3d73",
    border: 0,
    borderRadius: 16,
    padding: "14px 24px",
    fontWeight: 700,
    fontSize: 16,
    cursor: "pointer",
  },
  secondaryButton: {
    background: "#ffffff",
    color: "#111111",
    border: "1px solid rgba(0,0,0,0.15)",
    borderRadius: 16,
    padding: "14px 24px",
    fontWeight: 700,
    fontSize: 16,
    cursor: "pointer",
  },
  featureGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: 16,
    marginTop: 40,
  },
  featureCard: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    padding: "14px 16px",
    borderRadius: 16,
    border: "1px solid rgba(0,0,0,0.08)",
    background: "#fafafa",
    color: "#111111",
  },
  check: {
    color: "#0b3d73",
    fontWeight: 900,
  },
  heroImageCard: {
    borderRadius: 32,
    overflow: "hidden",
    border: "1px solid rgba(0,0,0,0.08)",
    background: "#ffffff",
    boxShadow: "0 20px 50px rgba(0,0,0,0.06)",
    marginTop: "-150px",
  },
  heroImage: {
    width: "100%",
    height: 520,
    objectFit: "cover",
    display: "block",
  },
  metricsSection: {
    maxWidth: 1200,
    margin: "0 auto",
    padding: "0 24px 24px",
    background: "#ffffff",
  },
  metricsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: 16,
  },
  metricCard: {
    borderRadius: 28,
    border: "1px solid rgba(0,0,0,0.08)",
    background: "#fafafa",
    padding: 24,
  },
  metricLabel: {
    fontSize: 14,
    color: "#555555",
  },
  metricValue: {
    fontSize: 42,
    fontWeight: 900,
    color: "#111111",
    marginTop: 12,
  },
  section: {
    maxWidth: 1200,
    margin: "0 auto",
    padding: "80px 24px",
    background: "#ffffff",
  },
  sectionTop: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: 24,
    alignItems: "end",
    marginBottom: 48,
  },
  sectionEyebrow: {
    fontSize: 13,
    textTransform: "uppercase",
    letterSpacing: 5,
    color: "#111111",
    marginBottom: 12,
    fontWeight: 700,
  },
  sectionTitle: {
    fontSize: "clamp(40px, 7vw, 40px)",
    fontWeight: 900,
    lineHeight: 1.08,
    margin: 0,
    maxWidth: "620px",
    color: "#111111",
  },
  sectionTitleCenter: {
    fontSize: "clamp(34px, 5vw, 54px)",
    fontWeight: 900,
    lineHeight: 1.08,
    margin: "12px 0 0",
    textAlign: "center",
    color: "#111111",
  },
  sectionTextWide: {
    maxWidth: 720,
    color: "#333333",
    lineHeight: 1.7,
    fontSize: 17,
  },
  cardsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: 24,
  },
  serviceCard: {
    borderRadius: 30,
    border: "1px solid rgba(0,0,0,0.08)",
    background: "#ffffff",
    padding: 28,
    boxShadow: "0 20px 50px rgba(0,0,0,0.06)",
  },
  serviceIcon: {
    width: 64,
    height: 64,
    borderRadius: 18,
    background: "#f28c28",
    color: "#0b3d73",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 32,
  },
  cardTitle: {
    fontSize: 30,
    fontWeight: 800,
    margin: "24px 0 0",
    color: "#111111",
  },
  cardText: {
    color: "#333333",
    lineHeight: 1.7,
    marginTop: 16,
    fontSize: 17,
  },
  cardLink: {
    marginTop: 24,
    color: "#0b3d73",
    fontWeight: 700,
    textDecoration: "none",
    display: "inline-block",
  },
  companySection: {
    maxWidth: 1200,
    margin: "0 auto",
    padding: "40px 24px 80px",
    background: "#ffffff",
  },
  companyGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
    gap: 40,
    alignItems: "start",
  },
  companyCarouselCard: {
    borderRadius: 32,
    overflow: "hidden",
    border: "1px solid rgba(0,0,0,0.08)",
    background: "#ffffff",
    boxShadow: "0 20px 50px rgba(0,0,0,0.06)",
    marginTop: "-40px",
    position: "relative",
  },
  companyCarouselImage: {
    width: "100%",
    minHeight: 420,
    height: 420,
    objectFit: "cover",
    display: "block",
  },
  carouselDots: {
    position: "absolute",
    bottom: 18,
    left: "50%",
    transform: "translateX(-50%)",
    display: "flex",
    gap: 10,
  },
  carouselDot: {
    width: 12,
    height: 12,
    borderRadius: "50%",
    border: "none",
    background: "rgba(255,255,255,0.6)",
    cursor: "pointer",
    padding: 0,
  },
  carouselDotActive: {
    background: "#f28c28",
  },
  centerTitleWrap: {
    textAlign: "center",
    marginBottom: 48,
  },
  projectCard: {
    borderRadius: 30,
    overflow: "hidden",
    border: "1px solid rgba(0,0,0,0.08)",
    background: "#ffffff",
    boxShadow: "0 20px 50px rgba(0,0,0,0.06)",
  },
  projectImageWrap: {
    position: "relative",
  },
  projectImage: {
    width: "100%",
    height: 320,
    objectFit: "cover",
    display: "block",
  },
  projectBadge: {
    position: "absolute",
    top: 20,
    left: 20,
    background: "#f28c28",
    color: "#0b3d73",
    padding: "8px 14px",
    borderRadius: 999,
    fontWeight: 700,
    fontSize: 14,
  },
  projectContent: {
    padding: 24,
  },
  contactGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
    gap: 32,
  },
  formWrapper: {
    borderRadius: 32,
    border: "1px solid rgba(0,0,0,0.08)",
    background: "#ffffff",
    padding: 32,
    boxShadow: "0 20px 50px rgba(0,0,0,0.06)",
  },
  formGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: 16,
    marginTop: 32,
  },
  input: {
    height: 48,
    borderRadius: 16,
    border: "1px solid rgba(0,0,0,0.12)",
    background: "#ffffff",
    color: "#111111",
    padding: "0 16px",
    outline: "none",
  },
  textarea: {
    minHeight: 160,
    gridColumn: "1 / -1",
    borderRadius: 16,
    border: "1px solid rgba(0,0,0,0.12)",
    background: "#ffffff",
    color: "#111111",
    padding: 16,
    outline: "none",
    resize: "vertical",
    fontFamily: "Arial, sans-serif",
  },
  sideColumn: {
    display: "flex",
    flexDirection: "column",
    gap: 20,
  },
  sideCardAccent: {
    borderRadius: 30,
    border: "1px solid rgba(0,0,0,0.08)",
    background: "#fafafa",
    padding: 28,
    boxShadow: "0 20px 50px rgba(0,0,0,0.06)",
  },
  sideCard: {
    borderRadius: 30,
    border: "1px solid rgba(0,0,0,0.08)",
    background: "#ffffff",
    padding: 28,
    boxShadow: "0 20px 50px rgba(0,0,0,0.06)",
  },
  sideTitle: {
    fontSize: 30,
    fontWeight: 800,
    margin: 0,
    color: "#111111",
  },
  sideItem: {
    display: "flex",
    flexDirection: "column",
    gap: 6,
    marginTop: 20,
    color: "#333333",
  },
  footer: {
    borderTop: "1px solid rgba(0,0,0,0.08)",
    background: "#ffffff",
    marginTop: 20,
  },
  footerInner: {
    maxWidth: 1200,
    margin: "0 auto",
    padding: "32px 24px",
    display: "flex",
    justifyContent: "space-between",
    gap: 16,
    flexWrap: "wrap",
    color: "#555555",
    fontSize: 14,
  },
  footerLinks: {
    display: "flex",
    gap: 24,
    flexWrap: "wrap",
  },
  footerLink: {
    color: "#555555",
    textDecoration: "none",
  },
};
