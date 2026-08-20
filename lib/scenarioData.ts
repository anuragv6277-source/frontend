import {
  DisruptionMode,
  ShipmentDetails,
  VesselVoyageDetails,
  CostBusinessParameters,
  DecisionConstraints,
  DisruptionDetails,
  RouteDetail,
  AlternativeRoute,
  AgentAnalysisStep,
  DecisionFactor,
  ConstraintCheck,
  RecommendationDecision,
  Predictions,
  AnalysisResult
} from './types'

export type {
  DisruptionMode,
  ShipmentDetails,
  VesselVoyageDetails,
  CostBusinessParameters,
  DecisionConstraints,
  DisruptionDetails,
  RouteDetail,
  AlternativeRoute,
  AgentAnalysisStep,
  DecisionFactor,
  ConstraintCheck,
  RecommendationDecision,
  Predictions,
  AnalysisResult
}

export const mockLiveDisruption: DisruptionDetails = {
  mode: 'LIVE',
  type: 'CYCLONE ANOMALY',
  severity: 'High',
  probability: 82,
  confidence: 91,
  affectedArea: 'YOKOHAMA MARITIME CORRIDOR',
  windSpeed: 52,
  waveHeight: 4.8,
  swellHeight: 4.8,
  status: 'Cyclonic Category 3',
  sources: ['OPEN-METEO RADAR', 'AIS STREAM', 'YOKOHAMA PORT EDI'],
  lastUpdated: '32 seconds ago'
};

