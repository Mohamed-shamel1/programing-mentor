import React, { useState } from 'react';
import Icon from '../../ui/Icon.jsx';
import {
  LESSON_41_SECTIONS,
  LESSON_41_INTERACTIVE_SCENARIOS,
} from '../../../data/lesson41MediaData.js';

const CHANNEL_CHIPS = [
  { id: 'tv', label: 'TV', labelAr: 'التلفزيون', icon: 'tv' },
  { id: 'radio', label: 'Radio', labelAr: 'الراديو', icon: 'radio' },
  { id: 'newspaper', label: 'Newspaper / Posters', labelAr: 'الصحيفة / الملصقات', icon: 'newspaper' },
  { id: 'website', label: 'Website', labelAr: 'موقع الويب', icon: 'language' },
  { id: 'sns', label: 'SNS', labelAr: 'شبكات التواصل', icon: 'share' },
  { id: 'email', label: 'Email / DM', labelAr: 'البريد / الرسائل', icon: 'mail' },
];

/**
 * Lesson41InteractiveDemo
 * Hands-on Media Lab for Lesson 4-1 styled inside .l33-demo-shell:
 *  Mode 1: Campaign Media-Mix Builder
 *  Mode 2: 5-Media Spec Explorer
 */
export default function Lesson41InteractiveDemo({ showArabic = true }) {
  const [labTab, setLabTab] = useState('builder');
  const [selectedMediumId, setSelectedMediumId] = useState('website');
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [pickedChannels, setPickedChannels] = useState([]);
  const [checked, setChecked] = useState(false);

  const mediaList = LESSON_41_SECTIONS.mediaComparison.mediaList;
  const activeMedium = mediaList.find((m) => m.id === selectedMediumId) || mediaList[0];
  const scenario = LESSON_41_INTERACTIVE_SCENARIOS[scenarioIdx] || LESSON_41_INTERACTIVE_SCENARIOS[0];

  const toggleChannel = (id) => {
    setChecked(false);
    setPickedChannels((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleSelectScenario = (idx) => {
    setScenarioIdx(idx);
    setPickedChannels([]);
    setChecked(false);
  };

  const recommendedHits = scenario.recommended.filter((id) => pickedChannels.includes(id));
  const isAllRecommendedPicked = recommendedHits.length === scenario.recommended.length;

  return (
    <section id="interactive-demo" className="l33-section" data-testid="l41-interactive-demo">
      <div className="l33-section-header">
        <h2 className="l33-section-heading-en">
          <span className="l33-section-num">Section 4</span>
          Interactive Media-Mix &amp; Channel Selector Lab
        </h2>
        {showArabic && (
          <div className="l33-section-heading-ar">
            المختبر التفاعلي: اختيار ودمج الوسائط حسب الهدف والجمهور
          </div>
        )}
      </div>

      <div className="l33-demo-shell">
        <div className="l33-demo-topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 800, fontSize: '0.92rem' }}>
            <Icon name="tune" size={18} />
            <span>Media Strategy Sandbox</span>
          </div>
          <div className="l33-demo-stage-tabs">
            <button
              type="button"
              className={`l33-stage-btn ${labTab === 'builder' ? 'active' : ''}`}
              onClick={() => setLabTab('builder')}
            >
              1. Campaign Media-Mix Builder
            </button>
            <button
              type="button"
              className={`l33-stage-btn ${labTab === 'explorer' ? 'active' : ''}`}
              onClick={() => setLabTab('explorer')}
            >
              2. 5-Media Spec Explorer
            </button>
          </div>
        </div>

        <div className="l41-lab-body">
          {labTab === 'builder' ? (
            <div>
              <div className="l41-scenario-pills">
                {LESSON_41_INTERACTIVE_SCENARIOS.map((sc, idx) => (
                  <button
                    key={sc.id}
                    type="button"
                    className={`l41-scenario-pill ${scenarioIdx === idx ? 'active' : ''}`}
                    onClick={() => handleSelectScenario(idx)}
                  >
                    {idx + 1}. {sc.titleEn}
                  </button>
                ))}
              </div>

              <div className="l33-concept-card sky" style={{ marginBottom: '14px' }}>
                <div className="l33-card-top">
                  <h3 className="l33-card-title-en">{scenario.titleEn}</h3>
                  <span className="l33-card-badge" style={{ background: '#fef3c7', color: '#92400e' }}>
                    Goal: {scenario.goalTag}
                  </span>
                </div>
                <p className="l33-card-def-en">{scenario.promptEn}</p>
                {showArabic && <div className="l33-card-ar-box">{scenario.promptAr}</div>}
              </div>

              <div style={{ fontSize: '0.86rem', fontWeight: 800, color: '#0f172a' }}>
                Select the best medium (or combination of media) for this mission:
              </div>

              <div className="l41-channel-grid">
                {CHANNEL_CHIPS.map((ch) => {
                  const isSelected = pickedChannels.includes(ch.id);
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      className={`l41-channel-btn ${isSelected ? 'selected' : ''}`}
                      onClick={() => toggleChannel(ch.id)}
                    >
                      <Icon name={ch.icon} size={18} />
                      <div>
                        <div style={{ fontSize: '0.86rem', fontWeight: 800 }}>{ch.label}</div>
                        {showArabic && (
                          <div style={{ fontSize: '0.76rem', color: '#475569', fontFamily: 'Cairo, sans-serif' }} dir="rtl">
                            {ch.labelAr}
                          </div>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="l41-cta-btn teal"
                  onClick={() => setChecked(true)}
                  disabled={pickedChannels.length === 0}
                  style={{ opacity: pickedChannels.length === 0 ? 0.55 : 1 }}
                >
                  <Icon name="check_circle" size={16} />
                  <span>Evaluate Media Plan</span>
                </button>
                <button
                  type="button"
                  className="l33-back-toc-btn"
                  onClick={() => {
                    setPickedChannels([]);
                    setChecked(false);
                  }}
                >
                  Reset Selection
                </button>
              </div>

              {checked && (
                <div
                  style={{
                    marginTop: '14px',
                    padding: '14px 16px',
                    borderRadius: '10px',
                    border: isAllRecommendedPicked ? '1.5px solid #10b981' : '1.5px solid #f59e0b',
                    background: isAllRecommendedPicked ? '#ecfdf5' : '#fffbeb',
                  }}
                >
                  <div style={{ fontWeight: 800, color: isAllRecommendedPicked ? '#065f46' : '#92400e', marginBottom: '6px' }}>
                    {isAllRecommendedPicked
                      ? '✅ Excellent Media Mix! You covered every core audience & purpose requirement.'
                      : `💡 Tip: Recommended core channels are ${scenario.recommended
                          .map((id) => CHANNEL_CHIPS.find((c) => c.id === id)?.label)
                          .join(' + ')}`}
                  </div>
                  <p className="l33-card-def-en" style={{ marginBottom: showArabic ? '6px' : 0 }}>
                    {scenario.explanationEn}
                  </p>
                  {showArabic && <div className="l33-card-ar-box">{scenario.explanationAr}</div>}
                </div>
              )}
            </div>
          ) : (
            <div>
              <div className="l41-scenario-pills">
                {mediaList.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    className={`l41-scenario-pill ${selectedMediumId === m.id ? 'active' : ''}`}
                    onClick={() => setSelectedMediumId(m.id)}
                  >
                    {m.nameEn}
                  </button>
                ))}
              </div>

              <div className="l33-concept-card indigo">
                <div className="l33-card-top">
                  <div>
                    <h3 className="l33-card-title-en">{activeMedium.nameEn}</h3>
                    {showArabic && (
                      <div style={{ fontFamily: 'Cairo, sans-serif', fontSize: '0.88rem', fontWeight: 700, color: '#1e3a8a' }} dir="rtl">
                        {activeMedium.nameAr}
                      </div>
                    )}
                  </div>
                  <span className={`l41-dir-pill ${activeMedium.directionType}`}>
                    {activeMedium.directionEn}
                  </span>
                </div>

                <div className="l33-cards-2" style={{ marginBottom: '6px', marginTop: '4px' }}>
                  <div className="l41-sc-item">
                    <div className="l41-sc-item-title" style={{ color: '#475569' }}>Information Conveyed</div>
                    <div className="l41-sc-item-en" style={{ fontWeight: 700 }}>{activeMedium.infoConveyedEn}</div>
                    {showArabic && <div className="l41-sc-item-ar">{activeMedium.infoConveyedAr}</div>}
                  </div>
                  <div className="l41-sc-item">
                    <div className="l41-sc-item-title" style={{ color: '#475569' }}>Best Purpose</div>
                    <div className="l41-sc-item-en" style={{ fontWeight: 700 }}>{activeMedium.bestForEn}</div>
                    {showArabic && <div className="l41-sc-item-ar">{activeMedium.bestForAr}</div>}
                  </div>
                </div>

                <p className="l33-card-def-en">{activeMedium.characteristicsEn}</p>
                {showArabic && <div className="l33-card-ar-box">{activeMedium.characteristicsAr}</div>}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
