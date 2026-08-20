import { 
  InventoryItem, 
  ShipmentItem, 
  SupplierItem, 
  AutomationRule, 
  IntegrationItem,
  DecisionAgent 
} from './types'

export type { 
  InventoryItem, 
  ShipmentItem, 
  SupplierItem, 
  AutomationRule, 
  IntegrationItem,
  DecisionAgent 
}

export interface UserAccessItem {
  id: string
  name: string
  email: string
  role: 'System Administrator' | 'Logistics Officer' | 'Port Manager' | 'Inventory Analyst'
  department: string
  hitlApprovalLimit: string
  status: 'Active' | 'Offline'
}

export const initialInventory: InventoryItem[] = [
  { 
    sku: 'SKU-001', 
    productName: 'Automotive Engine ECU Module', 
    category: 'Automotive', 
    location: 'Yokohama Marine Terminal (Whse 4B)', 
    quantity: 245, 
    reorderPoint: 50, 
    unitCost: 1420, 
    status: 'In Stock',
    updatedAt: '2026-08-20T10:30:00Z',
    stock: 245,
    warehouse: 'Yokohama Marine Terminal'
  },
  { 
    sku: 'SKU-002', 
    productName: 'Lithium Iron Battery Pack 48V', 
    category: 'Energy', 
    location: 'Mumbai JNPT Port Buffer (Bay 12)', 
    quantity: 89, 
    reorderPoint: 100, 
    unitCost: 850, 
    status: 'Low Stock',
    updatedAt: '2026-08-20T09:15:00Z',
    stock: 89,
    warehouse: 'Mumbai JNPT Port Buffer'
  },
  { 
    sku: 'SKU-003', 
    productName: 'Solid State Drive 2TB PCIe Gen5', 
    category: 'Electronics', 
    location: 'Singapore Tuas Hub (Zone C)', 
    quantity: 1240, 
    reorderPoint: 200, 
    unitCost: 110, 
    status: 'In Stock',
    updatedAt: '2026-08-20T11:00:00Z',
    stock: 1240,
    warehouse: 'Singapore Tuas Hub'
  },
  { 
    sku: 'SKU-004', 
    productName: 'Marine Turbine Bearing Assembly', 
    category: 'Machinery', 
    location: 'Antwerp Port Logistics Center (Hangar 2)', 
    quantity: 14, 
    reorderPoint: 25, 
    unitCost: 3400, 
    status: 'Low Stock',
    updatedAt: '2026-08-20T08:45:00Z',
    stock: 14,
    warehouse: 'Antwerp Port Logistics Center'
  },
  { 
    sku: 'SKU-005', 
    productName: 'Pharmaceutical Cold-Chain Vaccines', 
    category: 'Pharma', 
    location: 'Rotterdam Gateway Depot (Cryo Vault 1)', 
    quantity: 0, 
    reorderPoint: 80, 
    unitCost: 920, 
    status: 'Stockout',
    updatedAt: '2026-08-20T07:20:00Z',
    stock: 0,
    warehouse: 'Rotterdam Gateway Depot'
  },
  { 
    sku: 'SKU-006', 
    productName: 'Hydraulic Steering Pump', 
    category: 'Automotive', 
    location: 'Mumbai JNPT Port Buffer (Bay 04)', 
    quantity: 412, 
    reorderPoint: 80, 
    unitCost: 360, 
    status: 'In Stock',
    updatedAt: '2026-08-20T11:45:00Z',
    stock: 412,
    warehouse: 'Mumbai JNPT Port Buffer'
  },
]