export const getBaseMockAnalysisResult = (): AnalysisResult => ({
  id: 'SC-' + Math.floor(100000 + Math.random() * 900000),
  createdAt: new Date().toISOString(),
  disruption: mockLiveDisruption,
  currentRoute: {
    id: 'route_current',
    title: 'CONTINUE CURRENT ROUTE',
    path: ['Jawaharlal Nehru Port (Mumbai)', 'Port of Yokohama'],
    distance: 5000,
    eta: 'Nov 26, 14:00 (+6.1d slip)',
    delay: 6.1,
    cost: 820000,
    risk: 'HIGH',
    stockout: 'YES'
  },
  alternativeRoutes: [
    {
      id: 'route_alt_1',
      title: 'DIVERT TO KOBE',
      path: ['Jawaharlal Nehru Port (Mumbai)', 'Port of Kobe', 'Port of Yokohama'],
      distance: 5180,
      eta: 'Nov 22, 08:00 (+1.8d slip)',
      delay: 1.8,
      cost: 540000,
      risk: 'LOW',
      stockout: 'NO',
      isRecommended: true
    },
    {
      id: 'route_alt_2',
      title: 'WAIT AT ANCHOR',
      path: ['Jawaharlal Nehru Port (Mumbai)', 'East China Sea Anchor Zone', 'Port of Yokohama'],
      distance: 5000,
      eta: 'Nov 25, 12:00 (+4.5d slip)',
      delay: 4.5,
      cost: 310000,
      risk: 'MEDIUM',
      stockout: 'POSSIBLE'
    }
  ],
  structuredAlternatives: [
    {
      routeId: 'route_alt_1',
      name: 'DIVERT TO KOBE',
      waypoints: ['Mumbai (BOM)', 'Kobe (UKB)', 'Yokohama (YOK)'],
      distanceNm: 5180,
      expectedDelayDays: 1.8,
      additionalCostInr: 540000,
      riskLevel: 'LOW',
      stockoutRisk: 'NO',
      lossAvoidedInr: 2130000,
      score: 0.92,
      isRecommended: true,
      description: 'Bypasses the cyclone core via southern waters into Kobe harbor. Low dwell (8h) and eliminates factory stockout risk.'
    },
    {
      routeId: 'route_alt_2',
      name: 'WAIT AT ANCHOR (EAST CHINA SEA)',
      waypoints: ['Mumbai (BOM)', 'Anchor Zone B-4', 'Yokohama (YOK)'],
      distanceNm: 5000,
      expectedDelayDays: 4.5,
      additionalCostInr: 310000,
      riskLevel: 'MEDIUM',
      stockoutRisk: 'POSSIBLE',
      lossAvoidedInr: 850000,
      score: 0.68,
      isRecommended: false,
      description: 'Holds vessel in safe anchorage until storm clears. Lower fuel burn but increases delay penalty and partial stockout probability.'
    },
    {
      routeId: 'route_current',
      name: 'CONTINUE CURRENT TRAJECTORY',
      waypoints: ['Mumbai (BOM)', 'Yokohama (YOK) direct'],
      distanceNm: 5000,
      expectedDelayDays: 6.1,
      additionalCostInr: 820000,
      riskLevel: 'HIGH',
      stockoutRisk: 'YES',
      lossAvoidedInr: 0,
      score: 0.31,
      isRecommended: false,
      description: 'Direct route directly intersects Category 3 cyclone. Severe swell, terminal closure in Yokohama, and critical stockout.'
    }
  ],
  predictions: {
    shipmentDisruptionProbability: 82,
    etaSlip: 4.2,
    portCongestion: [
      { port: 'Yokohama', dwellTime: '31h (74% capacity)', status: 'High Congestion' },
      { port: 'Kobe', dwellTime: '8h (38% capacity)', status: 'Optimal Flow' }
    ],
    inventoryImpact: 'Stockout inevitable on current route (₹21.3L business exposure avoided)'
  },
  // 8-Agent Decision Reasoning Chain
  agentAnalysis: [
    {
      agentId: 'AGT-01',
      agentName: 'Risk Detection Agent',
      input: 'Live Satellite AIS stream + Open-Meteo Marine Radar radar',
      result: 'Category 3 cyclone anomaly detected along Yokohama transit corridor (Wave 4.8m, Wind 52 km/h).',
      impact: 'Flagged current corridor as HIGH RISK zone.',
      confidence: 96,
      modelType: 'Telemetry API + LLM Parser'
    },
    {
      agentId: 'AGT-02',
      agentName: 'Shipment Disruption Predictor',
      input: 'Corridor vector + Vessel speed (18.2 kn) + Swell severity',
      result: '82% Disruption Probability computed on planned route.',
      impact: 'Triggered recovery protocol (Exceeded 60% threshold).',
      confidence: 91,
      modelType: 'XGBoost ML Classifier'
    },
    {
      agentId: 'AGT-03',
      agentName: 'ETA Delay Predictor',
      input: 'Weather impact curves + historic vessel resistance matrix',
      result: 'Current route: +6.1 days delay | Kobe diversion: +1.8 days delay.',
      impact: 'Identified 4.3-day schedule advantage via Kobe.',
      confidence: 89,
      modelType: 'LightGBM ML Regressor'
    },
    {
      agentId: 'AGT-04',
      agentName: 'Port Congestion Agent',
      input: 'Berth dwell velocity & crane queues at Yokohama vs Kobe',
      result: 'Yokohama dwell 31h (74% capacity) | Kobe dwell 8h (38% capacity).',
      impact: 'Confirmed Kobe has immediate berth availability.',
      confidence: 93,
      modelType: 'RandomForest ML Regressor'
    },
    {
      agentId: 'AGT-05',
      agentName: 'Inventory Impact Agent',
      input: 'SKU-001 (Automotive ECU) buffer stock (245 units) vs daily factory demand',
      result: 'Current route causes complete stockout on Day 4. Kobe diversion arrives safely on Day 2.',
      impact: 'Eliminated ₹21.3L automotive line shutdown risk.',
      confidence: 95,
      modelType: 'Trained Stockout Forecaster'
    },
    {
      agentId: 'AGT-06',
      agentName: 'Cost & Financial Exposure',
      input: 'Bunker fuel differential + Demurrage penalties + Emergency transport',
      result: 'Kobe route adds ₹5.4L fuel/port cost, remaining well within ₹10.0L budget limit.',
      impact: 'Validated economic feasibility and net ₹21.3L savings.',
      confidence: 98,
      modelType: 'Loss Computation Engine'
    },
    {
      agentId: 'AGT-07',
      agentName: 'Route Optimization Agent',
      input: 'Multi-objective trade-off: min(Cost, Delay, Risk, Stockout) with hard constraints',
      result: 'Optimal Pareto solution: DIVERT TO KOBE (Score 0.92 vs 0.68 Anchor vs 0.31 Current).',
      impact: 'Selected Kobe route as best overall trade-off.',
      confidence: 94,
      modelType: 'Google OR-Tools CP-SAT'
    },
    {
      agentId: 'AGT-08',
      agentName: 'Final Supervisor Recommendation',
      input: 'Consolidated agent outputs + HITL validation rules',
      result: 'DIVERT TO KOBE auto-approved. Port Notice drafted for Harbor Master.',
      impact: 'Execution-ready protocol generated.',
      confidence: 97,
      modelType: 'Multi-Agent Orchestrator'
    }
  ],
  decisionEvidence: [
    {
      id: 'agent_1',
      agentName: 'RISK DETECTION AGENT',
      summary: 'Severe cyclonic anomaly detected near current corridor.',
      details: [
        { label: 'Corridor Status', value: 'HIGH RISK' },
        { label: 'Wave Swell', value: '4.8 meters' },
        { label: 'Wind Velocity', value: '52 km/h' }
      ],
      source: 'OPEN-METEO / AIS'
    },
    {
      id: 'agent_2',
      agentName: 'SHIPMENT DISRUPTION PREDICTOR',
      summary: 'Severe weather intersection calculated for planned trajectory.',
      details: [
        { label: 'Disruption Probability', value: '82%' },
        { label: 'Model Confidence', value: '91%' }
      ]
    },
    {
      id: 'agent_3',
      agentName: 'ETA PREDICTION AGENT',
      summary: 'Weather delays modeled for all feasible recovery corridors.',
      details: [
        { label: 'Current Route Delay', value: '+6.1 days' },
        { label: 'Kobe Diversion Delay', value: '+1.8 days' }
      ]
    },
    {
      id: 'agent_4',
      agentName: 'PORT CONGESTION AGENT',
      summary: 'Dwell time estimates factoring redirected vessel traffic.',
      details: [
        { label: 'Port of Yokohama', value: '31h dwell (High load)' },
        { label: 'Port of Kobe', value: '8h dwell (Optimal flow)' }
      ]
    },
    {
      id: 'agent_5',
      agentName: 'INVENTORY IMPACT AGENT',
      summary: 'Downstream SKU-001 depletion forecast at destination factory.',
      details: [
        { label: 'Current Route Impact', value: 'Critical Stockout (Day 4)' },
        { label: 'Kobe Diversion Impact', value: 'Stockout Avoided (Buffer Intact)' }
      ]
    },
    {
      id: 'agent_6',
      agentName: 'COST & RISK ENGINE',
      summary: 'Alternative route remains within configured ₹10.0L budget limit.',
      details: [
        { label: 'Additional Cost', value: '₹5.4L (Fuel & Handling)' },
        { label: 'Net Loss Avoided', value: '₹21.3L' }
      ]
    },
    {
      id: 'agent_7',
      agentName: 'ROUTE OPTIMIZATION AGENT (OR-TOOLS)',
      summary: 'Kobe diversion selected by CP-SAT solver as the highest-scoring Pareto recovery path.',
      details: [
        { label: 'Optimization Criteria', value: 'Cost, Time, Risk, Stockout' },
        { label: 'Solver Score', value: '0.92 / 1.00' }
      ]
    }
  ],
  decisionFactors: [
    { category: 'WEATHER RISK', metric: 'Category 3 Cyclone (4.8m Swell)', severity: 'CRITICAL', description: 'Current path directly crosses high-seas storm center.' },
    { category: 'ETA IMPACT', metric: '+1.8 Days vs +6.1 Days', severity: 'MEDIUM', description: 'Diversion recovers 4.3 days compared to direct transit.' },
    { category: 'PORT CONGESTION', metric: 'Kobe 8h Dwell (38% Load)', severity: 'SAFE', description: 'Kobe has available crane capacity; Yokohama is congested.' },
    { category: 'ADDITIONAL COST', metric: '₹5.4L Incurred', severity: 'SAFE', description: 'Additional fuel and berth costs remain within ₹10.0L budget.' },
    { category: 'INVENTORY IMPACT', metric: 'Stockout Eliminated', severity: 'SAFE', description: 'Maintains SKU-001 safety buffer for assembly plant.' },
    { category: 'BUSINESS CONSTRAINTS', metric: 'All 6 Limits Satisfied', severity: 'SAFE', description: 'Complies with delay, budget, port, and vessel constraints.' }
  ],
  constraintsCheck: [
    { id: 'c1', label: 'Maximum additional budget', satisfied: true, limitValue: '₹10.0L max', actualValue: '₹5.4L incurred' },
    { id: 'c2', label: 'Maximum acceptable delay', satisfied: true, limitValue: '2.0 days max', actualValue: '1.8 days delay' },
    { id: 'c3', label: 'Risk tolerance threshold', satisfied: true, limitValue: 'Low/Moderate', actualValue: 'Low risk path' },
    { id: 'c4', label: 'Delivery deadline adherence', satisfied: true, limitValue: 'Nov 24 target', actualValue: 'Nov 22 arrival' },
    { id: 'c5', label: 'Vessel draft & size restrictions', satisfied: true, limitValue: '14.5m draft max', actualValue: '13.2m actual draft' },
    { id: 'c6', label: 'Port hazardous berthing clearance', satisfied: true, limitValue: 'Class-A Verified', actualValue: 'Kobe authorized' }
  ],
  simulations: [
    { name: 'Cost Variance (Monte Carlo)', outcome: 'Within ₹10L Budget', confidencePercent: 96 },
    { name: 'Delay Variance (Monte Carlo)', outcome: '1.8d ± 0.3d Arrival', confidencePercent: 91 },
    { name: 'Terminal Dwell Stress Test', outcome: 'Under 10h Berth Queue', confidencePercent: 94 }
  ],
  recommendation: {
    routeId: 'route_alt_1',
    routeTitle: 'DIVERT TO KOBE',
    confidence: 91,
    expectedDelay: 1.8,
    additionalCost: 540000,
    risk: 'LOW',
    lossAvoided: 2130000,
    executionProtocol: 'EDI-214 Berth Reservation & AIS Course Correction to 065°',
    reason: [
      'Kobe bypasses the Category 3 cyclone core in the northern corridor.',
      'Reduces expected schedule slip from 6.1 days to 1.8 days.',
      'Remains within the configured ₹10.0L budget limit (₹5.4L actual).',
      'Eliminates downstream SKU-001 stockout, mitigating ₹21.3L factory stoppage exposure.'
    ]
  },
  dataSources: ['AIS MarineTraffic Stream', 'Open-Meteo Radar', 'Port Authority EDI', 'XGBoost & LightGBM ML', 'OR-Tools CP-SAT Solver', 'Monte Carlo Digital Twin']
});

