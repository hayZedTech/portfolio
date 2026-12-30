import { motion } from "framer-motion";

export const Services = () => {
  const serviceOfferings = [
    {
      title: "Applied AI & Automation",
      icon: "🤖",
      desc: "Designing and deploying production omnichannel AI agents across WhatsApp, embeddable web chatboxes, and LiveKit voice/SIP telephony—combining multimodal image search & voice-note transcription, Hybrid Search RAG (pgvector), self-teaching memory workflows, and end-to-end webhook automation."
    },
    {
      title: "Front-end Engineering",
      icon: "🌐",
      desc: "Building semantic, responsive, and performance-optimized user interfaces in React, Next.js, TypeScript, and Tailwind CSS with strong attention to layout stability, dark/light contrast, and intuitive workflows."
    },
    {
      title: "Back-end Architecture",
      icon: "⚙️",
      desc: "Designing and scaling secure, high-concurrency server infrastructures in Python (FastAPI, Django DRF), Node.js, and PostgreSQL. Experienced in 4-tier multi-tenant SaaS isolation, real-time SSE streams, payment webhooks, Cloudinary media lifecycles, HMAC/JWT security, and OpenAPI docs."
    },
    {
      title: "Mobile App Development",
      icon: "📱",
      desc: "Engineering high-performance, cross-platform mobile applications using React Native, Expo, and Capacitor. Integrating hardware features like Bluetooth LE receipt printers, barcode scanners, push notifications, and real-time sync."
    }
  ];

  return (
    <section id="services-portfolio" className="bg-light py-5" style={{ fontFamily: "inherit" }}>
      <div className="container px-4 px-md-5">
        
        {/* Section Header */}
        <div className="text-center mb-5">
          <h2 className="text-dark fw-bold position-relative d-inline-block pb-2">
            MY SERVICES
            <span 
              className="position-absolute bottom-0 start-50 translate-middle-x bg-info rounded" 
              style={{ height: "4px", width: "60px" }}
            ></span>
          </h2>
          <p className="text-muted mt-2">Engineered solutions across design lines, client interfaces, and server layers</p>
        </div>

        {/* Services Grid */}
        <div className="row g-4 justify-content-center">
          {serviceOfferings.map((service, idx) => (
            <div key={idx} className="col-12 col-md-6 d-flex" data-aos="fade-up">
              <motion.div 
                className="card border-0 bg-white p-4 p-xl-5 w-100 d-flex flex-column text-center text-lg-start"
                style={{ 
                  borderRadius: "20px",
                  boxShadow: "0 10px 20px 5px rgba(0,0,0,0.4), 0 4px 16px -8px rgba(0,0,0,0.4)"
                }}
                whileHover={{ 
                  y: -6,
                  boxShadow: "0 20px 35px -10px rgba(0,0,0,0.12), 0 6px 20px -6px rgba(0,0,0,0.06)",
                  transition: { duration: 0.2 }
                }}
              >
                {/* Icon Wrapper */}
                <div className="fs-1 mb-3 text-lg-start text-center">
                  {service.icon}
                </div>

                <h4 className="text-dark fw-bold mb-3">
                  {service.title}
                </h4>
                
                <p className="text-secondary small lh-relaxed mb-0 flex-grow-1">
                  {service.desc}
                </p>
              </motion.div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};