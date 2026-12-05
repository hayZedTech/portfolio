import { useState } from "react";
import { Outlet } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Modal } from "react-bootstrap"; 
import "bootstrap/dist/css/bootstrap.min.css";
import "./css/mystyle.css";

import cbt_image from "./Images/cbt_image.png";
import chat_img from "./Images/chat.jpg";
import stripe_dashboard from "./Images/stripe_dashboard.png";    
import vibestream from "./Images/vibestream.png";
import expenses from "./Images/expenses.png"; 
import award from "./Images/award.png"; 
import habit_tracker from "./Images/habit_tracker.png"; 
import personal_inventory from "./Images/personal_inventory.png"; 
import hayzed_blog_api from "./Images/blog_django_api.png"; 
import multitenant_saas from "./Images/multitenant-saas.png"; 
import tradetalk from "./Images/tradetalk.png";
import stephotec_api_docs from "./Images/stephotec_api_docs.jpg";
import stephotec_portal from "./Images/stephotec_portal.png";
import qidvent_showcase from "./Images/qidvent_showcase.png";
import qidaf_showcase from "./Images/qidaf_showcase.png";
import supportflow_ai from "./Images/supportflow_ai.png";
import whatsflow_ai from "./Images/whatsflow_ai.jpg";
import pitchflow_ai from "./Images/pitchflow_ai.png";

