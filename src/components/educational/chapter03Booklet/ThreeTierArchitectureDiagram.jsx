import React from 'react';

/**
 * ThreeTierArchitectureDiagram
 * Compact & Crisp Page 1 Architectural Overview SVG Diagram
 */
export default function ThreeTierArchitectureDiagram() {
  return (
    <div className="three-tier-diagram-container" role="img" aria-label="Three-Tier Web Application Architecture Diagram" dir="ltr">
      <svg
        viewBox="0 0 760 120"
        className="three-tier-svg"
        xmlns="http://www.w3.org/2000/svg"
        dir="ltr"
        style={{ direction: 'ltr', display: 'block' }}
      >
        <defs>
          <filter id="diagram-shadow" x="-3%" y="-3%" width="106%" height="110%" filterUnits="userSpaceOnUse">
            <feDropShadow dx="0" dy="1.5" stdDeviation="1.5" floodOpacity="0.08" />
          </filter>

          <marker id="arrow-blue" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#1e40af" />
          </marker>
          <marker id="arrow-green" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#059669" />
          </marker>
          <marker id="arrow-amber" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#b45309" />
          </marker>
          <marker id="arrow-slate" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#475569" />
          </marker>

          <linearGradient id="grad-user" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f8fafc" />
            <stop offset="100%" stopColor="#f1f5f9" />
          </linearGradient>
          <linearGradient id="grad-fe" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ecfdf5" />
            <stop offset="100%" stopColor="#d1fae5" />
          </linearGradient>
          <linearGradient id="grad-be" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#eff6ff" />
            <stop offset="100%" stopColor="#dbeafe" />
          </linearGradient>
          <linearGradient id="grad-db" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fffbeb" />
            <stop offset="100%" stopColor="#fef3c7" />
          </linearGradient>
        </defs>

        <rect x="2" y="2" width="756" height="116" rx="6" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1" />

        {/* 1. User & Client Browser */}
        <g transform="translate(12, 10)">
          <rect width="134" height="74" rx="5" fill="url(#grad-user)" stroke="#94a3b8" strokeWidth="1" filter="url(#diagram-shadow)" />
          <rect width="134" height="18" rx="5" fill="#334155" />
          <text x="67" y="13" fill="#ffffff" fontSize="9.5" fontWeight="700" textAnchor="middle" fontFamily="Cairo, Outfit, sans-serif">
            Client / User (المستخدم)
          </text>
          <text x="67" y="36" fill="#0f172a" fontSize="10" fontWeight="700" textAnchor="middle" fontFamily="Outfit, sans-serif">
            Web Browser
          </text>
          <text x="67" y="51" fill="#475569" fontSize="8.5" textAnchor="middle" fontFamily="Cairo, sans-serif">
            متصفح الإنترنت
          </text>
          <text x="67" y="65" fill="#64748b" fontSize="7.8" textAnchor="middle" fontFamily="Outfit, sans-serif">
            (Chrome, Safari, Edge)
          </text>
        </g>

        {/* Arrow 1: User ⇄ Frontend */}
        <g>
          <line x1="148" y1="36" x2="198" y2="36" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow-slate)" />
          <text x="173" y="31" fill="#1e293b" fontSize="7.5" fontWeight="600" textAnchor="middle" fontFamily="Outfit, sans-serif">Clicks</text>
          <line x1="198" y1="56" x2="148" y2="56" stroke="#059669" strokeWidth="1.5" markerEnd="url(#arrow-green)" />
          <text x="173" y="67" fill="#059669" fontSize="7.5" fontWeight="600" textAnchor="middle" fontFamily="Outfit, sans-serif">Display</text>
        </g>

        {/* 2. Tier 1: Frontend */}
        <g transform="translate(202, 10)">
          <rect width="164" height="74" rx="5" fill="url(#grad-fe)" stroke="#059669" strokeWidth="1.2" filter="url(#diagram-shadow)" />
          <rect width="164" height="18" rx="5" fill="#059669" />
          <text x="82" y="13" fill="#ffffff" fontSize="9.5" fontWeight="700" textAnchor="middle" fontFamily="Cairo, Outfit, sans-serif">
            Tier 1: Frontend (Client-Side)
          </text>
          <text x="82" y="35" fill="#065f46" fontSize="9.5" fontWeight="700" textAnchor="middle" fontFamily="Cairo, sans-serif">
            الواجهة الأمامية
          </text>
          <text x="82" y="49" fill="#047857" fontSize="8.2" textAnchor="middle" fontFamily="Outfit, sans-serif">
            • Display UI & Layouts
          </text>
          <text x="82" y="62" fill="#047857" fontSize="8.2" textAnchor="middle" fontFamily="Outfit, sans-serif">
            • Capture User Inputs & Operations
          </text>
        </g>

        {/* Arrow 2: Frontend ⇄ Backend */}
        <g>
          <line x1="368" y1="36" x2="416" y2="36" stroke="#1e40af" strokeWidth="1.5" markerEnd="url(#arrow-blue)" />
          <text x="392" y="31" fill="#1e40af" fontSize="7.5" fontWeight="600" textAnchor="middle" fontFamily="Outfit, sans-serif">HTTP Req</text>
          <line x1="416" y1="56" x2="368" y2="56" stroke="#059669" strokeWidth="1.5" markerEnd="url(#arrow-green)" />
          <text x="392" y="67" fill="#059669" fontSize="7.5" fontWeight="600" textAnchor="middle" fontFamily="Outfit, sans-serif">JSON Resp</text>
        </g>

        {/* 3. Tier 2: Backend */}
        <g transform="translate(420, 10)">
          <rect width="164" height="74" rx="5" fill="url(#grad-be)" stroke="#1d4ed8" strokeWidth="1.2" filter="url(#diagram-shadow)" />
          <rect width="164" height="18" rx="5" fill="#1d4ed8" />
          <text x="82" y="13" fill="#ffffff" fontSize="9.5" fontWeight="700" textAnchor="middle" fontFamily="Cairo, Outfit, sans-serif">
            Tier 2: Backend (Server-Side)
          </text>
          <text x="82" y="35" fill="#1e40af" fontSize="9.5" fontWeight="700" textAnchor="middle" fontFamily="Cairo, sans-serif">
            خادم التطبيق والمعالجة
          </text>
          <text x="82" y="49" fill="#1d4ed8" fontSize="8.2" textAnchor="middle" fontFamily="Outfit, sans-serif">
            • Business Logic & Algorithms
          </text>
          <text x="82" y="62" fill="#1d4ed8" fontSize="8.2" textAnchor="middle" fontFamily="Outfit, sans-serif">
            • Decisions & Authentication
          </text>
        </g>

        {/* Arrow 3: Backend ⇄ Database */}
        <g>
          <line x1="586" y1="36" x2="628" y2="36" stroke="#b45309" strokeWidth="1.5" markerEnd="url(#arrow-amber)" />
          <text x="607" y="31" fill="#b45309" fontSize="7.5" fontWeight="600" textAnchor="middle" fontFamily="Outfit, sans-serif">Query</text>
          <line x1="628" y1="56" x2="586" y2="56" stroke="#059669" strokeWidth="1.5" markerEnd="url(#arrow-green)" />
          <text x="607" y="67" fill="#059669" fontSize="7.5" fontWeight="600" textAnchor="middle" fontFamily="Outfit, sans-serif">Records</text>
        </g>

        {/* 4. Tier 3: Database */}
        <g transform="translate(632, 10)">
          <rect width="116" height="74" rx="5" fill="url(#grad-db)" stroke="#b45309" strokeWidth="1.2" filter="url(#diagram-shadow)" />
          <rect width="116" height="18" rx="5" fill="#b45309" />
          <text x="58" y="13" fill="#ffffff" fontSize="9.5" fontWeight="700" textAnchor="middle" fontFamily="Cairo, Outfit, sans-serif">
            Tier 3: Database
          </text>
          <text x="58" y="35" fill="#92400e" fontSize="9.5" fontWeight="700" textAnchor="middle" fontFamily="Cairo, sans-serif">
            قاعدة البيانات
          </text>
          <text x="58" y="49" fill="#78350f" fontSize="8.2" textAnchor="middle" fontFamily="Outfit, sans-serif">
            • Persistent Storage
          </text>
          <text x="58" y="62" fill="#78350f" fontSize="8.2" textAnchor="middle" fontFamily="Outfit, sans-serif">
            • Structured Tables
          </text>
        </g>

        {/* Bottom Callout: Security Policy */}
        <g transform="translate(12, 92)">
          <rect width="736" height="18" rx="3" fill="#fef2f2" stroke="#fecaca" strokeWidth="0.8" />
          <circle cx="12" cy="9" r="5" fill="#dc2626" />
          <text x="12" y="12" fill="#ffffff" fontSize="7.5" fontWeight="800" textAnchor="middle">!</text>
          <text x="24" y="12.5" fill="#991b1b" fontSize="7.8" fontWeight="700" fontFamily="Outfit, sans-serif">
            Security Rule:
          </text>
          <text x="88" y="12.5" fill="#b91c1c" fontSize="7.5" fontFamily="Outfit, sans-serif">
            Users NEVER communicate directly with the Database. All queries must be brokered through the Backend server.
          </text>
          <text x="724" y="12.5" fill="#991b1b" fontSize="7.5" fontWeight="700" textAnchor="end" fontFamily="Cairo, sans-serif">
            حظر أمني: المتصفح لا يتصل بقاعدة البيانات مباشرة إطلاقًا في هذا النموذج
          </text>
        </g>
      </svg>
    </div>
  );
}
