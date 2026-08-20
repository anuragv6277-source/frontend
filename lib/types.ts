/**
 * FlowForge Maritime Operations - Core Data Types & API Interfaces
 * Designed for straightforward transition from mock data to REST/GraphQL backend endpoints.
 */

export type SeverityLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
export type OperationalStatus = 'ACTIVE' | 'AT_RISK' | 'DISRUPTED' | 'STANDBY' | 'RESOLVED';
export type StockStatus = 'In Stock' | 'Low Stock' | 'Stockout';

// ==========================================
// 1. INVENTORY DOMAIN
// ==========================================
export interface InventoryItem {
  sku: string;
  productName: string;
  category: string;
  location: string;
  quantity: number;
  reorderPoint: number;
  unitCost: number;
  status: StockStatus;
  updatedAt: string;
  stock?: number;
  warehouse?: string;
}

// ==========================================
// 2. LOGISTICS & FLEET DOMAIN
// ==========================================
export interface VesselPosition {
  latitude: number;
  longitude: number;
  headingDegrees: number;
  speedKnots: number;
  lastPingTimestamp: string;
  aisStatus: 'LIVE' | 'DEGRADED' | 'OFFLINE';
}

export interface ShipmentItem {
  id: string;
  trackingId: string;
  vesselName: string;
  vesselType: string;
  origin: string;
  destination: string;
  eta: string;
  speedKnots: number;
  capacityTeu: number;
  status: 'On Schedule' | 'At Risk' | 'Delayed';
  disruptionProbability: number;
  riskLevel: SeverityLevel;
  cargoValue: number;
  cargoDescription?: string;
  currentPosition?: VesselPosition;
  lastUpdated: string;
  // Aliases for compatibility
  vessel?: string;
  speed?: string;
  containers?: number;
  riskFactor?: number;
}

// ==========================================
// 3. SUPPLIER DOMAIN
// ==========================================
export interface SupplierItem {
  id: string;
  name: string;
  category: string;
  rating: number;
  onTimeDeliveryRate: number;
  activeOrders: number;
  location: string;
  status: 'Active' | 'Under Review' | 'Flagged';
  complianceScore?: number;
}

// ==========================================
// 4. AUTOMATION & HITL RULES
// ==========================================
export interface AutomationRule {
  id: string;
  name: string;
  triggerCondition: string;
  action: string;
  agentId: string;
  enabled: boolean;
  hitlRequired: boolean;
  lastExecution: string;
  executionStatus: 'SUCCESS' | 'WARNING' | 'FAILED' | 'PENDING_APPROVAL';
  successRatePercent: number;
  // Backward compatibility
  title?: string;
  trigger?: string;
  agent?: string;
  lastRun?: string;
}

// ==========================================
// 5. SYSTEM INTEGRATIONS & CONNECTORS
// ==========================================
export interface IntegrationItem {
  id: string;
  name: string;
  type: string;
  connectorType: 'REST' | 'STREAM' | 'DATABASE' | 'EDI' | 'GRPC';
  status: 'Connected' | 'Syncing' | 'Requires Attention' | 'Disconnected';
  latency: string;
  lastSync: string;
  description: string;
}

// ==========================================
// 6. DECISION AGENTS PIPELINE
// ==========================================
export interface DecisionAgent {
  id: string;
  stepNumber: string;
  name: string;
  category: string;
  model: string;
  status: 'ONLINE' | 'ACTIVE' | 'AT_RISK' | 'CRITICAL' | 'READY' | 'SIMULATING' | 'APPROVED';
  input: string;
  output: string;
  timestamp: string;
  confidencePercent: number;
  executionTimeMs: number;
}

// ==========================================
// 7. SCENARIO & DECISION EXPLANATION
// ==========================================
export type DisruptionMode = 'LIVE' | 'SIMULATED';