export const initialShipments: ShipmentItem[] = [
  { 
    id: 'SH-2048', 
    trackingId: 'TRK-2026-001', 
    vesselName: 'MV Tokyo Express', 
    vesselType: 'Ultra Large Container Vessel (ULCV)',
    origin: 'Jawaharlal Nehru Port (Mumbai, IN)', 
    destination: 'Port of Yokohama (JP)', 
    eta: 'Nov 22, 2026 14:00 UTC', 
    speedKnots: 18.2, 
    capacityTeu: 4200, 
    status: 'On Schedule', 
    disruptionProbability: 24,
    riskLevel: 'LOW',
    cargoValue: 42000000,
    cargoDescription: 'Automotive Parts & Assemblies',
    lastUpdated: 'Just now (AIS Stream)',
    vessel: 'MV Tokyo Express',
    speed: '18.2 kn',
    containers: 4200,
    riskFactor: 24
  },
  { 
    id: 'SH-2049', 
    trackingId: 'TRK-2026-002', 
    vesselName: 'CSCL Globe Supermax', 
    vesselType: 'Post-Panamax Container Ship',
    origin: 'Port of Yokohama (JP)', 
    destination: 'Port of Antwerp (BE)', 
    eta: 'Nov 26, 2026 (+4.2d delay)', 
    speedKnots: 14.1, 
    capacityTeu: 3800, 
    status: 'At Risk', 
    disruptionProbability: 82,
    riskLevel: 'HIGH',
    cargoValue: 58000000,
    cargoDescription: 'Consumer Electronics & Semi-finished Components',
    lastUpdated: '32s ago (AIS Stream)',
    vessel: 'CSCL Globe Supermax',
    speed: '14.1 kn',
    containers: 3800,
    riskFactor: 82
  },
  { 
    id: 'SH-2050', 
    trackingId: 'TRK-2026-003', 
    vesselName: 'Maersk Mc-Kinney', 
    vesselType: 'Triple-E Class Carrier',
    origin: 'Singapore Tuas Port (SG)', 
    destination: 'Rotterdam Gateway (NL)', 
    eta: 'Nov 28, 2026 09:30 UTC', 
    speedKnots: 19.5, 
    capacityTeu: 5100, 
    status: 'On Schedule', 
    disruptionProbability: 12,
    riskLevel: 'LOW',
    cargoValue: 34000000,
    cargoDescription: 'Medical Supplies & Cold-chain Consumables',
    lastUpdated: '1 min ago (AIS Stream)',
    vessel: 'Maersk Mc-Kinney',
    speed: '19.5 kn',
    containers: 5100,
    riskFactor: 12
  },
  { 
    id: 'SH-2051', 
    trackingId: 'TRK-2026-004', 
    vesselName: 'CMA CGM Jacques Saadé', 
    vesselType: 'LNG-Powered Megamax-24',
    origin: 'Port of Shanghai (CN)', 
    destination: 'Los Angeles (US)', 
    eta: 'Dec 02, 2026 (+2.1d delay)', 
    speedKnots: 12.8, 
    capacityTeu: 6200, 
    status: 'Delayed', 
    disruptionProbability: 68,
    riskLevel: 'MEDIUM',
    cargoValue: 71000000,
    cargoDescription: 'Industrial Machinery & Renewable Inverters',
    lastUpdated: '4 mins ago (AIS Stream)',
    vessel: 'CMA CGM Jacques Saadé',
    speed: '12.8 kn',
    containers: 6200,
    riskFactor: 68
  },
]

export const initialSuppliers: SupplierItem[] = [
  { id: 'SUP-01', name: 'Global Electronics Industrial Ltd', category: 'Semiconductor & Electronics', rating: 4.9, onTimeDeliveryRate: 97.4, activeOrders: 18, location: 'Shenzhen / Tokyo', status: 'Active', complianceScore: 99 },
  { id: 'SUP-02', name: 'Nippon Steel & Marine Logistics', category: 'Heavy Industrial', rating: 4.7, onTimeDeliveryRate: 94.2, activeOrders: 12, location: 'Yokohama, Japan', status: 'Active', complianceScore: 96 },
  { id: 'SUP-03', name: 'Bharat Logistics & Transshipment', category: 'Maritime Freight', rating: 4.8, onTimeDeliveryRate: 98.1, activeOrders: 24, location: 'Mumbai, India', status: 'Active', complianceScore: 98 },
  { id: 'SUP-04', name: 'Antwerp Port Handling B.V.', category: 'Terminal Services', rating: 4.2, onTimeDeliveryRate: 86.5, activeOrders: 7, location: 'Antwerp, Belgium', status: 'Under Review', complianceScore: 84 },
]