export const mockAnalysisResult = getBaseMockAnalysisResult();

const STORAGE_KEY = 'flowforge_scenarios_history';

export const saveScenarioResult = (result: AnalysisResult) => {
  if (typeof window === 'undefined') return;
  const history = getScenarioHistory();
  const existingIdx = history.findIndex(h => h.id === result.id);
  if (existingIdx >= 0) {
    history[existingIdx] = result;
  } else {
    history.unshift(result);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
};

export const getScenarioHistory = (): AnalysisResult[] => {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      console.error('Failed to parse scenario history', e);
    }
  }
  
  const seedScenario = getBaseMockAnalysisResult();
  seedScenario.id = 'SC-892104';
  seedScenario.createdAt = new Date(Date.now() - 86400000).toISOString();
  seedScenario.disruption.type = 'CYCLONE ANOMALY';
  seedScenario.disruption.affectedArea = 'YOKOHAMA MARITIME CORRIDOR';
  seedScenario.disruption.probability = 82;
  seedScenario.recommendation.routeTitle = 'DIVERT TO KOBE';
  seedScenario.recommendation.lossAvoided = 2130000;

  const pastScenario = getBaseMockAnalysisResult();
  pastScenario.id = 'SC-741920';
  pastScenario.createdAt = new Date(Date.now() - 86400000 * 3).toISOString();
  pastScenario.disruption.type = 'PORT CONGESTION';
  pastScenario.disruption.affectedArea = 'PORT OF LOS ANGELES';
  pastScenario.disruption.probability = 95;
  pastScenario.recommendation.routeTitle = 'DIVERT TO LONG BEACH';
  pastScenario.recommendation.lossAvoided = 3400000;
  pastScenario.currentRoute.path = ['Shanghai', 'Los Angeles'];
  pastScenario.currentRoute.delay = 8.5;
  
  const initialList = [seedScenario, pastScenario];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialList));
  return initialList;
};

export const getScenarioById = (id: string): AnalysisResult | null => {
  if (typeof window === 'undefined') return null;
  const history = getScenarioHistory();
  return history.find(s => s.id === id) || null;
};
