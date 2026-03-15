// ─── Enums ───────────────────────────────────────────────────────────────────

export type JobStatus = "queued" | "processing" | "completed" | "failed" | "skipped";
export type DeliveryStatus = "success" | "failed";
export type ProcessorType = "transform" | "filter" | "http-enrichment";

// ─── Processor Configs ───────────────────────────────────────────────────────

export interface TransformConfig {
  uppercaseFields: string[];
  addTimestamp: boolean;
}

export interface FilterConfig {
  field: string;
  operator: ">" | "<" | "==";
  value: number | string;
}

export interface HttpEnrichmentConfig {
  url: string;
}


// ─── Processor ───────────────────────────────────────────────────────────────

export interface ProcessorStep {
  type: ProcessorType;
  config: Record<string, any>; 
}


export interface Processor {
  execute(payload: Record<string, any>, config: any): Promise<Record<string, any>>;
}


// ─── Database Models ─────────────────────────────────────────────────────────

export interface Pipeline {
  id: string;
  name: string;
  processors: ProcessorStep[];
  createdAt: Date;
}

export interface Subscriber {
  id: string;
  pipelineId: string;
  targetUrl: string;
  createdAt: Date;
}

export interface Job {
  id: string;
  pipelineId: string;
  payload: Record<string, any>;
  status: string;
  result: Record<string, any> | null;
  errorMessage: string | null;
  createdAt: Date | null;
  processedAt: Date | null;
}

export interface DeliveryAttempt {
  id: string;
  jobId: string;
  subscriberId: string;
  attemptNumber: number;
  status: string;
  responseCode: number | null;
  createdAt: Date;
}

// ─── RabbitMQ Message ────────────────────────────────────────────────────────

export interface JobMessage {
  jobId: string;
  pipelineId: string;
  actionTypes: ProcessorStep[];
  payload: Record<string, any>;
}

// ─── Request Bodies ──────────────────────────────────────────────────────────

export interface CreatePipelineBody {
  name: string;
  processors: ProcessorStep[];
}

export interface CreateSubscriberBody {
  pipelineId: string;
  targetUrl: string;
}

export interface CreateJobBody {
  pipelineId: string;
  payload: Record<string, any>;
  status: JobStatus;
}

export interface UpdateJobBody {
  status?: JobStatus;
  result?: Record<string, any>;
  errorMessage?: string;
  processedAt?: Date;
}

export interface CreateDeliveryAttemptBody {
  jobId: string;
  subscriberId: string;
  attemptNumber: number;
  status: DeliveryStatus;
  responseCode: number | null;
}