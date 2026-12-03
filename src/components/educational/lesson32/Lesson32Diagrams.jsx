import React from 'react';

/**
 * 1. HTTP vs HTTPS + TLS Encryption Comparison Diagram
 */
export function HttpVsHttpsDiagram() {
  return (
    <div className="l32-svg-card" role="img" aria-label="Comparison diagram of plain HTTP vs encrypted HTTPS with TLS">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', flexWrap: 'wrap', gap: '8px' }}>
        <strong style={{ fontSize: '0.92rem', color: '#0f172a' }}>
          Protocol Security Diagram: Plain HTTP vs. HTTPS (with TLS Encryption)
        </strong>
        <span style={{ fontSize: '0.76rem', color: '#475569', fontWeight: 600 }}>
          Why login pages require HTTPS
        </span>
      </div>

      <svg viewBox="0 0 780 175" xmlns="http://www.w3.org/2000/svg">
        {/* Background */}
        <rect x="1" y="1" width="778" height="173" rx="8" fill="#f8fafc" stroke="#e2e8f0" />

        {/* TOP LANE: HTTP (Unencrypted) */}
        <g transform="translate(16, 14)">
          <rect width="748" height="68" rx="6" fill="#fef2f2" stroke="#fecaca" />
          <text x="14" y="20" fill="#991b1b" fontSize="12" fontWeight="800">
            http://  — Plain HTTP (Unencrypted)
          </text>

          {/* Client */}
          <rect x="14" y="28" width="135" height="30" rx="5" fill="#ffffff" stroke="#94a3b8" />
          <text x="81" y="47" fill="#0f172a" fontSize="11" fontWeight="700" textAnchor="middle">
            Browser (Client)
          </text>

          {/* Arrow + Plain Text Warning */}
          <line x1="154" y1="43" x2="585" y2="43" stroke="#dc2626" strokeWidth="2" strokeDasharray="5,4" />
          <polygon points="585,38 596,43 585,48" fill="#dc2626" />
          <rect x="235" y="26" width="275" height="32" rx="5" fill="#fee2e2" stroke="#f87171" />
          <text x="372" y="40" fill="#991b1b" fontSize="10.5" fontWeight="700" textAnchor="middle">
            password = &quot;Student@2026&quot; (Readable Text!)
          </text>
          <text x="372" y="53" fill="#b91c1c" fontSize="9.5" textAnchor="middle">
            Risk: Third parties can intercept and read data
          </text>

          {/* Server */}
          <rect x="600" y="28" width="134" height="30" rx="5" fill="#ffffff" stroke="#94a3b8" />
          <text x="667" y="47" fill="#0f172a" fontSize="11" fontWeight="700" textAnchor="middle">
            Web Server
          </text>
        </g>

        {/* BOTTOM LANE: HTTPS (TLS Encrypted) */}
        <g transform="translate(16, 92)">
          <rect width="748" height="68" rx="6" fill="#ecfdf5" stroke="#a7f3d0" />
          <text x="14" y="20" fill="#065f46" fontSize="12" fontWeight="800">
            https://  — HTTPS = HTTP + TLS Encryption (Secure)
          </text>

          {/* Client */}
          <rect x="14" y="28" width="135" height="30" rx="5" fill="#ffffff" stroke="#059669" strokeWidth="1.5" />
          <text x="81" y="47" fill="#065f46" fontSize="11" fontWeight="700" textAnchor="middle">
            Browser (Client)
          </text>

          {/* Encrypted TLS Tunnel */}
          <line x1="154" y1="43" x2="585" y2="43" stroke="#059669" strokeWidth="3" />
          <polygon points="585,37 596,43 585,49" fill="#059669" />
          <rect x="220" y="26" width="305" height="32" rx="6" fill="#d1fae5" stroke="#059669" strokeWidth="1.4" />
          <text x="372" y="40" fill="#065f46" fontSize="10.5" fontWeight="800" textAnchor="middle">
            🔒 TLS Encrypted: #9fA2$x!7Q...
          </text>
          <text x="372" y="53" fill="#047857" fontSize="9.5" textAnchor="middle">
            Content is encrypted — risk of third-party reading reduced
          </text>

          {/* Server */}
          <rect x="600" y="28" width="134" height="30" rx="5" fill="#ffffff" stroke="#059669" strokeWidth="1.5" />
          <text x="667" y="47" fill="#065f46" fontSize="11" fontWeight="700" textAnchor="middle">
            Web Server
          </text>
        </g>
      </svg>
    </div>
  );
}

