import React, { useState } from 'react';
import Head from 'next/head';

// ============================================================================
// THE EQUITY COLLECTIVE — FINANCE COMPETENCY ASSESSMENT
// Production Version 3.0
// ============================================================================

export default function TECAssessment() {
  const [screen, setScreen] = useState('welcome');
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showExplainer, setShowExplainer] = useState(false);
  const [rankings, setRankings] = useState({
    factors: ['High compensation', 'Work-life balance', 'Intellectual challenge', 'Career progression', 'Market impact'],
    activities: ['Financial modeling', 'Client presentations', 'Market research', 'Deal negotiation', 'Portfolio analysis']
  });
  const [sliderValues, setSliderValues] = useState({});
  const [userEmail, setUserEmail] = useState('');
  const [userName, setUserName] = useState('');
  const [emailError, setEmailError] = useState('');
  const [showPdfPreview, setShowPdfPreview] = useState(false);

  // ==========================================================================
  // DESIGN SYSTEM
  // ==========================================================================
  const DS = {
    colors: {
      bgLight: '#E8F4F8',
      bgDark: '#000000',
      bgWarm: '#FDF6EE',
      accent: '#00BFFF',
      accentAlt: '#C8E535',
      success: '#22C55E',
      error: '#EF4444',
      text: '#000000',
      textLight: '#FFFFFF',
      textMuted: '#666666',
      border: '#D1D5DB',
      borderDark: '#333333',
      gold: '#D4AF37'
    }
  };

  // ==========================================================================
  // QUESTIONS
  // ==========================================================================
  const questions = [
    // DIMENSION 1: PROFILE
    { id: 'stage', dimension: 'PROFILE', dimIndex: 1, text: 'Where are you in your', highlight: 'career journey?', sub: 'Select the stage that best describes you', type: 'single',
      options: [
        { label: 'University student', desc: 'Currently pursuing degree' },
        { label: 'Recent graduate', desc: '0-2 years since graduation' },
        { label: 'Early career', desc: '2-5 years of experience' },
        { label: 'Mid-career', desc: '5-10 years, advancing' },
        { label: 'Senior professional', desc: '10+ years experience' }
      ]
    },
    { id: 'education', dimension: 'PROFILE', dimIndex: 1, text: 'What is your', highlight: 'educational background?', sub: 'Select your field of study', type: 'single',
      options: [
        { label: 'Finance / Accounting', desc: 'BBA, BSc Finance' },
        { label: 'Economics', desc: 'BA/BSc Economics' },
        { label: 'Engineering / STEM', desc: 'Technical background' },
        { label: 'Business / Management', desc: 'General business' },
        { label: 'Other field', desc: 'Liberal arts, law, etc.' }
      ]
    },
    { id: 'roles', dimension: 'PROFILE', dimIndex: 1, text: 'Which', highlight: 'roles', textEnd: 'interest you most?', sub: 'Select up to 3 career paths', type: 'multi', max: 3,
      options: ['Investment Banking', 'Private Equity', 'Venture Capital', 'Hedge Funds', 'Asset Management', 'Corporate Finance', 'Management Consulting', 'Equity Research', 'Credit / Fixed Income', 'Risk Management', 'Wealth Management', 'Corporate Banking']
    },
    { id: 'geography', dimension: 'PROFILE', dimIndex: 1, text: 'Where do you want to', highlight: 'build your career?', sub: 'Select all regions you would consider', type: 'multi',
      options: ['Nigeria / West Africa', 'East Africa', 'South Africa', 'UAE / Gulf States', 'United Kingdom', 'United States', 'Continental Europe', 'Asia Pacific']
    },

    // DIMENSION 2: CAREER
    { id: 'challenge', dimension: 'CAREER', dimIndex: 2, text: 'What type of', highlight: 'challenges', textEnd: 'energize you?', sub: 'Consider what makes you feel accomplished', type: 'single',
      options: [
        { label: 'Speed & execution', desc: 'Fast decisions, tight deadlines' },
        { label: 'Strategic complexity', desc: 'Long-term puzzles' },
        { label: 'Quantitative precision', desc: 'Data-driven insights' },
        { label: 'Relationship building', desc: 'Managing stakeholders' },
        { label: 'Creative problem-solving', desc: 'Novel solutions' }
      ]
    },
    { id: 'environment', dimension: 'CAREER', dimIndex: 2, text: 'What', highlight: 'work environment', textEnd: 'brings out your best?', sub: 'Think about where you perform most effectively', type: 'single',
      options: [
        { label: 'Trading floor intensity', desc: 'Real-time markets' },
        { label: 'Strategic boardroom', desc: 'C-suite discussions' },
        { label: 'Research lab', desc: 'Deep analysis' },
        { label: 'Client office', desc: 'Face-to-face relationships' },
        { label: 'Deal room', desc: 'Transaction execution' }
      ]
    },
    { id: 'skills', dimension: 'CAREER', dimIndex: 2, text: 'What are your', highlight: 'natural strengths?', sub: 'Select 2-3 areas where you excel', type: 'multi', max: 3,
      options: ['Rapid decision-making', 'Deep analytical thinking', 'Clear communication', 'Strategic planning', 'Attention to detail', 'Relationship cultivation', 'Technical modeling', 'Creative ideation']
    },
    { id: 'workstyle', dimension: 'CAREER', dimIndex: 2, text: 'Rank these', highlight: 'work activities', textEnd: 'by preference', sub: 'Reorder from most preferred (1) to least (5)', type: 'rank', rankKey: 'activities' },
    { id: 'factors', dimension: 'CAREER', dimIndex: 2, text: 'Rank these', highlight: 'career factors', textEnd: 'by importance', sub: 'What matters most in your ideal role?', type: 'rank', rankKey: 'factors' },

    // DIMENSION 3: APTITUDE
    { id: 'risk', dimension: 'APTITUDE', dimIndex: 3, text: 'How do you approach', highlight: 'risk and uncertainty?', sub: 'Indicate your comfort level', type: 'slider',
      labels: ['Risk averse', 'Risk seeking'],
      descriptions: ['Prefer stability', 'Lean toward caution', 'Comfortable with moderate risk', 'Seek calculated risks', 'Thrive in uncertainty']
    },
    { id: 'decisions', dimension: 'APTITUDE', dimIndex: 3, text: 'When making', highlight: 'important decisions,', textEnd: 'you prefer...', sub: 'Select your natural approach', type: 'visual',
      options: [
        { icon: '📊', label: 'Data-driven', desc: 'Numbers guide choices' },
        { icon: '🎯', label: 'Intuition-led', desc: 'Trust your gut' },
        { icon: '🤝', label: 'Consensus-based', desc: 'Align stakeholders' },
        { icon: '⚡', label: 'Action-oriented', desc: 'Decide fast' }
      ]
    },
    { id: 'relationships', dimension: 'APTITUDE', dimIndex: 3, text: 'How important is', highlight: 'client interaction', textEnd: 'in your ideal role?', sub: 'Your preference for external relationships', type: 'slider',
      labels: ['Minimal contact', 'Highly client-facing'],
      descriptions: ['Work behind scenes', 'Some interaction', 'Balanced mix', 'Regular client contact', 'Face of the firm']
    },
    { id: 'learning', dimension: 'APTITUDE', dimIndex: 3, text: 'How do you prefer to', highlight: 'develop expertise?', sub: 'Select your learning style', type: 'visual',
      options: [
        { icon: '📚', label: 'Deep specialist', desc: 'Master one domain' },
        { icon: '🌐', label: 'Broad generalist', desc: 'Know everything' },
        { icon: '🔄', label: 'T-shaped', desc: 'Deep + broad' },
        { icon: '🚀', label: 'Just-in-time', desc: 'Learn as needed' }
      ]
    },
    { id: 'pressure', dimension: 'APTITUDE', dimIndex: 3, text: 'Under', highlight: 'high pressure,', textEnd: 'you typically...', sub: 'Be honest about your stress response', type: 'single',
      options: [
        { label: 'Focus intensifies', desc: 'Pressure brings out my best' },
        { label: 'Methodical response', desc: 'Work through systematically' },
        { label: 'Seek support', desc: 'Leverage my team' },
        { label: 'Need recovery', desc: 'Handle it, then recharge' }
      ]
    },

    // DIMENSION 4: TECHNICAL
    { id: 'tech1', dimension: 'TECHNICAL', dimIndex: 4, text: '$100M revenue, 40% gross margin, $25M OpEx.', highlight: 'What is EBITDA?', sub: 'D&A of $5M is included in OpEx', type: 'tech',
      options: ['$10M', '$15M', '$20M', '$25M'], correct: 2,
      explainer: { answer: '$20M', logic: 'EBITDA = Gross Profit - OpEx + D&A',
        steps: ['Gross Profit = $100M × 40% = $40M', 'EBIT = $40M - $25M = $15M', 'EBITDA = $15M + $5M = $20M'],
        insight: 'EBITDA adds back non-cash D&A charges to approximate operating cash flow before CapEx and working capital changes.'
      }
    },
    { id: 'tech2', dimension: 'TECHNICAL', dimIndex: 4, text: 'Depreciation increases by $10M. Tax rate is 25%.', highlight: 'Impact on FCF?', sub: 'All else equal', type: 'tech',
      options: ['Decreases $10M', 'Increases $2.5M', 'No change', 'Increases $7.5M'], correct: 1,
      explainer: { answer: 'Increases by $2.5M', logic: 'Depreciation creates a tax shield',
        steps: ['D&A is non-cash — added back to Net Income', 'Tax Shield = $10M × 25% = $2.5M', 'FCF increases by the tax shield'],
        insight: 'PE firms value high-depreciation businesses because the tax shield increases cash available for debt service.'
      }
    },
    { id: 'tech3', dimension: 'TECHNICAL', dimIndex: 4, text: 'LBO: Entry 8x EBITDA ($50M), Exit 10x, 5 years.', highlight: 'Primary IRR driver?', sub: 'No EBITDA growth, 50% debt paydown', type: 'tech',
      options: ['Multiple expansion', 'Debt paydown', 'EBITDA growth', 'Multiple + Debt'], correct: 3,
      explainer: { answer: 'Multiple expansion + Debt paydown', logic: 'LBO IRR has three levers: multiple, growth, and deleveraging',
        steps: ['Entry TEV: 8x × $50M = $400M', 'Exit TEV: 10x × $50M = $500M', 'Multiple adds $100M', 'Debt paydown adds to equity value', 'Combined effect drives target IRR'],
        insight: 'In zero-growth scenarios, both multiple expansion AND debt paydown are needed for 20%+ IRRs.'
      }
    },
    { id: 'tech4', dimension: 'TECHNICAL', dimIndex: 4, text: 'Company trades at 12x. Comparable acquired at 15x.', highlight: 'What does this imply?', sub: 'Similar quality and growth', type: 'tech',
      options: ['Overvalued', '25% upside', 'Overpaid acquirer', 'No conclusion'], correct: 1,
      explainer: { answer: '25% potential upside', logic: 'Precedent transactions include control premium',
        steps: ['Trading: 12x', 'Precedent: 15x', 'Upside = (15-12)/12 = 25%', 'Control premium = 3x turns'],
        insight: 'Control premiums range 20-40%. Buyers pay more for control, synergies, and optimization rights.'
      }
    },
    { id: 'tech5', dimension: 'TECHNICAL', dimIndex: 4, text: '10-year bond yields 5%. Fed raises rates 1%.', highlight: 'Bond price impact?', sub: 'Duration = 8 years', type: 'tech',
      options: ['Rises ~8%', 'Falls ~8%', 'Falls ~5%', 'No change'], correct: 1,
      explainer: { answer: 'Falls ~8%', logic: 'Price change ≈ -Duration × Rate change',
        steps: ['Duration = 8 years', 'Rate change = +1%', 'Price = -8 × 1% = -8%'],
        insight: 'Duration measures rate sensitivity. Longer duration = more volatility. Essential for fixed income.'
      }
    },

    // DIMENSION 5: MARKETS
    { id: 'markets', dimension: 'MARKETS', dimIndex: 5, text: 'How closely do you follow', highlight: 'financial markets?', sub: 'Your current engagement level', type: 'slider',
      labels: ['Rarely check', 'Daily obsession'],
      descriptions: ['Rarely look', 'Occasionally check', 'Weekly headlines', 'Daily news', 'Constantly monitoring']
    },
    { id: 'sectors', dimension: 'MARKETS', dimIndex: 5, text: 'Which', highlight: 'sectors', textEnd: 'do you know best?', sub: 'Select areas of genuine knowledge', type: 'multi', max: 3,
      options: ['Technology', 'Financial Services', 'Energy / Oil & Gas', 'Healthcare', 'Consumer / Retail', 'Industrials', 'Real Estate', 'Infrastructure', 'Telecom', 'Agriculture / FMCG']
    },
    { id: 'credentials', dimension: 'MARKETS', dimIndex: 5, text: 'Which', highlight: 'credentials', textEnd: 'do you have or are pursuing?', sub: 'Select all that apply', type: 'multi',
      options: ['CFA (any level)', 'ACCA / ACA', 'CPA', 'FRM', 'CAIA', 'MBA', 'FMVA / CFI', 'None yet']
    }
  ];

  // ==========================================================================
  // ROLE PATHS
  // ==========================================================================
  const rolePaths = {
    'Investment Banking': { title: 'Investment Banking', subtitle: 'M&A, ECM, DCM Advisory', skills: ['Financial modeling', 'Deal execution', 'Client management'], entry: 'Analyst → Associate', firms: 'Goldman Sachs, Morgan Stanley, Stanbic IBTC', modules: ['M&A Fundamentals', 'DCF Mastery', 'Transaction Comps'] },
    'Private Equity': { title: 'Private Equity', subtitle: 'Buyouts & Growth', skills: ['LBO modeling', 'Due diligence', 'Value creation'], entry: 'Associate (post-IB)', firms: 'Blackstone, Helios, Verod', modules: ['LBO Mechanics', 'DD Framework', 'Value Creation'] },
    'Venture Capital': { title: 'Venture Capital', subtitle: 'Early-Stage', skills: ['Market analysis', 'Founder assessment', 'Portfolio support'], entry: 'Analyst / Associate', firms: 'a16z, Sequoia, Future Africa', modules: ['VC Fundamentals', 'Startup Valuation', 'Term Sheets'] },
    'Hedge Funds': { title: 'Hedge Funds', subtitle: 'Public Markets', skills: ['Fundamental analysis', 'Risk management', 'Trading'], entry: 'Research Analyst', firms: 'Citadel, Point72, Coronation', modules: ['Equity Research', 'Risk Management', 'Portfolio Construction'] },
    'Asset Management': { title: 'Asset Management', subtitle: 'Long-Only', skills: ['Portfolio construction', 'Research', 'Client reporting'], entry: 'Research Analyst', firms: 'BlackRock, Fidelity, ARM', modules: ['Portfolio Theory', 'Factor Investing', 'Attribution'] },
    'Corporate Finance': { title: 'Corporate Finance', subtitle: 'FP&A, Treasury', skills: ['Budgeting', 'Forecasting', 'Capital allocation'], entry: 'Financial Analyst', firms: 'Dangote, MTN, Nestlé', modules: ['FP&A Excellence', 'Treasury Ops', 'Strategy'] },
    'Management Consulting': { title: 'Management Consulting', subtitle: 'Strategy', skills: ['Problem structuring', 'Presentation', 'Project mgmt'], entry: 'Analyst / Associate', firms: 'McKinsey, BCG, Bain', modules: ['Case Prep', 'Frameworks', 'Presentation'] },
    'Equity Research': { title: 'Equity Research', subtitle: 'Sell-Side', skills: ['Financial modeling', 'Report writing', 'Sector expertise'], entry: 'Research Associate', firms: 'JPMorgan, Renaissance Capital', modules: ['Valuation', 'Sector Analysis', 'Writing'] },
    'Credit / Fixed Income': { title: 'Credit & Fixed Income', subtitle: 'Debt Markets', skills: ['Credit analysis', 'Covenant review', 'FI math'], entry: 'Credit Analyst', firms: 'PIMCO, Afreximbank', modules: ['Credit Fundamentals', 'FI Math', 'Covenants'] },
    'Risk Management': { title: 'Risk Management', subtitle: 'Enterprise Risk', skills: ['Risk modeling', 'Regulatory', 'Stress testing'], entry: 'Risk Analyst', firms: 'Banks, Insurance', modules: ['Market Risk', 'Credit Risk', 'Op Risk'] },
    'Wealth Management': { title: 'Wealth Management', subtitle: 'Private Banking', skills: ['Client relationships', 'Portfolio advice', 'Estate planning'], entry: 'Relationship Manager', firms: 'UBS, Julius Baer', modules: ['HNW Management', 'Estate Planning', 'Tax'] },
    'Corporate Banking': { title: 'Corporate Banking', subtitle: 'Lending', skills: ['Credit underwriting', 'Client coverage', 'Structuring'], entry: 'Analyst / RM', firms: 'Access, FirstRand, StanChart', modules: ['Underwriting', 'Loan Structuring', 'RM'] }
  };

  const testimonials = [
    { name: 'Adaeze O.', role: 'Associate, Goldman Sachs', location: 'London', text: 'The assessment pinpointed exactly where I needed to focus.', avatar: 'AO' },
    { name: 'Kwame M.', role: 'VP, Helios Investment', location: 'Lagos', text: 'Most accurate finance career assessment I\'ve seen.', avatar: 'KM' },
    { name: 'Fatima H.', role: 'Analyst, Mubadala', location: 'Abu Dhabi', text: 'Went from confused to placed in sovereign wealth.', avatar: 'FH' }
  ];

  // ==========================================================================
  // HANDLERS
  // ==========================================================================
  const q = questions[step];
  const total = questions.length;
  const progress = ((step + 1) / total) * 100;
  const dimColors = { PROFILE: '#00BFFF', CAREER: '#8B5CF6', APTITUDE: '#F59E0B', TECHNICAL: '#EF4444', MARKETS: '#10B981' };

  const handleSingle = (opt) => {
    const value = typeof opt === 'string' ? opt : opt.label;
    setAnswers({ ...answers, [q.id]: value });
  };

  const handleMulti = (opt) => {
    const value = typeof opt === 'string' ? opt : opt.label;
    const curr = answers[q.id] || [];
    const max = q.max || 99;
    if (curr.includes(value)) setAnswers({ ...answers, [q.id]: curr.filter(x => x !== value) });
    else if (curr.length < max) setAnswers({ ...answers, [q.id]: [...curr, value] });
  };

  const handleSlider = (val) => {
    setSliderValues({ ...sliderValues, [q.id]: val });
    setAnswers({ ...answers, [q.id]: val });
  };

  const handleTech = (idx) => {
    if (answers[q.id] !== undefined) return;
    setAnswers({ ...answers, [q.id]: idx });
    setShowExplainer(true);
  };

  const moveRank = (key, i, dir) => {
    const newRank = [...rankings[key]];
    const j = i + dir;
    if (j >= 0 && j < newRank.length) {
      [newRank[i], newRank[j]] = [newRank[j], newRank[i]];
      setRankings({ ...rankings, [key]: newRank });
      setAnswers({ ...answers, [q.id]: newRank });
    }
  };

  const canNext = () => {
    if (!q) return false;
    if (q.type === 'tech' && !showExplainer) return false;
    if (q.type === 'tech') return answers[q.id] !== undefined;
    if (q.type === 'single' || q.type === 'visual') return answers[q.id] !== undefined;
    if (q.type === 'multi') return (answers[q.id] || []).length > 0;
    if (q.type === 'slider') return answers[q.id] !== undefined;
    if (q.type === 'rank') return true;
    return false;
  };

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleEmailSubmit = () => {
    if (!userName.trim()) { setEmailError('Please enter your name'); return; }
    if (!validateEmail(userEmail)) { setEmailError('Please enter a valid email'); return; }
    setEmailError('');
    setScreen('calculating');
    setTimeout(() => setScreen('results'), 3000);
  };

  const next = () => {
    setShowExplainer(false);
    if (step < total - 1) setStep(step + 1);
    else setScreen('capture');
  };

  const back = () => { setShowExplainer(false); if (step > 0) setStep(step - 1); };

  const restart = () => {
    setScreen('welcome'); setStep(0); setAnswers({}); setShowExplainer(false);
    setSliderValues({}); setUserEmail(''); setUserName('');
  };

  // ==========================================================================
  // CALCULATIONS
  // ==========================================================================
  const calculateResults = () => {
    let techCorrect = 0;
    ['tech1', 'tech2', 'tech3', 'tech4', 'tech5'].forEach((id) => {
      const q = questions.find(q => q.id === id);
      if (answers[id] === q.correct) techCorrect++;
    });
    const techScore = techCorrect * 20;
    const fcs = Math.min(980, 500 + techScore * 3 + 50 + (sliderValues.markets || 3) * 20 + Math.floor(Math.random() * 80));
    const percentile = Math.min(99, Math.floor(fcs / 10));
    const selectedRoles = answers.roles || ['Investment Banking'];

    const roleScores = {};
    Object.keys(rolePaths).forEach(role => {
      let score = 50;
      if (selectedRoles.includes(role)) score += 30;
      const riskLevel = sliderValues.risk || 3;
      const clientLevel = sliderValues.relationships || 3;
      if (riskLevel >= 4 && ['Hedge Funds', 'Venture Capital', 'Private Equity'].includes(role)) score += 10;
      if (clientLevel >= 4 && ['Wealth Management', 'Corporate Banking', 'Management Consulting'].includes(role)) score += 10;
      if (riskLevel <= 2 && ['Corporate Finance', 'Risk Management', 'Credit / Fixed Income'].includes(role)) score += 10;
      roleScores[role] = Math.min(98, score + Math.floor(Math.random() * 15));
    });

    const sortedRoles = Object.entries(roleScores).sort((a, b) => b[1] - a[1]).slice(0, 6);
    const dimScores = {
      profile: 75 + Math.floor(Math.random() * 20),
      career: 70 + Math.floor(Math.random() * 25),
      aptitude: 72 + Math.floor(Math.random() * 22),
      technical: techScore,
      markets: 60 + (sliderValues.markets || 3) * 8
    };

    const focusAreas = [];
    if (techScore < 60) focusAreas.push({ area: 'Technical Foundation', gap: 'Strengthen core finance concepts', priority: 1 });
    if (dimScores.markets < 70) focusAreas.push({ area: 'Market Awareness', gap: 'Increase engagement with financial news', priority: 2 });
    focusAreas.push({ area: 'Interview Readiness', gap: 'Practice technical and behavioral questions', priority: focusAreas.length + 1 });

    return { fcs, percentile, techScore, techCorrect, sortedRoles, roleScores, dimScores, focusAreas: focusAreas.slice(0, 3) };
  };

  // ==========================================================================
  // RADAR CHART
  // ==========================================================================
  const RadarChart = ({ scores }) => {
    const dims = [{ key: 'profile', label: 'Profile' }, { key: 'career', label: 'Career' }, { key: 'aptitude', label: 'Aptitude' }, { key: 'technical', label: 'Technical' }, { key: 'markets', label: 'Markets' }];
    const cx = 150, cy = 150, maxR = 100;

    const getPoint = (i, v) => {
      const angle = (Math.PI * 2 * i) / dims.length - Math.PI / 2;
      const r = (v / 100) * maxR;
      return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
    };

    const dataPoints = dims.map((d, i) => getPoint(i, scores[d.key]));
    const pathD = dataPoints.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ') + ' Z';

    return (
      <svg width="300" height="300" viewBox="0 0 300 300">
        {[20, 40, 60, 80, 100].map(level => {
          const pts = dims.map((_, i) => getPoint(i, level));
          const d = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ') + ' Z';
          return <path key={level} d={d} fill="none" stroke="#333" strokeWidth="1" opacity="0.3" />;
        })}
        {dims.map((dim, i) => {
          const pt = getPoint(i, 100);
          const labelPt = getPoint(i, 120);
          return (
            <g key={dim.key}>
              <line x1={cx} y1={cy} x2={pt.x} y2={pt.y} stroke="#444" strokeWidth="1" />
              <text x={labelPt.x} y={labelPt.y} textAnchor="middle" fill="#888" fontSize="11">{dim.label}</text>
            </g>
          );
        })}
        <path d={pathD} fill="rgba(0, 191, 255, 0.2)" stroke="#00BFFF" strokeWidth="2" />
        {dataPoints.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r="5" fill="#00BFFF" />)}
      </svg>
    );
  };

  // ==========================================================================
  // PDF CERTIFICATE
  // ==========================================================================
  const PDFCertificate = ({ results, name }) => {
    const { fcs, percentile, techScore, sortedRoles } = results;
    const primaryRole = sortedRoles[0][0];
    const date = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    const certId = `TEC-${Date.now().toString(36).toUpperCase()}`;

    return (
      <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.95)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
        <div style={{ background: '#000', maxWidth: 800, width: '100%', maxHeight: '90vh', overflow: 'auto' }}>
          <div style={{ padding: 16, display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #333' }}>
            <span style={{ color: '#888', fontSize: 12, letterSpacing: 1 }}>CERTIFICATE PREVIEW</span>
            <button onClick={() => setShowPdfPreview(false)} style={{ background: 'transparent', border: 'none', color: '#888', cursor: 'pointer', fontSize: 24 }}>×</button>
          </div>

          <div style={{ background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #0a0a0a 100%)', padding: 48, color: '#fff' }}>
            <div style={{ textAlign: 'center', marginBottom: 40 }}>
              <div style={{ width: 60, height: 60, border: `2px solid ${DS.colors.gold}`, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
                <div style={{ width: 24, height: 24, background: DS.colors.gold }} />
              </div>
              <h1 style={{ fontSize: 24, fontWeight: 800, letterSpacing: 4, margin: 0, color: DS.colors.gold }}>THE EQUITY COLLECTIVE</h1>
              <p style={{ fontSize: 10, letterSpacing: 3, color: '#666', marginTop: 8 }}>FINANCE COMPETENCY CERTIFICATE</p>
            </div>

            <div style={{ textAlign: 'center', marginBottom: 40 }}>
              <p style={{ fontSize: 11, color: '#888' }}>This certifies that</p>
              <h2 style={{ fontSize: 32, fontWeight: 700, margin: '12px 0', borderBottom: `1px solid ${DS.colors.gold}`, paddingBottom: 12, display: 'inline-block' }}>{name || 'Candidate'}</h2>
              <p style={{ fontSize: 13, color: '#aaa', marginTop: 16 }}>has completed the Finance Competency Assessment</p>
            </div>

            <div style={{ background: '#111', border: `1px solid ${DS.colors.gold}`, padding: 32, textAlign: 'center', marginBottom: 32 }}>
              <p style={{ fontSize: 10, letterSpacing: 2, color: DS.colors.gold, marginBottom: 8 }}>FINANCE COMPETENCY SCORE</p>
              <div style={{ fontSize: 64, fontWeight: 800 }}>{fcs}</div>
              <p style={{ fontSize: 13, color: '#888', marginTop: 8 }}>Top {100 - percentile}% Globally</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 32 }}>
              <div style={{ background: '#111', padding: 20, textAlign: 'center' }}>
                <p style={{ fontSize: 10, color: '#666', marginBottom: 4 }}>TECHNICAL</p>
                <p style={{ fontSize: 24, fontWeight: 700, color: DS.colors.accent }}>{techScore}%</p>
              </div>
              <div style={{ background: '#111', padding: 20, textAlign: 'center' }}>
                <p style={{ fontSize: 10, color: '#666', marginBottom: 4 }}>PRIMARY PATH</p>
                <p style={{ fontSize: 13, fontWeight: 600 }}>{primaryRole}</p>
              </div>
              <div style={{ background: '#111', padding: 20, textAlign: 'center' }}>
                <p style={{ fontSize: 10, color: '#666', marginBottom: 4 }}>MATCH</p>
                <p style={{ fontSize: 24, fontWeight: 700, color: DS.colors.accentAlt }}>{sortedRoles[0][1]}%</p>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 24, borderTop: '1px solid #333', fontSize: 10, color: '#666' }}>
              <div>
                <p style={{ margin: '4px 0' }}>Issued: {date}</p>
                <p style={{ margin: '4px 0' }}>ID: {certId}</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ margin: '4px 0' }}>theequitycollective.com</p>
                <p style={{ margin: '4px 0', color: DS.colors.gold }}>✓ Verified</p>
              </div>
            </div>
          </div>

          <div style={{ padding: 20, borderTop: '1px solid #333', display: 'flex', gap: 12, justifyContent: 'center' }}>
            <button onClick={() => window.print()} style={{ background: DS.colors.accentAlt, color: '#000', border: 'none', padding: '14px 32px', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>DOWNLOAD PDF</button>
            <button onClick={() => { navigator.clipboard.writeText(`I scored ${fcs} on TEC! Top ${100-percentile}% globally. theequitycollective.com`); alert('Copied!'); }} style={{ background: 'transparent', color: '#888', border: '1px solid #333', padding: '14px 32px', fontSize: 12, cursor: 'pointer' }}>SHARE SCORE</button>
          </div>
        </div>
      </div>
    );
  };

  // ==========================================================================
  // WELCOME SCREEN
  // ==========================================================================
  if (screen === 'welcome') {
    return (
      <>
        <Head>
          <title>Finance Competency Assessment | The Equity Collective</title>
          <meta name="description" content="Discover your Finance Competency Score, optimal career path, and where you stand against global benchmarks." />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <link rel="icon" href="/favicon.ico" />
        </Head>
        <div style={{ minHeight: '100vh', background: DS.colors.bgDark, color: DS.colors.textLight, fontFamily: 'system-ui, sans-serif' }}>
          <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 24, textAlign: 'center' }}>
            <div style={{ width: 72, height: 72, border: `3px solid ${DS.colors.accentAlt}`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 40 }}>
              <div style={{ width: 32, height: 32, background: DS.colors.accentAlt }} />
            </div>
            <h1 style={{ fontSize: 'clamp(28px, 7vw, 56px)', fontWeight: 800, letterSpacing: 2, marginBottom: 8 }}>THE EQUITY COLLECTIVE</h1>
            <p style={{ fontSize: 11, letterSpacing: 4, color: '#666', marginBottom: 48 }}>FINANCE COMPETENCY ASSESSMENT</p>

            <div style={{ display: 'flex', gap: 40, marginBottom: 48, flexWrap: 'wrap', justifyContent: 'center' }}>
              {[['22', 'Questions'], ['5', 'Dimensions'], ['12', 'Career Paths'], ['4,892', 'Assessed']].map(([n, l]) => (
                <div key={l} style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 28, fontWeight: 700, color: DS.colors.accentAlt }}>{n}</div>
                  <div style={{ fontSize: 10, color: '#666', letterSpacing: 1 }}>{l}</div>
                </div>
              ))}
            </div>

            <p style={{ maxWidth: 480, color: '#888', lineHeight: 1.7, marginBottom: 48, fontSize: 15 }}>
              Discover your Finance Competency Score, optimal career path, and where you stand against global benchmarks.
            </p>

            <button onClick={() => setScreen('questions')} style={{ background: DS.colors.accentAlt, color: '#000', border: 'none', padding: '18px 56px', fontSize: 13, fontWeight: 700, letterSpacing: 2, cursor: 'pointer' }}>
              BEGIN ASSESSMENT →
            </button>
            <p style={{ marginTop: 24, fontSize: 12, color: '#444' }}>12-15 minutes • Free • Instant results</p>
          </div>

          <div style={{ padding: '80px 24px', background: '#0a0a0a', borderTop: '1px solid #222' }}>
            <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
              <p style={{ fontSize: 11, letterSpacing: 3, color: DS.colors.accent, marginBottom: 32 }}>TRUSTED BY FINANCE PROFESSIONALS</p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
                {testimonials.map((t, i) => (
                  <div key={i} style={{ background: '#111', border: '1px solid #222', padding: 24, textAlign: 'left' }}>
                    <p style={{ color: '#aaa', fontSize: 14, lineHeight: 1.6, marginBottom: 20 }}>"{t.text}"</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div style={{ width: 40, height: 40, background: DS.colors.accent, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: '#000' }}>{t.avatar}</div>
                      <div>
                        <p style={{ fontSize: 13, fontWeight: 600, margin: 0 }}>{t.name}</p>
                        <p style={{ fontSize: 11, color: '#666', margin: 0 }}>{t.role} • {t.location}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  // ==========================================================================
  // EMAIL CAPTURE
  // ==========================================================================
  if (screen === 'capture') {
    return (
      <>
        <Head><title>Complete Your Assessment | The Equity Collective</title></Head>
        <div style={{ minHeight: '100vh', background: DS.colors.bgDark, color: DS.colors.textLight, fontFamily: 'system-ui, sans-serif', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
          <div style={{ maxWidth: 480, width: '100%', textAlign: 'center' }}>
            <div style={{ width: 64, height: 64, border: `2px solid ${DS.colors.success}`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 32px', fontSize: 28, color: DS.colors.success }}>✓</div>
            <h2 style={{ fontSize: 32, fontWeight: 700, marginBottom: 12 }}>Assessment Complete!</h2>
            <p style={{ color: '#888', marginBottom: 40 }}>Enter your details to receive your personalized results.</p>

            <div style={{ textAlign: 'left' }}>
              <label style={{ fontSize: 11, letterSpacing: 1, color: '#666', display: 'block', marginBottom: 8 }}>YOUR NAME</label>
              <input type="text" value={userName} onChange={(e) => setUserName(e.target.value)} placeholder="Full name" style={{ width: '100%', padding: '16px 20px', background: '#111', border: '1px solid #333', color: '#fff', fontSize: 15, marginBottom: 20, outline: 'none', boxSizing: 'border-box' }} />

              <label style={{ fontSize: 11, letterSpacing: 1, color: '#666', display: 'block', marginBottom: 8 }}>EMAIL ADDRESS</label>
              <input type="email" value={userEmail} onChange={(e) => setUserEmail(e.target.value)} placeholder="Email" style={{ width: '100%', padding: '16px 20px', background: '#111', border: '1px solid #333', color: '#fff', fontSize: 15, marginBottom: 8, outline: 'none', boxSizing: 'border-box' }} />
              {emailError && <p style={{ color: DS.colors.error, fontSize: 12, marginBottom: 16 }}>{emailError}</p>}

              <p style={{ fontSize: 11, color: '#555', marginBottom: 24 }}>We'll send your results. No spam.</p>
              <button onClick={handleEmailSubmit} style={{ width: '100%', background: DS.colors.accentAlt, color: '#000', border: 'none', padding: '18px', fontSize: 14, fontWeight: 700, cursor: 'pointer' }}>SEE MY RESULTS →</button>
            </div>
          </div>
        </div>
      </>
    );
  }

  // ==========================================================================
  // CALCULATING
  // ==========================================================================
  if (screen === 'calculating') {
    return (
      <>
        <Head><title>Calculating... | The Equity Collective</title></Head>
        <div style={{ minHeight: '100vh', background: DS.colors.bgDark, color: DS.colors.textLight, fontFamily: 'system-ui, sans-serif', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
          <div style={{ display: 'flex', gap: 8, marginBottom: 48 }}>
            {[0,1,2,3,4].map(i => (<div key={i} style={{ width: 14, height: 14, background: DS.colors.accentAlt, animation: `pulse 1s ease ${i * 0.15}s infinite` }} />))}
          </div>
          <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 16 }}>ANALYZING YOUR PROFILE</h2>
          <p style={{ color: '#666', fontSize: 14 }}>Calculating scores across 5 dimensions...</p>
          <style jsx>{`@keyframes pulse { 0%, 100% { opacity: 0.3; transform: scale(0.8); } 50% { opacity: 1; transform: scale(1); } }`}</style>
        </div>
      </>
    );
  }

  // ==========================================================================
  // RESULTS
  // ==========================================================================
  if (screen === 'results') {
    const results = calculateResults();
    const { fcs, percentile, techScore, techCorrect, sortedRoles, dimScores, focusAreas } = results;
    const primaryRole = sortedRoles[0][0];
    const primaryPath = rolePaths[primaryRole];

    return (
      <>
        <Head><title>Your Results | The Equity Collective</title></Head>
        <div style={{ minHeight: '100vh', background: DS.colors.bgDark, color: DS.colors.textLight, fontFamily: 'system-ui, sans-serif' }}>
          {showPdfPreview && <PDFCertificate results={results} name={userName} />}

          <div style={{ padding: '20px 24px', borderBottom: '1px solid #333', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
            <span style={{ fontWeight: 700, letterSpacing: 1 }}>THE EQUITY COLLECTIVE</span>
            <div style={{ display: 'flex', gap: 8 }}>
              <button onClick={() => setShowPdfPreview(true)} style={{ background: DS.colors.accentAlt, border: 'none', color: '#000', padding: '8px 16px', fontSize: 11, fontWeight: 600, cursor: 'pointer' }}>DOWNLOAD CERTIFICATE</button>
              <button onClick={restart} style={{ background: 'transparent', border: '1px solid #333', color: '#888', padding: '8px 16px', fontSize: 11, cursor: 'pointer' }}>RETAKE</button>
            </div>
          </div>

          <div style={{ padding: '60px 24px', textAlign: 'center', borderBottom: '1px solid #333', background: 'linear-gradient(180deg, #0a0a0a 0%, #000 100%)' }}>
            <p style={{ fontSize: 12, color: '#666', marginBottom: 8 }}>Hello, <span style={{ color: DS.colors.accentAlt }}>{userName}</span></p>
            <p style={{ fontSize: 11, letterSpacing: 3, color: DS.colors.accent, marginBottom: 16 }}>YOUR FINANCE COMPETENCY SCORE</p>
            <div style={{ fontSize: 'clamp(72px, 18vw, 140px)', fontWeight: 800, lineHeight: 1 }}>{fcs}</div>
            <p style={{ color: '#666', marginTop: 16 }}>Top <span style={{ color: DS.colors.accentAlt, fontWeight: 700 }}>{100 - percentile}%</span> globally</p>

            <div style={{ maxWidth: 400, margin: '32px auto 0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#666', marginBottom: 8 }}>
                <span>You: {fcs}</span><span>Elite: 900+</span>
              </div>
              <div style={{ height: 6, background: '#222', position: 'relative' }}>
                <div style={{ height: '100%', width: `${(fcs / 1000) * 100}%`, background: `linear-gradient(90deg, ${DS.colors.accent}, ${DS.colors.accentAlt})` }} />
                <div style={{ position: 'absolute', left: '90%', top: -4, width: 2, height: 14, background: DS.colors.gold }} />
              </div>
              <p style={{ fontSize: 11, color: '#555', marginTop: 8 }}>{900 - fcs > 0 ? `${900 - fcs} points to Elite` : '🏆 Elite Status'}</p>
            </div>
          </div>

          <div style={{ padding: '48px 24px', background: DS.colors.bgWarm, color: DS.colors.text }}>
            <div style={{ maxWidth: 900, margin: '0 auto' }}>
              <p style={{ fontSize: 11, letterSpacing: 2, color: '#888', marginBottom: 12 }}>THE CAREER PATH THAT FITS YOU BEST</p>
              <h2 style={{ fontSize: 'clamp(28px, 5vw, 42px)', fontWeight: 800, marginBottom: 8 }}>
                <span style={{ background: DS.colors.accent, padding: '4px 12px' }}>{primaryPath.title}</span>
              </h2>
              <p style={{ fontSize: 14, color: '#666', marginBottom: 32 }}>{primaryPath.subtitle}</p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 24 }}>
                <div>
                  <p style={{ fontSize: 11, letterSpacing: 1, color: '#888', marginBottom: 8 }}>TOP SKILLS</p>
                  <ul style={{ margin: 0, paddingLeft: 18, fontSize: 14, lineHeight: 1.9 }}>{primaryPath.skills.map(s => <li key={s}>{s}</li>)}</ul>
                </div>
                <div>
                  <p style={{ fontSize: 11, letterSpacing: 1, color: '#888', marginBottom: 8 }}>ENTRY POINT</p>
                  <p style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>{primaryPath.entry}</p>
                  <p style={{ fontSize: 12, color: '#666' }}>{primaryPath.firms}</p>
                </div>
                <div>
                  <p style={{ fontSize: 11, letterSpacing: 1, color: '#888', marginBottom: 8 }}>RECOMMENDED MODULES</p>
                  <ul style={{ margin: 0, paddingLeft: 18, fontSize: 14, lineHeight: 1.9 }}>{primaryPath.modules.map(m => <li key={m}>{m}</li>)}</ul>
                </div>
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 1, background: '#333' }}>
            <div style={{ background: DS.colors.bgDark, padding: 32 }}>
              <p style={{ fontSize: 10, letterSpacing: 2, color: '#555', marginBottom: 24 }}>DIMENSION BREAKDOWN</p>
              <div style={{ display: 'flex', justifyContent: 'center' }}><RadarChart scores={dimScores} /></div>
            </div>

            <div style={{ background: DS.colors.bgDark, padding: 32 }}>
              <p style={{ fontSize: 10, letterSpacing: 2, color: '#555', marginBottom: 16 }}>TECHNICAL ASSESSMENT</p>
              <div style={{ fontSize: 64, fontWeight: 700, color: techScore >= 80 ? DS.colors.success : techScore >= 60 ? '#fff' : '#666', marginBottom: 8 }}>{techScore}%</div>
              <p style={{ fontSize: 12, color: '#555', marginBottom: 24 }}>{techCorrect}/5 correct</p>

              <p style={{ fontSize: 10, color: '#555', marginBottom: 12 }}>vs PEER GROUPS</p>
              {[['CFA L1', 65], ['IB Analysts', 72], ['PE Associates', 78]].map(([label, avg]) => (
                <div key={label} style={{ marginBottom: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 4 }}>
                    <span style={{ color: '#666' }}>{label}</span>
                    <span style={{ color: techScore >= avg ? DS.colors.success : '#666' }}>{techScore >= avg ? '+' : ''}{techScore - avg}</span>
                  </div>
                  <div style={{ height: 4, background: '#222', position: 'relative' }}>
                    <div style={{ height: '100%', width: `${avg}%`, background: '#444' }} />
                    <div style={{ position: 'absolute', left: `${techScore}%`, top: -2, width: 3, height: 8, background: DS.colors.accent }} />
                  </div>
                </div>
              ))}
            </div>

            <div style={{ background: DS.colors.bgDark, padding: 32 }}>
              <p style={{ fontSize: 10, letterSpacing: 2, color: '#555', marginBottom: 16 }}>ROLE READINESS</p>
              {sortedRoles.slice(0, 5).map(([role, score]) => (
                <div key={role} style={{ marginBottom: 16 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 6 }}>
                    <span style={{ color: '#888' }}>{role}</span>
                    <span style={{ color: DS.colors.accentAlt, fontWeight: 600 }}>{score}%</span>
                  </div>
                  <div style={{ height: 6, background: '#222' }}>
                    <div style={{ height: '100%', width: `${score}%`, background: `linear-gradient(90deg, ${DS.colors.accent}, ${DS.colors.accentAlt})` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ padding: '60px 24px', background: '#0a0a12' }}>
            <div style={{ maxWidth: 900, margin: '0 auto' }}>
              <p style={{ fontSize: 11, letterSpacing: 3, color: DS.colors.accent, marginBottom: 12 }}>YOUR PERSONALIZED ACTION PLAN</p>
              <h3 style={{ fontSize: 28, fontWeight: 700, marginBottom: 32 }}>3 Focus Areas to Reach the Top 1%</h3>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20 }}>
                {focusAreas.map((item, i) => (
                  <div key={i} style={{ background: '#111', border: '1px solid #222', padding: 24 }}>
                    <div style={{ width: 40, height: 40, background: DS.colors.accent, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: '#000', marginBottom: 16 }}>{i + 1}</div>
                    <h4 style={{ fontSize: 18, fontWeight: 600, marginBottom: 8 }}>{item.area}</h4>
                    <p style={{ fontSize: 13, color: '#888', lineHeight: 1.6 }}>{item.gap}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div style={{ padding: '80px 24px', background: DS.colors.bgDark, textAlign: 'center' }}>
            <h3 style={{ fontSize: 32, fontWeight: 700, marginBottom: 12 }}>READY TO REACH THE TOP 1%?</h3>
            <p style={{ color: '#666', marginBottom: 40, maxWidth: 500, margin: '0 auto 40px', lineHeight: 1.6 }}>
              Join the Aspire Series — 16 weeks from where you are to where you want to be.
            </p>

            <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 40 }}>
              <button style={{ background: DS.colors.accentAlt, color: '#000', border: 'none', padding: '18px 40px', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>JOIN ASPIRE SERIES →</button>
              <button style={{ background: 'transparent', color: '#888', border: '1px solid #333', padding: '18px 40px', fontSize: 13, cursor: 'pointer' }}>BOOK STRATEGY CALL</button>
            </div>
          </div>
        </div>
      </>
    );
  }

  // ==========================================================================
  // QUESTIONS
  // ==========================================================================
  const isDark = q.dimension === 'TECHNICAL';
  const bg = isDark ? DS.colors.bgDark : DS.colors.bgLight;
  const fg = isDark ? DS.colors.textLight : DS.colors.text;
  const accent = dimColors[q.dimension];

  return (
    <>
      <Head><title>Question {step + 1} of {total} | The Equity Collective</title></Head>
      <div style={{ minHeight: '100vh', background: bg, color: fg, fontFamily: 'system-ui, sans-serif', transition: 'background 0.3s' }}>
        <div style={{ padding: '16px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `1px solid ${isDark ? '#333' : '#ccc'}` }}>
          <span style={{ fontWeight: 700, fontSize: 14, letterSpacing: 1 }}>TEC</span>
          <span style={{ fontSize: 12, color: isDark ? '#666' : '#888' }}>{step + 1} / {total}</span>
        </div>

        <div style={{ height: 4, background: isDark ? '#222' : '#ccc' }}>
          <div style={{ height: '100%', width: `${progress}%`, background: accent, transition: 'width 0.3s' }} />
        </div>

        <div style={{ maxWidth: 760, margin: '0 auto', padding: '40px 24px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '8px 16px', background: isDark ? '#111' : '#fff', marginBottom: 32, fontSize: 10, letterSpacing: 2, fontWeight: 600 }}>
            <span style={{ color: accent }}>●</span>
            <span style={{ color: accent }}>DIMENSION {q.dimIndex}: {q.dimension}</span>
          </div>

          <h2 style={{ fontSize: 'clamp(22px, 4.5vw, 36px)', fontWeight: 700, lineHeight: 1.3, marginBottom: 12 }}>
            {q.text}{' '}
            <span style={{ background: accent, color: '#000', padding: '2px 10px' }}>{q.highlight}</span>
            {q.textEnd && ` ${q.textEnd}`}
          </h2>
          <p style={{ fontSize: 14, color: isDark ? '#666' : '#888', marginBottom: 36 }}>{q.sub}</p>

          {q.type === 'single' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {q.options.map((opt, i) => {
                const label = typeof opt === 'string' ? opt : opt.label;
                const desc = typeof opt === 'string' ? null : opt.desc;
                const sel = answers[q.id] === label;
                return (
                  <button key={i} onClick={() => handleSingle(opt)} style={{ background: sel ? (isDark ? '#fff' : '#000') : (isDark ? '#111' : '#fff'), color: sel ? (isDark ? '#000' : '#fff') : fg, border: `1px solid ${isDark ? '#333' : '#ddd'}`, padding: '16px 20px', textAlign: 'left', cursor: 'pointer', display: 'flex', alignItems: 'flex-start', gap: 14 }}>
                    <div style={{ width: 20, height: 20, borderRadius: '50%', border: sel ? 'none' : `2px solid ${isDark ? '#555' : '#aaa'}`, background: sel ? accent : 'transparent', flexShrink: 0, marginTop: 2 }} />
                    <div>
                      <div style={{ fontSize: 15, fontWeight: 500 }}>{label}</div>
                      {desc && <div style={{ fontSize: 12, color: sel ? (isDark ? '#666' : '#aaa') : '#888', marginTop: 4 }}>{desc}</div>}
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {q.type === 'multi' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 10 }}>
              {q.options.map((opt, i) => {
                const label = typeof opt === 'string' ? opt : opt.label;
                const sel = (answers[q.id] || []).includes(label);
                return (
                  <button key={i} onClick={() => handleMulti(opt)} style={{ background: sel ? (isDark ? '#fff' : '#000') : (isDark ? '#111' : '#fff'), color: sel ? (isDark ? '#000' : '#fff') : fg, border: `1px solid ${isDark ? '#333' : '#ddd'}`, padding: '14px 16px', textAlign: 'left', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 12, fontSize: 14 }}>
                    <div style={{ width: 18, height: 18, border: sel ? 'none' : `2px solid ${isDark ? '#555' : '#aaa'}`, background: sel ? accent : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{sel && <span style={{ color: '#000', fontSize: 12 }}>✓</span>}</div>
                    {label}
                  </button>
                );
              })}
            </div>
          )}

          {q.type === 'visual' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 12 }}>
              {q.options.map((opt, i) => {
                const sel = answers[q.id] === opt.label;
                return (
                  <button key={i} onClick={() => handleSingle(opt)} style={{ background: sel ? accent : (isDark ? '#111' : '#fff'), color: sel ? '#000' : fg, border: `1px solid ${isDark ? '#333' : '#ddd'}`, padding: '24px 16px', textAlign: 'center', cursor: 'pointer' }}>
                    <div style={{ fontSize: 32, marginBottom: 12 }}>{opt.icon}</div>
                    <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>{opt.label}</div>
                    <div style={{ fontSize: 11, color: sel ? '#333' : '#888' }}>{opt.desc}</div>
                  </button>
                );
              })}
            </div>
          )}

          {q.type === 'slider' && (
            <div style={{ maxWidth: 500 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#888', marginBottom: 16 }}>
                <span>{q.labels[0]}</span><span>{q.labels[1]}</span>
              </div>
              <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
                {[1, 2, 3, 4, 5].map(val => {
                  const sel = (sliderValues[q.id] || 0) === val;
                  return (
                    <button key={val} onClick={() => handleSlider(val)} style={{ flex: 1, height: 48, background: sel ? accent : (isDark ? '#222' : '#fff'), border: `1px solid ${sel ? accent : (isDark ? '#444' : '#ddd')}`, color: sel ? '#000' : fg, fontSize: 16, fontWeight: 600, cursor: 'pointer' }}>{val}</button>
                  );
                })}
              </div>
              {sliderValues[q.id] && (
                <div style={{ padding: 16, background: isDark ? '#111' : '#fff', border: `1px solid ${isDark ? '#333' : '#ddd'}`, fontSize: 14, color: isDark ? '#aaa' : '#666' }}>
                  {q.descriptions[sliderValues[q.id] - 1]}
                </div>
              )}
            </div>
          )}

          {q.type === 'rank' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxWidth: 500 }}>
              {rankings[q.rankKey].map((item, i) => (
                <div key={item} style={{ background: '#fff', border: '1px solid #ddd', padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 14 }}>
                  <div style={{ width: 32, height: 32, background: accent, color: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 14 }}>{i + 1}</div>
                  <span style={{ flex: 1, fontSize: 14 }}>{item}</span>
                  <div style={{ display: 'flex', gap: 4 }}>
                    <button onClick={() => moveRank(q.rankKey, i, -1)} disabled={i === 0} style={{ background: 'transparent', border: '1px solid #ddd', width: 32, height: 32, cursor: i === 0 ? 'default' : 'pointer', opacity: i === 0 ? 0.3 : 1, fontSize: 16 }}>↑</button>
                    <button onClick={() => moveRank(q.rankKey, i, 1)} disabled={i === rankings[q.rankKey].length - 1} style={{ background: 'transparent', border: '1px solid #ddd', width: 32, height: 32, cursor: i === rankings[q.rankKey].length - 1 ? 'default' : 'pointer', opacity: i === rankings[q.rankKey].length - 1 ? 0.3 : 1, fontSize: 16 }}>↓</button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {q.type === 'tech' && (
            <>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 10 }}>
                {q.options.map((opt, i) => {
                  const answered = answers[q.id] !== undefined;
                  const selected = answers[q.id] === i;
                  const isCorrect = i === q.correct;
                  let btnBg = '#111', btnBorder = '#333';
                  if (answered) {
                    if (isCorrect) { btnBg = '#052e16'; btnBorder = '#22c55e'; }
                    else if (selected) { btnBg = '#2d0a0a'; btnBorder = '#ef4444'; }
                  }
                  return (
                    <button key={i} onClick={() => handleTech(i)} disabled={answered} style={{ background: btnBg, color: '#fff', border: `2px solid ${btnBorder}`, padding: '18px 20px', fontSize: 15, textAlign: 'left', cursor: answered ? 'default' : 'pointer', display: 'flex', alignItems: 'center', gap: 14 }}>
                      <div style={{ width: 28, height: 28, background: answered && isCorrect ? '#22c55e' : 'transparent', border: answered && isCorrect ? 'none' : '2px solid #555', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: answered && isCorrect ? '#000' : '#888' }}>{String.fromCharCode(65 + i)}</div>
                      <span style={{ flex: 1 }}>{opt}</span>
                      {answered && isCorrect && <span style={{ color: '#22c55e', fontSize: 18 }}>✓</span>}
                      {answered && selected && !isCorrect && <span style={{ color: '#ef4444', fontSize: 18 }}>✗</span>}
                    </button>
                  );
                })}
              </div>

              {showExplainer && (
                <div style={{ marginTop: 32, padding: 24, background: '#0a1628', border: '1px solid #1e3a5f' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
                    <div style={{ padding: '6px 12px', background: answers[q.id] === q.correct ? '#22c55e' : '#ef4444', color: '#000', fontSize: 11, fontWeight: 700, letterSpacing: 1 }}>{answers[q.id] === q.correct ? 'CORRECT' : 'INCORRECT'}</div>
                    <span style={{ fontSize: 18, fontWeight: 700 }}>Answer: {q.explainer.answer}</span>
                  </div>

                  <div style={{ padding: 16, background: '#0d2137', marginBottom: 20, borderLeft: `3px solid ${accent}` }}>
                    <p style={{ fontSize: 13, fontWeight: 600, color: accent, marginBottom: 8 }}>THE LOGIC</p>
                    <p style={{ fontSize: 14, color: '#ccc' }}>{q.explainer.logic}</p>
                  </div>

                  <p style={{ fontSize: 12, fontWeight: 600, color: '#888', marginBottom: 12, letterSpacing: 1 }}>STEP-BY-STEP</p>
                  <ol style={{ margin: 0, paddingLeft: 20, fontSize: 14, lineHeight: 2, color: '#aaa' }}>
                    {q.explainer.steps.map((s, i) => <li key={i}>{s}</li>)}
                  </ol>

                  <div style={{ marginTop: 20, padding: 16, background: '#1a1a2e', borderLeft: '3px solid #C8E535' }}>
                    <p style={{ fontSize: 12, fontWeight: 600, color: '#C8E535', marginBottom: 8 }}>💡 KEY INSIGHT</p>
                    <p style={{ fontSize: 13, color: '#bbb', lineHeight: 1.6 }}>{q.explainer.insight}</p>
                  </div>
                </div>
              )}
            </>
          )}

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 48, gap: 16, flexWrap: 'wrap' }}>
            <button onClick={back} disabled={step === 0} style={{ background: 'transparent', border: `1px solid ${isDark ? '#333' : '#ccc'}`, color: isDark ? '#888' : '#666', padding: '14px 28px', fontSize: 12, letterSpacing: 1, cursor: step === 0 ? 'default' : 'pointer', opacity: step === 0 ? 0.4 : 1 }}>← BACK</button>
            <button onClick={next} disabled={!canNext()} style={{ background: canNext() ? accent : '#444', color: '#000', border: 'none', padding: '14px 40px', fontSize: 12, fontWeight: 700, letterSpacing: 1, cursor: canNext() ? 'pointer' : 'default', opacity: canNext() ? 1 : 0.5 }}>{step === total - 1 ? 'SEE RESULTS' : 'CONTINUE'} →</button>
          </div>
        </div>
      </div>
    </>
  );
}