export const initialUsers: UserAccessItem[] = [
  { id: 'USR-01', name: 'Robert Williams', email: 'robert.w@flowforge.internal', role: 'System Administrator', department: 'Enterprise Security & IT', hitlApprovalLimit: '$500,000 USD', status: 'Active' },
  { id: 'USR-02', name: 'Emily Johnson', email: 'emily.j@flowforge.internal', role: 'Logistics Officer', department: 'Maritime Operations (Asia-Pac)', hitlApprovalLimit: '$150,000 USD', status: 'Active' },
  { id: 'USR-03', name: 'Alexandre Mercier', email: 'alex.m@flowforge.internal', role: 'Port Manager', department: 'Harbor Control & Terminal', hitlApprovalLimit: '$250,000 USD', status: 'Active' },
  { id: 'USR-04', name: 'Sarah Chen', email: 'sarah.c@flowforge.internal', role: 'Inventory Analyst', department: 'Global Demand Planning', hitlApprovalLimit: '$50,000 USD', status: 'Active' },
]

export const initialAutomations: AutomationRule[] = [
  { 
    id: 'AUT-01', 
    name: 'Automated Storm Reroute Evaluation', 
    triggerCondition: 'Wave Height > 2.5m OR Wind Speed > 45 km/h', 
    action: 'Trigger OR-Tools CP-SAT Solver for 3 feasible recovery corridors', 
    agentId: 'AGT-07-OPTIMIZER', 
    enabled: true, 
    hitlRequired: false,
    lastExecution: '12 min ago',
    executionStatus: 'SUCCESS',
    successRatePercent: 100,
    title: 'Automated Storm Reroute Evaluation',
    trigger: 'Wave Height > 2.5m OR Wind > 45km/h',
    agent: 'Route Optimization Agent (OR-Tools)',
    lastRun: '12 min ago'
  },
  { 
    id: 'AUT-02', 
    name: 'Critical Port Congestion Alert & Harbor Dispatch', 
    triggerCondition: 'Dwell Time > 24 Hours at Destination Port', 
    action: 'Draft IMO Port Notice and Notify Harbor Master via EDI/SMTP', 
    agentId: 'AGT-04-PORT', 
    enabled: true, 
    hitlRequired: true,
    lastExecution: '45 min ago',
    executionStatus: 'PENDING_APPROVAL',
    successRatePercent: 96,
    title: 'Critical Port Congestion Alert & Harbor Dispatch',
    trigger: 'Dwell Time > 24 Hours at Destination Port',
    actionOld: 'Draft IMO Port Notice and Notify Harbor Master',
    agent: 'Port Congestion + Reporter Agent',
    lastRun: '45 min ago'
  },
  { 
    id: 'AUT-03', 
    name: 'Stockout Protective Hold Trigger', 
    triggerCondition: 'Predicted Destination Buffer Stockout < 7 Days', 
    action: 'Reserve Priority Berth Slot & Auto-Authorize Expedited Handling', 
    agentId: 'AGT-05-INVENTORY', 
    enabled: true, 
    hitlRequired: false,
    lastExecution: '2 hours ago',
    executionStatus: 'SUCCESS',
    successRatePercent: 98,
    title: 'Stockout Protective Hold Trigger',
    trigger: 'Predicted Hub Stockout < 7 Days',
    actionOld: 'Reserve Container Priority & Auto-Authorize Expedited Berth',
    agent: 'Inventory Impact Agent',
    lastRun: '2 hours ago'
  },
  { 
    id: 'AUT-04', 
    name: 'Financial Breach Escalation Gate', 
    triggerCondition: 'Demurrage / Delay Exposure > $25,000 USD (₹20L)', 
    action: 'Freeze Autonomous Execution and Request Senior Supervisor Sign-off', 
    agentId: 'AGT-09-SUPERVISOR', 
    enabled: true, 
    hitlRequired: true,
    lastExecution: 'Yesterday',
    executionStatus: 'SUCCESS',
    successRatePercent: 100,
    title: 'Human-in-the-Loop Financial Breach Escalation',
    trigger: 'Demurrage / Fuel Exposure > $25,000 USD',
    actionOld: 'Freeze Plan & Request One-Click Supervisor Sign-off',
    agent: 'Supervisor / Orchestrator Agent',
    lastRun: 'Yesterday'
  },
]

