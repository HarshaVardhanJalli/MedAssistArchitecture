import { useState } from "react";

const COLORS = {
  bg: "#0a0e1a",
  surface: "#111827",
  surfaceLight: "#1a2236",
  border: "#2a3550",
  borderHover: "#4a6590",
  accent: "#22d3ee",
  accentDim: "#0e7490",
  green: "#34d399",
  greenDim: "#065f46",
  amber: "#fbbf24",
  amberDim: "#78350f",
  red: "#f87171",
  redDim: "#7f1d1d",
  purple: "#a78bfa",
  purpleDim: "#4c1d95",
  pink: "#f472b6",
  pinkDim: "#831843",
  blue: "#60a5fa",
  blueDim: "#1e3a5f",
  text: "#e2e8f0",
  textDim: "#94a3b8",
  textMuted: "#64748b",
};

const TechBadge = ({ children, color = COLORS.accent }) => (
  <span
    style={{
      display: "inline-block",
      padding: "2px 8px",
      borderRadius: "4px",
      fontSize: "10px",
      fontWeight: 600,
      letterSpacing: "0.5px",
      background: `${color}18`,
      color: color,
      border: `1px solid ${color}30`,
      margin: "2px",
      fontFamily: "'JetBrains Mono', monospace",
    }}
  >
    {children}
  </span>
);

const FlowArrow = ({ label, vertical = true, color = COLORS.textMuted }) => (
  <div
    style={{
      display: "flex",
      flexDirection: vertical ? "column" : "row",
      alignItems: "center",
      gap: "4px",
      padding: vertical ? "8px 0" : "0 12px",
      flexShrink: 0,
    }}
  >
    {label && (
      <span
        style={{
          fontSize: "9px",
          color: COLORS.textMuted,
          fontFamily: "'JetBrains Mono', monospace",
          letterSpacing: "1px",
          textTransform: "uppercase",
        }}
      >
        {label}
      </span>
    )}
    <div
      style={{
        width: vertical ? "2px" : "40px",
        height: vertical ? "24px" : "2px",
        background: `linear-gradient(${vertical ? "to bottom" : "to right"}, ${color}40, ${color})`,
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          [vertical ? "bottom" : "right"]: "-4px",
          [vertical ? "left" : "top"]: "50%",
          transform: vertical
            ? "translateX(-50%)"
            : "translateY(-50%)",
          width: 0,
          height: 0,
          borderLeft: vertical ? "5px solid transparent" : `5px solid ${color}`,
          borderRight: vertical ? "5px solid transparent" : "5px solid transparent",
          borderTop: vertical ? `5px solid ${color}` : "5px solid transparent",
          borderBottom: vertical ? "5px solid transparent" : "5px solid transparent",
        }}
      />
    </div>
  </div>
);

const LayerCard = ({ title, subtitle, icon, color, children, expanded, onToggle, techStack }) => (
  <div
    onClick={onToggle}
    style={{
      background: COLORS.surface,
      border: `1px solid ${expanded ? color : COLORS.border}`,
      borderRadius: "12px",
      padding: "20px",
      cursor: "pointer",
      transition: "all 0.3s ease",
      boxShadow: expanded ? `0 0 30px ${color}15` : "none",
      position: "relative",
      overflow: "hidden",
    }}
  >
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: "3px",
        background: `linear-gradient(90deg, ${color}, ${color}40)`,
      }}
    />
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <div
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "10px",
            background: `${color}15`,
            border: `1px solid ${color}30`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "20px",
          }}
        >
          {icon}
        </div>
        <div>
          <div style={{ fontSize: "15px", fontWeight: 700, color: COLORS.text }}>{title}</div>
          <div style={{ fontSize: "11px", color: COLORS.textDim, marginTop: "2px" }}>{subtitle}</div>
        </div>
      </div>
      <div
        style={{
          color: COLORS.textMuted,
          fontSize: "18px",
          transform: expanded ? "rotate(180deg)" : "rotate(0)",
          transition: "transform 0.3s ease",
        }}
      >
        ▾
      </div>
    </div>
    {techStack && (
      <div style={{ marginTop: "10px", display: "flex", flexWrap: "wrap", gap: "2px" }}>
        {techStack.map((t, i) => (
          <TechBadge key={i} color={color}>
            {t}
          </TechBadge>
        ))}
      </div>
    )}
    {expanded && (
      <div
        style={{
          marginTop: "16px",
          paddingTop: "16px",
          borderTop: `1px solid ${COLORS.border}`,
        }}
      >
        {children}
      </div>
    )}
  </div>
);