export interface ShipmentDetails {
  id: string;
  cargoType: string;
  cargoValue: number;
  originPort: string;
  destinationPort: string;
  requiredDeliveryDate: string;
  priority: 'Critical' | 'High' | 'Normal' | 'Low';
  cargoSensitivity?: string;
}

export interface VesselVoyageDetails {
  vesselId: string;
  vesselType: string;
  currentPosition: {
    lat: number;
    lng: number;
    speed: number;
    heading: number;
    lastUpdated: string;
    status: 'LIVE' | 'DELAYED' | 'STALE' | 'UNKNOWN';
  };
  plannedRoute: string;
  departureDate: string;
  currentEta: string;
  isSimulatedData: boolean;
}

export interface CostBusinessParameters {
  fuelCost: number;
  fuelConsumption: number;
  delayPenalty: number;
  portHandlingCost: number;
  alternativePortCost: number;
  maxAdditionalBudget: number;
  emergencyTransportCost?: number;
  estimatedBusinessLoss: number;
}

export interface DecisionConstraints {
  maxAcceptableDelay: number;
  maxAdditionalCost: number;
  riskTolerance: 'Low' | 'Medium' | 'High';
  primaryObjective: string;
  secondaryObjective: string;
  portRestrictions?: string;
  vesselRestrictions?: string;
}

export interface DisruptionDetails {
  mode: DisruptionMode;
  type: string;
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  confidence?: number;
  windSpeed?: number;
  waveHeight?: number;
  swellHeight?: number;
  duration?: number;
  status?: string;
  sources?: string[];
  lastUpdated?: string;
  affectedArea?: string;
  probability?: number;
}

export interface RouteDetail {
  id: string;
  title: string;
  path: string[];
  distance: number;
  eta: string;
  delay: number;
  cost: number;
  risk: 'LOW' | 'MEDIUM' | 'HIGH';
  stockout: 'NO' | 'POSSIBLE' | 'YES';
  isRecommended?: boolean;
}

export interface AlternativeRoute {
  routeId: string;
  name: string;
  waypoints: string[];
  distanceNm: number;
  expectedDelayDays: number;
  additionalCostInr: number;
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH';
  stockoutRisk: 'NO' | 'POSSIBLE' | 'YES';
  lossAvoidedInr: number;
  score: number;
  isRecommended: boolean;
  description: string;
}

export interface AgentAnalysisStep {
  agentId: string;
  agentName: string;
  input: string;
  result: string;
  impact: string;
  confidence?: number;
  modelType?: string;
}

export interface DecisionFactor {
  category: string;
  metric: string;
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL' | 'SAFE';
  description: string;
}

export interface ConstraintCheck {
  id: string;
  label: string;
  satisfied: boolean;
  message?: string;
  limitValue?: string;
  actualValue?: string;
}

export interface RecommendationDecision {
  routeId: string;
  routeTitle: string;
  confidence: number;
  expectedDelay: number;
  additionalCost: number;
  risk: 'LOW' | 'MEDIUM' | 'HIGH';
  lossAvoided: number;
  reason: string[];
  executionProtocol?: string;
}

export interface Predictions {
  shipmentDisruptionProbability: number;
  etaSlip: number;
  portCongestion: { port: string; dwellTime: string; status?: string }[];
  inventoryImpact: string;
}

export interface AnalysisResult {
  id: string;
  createdAt: string;
  disruption: DisruptionDetails;
  currentRoute: RouteDetail;
  alternativeRoutes: RouteDetail[];
  structuredAlternatives?: AlternativeRoute[];
  predictions: Predictions;
  decisionEvidence: {
    id: string;
    agentName: string;
    summary: string;
    details: { label: string; value: string }[];
    status?: string;
    source?: string;
  }[];
  agentAnalysis: AgentAnalysisStep[];
  decisionFactors: DecisionFactor[];
  constraintsCheck: ConstraintCheck[];
  simulations: { name: string; outcome: string; confidencePercent?: number }[];
  recommendation: RecommendationDecision;
  dataSources: string[];
}
