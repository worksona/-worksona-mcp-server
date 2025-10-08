export interface WorksonaAgent {
  name: string;
  version: string;
  description: string;
  category: string;
  subcategory?: string;
  
  // Capabilities
  capabilities: {
    primary: string[];
    secondary: string[];
    frameworks?: string[];
  };
  
  // Tool requirements
  requirements: {
    tools: string[];
    optional_tools?: string[];
    dependencies?: string[];
  };
  
  // Coordination
  coordination?: {
    worksWellWith?: string[];
    memoryNamespace?: string;
    concurrentExecution?: boolean;
  };
  
  // Agent content
  prompt: string;
  examples?: AgentExample[];
  triggers?: {
    keywords?: string[];
    patterns?: string[];
  };
  
  // Quality indicators
  quality?: {
    professionalLevel?: string;
    enterpriseGrade?: boolean;
    methodologyCompliant?: boolean;
    documentationStandard?: string;
  };
}

export interface AgentExample {
  trigger: string;
  request: string;
  response: string;
}

export interface AgentExecutionContext {
  projectContext?: ProjectContext;
  conversationHistory?: ConversationTurn[];
  availableTools: string[];
  memory: AgentMemory;
}

export interface ProjectContext {
  name: string;
  type: string;
  techStack: Record<string, string>;
  standards: Record<string, any>;
  currentPhase: string;
  goals: string[];
}

export interface ConversationTurn {
  user: string;
  assistant: string;
  timestamp: Date;
}

export interface MemoryEntry {
  agentName: string;
  request: string;
  response: string;
  timestamp: Date;
  context: string;
  summary?: string;
}

export interface AgentMemory {
  addMemory(entry: MemoryEntry): void;
  getRelevantMemory(agentName: string, request: string, limit?: number): MemoryEntry[];
  getConversationHistory(context: string, limit?: number): MemoryEntry[];
  clearMemory(olderThan?: Date): void;
}

export interface AgentExecutionResult {
  agentName: string;
  request: string;
  response: string;
  metadata: {
    executionTime: number;
    toolsUsed: string[];
    suggestedNextAgents: string[];
    confidence?: number;
    tokens?: number;
  };
}

export interface AgentSuggestion {
  agent: WorksonaAgent;
  score: number;
  reason: string;
}

export interface AgentStats {
  totalAgents: number;
  categoryCounts: Record<string, number>;
  capabilityCounts: Record<string, number>;
  executionStats?: {
    totalExecutions: number;
    averageExecutionTime: number;
    successRate: number;
  };
}