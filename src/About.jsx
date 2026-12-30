import { motion } from "framer-motion";

export const About = () => {
  const engineeringPillars = [
    {
      title: "Applied AI, Live Voice & Multimodal Engineering 🤖",
      desc: "Building production omnichannel AI agents across WhatsApp, embeddable web chatboxes, and LiveKit voice/SIP telephony—combining multimodal vision & voice-note pipelines, pgvector Hybrid Search RAG, structured Pydantic extraction, self-teaching admin memory with rollback, and n8n automation.",
      tech: ["Google Gemini Multimodal", "LiveKit Voice & SIP", "Hybrid RAG (pgvector)", "FastAPI", "Prompt Guardrails", "n8n Automation"]
    },
    {
      title: "Frontend & Desktop Systems 🌐",
      desc: "Crafting responsive, high-performance interfaces and desktop suites using React, Next.js (SSR), TypeScript, Zustand, Tailwind CSS, Material UI, and Electron. Focused on clean component architecture, analytics visualizations, and smooth user workflows.",
      tech: ["React / Next.js", "TypeScript", "Zustand", "Tailwind CSS", "Material UI", "Electron"]
    },
    {
      title: "Backend & Multi-Tenant Engines ⚙️",
      desc: "Architecting secure, high-concurrency server infrastructures across Python (FastAPI & Django DRF), Node.js/Express, and PHP with PostgreSQL, MySQL, and Redis. Experienced in row-level tenant isolation, pessimistic locking (SELECT FOR UPDATE), Celery workers, HMAC/JWT auth, RBAC, and OpenAPI 3.0 docs.",
      tech: ["Python (FastAPI & Django)", "Node.js / Express", "PHP", "PostgreSQL & MySQL", "Redis & Celery", "Docker"]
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
          <p className="text-muted mt-2">Combining applied AI engineering with high-concurrency backends and fluid web, desktop, and mobile products</p>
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
              <span className="badge bg-info text-dark px-3 py-2 rounded-pill fw-bold mb-2">FULL-STACK DEVELOPER &amp; AI ENGINEER</span>
              <h3 className="text-dark fw-bold display-6">Azeez Ololade <span className="text-info fs-4 fw-medium">(hayZed)</span></h3>
              <p className="text-muted mb-1 fw-semibold">Applied AI Systems · Live Voice, Multimodal Agents &amp; Hybrid RAG</p>
              <p className="text-secondary small mb-0">Full-Stack Delivery · Multi-Tenant APIs, Web, Desktop &amp; Mobile Platforms</p>
            </div>
            <div className="col-lg-8 border-start-lg">
              <p className="text-secondary fs-5 lh-base mb-0 ps-lg-4">
                I work at the intersection of full-stack engineering and applied AI, designing and shipping production
                software end-to-end. On the AI side, I build omnichannel conversational agents, LiveKit voice &amp; SIP
                pipelines, multimodal vision/audio workflows, pgvector Hybrid RAG systems, and human-in-the-loop automation
                tools (WhatsFlow AI, PitchFlow AI, SupportFlow AI). On the full-stack side, I architect multi-tenant
                ERP/POS backends, marketplaces, and cross-platform web, desktop, and mobile systems in Python
                (FastAPI/Django), Node.js, React/Next.js, TypeScript, and PostgreSQL.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Four Engineering Pillars Grid */}
        <div className="row g-4">
          {engineeringPillars.map((pillar, idx) => (
            <div key={idx} className="col-12 col-lg-6 d-flex">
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
