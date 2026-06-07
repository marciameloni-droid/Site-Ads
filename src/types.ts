/**
 * Types definition for the Anúncios Online e Vendas application.
 */

export interface CaseStudy {
  id: string;
  clientName: string;
  segment: string;
  platform: "Meta Ads" | "Google Ads" | "Ambos";
  investment: string;
  revenue: string;
  roas: number;
  highlightMetric: string;
  metricLabel: string;
  challenge: string;
  strategy: string;
  imageUrl: string;
}

export interface ServicePackage {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  recommendedFor: string;
  badge?: string;
  iconName: "Target" | "Search" | "LineChart" | "Zap";
}

export interface BriefingFormData {
  businessName: string;
  segment: string;
  primaryGoal: string;
  ticketPrice: string;
  monthlyBudget: string;
  challenges: string;
  businessSummary: string;
  whatsapp: string;
}

export interface DiagnosticResult {
  marketOpportunity: string;
  suggestedPlatforms: string[];
  platformReasoning: string;
  campaigns: Array<{
    name: string;
    objective: string;
    audience: string;
    estimatedDailyBudget: string;
    tacticalTip: string;
  }>;
  creativeIdeas: Array<{
    type: string;
    hook: string;
    body: string;
    cta: string;
  }>;
  nextSteps: string[];
  estimatedGrowthMessage: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}
