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
import qidvent_showcase from "./Images/qidvent_showcase.jpg";
import qidaf_showcase from "./Images/qidaf_showcase.jpg";
import supportflow_ai from "./Images/supportflow_ai.png";
import whatsflow_ai from "./Images/whatsflow_ai.jpg";
import pitchflow_ai from "./Images/pitchflow_ai.png";

export const Projects = () => {
  const [showModal, setShowModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeTab, setActiveTab] = useState("web");
  const [showEarlier, setShowEarlier] = useState(false);

  const categories = [
    { id: "web", label: "Frontend & Fullstack Web 🌐" },
    { id: "backend", label: "Backend Engines ⚙️" },
    { id: "mobile", label: "Mobile Apps 📱" }
  ];

  const projects = [
    {
      id: 18,
      isFlagship: true,
      categories: ["web", "backend", "mobile"],
      title: "WhatsFlow AI: Multi-Tenant Omnichannel Sales, Chatbox & Business Automation Platform",
      mobileTitle: "WhatsFlow AI Mobile App: Android APK, iOS & Desktop Suite",
      desc: "A 4-tier multi-tenant AI platform unifying WhatsApp Cloud API automation and an embeddable website chatbox widget (plus installable Capacitor Android APK, iPhone/Android Touch & Go Instant PWA, and Electron Desktop app). Businesses sync live POS/inventory catalogs via webhooks or upload PDF catalogs, automate customer support via text, playable voice notes, and visual product photo matching, capture payments via Paystack, Flutterwave, or bank transfer, escalate support/developer leads, and teach AI rules directly from WhatsApp with revision rollback.",
      mobileDesc: "Cross-platform mobile and desktop app suite for WhatsFlow AI featuring a standalone Capacitor Android APK (WhatsFlow.apk), instant browser-to-home-screen installation for Android & iPhone Safari without App Store delays, Electron Windows desktop installer, live voice notes, multimodal photo product matching, and full multi-tenant workspace management on the go.",
      highlights: [
        "Cross-Platform Mobile, PWA & Desktop Delivery (Capacitor Android APK + Instant Apps): Ships a live-hosted Capacitor Android .apk (~3.6 MB), zero-store Touch & Go Instant PWA installation across Android Chrome & iOS Safari, an Electron Windows setup installer, and a QR-ready Apps & Downloads Hub (/downloads).",
        "FastAPI + Next.js 16 Architecture, 4-Tier Multi-Tenant SaaS & 123+ Pytest / Live Eval Suite: Separates Super Admin console, Registered Business Partners (live REST/webhook catalog sync, paginated catalog browsing, OTP store linking vaults & HMAC SSO handoff), Store Owners, and Public Customers with Hybrid Search RAG (pgvector + tsvector).",
        "Unified Embeddable Web Chatbox (/embed/widget.js) & Progressive SSE Streaming: One shared chat engine with Dark Mode, 4 Web Audio reply sound chimes, status/delta SSE streaming, clickable route navigation links, and scoped platform/partner documentation.",
        "Multimodal Vision, Playable Voice Notes & AI Telemetry Observability: Matches uploaded product photos (JPG/PNG/WebP/JFIF/HEIC) against store catalogs via pixel comparison, handles combined image + voice-note queries cleanly, tracks token usage & P95 latency traces, verifies Paystack/Flutterwave webhooks, and exports logs to PDF, Excel (.xlsx), and CSV."
      ],
      img: whatsflow_ai,
      demoLink: "https://whatsflow-ai-auto.vercel.app",
      appsLink: "https://whatsflow-ai-auto.vercel.app/downloads",
      appsLabel: "📱 Get App / APK",
      // Hidden for now while API docs are restricted in production
      // docsLink: "https://whatsflow-ai-8zvb.onrender.com/docs",
      // docsLabel: "📄 Swagger API Docs",
      githubLink: "https://github.com/hayZedTech/whatsflow-ai",
      languages: ["Python", "FastAPI", "Next.js 16", "React 19", "TypeScript", "Capacitor Android APK", "PWA / iOS App", "Electron", "PostgreSQL pgvector", "Gemini Multimodal", "SSE Streaming", "WhatsApp Cloud API", "Paystack & Flutterwave", "Pytest"]
    },
    {
      id: 16,
      isFlagship: true,
      categories: ["web", "backend", "mobile"],
      isPrivate: true,
      roleBadge: "Core Dev Team · Private",
      title: "Qidvent: Multi-Platform ERP, POS & Inventory Suite",
      desc: "An all-in-one inventory, warehouse, and point-of-sale platform built for retail chains and multi-branch businesses. Helps business owners track stock across stores, process POS and B2B sales, print Bluetooth receipts on mobile or desktop, monitor profits and costs in real time, and manage staff permissions from one place.",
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
      isFlagship: true,
      categories: ["web", "backend"],
      isPrivate: true,
      roleBadge: "Core Dev Team · Private",
      title: "Qidaf: Multi-Vendor E-Commerce Marketplace & Mobile App",
      desc: "A full multi-vendor online marketplace connecting shoppers, independent vendors, merchants, and platform admins. Supports smooth shopping across web and mobile with shared carts, order tracking, returns and refunds, vendor coupon campaigns with fraud monitoring, and automatic PDF invoices.",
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
      id: 19,
      isFlagship: true,
      categories: ["web", "backend"],
      title: "PitchFlow AI: Application, Proposal & Outreach Automation Studio",
      desc: "An AI-powered workspace for job applications, freelance proposals, and client outreach. Upload your CVs or pitch decks and connect your portfolio or GitHub once. Whenever you paste a job listing, client brief, or webpage link, PitchFlow AI scores how well you match, warns you if you already contacted that company, picks the best PDF to attach, drafts a tailored email (plus answers for online forms), and saves it straight to your Gmail Drafts or sends it in one click.",
      highlights: [
        "AI Profile Intelligence & Live Sync: Pulls public GitHub repos via API, extracts static and JS SPA portfolios cleanly, indexes uploaded PDF CVs/decks in PostgreSQL (including raw PDF bytes), and auto-fills skills, first-person bio, and standout angles.",
        "Smart Main-Content URL Scraper & Fit Engine: Strips job-board mega-menus and filter dropdowns, preserves hidden mailto/apply links, scores alignment (0-100%), flags skill gaps, recommends the best-fit PDF attachment, and generates copy-ready web portal Q&A answers.",
        "Real Gmail Drafts (IMAP) + Direct Send (SMTP) & 1-Click Follow-Ups: Appends RFC-5322 MIME emails with attached PDFs directly into [Gmail]/Drafts or sends on final human confirmation, paired with duplicate checks and a 1-click Follow-Up drafter.",
        "Dual-Mode Server-Side Security & 17/17 Pytest Suite: Separates an isolated Public Demo Sandbox (zero access to private DB, CVs, or Gmail) from Owner Mode unlocked via constant-time passcode verification and HMAC-SHA256 Bearer tokens."
      ],
      img: pitchflow_ai,
      demoLink: "https://pitchflow-ai-auto.vercel.app",
      // Hidden for now while API docs are restricted in production
      // docsLink: "https://pitchflow-ai-gkyp.onrender.com/docs",
      // docsLabel: "📄 Swagger API Docs",
      githubLink: "https://github.com/hayZedTech/pitchflow-ai",
      languages: ["Python", "FastAPI", "Next.js 16", "TypeScript", "PostgreSQL", "Gemini API", "Gmail SMTP/IMAP", "HMAC Auth", "Tailwind CSS v4", "Pytest"]
    },
    {
      id: 17,
      categories: ["backend", "web"],
      title: "SupportFlow AI: AI Customer Support, PDF Knowledge Base & Ticket Triage",
      desc: "An AI customer support platform that helps teams answer questions and resolve tickets faster. Upload company handbooks or policy PDFs, and the AI responds using only verified company documents, sorts and escalates urgent tickets automatically, drafts ready-to-send customer email replies, and tracks everything from a clean dashboard.",
      highlights: [
        "PDF + PostgreSQL pgvector Hybrid Search RAG (/api/v1/documents/upload & /ask): Extracts & chunks uploaded PDFs, stores 768-dim asymmetric Gemini embeddings (RETRIEVAL_DOCUMENT / RETRIEVAL_QUERY) with idempotent transactional re-uploads, and ranks matches via pgvector cosine similarity + PostgreSQL tsvector keyword boosting.",
        "Structured Triage + Live n8n Automation (/api/v1/triage): Enforces Pydantic JSON output routed through an n8n workflow (Webhook → FastAPI → IF → Supabase PostgreSQL insert into escalated_tickets).",
        "AI Tool-Calling Agent & SSE Streaming (/api/v1/agent & /api/v1/chat/stream): Automatic Python function calling for live order lookups plus Server-Sent Events (SSE) word-by-word token streaming.",
        "4-Tab Next.js + Tailwind Dashboard & Pytest: Clean dark-mode React/Next.js frontend consuming all 4 AI modes with live similarity badges and mocked FastAPI TestClient Pytest suites."
      ],
      img: supportflow_ai,
      demoLink: "https://supportflow-ai-app.vercel.app",
      // Hidden for now while API docs are restricted in production
      // docsLink: "https://supportflow-ai-api-xrha.onrender.com/docs",
      // docsLabel: "📄 Swagger API Docs",
      githubLink: "https://github.com/hayZedTech/supportflow-ai-api",
      languages: ["Python", "FastAPI", "Next.js", "PostgreSQL pgvector", "Gemini API", "Hybrid RAG", "SSE Streaming", "AI Agents", "n8n", "Pytest"]
    },
    {
      id: 9,
      isFlagship: true,
      categories: ["web"],
      title: "Stephotec Student & Institution Portal",
      desc: "A school and training institution portal with dedicated Admin and Student dashboards. Schools can manage student records, weekly timetables, course progress, and online quizzes, while automatically generating downloadable student ID cards and completion certificates.",
      img: stephotec_portal,
      demoLink: "https://stephotec-portal.vercel.app/",
      docsLink: "/stephotec-api-docs.html",
      docsLabel: "📖 API Specification",
      githubLink: "https://github.com/hayZedTech/stephotec-portal",
      languages: ["Next.js", "React", "Django (Backend)", "DRF", "PostgreSQL", "Material-UI", "Tailwind CSS", "Axios"]
    },
    {
      id: 13,
      isFlagship: true,
      categories: ["backend"],
      title: "Multi-Tenant SaaS B2B Inventory API",
      desc: "A shared cloud inventory and order backend designed for multiple B2B companies to operate safely on one system without ever seeing each other's data. Prevents overselling during heavy traffic spikes, exports bulk sales and stock reports in the background, and notifies connected apps automatically.",
      img: multitenant_saas,
      demoLink: null,
      docsLink: "https://multitenant-saas-byx3.onrender.com/api/v1/docs/",
      githubLink: "https://github.com/hayZedTech/multitenant-saas",
      languages: ["Python", "Django", "DRF", "PostgreSQL", "AWS S3 (boto3)", "Celery", "Redis", "JWT Auth", "drf-spectacular"]
    },
    {
      id: 15,
      isFlagship: true,
      categories: ["backend"],
      title: "Stephotec Student Management API",
      desc: "The backend engine powering student admissions, multi-course enrollments, automatic matriculation ID generation, and academic history tracking for training institutions, complete with interactive API documentation for partner integrations.",
      img: stephotec_api_docs,
      demoLink: null,
      docsLink: "/stephotec-api-docs.html",
      docsLabel: "📖 Redoc OpenAPI Docs",
      githubLink: "https://github.com/hayZedTech/stephotec_backend",
      languages: ["Python", "Django", "DRF", "PostgreSQL", "JWT Auth", "drf-spectacular", "OpenAPI 3.0", "Redoc"]
    },
    {
      id: 14,
      isFlagship: true,
      categories: ["mobile"],
      title: "TradeTalk Real-Time Chat & Business App",
      desc: "A mobile messaging app built for fast business and personal communication. Supports instant direct messages, voice notes, online status and typing indicators, message search, push notifications, light/dark themes, and user moderation.",
      img: tradetalk,
      demoLink: null,
      githubLink: "https://github.com/hayZedTech/TradeTalk",
      languages: ["React Native", "Expo", "TypeScript", "Supabase", "Firebase FCM", "AsyncStorage", "Context API"]
    },
    {
      id: 11,
      categories: ["mobile"],
      title: "Personal Inventory",
      desc: "A smart home and pantry inventory mobile app that lets you scan product barcodes to add items in seconds. Detects items you already have in stock, alerts you before food or supplies expire, and syncs your list across devices.",
      img: personal_inventory,
      demoLink: null,
      githubLink: "https://github.com/hayzedTech/Personal-Inventory",
      languages: ["React Native", "Expo", "TypeScript", "Appwrite", "Barcode Scanner", "Context API"]
    },
    {
      id: 10,
      categories: ["mobile"],
      title: "Momentum Habit Tracker",
      desc: "A daily habit and goal-tracking mobile app designed to help users stay consistent. Tracks streaks, syncs progress in real time across devices, and visualizes weekly and monthly momentum through clear progress charts.",
      img: habit_tracker,
      demoLink: null,
      githubLink: "https://github.com/hayzedTech/Habit_Tracker_App",
      languages: ["React Native", "Expo", "TypeScript", "Appwrite", "React Native Paper", "Chart Kit"]
    },
    {
      id: 12,
      categories: ["backend"],
      title: "Hayzed Blog API Engine",
      desc: "A fast, secure publishing backend for content platforms and blogs. Manages user accounts, author-only editing permissions, article publishing, and comments, paired with interactive API documentation.",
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
      desc: "A web-based messaging app supporting public rooms and private chats with instant delivery. Includes read receipts, inline replies, message editing and deleting, emoji reactions, file and image sharing with upload progress, and voice notes.",
      img: chat_img,
      demoLink: "https://chat-realtime-front.vercel.app/",
      githubLink: "https://github.com/hayZedTech/chat-frontend",
      languages: ["React", "Node.js", "Express.js", "PostgreSQL", "Socket.IO", "Bootstrap", "Axios"]
    },
    {
      id: 2,
      isFlagship: true,
      categories: ["web"],
      title: "Expense Management Dashboard",
      desc: "A personal and small-team budget tracker that makes it easy to log daily spending, organize expenses by category, monitor remaining budgets, and spot spending patterns through clear interactive charts.",
      img: expenses,
      demoLink: "https://expenses-tracker-swart-eight.vercel.app/",
      githubLink: "https://github.com/hayZedTech/expenses-tracker",
      languages: ["React", "TypeScript", "Supabase", "Recharts", "Framer Motion", "SweetAlert2", "Tailwind CSS", "Zustand"]
    },
    {
      id: 6,
      categories: ["web"],
      title: "Multi-Tenant SaaS Billing System",
      desc: "A subscription and workspace management platform for SaaS teams. Lets organizations manage team roles, track active projects, and handle recurring customer billing and plan upgrades automatically.",
      img: stripe_dashboard,
      demoLink: "https://saas-billing-frontend.vercel.app",
      githubLink: "https://github.com/hayZedTech/saas-billing-frontend",
      languages: ["React", "Node.js", "Express.js", "PostgreSQL", "Stripe API", "Bootstrap"]
    },
    {
      id: 3,
      categories: ["web", "backend"],
      title: "Computer Based Testing (CBT) Portal",
      desc: "An online exam practice and testing portal built around official WAEC, NECO, and JAMB standards across 18 subjects. Features anti-cheat countdown timers, quick question navigation, instant automated grading, score breakdowns, and step-by-step answer explanations.",
      img: cbt_image,
      demoLink: "https://hayzed-exam.onrender.com",
      githubLink: "https://github.com/hayZedTech/hayzed-exam",
      languages: ["PHP", "PostgreSQL", "Supabase", "JavaScript", "Bootstrap", "Docker", "REST API"]
    },
    {
      id: 7,
      categories: ["web"],
      title: "Realtime Vibestream App",
      desc: "A real-time social messaging and community platform where users can create group conversations, send private messages, manage active chats, and receive instant live notifications.",
      img: vibestream,
      demoLink: "https://vibestream-frontend-beige.vercel.app/",
      githubLink: "https://github.com/hayZedTech/vibestream-frontend",
      languages: ["React", "Node.js", "Express.js", "MongoDB", "Socket.io", "Bootstrap"]
    },
    {
      id: 8,
      categories: ["web"],
      title: "Elite Award Nomination System",
      desc: "A live event nomination and voting platform designed for award ceremonies. Features a clean public voting experience, an admin control panel, real-time vote tallying, and automatic tie detection.",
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

  const categoryProjects = projects.filter((p) => p.categories.includes(activeTab));
  const flagshipProjects = categoryProjects.filter((p) => p.isFlagship);
  const earlierProjects = categoryProjects.filter((p) => !p.isFlagship);
  const filteredProjects = showEarlier ? [...flagshipProjects, ...earlierProjects] : flagshipProjects;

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
                onClick={() => {
                  setActiveTab(tab.id);
                  setShowEarlier(false);
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Animated Responsive Grid Array */}
          <motion.div layout className="row g-4 justify-content-center">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => {
                const cardTitle = activeTab === "mobile" && project.mobileTitle ? project.mobileTitle : project.title;
                const cardDesc = activeTab === "mobile" && project.mobileDesc ? project.mobileDesc : project.desc;
                return (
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
                        alt={cardTitle}
                        className="w-100 h-100 object-cover"
                        style={{ objectFit: "cover", transition: "transform 0.4s ease" }}
                        onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.04)"; }}
                        onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; }}
                      />
                      {project.isPrivate && (
                        <div className="position-absolute top-0 end-0 m-3">
                          <span className="badge bg-dark bg-opacity-85 backdrop-blur border border-info border-opacity-50 text-info px-3 py-1.5 rounded-pill small fw-semibold">
                            🔒 Private · Commercial
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Card Description Data Segment */}
                    <div className="card-body p-4 d-flex flex-column flex-grow-1">
                      <h5 
                        className="card-title text-dark fw-bold mb-2 text-truncate-2"
                        style={{ cursor: "pointer" }}
                        onClick={() => openModal(project)}
                      >
                        {cardTitle}
                      </h5>
                      <p className="card-text text-secondary small flex-grow-1 mb-4 line-clamp-3">
                        {cardDesc.length > 145
                          ? cardDesc.slice(0, 145) + "..."
                          : cardDesc}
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

                        {!project.isPrivate && project.appsLink && (
                          <a
                            href={project.appsLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="btn btn-sm text-white fw-semibold d-inline-flex align-items-center text-decoration-none shadow-sm"
                            style={{
                              backgroundColor: "#059669",
                              borderRadius: "8px",
                              padding: "7px 14px",
                              fontSize: "0.85rem",
                              border: "none",
                              transition: "all 0.2s ease"
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.backgroundColor = "#047857";
                              e.currentTarget.style.transform = "translateY(-1px)";
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.backgroundColor = "#059669";
                              e.currentTarget.style.transform = "translateY(0)";
                            }}
                            title="Open Android APK, iOS & Desktop Installers Hub"
                          >
                            <span>{project.appsLabel || "📱 Get App / APK"}</span>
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
                );
              })}
            </AnimatePresence>
          </motion.div>

          {earlierProjects.length > 0 && (
            <div className="text-center mt-5">
              <button
                type="button"
                className="btn btn-outline-secondary bg-white text-dark fw-semibold px-4 py-2 rounded-pill shadow-sm"
                style={{ borderColor: "#cbd5e1", fontSize: "0.92rem" }}
                onClick={() => setShowEarlier((prev) => !prev)}
              >
                {showEarlier
                  ? "Hide Earlier Projects"
                  : `Show Earlier Projects (${earlierProjects.length})`}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Details Expansion Modal Workspace */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered size="lg" className="portfolio-custom-modal">
        {selectedProject && (
          <>
            <Modal.Header closeButton className="border-0 pb-0">
              <Modal.Title className="fw-bold text-dark px-2 pt-2 d-flex align-items-center flex-wrap gap-2">
                <span>{(activeTab === "mobile" && selectedProject.mobileTitle) ? selectedProject.mobileTitle : selectedProject.title}</span>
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
              <p className="text-dark lh-base fs-6 mb-4">{(activeTab === "mobile" && selectedProject.mobileDesc) ? selectedProject.mobileDesc : selectedProject.desc}</p>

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
                  {selectedProject.appsLink && (
                    <a
                      href={selectedProject.appsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-success flex-grow-1 py-2.5 fw-bold rounded-3 shadow-sm transition-all text-white"
                    >
                      {selectedProject.appsLabel || "📱 Download Mobile & Desktop Apps"}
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
