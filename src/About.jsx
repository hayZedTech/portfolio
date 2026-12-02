import { motion } from "framer-motion";

export const About = () => {
  const engineeringPillars = [
    {
      title: "Frontend & Desktop Systems 🌐",
      desc: "Crafting responsive, high-performance interfaces and desktop suites using React, Next.js (SSR), TypeScript, Zustand, Tailwind CSS, Material UI, and Electron. Focused on clean component architecture, analytics visualizations, and smooth user workflows.",
      tech: ["React / Next.js", "TypeScript", "Zustand", "Tailwind CSS", "Material UI", "Electron"]
    },
    {
      title: "Backend & Multi-Tenant Engines ⚙️",
      desc: "Architecting secure, high-concurrency server infrastructures across Node.js/Express, Python/Django (DRF), and PHP with PostgreSQL, MySQL, and Redis. Experienced in row-level tenant isolation, pessimistic locking (SELECT FOR UPDATE), Celery workers, SSO/JWT auth, RBAC, and OpenAPI 3.0 docs.",
      tech: ["Node.js / Express", "Python / Django DRF", "PHP", "PostgreSQL & MySQL", "Redis & Celery", "Docker"]
    },
    {
      title: "Mobile & Hardware Integration 📱",
      desc: "Shipping cross-platform mobile applications with React Native, Expo, and Capacitor (Android & iOS). Hands-on experience integrating Bluetooth LE receipt printing, barcode scanners, Firebase FCM push notifications, real-time WebSockets, and GitHub Actions CI/CD.",
      tech: ["React Native & Expo", "Capacitor (BLE)", "Firebase FCM", "Appwrite & Supabase", "Socket.IO", "GitHub Actions"]
    }
  ];

  return (
    <section id="about-portfolio" className="bg-light py-5 min-vh-100" style={{ fontFamily: "inherit" }}>
      <div className="container px-4 px-md-5">
        
        {/* Section Header */}
        <div className="text-center mb-5">
          <h2 className="text-dark fw-bold position-relative d-inline-block pb-2">
            ENGINEERING PROFILE
            <span 
              className="position-absolute bottom-0 start-50 translate-middle-x bg-info rounded" 
              style={{ height: "4px", width: "60px" }}
            ></span>
          </h2>
          <p className="text-muted mt-2">4+ years bridging high-concurrency backend architecture with fluid web, desktop, and mobile experiences</p>
        </div>

        {/* Core Professional Manifesto Box */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="card border-0 bg-white p-4 p-md-5 mb-5"
          style={{ 
            borderRadius: "20px",
            boxShadow: "0 10px 20px 5px rgba(0,0,0,0.4), 0 4px 16px -8px rgba(0,0,0,0.4)"
          }}
        >
          <div className="row align-items-center">
            <div className="col-lg-4 text-center text-lg-start mb-4 mb-lg-0">
              <span className="badge bg-info text-dark px-3 py-2 rounded-pill fw-bold mb-2">FULL-STACK ENGINEER · 4+ YRS · AVAILABLE IMMEDIATELY</span>
              <h3 className="text-dark fw-bold display-6">Azeez Ololade <span className="text-info fs-4 fw-medium">(hayZed)</span></h3>
              <p className="text-muted mb-1">Technical Consultant (Contract / Part-Time) · Stephotec Computer Technologies Ltd (2022 – Present)</p>
              <p className="text-secondary small mb-0">B.Sc. Computer Science (Ongoing) · University of the People</p>
            </div>
            <div className="col-lg-8 border-start-lg">
              <p className="text-secondary fs-5 lh-base mb-0 ps-lg-4">
                I architect and ship production software across the full stack—from multi-tenant ERP/POS backends and 
                multi-vendor marketplaces in Node.js, Python/Django, PHP, PostgreSQL, and MySQL to responsive React/Next.js 
                platforms, Electron desktop apps, and cross-platform mobile experiences. As a core team contributor and 
                technical mentor, I prioritize defensive security, query performance, clean OpenAPI documentation, and 
                reliable delivery.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Three Engineering Pillars Grid */}
        <div className="row g-4">
          {engineeringPillars.map((pillar, idx) => (
            <div key={idx} className="col-12 col-lg-4 d-flex">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="card border-0 bg-white p-4 w-100 d-flex flex-column"
                style={{
                  borderRadius: "18px",
                  boxShadow: "0 8px 20px -4px rgba(15, 23, 42, 0.12)"
                }}
              >
                <h5 className="text-dark fw-bold mb-3">{pillar.title}</h5>
                <p className="text-secondary small lh-base flex-grow-1 mb-3">{pillar.desc}</p>
                <div className="d-flex flex-wrap gap-1.5 mt-auto">
                  {pillar.tech.map((item, i) => (
                    <span key={i} className="badge bg-light text-dark border px-2 py-1 small fw-medium">
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>
          ))}
        </div>
       
      </div>
    </section>
  );
};