/**
 * 2. API & JSON Communication Diagram (Section 5)
 * Matches required flow:
 * Client / Frontend -> API Request -> Backend / Server -> JSON Response -> Client / Frontend
 */
export function ApiJsonFlowDiagram() {
  return (
    <div className="l32-svg-card" role="img" aria-label="API Request and JSON Response communication flow between Client/Frontend and Backend/Server">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', flexWrap: 'wrap', gap: '8px' }}>
        <strong style={{ fontSize: '0.92rem', color: '#0f172a' }}>
          API &amp; JSON Communication Flow
        </strong>
        <span style={{ fontSize: '0.76rem', color: '#3730a3', fontWeight: 700, background: '#eef2ff', padding: '2px 8px', borderRadius: '999px' }}>
          Fixed Data Exchange Contract
        </span>
      </div>

      <svg viewBox="0 0 780 150" xmlns="http://www.w3.org/2000/svg">
        <rect x="1" y="1" width="778" height="148" rx="8" fill="#f8fafc" stroke="#e2e8f0" />

        {/* Box 1: Client / Frontend */}
        <g transform="translate(22, 32)">
          <rect width="175" height="84" rx="8" fill="#ecfdf5" stroke="#059669" strokeWidth="1.8" />
          <rect width="175" height="24" rx="8" fill="#059669" />
          <text x="87.5" y="16" fill="#ffffff" fontSize="11.5" fontWeight="800" textAnchor="middle">
            Client / Frontend
          </text>
          <text x="87.5" y="46" fill="#065f46" fontSize="11" fontWeight="700" textAnchor="middle">
            Browser or Mobile App
          </text>
          <text x="87.5" y="64" fill="#047857" fontSize="9.5" textAnchor="middle">
            Sends API Request &amp;
          </text>
          <text x="87.5" y="76" fill="#047857" fontSize="9.5" textAnchor="middle">
            reads JSON Response
          </text>
        </g>

        {/* Arrow Top: API Request */}
        <g>
          <line x1="204" y1="54" x2="314" y2="54" stroke="#1d4ed8" strokeWidth="2.4" />
          <polygon points="312,48 324,54 312,60" fill="#1d4ed8" />
          <rect x="218" y="25" width="94" height="22" rx="4" fill="#eff6ff" stroke="#93c5fd" />
          <text x="265" y="40" fill="#1e40af" fontSize="10.5" fontWeight="800" textAnchor="middle">
            API Request ➔
          </text>
        </g>

        {/* Box 2: API Contract Gate */}
        <g transform="translate(328, 32)">
          <rect width="124" height="84" rx="8" fill="#eef2ff" stroke="#4f46e5" strokeWidth="1.8" />
          <rect width="124" height="24" rx="8" fill="#4f46e5" />
          <text x="62" y="16" fill="#ffffff" fontSize="11.5" fontWeight="800" textAnchor="middle">
            API
          </text>
          <text x="62" y="45" fill="#3730a3" fontSize="10.5" fontWeight="700" textAnchor="middle">
            Fixed Contract
          </text>
          <text x="62" y="61" fill="#4338ca" fontSize="9.5" textAnchor="middle">
            Rules for software
          </text>
          <text x="62" y="74" fill="#4338ca" fontSize="9.5" textAnchor="middle">
            to exchange data
          </text>
        </g>

        {/* Arrow Top Right to Backend */}
        <g>
          <line x1="456" y1="54" x2="572" y2="54" stroke="#1d4ed8" strokeWidth="2.4" />
          <polygon points="570,48 582,54 570,60" fill="#1d4ed8" />
          <text x="518" y="44" fill="#1e40af" fontSize="10" fontWeight="700" textAnchor="middle">
            Forwards Request
          </text>
        </g>

        {/* Box 3: Backend / Server */}
        <g transform="translate(585, 32)">
          <rect width="175" height="84" rx="8" fill="#eff6ff" stroke="#1d4ed8" strokeWidth="1.8" />
          <rect width="175" height="24" rx="8" fill="#1d4ed8" />
          <text x="87.5" y="16" fill="#ffffff" fontSize="11.5" fontWeight="800" textAnchor="middle">
            Backend / Server
          </text>
          <text x="87.5" y="46" fill="#1e3a8a" fontSize="11" fontWeight="700" textAnchor="middle">
            Processes Logic &amp; Data
          </text>
          <text x="87.5" y="64" fill="#1d4ed8" fontSize="9.5" textAnchor="middle">
            Prepares structured data
          </text>
          <text x="87.5" y="76" fill="#1d4ed8" fontSize="9.5" textAnchor="middle">
            in JSON format
          </text>
        </g>

        {/* Arrow Bottom: JSON Response Back to Client */}
        <g>
          <line x1="582" y1="96" x2="466" y2="96" stroke="#059669" strokeWidth="2.4" />
          <polygon points="468,90 456,96 468,102" fill="#059669" />
          <text x="518" y="114" fill="#065f46" fontSize="10" fontWeight="700" textAnchor="middle">
            JSON Payload
          </text>

          <line x1="324" y1="96" x2="210" y2="96" stroke="#059669" strokeWidth="2.4" />
          <polygon points="212,90 200,96 212,102" fill="#059669" />
          <rect x="215" y="102" width="98" height="22" rx="4" fill="#ecfdf5" stroke="#6ee7b7" />
          <text x="264" y="117" fill="#065f46" fontSize="10" fontWeight="800" textAnchor="middle">
            ⬅ JSON Response
          </text>
        </g>
      </svg>
    </div>
  );
}