export const initialIntegrations: IntegrationItem[] = [
  { 
    id: 'INT-01', 
    name: 'AIS MarineTraffic Stream API', 
    type: 'Satellite GPS Telemetry', 
    connectorType: 'STREAM',
    status: 'Connected', 
    lastSync: 'Live (sub-second)', 
    latency: '42ms',
    description: 'High-frequency Class-A satellite AIS transponder tracking and voyage position streaming.'
  },
  { 
    id: 'INT-02', 
    name: 'Open-Meteo Global Marine Radar', 
    type: 'Meteorological Radar & Swell Model', 
    connectorType: 'REST',
    status: 'Connected', 
    lastSync: '2 min ago', 
    latency: '88ms',
    description: 'Hourly sea-swell, wind gust, storm trajectory, and atmospheric pressure forecasting.'
  },
  { 
    id: 'INT-03', 
    name: 'SAP S/4HANA Supply Chain ERP', 
    type: 'Enterprise Resource Planning', 
    connectorType: 'REST',
    status: 'Connected', 
    lastSync: '5 min ago', 
    latency: '120ms',
    description: 'BOM material requirements, safety stock levels, and purchase order tracking.'
  },
  { 
    id: 'INT-04', 
    name: 'PostgreSQL Database (SQLAlchemy 2.0)', 
    type: 'Relational Operations Schema', 
    connectorType: 'DATABASE',
    status: 'Connected', 
    lastSync: 'Live (4ms)', 
    latency: '4ms',
    description: 'ACID-compliant storage for voyage telemetry, historical disruption logs, and decisions.'
  },
  { 
    id: 'INT-05', 
    name: 'Port Authority Harbor EDI Connector', 
    type: 'Customs & Dwell Clearance Protocol', 
    connectorType: 'EDI',
    status: 'Syncing', 
    lastSync: '14 min ago', 
    latency: '310ms',
    description: 'Electronic Data Interchange for berthing authorizations, crane schedules, and demurrage.'
  },
]

