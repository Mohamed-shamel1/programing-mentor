import React from 'react';
import { unit02MasterSummaryData } from '../../../data/unit02MasterSummaryData.js';

/**
 * SheetUnit02Cybersecurity
 * Exact A4 Landscape Master Revision Sheet for Unit 2: Cybersecurity
 * 4-Row Vertical CSS Grid Architecture:
 * Row 1: Header (~9mm)
 * Row 2: 3-Column Main Grid (~160mm)
 * Row 3: Exam Traps Bar (~13mm)
 * Row 4: Footer (~4.5mm)
 * Zero Overlap & Zero Clipping Guarantee.
 */
export default function SheetUnit02Cybersecurity() {
  const { header, lesson21, lesson22, lesson23, bottomTraps, footer } = unit02MasterSummaryData;

  return (
    <div className="unit02-landscape-sheet">
      {/* ================================================================== */}
      {/* ROW 1: HEADER                                                      */}
      {/* ================================================================== */}
      <header className="unit02-header">
        <div>
          <div className="unit02-header-title-box">
            <h1 className="unit02-header-title">{header.titleEn}</h1>
            <span className="unit02-header-title-ar">{header.titleAr}</span>
          </div>
          <p className="unit02-header-subtitle">
            {header.subtitleEn} • <span style={{ fontFamily: "'Cairo', sans-serif" }}>{header.subtitleAr}</span>
          </p>
        </div>

        <div className="unit02-header-badge">
          <span>🛡️</span>
          <span>{header.badgeEn}</span>
        </div>
      </header>

      {/* ================================================================== */}
      {/* ROW 2: MAIN CONTENT (3 EQUAL COLUMNS)                              */}
      {/* ================================================================== */}
      <main className="unit02-columns-grid">
        {/* ---------------------------------------------------------------- */}
        {/* COLUMN 1: LESSON 2-1 (CRYPTOGRAPHY & AUTHENTICATION)             */}
        {/* ---------------------------------------------------------------- */}
        <section className="unit02-column">
          {/* Header */}
          <div className="unit02-col-header">
            <span className="unit02-col-badge">{lesson21.badge}</span>
            <div className="unit02-col-title-wrap">
              <h2 className="unit02-col-title-en">{lesson21.titleEn}</h2>
              <h3 className="unit02-col-title-ar">{lesson21.titleAr}</h3>
            </div>
          </div>

          {/* Card 1: TLS Handshake & CA Trust Cycle (Visual 1) */}
          <div className="unit02-card">
            <div className="unit02-card-title-box">
              <h4 className="unit02-card-title">{lesson21.tlsHandshake.titleEn}</h4>
              <span className="unit02-card-title-ar">{lesson21.tlsHandshake.titleAr}</span>
            </div>
            
            {/* 4-Step Structured Flow */}
            <div className="tls-flow-grid">
              {lesson21.tlsHandshake.steps.map((st) => (
                <div key={st.num} className="tls-step-card">
                  <div className="tls-step-card-header">
                    <span className="tls-step-num">{st.num}</span>
                    <span className="tls-step-name">{st.nameEn}</span>
                  </div>
                  <div className="tls-step-desc-en">{st.descEn}</div>
                  <div className="tls-step-desc-ar">{st.descAr}</div>
                </div>
              ))}
            </div>

            {/* Division of Roles Exam Rule */}
            <div className="tls-roles-banner">
              <div className="tls-roles-title">
                <span>⚡</span>
                <strong>{lesson21.tlsHandshake.divisionOfRoles.titleEn}</strong>
              </div>
              <div className="tls-roles-text-en">
                {lesson21.tlsHandshake.divisionOfRoles.en}
              </div>
              <div className="tls-roles-text-ar">
                {lesson21.tlsHandshake.divisionOfRoles.ar}
              </div>
            </div>
          </div>

          {/* Card 2: Symmetric vs Asymmetric Table */}
          <div className="unit02-card">
            <div className="unit02-card-title-box">
              <h4 className="unit02-card-title">{lesson21.cryptoTable.titleEn}</h4>
              <span className="unit02-card-title-ar">{lesson21.cryptoTable.titleAr}</span>
            </div>
            <table className="compact-summary-table">
              <tbody>
                {lesson21.cryptoTable.rows.map((r) => (
                  <tr key={r.typeEn}>
                    <td style={{ width: '34%' }}>
                      <div style={{ fontWeight: 800, color: '#047857', fontSize: '6.8pt' }}>{r.typeEn}</div>
                      <div style={{ fontSize: '6pt', color: '#64748b' }}>{r.keysEn}</div>
                    </td>
                    <td>
                      <div style={{ color: '#0f172a', fontSize: '6.7pt', lineHeight: 1.15 }}>{r.en}</div>
                      <div style={{ fontSize: '6.1pt', color: '#475569', fontFamily: "'Cairo', sans-serif", lineHeight: 1.1 }}>
                        {r.ar}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Card 3: Digital Certificate vs Signature Table */}
          <div className="unit02-card">
            <div className="unit02-card-title-box">
              <h4 className="unit02-card-title">{lesson21.certSigTable.titleEn}</h4>
              <span className="unit02-card-title-ar">{lesson21.certSigTable.titleAr}</span>
            </div>
            <table className="compact-summary-table">
              <tbody>
                {lesson21.certSigTable.rows.map((r) => (
                  <tr key={r.itemEn}>
                    <td style={{ width: '34%' }}>
                      <div style={{ fontWeight: 800, color: '#047857', fontSize: '6.8pt' }}>{r.itemEn}</div>
                      <div style={{ fontSize: '6pt', color: '#64748b' }}>{r.roleEn}</div>
                    </td>
                    <td>
                      <div style={{ color: '#0f172a', fontSize: '6.7pt', lineHeight: 1.15 }}>{r.en}</div>
                      <div style={{ fontSize: '6.1pt', color: '#475569', fontFamily: "'Cairo', sans-serif", lineHeight: 1.1 }}>
                        {r.ar}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Card 4: Authentication Factors & 2FA / MFA */}
          <div className="unit02-card">
            <div className="unit02-card-title-box">
              <h4 className="unit02-card-title">{lesson21.auth.titleEn}</h4>
              <span className="unit02-card-title-ar">{lesson21.auth.titleAr}</span>
            </div>
            <table className="compact-summary-table">
              <tbody>
                {lesson21.auth.factors.map((f) => (
                  <tr key={f.catEn}>
                    <td style={{ width: '38%', fontWeight: 700, color: '#047857' }}>{f.catEn}</td>
                    <td style={{ width: '34%', color: '#334155' }}>{f.meanEn}</td>
                    <td style={{ fontWeight: 600, color: '#0f172a' }}>{f.egEn}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{ marginTop: '0.8mm', paddingTop: '0.6mm', borderTop: '1px dashed #cbd5e1', fontSize: '6.6pt', lineHeight: 1.15 }}>
              <div><strong style={{ color: '#047857' }}>Rule:</strong> {lesson21.auth.ruleEn}</div>
              <div style={{ color: '#475569', fontFamily: "'Cairo', sans-serif" }}>{lesson21.auth.ruleAr}</div>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* COLUMN 2: LESSON 2-2 (NETWORK SECURITY DESIGN)                   */}
        {/* ---------------------------------------------------------------- */}
        <section className="unit02-column">
          {/* Header */}
          <div className="unit02-col-header">
            <span className="unit02-col-badge">{lesson22.badge}</span>
            <div className="unit02-col-title-wrap">
              <h2 className="unit02-col-title-en">{lesson22.titleEn}</h2>
              <h3 className="unit02-col-title-ar">{lesson22.titleAr}</h3>
            </div>
          </div>

          {/* Card 1: Network Topology Flow (Visual 2) */}
          <div className="unit02-card">
            <div className="unit02-card-title-box">
              <h4 className="unit02-card-title">{lesson22.topology.titleEn}</h4>
              <span className="unit02-card-title-ar">{lesson22.topology.titleAr}</span>
            </div>
            <div className="topology-flow-box">
              {lesson22.topology.flow.map((node, i) => (
                <React.Fragment key={node.id}>
                  <div className={`topo-node ${node.isDmz ? 'highlight-dmz' : ''}`}>
                    <div className="topo-node-name" style={node.isDmz ? { color: '#047857' } : {}}>
                      {node.nameEn}
                    </div>
                    <div className="topo-node-ar">{node.nameAr}</div>
                  </div>
                  {i < lesson22.topology.flow.length - 1 && <span className="topo-arrow">➔</span>}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Card 2: Core Defenses Table */}
          <div className="unit02-card">
            <div className="unit02-card-title-box">
              <h4 className="unit02-card-title">{lesson22.defensesTable.titleEn}</h4>
              <span className="unit02-card-title-ar">{lesson22.defensesTable.titleAr}</span>
            </div>
            <table className="compact-summary-table">
              <tbody>
                {lesson22.defensesTable.rows.map((r) => (
                  <tr key={r.nameEn}>
                    <td style={{ width: '38%', fontWeight: 800, color: '#047857' }}>{r.nameEn}</td>
                    <td>
                      <div style={{ color: '#0f172a' }}>{r.en}</div>
                      <div style={{ fontSize: '6.4pt', color: '#475569', fontFamily: "'Cairo', sans-serif" }}>
                        {r.ar}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Card 3: Defense in Depth (4 Layers) */}
          <div className="unit02-card">
            <div className="unit02-card-title-box">
              <h4 className="unit02-card-title">{lesson22.defenseInDepth.titleEn}</h4>
              <span className="unit02-card-title-ar">{lesson22.defenseInDepth.titleAr}</span>
            </div>
            <table className="compact-summary-table">
              <thead>
                <tr>
                  <th style={{ width: '42%' }}>Layer & Area</th>
                  <th style={{ width: '28%' }}>Control</th>
                  <th>Purpose</th>
                </tr>
              </thead>
              <tbody>
                {lesson22.defenseInDepth.layers.map((l) => (
                  <tr key={l.num}>
                    <td>
                      <strong>{l.num}. {l.areaEn}</strong>
                    </td>
                    <td style={{ fontWeight: 700, color: '#047857' }}>{l.ctrlEn}</td>
                    <td style={{ color: '#334155' }}>{l.descEn}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{ marginTop: '0.8mm', paddingTop: '0.6mm', borderTop: '1px dashed #cbd5e1', fontSize: '6.6pt', lineHeight: 1.15 }}>
              <div><strong style={{ color: '#047857' }}>Principle:</strong> {lesson22.defenseInDepth.principleEn}</div>
              <div style={{ color: '#475569', fontFamily: "'Cairo', sans-serif" }}>{lesson22.defenseInDepth.principleAr}</div>
            </div>
          </div>

          {/* Card 4: Perimeter vs Zero Trust Table */}
          <div className="unit02-card">
            <div className="unit02-card-title-box">
              <h4 className="unit02-card-title">{lesson22.zeroTrustTable.titleEn}</h4>
              <span className="unit02-card-title-ar">{lesson22.zeroTrustTable.titleAr}</span>
            </div>
            <table className="compact-summary-table">
              <tbody>
                {lesson22.zeroTrustTable.rows.map((r) => (
                  <tr key={r.modelEn}>
                    <td style={{ width: '38%' }}>
                      <div style={{ fontWeight: 800, color: '#047857' }}>{r.modelEn}</div>
                      <div style={{ fontSize: '6.4pt', color: '#64748b' }}>{r.conceptEn}</div>
                    </td>
                    <td>
                      <div style={{ color: '#0f172a' }}>{r.en}</div>
                      <div style={{ fontSize: '6.4pt', color: '#475569', fontFamily: "'Cairo', sans-serif" }}>
                        {r.ar}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* COLUMN 3: LESSON 2-3 (INCIDENT RESPONSE & RISK MANAGEMENT)       */}
        {/* ---------------------------------------------------------------- */}
        <section className="unit02-column">
          {/* Header */}
          <div className="unit02-col-header">
            <span className="unit02-col-badge">{lesson23.badge}</span>
            <div className="unit02-col-title-wrap">
              <h2 className="unit02-col-title-en">{lesson23.titleEn}</h2>
              <h3 className="unit02-col-title-ar">{lesson23.titleAr}</h3>
            </div>
          </div>

          {/* Card 1: Security Incident & Types Table */}
          <div className="unit02-card">
            <div className="unit02-card-title-box">
              <h4 className="unit02-card-title">{lesson23.incidentTable.titleEn}</h4>
              <span className="unit02-card-title-ar">{lesson23.incidentTable.titleAr}</span>
            </div>
            <div style={{ fontSize: '6.7pt', color: '#0f172a', marginBottom: '0.3mm', lineHeight: 1.15 }}>
              <strong>Def:</strong> {lesson23.incidentTable.defEn}
            </div>
            <table className="compact-summary-table">
              <thead>
                <tr>
                  <th style={{ width: '36%' }}>Incident Type</th>
                  <th style={{ width: '32%' }}>CIA Impact</th>
                  <th>Description</th>
                </tr>
              </thead>
              <tbody>
                {lesson23.incidentTable.rows.map((r) => (
                  <tr key={r.typeEn}>
                    <td style={{ fontWeight: 700, color: '#047857' }}>{r.typeEn}</td>
                    <td style={{ fontWeight: 700, color: '#b91c1c' }}>{r.ciaEn}</td>
                    <td style={{ color: '#334155' }}>{r.descEn}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Card 2: Six Stages with Full Explanations Table */}
          <div className="unit02-card">
            <div className="unit02-card-title-box">
              <h4 className="unit02-card-title">{lesson23.sixStagesTable.titleEn}</h4>
              <span className="unit02-card-title-ar">{lesson23.sixStagesTable.titleAr}</span>
            </div>
            <table className="compact-summary-table">
              <thead>
                <tr>
                  <th style={{ width: '38%' }}>Stage & Arabic</th>
                  <th>Function & Exam Explanation (الوظيفة للامتحان)</th>
                </tr>
              </thead>
              <tbody>
                {lesson23.sixStagesTable.stages.map((st) => (
                  <tr key={st.num}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                        <span className="tls-step-num" style={{ width: '11px', height: '11px', fontSize: '5.8pt' }}>
                          {st.num}
                        </span>
                        <strong style={{ color: '#047857', fontSize: '6.9pt' }}>{st.nameEn}</strong>
                      </div>
                      <div style={{ fontSize: '6pt', color: '#64748b', fontFamily: "'Cairo', sans-serif", marginInlineStart: '14px', lineHeight: 1 }}>
                        {st.nameAr}
                      </div>
                    </td>
                    <td style={{ verticalAlign: 'middle' }}>
                      <div style={{ color: '#0f172a', fontWeight: 600, fontSize: '6.7pt', lineHeight: 1.15 }}>
                        {st.descEn}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Card 3: Order Logic & Key Distinctions */}
          <div className="unit02-card">
            <div className="unit02-card-title-box">
              <h4 className="unit02-card-title">{lesson23.orderMatters.titleEn}</h4>
              <span className="unit02-card-title-ar">{lesson23.orderMatters.titleAr}</span>
            </div>
            <div style={{ fontSize: '6.7pt', lineHeight: 1.2, color: '#0f172a' }}>
              {lesson23.orderMatters.distinctions.map((d) => (
                <div key={d.titleEn} style={{ marginBottom: '0.4mm' }}>
                  <strong style={{ color: '#b91c1c' }}>{d.titleEn}:</strong> {d.ruleEn}
                </div>
              ))}
              <div style={{ fontSize: '6.1pt', color: '#64748b', fontStyle: 'italic', borderTop: '1px dashed #cbd5e1', paddingTop: '0.3mm', marginTop: '0.3mm' }}>
                {lesson23.orderMatters.iterativeNoteEn}
              </div>
            </div>
          </div>

          {/* Card 4: Risk Assessment Formula & 3x3 Matrix (Visual 4) */}
          <div className="unit02-card">
            <div className="unit02-card-title-box">
              <h4 className="unit02-card-title">{lesson23.riskAssessment.titleEn}</h4>
              <span className="unit02-card-title-ar">{lesson23.riskAssessment.titleAr}</span>
            </div>
            <div className="risk-matrix-layout">
              <div className="risk-formula-box">
                <div>
                  <h5 className="risk-formula-title">{lesson23.riskAssessment.formulaEn}</h5>
                  <div className="risk-formula-text">
                    <strong>Impact:</strong> Damage size.<br />
                    <strong>Likelihood:</strong> Probability.
                  </div>
                </div>
                <div style={{ fontSize: '6.4pt', fontWeight: 700, color: '#b91c1c', marginTop: '0.5mm' }}>
                  Critical Priority: High Impact + High Likelihood!
                </div>
              </div>

              <div className="risk-matrix-grid">
                {lesson23.riskAssessment.matrix.map((c, i) => (
                  <div key={i} className="risk-matrix-cell" style={{ backgroundColor: c.color }}>
                    <span className="risk-cell-text">{c.level}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ================================================================== */}
      {/* ROW 3: BOTTOM BAR — EXAM TRAPS (~13mm)                             */}
      {/* ================================================================== */}
      <section className="unit02-bottom-traps-bar">
        <div className="traps-bar-header">
          <div className="traps-bar-title">
            <span>⚠️</span>
            <span>{bottomTraps.titleEn}</span>
          </div>
          <span style={{ fontSize: '6.8pt', fontWeight: 700, color: '#b45309', fontFamily: "'Cairo', sans-serif" }}>
            {bottomTraps.titleAr}
          </span>
        </div>

        <div className="traps-grid">
          {bottomTraps.traps.map((tr) => (
            <div key={tr.id} className="trap-item">
              <div className="trap-item-title">{tr.titleEn}</div>
              <div className="trap-item-desc">{tr.descEn}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ================================================================== */}
      {/* ROW 4: FOOTER (~4.5mm)                                             */}
      {/* ================================================================== */}
      <footer className="unit02-footer">
        <div>{footer.curriculumEn}</div>
        <div>{footer.coverageNoteEn}</div>
      </footer>
    </div>
  );
}