/**
 * 3. Master End-to-End Web Communication Flow Diagram (Summary)
 */
export function MasterCommunicationSummaryDiagram() {
  return (
    <div className="l32-svg-card" role="img" aria-label="End-to-end communication summary connecting Client, HTTP/HTTPS, Methods, API, Server, Status Codes, and JSON">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', flexWrap: 'wrap', gap: '8px' }}>
        <strong style={{ fontSize: '0.95rem', color: '#0f172a' }}>
          Complete Web Communication Architecture (All Lesson Concepts Connected)
        </strong>
        <span style={{ fontSize: '0.76rem', color: '#0f172a', fontWeight: 700, background: '#fef3c7', padding: '2px 10px', borderRadius: '999px', border: '1px solid #fde68a' }}>
          Client ➔ Protocol + Method + API ➔ Server ➔ Status Code + JSON ➔ Client
        </span>
      </div>

      <svg viewBox="0 0 820 190" xmlns="http://www.w3.org/2000/svg">
        <rect x="1" y="1" width="818" height="188" rx="8" fill="#fcfbf7" stroke="#e2ddd0" />

        {/* Node 1: Client */}
        <g transform="translate(18, 22)">
          <rect width="145" height="145" rx="8" fill="#ecfdf5" stroke="#059669" strokeWidth="1.6" />
          <rect width="145" height="26" rx="8" fill="#059669" />
          <text x="72.5" y="17" fill="#ffffff" fontSize="11.5" fontWeight="800" textAnchor="middle">1. CLIENT</text>
          <text x="72.5" y="48" fill="#065f46" fontSize="10.5" fontWeight="700" textAnchor="middle">Browser / App</text>
          <text x="72.5" y="68" fill="#047857" fontSize="9.5" textAnchor="middle">User clicks link,</text>
          <text x="72.5" y="82" fill="#047857" fontSize="9.5" textAnchor="middle">searches, or</text>
          <text x="72.5" y="96" fill="#047857" fontSize="9.5" textAnchor="middle">submits login</text>
          <rect x="14" y="110" width="117" height="24" rx="4" fill="#ffffff" stroke="#a7f3d0" />
          <text x="72.5" y="126" fill="#065f46" fontSize="9.5" fontWeight="700" textAnchor="middle">Sends Request</text>
        </g>

        {/* Top Track: Request (Protocol + Method + API) */}
        <g>
          <line x1="168" y1="54" x2="642" y2="54" stroke="#1d4ed8" strokeWidth="2.5" />
          <polygon points="640,48 652,54 640,60" fill="#1d4ed8" />

          {/* Protocol */}
          <rect x="184" y="24" width="136" height="44" rx="6" fill="#eff6ff" stroke="#93c5fd" />
          <text x="252" y="40" fill="#1e40af" fontSize="10" fontWeight="800" textAnchor="middle">2. PROTOCOL</text>
          <text x="252" y="53" fill="#1d4ed8" fontSize="9" fontWeight="700" textAnchor="middle">HTTP / HTTPS (TLS 🔒)</text>
          <text x="252" y="64" fill="#475569" fontSize="8" textAnchor="middle">Rules + Encryption</text>

          {/* Method */}
          <rect x="336" y="24" width="144" height="44" rx="6" fill="#eef2ff" stroke="#a5b4fc" />
          <text x="408" y="40" fill="#3730a3" fontSize="10" fontWeight="800" textAnchor="middle">3. HTTP METHOD</text>
          <text x="408" y="53" fill="#4338ca" fontSize="9" fontWeight="700" textAnchor="middle">GET (Read) / POST (Send)</text>
          <text x="408" y="64" fill="#475569" fontSize="8" textAnchor="middle">Desired operation</text>

          {/* API */}
          <rect x="496" y="24" width="138" height="44" rx="6" fill="#fef3c7" stroke="#fcd34d" />
          <text x="565" y="40" fill="#92400e" fontSize="10" fontWeight="800" textAnchor="middle">4. API INTERFACE</text>
          <text x="565" y="53" fill="#b45309" fontSize="9" fontWeight="700" textAnchor="middle">Fixed Software Contract</text>
          <text x="565" y="64" fill="#475569" fontSize="8" textAnchor="middle">Frontend ⇄ Backend</text>
        </g>

        {/* Node 2: Server */}
        <g transform="translate(656, 22)">
          <rect width="145" height="145" rx="8" fill="#eff6ff" stroke="#1d4ed8" strokeWidth="1.6" />
          <rect width="145" height="26" rx="8" fill="#1d4ed8" />
          <text x="72.5" y="17" fill="#ffffff" fontSize="11.5" fontWeight="800" textAnchor="middle">5. SERVER</text>
          <text x="72.5" y="48" fill="#1e3a8a" fontSize="10.5" fontWeight="700" textAnchor="middle">Web / App Server</text>
          <text x="72.5" y="68" fill="#1d4ed8" fontSize="9.5" textAnchor="middle">Receives request,</text>
          <text x="72.5" y="82" fill="#1d4ed8" fontSize="9.5" textAnchor="middle">executes logic,</text>
          <text x="72.5" y="96" fill="#1d4ed8" fontSize="9.5" textAnchor="middle">&amp; builds reply</text>
          <rect x="14" y="110" width="117" height="24" rx="4" fill="#ffffff" stroke="#bfdbfe" />
          <text x="72.5" y="126" fill="#1e40af" fontSize="9.5" fontWeight="700" textAnchor="middle">Returns Response</text>
        </g>

        {/* Bottom Track: Response (Status Code + JSON Payload) */}
        <g>
          <line x1="652" y1="132" x2="178" y2="132" stroke="#059669" strokeWidth="2.5" />
          <polygon points="180,126 168,132 180,138" fill="#059669" />

          {/* Status Code */}
          <rect x="415" y="106" width="218" height="52" rx="6" fill="#ffffff" stroke="#059669" />
          <text x="524" y="122" fill="#065f46" fontSize="10" fontWeight="800" textAnchor="middle">6. HTTP STATUS CODE</text>
          <text x="524" y="136" fill="#0f172a" fontSize="9" fontWeight="700" textAnchor="middle">200 Success • 404 Not Found • 500 Error</text>
          <text x="524" y="149" fill="#475569" fontSize="8" textAnchor="middle">Reports processing result</text>

          {/* JSON Payload */}
          <rect x="190" y="106" width="208" height="52" rx="6" fill="#ecfdf5" stroke="#6ee7b7" />
          <text x="294" y="122" fill="#065f46" fontSize="10" fontWeight="800" textAnchor="middle">7. JSON DATA FORMAT</text>
          <text x="294" y="136" fill="#047857" fontSize="9" fontWeight="700" textAnchor="middle">{'{"status": 200, "data": [...]}'}</text>
          <text x="294" y="149" fill="#475569" fontSize="8" textAnchor="middle">Human- &amp; computer-readable</text>
        </g>
      </svg>
    </div>
  );
}
