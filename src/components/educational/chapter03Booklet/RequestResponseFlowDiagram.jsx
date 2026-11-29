import React from 'react';

/**
 * RequestResponseFlowDiagram
 * Robust, collision-free Page 2 Master Cooperation Lifecycle Diagram
 * Features a dedicated HTML/CSS Flexbox legend and a clean, perfectly aligned SVG pipeline.
 */
export default function RequestResponseFlowDiagram() {
  return (
    <div className="flow-diagram-container" role="img" aria-label="8-Step Product Search Request-Response Flow Diagram" dir="ltr">
      {/* 1. Responsive HTML/CSS Legend Header (Immune to SVG coordinate collisions) */}
      <div className="flow-legend-bar" dir="ltr">
        <div className="flow-legend-title">
          <span className="fl-badge">Round-Trip Lifecycle</span>
          <span className="fl-title-ar text-ar text-muted" dir="rtl">رحلة البحث عن «Laptop» خطوة بخطوة</span>
        </div>
        <div className="flow-legend-items">
          <div className="legend-badge req-badge">
            <span className="legend-dot dot-req"></span>
            <span className="legend-txt"><strong>Request Path (1–5):</strong> User ➔ FE ➔ BE ➔ DB</span>
          </div>
          <div className="legend-badge res-badge">
            <span className="legend-dot dot-res"></span>
            <span className="legend-txt"><strong>Response Path (6–8):</strong> DB ➔ BE ➔ FE ➔ Screen</span>
          </div>
        </div>
      </div>

      {/* 2. Clean Vector Pipeline SVG */}
      <svg
        viewBox="0 0 760 114"
        className="flow-svg"
        xmlns="http://www.w3.org/2000/svg"
        dir="ltr"
        style={{ direction: 'ltr', display: 'block' }}
      >
        <defs>
          <filter id="flow-shadow" x="-3%" y="-3%" width="106%" height="110%" filterUnits="userSpaceOnUse">
            <feDropShadow dx="0" dy="1.2" stdDeviation="1.2" floodOpacity="0.08" />
          </filter>

          <marker id="f-arrow-blue" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto-start-reverse">
            <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#1e40af" />
          </marker>
          <marker id="f-arrow-green" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto-start-reverse">
            <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#059669" />
          </marker>
        </defs>

        <rect x="2" y="2" width="756" height="110" rx="5" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1" />

        {/* 4 Architectural Stations */}
        {/* Station 1: User (Shopper) */}
        <g transform="translate(18, 12)">
          <rect width="134" height="27" rx="4" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="1" filter="url(#flow-shadow)" />
          <text x="67" y="12.5" fill="#0f172a" fontSize="8.5" fontWeight="700" textAnchor="middle" fontFamily="Outfit, sans-serif">User (Shopper)</text>
          <text x="67" y="22" fill="#475569" fontSize="7.5" textAnchor="middle" fontFamily="Cairo, sans-serif">المستخدم (المتسوق)</text>
        </g>

        {/* Station 2: Frontend (Browser) */}
        <g transform="translate(202, 12)">
          <rect width="154" height="27" rx="4" fill="#ecfdf5" stroke="#059669" strokeWidth="1.2" filter="url(#flow-shadow)" />
          <text x="77" y="12.5" fill="#065f46" fontSize="8.5" fontWeight="700" textAnchor="middle" fontFamily="Outfit, sans-serif">Frontend (Browser)</text>
          <text x="77" y="22" fill="#047857" fontSize="7.5" textAnchor="middle" fontFamily="Cairo, sans-serif">الواجهة الأمامية (المتصفح)</text>
        </g>

        {/* Station 3: Backend (Server) */}
        <g transform="translate(406, 12)">
          <rect width="154" height="27" rx="4" fill="#eff6ff" stroke="#1d4ed8" strokeWidth="1.2" filter="url(#flow-shadow)" />
          <text x="77" y="12.5" fill="#1e40af" fontSize="8.5" fontWeight="700" textAnchor="middle" fontFamily="Outfit, sans-serif">Backend (Server)</text>
          <text x="77" y="22" fill="#1d4ed8" fontSize="7.5" textAnchor="middle" fontFamily="Cairo, sans-serif">خادم التطبيق (المنطق)</text>
        </g>

        {/* Station 4: Database (Storage) */}
        <g transform="translate(610, 12)">
          <rect width="134" height="27" rx="4" fill="#fffbeb" stroke="#b45309" strokeWidth="1.2" filter="url(#flow-shadow)" />
          <text x="67" y="12.5" fill="#92400e" fontSize="8.5" fontWeight="700" textAnchor="middle" fontFamily="Outfit, sans-serif">Database (Storage)</text>
          <text x="67" y="22" fill="#78350f" fontSize="7.5" textAnchor="middle" fontFamily="Cairo, sans-serif">قاعدة البيانات (التخزين)</text>
        </g>

        {/* ==========================================================================
           REQUEST PATH (Top track: Blue, Steps 1 to 5)
           ========================================================================== */}
        {/* Step 1: User ➔ FE */}
        <g>
          <path d="M 85 39 L 85 58 L 240 58" fill="none" stroke="#1e40af" strokeWidth="1.4" markerEnd="url(#f-arrow-blue)" />
          <circle cx="150" cy="58" r="7.5" fill="#1e40af" />
          <text x="150" y="60.5" fill="#ffffff" fontSize="7.5" fontWeight="800" textAnchor="middle">1</text>
          <text x="150" y="50" fill="#1e40af" fontSize="7.2" fontWeight="700" textAnchor="middle" fontFamily="Outfit, sans-serif">Types "Laptop"</text>
        </g>

        {/* Step 2: FE Capture internal badge */}
        <g transform="translate(252, 51)">
          <rect width="52" height="14" rx="2.5" fill="#d1fae5" stroke="#059669" strokeWidth="0.8" />
          <circle cx="7" cy="7" r="4.8" fill="#1e40af" />
          <text x="7" y="9.2" fill="#ffffff" fontSize="6.2" fontWeight="800" textAnchor="middle">2</text>
          <text x="29" y="9.5" fill="#065f46" fontSize="6.8" fontWeight="700" textAnchor="middle" fontFamily="Outfit, sans-serif">Captures</text>
        </g>

        {/* Step 3: FE ➔ BE */}
        <g>
          <path d="M 356 58 L 436 58" fill="none" stroke="#1e40af" strokeWidth="1.4" markerEnd="url(#f-arrow-blue)" />
          <circle cx="396" cy="58" r="7.5" fill="#1e40af" />
          <text x="396" y="60.5" fill="#ffffff" fontSize="7.5" fontWeight="800" textAnchor="middle">3</text>
          <text x="396" y="50" fill="#1e40af" fontSize="7.2" fontWeight="700" textAnchor="middle" fontFamily="Outfit, sans-serif">HTTP Request</text>
        </g>

        {/* Step 4: BE Parse internal badge */}
        <g transform="translate(444, 51)">
          <rect width="64" height="14" rx="2.5" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="0.8" />
          <circle cx="7" cy="7" r="4.8" fill="#1e40af" />
          <text x="7" y="9.2" fill="#ffffff" fontSize="6.2" fontWeight="800" textAnchor="middle">4</text>
          <text x="35" y="9.5" fill="#1e40af" fontSize="6.8" fontWeight="700" textAnchor="middle" fontFamily="Outfit, sans-serif">Makes Query</text>
        </g>

        {/* Step 5: BE ➔ DB */}
        <g>
          <path d="M 560 58 L 640 58 L 640 42" fill="none" stroke="#1e40af" strokeWidth="1.4" markerEnd="url(#f-arrow-blue)" />
          <circle cx="600" cy="58" r="7.5" fill="#1e40af" />
          <text x="600" y="60.5" fill="#ffffff" fontSize="7.5" fontWeight="800" textAnchor="middle">5</text>
          <text x="600" y="50" fill="#1e40af" fontSize="7.2" fontWeight="700" textAnchor="middle" fontFamily="Outfit, sans-serif">Sends Query</text>
        </g>

        {/* ==========================================================================
           RESPONSE PATH (Bottom track: Green, Steps 6 to 8)
           ========================================================================== */}
        {/* Step 6: DB ➔ BE */}
        <g>
          <path d="M 670 41 L 670 91 L 530 91" fill="none" stroke="#059669" strokeWidth="1.4" markerEnd="url(#f-arrow-green)" />
          <circle cx="605" cy="91" r="7.5" fill="#059669" />
          <text x="605" y="93.5" fill="#ffffff" fontSize="7.5" fontWeight="800" textAnchor="middle">6</text>
          <text x="605" y="103" fill="#059669" fontSize="7.2" fontWeight="700" textAnchor="middle" fontFamily="Outfit, sans-serif">Returns Records</text>
        </g>

        {/* Step 7: BE ➔ FE */}
        <g>
          <path d="M 436 91 L 330 91" fill="none" stroke="#059669" strokeWidth="1.4" markerEnd="url(#f-arrow-green)" />
          <circle cx="380" cy="91" r="7.5" fill="#059669" />
          <text x="380" y="93.5" fill="#ffffff" fontSize="7.5" fontWeight="800" textAnchor="middle">7</text>
          <text x="380" y="103" fill="#059669" fontSize="7.2" fontWeight="700" textAnchor="middle" fontFamily="Outfit, sans-serif">Formats JSON</text>
        </g>

        {/* Step 8: FE ➔ Screen / User */}
        <g>
          <path d="M 230 91 L 85 91 L 85 43" fill="none" stroke="#059669" strokeWidth="1.4" markerEnd="url(#f-arrow-green)" />
          <circle cx="150" cy="91" r="7.5" fill="#059669" />
          <text x="150" y="93.5" fill="#ffffff" fontSize="7.5" fontWeight="800" textAnchor="middle">8</text>
          <text x="150" y="103" fill="#059669" fontSize="7.2" fontWeight="700" textAnchor="middle" fontFamily="Outfit, sans-serif">Renders Results</text>
        </g>
      </svg>
    </div>
  );
}