const SubComponent = ({ name, description, techs, color }) => (
  <div
    style={{
      background: COLORS.surfaceLight,
      border: `1px solid ${COLORS.border}`,
      borderRadius: "8px",
      padding: "12px",
      marginBottom: "8px",
    }}
  >
    <div style={{ fontSize: "12px", fontWeight: 700, color: COLORS.text, marginBottom: "4px" }}>
      {name}
    </div>
    <div style={{ fontSize: "11px", color: COLORS.textDim, lineHeight: "1.5", marginBottom: "8px" }}>
      {description}
    </div>
    <div style={{ display: "flex", flexWrap: "wrap", gap: "2px" }}>
      {techs.map((t, i) => (
        <TechBadge key={i} color={color}>
          {t}
        </TechBadge>
      ))}
    </div>
  </div>
);

const HighLevelDiagram = () => {
  return (
    <div style={{ padding: "20px" }}>
      <div style={{ textAlign: "center", marginBottom: "8px" }}>
        <span style={{ fontSize: "11px", color: COLORS.textMuted, letterSpacing: "2px", textTransform: "uppercase", fontFamily: "'JetBrains Mono', monospace" }}>
          High-Level System Architecture
        </span>
      </div>

      {/* Client Layer */}
      <div
        style={{
          background: `linear-gradient(135deg, ${COLORS.accentDim}20, ${COLORS.surface})`,
          border: `1px solid ${COLORS.accent}40`,
          borderRadius: "16px",
          padding: "20px",
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: "14px", fontWeight: 800, color: COLORS.accent, marginBottom: "6px" }}>
          📱 CLIENT LAYER — React + PWA
        </div>
        <div style={{ fontSize: "11px", color: COLORS.textDim, marginBottom: "12px" }}>
          Responsive Web App & Installable Mobile PWA
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "4px" }}>
          {["React 18", "TypeScript", "Vite", "TailwindCSS", "Zustand", "React Query", "Socket.IO", "PWA"].map((t, i) => (
            <TechBadge key={i} color={COLORS.accent}>{t}</TechBadge>
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: "24px", marginTop: "14px", flexWrap: "wrap" }}>
          {["Image Capture", "Symptom Form", "Report Upload", "Voice Input", "Doctor Chat", "First Aid Guides"].map((f, i) => (
            <span key={i} style={{ fontSize: "10px", color: COLORS.textMuted, padding: "4px 10px", background: COLORS.surfaceLight, borderRadius: "6px", border: `1px solid ${COLORS.border}` }}>
              {f}
            </span>
          ))}
        </div>
      </div>

      <FlowArrow label="HTTPS / WebSocket" color={COLORS.accent} />

      {/* Backend API */}
      <div
        style={{
          background: `linear-gradient(135deg, ${COLORS.greenDim}20, ${COLORS.surface})`,
          border: `1px solid ${COLORS.green}40`,
          borderRadius: "16px",
          padding: "20px",
        }}
      >
        <div style={{ textAlign: "center", fontSize: "14px", fontWeight: 800, color: COLORS.green, marginBottom: "6px" }}>
          ⚡ BACKEND API — FastAPI + Python
        </div>
        <div style={{ textAlign: "center", fontSize: "11px", color: COLORS.textDim, marginBottom: "14px" }}>
          Orchestration, Auth, Caching, Rate Limiting, Escalation
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "4px", marginBottom: "14px" }}>
          {["FastAPI", "Celery", "SQLAlchemy", "Pydantic v2", "JWT Auth", "Socket.IO", "Boto3"].map((t, i) => (
            <TechBadge key={i} color={COLORS.green}>{t}</TechBadge>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: "8px" }}>
          {[
            { name: "Auth Gateway", desc: "JWT + session mgmt" },
            { name: "Input Validator", desc: "Image/text/report validation" },
            { name: "Analysis Orchestrator", desc: "Pipeline coordination" },
            { name: "Triage Router", desc: "Severity-based routing" },
            { name: "Escalation Manager", desc: "Doctor queue + real-time" },
            { name: "Audit Logger", desc: "HIPAA-compliant logging" },
          ].map((c, i) => (
            <div key={i} style={{ background: COLORS.surfaceLight, padding: "10px", borderRadius: "8px", border: `1px solid ${COLORS.border}` }}>
              <div style={{ fontSize: "11px", fontWeight: 700, color: COLORS.green }}>{c.name}</div>
              <div style={{ fontSize: "10px", color: COLORS.textMuted }}>{c.desc}</div>
            </div>
          ))}
        </div>

        {/* Redis - inside backend */}
        <div style={{ marginTop: "14px", background: `${COLORS.red}08`, border: `1px dashed ${COLORS.red}30`, borderRadius: "10px", padding: "12px", textAlign: "center" }}>
          <span style={{ fontSize: "12px", fontWeight: 700, color: COLORS.red }}>🔴 Redis 7 — Cache Layer</span>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "8px", marginTop: "8px" }}>
            {["Session Store", "Rate Limiting", "Query Cache (5m TTL)", "Conversation Memory (30m)", "Doctor Availability", "LLM Response Cache"].map((c, i) => (
              <span key={i} style={{ fontSize: "10px", color: COLORS.red, padding: "3px 8px", background: `${COLORS.red}10`, borderRadius: "4px", border: `1px solid ${COLORS.red}20` }}>
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>

      <FlowArrow label="Internal gRPC / HTTP" color={COLORS.green} />

      {/* LLM Layer */}
      <div
        style={{
          background: `linear-gradient(135deg, ${COLORS.purpleDim}20, ${COLORS.surface})`,
          border: `1px solid ${COLORS.purple}40`,
          borderRadius: "16px",
          padding: "20px",
        }}
      >
        <div style={{ textAlign: "center", fontSize: "14px", fontWeight: 800, color: COLORS.purple, marginBottom: "6px" }}>
          🧠 LLM & INTELLIGENCE LAYER
        </div>
        <div style={{ textAlign: "center", fontSize: "11px", color: COLORS.textDim, marginBottom: "14px" }}>
          Multi-Agent Orchestration with Safety Guardrails
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "4px", marginBottom: "14px" }}>
          {["LangChain", "LangGraph", "GPT-4o Vision", "Claude Sonnet", "PubMedBERT", "BiomedCLIP"].map((t, i) => (
            <TechBadge key={i} color={COLORS.purple}>{t}</TechBadge>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "8px" }}>
          {[
            { name: "🔬 Medical Data Extraction", desc: "Vision + NLP + Report parsing", color: COLORS.blue },
            { name: "🧬 Clinical Reasoning Agent", desc: "Multi-step CoT with RAG context", color: COLORS.purple },
            { name: "🛡️ Safety & Triage Engine", desc: "Red flags, contraindications, confidence", color: COLORS.red },
            { name: "📡 RAG Pipeline", desc: "Query rewrite → Hybrid search → Rerank", color: COLORS.amber },
          ].map((c, i) => (
            <div key={i} style={{ background: COLORS.surfaceLight, padding: "12px", borderRadius: "8px", border: `1px solid ${c.color}30` }}>
              <div style={{ fontSize: "12px", fontWeight: 700, color: c.color }}>{c.name}</div>
              <div style={{ fontSize: "10px", color: COLORS.textMuted, marginTop: "4px" }}>{c.desc}</div>
            </div>
          ))}
        </div>
      </div>

      <FlowArrow label="Embeddings / Retrieval" color={COLORS.purple} />

      {/* Data Layer */}
      <div
        style={{
          background: `linear-gradient(135deg, ${COLORS.amberDim}20, ${COLORS.surface})`,
          border: `1px solid ${COLORS.amber}40`,
          borderRadius: "16px",
          padding: "20px",
        }}
      >
        <div style={{ textAlign: "center", fontSize: "14px", fontWeight: 800, color: COLORS.amber, marginBottom: "6px" }}>
          💾 DATA & VECTOR STORE LAYER
        </div>
        <div style={{ textAlign: "center", fontSize: "11px", color: COLORS.textDim, marginBottom: "14px" }}>
          Medical Knowledge Base, Embeddings & Persistent Storage
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "10px" }}>
          {[
            { name: "Qdrant", desc: "Vector DB — medical embeddings", techs: ["Qdrant", "768-dim", "HNSW"], color: COLORS.amber },
            { name: "PostgreSQL 16", desc: "Users, audit, sessions", techs: ["SQLAlchemy", "Alembic", "AES-256"], color: COLORS.blue },
            { name: "MinIO / S3", desc: "Images, reports, PDFs", techs: ["Boto3", "SSE-KMS", "CDN"], color: COLORS.green },
          ].map((c, i) => (
            <div key={i} style={{ background: COLORS.surfaceLight, padding: "12px", borderRadius: "8px", border: `1px solid ${c.color}30` }}>
              <div style={{ fontSize: "12px", fontWeight: 700, color: c.color }}>{c.name}</div>
              <div style={{ fontSize: "10px", color: COLORS.textMuted, marginTop: "2px", marginBottom: "8px" }}>{c.desc}</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "2px" }}>
                {c.techs.map((t, j) => (
                  <TechBadge key={j} color={c.color}>{t}</TechBadge>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: "12px", textAlign: "center" }}>
          <span style={{ fontSize: "10px", color: COLORS.textMuted, letterSpacing: "1px" }}>
            MEDICAL SOURCES: PubMed • FDA Drug DB • WHO/CDC Guidelines • MedlinePlus • DermNet • ICD-10 • SNOMED CT
          </span>
        </div>
      </div>
    </div>
  );
};