export const initialDecisionAgents: DecisionAgent[] = [
  {
    id: 'AGT-01',
    stepNumber: '01',
    name: 'Live Risk Detection Agent',
    category: 'API Stream + LLM Parser',
    model: 'Open-Meteo V2 + AIS MarineTraffic Stream',
    status: 'ACTIVE',
    input: 'Satellite AIS GPS stream + 7-day Marine Radar swell forecast',
    output: 'Severe cyclone anomaly detected across Yokohama maritime corridor (Wave 4.8m, Wind 52 km/h).',
    timestamp: 'Just now',
    confidencePercent: 96,
    executionTimeMs: 38
  },
  {
    id: 'AGT-02',
    stepNumber: '02',
    name: 'Shipment Disruption Predictor',
    category: 'Trained Machine Learning (XGBoost)',
    model: 'XGBoost Classification (Accuracy 94.2%)',
    status: 'CRITICAL',
    input: 'Corridor vector + Vessel speed (18.2 kn) + Swell severity',
    output: 'Disruption Probability computed at 82% (Critical risk threshold breached).',
    timestamp: 'Just now',
    confidencePercent: 91,
    executionTimeMs: 42
  },
  {
    id: 'AGT-03',
    stepNumber: '03',
    name: 'ETA Delay Predictor',
    category: 'Trained Machine Learning (LightGBM)',
    model: 'LightGBM Regression Engine',
    status: 'ACTIVE',
    input: 'Current trajectory vs storm displacement matrix',
    output: 'Planned arrival slip: +6.1 days on primary route; +1.8 days via Kobe diversion.',
    timestamp: 'Just now',
    confidencePercent: 89,
    executionTimeMs: 51
  },
  {
    id: 'AGT-04',
    stepNumber: '04',
    name: 'Port Congestion Agent',
    category: 'Trained Machine Learning (RandomForest)',
    model: 'RandomForest Regressor (31-Port Matrix)',
    status: 'AT_RISK',
    input: 'Berth occupancy + Crane queue velocity at Port of Yokohama vs Kobe',
    output: 'Yokohama dwell estimated at 31h (74% capacity); Kobe harbor dwell at 8h (38% capacity).',
    timestamp: 'Just now',
    confidencePercent: 93,
    executionTimeMs: 46
  },
  {
    id: 'AGT-05',
    stepNumber: '05',
    name: 'Inventory Impact Agent',
    category: 'Trained Demand-Supply Engine',
    model: 'Inventory Stockout Predictor',
    status: 'CRITICAL',
    input: 'SKU-001 (Automotive ECU) buffer stock (245 units) vs factory burn rate',
    output: 'Stockout inevitable under 6.1-day delay (₹21.3L business exposure avoided if diverted).',
    timestamp: 'Just now',
    confidencePercent: 95,
    executionTimeMs: 34
  },
  {
    id: 'AGT-06',
    stepNumber: '06',
    name: 'Cost & Financial Exposure Engine',
    category: 'Loss Computation Solver',
    model: 'Demurrage & Fuel Exposure Matrix',
    status: 'ACTIVE',
    input: 'Bunker fuel cost (₹50K/ton) + Demurrage SLA penalties (₹1.5L/day)',
    output: 'Primary route cost risk: ₹8.2L + ₹21.3L loss | Kobe diversion additional cost: ₹5.4L.',
    timestamp: 'Just now',
    confidencePercent: 98,
    executionTimeMs: 29
  },
  {
    id: 'AGT-07',
    stepNumber: '07',
    name: 'Route Optimization Agent',
    category: 'Mathematical Solver (OR-Tools)',
    model: 'Google OR-Tools CP-SAT Constraint Solver',
    status: 'READY',
    input: 'Multi-objective trade-off: min(Cost, Delay, Risk, Stockout) subject to budget limits',
    output: 'Selected optimal recovery: DIVERT TO KOBE (Objective score: 0.92/1.00).',
    timestamp: 'Just now',
    confidencePercent: 94,
    executionTimeMs: 64
  },
  {
    id: 'AGT-08',
    stepNumber: '08',
    name: 'Digital Twin Simulation Engine',
    category: 'Monte Carlo Stochastic Engine',
    model: '500-Sample Monte Carlo Digital Twin',
    status: 'SIMULATING',
    input: '500 stochastic permutations across wave height, wind shear, and crane dwell',
    output: '91% probability of SLA adherence and zero stockout under Kobe route.',
    timestamp: 'Just now',
    confidencePercent: 91,
    executionTimeMs: 112
  },
  {
    id: 'AGT-09',
    stepNumber: '09',
    name: 'Supervisor / Orchestrator Agent',
    category: 'Autonomous Multi-Agent Orchestrator',
    model: 'Supervisor LLM Decision Orchestrator',
    status: 'APPROVED',
    input: 'Aggregated outputs from Agents 01-08 + HITL authority rules',
    output: 'Recommendation approved: DIVERT TO KOBE. Port Authority notice drafted.',
    timestamp: 'Just now',
    confidencePercent: 97,
    executionTimeMs: 76
  }
]