export const Projects = () => {
  const [showModal, setShowModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeTab, setActiveTab] = useState("web");

  const categories = [
    { id: "web", label: "Frontend & Fullstack Web 🌐" },
    { id: "backend", label: "Backend Engines ⚙️" },
    { id: "mobile", label: "Mobile Apps 📱" }
  ];

  const projects = [
    {
      id: 16,
      categories: ["web", "backend", "mobile"],
      isPrivate: true,
      roleBadge: "Core Dev Team · Private",
      title: "Qidvent — Multi-Platform ERP, POS & Inventory Suite",
      desc: "Commercial multi-tenant, multi-branch inventory, warehouse, and POS platform built as a core member of the engineering team. Spans 35+ modular Node.js/Express & MySQL API domains alongside a React/Zustand web app, Electron Windows desktop installers, Capacitor Android/iOS mobile apps with Bluetooth LE receipt printing, and GitHub Actions CI/CD pipelines.",
      highlights: [
        "35+ modular Express.js & MySQL API domains covering multi-store/multi-branch stock transfers, warehouse locations, batch & serial tracking, Bill of Materials (BOM), landed cost accounting, B2B sales, POS payments, shifts, returns, delivery dispatch, remittances, subscriptions, developer API, and fine-grained RBAC.",
        "Responsive React (Vite), Tailwind CSS, and Zustand frontend with real-time Recharts COGS/profit analytics and multi-payment POS workflows.",
        "Hardened backend architecture using Zod schema validation, Helmet security headers, rate limiting, Winston structured logging, PDFKit receipt/invoice generation, Nodemailer alerts, and full activity audit logs.",
        "Cross-platform packaging with Electron (NSIS & portable desktop builds), Capacitor Android/iOS apps with Bluetooth Low Energy (BLE) printer support, and automated GitHub Actions iOS build pipelines."
      ],
      privateNote: "Proprietary commercial platform (Contract / Core Team Delivery). Source repository and internal endpoints are kept private; full architectural walkthrough available during interviews.",
      img: qidvent_showcase,
      demoLink: null,
      githubLink: null,
      languages: ["Node.js", "Express.js", "MySQL", "React", "Zustand", "Tailwind CSS", "Electron", "Capacitor BLE", "Zod", "Winston", "PDFKit", "GitHub Actions"]
    },
    {
      id: 4,
      categories: ["web", "backend"],
      isPrivate: true,
      roleBadge: "Core Dev Team · Private",
      title: "Qidaf — Multi-Vendor E-Commerce Marketplace & Mobile API",
      desc: "Full-scale multi-vendor e-commerce ecosystem engineered as a core member of the development team using PHP and MySQL. Supports Customers, Vendors, Merchants, and Unified Admin RBAC, paired with a dedicated Mobile Companion REST API featuring refresh-token authentication, mobile-to-web SSO checkout, coupon fraud-alert analytics, Brevo mailing, and automated PDF invoicing.",
      highlights: [
        "Four-tier marketplace architecture (Customers, Vendors, Merchants, and Unified Admin RBAC) with complete order tracking, return/refund workflows, payment-failure recovery, ratings, content blog, and admin audit logs.",
        "Dedicated Mobile Companion REST API implementing secure refresh-token rotation, mobile-to-web Single Sign-On (SSO) checkout handoff, and cross-device cart & wishlist synchronization.",
        "Multi-vendor coupon engine equipped with automated fraud-alert monitoring and usage analytics.",
        "Production backend services including Brevo transactional email integration, automated PDF invoice generation, device security tracking, and server-side PHP GD image resizing & watermarking."
      ],
      privateNote: "Proprietary commercial marketplace (Contract / Core Team Delivery). Source repository and staging URLs are kept private; full architectural walkthrough available during interviews.",
      img: qidaf_showcase,
      demoLink: null,
      githubLink: null,
      languages: ["PHP", "MySQL", "REST Mobile API", "Mobile-Web SSO", "Refresh Tokens", "Unified RBAC", "Brevo API", "PDF Invoicing", "PHP GD", "JavaScript", "Bootstrap"]
    },
    {
      id: 17,
      categories: ["backend", "web"],
      title: "SupportFlow AI — Full-Stack Triage, pgvector PDF RAG & Agent Suite",
      desc: "A full-stack FastAPI + Next.js (TypeScript/Tailwind) + Supabase PostgreSQL (pgvector) AI platform combining Pydantic structured ticket triage, PDF Hybrid Search RAG (asymmetric Gemini embeddings + pgvector HNSW + PostgreSQL full-text search), automatic tool-calling agents, SSE word-by-word streaming, Pytest suites, and live n8n-to-PostgreSQL escalation workflows.",
      highlights: [
        "PDF + PostgreSQL pgvector Hybrid Search RAG (/api/v1/documents/upload & /ask): Extracts & chunks uploaded PDFs, stores 768-dim asymmetric Gemini embeddings (RETRIEVAL_DOCUMENT / RETRIEVAL_QUERY) with idempotent transactional re-uploads, and ranks matches via pgvector cosine similarity + PostgreSQL tsvector keyword boosting.",
        "Structured Triage + Live n8n Automation (/api/v1/triage): Enforces Pydantic JSON output routed through an n8n workflow (Webhook → FastAPI → IF → Supabase PostgreSQL insert into escalated_tickets).",
        "AI Tool-Calling Agent & SSE Streaming (/api/v1/agent & /api/v1/chat/stream): Automatic Python function calling for live order lookups plus Server-Sent Events (SSE) word-by-word token streaming.",
        "4-Tab Next.js + Tailwind Dashboard & Pytest: Clean dark-mode React/Next.js frontend consuming all 4 AI modes with live similarity badges and mocked FastAPI TestClient Pytest suites."
      ],
      img: supportflow_ai,
      demoLink: "https://supportflow-ai-app.vercel.app",
      docsLink: "https://supportflow-ai-api-xrha.onrender.com/docs",
      docsLabel: "📄 Swagger API Docs",
      githubLink: "https://github.com/hayZedTech/supportflow-ai-api",
      languages: ["Python", "FastAPI", "Next.js", "PostgreSQL pgvector", "Gemini API", "Hybrid RAG", "SSE Streaming", "AI Agents", "n8n", "Pytest"]
    },
    {
      id: 19,
      categories: ["web", "backend"],
      title: "PitchFlow AI: Application, Proposal & Outreach Automation Studio",
      desc: "Full-stack AI application, freelance proposal, and outreach studio built with FastAPI, Next.js 16 (TypeScript/Tailwind v4), Supabase PostgreSQL, Google Gemini (with automatic multi-model 503 failover), and Gmail SMTP/IMAP. Syncs GitHub repositories and JS-rendered portfolios, indexes a multi-PDF Document Vault, scores job fit, checks duplicates, drafts human-sounding emails + web portal answers, and saves real Gmail Drafts with PDF attachments behind dual-mode HMAC-SHA256 security.",
      highlights: [
        "AI Profile Intelligence & Live Sync: Pulls public GitHub repos via API, extracts static and JS SPA portfolios cleanly, indexes uploaded PDF CVs/decks in PostgreSQL (including raw PDF bytes), and auto-fills skills, first-person bio, and standout angles.",
        "Smart Main-Content URL Scraper & Fit Engine: Strips job-board mega-menus and filter dropdowns, preserves hidden mailto/apply links, scores alignment (0-100%), flags skill gaps, recommends the best-fit PDF attachment, and generates copy-ready web portal Q&A answers.",
        "Real Gmail Drafts (IMAP) + Direct Send (SMTP) & 1-Click Follow-Ups: Appends RFC-5322 MIME emails with attached PDFs directly into [Gmail]/Drafts or sends on final human confirmation, paired with duplicate checks and a 1-click Follow-Up drafter.",
        "Dual-Mode Server-Side Security & 17/17 Pytest Suite: Separates an isolated Public Demo Sandbox (zero access to private DB, CVs, or Gmail) from Owner Mode unlocked via constant-time passcode verification and HMAC-SHA256 Bearer tokens."
      ],
      img: pitchflow_ai,
      demoLink: "https://pitchflow-ai-auto.vercel.app",
      docsLink: "https://pitchflow-ai-gkyp.onrender.com/docs",
      docsLabel: "📄 Swagger API Docs",
      githubLink: "https://github.com/hayZedTech/pitchflow-ai",
      languages: ["Python", "FastAPI", "Next.js 16", "TypeScript", "PostgreSQL", "Gemini API", "Gmail SMTP/IMAP", "HMAC Auth", "Tailwind CSS v4", "Pytest"]
    },
    {
      id: 18,
      categories: ["web", "backend"],
      title: "WhatsFlow AI: Multi-Tenant WhatsApp Sales & Order Platform",
      desc: "Production multi-tenant WhatsApp AI sales assistant built with FastAPI, Next.js (TypeScript/Tailwind), Supabase PostgreSQL (pgvector), Gemini API, Meta WhatsApp Business Cloud API, Twilio, and flexible multi-payment checkout (Direct Bank Transfer, Paystack, Flutterwave, and Pay on Delivery). Onboards multiple businesses on one backend with isolated PDF/text catalog Hybrid Search, per-customer chat memory, duplicate-guarded automatic order capture, auto-paid webhooks, human takeover, and customizable AI tones.",
      highlights: [
        "Multi-Tenant Hybrid RAG Catalog (pgvector + tsvector): Each onboarded business uploads PDF or plain-text price lists strictly isolated by business_id with idempotent re-uploads and PostgreSQL Hybrid Search.",
        "Smart Sales Agent with Memory & Duplicate Guard: Remembers per-phone chat history and existing customer orders, automatically captures confirmed orders into PostgreSQL, and blocks duplicate orders within a 10-minute window.",
        "Flexible Multi-Payment Strategy & Auto-Paid Webhooks: Supports Direct Bank Transfer, Paystack (HMAC-SHA512 /webhook/paystack), Flutterwave (verif-hash /webhook/flutterwave), Paystack + Transfer fallback, and Pay on Delivery with automatic WhatsApp payment receipts.",
        "Mobile-First SaaS Dashboard & 10/10 Pytest Suite: Features live KPIs, customer inbox search, human takeover replies, searchable industry onboarding, 3-tier mobile cards with pagination, Light/Dark mode, CSV export, and 10 automated Pytest tests."
      ],
      img: whatsflow_ai,
      demoLink: "https://whatsflow-ai-auto.vercel.app",
      docsLink: "https://whatsflow-ai-8zvb.onrender.com/docs",
      docsLabel: "📄 Swagger API Docs",
      githubLink: "https://github.com/hayZedTech/whatsflow-ai",
      languages: ["Python", "FastAPI", "Next.js", "TypeScript", "PostgreSQL pgvector", "Gemini API", "Paystack & Flutterwave", "WhatsApp Cloud API", "Tailwind CSS", "Pytest"]
    },
    {
      id: 9,
      categories: ["web"],
      title: "Stephotec Student & Institution Portal",
      desc: "An enterprise-grade education management portal built with Next.js 16, React 19, Material-UI, and Tailwind CSS, powered by a high-performance Python & Django REST Framework backend with PostgreSQL. Features dynamic role-based dashboards (Admin & Student), advanced data grids for student records, interactive weekly timetable scheduling, course progress tracking, automated ID card & certificate generation (PDF/canvas), quiz player engine, and RESTful API integration with JWT session security.",
      img: stephotec_portal,
      demoLink: "https://stephotec-portal.vercel.app/",
      docsLink: "/stephotec-api-docs.html",
      docsLabel: "📖 API Specification",
      githubLink: "https://github.com/hayZedTech/stephotec-portal",
      languages: ["Next.js", "React", "Django (Backend)", "DRF", "PostgreSQL", "Material-UI", "Tailwind CSS", "Axios"]
    },
    {
      id: 13,
      categories: ["backend"],
      title: "Multi-Tenant SaaS B2B Inventory API",
      desc: "An enterprise-grade headless commerce backend featuring strict row-level tenant isolation via thread-local middleware and a custom database query manager. Includes a high-concurrency order engine protected by PostgreSQL pessimistic locks (SELECT FOR UPDATE) to prevent race conditions, and an asynchronous Celery/Redis tier that uploads bulk CSV reports to private AWS S3 (boto3, AES-256 encryption, time-limited presigned URLs) and dispatches automated webhooks.",
      img: multitenant_saas,
      demoLink: null,
      docsLink: "https://multitenant-saas-byx3.onrender.com/api/v1/docs/",
      githubLink: "https://github.com/hayZedTech/multitenant-saas",
      languages: ["Python", "Django", "DRF", "PostgreSQL", "AWS S3 (boto3)", "Celery", "Redis", "JWT Auth", "drf-spectacular"]
    },
    {
      id: 15,
      categories: ["backend"],
      title: "Stephotec Student Management API",
      desc: "An enterprise-grade education management backend built using Django REST Framework and PostgreSQL. Features multi-course student enrollment pipelines, per-course auto-generated matriculation IDs, course history tracking, JWT authentication, and automated OpenAPI 3.0 specs. Includes standalone, read-only Redoc interactive documentation displaying 50+ endpoints, schemas, and request/response models in a Stripe-style 3-column layout without live database exposure.",
      img: stephotec_api_docs,
      demoLink: null,
      docsLink: "/stephotec-api-docs.html",
      docsLabel: "📖 Redoc OpenAPI Docs",
      githubLink: "https://github.com/hayZedTech/stephotec_backend",
      languages: ["Python", "Django", "DRF", "PostgreSQL", "JWT Auth", "drf-spectacular", "OpenAPI 3.0", "Redoc"]
    },
    {
      id: 14,
      categories: ["mobile"],
      title: "TradeTalk Real-Time Chat & Business App",
      desc: "A feature-rich real-time communication platform built with React Native and Supabase backend. It features instant direct messaging, live online presence & typing indicators, voice note recording & audio playback, dynamic light/dark theme switching, full-text message search, push notifications with Firebase FCM/Expo, and user blocking & moderation workflows.",
      img: tradetalk,
      demoLink: null,
      githubLink: "https://github.com/hayZedTech/TradeTalk",
      languages: ["React Native", "Expo", "TypeScript", "Supabase", "Firebase FCM", "AsyncStorage", "Context API"]
    },
    {
      id: 11,
      categories: ["mobile"],
      title: "Personal Inventory",
      desc: "A smart cloud-based pantry management system. It features a high-speed barcode scanner that integrates with the Open Food Facts API and a custom Appwrite backend. It includes intelligent 'already-in-stock' detection, automated expiry date tracking with urgent alerts, and real-time inventory synchronization across devices.",
      img: personal_inventory,
      demoLink: null,
      githubLink: "https://github.com/hayzedTech/Personal-Inventory",
      languages: ["React Native", "Expo", "TypeScript", "Appwrite", "Barcode Scanner", "Context API"]
    },
    {
      id: 10,
      categories: ["mobile"],
      title: "Momentum Habit Tracker",
      desc: "A high-performance mobile application designed for consistency. It features secure authentication, real-time data synchronization via Appwrite WebSockets, and dynamic progress analytics using interactive charts. Built with a focus on fluid UX and native performance.",
      img: habit_tracker,
      demoLink: null,
      githubLink: "https://github.com/hayzedTech/Habit_Tracker_App",
      languages: ["React Native", "Expo", "TypeScript", "Appwrite", "React Native Paper", "Chart Kit"]
    },
    {
      id: 12,
      categories: ["backend"],
      title: "Hayzed Blog API Engine",
      desc: "A production-grade, highly secure backend infrastructure built using Django REST Framework. Features robust stateless JWT session management, custom object-level authorizations (IsAuthorOrReadOnly), optimized relational database processing eliminating N+1 queries, automated OpenAPI 3.0 specs with detailed interactive Swagger documentation routing, and Gunicorn web workers behind WhiteNoise compression utilities.",
      img: hayzed_blog_api,
      demoLink: null,
      docsLink: "https://django-blog-cyxr.onrender.com/api/docs/swagger/",
      githubLink: "https://github.com/hayZedTech/django-blog", 
      languages: ["Python", "Django", "DRF", "PostgreSQL", "JWT Auth", "drf-spectacular", "Gunicorn", "WhiteNoise"]
    },
    {
      id: 1,
      categories: ["web"],
      title: "Real-Time Chat Application",
      desc: "A lightweight and fully featured real-time chat application built with React for the frontend, Node.js + Express for the backend, and PostgreSQL for data storage. It includes features such as real-time messaging with Socket.IO (both public and private), optimistic UI updates for instant feedback, message delivery and read receipts, inline reply and message editing/deleting, emoji reactions, file and image uploads with previews and progress tracking, and voice note recording and playback.",
      img: chat_img,
      demoLink: "https://chat-realtime-front.vercel.app/",
      githubLink: "https://github.com/hayZedTech/chat-frontend",
      languages: ["React", "Node.js", "Express.js", "PostgreSQL", "Socket.IO", "Bootstrap", "Axios"]
    },
    {
      id: 2,
      categories: ["web"],
      title: "Expense Management Dashboard",
      desc: "A responsive expense tracking dashboard built with React, TypeScript, and Supabase. Features include CRUD operations for budgets and expenses, category-based charts using Recharts, and smooth UI interactions with Framer Motion and SweetAlert2.",
      img: expenses,
      demoLink: "https://expenses-tracker-swart-eight.vercel.app/",
      githubLink: "https://github.com/hayZedTech/expenses-tracker",
      languages: ["React", "TypeScript", "Supabase", "Recharts", "Framer Motion", "SweetAlert2", "Tailwind CSS", "Zustand"]
    },
    {
      id: 6,
      categories: ["web"],
      title: "Multi-Tenant SaaS Billing System",
      desc: "Developed a full-featured multi-tenant SaaS dashboard with subscription management and Stripe integration. Implements role-based access control, real-time project management, and secure API endpoints.",
      img: stripe_dashboard,
      demoLink: "https://saas-billing-frontend.vercel.app",
      githubLink: "https://github.com/hayZedTech/saas-billing-frontend",
      languages: ["React", "Node.js", "Express.js", "PostgreSQL", "Stripe API", "Bootstrap"]
    },
    {
      id: 3,
      categories: ["web", "backend"],
      title: "Computer Based Testing (CBT) Portal",
      desc: "A full-featured Computer Based Testing (CBT) platform built with PHP and Supabase PostgreSQL. Features include secure candidate authentication, server-anchored anti-cheat countdown timers, question navigation matrix, and an automated grading engine supporting official WAEC, NECO, and JAMB standards across 18 subjects with instant score analytics and step-by-step answer explanations.",
      img: cbt_image,
      demoLink: "https://hayzed-exam.onrender.com",
      githubLink: "https://github.com/hayZedTech/hayzed-exam",
      languages: ["PHP", "PostgreSQL", "Supabase", "JavaScript", "Bootstrap", "Docker", "REST API"]
    },
    {
      id: 7,
      categories: ["web"],
      title: "Realtime Vibestream App",
      desc: "A real-time social media platform with private and group chat, instant notifications, and conversation management. Integrated Socket.io for real-time messaging and MongoDB for scalable data storage.",
      img: vibestream,
      demoLink: "https://vibestream-frontend-beige.vercel.app/",
      githubLink: "https://github.com/hayZedTech/vibestream-frontend",
      languages: ["React", "Node.js", "Express.js", "MongoDB", "Socket.io", "Bootstrap"]
    },
    {
      id: 8,
      categories: ["web"],
      title: "Elite Award Nomination System",
      desc: "A sophisticated real-time voting platform featuring a secure administrative dashboard, live result tallying with automated tie-detection, and a high-fidelity 'glowing' light UI designed for prestigious ceremonies.",
      img: award,
      demoLink: "https://awards-theta-eight.vercel.app/",
      githubLink: "https://github.com/hayZedTech/awards",
      languages: ["React", "Supabase", "Tailwind CSS", "Lucide React", "SweetAlert2"]
    }
  ];

  const openModal = (project) => {
    setSelectedProject(project);
    setShowModal(true);
  };

  const filteredProjects = projects.filter((p) => p.categories.includes(activeTab));

  return (
    <>
      <section 
        id="projects" 
        className="py-5 min-vh-100 position-relative" 
        style={{
          background: "linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%)",
          borderTop: "1px solid #e2e8f0"
        }}
      >
        <div className="container">
          {/* Section Header */}
          <div className="text-center mb-5">
            <h2 className="text-dark fw-bold position-relative d-inline-block pb-2">
              EXPERT PORTFOLIO ARCHITECTURE
              <span 
                className="position-absolute bottom-0 start-50 translate-middle-x bg-info rounded" 
                style={{ height: "4px", width: "60px" }}
              ></span>
            </h2>
            <p className="text-muted mt-2">Explore flagship team systems and public engineering builds across web, backend, and mobile</p>
          </div>

          {/* Navigation Category Tabs */}
          <div className="d-flex flex-wrap justify-content-center gap-2 mb-5">
            {categories.map((tab) => (
              <button
                key={tab.id}
                className={`btn px-4 py-2 rounded-pill fw-bold transition-all ${
                  activeTab === tab.id 
                    ? "btn-info text-dark shadow-sm" 
                    : "btn-outline-secondary bg-white text-secondary border"
                }`}
                style={{
                  borderColor: activeTab === tab.id ? "transparent" : "#e2e8f0",
                  fontSize: "0.92rem"
                }}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Animated Responsive Grid Array */}
          <motion.div layout className="row g-4 justify-content-center">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <div key={`${activeTab}-${project.id}`} className="col-12 col-md-6 col-lg-4 d-flex">
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className="card border w-100 h-100 flex-column overflow-hidden bg-white custom-project-card"
                    style={{ 
                      borderRadius: "16px", 
                      borderColor: project.isPrivate ? "#bae6fd" : "#e2e8f0",
                      boxShadow: "0 4px 20px -2px rgba(15, 23, 42, 0.06), 0 2px 6px -1px rgba(15, 23, 42, 0.04)"
                    }}
                    whileHover={{ 
                      y: -6, 
                      boxShadow: "0 20px 25px -5px rgba(15, 23, 42, 0.1), 0 8px 10px -6px rgba(15, 23, 42, 0.04)",
                      borderColor: project.isPrivate ? "#38bdf8" : "#cbd5e1",
                      transition: { duration: 0.2 } 
                    }}
                  >
                    {/* Project Image Frame Layout */}
                    <div 
                      className="position-relative overflow-hidden" 
                      style={{ height: "205px", cursor: "pointer" }}
                      onClick={() => openModal(project)}
                    >
                      <img
                        src={project.img}
                        alt={project.title}
                        className="w-100 h-100 object-cover"
                        style={{ objectFit: "cover", transition: "transform 0.4s ease" }}
                        onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.04)"; }}
                        onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; }}
                      />
                      <div className="position-absolute top-0 end-0 m-3">
                        {project.isPrivate ? (
                          <span className="badge bg-dark bg-opacity-85 backdrop-blur border border-info border-opacity-50 text-info px-3 py-1.5 rounded-pill small fw-semibold">
                            🔒 Private · In Dev
                          </span>
                        ) : (
                          <span className="badge bg-dark bg-opacity-75 backdrop-blur px-3 py-1.5 rounded-pill small fw-semibold">
                            ID: #{project.id}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Card Description Data Segment */}
                    <div className="card-body p-4 d-flex flex-column flex-grow-1">
                      <h5 
                        className="card-title text-dark fw-bold mb-2 text-truncate-2"
                        style={{ cursor: "pointer" }}
                        onClick={() => openModal(project)}
                      >
                        {project.title}
                      </h5>
                      <p className="card-text text-secondary small flex-grow-1 mb-4 line-clamp-3">
                        {project.desc.length > 145
                          ? project.desc.slice(0, 145) + "..."
                          : project.desc}
                      </p>

                      {/* Chip Micro-Tags Mapping Component */}
                      <div className="d-flex flex-wrap gap-1 mb-3 overflow-hidden" style={{ maxHeight: "64px" }}>
                        {project.languages.slice(0, 4).map((lang, idx) => (
                          <span key={idx} className="badge bg-light text-secondary border px-2 py-1 small fw-medium" style={{ borderColor: "#e2e8f0" }}>
                            {lang}
                          </span>
                        ))}
                        {project.languages.length > 4 && (
                          <span className="badge bg-info bg-opacity-10 text-primary border border-info border-opacity-25 px-2 py-1 small fw-bold">
                            +{project.languages.length - 4}
                          </span>
                        )}
                      </div>

                      {/* Direct Action Buttons */}
                      <div className="mt-auto pt-3 border-top d-flex align-items-center gap-2 flex-wrap">
                        {project.isPrivate && (
                          <span
                            className="badge d-inline-flex align-items-center fw-semibold"
                            style={{
                              backgroundColor: "#f0f9ff",
                              color: "#0369a1",
                              border: "1px solid #bae6fd",
                              borderRadius: "8px",
                              padding: "7px 12px",
                              fontSize: "0.8rem"
                            }}
                            title="Proprietary project (Contract / Core Team Delivery)"
                          >
                            🔒 {project.roleBadge || "Proprietary · Private"}
                          </span>
                        )}

                        {!project.isPrivate && project.demoLink && (
                          <a
                            href={project.demoLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="btn btn-sm text-white fw-semibold d-inline-flex align-items-center text-decoration-none shadow-sm"
                            style={{
                              backgroundColor: "#0284c7",
                              borderRadius: "8px",
                              padding: "7px 14px",
                              fontSize: "0.85rem",
                              boxShadow: "0 4px 14px 0 rgba(2, 132, 199, 0.35)",
                              border: "none",
                              transition: "all 0.2s ease"
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.backgroundColor = "#0369a1";
                              e.currentTarget.style.transform = "translateY(-1px)";
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.backgroundColor = "#0284c7";
                              e.currentTarget.style.transform = "translateY(0)";
                            }}
                            title="Open Live Application"
                          >
                            <span>Live Demo</span>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="ms-1.5">
                              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                              <polyline points="15 3 21 3 21 9"></polyline>
                              <line x1="10" y1="14" x2="21" y2="3"></line>
                            </svg>
                          </a>
                        )}

                        {!project.isPrivate && !project.demoLink && project.docsLink && (
                          <a
                            href={project.docsLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="btn btn-sm text-white fw-semibold d-inline-flex align-items-center text-decoration-none shadow-sm"
                            style={{
                              backgroundColor: "#0284c7",
                              borderRadius: "8px",
                              padding: "7px 14px",
                              fontSize: "0.85rem",
                              boxShadow: "0 4px 14px 0 rgba(2, 132, 199, 0.35)",
                              border: "none",
                              transition: "all 0.2s ease"
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.backgroundColor = "#0369a1";
                              e.currentTarget.style.transform = "translateY(-1px)";
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.backgroundColor = "#0284c7";
                              e.currentTarget.style.transform = "translateY(0)";
                            }}
                            title="View Interactive API Documentation"
                          >
                            <span>API Docs</span>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="ms-1.5">
                              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                              <polyline points="15 3 21 3 21 9"></polyline>
                              <line x1="10" y1="14" x2="21" y2="3"></line>
                            </svg>
                          </a>
                        )}

                        {!project.isPrivate && project.githubLink && (
                          <a
                            href={project.githubLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="btn btn-sm text-white fw-semibold d-inline-flex align-items-center text-decoration-none shadow-sm"
                            style={{
                              backgroundColor: "#0f172a",
                              borderRadius: "8px",
                              padding: "7px 14px",
                              fontSize: "0.85rem",
                              border: "none",
                              transition: "all 0.2s ease"
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.backgroundColor = "#1e293b";
                              e.currentTarget.style.transform = "translateY(-1px)";
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.backgroundColor = "#0f172a";
                              e.currentTarget.style.transform = "translateY(0)";
                            }}
                            title="View GitHub Repository"
                          >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="me-1.5">
                              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                            </svg>
                            <span>Code</span>
                          </a>
                        )}

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            openModal(project);
                          }}
                          className="btn btn-sm fw-semibold d-inline-flex align-items-center justify-content-center"
                          style={{
                            backgroundColor: "#ffffff",
                            color: "#334155",
                            border: "1.5px solid #cbd5e1",
                            borderRadius: "8px",
                            padding: "6px 14px",
                            fontSize: "0.85rem",
                            transition: "all 0.2s ease"
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = "#f8fafc";
                            e.currentTarget.style.borderColor = "#94a3b8";
                            e.currentTarget.style.transform = "translateY(-1px)";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = "#ffffff";
                            e.currentTarget.style.borderColor = "#cbd5e1";
                            e.currentTarget.style.transform = "translateY(0)";
                          }}
                          title="View System Details and Architecture"
                        >
                          <span>{project.isPrivate ? "Architecture" : "Details"}</span>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                </div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Details Expansion Modal Workspace */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered size="lg" className="portfolio-custom-modal">
        {selectedProject && (
          <>
            <Modal.Header closeButton className="border-0 pb-0">
              <Modal.Title className="fw-bold text-dark px-2 pt-2 d-flex align-items-center flex-wrap gap-2">
                <span>{selectedProject.title}</span>
                {selectedProject.isPrivate && (
                  <span className="badge bg-info bg-opacity-10 text-primary border border-info border-opacity-25 px-2.5 py-1 fs-6 fw-semibold rounded-pill">
                    🔒 {selectedProject.roleBadge || "Proprietary · Private"}
                  </span>
                )}
              </Modal.Title>
            </Modal.Header>
            <Modal.Body className="p-4">
              <div className="rounded-4 overflow-hidden mb-4 position-relative" style={{ maxHeight: "400px", boxShadow: "0 8px 24px -6px rgba(0,0,0,0.15)" }}>
                <img
                  src={selectedProject.img}
                  alt={selectedProject.title}
                  className="img-fluid w-100 object-cover"
                  style={{ objectFit: "cover", maxHeight: "400px", width: "100%" }}
                />
              </div>
              
              <h6 className="text-muted text-uppercase tracking-wider fw-bold mb-2">Project Overview</h6>
              <p className="text-dark lh-base fs-6 mb-4">{selectedProject.desc}</p>

              {selectedProject.highlights && selectedProject.highlights.length > 0 && (
                <>
                  <h6 className="text-muted text-uppercase tracking-wider fw-bold mb-2">Key Engineering Contributions</h6>
                  <ul className="text-dark lh-base small mb-4 ps-3">
                    {selectedProject.highlights.map((item, i) => (
                      <li key={i} className="mb-2">{item}</li>
                    ))}
                  </ul>
                </>
              )}
              
              <hr className="my-4 text-muted" />
              
              <h6 className="text-muted text-uppercase tracking-wider fw-bold mb-3">Core Stack Architecture</h6>
              <div className="d-flex flex-wrap gap-2">
                {selectedProject.languages.map((lang, i) => (
                  <span key={i} className="badge bg-info text-dark px-3 py-2 fs-7 fw-semibold rounded-pill shadow-sm">
                    {lang}
                  </span>
                ))}
              </div>
            </Modal.Body>
            <Modal.Footer className="border-0 p-4 pt-0 d-flex flex-wrap gap-2">
              {selectedProject.isPrivate ? (
                <div className="w-100 p-3 rounded-3 bg-light border text-secondary small">
                  🔒 {selectedProject.privateNote}
                </div>
              ) : (
                <>
                  {selectedProject.demoLink && (
                    <a
                      href={selectedProject.demoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-info flex-grow-1 py-2.5 fw-bold rounded-3 shadow-sm transition-all text-dark"
                    >
                      🚀 Launch Live App
                    </a>
                  )}
                  {selectedProject.docsLink && (
                    <a
                      href={selectedProject.docsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline-dark flex-grow-1 py-2.5 fw-bold rounded-3 shadow-sm transition-all text-dark"
                    >
                      {selectedProject.docsLabel || "📄 Swagger API Docs"}
                    </a>
                  )}
                  {selectedProject.githubLink && (
                    <a
                      href={selectedProject.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-dark flex-grow-1 py-2.5 fw-bold rounded-3 shadow-sm transition-all text-white"
                    >
                      📂 View Source Code
                    </a>
                  )}
                </>
              )}
            </Modal.Footer>
          </>
        )}
      </Modal>

      <Outlet />
    </>
  );
};