const DetailedLayerDiagram = () => {
  const [expanded, setExpanded] = useState({});
  const toggle = (key) => setExpanded((p) => ({ ...p, [key]: !p[key] }));

  return (
    <div style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "12px" }}>
      <div style={{ textAlign: "center", marginBottom: "4px" }}>
        <span style={{ fontSize: "11px", color: COLORS.textMuted, letterSpacing: "2px", textTransform: "uppercase", fontFamily: "'JetBrains Mono', monospace" }}>
          Layer-by-Layer Breakdown — Click to Expand
        </span>
      </div>

      {/* Layer 1: Input */}
      <LayerCard
        title="Layer 1 — Input Layer"
        subtitle="User-facing data collection with multi-modal support"
        icon="📥"
        color={COLORS.accent}
        techStack={["React 18", "TypeScript", "Camera API", "Web Speech API", "Compressor.js", "Drag & Drop API"]}
        expanded={expanded.input}
        onToggle={() => toggle("input")}
      >
        <SubComponent name="ImageCapture" description="Native camera on mobile via capture='environment', webcam/file upload on desktop. Client-side compression to 2MB max. Multi-image support for different angles." techs={["MediaDevices API", "Canvas", "HEIC→JPEG"]} color={COLORS.accent} />
        <SubComponent name="SymptomForm" description="Multi-step wizard: Primary complaint → Body location (visual map) → Duration/severity → Medical history → Notes. Step validation before proceeding." techs={["React Hook Form", "Zod", "Body Map SVG"]} color={COLORS.accent} />
        <SubComponent name="ReportUpload" description="PDF/image upload with drag-and-drop. File validation (magic bytes), size limits (20MB PDF, 10MB image). Progress indicator and thumbnail preview." techs={["Dropzone", "File API", "PDF.js preview"]} color={COLORS.accent} />
        <SubComponent name="VoiceInput" description="Speech-to-text for hands-free symptom description. Especially useful in emergency or accessibility scenarios." techs={["Web Speech API", "Whisper fallback"]} color={COLORS.accent} />
      </LayerCard>

      <FlowArrow label="Multipart POST / validated payload" color={COLORS.accent} />

      {/* Layer 2: Medical Data Extraction */}
      <LayerCard
        title="Layer 2 — Medical Data Extraction"
        subtitle="Transform raw inputs into structured medical entities"
        icon="🔬"
        color={COLORS.blue}
        techStack={["GPT-4o Vision", "BiomedCLIP", "PubMedBERT", "spaCy", "LangChain"]}
        expanded={expanded.extraction}
        onToggle={() => toggle("extraction")}
      >
        <SubComponent name="Image Analysis Pipeline" description="Medical vision model extracts: wound type, size estimation, color/texture, infection indicators, tissue condition, anatomical location. Handles skin conditions, burns, rashes, swelling. Reports image quality limitations." techs={["GPT-4o Vision", "BiomedCLIP", "LLaVA-Med"]} color={COLORS.blue} />
        <SubComponent name="Symptom NLP Extraction" description="Extracts: primary complaint, symptom list, duration, onset pattern, associated symptoms, aggravating/relieving factors. Maps to SNOMED CT medical terminology." techs={["PubMedBERT", "scispaCy", "SNOMED CT"]} color={COLORS.blue} />
        <SubComponent name="Report Parser" description="Extracts lab values, vital signs, medication lists from uploaded reports. Flags values outside normal ranges. Handles radiology/pathology text interpretation." techs={["OCR (Tesseract)", "Regex patterns", "NER"]} color={COLORS.blue} />
        <SubComponent name="Entity Consolidator" description="Merges entities from all input modalities into a unified MedicalExtraction object. Deduplicates, resolves conflicts, and builds the patient context object." techs={["Pydantic models", "Entity resolution"]} color={COLORS.blue} />
      </LayerCard>

      <FlowArrow label="Structured MedicalExtraction + Patient Context" color={COLORS.blue} />

      {/* Layer 3: Clinical Reasoning */}
      <LayerCard
        title="Layer 3 — Clinical Reasoning Agent"
        subtitle="Multi-step chain-of-thought analysis with RAG grounding"
        icon="🧬"
        color={COLORS.purple}
        techStack={["LangGraph", "GPT-4o / Claude", "RAG Pipeline", "Chain-of-Thought", "PubMedBERT Embeddings"]}
        expanded={expanded.reasoning}
        onToggle={() => toggle("reasoning")}
      >
        <SubComponent name="Step 1 — Context Enrichment (RAG)" description="Queries the medical vector store with extracted entities. Hybrid retrieval: 70% semantic + 30% BM25. Cross-encoder reranking. Returns top-5 relevant medical guidelines, drug info, and clinical protocols." techs={["Qdrant", "BM25", "Cross-encoder", "768-dim embeddings"]} color={COLORS.purple} />
        <SubComponent name="Step 2 — Differential Analysis" description="Generates ranked possible conditions (NOT diagnoses). Each includes: likelihood (high/medium/low), supporting evidence from input, what additional info would help confirm. Considers patient history, age, existing conditions." techs={["LangGraph state machine", "Multi-step CoT", "Evidence linking"]} color={COLORS.purple} />
        <SubComponent name="Step 3 — Recommendation Generation" description="Produces actionable recommendations by category: first-aid steps, OTC medications, lifestyle changes, monitoring instructions, or seek-professional-care. All grounded in RAG-retrieved guidelines." techs={["Structured output", "Guideline citation", "Pydantic validation"]} color={COLORS.purple} />
        <SubComponent name="Conversation Memory" description="Maintains session context in Redis for follow-up questions. Full conversation history sent to reasoning agent. Severity can only maintain or escalate on follow-ups — never downgrade." techs={["Redis (30m TTL)", "Sliding window", "Context injection"]} color={COLORS.purple} />
      </LayerCard>

      <FlowArrow label="ClinicalAssessment + Recommendations" color={COLORS.purple} />

      {/* Layer 4: Safety & Triage */}
      <LayerCard
        title="Layer 4 — Safety & Triage Engine"
        subtitle="Final safety checkpoint before any result reaches the user"
        icon="🛡️"
        color={COLORS.red}
        techStack={["Hardcoded rules", "LLM validation", "Drug interaction DB", "Confidence scoring", "OR-gate logic"]}
        expanded={expanded.safety}
        onToggle={() => toggle("safety")}
      >
        <SubComponent name="Red Flag Detector" description="Hardcoded emergency symptom list (chest pain, stroke signs, anaphylaxis, uncontrolled bleeding, sepsis, etc.). Dual detection: keyword matching AND LLM semantic check. OR-gate: if EITHER fires, escalation triggered. This is not LLM-dependent." techs={["Keyword matching", "Semantic check", "OR-gate", "17+ red flags"]} color={COLORS.red} />
        <SubComponent name="Contraindication Checker" description="Cross-references suggested medications against: patient allergies, current medications, conditions, age, pregnancy status. Uses FDA drug interaction data from RAG. Removes unsafe medications from output." techs={["Drug interaction DB", "FDA data", "Allergy cross-ref"]} color={COLORS.red} />
        <SubComponent name="Confidence Scorer" description="Scores output confidence 0.0–1.0. Factors: reasoning consistency, RAG grounding ratio, input ambiguity, differential count. If < 0.7 → auto-recommend doctor consultation." techs={["Multi-factor scoring", "Threshold: 0.7"]} color={COLORS.red} />
        <SubComponent name="Hallucination Detector" description="Every factual claim cross-referenced against RAG source documents. Ungrounded claims flagged or removed. Confidence reduced proportionally to unverified claims." techs={["Claim extraction", "Source verification", "Grounding score"]} color={COLORS.red} />
        <SubComponent name="Severity Scorer & Triage Decision" description="Computes severity 1–10 from all safety signals. LOW (1-3): self-care guidance. MODERATE (4-6): guidance + recommend doctor. HIGH (7-10): immediate escalation. Output must include disclaimers — non-negotiable." techs={["Deterministic rules", "Severity matrix", "Mandatory disclaimers"]} color={COLORS.red} />
      </LayerCard>

      <FlowArrow label="SafetyResult → Triage Decision" color={COLORS.red} />

      {/* Layer 5: Human Escalation */}
      <LayerCard
        title="Layer 5 — Human Escalation Layer"
        subtitle="Real-time doctor connection when AI confidence is insufficient"
        icon="👨‍⚕️"
        color={COLORS.pink}
        techStack={["Socket.IO", "Redis Pub/Sub", "WebSocket", "Push Notifications", "Celery"]}
        expanded={expanded.escalation}
        onToggle={() => toggle("escalation")}
      >
        <SubComponent name="Escalation Trigger" description="Fires when: severity ≥ 7, any critical red flag detected, confidence < 0.5, or user manually requests. Creates EscalationSession in PostgreSQL with PENDING status." techs={["Event-driven", "PostgreSQL session", "Status FSM"]} color={COLORS.pink} />
        <SubComponent name="Doctor Queue & Matching" description="Publishes to Redis pub/sub 'escalation:new'. Doctor dashboard subscribes. First available doctor claims session. Priority queue based on severity and wait time. 5-minute timeout → emergency info fallback." techs={["Redis Pub/Sub", "Priority queue", "Doctor dashboard"]} color={COLORS.pink} />
        <SubComponent name="Real-Time Doctor Chat" description="Socket.IO room created for doctor-patient communication. All AI analysis context (images, extraction, reasoning, safety report) automatically shared with doctor. Chat history persisted." techs={["Socket.IO rooms", "Context handoff", "Chat persistence"]} color={COLORS.pink} />
        <SubComponent name="Emergency Fallback" description="If no doctor available in 5 min: push notification with nearest ER/hospital based on geolocation, emergency phone numbers, and the full AI analysis as a PDF the user can bring to the hospital." techs={["Geolocation API", "Push notifications", "PDF generation"]} color={COLORS.pink} />
      </LayerCard>
    </div>
  );
};

export default function MedAssistArchitecture() {
  const [view, setView] = useState("highlevel");

  return (
    <div
      style={{
        background: COLORS.bg,
        minHeight: "100vh",
        color: COLORS.text,
        fontFamily: "'Inter', -apple-system, sans-serif",
      }}
    >
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet" />

      {/* Header */}
      <div
        style={{
          padding: "24px 20px 16px",
          borderBottom: `1px solid ${COLORS.border}`,
          background: `linear-gradient(180deg, ${COLORS.surfaceLight}, ${COLORS.bg})`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "4px" }}>
          <div
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "10px",
              background: `linear-gradient(135deg, ${COLORS.accent}, ${COLORS.purple})`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "18px",
            }}
          >
            🏥
          </div>
          <div>
            <div style={{ fontSize: "20px", fontWeight: 800, letterSpacing: "-0.5px" }}>
              MedAssist AI
            </div>
            <div style={{ fontSize: "11px", color: COLORS.textDim }}>
              System Architecture — All Components & Technologies
            </div>
          </div>
        </div>

        {/* Tab Switcher */}
        <div
          style={{
            display: "flex",
            gap: "4px",
            marginTop: "16px",
            background: COLORS.surface,
            borderRadius: "10px",
            padding: "4px",
            border: `1px solid ${COLORS.border}`,
          }}
        >
          {[
            { key: "highlevel", label: "System Overview" },
            { key: "detailed", label: "Layer-by-Layer" },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setView(tab.key)}
              style={{
                flex: 1,
                padding: "10px",
                borderRadius: "8px",
                border: "none",
                cursor: "pointer",
                fontSize: "12px",
                fontWeight: 700,
                letterSpacing: "0.3px",
                background: view === tab.key ? `${COLORS.accent}20` : "transparent",
                color: view === tab.key ? COLORS.accent : COLORS.textMuted,
                transition: "all 0.2s ease",
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: "800px", margin: "0 auto" }}>
        {view === "highlevel" ? <HighLevelDiagram /> : <DetailedLayerDiagram />}
      </div>

      {/* Footer Legend */}
      <div
        style={{
          padding: "16px 20px",
          borderTop: `1px solid ${COLORS.border}`,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "16px",
        }}
      >
        {[
          { color: COLORS.accent, label: "Frontend" },
          { color: COLORS.green, label: "Backend API" },
          { color: COLORS.blue, label: "Extraction" },
          { color: COLORS.purple, label: "Reasoning" },
          { color: COLORS.red, label: "Safety" },
          { color: COLORS.pink, label: "Escalation" },
          { color: COLORS.amber, label: "Data Layer" },
        ].map((l, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <div style={{ width: "10px", height: "10px", borderRadius: "3px", background: l.color }} />
            <span style={{ fontSize: "10px", color: COLORS.textMuted }}>{l.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
